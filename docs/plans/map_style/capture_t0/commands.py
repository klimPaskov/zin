"""The capture steps of the Woven World's tranche T0, in the drive's form (tools/acceptance/drive.sh: after d00 it runs
each cmd-N.txt, xdotool actions one per line, and captures dN.png). python commands.py writes cmd-1.txt .. and index.txt
beside this file. Edit this script, never the files.

No step clicks the map, types text or opens the console: only the wheel at the screen's centre and the map-mode keys.
The camera opens on the capital (Parim at the screen's centre, as b15 d00 shows it) and is never moved sideways, because no
certain camera reset is known; every zoom is counted from the camera's floor (twelve wheel steps in, as sweep.sh does).
The game stays paused from the start, so no event opens.
"""
import os

HERE = os.path.dirname(os.path.abspath(__file__))
CENTRE, AWAY = (800, 450), (1350, 650)     # the wheel turns at the screen's centre; the pointer then rests on empty map


def wheel(n, button):
    return [f'mousemove {CENTRE[0]} {CENTRE[1]}', 'sleep 0.5'] + [f'click {button}'] * n + ['sleep 2', f'mousemove {AWAY[0]} {AWAY[1]}', 'sleep 2']


def key(k):
    return [f'mousemove {AWAY[0]} {AWAY[1]}', 'sleep 0.3', f'key {k}', 'sleep 3']


IN, OUT = 4, 5
STEPS = [
    # (lines, picture, assumes, leaves)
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
READ = """The first picture, d00 (the start camera, about 3.5 screen pixels to a map pixel), says which overlay to go on with:
- The ground is drawn as dyed cloth (field patches in green, gold and linen, walnut mountains) and Aenor's border is a gold cord: the game took the overlay and compiled its shaders. Black, magenta or untextured land, a crash while loading, or shader lines in error.log within the first two minutes: stop and start the fallback overlay (map-style-t0-plain), which has no shader file.
- The three flat patches stand in a row above Parim's marker, about 150 to 220 screen pixels north of it (x about 765 to 1040, y about 230 to 300 if Parim is at 800, 445 as in b15 d00; the tilt may move them a little). The middle and the east patch are the same grey: the patched constants.fxh took effect (strength 0.9). The east patch clearly lighter than the middle one (about 18 levels of 255): the game runs, but it did not read the patched constant and is at 0.75. Go on with the run all the same: the weave scales and P1 to P4 read as planned, and only the strength halves change their meaning (north 0.75, south about 0.6). Boot the fallback after it only if the slot has the 13 minutes.
- With the fallback overlay the two patches differ by design (the game is at 0.75), the south half is the game's own 0.75 and the north half reproduces 0.9 in the dye (3.6% of that half's land holds dyes too strong to be pushed that far; the largest error there is 16 levels of 255).

What each picture answers (the overlay's layout is in docs/assets/map_style/t0/dye_report.json, the fallback's in dye_report_plain.json):
- Quadrants round Parim (the screen's centre): west of it the fine weave, east the coarse weave; north of it overlay strength 0.9 (the patched constants.fxh), south of it 0.75 (emulated in the dye). So d1 to d4 each show both weave scales and both strengths: question 1 of 5C.6.
- Three small flat patches in a row, 42 to 62 map pixels north of Parim (x 3047 to 3125, y 1398 to 1418), from west to east:
  1. P1 and P2: its colour is the atlas mip level in use: red 0, yellow 1, green 2, cyan 3, blue 4, magenta 5, white 6 (blends between neighbours are expected). Any colour but red, changing with zoom, means the engine uses the authored mips (P1). Orange means atlas1.dds is in use, purple atlas2.dds (P2: the _1 and _2 files are zoom levels if these appear with zoom, a quality setting if they never do).
  2 and 3. The constant check: the two greys are equal when COLORMAP_OVERLAY_STRENGTH is 0.9 in the game (the patched include was taken) and about 18 levels of 255 apart (the east one lighter) when it is still 0.75.
- P3: no trees and no town sprawl anywhere in view (one stand of trees and one town are kept far away, at map 1030, 740 and 462, 2). Read error.log for lines naming trees.bmp, cities.bmp or a city or tree entity.
- P4: Aenor's borders are the gold cord (map/terrain/border_country_0..2.dds). A glow round the cord's bright crest in d1 to d4 means the strip blooms.
- The grade: the three day height tables are gfx/world/zin_weave_day, _mid and _far (d1/d2 the first, d3 the second or a blend, d4 the third).
- d5 to d17 show the same ground under the other map modes; one of them is the ground without the country fill.
After the run: grep error.log for 'constants.fxh', 'shader', 'atlas', 'terrain', 'border_country', 'posteffect', 'colorcorrection', 'zin_weave', 'trees', 'cities'.
"""

index = ['capture steps of the Woven World, tranche T0 (docs/plans/map_style/proposal.md 5C.5): written by commands.py; edit the script, never the files.',
         'run: DRIVE_OVERLAY=/mnt/c/Users/klimp/OneDrive/Documents/Paradox Interactive/Hearts of Iron IV/mod/zin/tools/acceptance/work/map-style-t0 (rebuild the manifests of both overlays first: python docs/plans/map_style/t0/t0_overlay.py), with a copy of these cmd files as the drive folder. No console file is needed.',
         'fallback: the same with DRIVE_OVERLAY=.../tools/acceptance/work/map-style-t0-plain, the same overlay without gfx/FX/constants.fxh; the same cmd files. The first picture says when to use it (below).',
         'd00 the start: the camera as the game opens it on Parim (mid zoom), default map mode, paused. Assumes nothing; leaves the start camera.']
for i, (lines, picture, assumes, leaves) in enumerate(STEPS, 1):
    open(os.path.join(HERE, f'cmd-{i}.txt'), 'w', encoding='utf-8', newline='\n').write('\n'.join(lines) + '\n')
    index.append(f'{i} {picture}. Assumes: {assumes}. Leaves: {leaves}.')
sleeps = sum(float(l.split()[1]) for s in STEPS for l in s[0] if l.startswith('sleep')) + 0.3 * sum(1 for s in STEPS for l in s[0] if not l.startswith('sleep'))
index.append(f'timing: {len(STEPS)} steps sleep {sleeps:.0f} s in all; with the drive\'s capture time per command (about 9 s) the run takes about {(sleeps + 9 * len(STEPS)) / 60:.0f} minutes after d00.')
open(os.path.join(HERE, 'index.txt'), 'w', encoding='utf-8', newline='\n').write('\n'.join(index) + '\n\n' + READ)
print(len(STEPS), 'steps;', f'{sleeps:.0f} s of sleeps')
