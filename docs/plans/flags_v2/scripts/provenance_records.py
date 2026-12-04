"""Write the art/source/provenance.jsonl records of the flags_v2 concept sheets (design mockups, not shipped).

  python docs/plans/flags_v2/scripts/provenance_records.py <project root> <runner log.jsonl> <briefs.json> <out.jsonl>

The runner log holds one line per generation (sheet, raw path, sha256, candidate, plan, provider request id, idempotency key, time);
the prompt is read from the tool's own prompt record under docs/assets/flags_v2/prompts/.
"""
import hashlib
import json
import os
import sys

root, log_path, briefs_path, out_path = sys.argv[1:5]
os.chdir(root)
briefs = {b['number']: b for b in json.load(open(briefs_path, encoding='utf-8'))}
seen, out = set(), []
for line in open(log_path, encoding='utf-8'):
    e = json.loads(line)
    if not e.get('ok') or e['candidate'] in seen:
        continue
    seen.add(e['candidate'])
    raw = e['path']
    assert hashlib.sha256(open(raw, 'rb').read()).hexdigest() == e['sha256'], raw
    md = open(f"docs/assets/flags_v2/prompts/{os.path.basename(raw)[:-4]}.md", encoding='utf-8').read()
    prompt = md.split('## Prompt', 1)[1].strip()
    prompt = prompt.split('\n## ', 1)[0].strip()
    b = briefs[e['sheet']]
    out.append({
        'id': e['candidate'],
        'out': raw,
        'sha256': e['sha256'],
        'model': 'gpt-6-luna',
        'provider': 'chatgpt_login',
        'providerRequestId': e['req'],
        'references': ['art/source/flags/k68/realm-flags-k68-AEN.png (style_anchor)'],
        'prompt': prompt,
        'promptSha256': hashlib.sha256(prompt.encode('utf-8')).hexdigest(),
        'imagegen': {'tool': 'hoi4-imagegen', 'family': 'gui_texture', 'texture_kind': 'background', 'canvas': [1600, 640], 'style_pack': 'none', 'candidate': e['candidate'], 'plan': e['plan'], 'idempotencyKey': e['key']},
        'kind': 'design_mockup',
        'accepted': False,
        'note': f"Flags v2 concept sheet {e['sheet']:02d} ({b['family_name']}, treatment {b['treatment']} {b['treatment_name']}: {', '.join(r['name'] for r in b['realms'])}); review sheet docs/plans/flags_v2/sheet_{e['sheet']:02d}.jpg; a proposal for the owner, not shipped and not an asset.",
        'at': e['at'],
    })
with open(out_path, 'w', encoding='utf-8', newline='') as fh:
    for r in out:
        fh.write(json.dumps(r, ensure_ascii=False) + '\n')
print(len(out))
