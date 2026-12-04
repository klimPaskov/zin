"""Proof of dismiss_count.py on saved frames: python prove_boxes.py <relief dir>
Expected yes: anchor_fail_24nov d00 to d4 and drive_V6d (the same five frames of 24 November: the wide stack, all four messages),
drive_V7d's d00 (the old box before its dismissals), and every frame of drive_E4d and drive_E4t (shot before run_look.sh dismissed
messages: the old box stayed on all of them, the lead's finding of 23 November). Every other frame is counted, and each yes outside the expected set is listed: a capture frame
after its dismissals must read no. Prints one line per set and the click point of each expected frame.
"""
import glob, os, sys
from dismiss_count import box

R = sys.argv[1] if len(sys.argv) > 1 else 'C:/zmap/relief'
EXPECT = {os.path.join(R, 'anchor_fail_24nov', f'd{k}.png') for k in ('00', '1', '2', '3', '4')}
EXPECT |= {os.path.join(R, 'drive_V7d', 'd00.png')}
EXPECT |= {f for d in ('drive_V6d', 'drive_E4d', 'drive_E4t') for f in glob.glob(os.path.join(R, d, 'd*.png'))}
bad = 0
for f in sorted(EXPECT):
    pt, note = box(f)
    print(('ok  ' if pt else 'MISS') + f' {os.path.relpath(f, R)}: {pt} ({note})'); bad += pt is None
for d in sorted(glob.glob(os.path.join(R, 'drive_*'))):
    if not os.path.isdir(d): continue
    fs = [f for f in sorted(glob.glob(os.path.join(d, '*.png'))) if f not in EXPECT and not os.path.basename(f).startswith('raw-')]
    yes = [(os.path.basename(f), box(f)) for f in fs]
    yes = [(n, pt) for n, (pt, _) in yes if pt]
    print(f'{os.path.basename(d)}: {len(fs)} frames, {len(yes)} yes', *(f'{n} {pt}' for n, pt in yes))
    bad += len(yes)
print('PROOF-PASS' if bad == 0 else f'PROOF-FAIL ({bad})')
