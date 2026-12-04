#!/usr/bin/env bash
# Private ZIN acceptance harness, explicitly permitted by this repository's AGENTS.md.
set -euo pipefail
zin_runtime=/home/klim/.local/share/zin-acceptance-20261015
zin_game=/home/klim/games/hoi4
# ZIN_SOURCE overrides the checkout the profile copy is synced from (a clean worktree for a filming run, for example).
zin_source=${ZIN_SOURCE:-'/mnt/c/Users/klimp/OneDrive/Documents/Paradox Interactive/Hearts of Iron IV/mod/zin'}
zin_lease=zin_acceptance_20261015
export DISPLAY=:96
unset WAYLAND_DISPLAY
export SDL_VIDEODRIVER=x11 SDL_VIDEO_WINDOW_POS=0,0 SDL_AUDIODRIVER=dummy
export GALLIUM_DRIVER=llvmpipe LIBGL_ALWAYS_SOFTWARE=1
require_lease() { [[ -f /tmp/hoi4_wsl.lock && "$(cat /tmp/hoi4_wsl.lock)" == "$zin_lease" ]]; }
owned_pid() {
  local kind="$1" expected="$2" pid
  [[ -f "$zin_runtime/$kind.pid" ]] || return 1
  pid=$(cat "$zin_runtime/$kind.pid")
  [[ "$pid" =~ ^[0-9]+$ && -r /proc/$pid/comm && "$(cat /proc/$pid/comm)" == "$expected" ]] || return 1
  ! grep -q '^State:.*Z' /proc/$pid/status || return 1
  printf '%s' "$pid"
}
case "${1:-status}" in
sync)
  if pgrep -x hoi4 >/dev/null; then echo 'A Linux game is running; refusing sync'; exit 1; fi
  ZIN_RUNTIME="$zin_runtime" ZIN_SOURCE="$zin_source" python3 - <<'PY'
import pathlib,os,json,hashlib,shutil,time
runtime=pathlib.Path(os.environ['ZIN_RUNTIME']).resolve()
dest=(runtime/'profile/mod/zin').resolve()
source=pathlib.Path(os.environ['ZIN_SOURCE']).resolve()
assert dest == pathlib.Path('/home/klim/.local/share/zin-acceptance-20261015/profile/mod/zin')
def entries(root):
 # Map generator outputs plus overhaul content (separate manifest so a map rebuild never removes content).
 files={f['relativePath']:f['sha256'] for f in json.loads((root/'.hoi4-agent-world.json').read_text())['files']}
 content=root/'.zin-content.json'
 if content.exists(): files.update({f['relativePath']:f['sha256'] for f in json.loads(content.read_text())['files']})
 return files
old,new=entries(dest),entries(source)
# art/source/ (the art's provenance and manifests) is never read by the game and lanes commit to it after every apply, so its files are
# copied as the tree holds them, without the applied manifest's hash check; every file the game reads keeps the strict check (the lead,
# 28 November 2026, after 'Stale source: art/source/provenance.jsonl' stopped a long run's syncs).
loose=lambda name: name.startswith('art/source/')
def drop(p):
 try:
  fd=os.open(p,os.O_RDONLY); os.posix_fadvise(fd,0,0,os.POSIX_FADV_DONTNEED); os.close(fd)
 except OSError: pass
def target(root,name):
 p=(root/name).resolve()
 assert p.is_relative_to(root) and p!=root
 return p
for name,digest in old.items():
 p=target(dest,name)
 if p.exists():
  assert loose(name) or hashlib.sha256(p.read_bytes()).hexdigest()==digest, 'Edited private file: '+name
  # the copy is read once to check it; its pages are given back at once, or the Linux VM grows by the copy's size (about 5 GB) on every
  # sync and holds it against the Windows machine (measured 18 November 2026: commit rose 6 GB in 25 seconds)
  drop(p)
# A source file is read only when it has to be copied, and is checked against the applied manifest then ('Stale source' below). A managed
# file the copy already holds at the manifest's hash needs no source: art and its provenance committed after the apply (18 November 2026:
# art/source/provenance.jsonl, three times) must not stop a sync or a game start of the applied build, and the whole tree (about 5 GB) is
# no longer read over the Windows mount on every sync.
for name in old.keys()-new.keys():
 p=target(dest,name)
 if p.exists(): p.unlink()
# A managed file whose hash is the same in both manifests is already in the copy byte for byte (its hash was checked above), so it is
# not written again: a sync writes only what changed (the copy lives in the WSL disk image, which grows with every rewritten file).
copied=0
for name in [*new,'.hoi4-agent-world.json','descriptor.mod',*(['.zin-content.json'] if (source/'.zin-content.json').exists() else [])]:
 p=target(dest,name)
 if name in new and old.get(name)==new[name] and p.exists(): continue
 p.parent.mkdir(parents=True,exist_ok=True)
 if name in new:
  # read once, check, then write: a file a lane edits while the sync runs (art/source/provenance.jsonl on 17 November 2026) must not
  # reach the copy with bytes its manifest does not name, or every later sync refuses on it
  data=target(source,name).read_bytes()
  assert loose(name) or hashlib.sha256(data).hexdigest()==new[name], 'Stale source: '+name+' (the tree no longer holds the bytes of the applied build for a file the copy needs)'
  p.write_bytes(data)
 else: shutil.copy2(target(source,name),p)
 copied+=1
d=(dest/'descriptor.mod').read_text()
(runtime/'profile/mod/zin.mod').write_text(d+'\npath="'+str(dest)+'"\n')
logs=runtime/'profile/logs'
if logs.exists(): shutil.copytree(logs,runtime/'evidence'/('logs-'+str(time.time_ns())))
print('Synced',len(new),'managed ZIN files; removed',len(old.keys()-new.keys()),'obsolete outputs; wrote',copied)
PY
  ;;
prepare)
  [[ -f "$zin_source/map/provinces.bmp" ]] || { echo 'Generated ZIN map is missing'; exit 1; }
  [[ ! -e "$zin_runtime/profile" ]] || { echo 'Private profile already exists; refusing to replace it'; exit 1; }
  mkdir -p "$zin_runtime/profile/mod/zin" "$zin_runtime/evidence"
  rsync -a --exclude='.git' --exclude='.tmp' --exclude='docs/reference/originals' "$zin_source/" "$zin_runtime/profile/mod/zin/"
  ZIN_RUNTIME="$zin_runtime" python3 - <<'PY'
import pathlib,os,json
p=pathlib.Path(os.environ['ZIN_RUNTIME'])/'profile'
d=(p/'mod/zin/descriptor.mod').read_text()
(p/'mod/zin.mod').write_text(d+'\npath="'+str(p/'mod/zin')+'"\n')
(p/'dlc_load.json').write_text(json.dumps({'disabled_dlcs':[],'enabled_mods':['mod/zin.mod']}))
(p/'settings.txt').write_text('''language="l_english"
graphics={ size={ x=1600 y=900 } min_gui={ x=1280 y=720 } gui_scale=1.0 fullScreen=no borderless=no multi_sampling=0 vsync=no shadows=no }
master_volume=0
music_volume=0
corner_scrolling=no
autosave="NEVER"
autosave_tocloud=no
save_career_to_cloud=no
save_as_binary=no
telemetry_enabled=no
hints=no
mapRenderingOptions={ draw_terrain=yes draw_water=yes draw_borders=yes draw_trees=yes draw_rivers=yes draw_postfx=no draw_citysprawl=yes draw_shadows=no draw_weather_effects=no draw_water_reflections=no draw_units=yes draw_buildings=yes high_gfx_shaders=no draw_map_full_res=yes texture_quality=1 }
''')
(p/'pdx_settings.txt').write_text('''"Graphics"={
"display_mode"={ value="windowed" version=0 }
"windowed_resolution"={ value="1600x900" version=0 }
"renderer"={ value="opengl" version=0 }
"vsync"={ enabled=no version=0 }
}
"System"={ "language"={ value="l_english" version=0 } }
''')
PY
  echo 'Prepared isolated Linux ZIN profile'
  ;;
start)
  [[ -f "$zin_runtime/profile/mod/zin/map/provinces.bmp" ]]
  if pgrep -x hoi4 >/dev/null; then echo 'Linux HOI4 already running; leaving it untouched'; exit 1; fi
  # Steam (owner, 2 November 2026). Never during a steamcmd update. The game confirms the owned DLCs only while the Steam
  # client runs (a profile keeps none without it), so by default every run has the WSL Steam client running in Offline
  # Mode: all DLCs load and Steam reports nothing online. The run refuses unless the account is set to Offline Mode
  # (WantsOfflineMode in loginusers.vdf; the owner sets it in Steam). ZIN_STEAM=off runs with no Steam process and no DLC.
  if pgrep -f steamcmd >/dev/null; then echo 'steamcmd is running; refusing to start'; exit 1; fi
  steam_up() { pgrep -f 'steamwebhelper|ubuntu12_32/steam' >/dev/null; }
  if [[ "${ZIN_STEAM:-offline}" == off ]]; then
    if steam_up; then echo 'ZIN_STEAM=off: Steam is running; refusing to start'; exit 1; fi
  else
    grep -q '"WantsOfflineMode"[[:space:]]*"1"' "$HOME/.local/share/Steam/config/loginusers.vdf" 2>/dev/null \
      || { echo 'Steam is not set to Offline Mode (Steam menu > Go Offline); refusing to start'; exit 1; }
    if ! steam_up; then
      # Steam opens its windows on WSLg (:0); this script exports DISPLAY=:96 for the game's Xvfb screen.
      DISPLAY=:0 WAYLAND_DISPLAY=wayland-0 nohup steam -silent >"$zin_runtime/steam.log" 2>&1 </dev/null &
      for i in $(seq 1 60); do sleep 3; steam_up && break; done
      sleep 45
    fi
    steam_up || { echo 'the Steam client did not start'; exit 1; }
  fi
  if xwininfo -root >/dev/null 2>&1; then echo 'Display :96 occupied'; exit 1; fi
  (set -o noclobber; printf '%s\n' "$zin_lease" > /tmp/hoi4_wsl.lock) || { echo 'Shared game lease unavailable'; exit 1; }
  nohup Xvfb :96 -screen 0 1600x900x24 -nolisten tcp -noreset >"$zin_runtime/xvfb.log" 2>&1 </dev/null &
  echo $! >"$zin_runtime/xvfb.pid"
  for i in $(seq 1 50); do xwininfo -root >/dev/null 2>&1 && break; sleep .1; done
  glxinfo -B >"$zin_runtime/renderer.txt" 2>&1 || true
  cd "$zin_game"
  # Steam must not see the run, and WSL has no Steam client (no ~/.steam/sdk64), so the game cannot confirm DLC ownership
  # either way. With the real HOME, clicking Single Player makes the game call xdg-open and exit; an empty private HOME and
  # no Steam variables avoid that. The game's data stays in the explicit -userdir profile.
  # ZIN_DEBUG= (empty) starts without -debug, which does not pop error.log open when errors appear.
  nosteam_home="$zin_runtime/nosteam-home"; rm -rf "$nosteam_home"; mkdir -p "$nosteam_home/bin"
  # The game opens web pages through xdg-open; a missing one breaks the X connection and ends the game. This stand-in only
  # records the address in xdg-open.log, so no browser ever opens from a run.
  printf '#!/bin/sh\nprintf "%%s %%s\\n" "$(date +%%T)" "$*" >> "%s/xdg-open.log"\nexit 0\n' "$zin_runtime" > "$nosteam_home/bin/xdg-open"
  # The Linux build passes "unset LD_LIBRARY_PATH && xdg-open" to sh as one command name, so the stand-in needs that name too.
  cp "$nosteam_home/bin/xdg-open" "$nosteam_home/bin/unset LD_LIBRARY_PATH && xdg-open"
  chmod +x "$nosteam_home/bin/xdg-open" "$nosteam_home/bin/unset LD_LIBRARY_PATH && xdg-open"
  # Runs with Steam use the real HOME, where the Steam client keeps ~/.steam/sdk64/steamclient.so.
  # A game started outside Steam names itself to the Steam API by app id (394360); without it the API has no game to check.
  run_home="$nosteam_home"; steam_env=(-u SteamAppId -u SteamGameId -u STEAM_COMPAT_CLIENT_INSTALL_PATH -u SteamClientLaunch)
  [[ "${ZIN_STEAM:-offline}" != off ]] && { run_home="$HOME"; steam_env=(SteamAppId=394360 SteamGameId=394360); }
  # ZIN_MEM_HIGH (for example 4500M) starts the game in its own user scope with that memory ceiling (cgroup memory.high, no root):
  # over it the kernel gives the game's file cache back and pages its cold data to the VM's swap, so the VM takes that much of the
  # machine's RAM and no more. The game loads slower. Unset, the game starts as before.
  mem_scope=(); [[ -n "${ZIN_MEM_HIGH:-}" ]] && mem_scope=(systemd-run --user --scope -q -p "MemoryHigh=$ZIN_MEM_HIGH")
  # ZIN_GDB=<file> runs the game under gdb with diag-gdb.cmds (every C++ throw's type, the stack at a fatal signal) and writes
  # gdb's report and the game's stdout to that file: a crash in a driven run (a long-run chunk resumed from its save) is caught
  # where it happens. hoi4.pid then names the game under gdb, so status, stop, capture and the long-run poll work unchanged.
  gdb_run=(); out="$zin_runtime/hoi4.stdout.log"
  # ZIN_GDB_CMDS=<file> uses another gdb command file (for example one with a breakpoint for one fault) instead of diag-gdb.cmds
  [[ -n "${ZIN_GDB:-}" ]] && { gdb_run=(gdb -batch -x "${ZIN_GDB_CMDS:-$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)/diag-gdb.cmds}" --args); out="$ZIN_GDB"; }
  nohup "${mem_scope[@]}" env "${steam_env[@]}" HOME="$run_home" \
    PATH="$nosteam_home/bin:$PATH" \
    "${gdb_run[@]}" ./hoi4 ${ZIN_DEBUG--debug} -nofilewatcher -userdir="$zin_runtime/profile" >"$out" 2>&1 </dev/null &
  lpid=$!; echo "$lpid" >"$zin_runtime/hoi4.pid"
  if [[ -n "${ZIN_GDB:-}" ]]; then
    for i in $(seq 1 150); do gpid=$(pgrep -x -P "$lpid" hoi4) && break; sleep .2; done
    [[ -n "${gpid:-}" ]] || { echo 'the game did not start under gdb'; exit 1; }
    echo "$gpid" >"$zin_runtime/hoi4.pid"
  fi
  # Paradox's CrashReporter: on a crash the game starts it with an upload address for its minidump. ZIN's automated runs keep
  # their dumps local (the lead, 24 November 2026): this watcher stops any CrashReporter within 0.2 s, for as long as the game
  # lives and a minute after. Tested 24 November: offline, the reporter opens its window and sends nothing without a click.
  nohup bash -c 'while kill -0 "$1" 2>/dev/null; do pkill -x CrashReporter; sleep .2; done; for i in $(seq 1 300); do pkill -x CrashReporter; sleep .2; done' \
    _ "$lpid" >/dev/null 2>&1 </dev/null &
  printf 'Started ZIN PID %s, profile %s\n' "$(cat "$zin_runtime/hoi4.pid")" "$zin_runtime/profile"
  ;;
capture)
  require_lease
  pid=$(owned_pid hoi4 hoi4)
  [[ "${2:-}" =~ ^[a-z0-9_-]+$ ]]
  window=$(xdotool search --onlyvisible --pid "$pid" | tail -1)
  import -display "$DISPLAY" -window "$window" "$zin_runtime/evidence/$2.png"
  echo "$zin_runtime/evidence/$2.png"
  ;;
status)
  for pair in 'hoi4 hoi4' 'xvfb Xvfb'; do read -r kind comm <<<"$pair"; echo "$kind: $(owned_pid "$kind" "$comm" || echo stopped)"; done
  xwininfo -root -tree 2>/dev/null || true
  ;;
stop)
  require_lease
  pid=$(owned_pid hoi4 hoi4 || true)
  if [[ -n "$pid" ]]; then
    kill -TERM "$pid"
    for i in $(seq 1 50); do owned_pid hoi4 hoi4 >/dev/null || break; sleep .2; done
    if owned_pid hoi4 hoi4 >/dev/null; then echo 'Owned game has not exited; retaining display and lease'; exit 1; fi
  fi
  pkill -x CrashReporter 2>/dev/null || true
  pid=$(owned_pid xvfb Xvfb || true)
  [[ -z "$pid" ]] || kill -TERM "$pid"
  require_lease && rm -- /tmp/hoi4_wsl.lock
  ;;
*) exit 2 ;;
esac
