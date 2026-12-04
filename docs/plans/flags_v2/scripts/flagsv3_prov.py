"""Flags v3 provenance: one art/source/provenance.jsonl line per flag generation in the given run logs (every drawn flag, installed or
not), with its references, idempotency key and job; an installed flag also names its approval and TGA files from the install logs.
Lines already in the file are skipped. With --blob OUT it also writes HEAD's provenance plus only the flags_v3 lines not in HEAD to OUT,
so a commit carries no other session's uncommitted lines.

  python docs/plans/flags_v2/scripts/flagsv3_prov.py --jobs <jobs.json,...> --runs "<logs glob>" [--installs <install.jsonl,...> --passed <passed.json,...>] [--blob OUT]
"""
import argparse
import glob
import hashlib
import json
import re
import subprocess
import time

ap = argparse.ArgumentParser()
ap.add_argument('--jobs', required=True)
ap.add_argument('--runs', required=True)
ap.add_argument('--installs', default='')
ap.add_argument('--passed', default='')
ap.add_argument('--blob')
a = ap.parse_args()
jobs = {}
for p in a.jobs.split(','):
    for j in json.load(open(p, encoding='utf-8')):
        jobs[j['asset']] = j
inst = {}
for p in filter(None, a.installs.split(',')):
    for line in open(p, encoding='utf-8'):
        e = json.loads(line)
        if e.get('ok'):
            # The install log keeps only the head of the result; the family writes the same three TGA sizes for every flag.
            inst[e['asset']] = {'approval': e.get('approval'), 'files': [f'gfx/flags/{d}{e["asset"]}.tga' for d in ('', 'medium/', 'small/')],
                'record': f'.hoi4-imagegen/records/flags_v3.{e["asset"]}.json', 'at': e['at']}
art = {}
for p in filter(None, a.passed.split(',')):
    for it in json.load(open(p, encoding='utf-8')):
        art[it['asset']] = it['artifact']
        # A cosmetic flag installs under its stand-in asset and is then renamed to its cosmetic id.
        if it.get('cosmetic') and it['asset'] in inst:
            inst[it['asset']]['files'] = [f'gfx/flags/{d}{it["cosmetic"]}.tga' for d in ('', 'medium/', 'small/')]
P = 'art/source/provenance.jsonl'
have = open(P, encoding='utf-8').read()
# Artifacts that already have an accepted line: their install is recorded and needs no second line.
accepted_art = set()
for ln in have.splitlines():
    if ln.startswith('{"id":"flags_v3.') and '"accepted":true' in ln:
        accepted_art.add(json.loads(ln).get('imagegen', {}).get('artifact'))
out = []
for lp in sorted(glob.glob(a.runs)):
    for line in open(lp, encoding='utf-8'):
        e = json.loads(line)
        cid = e.get('candidate')
        if not e.get('raw') or not cid:
            continue
        # A realm not installed yet waits: its passed draws are written once, when they install, never first as drafts.
        if e['asset'] not in art:
            continue
        # One candidate can be processed more than once (a rerun after a stop gives -p2); the line is the candidate's, but the installed
        # processing gets its own line under the artifact id when the candidate's line was written for an earlier processing.
        written = lambda i: f'"id":"{i}"' in have or any(o['id'] == i for o in out)
        lid = cid
        if written(cid):
            if not (inst.get(e['asset']) and art.get(e['asset']) == e.get('artifact')) or written(e.get('artifact')) or e.get('artifact') in accepted_art:
                continue
            lid = e['artifact']
        j = jobs.get(e['asset'], {})
        # The key's version is the run's (worker 7's redraw logs are named _w7rN for version N, the lanes' first runs are v1); the
        # candidate number is the tool's own count of draws and differs after a failed draw. Newer logs record the key itself.
        m = re.search(r'_w7r(\d+)', lp)
        key = e.get('key') or f"flags_v3-{e['asset']}-v{m.group(1) if m else 1}"
        sha = hashlib.sha256(open(e['raw'], 'rb').read()).hexdigest()
        installed = inst.get(e['asset']) if inst.get(e['asset']) and art.get(e['asset']) == e.get('artifact') else None
        out.append({'id': lid, 'out': e['raw'], 'sha256': sha, 'model': 'gpt-6-luna', 'provider': 'chatgpt_login',
            'references': [r + ' (style_anchor; real banner or period art, see its manifest.json)' for r in j.get('references', [])],
            'imagegen': {'tool': 'hoi4-imagegen', 'family': 'flag', 'style_pack': 'flags_v3_banner', 'candidate': cid, 'artifact': e.get('artifact'),
                'idempotencyKey': key, 'runner': 'docs/plans/flags_v2/scripts/flagrun.mjs', 'jobs': lp.replace('\\', '/')},
            'kind': 'final' if installed else 'draft', 'accepted': bool(installed),
            'install': installed,
            'note': f"Flags v3 (owner answer 247), worker 7: {j.get('cell', e['asset'])}, {j.get('people', '')}, library {j.get('library', '')}; "
                    + ('reviewed at 82x52, 41x26 and 10x7 and installed.' if installed else 'drawn; not installed (failed the page check or superseded by a redraw).'),
            'at': e['at']})
for _ in range(30):
    try:
        with open(P, 'a', encoding='utf-8', newline='') as fh:
            for r in out:
                fh.write(json.dumps(r, ensure_ascii=False, separators=(',', ':')) + '\n')
        break
    except OSError:
        time.sleep(1)
print('added', len(out), 'installed', sum(1 for r in out if r['accepted']))
if a.blob:
    head = subprocess.run(['git', 'show', 'HEAD:' + P], capture_output=True, check=True).stdout.decode('utf-8')
    hs = set(head.splitlines())
    mine = [ln.rstrip('\n') for ln in open(P, encoding='utf-8') if '"flags_v3.' in ln and ln.rstrip('\n') not in hs]
    open(a.blob, 'w', encoding='utf-8', newline='\n').write((head if head.endswith('\n') else head + '\n') + '\n'.join(mine) + ('\n' if mine else ''))
    print('blob', len(mine), 'flags_v3 lines over HEAD')
