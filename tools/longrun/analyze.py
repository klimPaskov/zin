#!/usr/bin/env python3
"""Long-run analysis: reads every save of one observer run (tools/longrun/longrun.sh) and writes the owner's report.

	python tools/longrun/analyze.py summarise RUN_DIR             one JSON summary per save (cached under RUN_DIR/analysis/)
	python tools/longrun/analyze.py report RUN_DIR OUT_DIR         the report (OUT_DIR/report.md) with decade maps and charts
	python tools/longrun/analyze.py compare RUN_A RUN_B OUT_DIR    the two runs side by side (OUT_DIR/compare.md)
	python tools/longrun/analyze.py summary SAVE                   print one save's summary (development)

RUN_DIR is /c/zlongrun/<label>: saves/*.zip from collect.py, errors/*.log, progress.jsonl, run.log, drive/ (captures, final logs).
Saves are parsed with the walker of the bundled save inspector (.claude/skills/hoi4-save-inspection/scripts/save_inspect.py):
only the blocks the report needs are tokenized, everything else is skipped by its brace scan. Static map data (provinces,
states, realm names and colours) is read from the repository's current tree; state and province ids are stable between builds.
Read-only on the mod; writes only under RUN_DIR/analysis and OUT_DIR.
"""

from __future__ import annotations

import fnmatch
import importlib.util
import json
import math
import os
import re
import sys
import zipfile
from collections import Counter, defaultdict
from pathlib import Path

REPO = Path(__file__).resolve().parents[2]
INSPECTOR = REPO / ".claude/skills/hoi4-save-inspection/scripts/save_inspect.py"
spec = importlib.util.spec_from_file_location("save_inspect", INSPECTOR)
si = importlib.util.module_from_spec(spec)
spec.loader.exec_module(si)  # type: ignore[union-attr]
CACHE = Path("C:/zlongrun/_cache")

# The blocks a summary reads. A path matches segment by segment (fnmatch), as in the inspector.
PATTERNS = [
	"date", "gameplaysettings/*", "pending_event_counter", "fired_event_names/*",
	"flags/*/date", "variables/*",
	"states/*/owner", "states/*/buildings/*/level", "states/*/manpower_pool/available",
	"provinces/*/controller",
	"countries/*/capital", "countries/*/major", "countries/*/cosmetic_tag", "countries/*/politics/ruling_party",
	"countries/*/stability", "countries/*/war_support", "countries/*/num_ships",
	"countries/*/focus/completed*", "countries/*/focus/current",
	"countries/*/units/division*/last_combat_date",
	"countries/*/units/fleet*/task_force*/last_combat_date", "countries/*/units/fleet*/task_force*/mission/mission",
	"countries/*/diplomacy/active_relations/*/puppet/*",
	# a war is stored as war_relation pairs in the countries' relations (first, second, start_date, casualties, the instigator), not as
	# a top-level active_war block (the saves of 1.19.5, t2-hist run of 22 November 2026)
	"countries/*/diplomacy/active_relations/*/war_relation/first", "countries/*/diplomacy/active_relations/*/war_relation/second",
	"countries/*/diplomacy/active_relations/*/war_relation/start_date", "countries/*/diplomacy/active_relations/*/war_relation/first_was_instigator",
	"countries/*/diplomacy/active_relations/*/war_relation/first_casualties", "countries/*/diplomacy/active_relations/*/war_relation/second_casualties",
	# military access given between realms (Pertolor's passage in the War of the Runaways, owner answer 189): every relation key
	# naming access, kept raw, so the report shows the save's own form
	"countries/*/diplomacy/active_relations/*/*access*", "countries/*/diplomacy/active_relations/*/*access*/*",
	"countries/*/flags/*/date",
	"active_war*/*", "active_war*/*/*", "active_war*/*/*/*", "active_war*/*/*/*/*",
	"previous_war*/*", "previous_war*/*/*", "previous_war*/*/*/*",
	"faction/members", "faction[*/members", "faction/template", "faction[*/template",
]
SPLIT = [p.split("/") for p in PATTERNS]
FACTORY = {"industrial_complex": "civ", "arms_factory": "mil", "dockyard": "dock"}


def state_of(parts: list[str]) -> str:
	best = "off"
	for pattern in SPLIT:
		s = si.prefix_state(parts, pattern)
		if s == "inside":
			return "inside"
		if s == "toward":
			best = "toward"
	return best


def walk_multi(text: str):
	"""The inspector's walk() with several patterns: yields ('leaf'|'items', path, value)."""
	tokens = {"it": si.TOKEN.finditer(text), "end": 0}
	pending: list = []

	def next_token():
		while True:
			m = pending.pop() if pending else next(tokens["it"], None)
			if m is None:
				return None
			tokens["end"] = m.end()
			if not m.group(0).startswith("#"):
				return m

	def skip_block():
		depth = 1
		pos = tokens["end"]
		for m in si.STRUCTURE.finditer(text, pos):
			t = m.group(0)
			if t == "{":
				depth += 1
			elif t == "}":
				depth -= 1
				if not depth:
					pos = m.end()
					break
		else:
			pos = len(text)
		pending.clear()
		tokens["it"] = si.TOKEN.finditer(text, pos)

	stack = [((), Counter(), [])]
	while True:
		m = next_token()
		if m is None:
			break
		tok = m.group(0)
		path, seen, items = stack[-1]
		if tok == "}":
			if len(stack) == 1:
				continue
			if items:
				yield ("items", path, " ".join(items))
			stack.pop()
			continue
		if tok == "{":
			key = "-"
		else:
			follow = next_token()
			if follow is not None and follow.group(0) in ("=", "<", ">", "<=", ">=", "!="):
				key = tok.strip('"')
				value = next_token()
				if value is None:
					break
				if value.group(0) != "{":
					c = seen[key]; seen[key] += 1
					name = key if c == 0 else f"{key}[{c}]"
					if state_of(list(path) + [name]) == "inside":
						yield ("leaf", path + (name,), value.group(0).strip('"'))
					continue
			else:
				if follow is not None:
					pending.append(follow)
				if state_of(list(path)) == "inside":
					items.append(tok.strip('"'))
				continue
		c = seen[key]; seen[key] += 1
		name = key if c == 0 else f"{key}[{c}]"
		child = path + (name,)
		if state_of(list(child)) == "off":
			skip_block()
			continue
		stack.append((child, Counter(), []))


def base(name: str) -> str:
	return re.sub(r"\[\d+\]$", "", name)


def dnum(date: str | None) -> float:
	if not date:
		return 0
	p = [int(x) for x in date.split(".")[:3]] + [1, 1]
	return p[0] + (p[1] - 1) / 12 + (p[2] - 1) / 365


def summarise_text(text: str) -> dict:
	out: dict = {"flags": {}, "gvars": {}, "owners": {}, "controllers": {}, "fired_events": [], "factions": [], "wars": {}, "settings": {}}
	countries: dict = defaultdict(lambda: {"div": 0, "div_combat": [], "tf": 0, "tf_idle": 0, "tf_combat": [], "focus_done": [], "flags": {}})
	sbuild: dict = defaultdict(Counter)
	sman: dict = {}
	factions: dict = defaultdict(dict)
	for kind, path, value in walk_multi(text):
		top = path[0]
		if kind == "leaf" and len(path) == 1:
			if top == "date":
				out["date"] = value
			elif top == "pending_event_counter":
				out["event_counter"] = int(value)
			continue
		if top == "gameplaysettings":
			out["settings"][path[1]] = value
		elif top == "fired_event_names":
			out["fired_events"].append(value)
		elif top == "flags" and path[-1] == "date":
			out["flags"][path[1]] = value
		elif top == "variables" and kind == "leaf":
			out["gvars"][path[1]] = value
		elif top == "states":
			sid = path[1]
			if path[2] == "owner":
				out["owners"][sid] = value
			elif path[2] == "buildings" and base(path[3]) in FACTORY:
				sbuild[sid][FACTORY[base(path[3])]] += float(value)
			elif path[2] == "manpower_pool":
				sman[sid] = float(value)
		elif top == "provinces":
			out["controllers"][path[1]] = value
		elif top == "countries":
			c = countries[path[1]]
			k = base(path[2])
			if k in ("capital", "major", "cosmetic_tag", "stability", "war_support", "num_ships"):
				c[k] = value
			elif k == "politics":
				c["ruling"] = value
			elif k == "focus":
				if base(path[3]) == "completed":
					c["focus_done"].append(value)
				else:
					c["focus_current"] = value
			elif k == "units":
				if base(path[3]) == "division":
					c["div"] += 1
					c["div_combat"].append(value)
				elif path[-1] == "last_combat_date":
					c["tf"] += 1
					c["tf_combat"].append(value)
				elif path[-1] == "mission" and value == "0":
					c["tf_idle"] += 1
			elif k == "diplomacy" and len(path) > 5 and path[5] == "war_relation":
				c.setdefault("war_rel", {}).setdefault(path[4], {})[path[-1]] = value
			elif k == "diplomacy" and len(path) > 5 and "access" in path[5]:
				c.setdefault("access", []).append([path[4], "/".join(path[5:]), value])
			elif k == "diplomacy":
				rel = c.setdefault("puppet_rel", {})
				rel.setdefault(path[4], {})[path[-1]] = value
			elif k == "flags" and path[-1] == "date":
				c["flags"][path[3]] = value
		elif top.startswith("active_war") or top.startswith("previous_war"):
			w = out["wars"].setdefault(top, {"kind": base(top), "leaves": []})
			if kind == "items":
				w["leaves"].append(["/".join(path[1:]), "{ " + value + " }"])
			else:
				w["leaves"].append(["/".join(path[1:]), value])
		elif base(top) == "faction":
			if path[1] == "members":
				factions[top]["members"] = value.split()
			elif path[1] == "template":
				factions[top]["template"] = value
	date = out.get("date")
	horizon = dnum(date) - 1.0
	owner_of = out["owners"]
	ctry: dict = {}
	states_of: dict = defaultdict(list)
	for sid, tag in owner_of.items():
		states_of[tag].append(sid)
	fac: dict = defaultdict(Counter)
	man: dict = Counter()
	for sid, b in sbuild.items():
		if sid in owner_of:
			fac[owner_of[sid]].update(b)
	for sid, v in sman.items():
		if sid in owner_of:
			man[owner_of[sid]] += v
	# a subject relation is stored in the overlord's relations (first = overlord, second = subject)
	overlords: dict = {}
	for tag, c in countries.items():
		for rel in c.get("puppet_rel", {}).values():
			if rel.get("first") and rel.get("second") and rel["first"] != rel["second"]:
				overlords[rel["second"]] = rel["first"]
	for tag, c in countries.items():
		if not states_of.get(tag) and c["div"] == 0:
			continue
		overlord = overlords.get(tag)
		ctry[tag] = {
			"states": len(states_of.get(tag, [])), "capital": c.get("capital"), "major": c.get("major") == "yes",
			"cosmetic": c.get("cosmetic_tag") or None, "ruling": c.get("ruling"),
			"stability": float(c.get("stability", 0) or 0), "war_support": float(c.get("war_support", 0) or 0),
			"ships": int(float(c.get("num_ships", 0) or 0)), "div": c["div"],
			"div_combat_year": sum(1 for d in c["div_combat"] if dnum(d) >= horizon),
			"tf": c["tf"], "tf_idle": c["tf_idle"], "tf_combat_year": sum(1 for d in c["tf_combat"] if dnum(d) >= horizon),
			"focus_current": c.get("focus_current"), "focus_done": c["focus_done"], "overlord": overlord,
			"civ": fac[tag].get("civ", 0), "mil": fac[tag].get("mil", 0), "dock": fac[tag].get("dock", 0),
			"manpower_available": man.get(tag, 0), "flags": c["flags"], "access": c.get("access", []),
		}
	out["countries"] = ctry
	out["factions"] = [{"id": k, **v} for k, v in factions.items()]
	out["wars"] = [parse_war(k, w) for k, w in out["wars"].items()] + wars_from_relations(countries)
	return out


def wars_from_relations(countries: dict) -> list[dict]:
	"""The wars of a save from the war_relation pairs: the pairs joined into wars by their belligerents, each side found by
	colouring (a war pair always joins two opposite sides). A war is named by its earliest pair, instigator first, so it keeps its
	name from save to save while others join it."""
	pairs: dict = {}
	for tag, c in countries.items():
		for other, w in c.get("war_rel", {}).items():
			first, second = w.get("first", tag), w.get("second", other)
			inst = first if w.get("first_was_instigator", "yes") == "yes" else second
			key = tuple(sorted((first, second)))
			pairs[key] = {"a": inst, "b": second if inst == first else first, "start": w.get("start_date"),
				"casualties": int(float(w.get("first_casualties", 0) or 0)) + int(float(w.get("second_casualties", 0) or 0))}
	adj: dict = defaultdict(set)
	for p in pairs.values():
		adj[p["a"]].add(p["b"]); adj[p["b"]].add(p["a"])
	wars, seen = [], set()
	for start in sorted(adj):
		if start in seen:
			continue
		side = {start: 0}; queue = [start]; seen.add(start)
		while queue:
			x = queue.pop()
			for y in adj[x]:
				if y not in side:
					side[y] = 1 - side[x]; seen.add(y); queue.append(y)
		mine = [p for k, p in pairs.items() if k[0] in side]
		# the earliest pair names the war; among pairs of one day, the one between the largest armies (the leaders, not a joining minor)
		first = min(mine, key=lambda p: (dnum(p["start"]), -(countries.get(p["a"], {}).get("div", 0) + countries.get(p["b"], {}).get("div", 0)), p["a"], p["b"]))
		att = side[first["a"]]
		wars.append({"key": f"{first['a']}-{first['b']}-{first['start']}", "kind": "active_war", "name": f"{first['a']} against {first['b']} from {first['start']}",
			"attackers": sorted(t for t, s in side.items() if s == att), "defenders": sorted(t for t, s in side.items() if s != att),
			"start": first["start"], "casualties": sum(p["casualties"] for p in mine), "pairs": len(mine), "leaves": []})
	return wars


TAGLIKE = re.compile(r"^[A-Z][A-Z0-9]{2}$")


def parse_war(key: str, war: dict) -> dict:
	"""Reads the war's sides from its leaves: every tag-like value under an attacker or defender path."""
	res: dict = {"key": key, "kind": war["kind"], "name": None, "attackers": [], "defenders": [], "start": None, "leaves": war["leaves"][:400]}
	for path, value in war["leaves"]:
		low = path.lower()
		if low.endswith("name") and res["name"] is None and not low.startswith(("attacker", "defender")):
			res["name"] = value
		if ("start" in low or low.endswith("date")) and res["start"] is None and re.match(r"^\d+\.\d+\.\d+", value):
			res["start"] = value
		for side in ("attacker", "defender"):
			if low.startswith(side) or ("/" + side) in low:
				for tag in re.findall(r"[A-Z][A-Z0-9]{2}", value):
					if TAGLIKE.match(tag) and tag not in res[side + "s"]:
						res[side + "s"].append(tag)
	return res


def read_save(path: Path) -> str:
	return si.load_text(path)


def cmd_summarise(run: Path) -> list[dict]:
	adir = run / "analysis"; adir.mkdir(exist_ok=True)
	rows = []
	# A monthly run keeps about 620 saves and one takes some 35 seconds to read: the report reads the saves of the months in
	# LONGRUN_MONTHS (default January, April, July and October), and always the first and the last; "all" reads every save.
	months = os.environ.get("LONGRUN_MONTHS", "1,4,7,10")
	zips = sorted((run / "saves").glob("*.zip"), key=lambda p: dnum(p.stem.split("_")[0]))
	keep = set(zips[:1] + zips[-1:]) | {z for z in zips if months == "all" or int(z.stem.split("_")[0].split(".")[1]) in {int(m) for m in months.split(",")}}
	for z in [z for z in zips if z in keep]:
		cache = adir / (z.stem + ".json")
		if cache.exists() and cache.stat().st_mtime >= z.stat().st_mtime:
			rows.append(json.loads(cache.read_text()))
			continue
		s = summarise_text(read_save(z))
		s["file"] = z.name
		s["mb"] = round(zipfile.ZipFile(z).infolist()[0].file_size / 1048576, 1)
		cache.write_text(json.dumps(s))
		rows.append(s)
		print(f"summarised {z.name}: {s.get('date')} realms {len(s['countries'])} wars {len(s['wars'])}", flush=True)
	return rows


# ---------- static data from the tree ----------

def static_data() -> dict:
	CACHE.mkdir(parents=True, exist_ok=True)
	cache = CACHE / "static.json"
	head = (REPO / ".zin-content.json").stat().st_mtime
	if cache.exists():
		data = json.loads(cache.read_text())
		if data.get("stamp") == head:
			return data
	names: dict = {}
	for yml in (REPO / "localisation/english").glob("*.yml"):
		for line in yml.read_text(encoding="utf-8-sig", errors="replace").splitlines():
			m = re.match(r'^ ?([A-Z][A-Z0-9]{2})(_DEF)?:\d? "(.*)"', line)
			if m and (m.group(1) not in names or m.group(2) is None):
				names[m.group(1)] = m.group(3)
	state_names: dict = {}
	for yml in [REPO / "localisation/replace/world_l_english.yml", *(REPO / "localisation/english").glob("*.yml")]:
		if yml.exists():
			for line in yml.read_text(encoding="utf-8-sig", errors="replace").splitlines():
				m = re.match(r'^ ?STATE_(\d+):\d? "(.*)"', line)
				if m:
					state_names.setdefault(m.group(1), m.group(2))
	colors: dict = {}
	ctext = (REPO / "common/countries/colors.txt").read_text(encoding="utf-8-sig", errors="replace")
	for m in re.finditer(r"^([A-Z][A-Z0-9]{2})\s*=\s*\{\s*color\s*=\s*rgb\s*\{\s*(\d+)\s+(\d+)\s+(\d+)", ctext, re.M):
		colors[m.group(1)] = [int(m.group(2)), int(m.group(3)), int(m.group(4))]
	states: dict = {}
	start_owner: dict = {}
	for f in (REPO / "history/states").glob("*.txt"):
		t = f.read_text(encoding="utf-8-sig", errors="replace")
		sid = re.search(r"\bid\s*=\s*(\d+)", t)
		prov = re.search(r"provinces\s*=\s*\{([^}]*)\}", t)
		if sid and prov:
			states[sid.group(1)] = [int(x) for x in prov.group(1).split()]
		own = re.search(r"\bowner\s*=\s*([A-Z][A-Z0-9]{2})", t)
		if sid and own:
			start_owner[sid.group(1)] = own.group(1)
	data = {"stamp": head, "names": names, "state_names": state_names, "colors": colors, "states": states, "start_owner": start_owner}
	cache.write_text(json.dumps(data))
	return data


def province_map():
	"""(province id image, province kind per id): cached as .npy beside the static cache."""
	import numpy as np
	from PIL import Image
	bmp = REPO / "map/provinces.bmp"
	npy = CACHE / "provid.npy"; kinds_f = CACHE / "provkind.json"
	if npy.exists() and kinds_f.exists() and npy.stat().st_mtime >= bmp.stat().st_mtime:
		return np.load(npy), {int(k): v for k, v in json.loads(kinds_f.read_text()).items()}
	rgb = np.asarray(Image.open(bmp).convert("RGB")).astype(np.uint32)
	key = (rgb[..., 0] << 16) | (rgb[..., 1] << 8) | rgb[..., 2]
	lut: dict = {}; kinds: dict = {}
	for line in (REPO / "map/definition.csv").read_text(errors="replace").splitlines():
		p = line.split(";")
		if len(p) >= 5 and p[0].isdigit():
			lut[(int(p[1]) << 16) | (int(p[2]) << 8) | int(p[3])] = int(p[0]); kinds[int(p[0])] = p[4]
	uniq, inv = np.unique(key, return_inverse=True)
	ids = np.array([lut.get(int(u), 0) for u in uniq], dtype=np.int32)
	prov = ids[inv].reshape(key.shape)
	np.save(npy, prov); kinds_f.write_text(json.dumps(kinds))
	return prov, kinds


def tag_color(tag: str, colors: dict) -> list:
	if tag in colors:
		return colors[tag]
	h = abs(hash(tag)) % 360
	import colorsys
	r, g, b = colorsys.hls_to_rgb(h / 360, 0.55, 0.45)
	return [int(r * 255), int(g * 255), int(b * 255)]


def render_map(summary: dict, static: dict, out_png: Path, title: str, width: int = 1600, labels: int = 28) -> None:
	import numpy as np
	from PIL import Image, ImageDraw, ImageFont
	prov, kinds = province_map()
	h_full, w_full = prov.shape
	scale = width / w_full
	height = int(round(h_full * scale))
	ys = (np.arange(height) / scale).astype(int).clip(0, h_full - 1)
	xs = (np.arange(width) / scale).astype(int).clip(0, w_full - 1)
	small = prov[np.ix_(ys, xs)]
	maxp = int(prov.max()) + 1
	tags = sorted({t for t in summary["owners"].values()})
	tag_index = {t: i + 3 for i, t in enumerate(tags)}
	p_owner = np.zeros(maxp, dtype=np.int32)  # 0 none-land, 1 sea, 2 lake
	for pid, k in kinds.items():
		if pid < maxp:
			p_owner[pid] = 1 if k == "sea" else (2 if k == "lake" else 0)
	for sid, provs in static["states"].items():
		t = summary["owners"].get(sid)
		if t:
			for p in provs:
				if p < maxp:
					p_owner[p] = tag_index[t]
	p_ctrl = p_owner.copy()
	for pid, t in summary.get("controllers", {}).items():
		pid = int(pid)
		if pid < maxp and t in tag_index:
			p_ctrl[pid] = tag_index[t]
	pal = np.zeros((len(tags) + 3, 3), dtype=np.uint8)
	pal[0] = (118, 112, 100); pal[1] = (52, 74, 96); pal[2] = (70, 96, 118)
	for t, i in tag_index.items():
		pal[i] = tag_color(t, static["colors"])
	own = p_owner[small]; ctl = p_ctrl[small]
	img = pal[own].copy()
	yy, xx = np.mgrid[0:height, 0:width]
	stripe = ((xx + yy) // 4) % 2 == 0
	occ = (ctl != own) & stripe
	img[occ] = pal[ctl][occ]
	border = np.zeros((height, width), dtype=bool)
	border[:, 1:] |= own[:, 1:] != own[:, :-1]
	border[1:, :] |= own[1:, :] != own[:-1, :]
	land = own > 2
	img[border & (land | np.roll(land, 1, 1) | np.roll(land, 1, 0))] = (28, 24, 20)
	im = Image.fromarray(img)
	draw = ImageDraw.Draw(im)
	try:
		font = ImageFont.truetype("C:/Windows/Fonts/georgiab.ttf", 15)
		tfont = ImageFont.truetype("C:/Windows/Fonts/georgiab.ttf", 22)
	except OSError:
		font = tfont = ImageFont.load_default()
	ranked = sorted(summary["countries"].items(), key=lambda kv: -kv[1]["states"])[:labels]
	for tag, c in ranked:
		cap = c.get("capital")
		provs = static["states"].get(str(cap)) if cap else None
		if not provs:
			continue
		mask = np.isin(small, provs)
		if not mask.any():
			continue
		cy, cx = np.argwhere(mask).mean(axis=0)
		name = static["names"].get(tag, tag)
		draw.text((cx, cy), name, font=font, fill=(255, 250, 235), anchor="mm", stroke_width=2, stroke_fill=(20, 16, 12))
	draw.text((14, 10), title, font=tfont, fill=(255, 250, 235), stroke_width=3, stroke_fill=(20, 16, 12))
	im.convert("RGB").save(out_png, quality=88)


# ---------- the report ----------

def name(tag: str, static: dict) -> str:
	return static["names"].get(tag, tag)


def decade_rows(rows: list[dict]) -> list[dict]:
	"""The first save, the save nearest each 1 January of a year ending in 0, and the last save."""
	picks = [rows[0]]
	for year in range(1750, 1801, 10):
		best = min(rows, key=lambda r: abs(dnum(r["date"]) - year))
		if abs(dnum(best["date"]) - year) < 0.6 and best not in picks:
			picks.append(best)
	if rows[-1] not in picks:
		picks.append(rows[-1])
	return picks


def war_id(w: dict) -> str:
	a = ",".join(sorted(w["attackers"])); d = ",".join(sorted(w["defenders"]))
	return w.get("name") or f"{a} vs {d}"


def wars_timeline(rows: list[dict], static: dict) -> list[dict]:
	seen: dict = {}
	for i, r in enumerate(rows):
		active = {war_id(w): w for w in r["wars"] if w["kind"] == "active_war"}
		for wid, w in active.items():
			if wid not in seen:
				seen[wid] = {"id": wid, "first_seen": r["date"], "start": w.get("start"), "attackers": set(w["attackers"]),
					"defenders": set(w["defenders"]), "last_seen": r["date"], "ended": None, "i_last": i}
			e = seen[wid]
			e["attackers"] |= set(w["attackers"]); e["defenders"] |= set(w["defenders"]); e["last_seen"] = r["date"]; e["i_last"] = i
		for wid, e in seen.items():
			if e["ended"] is None and wid not in active and e["i_last"] == i - 1:
				e["ended"] = r["date"]
				e["outcome"] = war_outcome(rows[i - 1], r, e, static)
	return sorted(seen.values(), key=lambda e: dnum(e["start"] or e["first_seen"]))


def war_outcome(before: dict, after: dict, war: dict, static: dict) -> str:
	gained = Counter(); lost = Counter(); gone = []
	sides = {t: "attackers" for t in war["attackers"]} | {t: "defenders" for t in war["defenders"]}
	for sid, old in before["owners"].items():
		new = after["owners"].get(sid)
		if new and new != old and old in sides and new in sides and sides[old] != sides[new]:
			gained[sides[new]] += 1; lost[sides[old]] += 1
	for t in sides:
		if t in before["countries"] and t not in after["countries"]:
			gone.append(t)
	parts = []
	if gained:
		win = gained.most_common(1)[0][0]
		parts.append(f"{win} won {gained[win]} states")
	if gone:
		parts.append("ended: " + ", ".join(name(t, static) for t in gone))
	if not parts:
		parts.append("no states changed hands between the two saves (white peace or terms outside the map)")
	return "; ".join(parts)


def game_builds(run: Path) -> list[str]:
	"""The game build of each chunk, as longrun.sh read it from the copy's launcher-settings.json (rawVersion)."""
	return sorted({f.read_text().strip() for f in run.glob("game_version_c*.txt")}) or ["not recorded"]


def md_table(header: list[str], rows: list[list]) -> str:
	out = ["| " + " | ".join(header) + " |", "| " + " | ".join("---" for _ in header) + " |"]
	for r in rows:
		out.append("| " + " | ".join(str(c).replace("|", "/") for c in r) + " |")
	return "\n".join(out)


PATH_STATE = {"1": "historical", "2": "diverged", "3": "skipped"}


def path_rows(rows: list[dict], chunk_of) -> tuple[list[list], list[str]]:
	"""The historical path as designed against as played: one row per checkpoint of tools/content/data/path_checkpoints.json, with the
	beats of docs/design/alternate_history.json, the design dates (moved by global.zin_story_pace), and what the saves hold: the state
	global.zin_path_cpNN (1 historical, 2 diverged, 3 skipped, 0 pending), its way, and the save in which zin_path_cpNN_done first shows.
	Returns the table rows and the faults (a checkpoint still pending after its latest date has a beat that never fired)."""
	design = json.loads((REPO / "docs/design/alternate_history.json").read_text(encoding="utf-8"))
	cps = json.loads((REPO / "tools/content/data/path_checkpoints.json").read_text(encoding="utf-8"))["checkpoints"]
	beats = defaultdict(list)
	for b in design["beats"]:
		beats[b["cp"]].append(f"{b['id']} {b['name']}")
	last = rows[-1]
	pace = float(last["gvars"].get("zin_story_pace") or 1)
	start = dnum("1748.3.1")
	paced = lambda d: start + (dnum(d) - start) * pace if d else None
	trs, faults = [], []
	for c in sorted(cps, key=lambda c: c["n"]):
		nn = f"{c['n']:02d}"
		state = str(last["gvars"].get(f"zin_path_cp{nn}", "0")).split(".")[0]
		way = str(last["gvars"].get(f"zin_path_cp{nn}_way", "")).split(".")[0]
		when = next((r["date"].rsplit(".", 1)[0] for r in rows if f"zin_path_cp{nn}_done" in r["flags"]), "")
		latest = paced(c.get("latest"))
		if state in PATH_STATE:
			played = PATH_STATE[state] + (f", way {way}" if way and way != "0" else "")
		elif latest and dnum(last["date"]) > latest:
			played = "**overdue**"
			faults.append(f"{c['cp']} ({'; '.join(beats[c['cp']])[:120]}) still pending at {last['date'].rsplit('.', 1)[0]}, latest {c['latest']}")
		else:
			played = "pending"
		trs.append([c["cp"], "<br>".join(beats[c["cp"]]) or "-", c.get("target") or "", c.get("latest") or "", played,
			f"{when} (chunk {chunk_of(when)})" if when else ""])
	return trs, faults


def load_arcs() -> list[dict]:
	f = Path(__file__).with_name("arcs.json")
	return json.loads(f.read_text(encoding="utf-8")) if f.exists() else []


def arc_rows(rows: list[dict], arcs: list[dict]) -> list[list]:
	flag_first: dict = {}
	for r in rows:
		for f, d in r["flags"].items():
			flag_first.setdefault(f, d)
		for tag, c in r["countries"].items():
			for f, d in c["flags"].items():
				flag_first.setdefault(f"{tag}:{f}", d)
	out = []
	for arc in arcs:
		def first(patterns):
			hits = []
			for p in patterns:
				for f, d in flag_first.items():
					if fnmatch.fnmatchcase(f.split(":")[-1], p):
						hits.append((dnum(d), d, f))
			return sorted(hits)
		started = first(arc.get("start", []))
		ends = first(arc.get("end", []))
		fails = first(arc.get("fail", []))
		miles = first(arc.get("milestones", []))
		out.append([
			arc["name"],
			arc.get("expected", ""),
			f"{started[0][1].rsplit('.', 1)[0]} ({started[0][2]})" if started else "**not fired**",
			"; ".join(f"{d.rsplit('.', 1)[0]} {f}" for _, d, f in miles[:6]) + (f" (+{len(miles) - 6})" if len(miles) > 6 else ""),
			"; ".join(f"{d.rsplit('.', 1)[0]} {f}" for _, d, f in ends[:4]) or ("**no ending**" if started else ""),
			"; ".join(f"{d.rsplit('.', 1)[0]} {f}" for _, d, f in fails[:3]),
		])
	return out


def first_wars() -> list[dict]:
	"""The four wars of the first day as the applied tree starts them (common/scripted_effects/zin_first_wars.txt): each war's
	leader pair, the realms that join each side, and the passages a neutral realm gives (give_military_access)."""
	f = REPO / "common/scripted_effects/zin_first_wars.txt"
	if not f.exists():
		return []
	text = f.read_text(encoding="utf-8-sig", errors="replace")
	wars = []
	# The wars are begun in the attacker's own history under the start date (owner answer 230): declare_war_on and the allies' add_to_war
	# stand in history/countries/<ATTACKER> - *.txt; the passage is given by the opening effect zin_first_wars_open_<key>.
	for m in re.finditer(r"^zin_first_wars_open_(\w+) = \{\n(.*?)^\}", text, re.M | re.S):
		body = m.group(2)
		o = re.search(r"limit = \{\s*(\w{3}) = \{ has_war_with = (\w{3})", body)
		if not o:
			continue
		a, b = o.group(1), o.group(2)
		hist = next((REPO / "history/countries").glob(f"{a} - *.txt"), None)
		hbody = hist.read_text(encoding="utf-8-sig", errors="replace") if hist else ""
		if not re.search(rf"{a} = \{{\s*declare_war_on = \{{\s*target = {b}", hbody):
			continue
		joins = re.findall(r"(\w{3}) = \{ add_to_war = \{ targeted_alliance = (\w{3}) enemy = \w{3}", hbody)
		wars.append({"key": m.group(1), "a": a, "b": b,
			"sideA": [a] + [t for t, l in joins if l == a], "sideB": [b] + [t for t, l in joins if l == b],
			"passage": re.findall(r"(\w{3}) = \{ give_military_access = (\w{3}) \}", body)})
	return wars


def first_wars_rows(rows: list[dict], static: dict) -> list[list]:
	"""At the first save, each 1 January save and the last: is each first-day war on, how many of each side are in it, its
	casualties, how many of each side's realms with divisions fought in the year before, and the passages seen in the save."""
	pick = [r for i, r in enumerate(rows) if i in (0, len(rows) - 1) or r["date"].split(".")[1:3] == ["1", "1"]]
	trs = []
	for r in pick:
		for w in first_wars():
			war = next((x for x in r["wars"] if x["kind"] == "active_war" and {w["a"], w["b"]} <= set(x["attackers"]) | set(x["defenders"])
				and (w["a"] in x["attackers"]) != (w["b"] in x["attackers"])), None)
			inwar = set(war["attackers"]) | set(war["defenders"]) if war else set()
			def fought(side):
				armed = [t for t in side if r["countries"].get(t, {}).get("div")]
				return f"{sum(1 for t in armed if r['countries'][t]['div_combat_year'])}/{len(armed)}"
			passes = []
			for p, t in w["passage"]:
				# the save keeps a granted access as a military_access block in a relation between the two realms:
				# first = the realm let through, second = the realm that lets it through, start_date (hist-1's 1748.4.1 save)
				blocks = [{k.split("/", 1)[1]: v.strip('"') for oo, k, v in r["countries"].get(x, {}).get("access", []) if oo == o and k.startswith("military_access/")}
					for x, o in ((t, p), (p, t))]
				grant = next((b for b in blocks if b.get("first") == t and b.get("second") == p), {})
				ok = bool(grant)
				passes.append(f"{name(p, static)} to {name(t, static)}: " + (f"granted since {grant.get('start_date', '?').rsplit('.', 1)[0]}" if ok else "no access in the save"))
			trs.append([r["date"].rsplit(".", 1)[0], w["key"], "on" if war else "off",
				f"{sum(t in inwar for t in w['sideA'])}/{len(w['sideA'])} against {sum(t in inwar for t in w['sideB'])}/{len(w['sideB'])}",
				war["casualties"] if war else "", f"{fought(w['sideA'])} against {fought(w['sideB'])}", " | ".join(passes)])
	return trs


def first_war_survival(rows: list[dict], static: dict) -> list[str]:
	"""Fault L9 (the playtest of 28 November 2026): a side of a first-day war must keep land while its war runs (its zin_first_war_<key>
	flag is set), since the war ends only by its terms or story; the Grey Ford's sides are western crowns, which no peace may take land
	from before CP 18 (global.zin_path_cp18 still 0). Returns one fault line for each side that held land and then held none."""
	faults = []
	for w in first_wars():
		for t in w["sideA"] + w["sideB"]:
			held = False
			for a, b in zip(rows, rows[1:]):
				land = lambda r: r["countries"].get(t, {}).get("states", 0) > 0
				held = held or land(a)
				running = f"zin_first_war_{w['key']}" in a["flags"] or (w["key"] == "grey_ford" and float(a["gvars"].get("zin_path_cp18", 0) or 0) == 0)
				if held and running and not land(b):
					faults.append(f"{name(t, static)} ({w['key']}) holds no land at {b['date'].rsplit('.', 1)[0]} while its war runs")
					break
	return faults


def cmd_report(run: Path, out: Path) -> None:
	rows = cmd_summarise(run)
	if not rows:
		raise SystemExit("no saves")
	static = static_data()
	out.mkdir(parents=True, exist_ok=True)
	pics = out / "maps"; pics.mkdir(exist_ok=True)
	label = run.name
	hist = rows[0]["settings"].get("historical")
	lines = [f"# Long run `{label}`: {'historical' if hist == '1' else 'non-historical'} AI", ""]
	result = (run / "result.txt").read_text().strip() if (run / "result.txt").exists() else "running"
	head = (run / "repo_head.txt").read_text().strip() if (run / "repo_head.txt").exists() else "?"
	lines += [f"Run result: **{result}**. Saves read: {len(rows)}, {rows[0]['date']} to {rows[-1]['date']}. Repository head at the start: `{head}`. Game build: {', '.join(game_builds(run))}{' (the chunks ran on different builds, so the AI is not the same throughout)' if len(game_builds(run)) > 1 else ''}. Game setting in the save: historical={hist}, difficulty {rows[0]['settings'].get('difficulty')}.", ""]
	if (run / "chunks.txt").exists():
		lines += ["Chunks (each its own game session and slot take):", "", *[f"- {l}" for l in (run / "chunks.txt").read_text().splitlines()], ""]
	# realms and maps by decade
	dec = decade_rows(rows)
	lines += ["## Realms and the map by decade", ""]
	trs = []
	for r in dec:
		c = r["countries"]
		subjects = sum(1 for v in c.values() if v["overlord"])
		top = sorted(c.items(), key=lambda kv: -kv[1]["states"])[:5]
		png = pics / f"map_{r['date'].split('.')[0]}_{r['date'].split('.')[1]}.jpg"
		render_map(r, static, png, f"{label}: {r['date'].rsplit('.', 1)[0]}")
		trs.append([r["date"].rsplit(".", 1)[0], sum(1 for v in c.values() if v["states"]), subjects,
			sum(1 for w in r["wars"] if w["kind"] == "active_war"), ", ".join(f"{name(t, static)} {v['states']}" for t, v in top), f"![map](maps/{png.name})"])
	lines += [md_table(["Date", "Realms with land", "Of them subjects", "Wars on", "Largest (states)", "Map"], trs), ""]
	# great powers
	lines += ["## The great powers' rise and fall", "", "Strength is states held, factories (civilian + military + dockyards) and divisions in the field, at each decade save.", ""]
	tags = Counter()
	for r in dec:
		for t, v in r["countries"].items():
			tags[t] = max(tags[t], v["states"] + v["civ"] + v["mil"])
	top = [t for t, _ in tags.most_common(14)]
	trs = []
	for t in top:
		cells = [name(t, static) + f" ({t})"]
		for r in dec:
			v = r["countries"].get(t)
			cells.append(f"{v['states']} / {int(v['civ'] + v['mil'] + v['dock'])} / {v['div']}" if v else "gone")
		trs.append(cells)
	lines += [md_table(["Realm"] + [r["date"].split(".")[0] for r in dec], trs), ""]
	# wars
	wars = wars_timeline(rows, static)
	lines += ["## Wars", ""]
	trs = []
	for e in wars:
		trs.append([(e["start"] or e["first_seen"]).rsplit(".", 1)[0], ", ".join(name(t, static) for t in sorted(e["attackers"])),
			", ".join(name(t, static) for t in sorted(e["defenders"])), e["ended"].rsplit(".", 1)[0] if e["ended"] else "still on",
			e.get("outcome", "")])
	lines += [md_table(["Began", "Attackers", "Defenders", "Ended by", "Outcome (from the saves around its end)"], trs) if trs else "No war was seen in any save.", ""]
	# the first-day wars (fault L6): fought or idle, and Pertolor's passage in the Runaways
	trs = first_wars_rows(rows, static)
	lines += ["## The first-day wars (L6)", "", "Sides as the applied tree's start effects make them. Fought: realms of the side with divisions whose divisions fought in the year before the save. Passage: the military access the neutral realm gives each named belligerent, as the save holds it.", "",
		f"Game build: {', '.join(game_builds(run))}. Fronts form under that build's AI defaults, which ZIN's defines do not set: from 1.20.0.0 a realm deploys at most four army headquarters (five before), keeps its armies in one theatre far more (same-theatre score 1.0, 0.25 before) and holds fronts longer (freshness 55, 45 before), so a war that fought on 1.19 (the `t2-hist` harness run) may form its first fronts differently here (`docs/plans/interface_r3/07_game_update_1_20_0_0.md`).", ""]
	lines += [md_table(["Save", "War", "State", "Sides in it", "Casualties", "Fought", "Passage"], trs) if trs else "The applied tree starts no first-day war.", ""]
	sf = first_war_survival(rows, static)
	lines += ["Every side keeps land (fault L9): " + ("; ".join(sf) if sf else "yes, every side of a first-day war held land while its war ran (the Grey Ford's sides until CP 18)."), ""]
	# annexed / formed, capitals taken
	lines += ["## Realms that ended or appeared, capitals taken", ""]
	trs = []
	for a, b in zip(rows, rows[1:]):
		for t in sorted(set(a["countries"]) - set(b["countries"])):
			takers = Counter(b["owners"].get(s) for s, o in a["owners"].items() if o == t)
			trs.append([b["date"].rsplit(".", 1)[0], name(t, static), "ended", ", ".join(f"{name(k, static)} {n}" for k, n in takers.most_common(4) if k)])
		for t in sorted(set(b["countries"]) - set(a["countries"])):
			trs.append([b["date"].rsplit(".", 1)[0], name(t, static), "appeared", f"{b['countries'][t]['states']} states"])
		for t, v in b["countries"].items():
			cap = v.get("capital")
			old = a["countries"].get(t)
			if cap and old and old.get("capital") == cap:
				was = a["owners"].get(str(cap)); now = b["owners"].get(str(cap))
				if was == t and now and now != t:
					trs.append([b["date"].rsplit(".", 1)[0], name(t, static), "capital taken", f"{static['state_names'].get(str(cap), cap)} to {name(now, static)}"])
			if cap and old and old.get("capital") and old.get("capital") != cap:
				trs.append([b["date"].rsplit(".", 1)[0], name(t, static), "capital moved", f"{static['state_names'].get(str(old['capital']), old['capital'])} to {static['state_names'].get(str(cap), cap)}"])
	lines += [md_table(["By", "Realm", "What", "Detail"], trs) if trs else "None between saves.", ""]
	# the historical path, designed against played (the lead, 27 November 2026: per chunk, the big beats and their dates)
	starts = [c.get("from") or "1748.3.1" for c in json.loads((run / "state.json").read_text()).get("chunks", [])] if (run / "state.json").exists() else []
	chunk_of = lambda d: sum(1 for s in starts if dnum(s) <= dnum(d)) or "?"
	ptrs, pfaults = path_rows(rows, chunk_of)
	path_lines = [f"# Historical path of `{label}`: as designed and as played", "",
		f"To {rows[-1]['date'].rsplit('.', 1)[0]}. Design: `docs/design/alternate_history.json` (beats) and `tools/content/data/path_checkpoints.json` (dates), moved by the story pace {rows[-1]['gvars'].get('zin_story_pace') or 1}. "
		f"Played: the save's `global.zin_path_cpNN` (historical, diverged, skipped; pending while 0) and the save that first holds `zin_path_cpNN_done`. Path divergence {rows[-1]['gvars'].get('zin_path_divergence', '?')}, departure {rows[-1]['gvars'].get('zin_path_departure', '?')}.", "",
		md_table(["Checkpoint", "Beats (design)", "Target", "Latest", "As played", "Resolved by save"], ptrs), "",
		"Faults: " + ("; ".join(pfaults) if pfaults else "none (no checkpoint is past its latest date unresolved)."), ""]
	lines += ["## The historical path, as designed and as played", "", *path_lines[2:]]
	(out / "path.md").write_text("\n".join(path_lines), encoding="utf-8")
	# arcs
	arcs = load_arcs()
	if arcs:
		lines += ["## The scripted arcs", "", "First date each marker flag was set (global flags, or country flags shown as TAG:flag), from the flag dates the saves carry.", ""]
		lines += [md_table(["Arc", "Expected", "Started", "Milestones", "Ended", "Failed or skipped"], arc_rows(rows, arcs)), ""]
		names = [v for arc in arcs for v in arc.get("variables", [])]
		if names:
			lines += ["The arcs' global variables at each decade save (blank: not set):", ""]
			lines += [md_table(["Variable"] + [r["date"].split(".")[0] for r in dec], [[v] + [r["gvars"].get(v, "") for r in dec] for v in names]), ""]
	# flags timeline (all global flags, first seen)
	gf: dict = {}
	for r in rows:
		for f, d in r["flags"].items():
			gf.setdefault(f, d)
	by_year = defaultdict(list)
	for f, d in sorted(gf.items(), key=lambda kv: dnum(kv[1])):
		by_year[d.split(".")[0]].append(f)
	lines += ["## Every global flag by the year it was first set", ""]
	lines += [md_table(["Year", "Count", "Flags"], [[y, len(fs), ", ".join(fs[:60]) + (f" ... (+{len(fs) - 60})" if len(fs) > 60 else "")] for y, fs in by_year.items()]), ""]
	# AI stalls
	lines += ["## AI stalls", "", "At each save, every realm at war: divisions, how many fought in the year before the save, task forces and how many hold (mission 0), and the manpower its states hold unused.", ""]
	trs = []
	for r in rows:
		at_war = set()
		for w in r["wars"]:
			if w["kind"] == "active_war":
				at_war |= set(w["attackers"]) | set(w["defenders"])
		for t in sorted(at_war):
			v = r["countries"].get(t)
			if not v:
				continue
			flags = []
			if v["div"] and v["div_combat_year"] == 0:
				flags.append("no division fought this year")
			if v["div"] == 0:
				flags.append("no divisions")
			if v["tf"] and v["tf_idle"] == v["tf"]:
				flags.append("every fleet idle")
			if flags:
				trs.append([r["date"].rsplit(".", 1)[0], name(t, static), v["div"], v["div_combat_year"], f"{v['tf_idle']}/{v['tf']}", int(v["manpower_available"]), "; ".join(flags)])
	lines += [md_table(["Save", "Realm", "Divisions", "Fought this year", "Idle fleets", "Manpower unused", "Stall"], trs) if trs else "No stall found among realms at war.", ""]
	# events
	lines += ["## Events", ""]
	trs = []
	for a, b in zip(rows, rows[1:]):
		if "event_counter" in a and "event_counter" in b:
			span = max(dnum(b["date"]) - dnum(a["date"]), 1 / 365)
			trs.append([f"{a['date'].rsplit('.', 1)[0]} to {b['date'].rsplit('.', 1)[0]}", b["event_counter"] - a["event_counter"], int((b["event_counter"] - a["event_counter"]) / span)])
	lines += ["Events queued between saves (the save's `pending_event_counter`, every event fired in the world):", "", md_table(["Between", "Events", "Per year"], trs) if trs else "", ""]
	dump = event_dump(run)
	if dump:
		lines += ["Event counts from `debug_dumpevents` at the end (top 40), counted since the start; a hidden scheduler that runs once per realm counts each realm:", "", md_table(["Event", "Count"], dump[:40]), ""]
		blocks = event_dumps(run)
		if len(blocks) > 1:
			trs = []
			for a, b in zip(blocks, blocks[1:]):
				base = a["counts"] if a["chunk"] == b["chunk"] else {}
				delta = sorted(((c - base.get(e, 0), e) for e, c in b["counts"].items()), reverse=True)
				trs.append([f"{a['date']} to {b['date']}", sum(d for d, _ in delta), ", ".join(f"{e} {d}" for d, e in delta[:8] if d > 0)])
			lines += ["Events fired between the yearly dumps (the eight most frequent of each span):", "", md_table(["Span", "Events", "Most frequent"], trs), ""]
	else:
		lines += ["No `debug_dumpevents` output was found in the final game.log (the closing console run did not take).", ""]
	# errors and speed
	lines += ["## error.log growth and run speed", ""]
	prog = [json.loads(l) for l in (run / "progress.jsonl").read_text().splitlines()] if (run / "progress.jsonl").exists() else []
	saves_t = [(n["date"], p["t"], n["error_lines"], n["mb"]) for p in prog for n in p["new_saves"]]
	trs = []
	for (d0, t0, _, _), (d1, t1, e1, mb) in zip(saves_t, saves_t[1:]):
		trs.append([d1.rsplit(".", 1)[0], e1, mb, round((t1 - t0) / 60, 1), round((dnum(d1) - dnum(d0)) * 365 / max((t1 - t0) / 60, 0.01), 1)])
	lines += [md_table(["Save", "New error.log lines", "Save size MB", "Real minutes since last", "Game days per real minute"], trs) if trs else "", ""]
	pats = Counter()
	for f in sorted((run / "errors").glob("*.log")):
		for line in f.read_text(errors="replace").splitlines():
			pats[re.sub(r"\d+", "N", re.sub(r"^\[[^\]]*\]\[[^\]]*\]: ", "", line))[:160]] += 1
	if pats:
		lines += ["Most frequent error.log lines over the run (numbers folded to N):", "", md_table(["Count", "Line"], [[n, p] for p, n in pats.most_common(25)]), ""]
	rss = [p.get("rss_mb") for p in prog if p.get("rss_mb")]
	if rss:
		lines += [f"Game memory (resident): first {rss[0]} MB, highest {max(rss)} MB, last {rss[-1]} MB.", ""]
	(out / "report.md").write_text("\n".join(lines) + "\n", encoding="utf-8")
	(out / "summary.json").write_text(json.dumps({"label": label, "result": result, "dates": [r["date"] for r in rows],
		"wars": [{k: (sorted(v) if isinstance(v, set) else v) for k, v in e.items()} for e in wars]}, indent=1), encoding="utf-8")
	print(f"report: {out / 'report.md'}")


def event_namespaces() -> list[str]:
	"""The engine's namespace numbering: debug_dumpevents prints `<namespace id * 100000 + n> : <count>`, and the namespace id is the
	namespace's place among the unique add_namespace lines of events/*.txt in file-name order, counted from 10 (measured on the t2-hist
	run of 22 November 2026: all 125 dumped ids name an event that exists under this numbering, and no other offset or order fits)."""
	names: list[str] = []
	for f in sorted(p.name for p in (REPO / "events").glob("*.txt")):
		for m in re.finditer(r"^\s*add_namespace\s*=\s*([A-Za-z0-9_]+)", (REPO / "events" / f).read_text(encoding="utf-8-sig", errors="replace"), re.M):
			if m.group(1) not in names:
				names.append(m.group(1))
	return names


def chunk_dirs(run: Path) -> list[Path]:
	"""The game sessions of a run in order: drive/ (a single-chunk run) or drive_c1/, drive_c2/ ... (longrun.sh chunks)."""
	dirs = [d for d in run.glob("drive_c*") if d.is_dir()]
	dirs.sort(key=lambda d: int(re.sub(r"\D", "", d.name) or 0))
	return ([run / "drive"] if (run / "drive").is_dir() else []) + dirs


def event_dumps(run: Path) -> list[dict]:
	"""Every debug_dumpevents block in the run's game logs: {date, chunk, counts: {event: count}}. The counts run from the session's
	debug_events, so they start again at zero in each chunk."""
	ns = event_namespaces()
	blocks: list[dict] = []
	for chunk, d in enumerate(chunk_dirs(run)):
		log = d / "game.log"
		if not log.exists():
			continue
		cur = None
		for line in log.read_text(errors="replace").splitlines():
			head = re.search(r"\]\[(\d+\.\d+\.\d+)\.\d+\]: The following events have fired:", line)
			if head:
				cur = {"date": head.group(1), "chunk": chunk, "counts": {}}
				blocks.append(cur)
				continue
			m = re.search(r"\]: (\d+) : (\d+)\s*$", line)
			if cur is not None and m:
				k, n = divmod(int(m.group(1)), 100000)
				name = f"{ns[k - 10]}.{n}" if 0 <= k - 10 < len(ns) else m.group(1)
				cur["counts"][name] = cur["counts"].get(name, 0) + int(m.group(2))
			elif cur is not None and not m:
				cur = None
	return blocks


def event_dump(run: Path) -> list[list]:
	"""The run's total per event: the last dump of each chunk, added up."""
	blocks = event_dumps(run)
	total: Counter = Counter()
	for chunk in sorted({b["chunk"] for b in blocks}):
		total.update([b for b in blocks if b["chunk"] == chunk][-1]["counts"])
	return sorted(([e, c] for e, c in total.items()), key=lambda r: -r[1])


def cmd_compare(a: Path, b: Path, out: Path) -> None:
	ra, rb = cmd_summarise(a), cmd_summarise(b)
	static = static_data()
	out.mkdir(parents=True, exist_ok=True)
	(out / "maps").mkdir(exist_ok=True)
	lines = [f"# Long runs compared: `{a.name}` and `{b.name}`", ""]
	ga, gb = game_builds(a), game_builds(b)
	lines += [f"Game build: {a.name} {', '.join(ga)}; {b.name} {', '.join(gb)}." + ("" if ga == gb and len(ga) == 1 and ga[0] != "not recorded" else " **The two runs are not on one known build: AI defaults differ between game releases, so differences below may come from the game, not the setting.**"), ""]
	da, db = decade_rows(ra), decade_rows(rb)
	trs = []
	for x in da:
		y = min(db, key=lambda r: abs(dnum(r["date"]) - dnum(x["date"])))
		pa = out / "maps" / f"{a.name}_{x['date'].split('.')[0]}.jpg"; pb = out / "maps" / f"{b.name}_{y['date'].split('.')[0]}.jpg"
		render_map(x, static, pa, f"{a.name}: {x['date'].rsplit('.', 1)[0]}", width=1100, labels=18)
		render_map(y, static, pb, f"{b.name}: {y['date'].rsplit('.', 1)[0]}", width=1100, labels=18)
		ta = sorted(x["countries"].items(), key=lambda kv: -kv[1]["states"])[:4]; tb = sorted(y["countries"].items(), key=lambda kv: -kv[1]["states"])[:4]
		trs.append([x["date"].split(".")[0], sum(1 for v in x["countries"].values() if v["states"]), sum(1 for v in y["countries"].values() if v["states"]),
			", ".join(f"{name(t, static)} {v['states']}" for t, v in ta), ", ".join(f"{name(t, static)} {v['states']}" for t, v in tb),
			f"![a](maps/{pa.name}) ![b](maps/{pb.name})"])
	lines += ["## By decade", "", md_table(["Year", f"Realms {a.name}", f"Realms {b.name}", f"Largest {a.name}", f"Largest {b.name}", "Maps"], trs), ""]
	wa, wb = wars_timeline(ra, static), wars_timeline(rb, static)
	lines += ["## Wars", "", f"{a.name}: {len(wa)} wars; {b.name}: {len(wb)} wars.", ""]
	arcs = load_arcs()
	if arcs:
		xa = {r[0]: r for r in arc_rows(ra, arcs)}; xb = {r[0]: r for r in arc_rows(rb, arcs)}
		lines += ["## Arcs", "", md_table(["Arc", f"Started {a.name}", f"Ended {a.name}", f"Started {b.name}", f"Ended {b.name}"],
			[[k, xa[k][2], xa[k][4], xb.get(k, [""] * 6)[2], xb.get(k, [""] * 6)[4]] for k in xa]), ""]
	(out / "compare.md").write_text("\n".join(lines) + "\n", encoding="utf-8")
	print(f"compare: {out / 'compare.md'}")


def main() -> None:
	try:
		sys.stdout.reconfigure(encoding="utf-8", errors="replace")  # type: ignore[attr-defined]
	except AttributeError:
		pass
	if len(sys.argv) < 3:
		raise SystemExit(__doc__)
	cmd = sys.argv[1]
	if cmd == "summarise":
		cmd_summarise(Path(sys.argv[2]))
	elif cmd == "report":
		cmd_report(Path(sys.argv[2]), Path(sys.argv[3]))
	elif cmd == "compare":
		cmd_compare(Path(sys.argv[2]), Path(sys.argv[3]), Path(sys.argv[4]))
	elif cmd == "summary":
		s = summarise_text(read_save(Path(sys.argv[2])))
		for c in s["countries"].values():
			c.pop("flags", None)
		print(json.dumps({k: (v if k not in ("owners", "controllers", "gvars") else len(v)) for k, v in s.items()}, indent=1)[:20000])
	else:
		raise SystemExit(__doc__)


if __name__ == "__main__":
	main()
