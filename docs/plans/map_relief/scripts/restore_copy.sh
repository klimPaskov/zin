#!/bin/sh
# Put the Linux copy back to the tree after a run whose closing sync refused (overlay files left in it). One zin-lane slot,
# released on exit; refuses while the WSL game lock exists or a Linux game runs. Build bytes for files committed after the apply
# come from git history (fill_pre.py), as in run_look.sh.
SLOT=/c/Users/klimp/Documents/Projects/hoi4-factory/scripts/heavy-slot.sh
TXT="zin-lane: map-relief restore the Linux copy"
ACC="/mnt/c/Users/klimp/OneDrive/Documents/Paradox Interactive/Hearts of Iron IV/mod/zin/tools/acceptance"
S="/c/Users/klimp/OneDrive/Documents/Paradox Interactive/Hearts of Iron IV/mod/zin/docs/plans/map_relief/scripts"
PP="/mnt/c/Users/klimp/OneDrive/Documents/Paradox Interactive/Hearts of Iron IV/mod/zin/docs/plans/map_relief/scripts/preplace.py"
sh "$SLOT" take "$TXT" ${MAXWAIT:-1200} || { echo SLOT-NOT-TAKEN; exit 3; }
trap 'sh "$SLOT" release "$TXT"; echo SLOT-RELEASED' EXIT
MSYS_NO_PATHCONV=1 wsl.exe -e bash -lc "[ -e /tmp/hoi4_wsl.lock ] && { echo GAME-LOCK-HELD; exit 3; }; pgrep -x hoi4 && { echo GAME-RUNNING; exit 3; }; cd \"$ACC\" && bash zin-live.sh sync 2>&1 | tail -2" | tee /c/zmap/relief/restore.log
grep -q -E 'Synced [0-9]+ managed' /c/zmap/relief/restore.log && echo RESTORE-OK && exit 0
grep -q 'Stale source' /c/zmap/relief/restore.log || { echo RESTORE-REFUSED; exit 3; }
MSYS_NO_PATHCONV=1 wsl.exe -e bash -lc "python3 \"$PP\" settle && python3 \"$PP\" list" || exit 3
(cd "$S" && python fill_pre.py) || exit 3
MSYS_NO_PATHCONV=1 wsl.exe -e bash -lc "python3 \"$PP\" write && cd \"$ACC\" && bash zin-live.sh sync 2>&1 | tail -2" | tee /c/zmap/relief/restore.log
grep -q -E 'Synced [0-9]+ managed' /c/zmap/relief/restore.log && echo RESTORE-OK || { echo RESTORE-REFUSED; exit 3; }
