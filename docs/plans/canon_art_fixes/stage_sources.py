"""Canon-art fixes of the world pictures (docs/plans/canon_art_fixes/plan.md): copy each reviewed hoi4_imagegen artifact
named in fixes.json to its tracked source under art/source/ and append its provenance lines to art/source/provenance.jsonl
(the generation line with the MCP's own prompt, the agent review of the new bytes, a rejection of the superseded bytes,
and the rejections of discarded draws). Lines already present are not written twice, so a second run changes nothing.
Reads only the MCP's processed files and prompt records; the pixels are copied unchanged.

Usage: python -B docs/plans/canon_art_fixes/stage_sources.py [--batch NAME] [--dry-run]
"""
import argparse
import hashlib
import json
import shutil
from pathlib import Path

ROOT = Path(__file__).resolve().parents[3]
ASSETS = ROOT / 'docs/assets/canon_art_world'
FIXES = Path(__file__).with_name('fixes.json')
PROV = ROOT / 'art/source/provenance.jsonl'


def sha(p):
    return hashlib.sha256(Path(p).read_bytes()).hexdigest()


def prompt_of(candidate):
    """The prompt the MCP sent, from its prompts folder (the section under '## Prompt')."""
    text = (ASSETS / 'prompts' / f'{candidate}.md').read_text(encoding='utf-8')
    return text.split('## Prompt', 1)[1].split('\n## ', 1)[0].strip()


def lines_for(fix, at):
    feature, asset, v = fix.get('feature', 'canon_art_world'), fix['asset'], fix['version']
    cand, art = f'{asset}-v{v}', f'{asset}-v{v}-p1'
    processed = ASSETS / 'processed_png' / f'{art}.png'
    dest = ROOT / fix['dest']
    old_sha = sha(dest) if dest.exists() else None
    new_sha = sha(processed)
    out = []
    for rej in fix.get('discarded', []):
        src = ASSETS / 'source_png' / f'{asset}-v{rej["version"]}.png'
        out.append({'id': fix['id'], 'out': f'docs/assets/canon_art_world/source_png/{src.name}', 'route': 'hoi4_imagegen',
                    'family': fix['family'], 'provider': 'chatgpt_login', 'model': 'gpt-6-luna',
                    'candidate_id': f'{feature}.{asset}-v{rej["version"]}', 'sha256': sha(src), 'accepted': False,
                    'reviewer': 'agent', 'reason': rej['reason'], 'decision': fix['decision'], 'at': at})
    if old_sha and old_sha != new_sha:
        out.append({'id': fix['id'], 'out': fix['out'], 'sha256': old_sha, 'accepted': False, 'reviewer': 'agent',
                    'reason': f'superseded: contradicts canon ({fix["decision"]}); {fix["old_problem"]}', 'at': at})
    gen = {'id': fix['id'], 'out': fix['out'], 'route': 'hoi4_imagegen', 'family': fix['family'], 'provider': 'chatgpt_login',
           'model': 'gpt-6-luna', 'candidate_id': f'{feature}.{cand}', 'artifact_id': f'{feature}.{art}',
           'approval_id': fix['approval_id'], 'references': fix['references'], 'decision': fix['decision'],
           'canon': fix['canon'], 'prompt': prompt_of(cand)}
    if 'canvas' in fix:
        gen['canvas'] = fix['canvas']
    out.append(gen)
    rev = {'id': fix['id'], 'out': fix['out'], 'route': 'hoi4_imagegen', 'sha256': new_sha, 'accepted': True,
           'reviewer': 'agent', 'kind': 'single', 'actualSize': fix['size'], 'note': fix['note'], 'at': at}
    out.append(rev)
    return processed, dest, out


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--batch')
    ap.add_argument('--dry-run', action='store_true')
    a = ap.parse_args()
    data = json.loads(FIXES.read_text(encoding='utf-8'))
    have = set(PROV.read_text(encoding='utf-8').splitlines())
    new_lines, copies = [], []
    for batch in data['batches']:
        if a.batch and batch['name'] != a.batch:
            continue
        for fix in batch['fixes']:
            processed, dest, lines = lines_for(fix, batch['at'])
            copies.append((processed, dest))
            for l in lines:
                s = json.dumps(l, ensure_ascii=False)
                if s not in have:
                    new_lines.append(s)
                    have.add(s)
    for processed, dest in copies:
        print(f'{"would copy" if a.dry_run else "copy"} {processed.relative_to(ROOT)} -> {dest.relative_to(ROOT)}')
    print(f'{len(new_lines)} provenance line(s) {"to append" if a.dry_run else "appended"}')
    if a.dry_run:
        return
    with open(PROV, 'a', encoding='utf-8', newline='') as f:   # every line is generated before any file is copied
        f.write(''.join(s + '\n' for s in new_lines))
    for processed, dest in copies:
        dest.parent.mkdir(parents=True, exist_ok=True)
        shutil.copyfile(processed, dest)


if __name__ == '__main__':
    main()
