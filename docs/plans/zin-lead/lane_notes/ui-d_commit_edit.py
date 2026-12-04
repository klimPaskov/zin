"""Lane D: commit my edits of shared files with plumbing, never sweeping another session's hunks.
usage: python commit_edit.py <spec.json>
spec = { "message_file": "...", "files": [ { "path": "rel/path", "whole": true }                       # the worktree file is mine alone
                                         | { "path": "rel/path", "replace": [ ["old", "new"], ... ] } ] }  # applied to HEAD's blob, each old string must occur once
Builds the tree in a temporary index from the current HEAD, commit-tree, update-ref with the expected old HEAD; retries when HEAD moves; then resets the real index entries."""
import json, os, subprocess, sys, time
CWD = 'C:/Users/klimp/OneDrive/Documents/Paradox Interactive/Hearts of Iron IV/mod/zin'
SP = 'C:/Users/klimp/AppData/Local/Temp/claude/76ef99b422e6b5ef/4ba42e89-c156-4163-9714-8659301d1d49/scratchpad/'
spec = json.load(open(sys.argv[1], encoding='utf-8'))
MSG = open(spec['message_file'], encoding='utf-8').read()

def git(*a, env=None, raw=False):
    e = dict(os.environ); e.update(env or {})
    r = subprocess.run(['git', '-c', 'core.autocrlf=false', *a], cwd=CWD, capture_output=True, env=e)
    if raw: return r.stdout
    return r.returncode, r.stdout.decode('utf-8', 'replace').strip(), r.stderr.decode('utf-8', 'replace').strip()

for attempt in range(8):
    head = git('rev-parse', 'HEAD')[1]
    idx = SP + 'tmp_index_e'
    if os.path.exists(idx): os.remove(idx)
    env = {'GIT_INDEX_FILE': idx}
    assert git('read-tree', head, env=env)[0] == 0
    for f in spec['files']:
        path = f['path']
        if f.get('whole'):
            data = open(f'{CWD}/{path}', 'rb').read()
        else:
            t = git('show', f'HEAD:{path}', raw=True).decode('utf-8')
            for old, new in f['replace']:
                assert t.count(old) == 1, f'{path}: {old[:60]!r} occurs {t.count(old)} times in HEAD'
                t = t.replace(old, new)
            if path.endswith('.json'): json.loads(t)
            data = t.encode('utf-8')
        tmp = SP + 'edit_blob.tmp'
        open(tmp, 'wb').write(data)
        h = git('hash-object', '-w', tmp)[1]
        assert git('update-index', '--add', '--cacheinfo', f'100644,{h},{path}', env=env)[0] == 0
    tree = git('write-tree', env=env)[1]
    commit = git('commit-tree', tree, '-p', head, '-m', MSG)[1]
    rc, out, err = git('update-ref', '-m', 'lane D', 'HEAD', commit, head)
    print('attempt', attempt, 'rc', rc, err[-200:])
    if rc == 0:
        for f in spec['files']: git('reset', '-q', 'HEAD', '--', f['path'])
        print(git('log', '--oneline', '-1')[1]); print(git('show', '--stat', '--format=', 'HEAD')[1])
        sys.exit(0)
    time.sleep(1)
sys.exit(1)
