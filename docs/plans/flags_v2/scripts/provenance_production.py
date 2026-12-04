"""Write the art/source/provenance.jsonl records of the flags_v2 production sheets (treatment A; not accepted until the lead says so).

  python docs/plans/flags_v2/scripts/provenance_production.py <project root> <runner log.jsonl> <out.jsonl> <briefs.json>...

The runner log holds one line per generation (sheet, raw path, sha256, candidate, plan, provider request id, idempotency key, time).
A sheet number is drawn again in later rounds with new briefs, so each brief file is matched to a log line by the prompt the tool
recorded (docs/assets/flags_v2_prod/prompts/), which is the exact text sent; the brief file only supplies the realm names.
"""
import hashlib
import json
import os
import sys

root, log_path, out_path, *brief_paths = sys.argv[1:]
os.chdir(root)
briefs = []
for p in brief_paths:
    briefs += json.load(open(p, encoding='utf-8'))
seen, out = set(), []
for line in open(log_path, encoding='utf-8'):
    e = json.loads(line)
    if not e.get('ok') or e['candidate'] in seen:
        continue
    seen.add(e['candidate'])
    raw = e['path']
    assert hashlib.sha256(open(raw, 'rb').read()).hexdigest() == e['sha256'], raw
    md = open(f"docs/assets/flags_v2_prod/prompts/{os.path.basename(raw)[:-4]}.md", encoding='utf-8').read()
    prompt = md.split('## Prompt', 1)[1].strip().split('\n## ', 1)[0].strip()
    b = next((x for x in briefs if x['number'] == e['sheet'] and x['brief'] in prompt), None)
    stale = b is None
    b = b or next((x for x in reversed(briefs) if x['number'] == e['sheet']), None)
    realms = ', '.join(f"{r['name']} ({r['tag']})" for r in b['realms']) + (' (drawn from the earlier brief: the write of the new one had failed)' if stale else '')
    ver = os.path.basename(raw)[:-4].rsplit('-', 1)[1]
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
        'kind': 'flag_sheet',
        'accepted': False,
        'note': f"Flags v2 production sheet {e['sheet']} {ver} (treatment A, owner answer 112): {realms}; review sheet docs/plans/flags_v2/production/prod_{e['sheet']}_{ver}.jpg when kept; the realm flags are cut from it only after the lead accepts the sheet.",
        'at': e['at'],
    })
with open(out_path, 'w', encoding='utf-8', newline='') as fh:
    for r in out:
        fh.write(json.dumps(r, ensure_ascii=False) + '\n')
print(len(out))
