#!/bin/sh
# Restage the current UI source (no art, no reskin) and lay it over the scratch mod root (ZUIC, default C:/zuic).
# First time: copy the applied interface/, gfx/interface, gfx/fonts, gfx/FX, localisation, common/scripted_* and descriptor.mod into $ZUIC/root/mods/zin (real copies, no junctions), then run this.
# node ui_stage.mjs [steps] -> $ZUIC/staged; cp over the root; render with: node ui_render.mjs <label> <window> [WxH,WxH] [scenario.json]
HERE="$(cd "$(dirname "$0")" && pwd)"
ZUIC="${ZUIC:-C:/zuic}"
cd "$HERE/../../../../.." || exit 1
node "$HERE/ui_stage.mjs" "$@" 2>&1 | grep -v "^ok"
cp -r "$ZUIC/staged/." "$ZUIC/root/mods/zin/"
echo restaged
