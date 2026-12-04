#!/bin/sh
# World build re-cut round 14 (zin-world-3, 4/5 Dec 2026): the cell fill (recut_fill.py), the local relief lines, the land state sizes,
# the watershed state splits; Seyrun and the Unrelieved placed by point. One heavy slot, released on exit. The shape check follows.
set -u
SLOT=/c/Users/klimp/Documents/Projects/hoi4-factory/scripts/heavy-slot.sh
TEXT="zin-lane: world-build re-cut round 14 (scratch C:/zworld), world-build lane zin-world-3"
SCR=/c/Users/klimp/AppData/Local/Temp/claude/s/475534148087/scratchpad
export WB_WORK='C:\Users\klimp\AppData\Local\Temp\claude\s\475534148087\scratchpad\wb14'
export WB_EDGE='C:\zmap\relief\world\edge_clean_bays'
mkdir -p "$SCR/wb14"
# the work folder's inputs from round 13's (the province raster cache, the proposal overrides and point rulings)
for f in ids.npy overrides.json point_rulings.json; do [ -f "$SCR/wb14/$f" ] || cp "$SCR/wb/$f" "$SCR/wb14/$f"; done
echo "pid $$"
sh "$SLOT" take "$TEXT" 3000
rc=$?
if [ $rc -ne 0 ]; then echo "take failed rc=$rc"; exit $rc; fi
release() { sh "$SLOT" release "$TEXT"; }
trap release EXIT
cd "/c/Users/klimp/OneDrive/Documents/Paradox Interactive/Hearts of Iron IV/mod/zin/docs/plans/world_build/scripts" || exit 1
date; echo "== world_recut"
python -B world_recut.py; rc=$?
echo "world_recut rc=$rc"
if [ $rc -ne 0 ]; then exit $rc; fi
date; echo "== shape check"
python -B shape_check.py | head -20
date; echo "== recut_files"
python -B recut_files.py 'C:\zworld' || exit 1
date; echo "== map_inspect quality"
node world_mcp.mjs /c/zworld/config.json /c/zworld/calls/qfull.json || exit 1
date; echo "== pieces harness"
python -B ../pending/prove_pieces.py
rm -rf __pycache__
date; echo "== done"
