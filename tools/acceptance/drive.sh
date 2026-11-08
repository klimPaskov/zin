# usage: drive.sh <exchange-dir>   (a folder both sides can reach, e.g. under /mnt/c)
# Interactive driving of the ZIN Linux game inside ONE WSL call (the game does not outlive the call that started it).
# Boots into the default realm, captures <dir>/d00.png, then serves command files: <dir>/cmd-N.txt holds xdotool actions
# one per line ("sleep S" sleeps); after running it the driver captures <dir>/dN.png and writes <dir>/done-N. A file
# <dir>/quit, or 45 minutes without a command, ends the session: logs copied to <dir>, game and Steam stopped.
# Each line is split into words, so "type a b" types "ab": type one word per line with "key space" between. The opening
# events pause the game (close them first), and the game console stopped taking input after its first command in one run.
# "rec NAME SECONDS X Y W H" records a clip of that screen region to <dir>/NAME.mp4 (H.264, 30 fps, scaled to 1920 wide) while the next lines run.
HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
Z="$HERE/zin-live.sh"; P=/home/klim/.local/share/zin-acceptance-20261015; D=${1:?usage: drive.sh <exchange-dir>}
pgrep -af "games/hoi4/hoi4" | grep -v -e pgrep -e linux_build_migrate && { echo "HOI4 already running"; exit 3; }
rm -rf "$D"; mkdir -p "$D"
c() { DISPLAY=:96 xdotool mousemove "$1" "$2"; sleep .3; DISPLAY=:96 xdotool mousedown 1; sleep .4; DISPLAY=:96 xdotool mouseup 1; }
cap() { bash "$Z" capture "drive-$1" >/dev/null && cp "$P/evidence/drive-$1.png" "$D/$1.png"; }
# DRIVE_OVERLAY=<overlay dir, WSL path> boots "live ZIN + test overlay" (overlay-build.mjs); the live mod is restored at the end.
if [[ -n ${DRIVE_OVERLAY:-} ]]; then bash "$HERE/overlay-sync.sh" "$DRIVE_OVERLAY" | tail -1 || exit 1; else bash "$Z" sync || exit 1; fi
bash "$Z" start || exit 1
# Boot waits in seconds (menu, single player, country selection, setup map, start): the 15,498-province map of 8 November
# 2026 loads in about four minutes, so the defaults are long; ZIN_BOOT_WAITS="a b c d e" overrides them.
read -r w_menu w_sp w_select w_setup w_start <<< "${ZIN_BOOT_WAITS:-300 30 360 420 420}"
sleep "$w_menu"; c 800 343; sleep "$w_sp"; c 800 431; sleep "$w_select"; c 884 786; sleep "$w_setup"; c 1458 858; sleep "$w_start"
cap d00; echo ready > "$D/ready"
n=1; idle=0
while [[ ! -f "$D/quit" && $idle -lt 2700 ]]; do
  if [[ -f "$D/cmd-$n.txt" ]]; then
    while IFS= read -r a; do [[ -z "$a" ]] && continue
      if [[ $a == sleep* ]]; then sleep ${a#sleep }
      elif [[ $a == rec\ * ]]; then read -r _ name secs x y w h <<< "$a"
        ffmpeg -loglevel error -y -f x11grab -framerate 30 -video_size "${w}x${h}" -i ":96+$x,$y" -t "$secs" -vf "scale=1920:-2:flags=lanczos" -c:v libx264 -preset veryfast -crf 16 -pix_fmt yuv420p "$D/$name.mp4" </dev/null &
      else DISPLAY=:96 xdotool $a; sleep .3; fi; done < <(tr -d '\r' < "$D/cmd-$n.txt")
    wait
    cap "d$n"; touch "$D/done-$n"; n=$((n + 1)); idle=0
  else sleep 1; idle=$((idle + 1)); fi
  bash "$Z" status | head -1 | grep -q stopped && { echo GAME-DIED; break; }
done
cp "$P/profile/logs/error.log" "$P/profile/logs/game.log" "$D/" 2>/dev/null
bash "$Z" stop; sleep 15; pgrep -f "games/hoi4/hoi4" >/dev/null && { sleep 20; bash "$Z" stop; }
[[ -n ${DRIVE_OVERLAY:-} ]] && ! pgrep -f "games/hoi4/hoi4" >/dev/null && bash "$Z" sync | tail -1
# close Steam after every run
steam -shutdown >/dev/null 2>&1
for _ in $(seq 1 45); do sleep 2; [ "$(pgrep -fc 'steamwebhelper|ubuntu12_32/steam')" = 0 ] && break; done
echo DRIVE-END
