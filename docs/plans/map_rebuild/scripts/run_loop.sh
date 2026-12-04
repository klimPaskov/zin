#!/bin/sh
# Pilot build until no realm splits and no naval base loses its coast (held realms and port bays grow each round); prints the checks of each round.
# Exits 4 if the last round leaves a province under the game's floor or a one-pixel colour.
W="${PILOT_WORK:-/c/Users/klimp/AppData/Local/Temp/claude/76ef99b422e6b5ef/f3ee90f4-d430-4b8c-a77f-6361c251e6b3/scratchpad/pilot}"
cd "$(dirname "$0")"
echo '[]' > "$W/frozen_realms.json"; echo '[]' > "$W/port_bays.json"
i=0
while [ $i -lt 5 ]; do
  i=$((i+1))
  python -B pilot_build.py > "$W/build_log.txt" 2>&1 || { tail -5 "$W/build_log.txt"; exit 1; }
  if python -B -c "
import json,sys; W=sys.argv[1]
r=json.load(open(W+'/pilot_result.json')); f=set(json.load(open(W+'/frozen_realms.json')))
n=set(r['checks']['realms_more_pieces'])-f
c=r['checks']; print('round','held',sorted(f),'new split',sorted(n),'small new',len(c['provinces_under_30px_new']),'pieces',c['provinces_in_pieces'],'regions',c['regions_split_more'],'x4',c['x_crossings_in_areas'])
json.dump(sorted(f|n), open(W+'/frozen_realms.json','w'))
pb=set(json.load(open(W+'/port_bays.json'))); q={x['province'] for x in c['naval_bases_off_coast']}-pb
print('ports off coast',sorted({x['province'] for x in c['naval_bases_off_coast']}),'new bays',sorted(q))
json.dump(sorted(pb|q), open(W+'/port_bays.json','w'))
sys.exit(3 if n or q else 0)" "$W"; then break; fi
done
# the game's floor: no province under MIN_GAME_PX (pilot_build.py) and no one-pixel colour, or the game crashes at start
python -B -c "
import json,sys; c=json.load(open(sys.argv[1]+'/pilot_result.json'))['checks']
f, o = c['provinces_under_game_floor'], c['one_pixel_provinces']
print('under the game floor', f, 'one-pixel', o)
sys.exit(4 if f or o else 0)" "$W" || { echo 'FAIL: tiny or one-pixel provinces'; exit 4; }
