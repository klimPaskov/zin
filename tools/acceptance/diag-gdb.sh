#!/usr/bin/env bash
# One diagnostic start of the isolated Linux ZIN copy under gdb, to read an uncaught exception or a fatal signal.
# Mirrors the start block of zin-live.sh (same lease, display, Steam rule and launch line); it never syncs, so it tests the
# Linux copy as it is. usage: diag-gdb.sh <output file> [seconds, default 180]. Still alive at the limit means no crash.
# The commands file diag-gdb.cmds prints the type of every C++ exception thrown and the stack at a fatal signal.
set -u
rt=/home/klim/.local/share/zin-acceptance-20261015
game=/home/klim/games/hoi4
lease=zin_acceptance_20261015
cmds="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)/diag-gdb.cmds"; out="$1"; secs="${2:-180}"
export DISPLAY=:96
pgrep -x hoi4 >/dev/null && { echo 'a game is running; refusing'; exit 1; }
pgrep -f steamcmd >/dev/null && { echo 'steamcmd is running; refusing'; exit 1; }
grep -q '"WantsOfflineMode"[[:space:]]*"1"' "$HOME/.local/share/Steam/config/loginusers.vdf" || { echo 'Steam is not in Offline Mode; refusing'; exit 1; }
pgrep -f 'steamwebhelper|ubuntu12_32/steam' >/dev/null || { echo 'the Steam client is not running; refusing'; exit 1; }
xwininfo -root >/dev/null 2>&1 && { echo 'display :96 occupied'; exit 1; }
(set -o noclobber; printf '%s\n' "$lease" > /tmp/hoi4_wsl.lock) || { echo 'lease unavailable'; exit 1; }
nohup Xvfb :96 -screen 0 1600x900x24 -nolisten tcp -noreset >"$rt/xvfb.log" 2>&1 </dev/null &
xpid=$!
for i in $(seq 1 50); do xwininfo -root >/dev/null 2>&1 && break; sleep .1; done
nh="$rt/nosteam-home"; mkdir -p "$nh/bin"
if [[ ! -x "$nh/bin/xdg-open" ]]; then printf '#!/bin/sh\nexit 0\n' > "$nh/bin/xdg-open"; chmod +x "$nh/bin/xdg-open"; fi
cd "$game"
env SteamAppId=394360 SteamGameId=394360 HOME="$HOME" PATH="$nh/bin:$PATH" \
  timeout -s KILL "$secs" gdb -batch -x "$cmds" --args ./hoi4 -debug -nofilewatcher -userdir="$rt/profile" >"$out" 2>&1 </dev/null
echo "gdb exit $?" >>"$out"
pkill -x hoi4 2>/dev/null
kill "$xpid" 2>/dev/null
[[ "$(cat /tmp/hoi4_wsl.lock 2>/dev/null)" == "$lease" ]] && rm -f /tmp/hoi4_wsl.lock
echo finished
