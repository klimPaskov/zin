#!/bin/sh
# Worker 4's shape test and corridor check (tools/migrations/roster_v2_shape.mjs, roster_v2_terrain.py, roster_v2_corridors.py) on a
# mod root's own map, with the roster's pass 12 holders (tools/content/data/world/ownership_v2_shape.json).
#   sh pilot_shape_checks.sh <modRoot> <outDir>
# The three scripts are copied into <modRoot>/tools/migrations, where they read <modRoot>/map and <modRoot>/history (their ROOT is two
# folders above themselves); nothing in the repository is written. Run on a copy of today's mod for the baseline.
set -e
R="$1"; O="$2"; Z="/c/Users/klimp/OneDrive/Documents/Paradox Interactive/Hearts of Iron IV/mod/zin"
mkdir -p "$R/tools/migrations" "$R/tools/content/data/world" "$O"
for f in roster_v2_shape.mjs roster_v2_terrain.py roster_v2_corridors.py; do cp "$Z/tools/migrations/$f" "$R/tools/migrations/$f"; done
cp "$Z/tools/content/data/world/ownership_v2_shape.json" "$R/tools/content/data/world/ownership_v2_shape.json"
( cd "$R" && python -B tools/migrations/roster_v2_terrain.py > "$O/terrain_log.txt" 2>&1 )
( cd "$R" && python -B tools/migrations/roster_v2_corridors.py tools/content/data/world/ownership_v2_shape.json "$O/corridors.json" > "$O/corridors.txt" 2>&1 ) || true
cat > "$R/tools/migrations/_shape_run.mjs" <<'EOF'
import { readFileSync, writeFileSync } from 'node:fs';
const S = await import('./roster_v2_shape.mjs');
const t = JSON.parse(readFileSync(new URL('../content/data/world/roster_v2_terrain.json', import.meta.url)));
const h = new Map(JSON.parse(readFileSync(new URL('../content/data/world/ownership_v2_shape.json', import.meta.url))).holder.map(([s, k]) => [Number(s), k]));
const all = S.shapeProblems(h, S.terrainGraph(t));
writeFileSync(process.argv[2], JSON.stringify(all, null, 1));
console.log(all.map(x => `${x.key}${x.accepted ? ' (accepted)' : ''}: ${x.why.join('; ')}`).join('\n'));
EOF
( cd "$R/tools/migrations" && node _shape_run.mjs "$O/shape.json" > "$O/shape.txt" 2>&1 )
echo "shape problems: $(grep -c . "$O/shape.txt")"; echo "corridor lines: $(grep -c . "$O/corridors.txt")"
