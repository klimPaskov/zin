"""Capture steps for the combined game look of relief E4 with worker 6's map rebuild pilot (22 November 2026).
python commands3.py <outDir>; run once per boot: the terrain-readable boot (overlay_P_c: no night, no realm fill, no colour map)
and the political daylight boot (overlay_P_d: no night only). Camera recipe as commands.py: every move is a drag at middle zoom,
near is the floor plus one step out, and each place returns to middle zoom before the next drag. The Sun isles are reached
eastward across the wrap line (the shorter way)."""
import importlib.util, os, sys

HERE = os.path.dirname(os.path.abspath(__file__))
spec = importlib.util.spec_from_file_location('c1', os.path.join(HERE, 'commands.py'))
sys_argv = sys.argv; sys.argv = ['x', os.path.join(os.environ.get('TEMP', '.'), '_c1')]
c = importlib.util.module_from_spec(spec); spec.loader.exec_module(c); sys.argv = sys_argv
OUT = sys.argv[1] if len(sys.argv) > 1 else HERE
F1 = ['mousemove 1350 650', 'sleep 0.3', 'key F1', 'sleep 3']
NEAR = c.wheel(20, c.IN) + c.wheel(1, c.OUT_)
BACK = c.wheel(20, c.IN) + c.wheel(3, c.OUT_)
PLACES = [((3330, 1480), 'the Wall of Aenor'), ((3370, 1570), 'the Kingson basin'),
          ((3000, 1380), "Aenor's lowland, Parim and the Great Lake"), ((4690, 2390), 'the south-east Himalaya (Mount Ergo)'),
          ((540 + 5120, 2330), 'the Sun isles (x 540, across the wrap line)')]
steps = [(c.wheel(20, c.OUT_) + F1, 'far, from the start camera'), (c.drag_px(103, 2), 'far after the b32 drag'),
         (c.MID, f'mid at START_MID {c.START_MID}')]
here = c.START_MID
for pt, name in PLACES:
    steps += [(c.drag(here, pt), f'{name}: mid (map {pt})'), (NEAR, f'{name}: near'), (BACK, f'{name}: mid again (reset)')]
    here = pt
steps += [(c.drag(here, (2560 + 5120, 1280)) + c.wheel(30, c.OUT_), 'the whole map, far, from the map centre')]
os.makedirs(OUT, exist_ok=True)
for f in os.listdir(OUT):
    if f.startswith('cmd-') and f.endswith('.txt'): os.remove(os.path.join(OUT, f))
idx = ['d00 the start camera on Parim (mid zoom), paused.']
for i, (lines, what) in enumerate(steps, 1):
    open(os.path.join(OUT, f'cmd-{i}.txt'), 'w', encoding='utf-8', newline='\n').write('\n'.join(lines) + '\n'); idx.append(f'd{i} {what}')
open(os.path.join(OUT, 'index.txt'), 'w', encoding='utf-8', newline='\n').write('\n'.join(idx) + '\n')
print(len(steps), 'steps')
