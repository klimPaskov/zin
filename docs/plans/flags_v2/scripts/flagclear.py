"""Flags v3: removes a realm's old flag files before its new family installs (the lead's word, 27 November 2026: git keeps the history).
For each tag it removes exactly gfx/flags/[medium/|small/]TAG.tga and TAG_<suffix>.tga, never another tag's files, and prints each path.
Aenor's start flag (AEN.tga) and the other kept start arms are never removed here; pass --keep-base for a realm whose base flag stays.

  python docs/plans/flags_v2/scripts/flagclear.py TAG [TAG ...] [--keep-base TAG,TAG]
"""
import glob
import os
import re
import sys

args = sys.argv[1:]
keep = set()
if '--keep-base' in args:
    i = args.index('--keep-base')
    keep = set(args[i + 1].split(','))
    args = args[:i] + args[i + 2:]
removed = []
for tag in args:
    if not re.fullmatch(r'[A-Z0-9]{3}', tag):
        raise SystemExit(f'not a tag: {tag}')
    for folder in ('gfx/flags', 'gfx/flags/medium', 'gfx/flags/small'):
        for f in glob.glob(f'{folder}/{tag}*.tga'):
            name = os.path.basename(f)
            if not re.fullmatch(rf'{tag}(_[a-z_]+)?\.tga', name):
                continue
            if name == f'{tag}.tga' and tag in keep:
                continue
            os.remove(f)
            removed.append(f.replace(os.sep, '/'))
for f in removed:
    print(f)
print(len(removed), 'removed')
