#!/usr/bin/env python3
"""Long-run collector: runs inside WSL beside the isolated Linux game copy (tools/acceptance).

The orchestrator (tools/longrun/longrun.sh, Git Bash) calls it through wsl.exe:

	python3 collect.py prep    OUT HISTORICAL AUTOSAVE [--resume]   back up and set the profile's settings, write the console files;
	                                                  --resume continues a run in a new chunk from its last save (the menu's Continue)
	python3 collect.py poll    OUT                       copy new saves out (zipped), record progress, print one JSON line
	python3 collect.py restore OUT                       put the profile's settings back, remove the run's saves and console files

OUT is a WSL path both sides can reach (/mnt/c/zlongrun/<label>). Everything the run writes goes under OUT:
	state.json          run start, the saves already copied, error.log offset
	progress.jsonl      one row per poll: real time, game alive, CPU seconds, resident memory, last game.log date, new saves
	saves/<date>.zip    each new save as a zip holding <date>.hoi4 (the save inspector reads zipped saves)
	errors/<date>.log   the error.log lines written since the previous save (capped)
	profile_backup/     settings.txt and gameplaysettings.txt as they were before the run

The profile files it changes are not managed by zin-live.sh sync (settings.txt, gameplaysettings.txt, the console
files, the run's saves); `restore` puts every one of them back, so the copy is as it was before the run.
"""

from __future__ import annotations

import json
import os
import re
import shutil
import sys
import time
import zipfile
from pathlib import Path

RUNTIME = Path("/home/klim/.local/share/zin-acceptance-20261015")
PROFILE = RUNTIME / "profile"
SAVES = PROFILE / "save games"
LOGS = PROFILE / "logs"
CONSOLE_START = "zin_longrun.txt"
CONSOLE_END = "zin_longrun_end.txt"
CONSOLE_DUMP = "zin_longrun_dump.txt"
# a chunk after the first loads the run's last save through the main menu's Continue, which opens continue_game.json's file
RESUME_SAVE = "zin_longrun_resume.hoi4"
CONTINUE = PROFILE / "continue_game.json"
# observe: no country, no pauses or messages; debug_events: count every event from the start, dumped by debug_dumpevents at the end;
# gamespeed 5: top speed. LONGRUN_CONSOLE (lines separated by ';') replaces the start file for experiments.
DEFAULT_START = ["observe", "debug_events", "gamespeed 5"]
DEFAULT_END = ["debug_dumpevents", "savegame"]
ERROR_DELTA_CAP = 4 * 1024 * 1024
DATE_IN_LOG = re.compile(rb"\]\[(\d{1,4})\.(\d{2})\.(\d{2})\.(\d{1,2})\]")
DATE_IN_SAVE = re.compile(rb'\ndate="(\d+)\.(\d+)\.(\d+)\.(\d+)"')


def load_state(out: Path) -> dict:
	return json.loads((out / "state.json").read_text())


def save_state(out: Path, state: dict) -> None:
	tmp = out / "state.json.tmp"
	tmp.write_text(json.dumps(state, indent=1))
	tmp.replace(out / "state.json")


def set_key(text: str, key: str, value: str) -> str:
	line = f"{key}={value}"
	pattern = re.compile(rf"^(\s*){re.escape(key)}=.*$", re.M)
	if pattern.search(text):
		return pattern.sub(lambda m: m.group(1) + line, text, count=1)
	return text.rstrip("\n") + "\n" + line + "\n"


def cmd_prep(out: Path, historical: str, autosave: str, resume: bool = False) -> None:
	if historical not in ("0", "1"):
		raise SystemExit("HISTORICAL must be 0 or 1")
	if autosave not in ("NEVER", "MONTHLY", "HALFYEAR", "YEARLY"):
		raise SystemExit("AUTOSAVE must be NEVER, MONTHLY, HALFYEAR or YEARLY")
	if (out / "state.json").exists() != resume:
		raise SystemExit(f"{out}: " + ("no run to resume" if resume else "already holds a run; resume it or pick a new label"))
	for sub in ("saves", "errors", "profile_backup"):
		(out / sub).mkdir(parents=True, exist_ok=True)
	# the first chunk's copies are the profile as it was before the run; later chunks keep them
	for name in ("settings.txt", "gameplaysettings.txt", "continue_game.json"):
		src = PROFILE / name
		if src.exists() and not (out / "profile_backup" / name).exists():
			shutil.copy2(src, out / "profile_backup" / name)
	settings = (PROFILE / "settings.txt").read_text()
	settings = set_key(settings, "autosave", f'"{autosave}"')
	settings = set_key(settings, "save_as_binary", "no")
	settings = set_key(settings, "autosave_tocloud", "no")
	settings = set_key(settings, "pause_on_popups", "no")
	(PROFILE / "settings.txt").write_text(settings)
	gp = PROFILE / "gameplaysettings.txt"
	gtext = gp.read_text() if gp.exists() else 'gameplaysettings={\n\tdifficulty="normal"\n\tironman=0\n\thistorical=1\n}\n'
	gtext = re.sub(r"historical=\d", f"historical={historical}", gtext)
	gtext = re.sub(r"ironman=\d", "ironman=0", gtext)
	gp.write_text(gtext)
	start = os.environ.get("LONGRUN_CONSOLE")
	start_lines = [s.strip() for s in start.split(";") if s.strip()] if start else DEFAULT_START
	(PROFILE / CONSOLE_START).write_text("\n".join(start_lines) + "\n")
	(PROFILE / CONSOLE_END).write_text("\n".join(DEFAULT_END) + "\n")
	# the yearly event count: debug_dumpevents writes the counts since debug_events to game.log (cumulative)
	(PROFILE / CONSOLE_DUMP).write_text("debug_dumpevents\n")
	existing = {p.name: [p.stat().st_size, p.stat().st_mtime] for p in SAVES.glob("*.hoi4")} if SAVES.exists() else {}
	if resume:
		state = load_state(out)
		zips = sorted((out / "saves").glob("*.zip"), key=lambda z: date_key(z.stem.split("_")[0] + ".0"))
		if not zips:
			raise SystemExit(f"{out}: no save to resume from")
		SAVES.mkdir(parents=True, exist_ok=True)
		with zipfile.ZipFile(zips[-1]) as archive:
			(SAVES / RESUME_SAVE).write_bytes(archive.read(archive.namelist()[0]))
		date = save_date(SAVES / RESUME_SAVE)
		CONTINUE.write_text(json.dumps({"title": f"Long run {date}", "desc": "", "date": time.ctime() + "\n", "filename": RESUME_SAVE, "is_remote": False}, indent="\t"))
		st = (SAVES / RESUME_SAVE).stat()
		state.update({"started": time.time(), "error_offset": 0, "last_log_change": time.time(), "last_save_time": time.time(),
			"existing_saves": {**existing, RESUME_SAVE: [st.st_size, st.st_mtime]}, "resumed_from": date})
		state["copied"][RESUME_SAVE] = [st.st_size, st.st_mtime]
		state.setdefault("chunks", []).append({"started": time.time(), "from": date})
		save_state(out, state)
		print(f"PREP-OK historical={historical} autosave={autosave} resume={date} from={zips[-1].name}")
		return
	state = {
		"started": time.time(), "historical": int(historical), "autosave": autosave, "console_start": start_lines,
		"existing_saves": existing, "copied": {}, "created": [], "error_offset": 0, "last_save_date": None,
		"last_save_time": None, "last_log_date": None, "last_log_change": time.time(), "chunks": [{"started": time.time(), "from": None}],
	}
	save_state(out, state)
	print(f"PREP-OK historical={historical} autosave={autosave} console={';'.join(start_lines)}")


def game_pid() -> int | None:
	try:
		pid = int((RUNTIME / "hoi4.pid").read_text().strip())
		if Path(f"/proc/{pid}/comm").read_text().strip() == "hoi4":
			return pid
	except (OSError, ValueError):
		pass
	return None


def proc_stats(pid: int) -> tuple[float, float]:
	stat = Path(f"/proc/{pid}/stat").read_text().rsplit(")", 1)[1].split()
	ticks = os.sysconf("SC_CLK_TCK")
	cpu = (int(stat[11]) + int(stat[12])) / ticks
	rss_mb = int(stat[21]) * os.sysconf("SC_PAGE_SIZE") / 1048576
	return cpu, rss_mb


def last_log_date() -> str | None:
	log = LOGS / "game.log"
	try:
		with log.open("rb") as handle:
			handle.seek(0, 2)
			size = handle.tell()
			handle.seek(max(0, size - 65536))
			tail = handle.read()
	except OSError:
		return None
	found = DATE_IN_LOG.findall(tail)
	if not found:
		return None
	y, m, d, h = found[-1]
	return f"{int(y)}.{int(m)}.{int(d)}.{int(h)}"


def date_key(date: str | None) -> tuple:
	if not date:
		return (0,)
	return tuple(int(x) for x in date.split("."))


def save_date(path: Path) -> str | None:
	with path.open("rb") as handle:
		head = handle.read(4096)
	match = DATE_IN_SAVE.search(head)
	if not match:
		return None
	return ".".join(str(int(x)) for x in match.groups())


def error_delta(out: Path, state: dict, label: str) -> int:
	log = LOGS / "error.log"
	try:
		size = log.stat().st_size
	except OSError:
		return 0
	offset = state.get("error_offset", 0)
	if size < offset:
		offset = 0
	with log.open("rb") as handle:
		handle.seek(offset)
		data = handle.read(size - offset)
	lines = data.count(b"\n")
	clipped = data[:ERROR_DELTA_CAP]
	if data:
		(out / "errors" / f"{label}.log").write_bytes(clipped + (b"\n[... clipped]\n" if len(data) > ERROR_DELTA_CAP else b""))
	state["error_offset"] = size
	return lines


def cmd_poll(out: Path) -> None:
	state = load_state(out)
	pid = game_pid()
	alive = pid is not None
	cpu = rss = None
	if pid:
		try:
			cpu, rss = proc_stats(pid)
		except OSError:
			alive = False
	log_date = last_log_date()
	now = time.time()
	if log_date and log_date != state.get("last_log_date"):
		state["last_log_date"] = log_date
		state["last_log_change"] = now
	new = []
	if SAVES.exists():
		for path in sorted(SAVES.glob("*.hoi4"), key=lambda p: p.stat().st_mtime):
			st = path.stat()
			if st.st_mtime < state["started"]:
				continue
			sig = [st.st_size, st.st_mtime]
			if state["copied"].get(path.name) == sig or now - st.st_mtime < 15:
				continue
			time.sleep(3)
			if path.stat().st_size != st.st_size:
				continue
			date = save_date(path)
			if not date:
				continue
			label = ".".join(date.split(".")[:3])
			target = out / "saves" / f"{label}.zip"
			if target.exists():
				target = out / "saves" / f"{label}_{path.stem}.zip"
			tmp = target.with_suffix(".zip.tmp")
			with zipfile.ZipFile(tmp, "w", zipfile.ZIP_DEFLATED, compresslevel=6) as archive:
				archive.write(path, arcname=f"{label}.hoi4")
			tmp.replace(target)
			state["copied"][path.name] = sig
			if path.name not in state["existing_saves"] and path.name not in state["created"]:
				state["created"].append(path.name)
			errs = error_delta(out, state, label)
			if date_key(date) > date_key(state.get("last_save_date")):
				state["last_save_date"] = date
			state["last_save_time"] = now
			new.append({"file": path.name, "date": date, "zip": target.name, "mb": round(st.st_size / 1048576, 1), "error_lines": errs})
	row = {"t": round(now), "alive": alive, "cpu_s": cpu and round(cpu), "rss_mb": rss and round(rss), "log_date": log_date, "new_saves": new}
	with (out / "progress.jsonl").open("a") as handle:
		handle.write(json.dumps(row) + "\n")
	save_state(out, state)
	status = {
		"alive": alive, "log_date": state.get("last_log_date"), "log_age_s": round(now - state["last_log_change"]),
		"save_date": state.get("last_save_date"), "save_age_s": state["last_save_time"] and round(now - state["last_save_time"]),
		"saves": len(list((out / "saves").glob("*.zip"))), "new": [n["date"] for n in new], "rss_mb": row["rss_mb"],
	}
	print(json.dumps(status))


def cmd_restore(out: Path) -> None:
	state = load_state(out) if (out / "state.json").exists() else {"created": []}
	for name in ("settings.txt", "gameplaysettings.txt", "continue_game.json"):
		backup = out / "profile_backup" / name
		if backup.exists():
			shutil.copy2(backup, PROFILE / name)
	(SAVES / RESUME_SAVE).unlink(missing_ok=True)
	removed = 0
	for name in state.get("created", []):
		path = SAVES / name
		if path.exists():
			path.unlink(); removed += 1
	# saves the run wrote that the collector never copied (a save cut short when the game ended) are removed too
	for path in SAVES.glob("*.hoi4") if SAVES.exists() else []:
		if path.name not in state.get("existing_saves", {}) and path.stat().st_mtime >= state.get("started", time.time()):
			path.unlink(); removed += 1
	for name in (CONSOLE_START, CONSOLE_END, CONSOLE_DUMP):
		(PROFILE / name).unlink(missing_ok=True)
	print(f"RESTORED settings, removed {removed} run saves and the console files")


def main() -> None:
	if len(sys.argv) < 3:
		raise SystemExit(__doc__)
	cmd, out = sys.argv[1], Path(sys.argv[2])
	# prep and restore rewrite profile files that a starting or running game reads: they refuse while any Linux game runs, whoever
	# started it (23 November 2026: a gate test rewrote settings.txt during the interface lanes' capture boot)
	if cmd in ("prep", "restore") and os.system("pgrep -x hoi4 >/dev/null") == 0:
		raise SystemExit(f"{cmd}: a Linux game is running; refusing to touch the profile")
	if cmd == "prep":
		cmd_prep(out, sys.argv[3], sys.argv[4], "--resume" in sys.argv[5:])
	elif cmd == "poll":
		cmd_poll(out)
	elif cmd == "restore":
		cmd_restore(out)
	else:
		raise SystemExit(__doc__)


if __name__ == "__main__":
	main()
