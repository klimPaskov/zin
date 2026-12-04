"""Capture steps for K217 (the map edges): the wrap line at an open-sea stretch and at a cape, at middle and far zoom, and the south
edge at far zoom (the camera defines CAMERA_OUTSIDE_MAP_DISTANCE_TOP/BOTTOM at 0).
python commands.py writes cmd-1.txt .. and index.txt beside this file (the drive's form, tools/acceptance/drive.sh).
Camera (capture_wa/commands.py, runs b32 and b36): the middle-button drag pans exactly as written; three wheel steps out from the
floor is the middle zoom, about 1.29 screen px per map px. Steps 1 to 3 are capture_wa's (from the start camera to the measured
centre START_MID); every later move is a drag at the middle zoom, and a far view is the ceiling reached from there and left
again by the same wheel steps. No step clicks the map, types text or opens the console; the game stays paused.
Map pixels are those of map/provinces.bmp (x east, y south); the map wraps east to west, so x 5120 is x 0."""
import os

HERE = os.path.dirname(os.path.abspath(__file__))
CENTRE, AWAY = (800, 450), (1350, 650)
MID_X, MID_Y = 1.29, 1.27
STROKE = 420
IN, OUT = 4, 5


def wheel(n, button):
    return [f'mousemove {CENTRE[0]} {CENTRE[1]}', 'sleep 0.5'] + [f'click {button}'] * n + ['sleep 2', f'mousemove {AWAY[0]} {AWAY[1]}', 'sleep 2']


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


START_MID = (3333 + 156, 1328 + 172)          # capture_wa: b32's centre corrected by run b36
OPEN = (5120, 520)                            # the wrap line where open sea lies on both sides (rows 288 to 743)
CAPE = (5120, 2150)                           # the wrap line by the west-side capes of the south-west lands
SOUTH = (3700, 2440)                          # the south edge as b34 d4 showed it (Lands of the Sun)
STEPS = [
    (wheel(20, OUT), 'far zoom (the ceiling), default mode', 'the start camera on Parim, paused', 'the ceiling'),
    (drag_px(103, 2), 'the ceiling after b32\'s drag, default mode', 'the ceiling', 'the ceiling, moved as in b32'),
    (wheel(20, IN) + wheel(3, OUT), f'mid zoom, default mode: the centre on map {START_MID}', 'the ceiling, moved as in b32', 'mid at START_MID'),
]


def visit(frm, to, name):
    return [(drag(frm, to), f'mid zoom over {name}, default mode', 'mid, over the last place', f'mid over {name}'),
            (wheel(20, OUT), f'far zoom (the ceiling) over {name}', f'mid over {name}', f'the ceiling over {name}'),
            (wheel(20, IN) + wheel(3, OUT), f'mid zoom over {name} again', f'the ceiling over {name}', f'mid over {name}')]


STEPS += visit(START_MID, OPEN, 'the wrap line at open sea (x 0, y 520)')
STEPS += visit(OPEN, CAPE, 'the wrap line by the capes (x 0, y 2150)')
STEPS += visit(CAPE, (SOUTH[0] + 5120 if SOUTH[0] < CAPE[0] - 2560 else SOUTH[0], SOUTH[1]), 'the south edge (x 3700, y 2440)')
index = ['capture steps for K217 (the map edges): written by commands.py; edit the script, never the files.',
         'd00 the start camera on Parim (mid zoom), default mode, paused. Assumes nothing; leaves the start camera.']
for f in os.listdir(HERE):
    if f.startswith('cmd-') and f.endswith('.txt'): os.remove(os.path.join(HERE, f))
for i, (lines, picture, assumes, leaves) in enumerate(STEPS, 1):
    open(os.path.join(HERE, f'cmd-{i}.txt'), 'w', encoding='utf-8', newline='\n').write('\n'.join(lines) + '\n')
    index.append(f'{i} {picture}. Assumes: {assumes}. Leaves: {leaves}.')
sleeps = sum(float(l.split()[1]) for s in STEPS for l in s[0] if l.startswith('sleep'))
index.append(f'timing: {len(STEPS)} steps, {sleeps:.0f} s of sleeps; about {(sleeps + 9 * len(STEPS)) / 60:.0f} minutes after d00.')
index.append('Reading: at the wrap line the sea runs on through the line with no land wall and no straight cut; by the capes the land ends ragged short of the line, misted and without realm colour; at the ceiling no empty space shows past the south edge (else lower the camera defines below 0).')
open(os.path.join(HERE, 'index.txt'), 'w', encoding='utf-8', newline='\n').write('\n'.join(index) + '\n')
print(len(STEPS), 'steps;', f'{sleeps:.0f} s of sleeps')
