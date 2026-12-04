"""Worker 7, flags v3 window close: after the installs stop, decide which realms are complete, rename finished cosmetic flags, put HEAD's
bytes back for every cleared realm that did not finish (and delete its partial new files), write provenance for the complete realms and
print what to commit.  Run from the repo root:  python finalize.py <scratch dir>"""
import glob
import json
import os
import re
import subprocess
import sys

S = sys.argv[1]
items = json.load(open(f'{S}/final.json', encoding='utf-8'))
done = set()
for lp in glob.glob(f'{S}/finalinst_*.jsonl'):
    for line in open(lp, encoding='utf-8'):
        e = json.loads(line)
        if e.get('ok') and e.get('stage') == 'install':
            done.add(e['asset'])


def realm(it):
    return it['cosmetic'] or (it['asset'][:3])


by = {}
for it in items:
    by.setdefault(realm(it), []).append(it)
complete = {r for r, its in by.items() if all(i['asset'] in done for i in its)}
partial = {r for r in by if r not in complete}
head = set(subprocess.run(['git', 'ls-tree', '-r', '--name-only', 'HEAD', '--', 'gfx/flags'], capture_output=True, text=True).stdout.split())


def files_for(name):
    out = []
    for d in ('gfx/flags', 'gfx/flags/medium', 'gfx/flags/small'):
        out += [f.replace('\\', '/') for f in glob.glob(f'{d}/{name}*.tga') if re.fullmatch(rf'{re.escape(name)}(_[a-z_]+)?\.tga', os.path.basename(f))]
    return out


# 1. cosmetic renames for complete cosmetic flags; delete partial ones
renamed = []
for it in items:
    if not it['cosmetic']:
        continue
    for d in ('gfx/flags', 'gfx/flags/medium', 'gfx/flags/small'):
        src = f"{d}/{it['asset']}.tga"
        if not os.path.exists(src):
            continue
        if realm(it) in complete:
            dst = f"{d}/{it['cosmetic']}.tga"
            if os.path.exists(dst):
                os.remove(dst)
            os.replace(src, dst)
            renamed.append(dst)
        else:
            os.remove(src)
# 2. partial tag realms: delete new files, restore HEAD bytes
restored = deleted = 0
for r in partial:
    if len(r) != 3:
        continue
    for f in files_for(r):
        if f not in head:
            os.remove(f)
            deleted += 1
    for f in head:
        if re.fullmatch(rf'gfx/flags/(medium/|small/)?{r}(_[a-z_]+)?\.tga', f):
            blob = subprocess.run(['git', 'show', f'HEAD:{f}'], capture_output=True).stdout
            if not os.path.exists(f) or open(f, 'rb').read() != blob:
                open(f, 'wb').write(blob)
                restored += 1
passed = [it for it in items if realm(it) in complete]
json.dump(passed, open(f'{S}/commit_passed.json', 'w', encoding='utf-8'), indent=1)
open(f'{S}/commit_tags.txt', 'w').write(','.join(sorted(r for r in complete if len(r) == 3)))
open(f'{S}/commit_extra.txt', 'w').write('\n'.join(renamed) + ('\n' if renamed else ''))
print(len(complete), 'complete realms,', len(passed), 'flags;', len(partial), 'partial realms restored:', restored, 'files back,', deleted, 'partial files removed;', len(renamed), 'cosmetic files')
