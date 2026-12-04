# Trims the Linux VM's file cache while a game runs: clean pages of the mod copy and the game folder that the game read once and no
# longer maps go back to the kernel, so the VM stays near the game's own size. No root; pages the game maps or has dirty are not touched.
import os, sys, time
quit_file = sys.argv[1]
roots = ['/home/klim/.local/share/zin-acceptance-20261015/profile/mod/zin', '/home/klim/games/hoi4']
while not os.path.exists(quit_file):
    n = 0
    for root in roots:
        for d, _, fs in os.walk(root):
            for f in fs:
                try:
                    fd = os.open(os.path.join(d, f), os.O_RDONLY)
                    os.posix_fadvise(fd, 0, 0, os.POSIX_FADV_DONTNEED); os.close(fd); n += 1
                except OSError:
                    pass
    time.sleep(8)
