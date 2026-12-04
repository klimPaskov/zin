"""Capture steps for the map rebuild pilot's game look (tools/acceptance/drive.sh with DRIVE_OVERLAY=the pilot overlay).
python pilot_capture.py <outDir>   writes cmd-1.txt .. and index.txt
The camera recipe is the relief lane's (docs/plans/map_relief/capture_E/commands.py, imported): drags at mid zoom, near = the floor
plus one step out; F1 political, F5 terrain (the test-only define of the overlay shows bare ground). Every place at mid and near zoom.
The Sun isles are reached eastward across the wrap, the shorter way from Kingson."""
import importlib.util, os, sys
HERE = os.path.dirname(os.path.abspath(__file__))
C1 = os.path.join(HERE, '..', '..', 'map_relief', 'capture_E', 'commands.py')
spec = importlib.util.spec_from_file_location('c1', C1)
argv = sys.argv; sys.argv = ['x', os.path.join(os.environ.get('TEMP', '.'), '_c1_pilot')]
c = importlib.util.module_from_spec(spec); spec.loader.exec_module(c); sys.argv = argv
OUT = sys.argv[1] if len(sys.argv) > 1 else os.path.join(HERE, '_capture')
F1 = ['mousemove 1350 650', 'sleep 0.3', 'key F1', 'sleep 3']
F5 = ['mousemove 1350 650', 'sleep 0.3', 'key F5', 'sleep 3']
NEAR = c.wheel(20, c.IN) + c.wheel(1, c.OUT_)
BACK = c.wheel(20, c.IN) + c.wheel(3, c.OUT_)
W = 5120
PLACES = [((3330, 1470), 'the Wall north of Kingson'), ((3385, 1585), 'Kingson in the Wall\'s lee'),
          ((450 + W, 2200), 'the Sun\'s western isles (wrapped east)'), ((620 + W, 2470), 'the Sun\'s north coast (wrapped east)')]
steps = [(c.wheel(20, c.OUT_), 'far, political, from the start camera'), (c.drag_px(103, 2), 'far after the b32 drag'),
         (c.MID, f'mid at START_MID {c.START_MID}')]
here = c.START_MID
for pt, name in PLACES:
    steps += [(c.drag(here, pt) + F1, f'{name}: mid, political (F1)'), (F5, f'{name}: mid, terrain (F5)'),
              (NEAR, f'{name}: near, terrain (F5)'), (F1, f'{name}: near, political (F1)'), (BACK, f'{name}: mid again (reset)')]
    here = pt
os.makedirs(OUT, exist_ok=True)
for f in os.listdir(OUT):
    if f.startswith('cmd-') and f.endswith('.txt'): os.remove(os.path.join(OUT, f))
index = ['d00 the start camera on Parim (mid zoom), paused.']
for i, (lines, what) in enumerate(steps, 1):
    open(os.path.join(OUT, f'cmd-{i}.txt'), 'w', encoding='utf-8', newline='\n').write('\n'.join(lines) + '\n')
    index.append(f'd{i} {what}')
open(os.path.join(OUT, 'index.txt'), 'w', encoding='utf-8', newline='\n').write('\n'.join(index) + '\n')
print(len(steps), 'steps')
