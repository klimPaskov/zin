# usage: sh hold_slot.sh RUN_DIR
# Takes the pool's exclusive slot for the Windows playtest, writes RUN_DIR/slot.taken, and holds it until RUN_DIR/slot.release
# exists (or 06:15 local), then releases it in an EXIT trap so no hold outlives the run.
RUN=${1:?usage: hold_slot.sh RUN_DIR}
HS=/c/Users/klimp/Documents/Projects/hoi4-factory/scripts/heavy-slot.sh
TEXT="zin-lane: Windows playtest (Live Tools), playtester session"
sh "$HS" take --exclusive "$TEXT" 3600 || { echo "take failed: $?" > "$RUN/slot.failed"; exit 1; }
trap 'sh "$HS" release "$TEXT"; echo released > "$RUN/slot.released"' EXIT
date +%H:%M:%S > "$RUN/slot.taken"
while [ ! -f "$RUN/slot.release" ]; do
  [ "$(date +%H%M)" -ge 0615 ] && [ "$(date +%H%M)" -lt 1200 ] && break
  sleep 5
done
