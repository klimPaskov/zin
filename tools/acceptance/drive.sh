# usage: drive.sh <exchange-dir>   (a folder both sides can reach, e.g. under /mnt/c)
# Interactive driving of the ZIN Linux game inside ONE WSL call (the game does not outlive the call that started it).
# Boots into the default realm, captures <dir>/d00.png, then serves command files: <dir>/cmd-N.txt holds xdotool actions
# one per line ("sleep S" sleeps); after running it the driver captures <dir>/dN.png and writes <dir>/done-N. A file
# <dir>/quit, or 45 minutes without a command, ends the session: logs copied to <dir>, game and Steam stopped.
# Each line is split into words, so "type a b" types "ab": type one word per line with "key space" between. The opening
# events pause the game (close them first), and the game console stopped taking input after its first command in one run.
# "rec NAME SECONDS X Y W H" records a clip of that screen region to <dir>/NAME.mp4 (H.264, 30 fps, scaled to 1920 wide) while the next lines run.
# Window checks (after b2, 23 November 2026: fixed clicks opened other windows and the steps shot them). A reference picture REF is
# refs/REF.png (DRIVE_REFS, default docs/plans/interface_r3/capture/refs), looked for in the box X0..X1, Y0..Y1 of a fresh capture by
# screen_find.py (TOL: its tolerance, default 18):
#   "ensure REF X0 Y0 X1 Y1 KEY"   the window is open: when REF is not there, KEY is pressed and REF looked for again, at most twice
#   "expect REF X0 Y0 X1 Y1 [TOL]" REF is there
#   "clickon REF X0 Y0 X1 Y1 [TOL]" a click on the centre of the place where REF is
# When a check fails the rest of the command is skipped and no picture is taken: <dir>/dN.miss says which line failed and its score.
HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
Z="$HERE/zin-live.sh"; P=/home/klim/.local/share/zin-acceptance-20261015; D=${1:?usage: drive.sh <exchange-dir>}
REFS=${DRIVE_REFS:-$HERE/../../docs/plans/interface_r3/capture/refs}
pgrep -af "games/hoi4/hoi4" | grep -v -e pgrep -e linux_build_migrate && { echo "HOI4 already running"; exit 3; }
rm -rf "$D"; mkdir -p "$D"
c() { DISPLAY=:96 xdotool mousemove "$1" "$2"; sleep .3; DISPLAY=:96 xdotool mousedown 1; sleep .4; DISPLAY=:96 xdotool mouseup 1; }
# a capture is tried three times (b2's d2 was lost to one "import: time limit exceeded"); a capture that still fails is listed
cap() {
  local t
  for t in 1 2 3; do bash "$Z" capture "drive-$1" >/dev/null 2>&1 && cp "$P/evidence/drive-$1.png" "$D/$1.png" && return 0; sleep 2; done
  echo "$1" >> "$D/capture-failures.txt"; return 1
}
# look REF X0 Y0 X1 Y1 [TOL]: prints "x y score" and succeeds when REF is in the box of a fresh capture
look() {
  local t
  for t in 1 2 3; do bash "$Z" capture drive-probe >/dev/null 2>&1 && break; sleep 2; done
  python3 "$HERE/screen_find.py" "$P/evidence/drive-probe.png" "$REFS/$1.png" "$2" "$3" "$4" "$5" ${6:-}
}
# check LINE: runs a check line; fails (and writes dN.miss) when its window or picture is not there
check() {
  local kind ref x0 y0 x1 y1 last out try
  read -r kind ref x0 y0 x1 y1 last <<< "$1"
  case $kind in
    ensure)
      for try in 0 1 2; do
        out=$(look "$ref" "$x0" "$y0" "$x1" "$y1") && return 0
        [[ $try -lt 2 ]] && { DISPLAY=:96 xdotool key "$last"; sleep 2.5; }
      done ;;
    expect) out=$(look "$ref" "$x0" "$y0" "$x1" "$y1" $last) && return 0 ;;
    clickon) if out=$(look "$ref" "$x0" "$y0" "$x1" "$y1" $last); then read -r cx cy _ <<< "$out"; c "$cx" "$cy"; return 0; fi ;;
  esac
  echo "$1 -> ${out:-no capture}" >> "$D/d$n.miss"; return 1
}
# DRIVE_OVERLAY=<overlay dir, WSL path> boots "live ZIN + test overlay" (overlay-build.mjs); the live mod is restored at the end.
# The overlay sync's own exit status decides: piped straight into tail, a refused sync ("Stale overlay source") still started the game
# without the overlay (15 November 2026).
if [[ -n ${DRIVE_OVERLAY:-} ]]; then
  ov_out=$(bash "$HERE/overlay-sync.sh" "$DRIVE_OVERLAY" 2>&1) || { echo "$ov_out" | tail -1; echo "overlay sync refused; not starting"; exit 1; }
  echo "$ov_out" | tail -1
else bash "$Z" sync || exit 1; fi
bash "$Z" start || exit 1
# Boot waits in seconds (menu, single player, country selection, setup map, start): the 15,498-province map of 8 November
# 2026 loads in about four minutes, so the defaults are long; ZIN_BOOT_WAITS="a b c d e" overrides them.
read -r w_menu w_sp w_select w_setup w_start <<< "${ZIN_BOOT_WAITS:-300 30 360 420 420}"
# DRIVE_FRONTEND=1 also captures the frontend on the way in: f1 main menu, f2 single player, f3 country selection, f4 setup map.
fe() { [[ -n ${DRIVE_FRONTEND:-} ]] && cap "$1"; }
# DRIVE_TABS="x1 x2 ..." (with DRIVE_FRONTEND) also clicks each region tab of the country selection (the tab row at y 430) and captures f3_1,
# f3_2 ... ; then it clicks the first tab and the default realm's portrait again, so the boot goes on with the default realm.
# The default realm's portrait is found from the applied files: its place in the realm row is its place among the bookmark's great realms
# (common/bookmarks/world.txt: the entries without `minor = yes`, in file order, which the row keeps because the bookmark sets
# sort_unplayed_first = no; without it the engine moves the realms this profile has played to the end of the row), and its centre follows
# the row's slot width: the first slot starts at x 204 at 1600 x 900 and a portrait's centre is 74 px into its slot
# (frontendgamesetupview.gui: the window at x 189, the grid at x 15, the portrait at x 17 and 115 wide). DRIVE_SELECT="x y" overrides it.
select_xy() {
  [[ -n ${DRIVE_SELECT:-} ]] && { echo "$DRIVE_SELECT"; return; }
  local gui="$P/profile/mod/zin/interface/frontendgamesetupview.gui" book="$P/profile/mod/zin/common/bookmarks/world.txt" slot idx
  slot=$(awk '/name ="countries"$/ { f = 1 } f && /slotsize/ { if (match($0, /width = [0-9]+/)) { print substr($0, RSTART + 8, RLENGTH - 8); exit } }' "$gui" 2>/dev/null)
  idx=$(tr -d '\r' < "$book" 2>/dev/null | awk '
    /^\t\tdefault_country *=/ { def = $0; sub(/.*= *"?/, "", def); sub(/".*/, "", def) }
    /^\t\tsort_unplayed_first *= *no/ { fixed = 1 }
    function close_entry() { if (tag != "" && !minor) majors[n++] = tag }
    /^\t\t"[^"]+" *= *\{/ { close_entry(); tag = $1; gsub(/"/, "", tag); minor = 0 }
    /^\t\t\tminor *= *yes/ { minor = 1 }
    END { close_entry(); for (i = 0; i < n; i++) if (majors[i] == def) { print i; break }
          if (!fixed) print "select_xy: the bookmark lets the engine move played realms to the end of the row; the click may miss " def > "/dev/stderr" }')
  [[ -n $idx ]] || { echo "select_xy: no default realm among the great realms of $book" >&2; idx=0; }
  # 17 November 2026: the window is 1256 wide and centred (x 172 at 1600), the grid at x 54, a slot 128 wide
  echo "$((226 + idx * ${slot:-128} + 64)) 225"
}
tabs() {
  # the realm is always chosen by a click on its portrait; the region tabs are captured only when DRIVE_TABS names their x (row y DRIVE_TAB_Y)
  if [[ -n ${DRIVE_FRONTEND:-} && -n ${DRIVE_TABS:-} ]]; then
    local i=0 x; for x in $DRIVE_TABS; do i=$((i + 1)); c "$x" "${DRIVE_TAB_Y:-430}"; sleep 2; cap "f3_$i"; done
    set -- $DRIVE_TABS; c "$1" "${DRIVE_TAB_Y:-430}"; sleep 2
  fi
  c $(select_xy); sleep 2
}
# The menu's clicks at 1600 x 900: Single Player and New Game are tablets of the centred menu (frontendmainview.gui, both windows
# centred, so a frame's top is 450 + y - height / 2: the main panel at 146 and 402 high, its Single Player button at 48; the single
# player window at 80 and 270 high, its New Game button at 92; buttons 36 high). Build 07cd1de1e (28 November 2026) moved them from
# 508 and 552 to 461 and 505, and the old 508 opened Multiplayer in every boot. Select Country is the selection's button
# (frontendgamesetupview.gui: the window at 172, 100, the button at 636, 606). Each can be overridden: DRIVE_SP, DRIVE_NEW, DRIVE_SELECT_BTN, DRIVE_PLAY.
sleep "$w_menu"; fe f1; c ${DRIVE_SP:-800 461}; sleep "$w_sp"; fe f2; c ${DRIVE_NEW:-800 505}; sleep "$w_select"; fe f3; tabs; c ${DRIVE_SELECT_BTN:-883 724}; sleep "$w_setup"; fe f4; c ${DRIVE_PLAY:-1458 858}; sleep "$w_start"
# A run that is still on the main menu has captured nothing of the game: say so and end, rather than take thirty pictures of the menu.
cap d00
if [[ -f "$D/f1.png" ]] && cmp -s "$D/f1.png" "$D/d00.png"; then echo 'STILL-AT-MENU: the menu clicks missed; no game captures taken'; touch "$D/quit"; fi
[[ -f "$D/quit" ]] || echo ready > "$D/ready"
n=1; idle=0
while [[ ! -f "$D/quit" && $idle -lt 2700 ]]; do
  if [[ -f "$D/cmd-$n.txt" ]]; then
    miss=""
    while IFS= read -r a; do [[ -z "$a" || $a == \#* ]] && continue
      if [[ $a =~ ^(ensure|expect|clickon)\  ]]; then check "$a" || { miss=1; break; }
      elif [[ $a == sleep* ]]; then sleep ${a#sleep }
      elif [[ $a == rec\ * ]]; then read -r _ name secs x y w h <<< "$a"
        ffmpeg -loglevel error -y -f x11grab -framerate 30 -video_size "${w}x${h}" -i ":96+$x,$y" -t "$secs" -vf "scale=1920:-2:flags=lanczos" -c:v libx264 -preset veryfast -crf 16 -pix_fmt yuv420p "$D/$name.mp4" </dev/null &
      else DISPLAY=:96 xdotool $a; sleep .3; fi; done < <(tr -d '\r' < "$D/cmd-$n.txt")
    wait
    [[ -z $miss ]] && cap "d$n"; touch "$D/done-$n"; n=$((n + 1)); idle=0
  else sleep 1; idle=$((idle + 1)); fi
  bash "$Z" status | head -1 | grep -q stopped && { echo GAME-DIED; break; }
done
# text.log lists the localisation key collisions the error log only counts (whether the same keys collide on every run)
cp "$P/profile/logs/error.log" "$P/profile/logs/game.log" "$P/profile/logs/text.log" "$D/" 2>/dev/null
bash "$Z" stop; sleep 15; pgrep -f "games/hoi4/hoi4" >/dev/null && { sleep 20; bash "$Z" stop; }
[[ -n ${DRIVE_OVERLAY:-} ]] && ! pgrep -f "games/hoi4/hoi4" >/dev/null && bash "$Z" sync | tail -1
# close Steam after every run
steam -shutdown >/dev/null 2>&1
for _ in $(seq 1 45); do sleep 2; [ "$(pgrep -fc 'steamwebhelper|ubuntu12_32/steam')" = 0 ] && break; done
echo DRIVE-END
