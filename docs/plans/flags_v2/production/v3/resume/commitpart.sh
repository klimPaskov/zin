#!/bin/bash
# Worker 7: finalize, record and commit one flags v3 install part.  commitpart.sh <part dir> <previous passed lists comma>
set -e
cd "/c/Users/klimp/OneDrive/Documents/Paradox Interactive/Hearts of Iron IV/mod/zin"
S="C:/Users/klimp/AppData/Local/Temp/claude/76ef99b422e6b5ef/9e8188c7-8719-47a0-bfbb-03c9ce855bed/scratchpad"
D=$1; PREV=$2
V=docs/plans/flags_v2/production/v3
python $S/finalize.py $D
J=$(ls $V/jobs/*.json | tr '\n' ',' | sed 's/,$//')
python docs/plans/flags_v2/scripts/flagsv3_prov.py --jobs "$J" --runs "$V/logs/*.jsonl" --installs "$(ls $D/finalinst_*.jsonl | tr '\n' ',' | sed 's/,$//')" --passed $D/commit_passed.json
python docs/plans/flags_v2/scripts/flagsv3_manifest.py --passed "$PREV,$D/commit_passed.json"
python - "$D" <<'EOF'
import subprocess,re,sys
D=sys.argv[1]
P='art/source/provenance.jsonl'
hp=subprocess.run(['git','show','HEAD:'+P],capture_output=True,check=True).stdout.decode('utf-8'); hs=set(hp.splitlines())
mine=[l.rstrip('\n') for l in open(P,encoding='utf-8') if re.match(r'\{"id":"((gen|review)-)?flags_v3\.',l) and l.rstrip('\n') not in hs]
open(D+'/blob.jsonl','w',encoding='utf-8',newline='\n').write((hp if hp.endswith('\n') else hp+'\n')+'\n'.join(mine)+'\n'); print('blob lines',len(mine))
EOF
{ echo art/source/flags_v3_manifest.json; git status --porcelain art/source/flags_v3 docs/plans/flags_v2/scripts/flagsv3_prov.py docs/plans/flags_v2/scripts/flagsv3_manifest.py | tr -d '\r' | cut -c4-; } > $D/extra.txt
node -e "const fs=require('fs');const f=JSON.parse(fs.readFileSync('$D/commit_passed.json'));const t=[...new Set(f.map(x=>x.asset.slice(0,3)))];const names={};for(const g of fs.readdirSync('$V').filter(x=>x.startsWith('families_g')))for(const r of require('./$V/'+g).realms)names[r.tag]=r.name;fs.writeFileSync('$D/names.txt',t.map(x=>names[x]).join(', '))"
printf 'Flags v3: %s more realms'"'"' families installed\n\nEvery government of %s realms installed through the flag family: %s. Kept start arms stay. Each flag passed the page check at 82x52, 41x26 and 10x7; the government variants have their sources under art/source/flags_v3, manifest lines and provenance.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n' "$(tr ',' '\n' < $D/names.txt | wc -l | awk '{print $1+1}')" "$(tr ',' '\n' < $D/names.txt | wc -l | awk '{print $1+1}')" "$(cat $D/names.txt)" > $D/msg.txt
NARROW=1 python $S/commitflags.py $(cat $D/commit_tags.txt) $D/commit_passed.json $D/blob.jsonl $D/msg.txt $D/extra.txt
git log --oneline -1 | cat
git status --short gfx/flags art/source/flags_v3 art/source/flags_v3_manifest.json | head -3
