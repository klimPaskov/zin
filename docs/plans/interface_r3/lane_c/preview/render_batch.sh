#!/bin/sh
# Lane C2: one batched render of the windows named on the command line, under one ZIN slot (released by an EXIT trap).
# sh render_batch.sh "<what>" <label>:<window>[:<WxH>] ...   -> C:/zuic/out/<label>_*.png
# Needs the scratch root (restage.sh) and "released" from the UI night lane first.
HERE="$(cd "$(dirname "$0")" && pwd)"
SLOT=/c/Users/klimp/Documents/Projects/hoi4-factory/scripts/heavy-slot.sh
what="$1"; shift
TEXT="zin-lane: ui c2 render $what"
sh "$SLOT" take "$TEXT" 7200
rc=$?
[ $rc -eq 0 ] || { echo "no slot ($rc)"; exit $rc; }
trap 'sh "$SLOT" release "$TEXT"' EXIT
for job in "$@"; do
  label="${job%%:*}"; rest="${job#*:}"; win="${rest%%:*}"; res="${rest#*:}"
  [ "$res" = "$rest" ] && res=1600x900
  # sample content (the owner's rule): samples/<label>.json when it exists
  sample="$HERE/samples/$label.json"; [ -f "$sample" ] || sample=
  node "$HERE/ui_render.mjs" "$label" "$win" "$res" $sample 2>&1 | tail -4
done
