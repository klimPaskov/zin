"""Flags v3: picks what installs. For every flag job it takes the newest drawn, validated candidate across all run and edit logs (redraws and
edits only ever follow a failed page check, so the newest is the one the reviewer passed), and lists a realm only when every one of its
governments has such a candidate and none of them is still waiting on a redraw (--pending). A realm already installed and committed is
left out (--skip). Writes the install list (flaginstall.mjs input) and the realm tags, kept starts marked for flagclear.py.

  python docs/plans/flags_v2/scripts/flagsv3_select.py --pending A,B --skip TAG,TAG --out <passed.json> [--groups g1,g2]
"""
import argparse
import glob
import json
import os

ap = argparse.ArgumentParser()
ap.add_argument('--pending', default='')
ap.add_argument('--skip', default='')
ap.add_argument('--groups', default='')
ap.add_argument('--out', required=True)
a = ap.parse_args()
V = 'docs/plans/flags_v2/production/v3'
pending = set(filter(None, a.pending.split(',')))
skip = set(filter(None, a.skip.split(',')))
newest = {}
for lp in glob.glob(f'{V}/logs/*.jsonl'):
    for line in open(lp, encoding='utf-8'):
        try:
            e = json.loads(line)
        except ValueError:
            continue
        if e.get('ok') and e.get('validated') and e.get('raw') and e.get('artifact'):
            if e['asset'] not in newest or e['at'] > newest[e['asset']]['at']:
                newest[e['asset']] = e
items, tags, keep, held = [], [], [], []
for jp in sorted(glob.glob(f'{V}/jobs/*.json')):
    g = os.path.basename(jp).split('_')[0]
    if a.groups and g not in a.groups.split(','):
        continue
    fam = json.load(open(glob.glob(f'{V}/families_{os.path.basename(jp)}')[0], encoding='utf-8'))
    drawn = {}
    for r in fam['realms']:
        key = r.get('asset') or r['tag']
        drawn[key] = any(c['arms'] == 'DRAWN' for c in r['cells'])
    jobs = json.load(open(jp, encoding='utf-8'))
    by = {}
    for j in jobs:
        by.setdefault(j.get('cosmetic') or j['tag'], []).append(j)
    for realm, js in by.items():
        if realm in skip:
            continue
        miss = [j['asset'] for j in js if j['asset'] not in newest or j['asset'] in pending]
        if miss:
            held.append(f'{realm}: {",".join(miss)}')
            continue
        tags.append(realm)
        if any(drawn.get(j['tag'], False) for j in js) or drawn.get(realm, False):
            keep.append(realm)
        for j in js:
            e = newest[j['asset']]
            items.append({'asset': j['asset'], 'artifact': e['artifact'], 'cosmetic': j.get('cosmetic'), 'group': g,
                          'notes': 'flags v3, page check passed at 82x52, 41x26 and 10x7'})
json.dump(items, open(a.out, 'w', encoding='utf-8'), indent=1)
open(a.out[:-5] + '_tags.txt', 'w').write(' '.join(t for t in tags if len(t) == 3) + '\n')
open(a.out[:-5] + '_keep.txt', 'w').write(','.join(keep) + '\n')
print(len(items), 'flags,', len(tags), 'realms;', len(held), 'held')
for h in held:
    print('  held', h)
