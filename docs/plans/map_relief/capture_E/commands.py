"""Capture steps for the relief candidate E game look (tools/acceptance/drive.sh with DRIVE_OVERLAY=overlay_E).
python commands.py <outDir>  writes cmd-1.txt .. and index.txt into outDir (default: beside this file).
Camera (docs/plans/map_style/capture_k217/commands.py, runs b32 and b36): the middle-button drag pans exactly as written; three
wheel steps out from the floor is the middle zoom, about 1.29 screen px per map px; twenty wheel steps out reach the ceiling
(far zoom); the floor is twenty steps in (close zoom here is the floor plus one step out). Steps 1 to 3 bring the start camera
(on Parim) to the measured centre START_MID at middle zoom; every later move is a drag at the middle zoom. No step clicks the
map, types text or opens the console; the game stays paused. Map pixels are those of map/provinces.bmp (x east, y south)."""
import os, sys

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = sys.argv[1] if len(sys.argv) > 1 else HERE
CENTRE, AWAY = (800, 450), (1350, 650)
MID_X, MID_Y = 1.29, 1.27
STROKE = 420
IN, OUT_ = 4, 5


def wheel(n, button):
    return [f'mousemove {CENTRE[0]} {CENTRE[1]}', 'sleep 0.5'] + [f'click {button}'] * n + ['sleep 2', f'mousemove {AWAY[0]} {AWAY[1]}', 'sleep 3']


def drag_px(dx, dy):
    n = max(1, -(-max(abs(dx), abs(dy)) // STROKE)); out = []
    for k in range(n):
        sx, sy = round(dx * (k + 1) / n) - round(dx * k / n), round(dy * (k + 1) / n) - round(dy * k / n)
        x0, y0 = CENTRE[0] + sx // 2, CENTRE[1] + sy // 2
        out += [f'mousemove {x0} {y0}', 'sleep 0.3', 'mousedown 2', 'sleep 0.3']
        m = max(1, round(max(abs(sx), abs(sy)) / 10))
        for i in range(1, m + 1): out += [f'mousemove {x0 - round(sx * i / m)} {y0 - round(sy * i / m)}', 'sleep 0.05']
        out += ['sleep 0.3', 'mouseup 2', 'sleep 0.8']
    return out + [f'mousemove {AWAY[0]} {AWAY[1]}', 'sleep 3']


def drag(frm, to): return drag_px(round((to[0] - frm[0]) * MID_X), round((to[1] - frm[1]) * MID_Y))


MID = wheel(20, IN) + wheel(3, OUT_)
START_MID = (3333 + 156, 1328 + 172)
PLACES = [((3360, 1540), 'the Wall of Aenor and Kingson'), ((3020, 1350), "Aenor's lowland and Parim"),
          ((4700, 2350), 'the south-east mountains (the Himalaya of Aoaz)'), ((3990, 250), 'Umbravel'),
          ((1100, 400), 'the Cold Lands ranges'), ((0, 520), 'the wrap line at the west edge (x 0, y 520)')]
STEPS = [(wheel(20, OUT_), 'far zoom (the ceiling) from the start camera'), (drag_px(103, 2), 'the ceiling after the b32 drag'),
         (MID, f'mid zoom at START_MID {START_MID}')]
here = START_MID
for (pt, name) in PLACES:
    STEPS.append((drag(here, pt), f'mid zoom over {name} (map {pt})'))
    STEPS.append((wheel(20, IN) + wheel(1, OUT_), f'close zoom over {name}'))
    STEPS.append((wheel(30, OUT_), f'far zoom (the ceiling) over {name}'))
    STEPS.append((MID, f'mid zoom over {name} again (no new information; resets the zoom)'))
    here = pt
STEPS.append((drag(here, (2560, 1280)) + wheel(30, OUT_), 'the whole map at the ceiling from the map centre'))
os.makedirs(OUT, exist_ok=True)
for f in os.listdir(OUT):
    if f.startswith('cmd-') and f.endswith('.txt'): os.remove(os.path.join(OUT, f))
index = ['d00 the start camera on Parim (mid zoom), paused.']
for i, (lines, what) in enumerate(STEPS, 1):
    open(os.path.join(OUT, f'cmd-{i}.txt'), 'w', encoding='utf-8', newline='\n').write('\n'.join(lines) + '\n')
    index.append(f'd{i} {what}')
open(os.path.join(OUT, 'index.txt'), 'w', encoding='utf-8', newline='\n').write('\n'.join(index) + '\n')
print(len(STEPS), 'steps')
