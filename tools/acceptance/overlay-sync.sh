#!/usr/bin/env bash
# Materialise "live ZIN + test overlay" into the isolated Linux profile copy only (never the live mod, never Windows).
# Mirrors .tmp/zin-live.sh sync: the profile copy must match its own manifests before it is changed, and it is left
# matching the overlay's manifests, so a later normal `zin-live.sh sync` restores the live mod state.
#   overlay-sync.sh <overlayDir (WSL path)>
set -euo pipefail
overlay=$1
zin_runtime=/home/klim/.local/share/zin-acceptance-20261015
zin_source='/mnt/c/Users/klimp/OneDrive/Documents/Paradox Interactive/Hearts of Iron IV/mod/zin'
if pgrep -x hoi4 >/dev/null; then echo 'A Linux game is running; refusing overlay sync'; exit 1; fi
ZIN_RUNTIME="$zin_runtime" ZIN_SOURCE="$zin_source" ZIN_OVERLAY="$overlay" python3 - <<'PY'
import pathlib,os,json,hashlib,shutil
runtime=pathlib.Path(os.environ['ZIN_RUNTIME']).resolve()
dest=(runtime/'profile/mod/zin').resolve()
source=pathlib.Path(os.environ['ZIN_SOURCE']).resolve()
overlay=pathlib.Path(os.environ['ZIN_OVERLAY']).resolve()
assert dest == pathlib.Path('/home/klim/.local/share/zin-acceptance-20261015/profile/mod/zin')
def manifest(p): return {f['relativePath']:f['sha256'] for f in json.loads(p.read_text())['files']}
def entries(root):
  files=manifest(root/'.hoi4-agent-world.json')
  if (root/'.zin-content.json').exists(): files.update(manifest(root/'.zin-content.json'))
  return files
def inside(root,name):
  p=(root/name).resolve(); assert p.is_relative_to(root) and p!=root; return p
# a read file is given back to the kernel at once, so checking the whole copy does not grow the Linux VM's cache by its size
# art/source/ (the art's provenance and manifests) is never read by the game and lanes commit to it after every apply, so its files are
# copied as the tree holds them, without the applied manifest's hash check; every file the game reads keeps the strict check (the lead,
# 28 November 2026, after 'Stale source: art/source/provenance.jsonl' stopped a long run's syncs).
loose=lambda name: name.startswith('art/source/')
def drop(p):
  try:
    fd=os.open(p,os.O_RDONLY); os.posix_fadvise(fd,0,0,os.POSIX_FADV_DONTNEED); os.close(fd)
  except OSError: pass
old=entries(dest)
new=manifest(overlay/'world.json'); new.update(manifest(overlay/'content.json'))
have={}
for name,digest in old.items():
  p=inside(dest,name)
  if p.exists():
    h=hashlib.sha256(p.read_bytes()).hexdigest()
    # a file already at this overlay's hash was written by a run of this same overlay that stopped before the manifests were replaced
    assert h==digest or h==new.get(name) or loose(name), 'Edited private file: '+name
    have[name]=h; drop(p)
base=(overlay.parent/(overlay/'base.txt').read_text().strip()).resolve() if (overlay/'base.txt').exists() else None
def src(name):
  o=inside(overlay/'files',name)
  if o.exists(): return o
  if base is not None:
    b=inside(base/'files',name)
    if b.exists(): return b
  return inside(source,name)
copied=0
for name,digest in new.items():
  p=inside(dest,name)
  # the copy's files were hashed once above. A file the copy already holds with the manifest's hash needs no source, so a file of the
  # tree that changed after the apply (art and its provenance committed since) does not stop an overlay over the applied build
  if have.get(name)==digest: continue
  s=src(name); b=s.read_bytes(); assert loose(name) or hashlib.sha256(b).hexdigest()==digest, 'Stale overlay source: '+name
  drop(s)
  if p.exists() and hashlib.sha256(p.read_bytes()).hexdigest()==digest: drop(p); continue
  p.parent.mkdir(parents=True,exist_ok=True); p.write_bytes(b); shutil.copystat(s,p); copied+=1
removed=0
for name in old.keys()-new.keys():
  p=inside(dest,name)
  if p.exists(): p.unlink(); removed+=1
shutil.copy2(overlay/'world.json',dest/'.hoi4-agent-world.json')
shutil.copy2(overlay/'content.json',dest/'.zin-content.json')
d=(dest/'descriptor.mod').read_text()
(runtime/'profile/mod/zin.mod').write_text(d+'\npath="'+str(dest)+'"\n')
print('Overlay synced',len(new),'managed files; copied',copied,'removed',removed,'replace_path',d.count('replace_path'))
PY
