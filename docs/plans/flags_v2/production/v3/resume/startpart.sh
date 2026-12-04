#!/bin/bash
# Worker 7: start one flags v3 install part.  startpart.sh <n> (parts before it must have tags.txt)
cd "/c/Users/klimp/OneDrive/Documents/Paradox Interactive/Hearts of Iron IV/mod/zin"
S="C:/Users/klimp/AppData/Local/Temp/claude/76ef99b422e6b5ef/9e8188c7-8719-47a0-bfbb-03c9ce855bed/scratchpad"
D=$S/part$1; mkdir -p $D
node -e "
const fs=require('fs');const a=JSON.parse(fs.readFileSync('$S/rest.json'));const done=new Set();
for(let i=1;i<$1;i++)for(const t of fs.readFileSync('$S/part'+i+'/tags.txt','utf8').split(/\s+/))done.add(t);
const realms=[];for(const x of a){const r=x.cosmetic||x.asset.slice(0,3);if(!done.has(r)&&!realms.includes(r))realms.push(r)}
const pick=new Set(realms.slice(0,28));const p=a.filter(x=>pick.has(x.cosmetic||x.asset.slice(0,3)));
fs.writeFileSync('$D/final.json',JSON.stringify(p,null,1));
for(let k=0;k<6;k++)fs.writeFileSync('$D/final_'+k+'.json',JSON.stringify(p.filter((_,i)=>i%6==k)));
fs.writeFileSync('$D/tags.txt',[...pick].join(' '));console.log(p.length,'flags,',pick.size,'realms,',realms.length-pick.size,'realms after this part')"
K=$(cat $S/rest_keep.txt | tr -d '\r\n')
python docs/plans/flags_v2/scripts/flagclear.py $(cat $D/tags.txt) --keep-base $K | tail -1
R="$(pwd -W)"
for k in 0 1 2 3 4 5; do (node docs/plans/flags_v2/scripts/flaginstall.mjs "$R" $D/final_$k.json $D/finalinst_$k.jsonl > $D/finalinst_$k.out 2>&1 &); done
echo started part $1
