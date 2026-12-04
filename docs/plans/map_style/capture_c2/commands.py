"""The capture steps of the storybook look, trial C2, in the drive's form (tools/acceptance/drive.sh: after d00 it runs each
cmd-N.txt, xdotool actions one per line, and captures dN.png). python commands.py writes cmd-1.txt .. and index.txt beside
this file. Edit this script, never the files.

Steps 1 to 18 are tranche T0's (docs/plans/map_style/capture_t0/commands.py), unchanged, so the pictures compare one to one
with run b31. Steps 19 on look closely at four places. Run b32 measured the camera: a middle-button drag pans exactly as
written; three wheel steps out from the floor is already a middle zoom (about 1.3 screen px to a map px); drags at the ceiling
are clamped. So steps 19 to 21 repeat b32's path to a known centre (map 3333, 1328, fitted on seven towns in b32 d21), and every
later move is a drag at that middle zoom, in strokes that stay on the map.
No step clicks the map with the left or right button, types text or opens the console. The game stays paused.
Map pixels are those of map/provinces.bmp (x east, y south).
"""
import os

HERE = os.path.dirname(os.path.abspath(__file__))
CENTRE, AWAY = (800, 450), (1350, 650)
PX_X, PX_Y = 0.38, 0.42          # the ceiling: screen px per map px used by b32's first drag (kept, so steps 19 to 21 repeat b32's path)
MID_X, MID_Y = 1.29, 1.27        # the middle zoom (3 wheel steps out from the floor): fitted on seven towns in run b32 d21
                                 # (Parim, Deoreh, Saelaul, Thamiel, Tirbur, Pael, Upitkrick), no perspective to speak of
STROKE = 420                     # the longest drag stroke in screen px, so every stroke starts and ends on the map


def wheel(n, button):
    return [f'mousemove {CENTRE[0]} {CENTRE[1]}', 'sleep 0.5'] + [f'click {button}'] * n + ['sleep 2', f'mousemove {AWAY[0]} {AWAY[1]}', 'sleep 2']


def key(k):
    return [f'mousemove {AWAY[0]} {AWAY[1]}', 'sleep 0.3', f'key {k}', 'sleep 3']


def drag_px(dx, dy):
    """Pull the ground by (-dx, -dy) screen px: the point dx, dy from the centre comes to the centre. Strokes of at most STROKE."""
    n = max(1, -(-max(abs(dx), abs(dy)) // STROKE))
    out = []
    for k in range(n):
        sx, sy = round(dx * (k + 1) / n) - round(dx * k / n), round(dy * (k + 1) / n) - round(dy * k / n)
        x0, y0 = CENTRE[0] + sx // 2, CENTRE[1] + sy // 2
        out += [f'mousemove {x0} {y0}', 'sleep 0.3', 'mousedown 2', 'sleep 0.3']
        m = max(1, round(max(abs(sx), abs(sy)) / 10))
        for i in range(1, m + 1):
            out += [f'mousemove {x0 - round(sx * i / m)} {y0 - round(sy * i / m)}', 'sleep 0.05']
        out += ['sleep 0.3', 'mouseup 2', 'sleep 0.8']
    return out + [f'mousemove {AWAY[0]} {AWAY[1]}', 'sleep 2']


def drag(frm, to, sx=PX_X, sy=PX_Y):
    """Bring map pixel `to` to the screen's centre when `frm` is there, at a zoom of sx, sy screen px per map px."""
    return drag_px(round((to[0] - frm[0]) * sx), round((to[1] - frm[1]) * sy))

IN, OUT = 4, 5
STEPS = [
    (wheel(12, IN), 'nearest zoom (the camera floor), default map mode', 'the start camera on Parim, default mode, paused, nothing open', 'the camera at its floor over Parim'),
    (wheel(3, OUT), 'near zoom (3 steps out from the floor), default mode', 'the floor', 'near'),
    (wheel(5, OUT), 'mid zoom (8 steps out from the floor, sweep.sh\'s mid), default mode', 'near', 'mid'),
    (wheel(12, OUT), 'far zoom (20 steps out from the floor, sweep.sh\'s far), default mode', 'mid', 'far'),
    (key('F2'), 'far zoom, map mode F2', 'far, default mode', 'far, F2'),
    (key('F3'), 'far zoom, map mode F3', 'far, F2', 'far, F3'),
    (key('F1') + wheel(12, IN) + key('F2'), 'mid zoom again (12 steps in from far), map mode F2', 'far, F3', 'mid, F2'),
] + [(key(f'F{n}'), f'mid zoom, map mode F{n}', f'mid, F{n - 1}', f'mid, F{n}') for n in range(3, 11)] + [
    (key('F1') + wheel(5, IN) + key('F2'), 'near zoom again (5 steps in from mid), map mode F2', 'mid, F10', 'near, F2'),
    (key('F3'), 'near zoom, map mode F3', 'near, F2', 'near, F3'),
    (key('F1'), 'near zoom, default mode again (beside d2 it shows whether the wheel returns the camera)', 'near, F3', 'near, default mode'),
]

# The four places (map pixels): Parim's province 8577; Kingson's centre; the Great Wall's south leg (worst run #1 before the
# borders write, now bent); the East Lands' middle (Mostar and Nurashk meet there); Aenor's west coast on the central sea.
PARIM, KINGSON, WALL, EAST, COAST = (3059, 1461), (3331, 1465), (3405, 1635), (4400, 1950), (2790, 1440)
B32_MID = (3333, 1328)           # the centre of b32's d21 (steps 19 to 21 of this list), fitted on its towns

# Zooms, as b32 measured them: the floor (twenty steps in from anywhere); near = 1 step out from the floor; mid = 3 steps out
# (about 1.3 screen px to a map px, Aenor and Kingson in one screen); far = the ceiling (5 or more out). The camera moves only at
# mid, where a drag is not clamped (b32: at the ceiling the drags to the Wall, the East Lands and the coast fell short).


def visit(frm, to, name):
    """Four pictures of one place. Assumes mid, default mode, the screen's centre on `frm`; leaves the same over `to`."""
    return [
        (drag(frm, to, MID_X, MID_Y), f'mid zoom over {name} (the drag\'s result: {name} at the screen\'s centre), default mode', 'mid, default mode, over the last place', f'mid over {name}, default mode'),
        (key('F2'), f'mid zoom over {name}, map mode F2', f'mid over {name}, default mode', f'mid over {name}, F2'),
        (key('F1') + wheel(2, IN), f'near zoom over {name} (one step out from the floor), default mode', f'mid over {name}, F2', f'near over {name}, default mode'),
        (key('F2'), f'near zoom over {name}, map mode F2', f'near over {name}, default mode', f'near over {name}, F2'),
        (key('F1') + wheel(20, IN) + wheel(3, OUT), f'mid zoom over {name} again (floor, then 3 out), default mode', f'near over {name}, F2', f'mid over {name}, default mode'),
    ]


STEPS += [
    (wheel(20, OUT), 'far zoom (the ceiling) after T0, default mode (b32 d19)', 'near over Parim, default mode', 'the ceiling'),
    (drag_px(103, 2), 'the ceiling after b32\'s drag (b32 d20), default mode', 'the ceiling', 'the ceiling, moved as in b32'),
    (wheel(20, IN) + wheel(3, OUT), f'mid zoom, default mode: the centre on map {B32_MID} as in b32 d21 (Aenor, Kingson and the Living Forest)', 'the ceiling, moved as in b32', 'mid, default mode, centre as b32 d21'),
]
STEPS += visit(B32_MID, KINGSON, 'Kingson') + visit(KINGSON, WALL, 'the Great Wall\'s south leg') + visit(WALL, EAST, 'the East Lands')
STEPS += [
    (drag(EAST, COAST, MID_X, MID_Y), 'mid zoom over Aenor\'s west coast, default mode (the water band, the beach, the sea)', 'mid over the East Lands, default mode', 'mid over the coast'),
    (wheel(2, IN), 'near zoom over Aenor\'s west coast, default mode', 'mid over the coast', 'near over the coast'),
    (wheel(1, IN), 'the floor over Aenor\'s west coast, default mode', 'near over the coast', 'the floor over the coast'),
]

READ = """What each picture answers:
- 1 to 18 as in capture_t0 (index there); beside the earlier runs' pictures of the same number they show the look's changes.
  The T0 labels name the wheel counts, not the zoom: b32 showed that 3 steps out from the floor is already a middle zoom.
- 19 to 21 repeat b32's path to a known place (21: the centre on map 3333, 1328). If 21 differs from b32 d21, the later
  steps are off by that difference.
- 22 to 36: mid and near, default and F2, over Kingson (22 to 26), the Great Wall's south leg (27 to 31) and the East Lands
  (32 to 36); each place at the screen's centre.
- 37 to 39: Aenor's west coast at mid, near and the floor: the water, the coast band, the sea's colour.
"""

index = ['capture steps of the storybook look, trial C2: written by commands.py; edit the script, never the files.',
         'run: DRIVE_OVERLAY=/mnt/c/Users/klimp/OneDrive/Documents/Paradox Interactive/Hearts of Iron IV/mod/zin/tools/acceptance/work/map-style-c1 (the overlay keeps its path; it holds C2), these cmd files.',
         'd00 the start: the camera as the game opens it on Parim (mid zoom), default map mode, paused. Assumes nothing; leaves the start camera.']
for f in os.listdir(HERE):
    if f.startswith('cmd-') and f.endswith('.txt'): os.remove(os.path.join(HERE, f))
for i, (lines, picture, assumes, leaves) in enumerate(STEPS, 1):
    open(os.path.join(HERE, f'cmd-{i}.txt'), 'w', encoding='utf-8', newline='\n').write('\n'.join(lines) + '\n')
    index.append(f'{i} {picture}. Assumes: {assumes}. Leaves: {leaves}.')
sleeps = sum(float(l.split()[1]) for s in STEPS for l in s[0] if l.startswith('sleep'))
index.append(f'timing: {len(STEPS)} steps sleep {sleeps:.0f} s in all; with the drive\'s capture time per command (about 9 s) the run takes about {(sleeps + 9 * len(STEPS)) / 60:.0f} minutes after d00.')
open(os.path.join(HERE, 'index.txt'), 'w', encoding='utf-8', newline='\n').write('\n'.join(index) + '\n\n' + READ)
print(len(STEPS), 'steps;', f'{sleeps:.0f} s of sleeps')
