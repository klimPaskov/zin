#!/usr/bin/env bash
# One diagnostic start of the isolated Linux ZIN copy under strace: the last files the game opened before it died, any
# failed allocation (ENOMEM with its size), and the memory use every three seconds. Mirrors the start block of zin-live.sh
# and never syncs. usage: diag-strace.sh <output file> [seconds, default 300]. The trace slows loading about threefold.
set -u
rt=/home/klim/.local/share/zin-acceptance-20261015
game=/home/klim/games/hoi4
lease=zin_acceptance_20261015
out="$1"; secs="${2:-300}"
export DISPLAY=:96
command -v strace >/dev/null || { echo 'no strace'; exit 1; }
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
( while sleep 3; do p=$(pgrep -x hoi4 | head -1); [[ -n "$p" ]] && echo "$(date +%T) rss_kb=$(awk '/VmRSS/{print $2}' /proc/$p/status 2>/dev/null) avail_kb=$(awk '/MemAvailable/{print $2}' /proc/meminfo)"; done ) > /tmp/zin_rss.log 2>&1 &
mon=$!
env SteamAppId=394360 SteamGameId=394360 HOME="$HOME" PATH="$nh/bin:$PATH" \
  timeout -s KILL "$secs" strace -f -tt -e trace=openat,mmap,brk -o /tmp/zin_strace.log ./hoi4 -debug -nofilewatcher -userdir="$rt/profile" >/dev/null 2>&1 </dev/null
echo "exit $?" > "$out"
kill "$mon" 2>/dev/null
pkill -x hoi4 2>/dev/null
kill "$xpid" 2>/dev/null
[[ "$(cat /tmp/hoi4_wsl.lock 2>/dev/null)" == "$lease" ]] && rm -f /tmp/hoi4_wsl.lock
{ echo '--- rss'; tail -12 /tmp/zin_rss.log; echo '--- failed or huge maps'; grep -E 'ENOMEM' /tmp/zin_strace.log | tail -8; echo '--- last opens'; grep 'openat' /tmp/zin_strace.log | grep -v ENOENT | tail -25; echo '--- last lines'; tail -12 /tmp/zin_strace.log; } >> "$out" 2>&1
echo finished
