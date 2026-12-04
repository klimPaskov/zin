"""Commit worker 7's flags v3 paths through a temporary index, never touching other sessions' work.
usage: commitflags.py <tags comma> <passed.json,...> <prov blob> <msg file> <extra paths file>"""
import glob, json, os, re, subprocess, sys
tags, passed, blob, msgf, extraf = sys.argv[1:6]
tags = tags.split(',')
env = dict(os.environ, GIT_INDEX_FILE=os.path.abspath('.git/w7_tmp_index'))
def git(*a, inp=None, e=env):
    r = subprocess.run(['git', *a], capture_output=True, env=e, input=inp)
    if r.returncode:
        raise SystemExit(f"git {' '.join(a[:3])}: {r.stderr.decode()}")
    return r.stdout.decode()
git('read-tree', 'HEAD')
head_files = git('ls-tree', '-r', '--name-only', 'HEAD', '--', 'gfx/flags').splitlines()
add, rm = [], []
for t in tags:
    pat = re.compile(rf'^gfx/flags/(medium/|small/)?{t}(_[a-z_]+)?\.tga$')
    for f in head_files:
        if pat.match(f) and not os.path.exists(f):
            rm.append(f)
    for d in ('gfx/flags', 'gfx/flags/medium', 'gfx/flags/small'):
        for f in glob.glob(f'{d}/{t}*.tga'):
            f = f.replace('\\', '/')
            if pat.match(f):
                add.append(f)
for p in passed.split(','):
    for it in json.load(open(p, encoding='utf-8')):
        a, art = it['asset'], it['artifact']
        base = art.split('flags_v3.', 1)[1]
        add.append(f'.hoi4-imagegen/records/flags_v3.{a}.json')
        if os.environ.get('NARROW'):
            continue
        for suf in ('', '_medium', '_small'):
            add.append(f'docs/assets/flags_v3/processed_png/{base}{suf}.png')
        pm = f"docs/assets/flags_v3/prompts/{base.rsplit('-p', 1)[0]}.md"
        if os.path.exists(pm):
            add.append(pm)
add += [l.strip() for l in open(extraf, encoding='utf-8') if l.strip()]
missing = [f for f in add if not os.path.exists(f)]
if missing:
    raise SystemExit('missing: ' + ' '.join(missing[:10]))
rm += [l.strip() for l in open(os.environ['RMFILE'], encoding='utf-8') if l.strip()] if os.environ.get('RMFILE') else []
for f in rm:
    git('update-index', '--force-remove', '--', f)
for i in range(0, len(add), 100):
    git('add', '-f', '--', *add[i:i + 100])
bsha = git('hash-object', '-w', blob).strip()
git('update-index', '--add', '--cacheinfo', f'100644,{bsha},art/source/provenance.jsonl')
tree = git('write-tree').strip()
parent = git('rev-parse', 'HEAD').strip()
c = git('commit-tree', tree, '-p', parent, '-F', msgf).strip()
git('update-ref', 'refs/heads/zin/integration-r3', c, parent)
print('commit', c, 'added', len(add), 'removed', len(rm))
# Bring the shared index in line for exactly these paths (paths in the new HEAD), so status stays truthful.
for f in rm:
    subprocess.run(['git', 'update-index', '--force-remove', '--', f], capture_output=True)
paths = add + ['art/source/provenance.jsonl']
for i in range(0, len(paths), 100):
    chunk = paths[i:i + 100]
    out = subprocess.run(['git', 'ls-tree', c, '--', *chunk], capture_output=True).stdout.decode().splitlines()
    for ln in out:
        meta, p = ln.split('\t', 1)
        mode, _, sha = meta.split()
        for k in range(20):
            if subprocess.run(['git', 'update-index', '--add', '--cacheinfo', f'{mode},{sha},{p}'], capture_output=True).returncode == 0:
                break
os.remove(env['GIT_INDEX_FILE'])
