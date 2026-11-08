# usage: sweep.sh <label> [portraitX portraitY]
# The capture sweep: one Linux run that photographs every screen a player sees, for review against the owner's references
# (owner review of 5 November 2026: docs/plans/owner_review_20261105/README.md). Frontend: main menu, single-player menu,
# country selection, setup map. In game, paused: the map at three zoom levels, the map modes F1 to F10, every top-bar window
# (opened and closed by its own shortcut from vanilla interface/topbar.gui), the focus tree, the pause menu. Captures land in
# the run's evidence folder as <label>-NN-<name>.png in sweep order. Coordinates are those of run.sh (1600 x 900).
set -u
HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
Z="$HERE/zin-live.sh"
label=$1; px=${2:-0}; py=${3:-0}
lease() { [[ "$(cat /tmp/hoi4_wsl.lock 2>/dev/null)" == zin_acceptance_20261015 ]]; }
click() { lease || exit 9; DISPLAY=:96 xdotool mousemove "$1" "$2"; sleep .3; DISPLAY=:96 xdotool mousedown 1; sleep .4; DISPLAY=:96 xdotool mouseup 1; }
key() { lease || exit 9; DISPLAY=:96 xdotool key "$1"; sleep 1; }
wheel() { lease || exit 9; DISPLAY=:96 xdotool mousemove 800 450; for _ in $(seq "$2"); do DISPLAY=:96 xdotool click "$1"; sleep .15; done; sleep 2; }
alive() { bash "$Z" status | head -1 | grep -qv stopped; }
n=0
shot() { n=$((n + 1)); bash "$Z" capture "$(printf '%s-%02d-%s' "$label" "$n" "$1")" >/dev/null; }
# One window: open it by its shortcut, let it draw, capture, close it by the same shortcut.
window() { key "$2"; sleep 3; shot "$1"; key "$2"; sleep 1; }

bash "$Z" sync || exit 1
bash "$Z" start || exit 1
# Boot waits in seconds (menu, single player, country selection, setup map, start), as in drive.sh: long for the map of
# 8 November 2026; ZIN_BOOT_WAITS="a b c d e" overrides them.
read -r w_menu w_sp w_select w_setup w_start <<< "${ZIN_BOOT_WAITS:-300 30 360 420 420}"
sleep "$w_menu"; alive || { echo DIED-AT-MENU; bash "$Z" stop; exit 2; }
shot menu
click 800 343; sleep "$w_sp"; shot singleplayer
click 800 431; sleep "$w_select"; alive || { echo DIED-AT-SETUP; bash "$Z" stop; exit 2; }
shot select
if [[ "$px" != 0 ]]; then click "$px" "$py"; sleep 15; shot select-realm; fi
click 884 786; sleep "$w_setup"; alive || { echo DIED-AT-MAP; bash "$Z" stop; exit 2; }
shot setup-map
click 1458 858; sleep "$w_start"; alive || { echo DIED-AFTER-START; bash "$Z" stop; exit 2; }
shot start
# The map, paused: close, mid and far zoom (wheel up zooms in, down out).
wheel 4 12; shot map-close
wheel 5 8; shot map-mid
wheel 5 12; shot map-far
wheel 4 8
# Capture names must be lowercase (zin-live.sh capture accepts [a-z0-9_-] only).
for f in 1 2 3 4 5 6 7 8 9 10; do key "F$f"; sleep 3; shot "mapmode-f$f"; done
key F1; sleep 2
# Every top-bar window (vanilla interface/topbar.gui shortcuts).
window politics q
window focus alt+q
window research w
window diplomacy e
window trade r
window construction t
window production y
window deployment u
window logistics i
window army o
window navy p
window air l
window factions ctrl+q
window decisions shift+q
window intelligence shift+w
window officer-corps shift+e
alive || { echo DIED-IN-SWEEP; bash "$Z" stop; exit 2; }
key Escape; sleep 3; shot pause-menu; key Escape
echo "SWEEP-DONE $n captures"
bash "$Z" stop
