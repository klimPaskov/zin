"""Capture steps that test the cloud wall in the game (no_wrap.md §5, "Checks before a build"), for map-relief's political-daylight boot.

Use from map-relief's capture script, after its last step whose landing is measured (the camera at middle zoom over a known map
point `here`, in map-relief's capture_E/commands4.py convention: map px of map/provinces.bmp, x east, y south, x may run past 5 120
to mean eastward across the wrap line):

    import wall_test_steps as w
    steps += w.steps(c, here, DISMISS)        # c: map-relief's commands.py module (wheel, drag, MID, IN, OUT_)

The steps go last in the boot: the final one zooms to the ceiling, whose drift is not measured. Only steps 1 to 3 begin with the
dismissal (a right-click): from the first selection on, a right-click would order the selected units.
python wall_test_steps.py checks every click spot against map/provinces.bmp and prints the steps; it writes nothing.

What each step shows (the game stays paused; the game runs in debug mode, so Tab+click on a province plays that realm):
  1. middle zoom on Ostoroth's port 8611, about 68 px east of the line; the land of FNG (tag) and the sea across the line are on screen
  2. Tab+click on Ostoroth's province 7655: Ostoroth is played
  3. Ostoroth's divisions (3, standing in 8611) selected and ordered into the wall province 8821 beside them: a refusal
     (no route arrow) shows the wall is impassable; any arrow into 8821 is a fault
  4. Ostoroth's fleet (in port at 8611) selected and ordered to the sea 8803 straight across the line: the route arrow must not cross
     the line (it may run the long way round, or the order may be refused); an arrow across the line is a fault
  5-7. the map modes F2, F3 and F4 in turn, the fleet still selected (one of them is the supply map: the game's own list of its map
     modes is out of date, so all three are captured and the index names which is which after the run)
  8. back to F1 and out to the ceiling with the fleet selected, so the whole route arrow is seen
Not tested: aircraft. No realm starts with an air wing, so an air mission across the line needs a wing made first (a console command
in a later run); how air range works across the wrap stays open (no_wrap.md §5, point 5).
Land units are stopped by the rule wall_rules.py checks (only impassable wall provinces touch the line); a move into a neighbour's
land would be refused for want of access anyway, so step 3 orders into the wall itself.
"""
import os, sys

NX = 5120
CENTRE = (800, 450)
MID_X, MID_Y = 1.29, 1.27         # screen px per map px at middle zoom (map-relief's measure)
CAMERA = (5049, 1474)             # Ostoroth's division position in 8611 (map/unitstacks.txt type 0; y = 2559 - z)
DIVISIONS = (5049, 1468)          # click a little above the standing position: the counter floats over it
FLEET = (5068, 1478)              # the port position (map/buildings.txt naval_base_spawn of state 768) toward the sea
PLAY = (5010, 1411)               # inside Ostoroth's province 7655, clear of the counters
WALL = (5103, 1478)               # inside the wall province 8821
SEA_WEST = (77 + NX, 1492)        # inside the sea 8803, west of the line (eastward across the wrap)
EXPECT = {PLAY: 7655, WALL: 8821, SEA_WEST: 8803}


def screen(pt):
    return round(CENTRE[0] + (pt[0] - CAMERA[0]) * MID_X), round(CENTRE[1] + (pt[1] - CAMERA[1]) * MID_Y)


def click(pt, button=1):
    x, y = screen(pt)
    return [f'mousemove {x} {y}', 'sleep 0.4', f'click {button}', 'sleep 1.5']


def steps(c, here, dismiss):
    tx = CAMERA[0] + NX * round((here[0] - CAMERA[0]) / NX)          # the copy of the camera point nearest to here
    out = [(c.drag(here, (tx, CAMERA[1])), "wall test: middle zoom on Ostoroth's port 8611 by the line"),
           (['mousemove 400 600', 'sleep 0.3', 'keydown Tab', 'sleep 0.3'] + click(PLAY)[:3] + ['keyup Tab', 'sleep 3'],
            'wall test: Tab+click on 7655, Ostoroth played'),
           (click(DIVISIONS) + click(WALL, 3) + ['sleep 1'], "wall test: Ostoroth's divisions ordered into the wall province 8821 (no arrow = impassable)"),
           (click(FLEET) + click(SEA_WEST, 3) + ['sleep 1'], "wall test: Ostoroth's fleet ordered to the sea 8803 across the line (the arrow must not cross)"),
           (['key F2', 'sleep 3'], 'wall test: map mode F2'),
           (['key F3', 'sleep 3'], 'wall test: map mode F3'),
           (['key F4', 'sleep 3'], 'wall test: map mode F4'),
           (['key F1', 'sleep 2'] + c.wheel(30, c.OUT_), "wall test: F1 and the ceiling with the fleet's route")]
    # The event message is dismissed by a right-click; once units are selected (step 3 on) a right-click is a move order, so only the
    # steps before the first selection carry the dismissal. Step 3's own dismissal comes before its selecting click.
    return [((dismiss if i < 3 else []) + lines, what) for i, (lines, what) in enumerate(out)]


if __name__ == '__main__':
    sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'map_relief', 'scripts'))
    from common import load_zin
    a, _ = load_zin(); P = a['P']
    bad = [(pt, int(P[pt[1], pt[0] % NX]), want) for pt, want in EXPECT.items() if int(P[pt[1], pt[0] % NX]) != want]
    for pt in (PLAY, DIVISIONS, FLEET, WALL, SEA_WEST):
        x, y = screen(pt)
        if not (0 < x < 1600 and 60 < y < 840): bad.append((pt, 'off screen', (x, y)))
    print('click spots:', {k: screen(v) for k, v in dict(play=PLAY, divisions=DIVISIONS, fleet=FLEET, wall=WALL, sea_west=SEA_WEST).items()})
    print('faults:', bad)
    sys.exit(1 if bad else 0)
