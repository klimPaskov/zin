"""Flags v3: gives every installed flags v3 variant (TAG_<ideology> and the cosmetic flags) what the asset gate needs (asset gate of
28 November 2026, docs/plans/zin-build/asset_gate_20261128.md): a tracked source picture, its generation and review lines, and a module
manifest line per shipped TGA.

- Source: the tool's processed 82x52 PNG of the installed artifact, copied to art/source/flags_v3/<flag>.png (as the achievement icons
  keep their processed PNGs under art/source/achievement/imagegen/).
- Provenance: a generation line (with the flag's brief as its prompt) and a review line (accepted, no prompt) for those exact bytes.
- Manifest: art/source/flags_v3_manifest.json, one line per shipped gfx/flags[/medium|/small] file, with sha256, source and sourceSha256.

The flags are read from git (HEAD) under gfx/flags; a flag belongs to flags v3 when an install log or passed list names its artifact.
Writes the manifest and source PNGs, appends provenance lines (skipping ids already there) and with --blob writes HEAD's provenance plus
only these new lines to a file for a temp-index commit.

  python docs/plans/flags_v2/scripts/flagsv3_manifest.py --passed <passed.json,...> [--blob OUT]
"""
import argparse
import glob
import hashlib
import json
import os
import re
import shutil
import subprocess
import time

ap = argparse.ArgumentParser()
ap.add_argument('--passed', required=True)
ap.add_argument('--blob')
ap.add_argument('--gov-copies', default='', help='name prefixes of cosmetic flags to write under every government too, e.g. ZIN_PP_')
a = ap.parse_args()
GOVS = ('neutrality', 'democratic', 'fascism', 'communism')
V = 'docs/plans/flags_v2/production/v3'
jobs = {}
for jp in glob.glob(f'{V}/jobs/*.json'):
    for j in json.load(open(jp, encoding='utf-8')):
        jobs[j['asset']] = j
flags = {}  # shipped flag name (file stem) -> { asset, artifact }
for p in a.passed.split(','):
    for it in json.load(open(p, encoding='utf-8')):
        name = it.get('cosmetic') or it['asset']
        flags[name] = {'asset': it['asset'], 'artifact': it['artifact']}
# The working tree's flags (a part being committed is installed but not yet in HEAD).
head = [p.replace(os.sep, '/') for p in glob.glob('gfx/flags/**/*.tga', recursive=True)]
sha = lambda b: hashlib.sha256(b).hexdigest()
git_bytes = lambda p: open(p, 'rb').read()
os.makedirs('art/source/flags_v3', exist_ok=True)
files, prov, missing = [], [], []
P = 'art/source/provenance.jsonl'
have = open(P, encoding='utf-8').read()
for name, f in sorted(flags.items()):
    if re.fullmatch(r'[A-Za-z0-9]{3}', name):
        continue  # a TAG.tga start flag is bound by its tag and resolved by the flag-tag rule
    shipped = [p for p in head if re.fullmatch(rf'gfx/flags/(medium/|small/)?{re.escape(name)}\.tga', p)]
    if not shipped:
        continue
    proc = f"docs/assets/flags_v3/processed_png/{f['artifact'].split('flags_v3.', 1)[1]}.png"
    if not os.path.exists(proc):
        missing.append(name)
        continue
    src = f'art/source/flags_v3/{name}.png'
    shutil.copyfile(proc, src)
    ssha = sha(open(src, 'rb').read())
    j = jobs.get(f['asset'], {})
    for s in shipped:
        files.append({'out': s, 'sha256': sha(git_bytes(s)), 'source': src, 'sourceSha256': ssha, 'artifact': f['artifact'], 'asset': f['asset'],
                      'ops': ['hoi4-imagegen 0.4.8 flag recipe: crop to 41:26, the 82x52, 41x26 and 10x7 ladder, written as bottom-left TGA at install']})
    # A cosmetic flag the engine must also find under each government (a plain <cosmetic>.tga loses to the realm's own TAG_<ideology>.tga,
    # hoi4_wiki/cosmetic_tag_modding.md): the same banner is written as <cosmetic>_<ideology>.tga, one manifest line per file, same source.
    if any(name.startswith(p) for p in a.gov_copies.split(',') if p):
        for s in shipped:
            data = git_bytes(s)
            for gov in GOVS:
                c = s[:-4] + f'_{gov}.tga'
                open(c, 'wb').write(data)
                files.append({'out': c, 'sha256': sha(data), 'source': src, 'sourceSha256': ssha, 'artifact': f['artifact'], 'asset': f['asset'],
                              'ops': [f'the installed {s} written unchanged under the {gov} government name: a cosmetic flag keeps one banner under every government']})
    # A replaced flag gets lines for its new source bytes, under ids that carry the bytes' hash (the old lines stay for the old bytes).
    gid, rid = f'gen-flags_v3.{name}', f'review-flags_v3.{name}'
    if f'"id":"{gid}"' in have and f'"sha256":"{ssha}"' not in have:
        gid, rid = f'{gid}@{ssha[:12]}', f'{rid}@{ssha[:12]}'
    if f'"id":"{gid}"' not in have:
        prov.append({'id': gid, 'out': src, 'sha256': ssha, 'model': 'gpt-6-luna', 'provider': 'chatgpt_login', 'prompt': j.get('brief', ''),
                     'references': [], 'banner_references': j.get('references', []), 'candidate': f['artifact'],
                     'note': f"Flags v3 (owner answer 247), worker 7: {j.get('cell', name)}; the tool's processed 82x52 picture of the installed artifact, kept as the flag's source."})
    if f'"id":"{rid}"' not in have:
        prov.append({'id': rid, 'out': src, 'sha256': ssha, 'accepted': True, 'reviewer': 'worker 7 (flags v3), page check at 82x52, 41x26 and 10x7',
                     'note': 'passed the flags v3 page check (full rectangle, beasts at most a third, no pure white, contrast, 41:26) and installed through the flag family'})
man = {'generator': 'docs/plans/flags_v2/scripts/flagsv3_manifest.py', 'note': 'Flags v3 variants (TAG_<ideology> and cosmetic flags): one line per shipped file.', 'files': files}
for _ in range(30):
    try:
        open('art/source/flags_v3_manifest.json', 'w', encoding='utf-8', newline='\n').write(json.dumps(man, ensure_ascii=False, indent=1) + '\n')
        with open(P, 'a', encoding='utf-8', newline='') as fh:
            for r in prov:
                fh.write(json.dumps(r, ensure_ascii=False, separators=(',', ':')) + '\n')
        break
    except OSError:
        time.sleep(1)
print(len(files), 'manifest lines,', len(prov), 'provenance lines;', len(missing), 'missing processed pictures', missing[:5])
if a.blob:
    hp = subprocess.run(['git', 'show', 'HEAD:' + P], capture_output=True, check=True).stdout.decode('utf-8')
    hs = set(hp.splitlines())
    mine = [ln.rstrip('\n') for ln in open(P, encoding='utf-8') if re.search(r'"id":"(gen|review)-flags_v3\.', ln) and ln.rstrip('\n') not in hs]
    open(a.blob, 'w', encoding='utf-8', newline='\n').write((hp if hp.endswith('\n') else hp + '\n') + '\n'.join(mine) + ('\n' if mine else ''))
    print('blob', len(mine), 'lines over HEAD')
