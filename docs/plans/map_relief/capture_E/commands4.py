"""Capture steps with measured landings (22 November 2026, after the E4-alone look missed several framings).
python commands4.py <outDir> [--wall | --frame]; run once per boot. With --frame (worker 10's frame 7 band strips and ZIN title,
docs/plans/map_frame/README.md section 8) five steps follow the far frames: the camera is dragged far past the north or south
edge at middle zoom, where it stops against the edge, so each edge frame starts from a known row even after the unmeasured far
zooms: far over the north edge at the title (x 2560), middle on the north strip, middle on the south strip, far over the south
edge, and middle on the south strip across the wrap line (x 0). With --wall (the political-daylight boot that carries the cloud wall
test) the three far frames are replaced by worker 10's eight wall-test steps (docs/plans/map_frame/scripts/wall_test_steps.py,
imported read-only), started from the measured landing after the last place; they go last because they end at the ceiling.

Measured on the E4-alone captures (drive_E4t and drive_E4d, phase correlation of the mid-zoom frames and the victory-point
markers' map positions from map/unitstacks.txt type 38):
- The middle-button drag pans exactly as written (d3 to d4 moved 205.8 by 25.0 screen px for a written 205 by 25).
- Steps 1 to 3 land the middle zoom at map (3334, 1405), not at commands.py's START_MID (3489, 1500); both boots agree within
  5 screen px, so this landing is the measured start.
- One cycle of near zoom and back to the middle zoom moves the camera about 78 map px north (100 screen px, five places,
  both boots); the near zoom alone moves it about 37 map px north. So each near frame is preceded by a drag 37 map px south,
  and after the cycle the camera stands 41 map px north of the place.
- The far zoom (the ceiling) shows about half the map's width, so "the whole map" is three far frames: west, middle, east.
No step right-clicks. The start may show a stack of event messages ("Word from Goldoroth", "Right-Click to dismiss"); run_look.sh
dismisses them one per step before step 1, checking each newest frame with dismiss_count.py, because in the integration build of
22 November 2026 a right-click on the bare map opens the Diplomacy panel (the first V6d look had it over the left third of every
frame) and V7d's single right-click left a second message on screen. The game stays paused, so no message comes later."""
import importlib.util, os, sys

HERE = os.path.dirname(os.path.abspath(__file__))
spec = importlib.util.spec_from_file_location('c1', os.path.join(HERE, 'commands.py'))
argv = sys.argv; sys.argv = ['x', os.path.join(os.environ.get('TEMP', '.'), '_c1')]
c = importlib.util.module_from_spec(spec); spec.loader.exec_module(c); sys.argv = argv
OUT = sys.argv[1] if len(sys.argv) > 1 and not sys.argv[1].startswith('--') else HERE
WALL = '--wall' in sys.argv
FRAME = '--frame' in sys.argv
LANDED_MID = (3334, 1405)                 # measured landing of steps 1 to 3
NEAR_SHIFT_Y, CYCLE_SHIFT_Y = -37, -78    # map px, measured
DISMISS = ['mousemove 1340 515', 'sleep 0.3', 'click 3', 'sleep 1']   # once, on the message: a right-click on the bare map opens Diplomacy (integration build of 22 November 2026)
F1 = ['mousemove 1350 650', 'sleep 0.3', 'key F1', 'sleep 3']
NEAR = c.wheel(20, c.IN) + c.wheel(1, c.OUT_)
BACK = c.wheel(20, c.IN) + c.wheel(3, c.OUT_)
PLACES = [((3320, 1300), 'the Wall of Aenor, north of Kingson'), ((3360, 1600), 'the Kingson ring'),
          ((3000, 1420), "Parim's lowland and the Great Lake"), ((4690, 2390), 'the south-east slope (Mount Ergo)'),
          ((560 + 5120, 2260), 'the Sun isles (x 560, eastward across the wrap line)')]
FAR = [((2560 + 5120, 1280), 'far, the middle of the map'), ((3840 + 5120, 1280), 'far, the east half'),
       ((1300 + 2 * 5120, 1280), 'far, the west half (eastward across the wrap line)')]

steps = [(c.wheel(20, c.OUT_) + F1, 'far, from the start camera'), (c.drag_px(103, 2), 'far after the b32 drag'),
         (c.MID, f'mid, the measured landing {LANDED_MID}')]
here = LANDED_MID
SUN = '--sun' in sys.argv
if SUN:
    # the short reshoot of the Sun isles pair (23 November 2026: V6d on 1.20 lost step 17 and landed step 16 short): steps 1 to 3,
    # then to the camera the full run stands at after Mount Ergo's cycle, then the same last drag, so the pair frames as in the full run
    ergo = PLACES[3][0]; after_ergo = (ergo[0], ergo[1] + CYCLE_SHIFT_Y - NEAR_SHIFT_Y)
    steps.append((c.drag(here, after_ergo), 'to the camera after Mount Ergo\'s cycle (as in the full run)'))
    here = after_ergo; PLACES = PLACES[4:]
for pt, name in PLACES:
    steps += [(c.drag(here, pt), f'{name}: mid (map {pt[0] % 5120}, {pt[1]})'),
              (c.drag((0, 0), (0, -NEAR_SHIFT_Y)) + NEAR, f'{name}: near (map {pt[0] % 5120}, {pt[1]})'),
              (BACK, f'{name}: back to mid (camera about {-(CYCLE_SHIFT_Y - NEAR_SHIFT_Y)} map px north of the place)')]
    here = (pt[0], pt[1] + CYCLE_SHIFT_Y - NEAR_SHIFT_Y)
# no step right-clicks: run_look.sh dismisses the stacked event messages one at a time before step 1 (capture_E/dismiss_count.py)
if SUN:
    pass                                       # no far frames: the pair is all the reshoot needs
elif WALL:
    sys.path.insert(0, os.path.join(HERE, '..', '..', 'map_frame', 'scripts'))
    import wall_test_steps as w
    steps += list(w.steps(c, here, []))   # no right-click (it would open Diplomacy) and names itself 'wall test'
else:
    for i, (pt, name) in enumerate(FAR):
        steps.append((c.drag(here, pt) + c.wheel(30, c.OUT_), name))
        steps.append((c.MID, f'{name}: back to mid (zoom reset)'))
        here = pt                              # the far-and-back drift is not measured; the far frames are named by half
    if FRAME:
        title = (2560 + 2 * 5120, here[1])
        steps += [(c.drag(here, title) + c.drag((0, 0), (0, -1600)) + c.wheel(30, c.OUT_), 'frame: far over the north edge at the ZIN title (x about 2560)'),
                  (c.MID, 'frame: middle on the north strip'),
                  (c.drag((0, 0), (0, 3000)), 'frame: middle on the south strip (x about 2560)'),
                  (c.wheel(30, c.OUT_), 'frame: far over the south edge'),
                  (c.MID + c.drag((0, 0), (2560, 0)), 'frame: middle on the south strip across the wrap line (x about 0)')]
if '--anchored' in sys.argv:
    # Every sheet starts from an absolute camera (the lead, 23 November 2026: on 1.20 a lost step shifted every later frame, since
    # each step was relative to the last). The anchor: the Find window (ctrl+f, vanilla interface/findview.gui, kept by ZIN), its
    # "go to capital" button (window lower_right at x -280 y -540, size 285 by 300; button lower_left at x 150 y -43, 123 by 34:
    # centre 1531, 634 at 1600 by 900), Escape closes the window (its back button's shortcut), then steps 1 to 3 again: the ceiling
    # zoom about the screen centre, the measured 103 px drag, the middle zoom. The start camera is centred on the capital too, so the
    # anchored frame must equal d3; run_look.sh checks each step named "anchor" against d3 and sends it again if it differs.
    # Measured on 24 November 2026 (anchor_fail_24nov, measure_anchor.py d3 d4): the window works (it opens, the button moves the
    # camera, Escape closes it), but the anchored camera is not step 3's: its map lies 20 px left of and 114 px below d3's, so
    # the go-to-capital camera stands at ANCHOR_MID, 16 map px east and 90 map px north of the measured landing. Every place is
    # dragged to from ANCHOR_MID. run_look.sh measures each boot's first anchor against d3 (ANCHOR_SHIFT within ANCHOR_TOL, else
    # it stops) and every later anchor must equal that first anchor frame.
    ANCHOR = ['key ctrl+f', 'sleep 2', 'mousemove 1531 634', 'sleep 0.5', 'click 1', 'sleep 3', 'key Escape', 'sleep 1.5'] \
        + c.wheel(20, c.OUT_) + c.drag_px(103, 2) + c.MID
    ANCHOR_SHIFT, ANCHOR_TOL = (-20, 114), 24     # screen px, map content of the first anchor against d3
    # 24 November 2026 on ad8ede914: V6d's first anchor measured -21, 115, V7d's -20, 98 (the two builds' go-to-capital cameras
    # differ by 16 px); the first anchor only guards against a gross miss, and align_pair.py fits each V6/V7 pair afterwards
    ANCHOR_MID = (LANDED_MID[0] - round(ANCHOR_SHIFT[0] / c.MID_X), LANDED_MID[1] - round(ANCHOR_SHIFT[1] / c.MID_Y))
    wrapx = lambda frm, to: frm[0] + ((to[0] - frm[0] + 2560) % 5120) - 2560   # the shorter way round the wrapping map
    steps = steps[:3]
    tag = f'shift {ANCHOR_SHIFT[0]} {ANCHOR_SHIFT[1]} tol {ANCHOR_TOL}'
    for pt, name in PLACES:
        p = (wrapx(ANCHOR_MID, pt), pt[1])
        steps += [(ANCHOR, f'anchor before {name}: the go-to-capital camera {ANCHOR_MID} ({tag} from d3; later anchors equal the first)'),
                  (c.drag(ANCHOR_MID, p), f'{name}: mid (map {pt[0] % 5120}, {pt[1]})'),
                  (c.drag((0, 0), (0, -NEAR_SHIFT_Y)) + NEAR, f'{name}: near (map {pt[0] % 5120}, {pt[1]})')]
    for pt, name in FAR:
        p = (wrapx(ANCHOR_MID, pt), pt[1])
        steps += [(ANCHOR, f'anchor before {name}: the go-to-capital camera {ANCHOR_MID} ({tag} from d3; later anchors equal the first)'),
                  (c.drag(ANCHOR_MID, p) + c.wheel(30, c.OUT_), name)]
os.makedirs(OUT, exist_ok=True)
for f in os.listdir(OUT):
    if f.startswith('cmd-') and f.endswith('.txt'): os.remove(os.path.join(OUT, f))
idx = ['d00 the start camera on Parim (mid zoom), paused.']
for i, (lines, what) in enumerate(steps, 1):
    open(os.path.join(OUT, f'cmd-{i}.txt'), 'w', encoding='utf-8', newline='\n').write('\n'.join(lines) + '\n'); idx.append(f'd{i} {what}')
open(os.path.join(OUT, 'index.txt'), 'w', encoding='utf-8', newline='\n').write('\n'.join(idx) + '\n')
print(len(steps), 'steps')
