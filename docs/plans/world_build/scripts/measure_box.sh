#!/bin/sh
# One tuning round of the re-cut on a trial box: world_recut.py (WB_ONLY), recut_files.py into C:\zworld, then hoi4.map_inspect's border
# quality scoped to the box; prints the state and realm enrichment and straightness. Settings come from the environment (WB_*).
#   WB_ONLY=2780,1700,3800,2560 WB_C_STATE=0.004 sh measure_box.sh <tag>
set -e
cd "$(dirname "$0")"
W="${WB_WORK:-C:/Users/klimp/AppData/Local/Temp/claude/76ef99b422e6b5ef/4664847b-5392-4158-95c8-c2b4b286c15c/scratchpad/wb}"
TAG="${1:-round}"
python -B world_recut.py > "$W/measure_$TAG.txt" 2>&1
python -B recut_files.py 'C:\zworld' >> "$W/measure_$TAG.txt" 2>&1
IFS=, read X0 Y0 X1 Y1 <<EOF
$WB_ONLY
EOF
cat > /c/zworld/calls/qbox.json <<EOF
{"tool": "hoi4.map_inspect", "arguments": {"quality": true, "qualityScope": {"box": {"x": $X0, "y": $Y0, "width": $((X1 - X0)), "height": $((Y1 - Y0))}}}}
EOF
node world_mcp.mjs /c/zworld/config.json /c/zworld/calls/qbox.json >> "$W/measure_$TAG.txt" 2>&1
python -B - "$TAG" <<'PY'
import json, glob, os, sys
fs = [f for f in glob.glob('C:/zworld/workspaces/*/artifacts/*/*/map-border-quality.*.json') if not f.endswith('.manifest.json')]
f = max(fs, key=os.path.getmtime)
rep = json.load(open(f, encoding='utf-8'))['report']
out = {L['layer']: dict(enrich=L['natural']['enrichment'], straight=L['straightness']['fraction'], runs=L['artificialRuns']['count']) for L in rep['layers']}
print(sys.argv[1], json.dumps(out))
PY
rm -rf __pycache__
