"""Capture steps for the second (daylight) game look of candidate E: every place in the political view (F1) and in the terrain
view (F5, whose province colours the test-only overlay define MAP_MODE_TERRAIN_TRANSPARENCY = 1.0 removes), at mid and near zoom.
python commands2.py <outDir>; camera recipe as commands.py (drag at mid zoom; near = the floor plus one step out)."""
import importlib.util, os, sys

HERE = os.path.dirname(os.path.abspath(__file__))
spec = importlib.util.spec_from_file_location('c1', os.path.join(HERE, 'commands.py'))
sys_argv = sys.argv; sys.argv = ['x', os.path.join(os.environ.get('TEMP', '.'), '_c1')]
c = importlib.util.module_from_spec(spec); spec.loader.exec_module(c); sys.argv = sys_argv
OUT = sys.argv[1] if len(sys.argv) > 1 else HERE
F1 = ['mousemove 1350 650', 'sleep 0.3', 'key F1', 'sleep 3']
F5 = ['mousemove 1350 650', 'sleep 0.3', 'key F5', 'sleep 3']
NEAR = c.wheel(20, c.IN) + c.wheel(1, c.OUT_)
BACK = c.wheel(20, c.IN) + c.wheel(3, c.OUT_)
PLACES = [((3330, 1480), 'the Wall of Aenor (Kingson to its east)'), ((3395, 1600), 'Kingson, the half circle in the Wall\'s lee'),
          ((3000, 1380), "Aenor's lowland, Parim and the Great Lake"), ((4690, 2390), 'the south-east Himalaya (Mount Ergo)')]
steps = [(c.wheel(20, c.OUT_), 'far, political, from the start camera'), (c.drag_px(103, 2), 'far after the b32 drag'),
         (c.MID, f'mid at START_MID {c.START_MID}')]
here = c.START_MID
for pt, name in PLACES:
    steps += [(c.drag(here, pt) + F1, f'{name}: mid, political (F1)'), (F5, f'{name}: mid, terrain view (F5)'),
              (NEAR, f'{name}: near, terrain view (F5)'), (F1, f'{name}: near, political (F1)'), (BACK, f'{name}: mid again (reset)')]
    here = pt
steps += [(c.drag(here, (2560, 1280)) + c.wheel(30, c.OUT_) + F1, 'whole map, far, political (F1)'), (F5, 'whole map, far, terrain view (F5)')]
os.makedirs(OUT, exist_ok=True)
for f in os.listdir(OUT):
    if f.startswith('cmd-') and f.endswith('.txt'): os.remove(os.path.join(OUT, f))
idx = ['d00 the start camera on Parim (mid zoom), paused.']
for i, (lines, what) in enumerate(steps, 1):
    open(os.path.join(OUT, f'cmd-{i}.txt'), 'w', encoding='utf-8', newline='\n').write('\n'.join(lines) + '\n'); idx.append(f'd{i} {what}')
open(os.path.join(OUT, 'index.txt'), 'w', encoding='utf-8', newline='\n').write('\n'.join(idx) + '\n')
print(len(steps), 'steps')
