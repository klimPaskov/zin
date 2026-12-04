#!/bin/sh
# Combined game look of relief E4 with worker 6's pilot: two boots under ONE slot hold.
# Boot 1: overlay_P_c (terrain readable: NO_NIGHT, GB_OPACITY 0, COLORMAP_OVERLAY_STRENGTH 0). Boot 2: overlay_P_d (political daylight, NO_NIGHT only).
# The shared WSL game lock (/tmp/hoi4_wsl.lock) is taken by zin-live.sh start inside drive.sh and freed by its stop; this script
# refuses to start while the lock exists, and its EXIT trap ends the game (zin-live.sh stop frees the lock), drops the cache
# and releases the slot, so neither can outlive the run. Run only on the lead's word; take does not wait (max wait 60 s).
SLOT=/c/Users/klimp/Documents/Projects/hoi4-factory/scripts/heavy-slot.sh
TXT="ZIN relief E4 + pilot game look, map-relief"
R=/c/zmap/relief
ACC="/mnt/c/Users/klimp/OneDrive/Documents/Paradox Interactive/Hearts of Iron IV/mod/zin/tools/acceptance"
W=""
lockfree() { MSYS_NO_PATHCONV=1 wsl.exe -e bash -lc '[ ! -e /tmp/hoi4_wsl.lock ]'; }
lockfree || { echo "GAME-LOCK-HELD"; exit 3; }
sh "$SLOT" take "$TXT" 60 || { echo "SLOT-NOT-TAKEN"; exit 3; }
cleanup() {
  touch $R/drive_Pc/quit $R/drive_Pd/quit 2>/dev/null
  [ -n "$W" ] && kill -0 $W 2>/dev/null && { sleep 60; kill $W 2>/dev/null; }
  MSYS_NO_PATHCONV=1 wsl.exe -e bash -lc "cd \"$ACC\" && bash zin-live.sh stop >/dev/null 2>&1; bash drop-cache.sh 2>&1 | tail -1; [ -e /tmp/hoi4_wsl.lock ] && echo LOCK-STILL-THERE: \$(cat /tmp/hoi4_wsl.lock) || echo GAME-LOCK-FREE"
  sh "$SLOT" release "$TXT"; echo SLOT-RELEASED
}
trap cleanup EXIT
trap 'exit 1' INT TERM HUP
for t in c d; do
  lockfree || { echo "GAME-LOCK-HELD before boot $t"; exit 3; }
  D=$R/drive_P$t; N=$(ls $R/cmds_P/cmd-*.txt | wc -l)
  MSYS_NO_PATHCONV=1 wsl.exe -e bash -lc "cd \"$ACC\" && ZIN_MEM_HIGH=4500M DRIVE_OVERLAY=/mnt/c/zmap/relief/overlay_P_$t bash drive.sh /mnt/c/zmap/relief/drive_P$t" > $R/drive_P$t.log 2>&1 &
  W=$!
  i=1; prev=$D/d00.png; waited=0
  while [ $i -le $N ] && kill -0 $W 2>/dev/null; do
    if [ -e "$prev" ]; then cp $R/cmds_P/cmd-$i.txt $D/; prev=$D/done-$i; i=$((i+1)); waited=0
    else sleep 10; waited=$((waited+10)); [ $waited -gt 2400 ] && { echo "STUCK boot $t step $i"; break; }; fi
  done
  while [ ! -e "$prev" ] && kill -0 $W 2>/dev/null; do sleep 10; done
  cp $R/cmds_P/index.txt $D/ 2>/dev/null; touch $D/quit; wait $W; echo "BOOT $t EXIT $? steps $((i-1))"; tail -3 $R/drive_P$t.log; W=""
done
