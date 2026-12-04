"""Capture steps for the start after write A (K212): the Long Ice as water at middle and near zoom, and two of the worst
coasts where ranges stand as walls at the water (not changed by write A: these are their pictures before the fix).
python commands.py writes cmd-1.txt .. and index.txt beside this file (the drive's form, tools/acceptance/drive.sh).
Camera (run b32's measurements, docs/plans/map_style/capture_c2/commands.py): the middle-button drag pans exactly as written;
three wheel steps out from the floor is the middle zoom, about 1.29 screen px per map px; drags at the ceiling are clamped.
Steps 1 to 3 repeat b32's path from the start camera to a known centre (map 3333, 1328); every later move is a drag at the
middle zoom in strokes that stay on the map. No step clicks the map, types text or opens the console; the game stays paused.
Map pixels are those of map/provinces.bmp (x east, y south)."""
import os

HERE = os.path.dirname(os.path.abspath(__file__))
CENTRE, AWAY = (800, 450), (1350, 650)
MID_X, MID_Y = 1.29, 1.27
STROKE = 420
IN, OUT = 4, 5


def wheel(n, button):
    return [f'mousemove {CENTRE[0]} {CENTRE[1]}', 'sleep 0.5'] + [f'click {button}'] * n + ['sleep 2', f'mousemove {AWAY[0]} {AWAY[1]}', 'sleep 2']


def key(k):
    return [f'mousemove {AWAY[0]} {AWAY[1]}', 'sleep 0.3', f'key {k}', 'sleep 3']


def drag_px(dx, dy):
    n = max(1, -(-max(abs(dx), abs(dy)) // STROKE)); out = []
    for k in range(n):
        sx, sy = round(dx * (k + 1) / n) - round(dx * k / n), round(dy * (k + 1) / n) - round(dy * k / n)
        x0, y0 = CENTRE[0] + sx // 2, CENTRE[1] + sy // 2
        out += [f'mousemove {x0} {y0}', 'sleep 0.3', 'mousedown 2', 'sleep 0.3']
        m = max(1, round(max(abs(sx), abs(sy)) / 10))
        for i in range(1, m + 1): out += [f'mousemove {x0 - round(sx * i / m)} {y0 - round(sy * i / m)}', 'sleep 0.05']
        out += ['sleep 0.3', 'mouseup 2', 'sleep 0.8']
    return out + [f'mousemove {AWAY[0]} {AWAY[1]}', 'sleep 2']


def drag(frm, to): return drag_px(round((to[0] - frm[0]) * MID_X), round((to[1] - frm[1]) * MID_Y))


B32_MID = (3333, 1328)
# run b36 (19 November): starting from the start camera (not after T0's steps as in b32), step 3 stood about 156 px east and
# 172 px south of b32's centre: d7 showed map 1250, 883 where 1100, 700 was meant, d12 1001, 906 for 840, 745
START_MID = (B32_MID[0] + 156, B32_MID[1] + 172)
WALL_A, ICE_MID, ICE_WEST, WALL_B = (2400, 1184), (1100, 700), (840, 745), (800, 1376)
GUNWYN = (940, 1009)                 # b36 d7 and d12: Gunwyn in a sea blue south of the Cold Lands grade box's edge (map y 980)
STEPS = [
    (wheel(20, OUT), 'far zoom (the ceiling), default mode', 'the start camera on Parim, paused', 'the ceiling'),
    (drag_px(103, 2), 'the ceiling after b32\'s drag, default mode', 'the ceiling', 'the ceiling, moved as in b32'),
    (wheel(20, IN) + wheel(3, OUT), f'mid zoom, default mode: the centre on map {START_MID} (b36 measured b32 path from the start camera)', 'the ceiling, moved as in b32', 'mid, centre as b32 d21'),
]


def visit(frm, to, name, f2=False):
    s = [(drag(frm, to), f'mid zoom over {name}, default mode', 'mid, default mode, over the last place', f'mid over {name}')]
    if f2: s += [(key('F2'), f'mid zoom over {name}, map mode F2', f'mid over {name}', f'mid over {name}, F2'), (key('F1'), f'mid zoom over {name}, default mode again', f'mid over {name}, F2', f'mid over {name}')]
    s += [(wheel(2, IN), f'near zoom over {name} (one step out from the floor), default mode', f'mid over {name}', f'near over {name}'),
          (wheel(2, OUT), f'mid zoom over {name} again', f'near over {name}', f'mid over {name}')]
    return s


STEPS += visit(START_MID, WALL_A, 'a wall coast in the Middle Lands (x 2400, y 1184)')
STEPS += visit(WALL_A, ICE_MID, 'the Long Ice\'s middle (x 1100, y 700)', f2=True)
STEPS += visit(ICE_MID, ICE_WEST, 'the Long Ice\'s west end, where the water grows from the river (x 840, y 745)')
STEPS += [(drag(ICE_WEST, GUNWYN), 'mid zoom over Gunwyn (x 940, y 1009), default mode: the Cold Lands grade box edge (map y 980) across the screen', 'mid over the Long Ice west end', 'mid over Gunwyn')]
STEPS += visit(GUNWYN, WALL_B, 'a wall coast on the west shore (x 800, y 1376)')
index = ['capture steps after write A (K212): written by commands.py; edit the script, never the files.',
         'd00 the start camera on Parim (mid zoom), default mode, paused. Assumes nothing; leaves the start camera.']
for f in os.listdir(HERE):
    if f.startswith('cmd-') and f.endswith('.txt'): os.remove(os.path.join(HERE, f))
for i, (lines, picture, assumes, leaves) in enumerate(STEPS, 1):
    open(os.path.join(HERE, f'cmd-{i}.txt'), 'w', encoding='utf-8', newline='\n').write('\n'.join(lines) + '\n')
    index.append(f'{i} {picture}. Assumes: {assumes}. Leaves: {leaves}.')
sleeps = sum(float(l.split()[1]) for s in STEPS for l in s[0] if l.startswith('sleep'))
index.append(f'timing: {len(STEPS)} steps, {sleeps:.0f} s of sleeps; about {(sleeps + 9 * len(STEPS)) / 60:.0f} minutes after d00.')
index.append('Reading: 3 must match b32 d21 (else later steps are off by the difference); the Long Ice steps show water with gentle banks, the necks at the crossings and the river growing broad in the west; the wall coasts show the cliffs as they stand (the eased coasts are a later write).')
open(os.path.join(HERE, 'index.txt'), 'w', encoding='utf-8', newline='\n').write('\n'.join(index) + '\n')
print(len(STEPS), 'steps;', f'{sleeps:.0f} s of sleeps')
