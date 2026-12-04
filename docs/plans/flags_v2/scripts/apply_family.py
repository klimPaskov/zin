"""Apply one family's banner-style designs (owner answer 180) to heraldry_v2.json.

  python docs/plans/flags_v2/scripts/apply_family.py <root> <family.json>

family.json: {"designs": {TAG: {government: arms}}, "recolour": {TAG: {government: arms}}}. A design replaces a realm's government flag (the
start flag also becomes the realm's arms); a recolour is allowed only on a realm the owner accepted (locked or approved_163, or Aenor's
installed flag) and changes tinctures only, for the contrast gate. The file is written through a temporary copy and replaced.
"""
import json
import os
import sys

root, fam = sys.argv[1:3]
HP = f'{root}/tools/content/data/world/heraldry_v2.json'
raw = open(HP, encoding='utf-8', newline='').read()
V = json.loads(raw)
R = V['realms']
F = json.load(open(fam, encoding='utf-8'))
n = 0
for kind, note in (('designs', 'owner answer 180: banner style by culture'), ('recolour', 'owner answer 180: recoloured for the contrast gate, design kept')):
    for t, govs in F.get(kind, {}).items():
        r = R[t]
        kept = bool(r.get('locked') or r.get('approved_163'))
        assert kept == (kind == 'recolour'), f'{t}: {kind} on a realm that is {"kept" if kept else "not kept"}'
        for g, arms in govs.items():
            x = r['ideology'].get(g)
            if x is not None:
                x['arms'] = arms
                x['approach'] = note if g != r['start'] else f'accepted arms (start), {note}'
            if g == r['start']:
                r['arms'] = arms
            n += 1
tmp = HP + '.tmp'
open(tmp, 'w', encoding='utf-8', newline='').write(json.dumps(V, indent=2 if raw.startswith('{\n  ') else 1, ensure_ascii=False) + '\n')
os.replace(tmp, HP)
print('applied', n)
