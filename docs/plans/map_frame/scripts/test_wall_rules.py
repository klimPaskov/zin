"""Tests of the wall's file checks (no_wrap.md §6). python test_wall_rules.py [TAG ...]; exit 1 on any failure.
  1. state_files.check_state passes every one of the tree's own history/states files (the checker matches the mod)
  2. it refuses a state file with a BOM, with CR line endings, with a broken brace, with a wrong id and with an unknown category
  3. every file wall_rules.py wrote for each TAG (SCR/wall_TAG/files, default E4 E4A E4B) has no BOM, and its state files pass
"""
import glob, os, sys
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
from state_files import check_state, ROOT
SCR = os.environ.get('ZMAP_RELIEF', r'C:\zmap\relief')
fail = 0
tree = sorted(glob.glob(os.path.join(ROOT, 'history', 'states', '*.txt')))
bad = [(os.path.basename(f), check_state(f, open(f, 'rb').read())) for f in tree]
bad = [b for b in bad if b[1]]
print(f'1. tree state files: {len(tree)} checked, {len(bad)} refused', bad[:3]); fail += bool(bad) or not tree
good = open(tree[0], 'rb').read(); rel = tree[0]
cases = {'BOM': b'\xef\xbb\xbf' + good, 'CR': good.replace(b'\n', b'\r\n'), 'brace': good.rstrip(b'\n')[:-1] + b'\n',
         'id': good.replace(b'\tid = ', b'\tid = 9', 1), 'category': good.replace(b'state_category = ', b'state_category = no_such_', 1)}
for name, data in cases.items():
    ok = bool(check_state(rel, data)); fail += not ok
    print(f'2. {name}: refused' if ok else f'2. {name}: NOT refused')
for tag in (sys.argv[1:] or ['E4', 'E4A', 'E4B']):
    d = os.path.join(SCR, f'wall_{tag}', 'files')
    fs = [f for f in glob.glob(os.path.join(d, '**', '*.*'), recursive=True)]
    bom = [f for f in fs if open(f, 'rb').read(3) == b'\xef\xbb\xbf']
    st = [(f, check_state(f, open(f, 'rb').read())) for f in fs if os.sep + 'states' + os.sep in f]
    st = [s for s in st if s[1]]
    print(f'3. wall_{tag}: {len(fs)} files, {len(bom)} with a BOM, {len(st)} state files refused', st[:2]); fail += bool(bom or st) or not fs
sys.exit(1 if fail else 0)
