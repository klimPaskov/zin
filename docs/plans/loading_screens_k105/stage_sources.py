"""K105 loading screens: copy the reviewed hoi4_imagegen artifacts into art/source/loadingscreens/ and write their
provenance lines to provenance_pending.jsonl (moved into art/source/provenance.jsonl when the lead opens a Linux
window). Reads the MCP's own prompt and processed files; writes nothing else.

Usage: python -B docs/plans/loading_screens_k105/stage_sources.py
"""
import hashlib
import json
import shutil
from pathlib import Path

ROOT = Path(__file__).resolve().parents[3]
ASSETS = ROOT / 'docs/assets/loading_screens_k105'
PENDING = Path(__file__).with_name('provenance_pending.jsonl')
SCENES = Path(__file__).with_name('scenes.json')
REFS = [f'art/source/loadingscreens/load_{n}.png' for n in (1, 6, 14, 21)]


def sha(p):
    return hashlib.sha256(p.read_bytes()).hexdigest()


def prompt_of(candidate):
    """The prompt the MCP sent, from its prompts folder (the section under '## Prompt')."""
    text = (ASSETS / 'prompts' / f'{candidate}.md').read_text(encoding='utf-8')
    body = text.split('## Prompt', 1)[1]
    return body.split('\n## ', 1)[0].strip()


def main():
    scenes = json.loads(SCENES.read_text(encoding='utf-8'))
    lines = []
    for s in scenes:
        n, asset = s['n'], s['asset']
        for rej in s.get('rejected', []):
            src = ASSETS / 'source_png' / f'{asset}-{rej["version"]}.png'
            lines.append({'id': f'loading-screen-{n}', 'out': f'docs/assets/loading_screens_k105/source_png/{src.name}',
                          'route': 'hoi4_imagegen', 'family': 'super_event', 'provider': 'chatgpt_login', 'model': 'gpt-6-luna',
                          'candidate_id': f'loading_screens_k105.{asset}-{rej["version"]}', 'sha256': sha(src),
                          'accepted': False, 'reviewer': 'agent', 'reason': rej['reason'], 'at': s['at']})
        if 'accepted' not in s:
            continue
        a = s['accepted']
        processed = ASSETS / 'processed_png' / f'{asset}-{a["version"]}-p1.png'
        dest = ROOT / f'art/source/loadingscreens/load_{n}.png'
        shutil.copyfile(processed, dest)
        digest = sha(dest)
        lines.append({'id': f'loading-screen-{n}', 'out': f'../raw/loadingscreens/load_{n}.png', 'route': 'hoi4_imagegen',
                      'family': 'super_event', 'canvas': '1448x1086', 'provider': 'chatgpt_login', 'model': 'gpt-6-luna',
                      'candidate_id': f'loading_screens_k105.{asset}-{a["version"]}',
                      'artifact_id': f'loading_screens_k105.{asset}-{a["version"]}-p1', 'approval_id': a['approval_id'],
                      'plan_id': a['plan_id'], 'references': [r for r in REFS if r not in s.get('references_omit', [])] + s.get('references_add', []) + s.get('references_extra', []), 'canon': s['canon'], 'canon_note': s['canon_note'],
                      **({'edit_of': a['edit_of']} if 'edit_of' in a else {}), 'decision': 'K105', 'prompt': prompt_of(f'{asset}-{a["version"]}')})
        if s.get('hold'):
            continue                      # drawn and staged, but no review line: the builder lists it as pending
        lines.append({'id': f'loading-screen-{n}', 'out': f'../raw/loadingscreens/load_{n}.png', 'route': 'hoi4_imagegen',
                      'sha256': digest, 'accepted': True, 'reviewer': 'agent', 'kind': 'single', 'actualSize': '1448x1086',
                      'note': a['note'], 'at': s['at']})
    with open(PENDING, 'w', encoding='utf-8', newline='') as f:
        f.write(''.join(json.dumps(l, ensure_ascii=False) + '\n' for l in lines))
    print(f'{len(lines)} lines -> {PENDING.relative_to(ROOT)}')


if __name__ == '__main__':
    main()
