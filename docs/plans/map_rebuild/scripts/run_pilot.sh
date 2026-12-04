#!/bin/sh
# Run the pilot build until no realm comes out in more pieces than today; realms that do are held at today's borders.
set -e
cd "$(dirname "$0")"
W="${PILOT_WORK:-/c/Users/klimp/AppData/Local/Temp/claude/76ef99b422e6b5ef/f3ee90f4-d430-4b8c-a77f-6361c251e6b3/scratchpad/pilot}"
echo '[]' > "$W/frozen_realms.json"
for i in 1 2 3 4; do
  python -B pilot_build.py | tail -3
  python -B -c "
import json,sys; W=sys.argv[1]
r=json.load(open(W+'/pilot_result.json')); f=set(json.load(open(W+'/frozen_realms.json')))
n=set(r['checks']['realms_more_pieces'])-f
print('split:', sorted(n))
json.dump(sorted(f|n), open(W+'/frozen_realms.json','w'))
sys.exit(0 if n else 3)" "$W" || continue
  break
done
