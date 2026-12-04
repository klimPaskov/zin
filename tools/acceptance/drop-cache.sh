#!/usr/bin/env bash
# drop-cache.sh: gives the Linux VM's file cache back after a ZIN job, without root.
# Run inside WSL when no game is running. It advises the kernel (POSIX_FADV_DONTNEED) on every file under the acceptance copy and the
# game folder, which this user owns; the VM then returns the memory to Windows within a minute (measured 18 November 2026: 7.9 to 2.0 GB).
# The sync of zin-live.sh already gives back each file as it checks it; this is for the game's own reads after a run.
pgrep -x hoi4 >/dev/null && { echo 'a game is running; not touching the cache'; exit 1; }
free -m | sed -n 2p
python3 - <<'PY'
import os
n=0
for root in ['/home/klim/.local/share/zin-acceptance-20261015/profile/mod/zin','/home/klim/games/hoi4','/home/klim/.local/share/zin-acceptance-20261015/evidence']:
    for d,_,fs in os.walk(root):
        for f in fs:
            p=os.path.join(d,f)
            try:
                fd=os.open(p,os.O_RDONLY)
                os.posix_fadvise(fd,0,0,os.POSIX_FADV_DONTNEED); os.close(fd); n+=1
            except OSError: pass
print('advised',n,'files')
PY
# Steam leaves two 25 MB shared memory files in /dev/shm at every game start and never removes them (122 files, 2.8 GB of the VM's memory
# and swap, found 19 November 2026). With no Steam and no game running, and no process holding one, they are dead: remove them.
if ! pgrep -f 'steam|hoi4' >/dev/null && ! ls -l /proc/[0-9]*/fd 2>/dev/null | grep -q 'u1000-Shm_'; then
  n=$(find /dev/shm -maxdepth 1 -user "$(id -un)" -name 'u1000-Shm_*' | wc -l)
  find /dev/shm -maxdepth 1 -user "$(id -un)" -name 'u1000-Shm_*' -delete
  echo "removed $n dead Steam shared memory files"
fi
sleep 2; free -m | sed -n 2p
