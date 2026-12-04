"""Probe P1 of the Woven World (does the engine use the authored mips of atlas0.dds?), in the drive's form
(tools/acceptance/drive.sh: after d00 it runs each cmd-N.txt and captures dN.png). python commands.py writes cmd-1.txt ..
and index.txt beside this file. Edit this script, never the files.

It needs the full T0 overlay (tools/acceptance/work/map-style-t0) and the Linux profile at HIGH texture quality: the T0 run
(18 November 2026, b27) ran at texture_quality = 1 (the options screen's Medium, d44) and drew atlas1.dds at every zoom, so
atlas0.dds and its mips were never sampled. The probe patch (the westernmost of three small flat patches 42 to 62 map pixels
north of Parim) has one flat colour per authored mip level of atlas0.dds and other colours in atlas1.dds and atlas2.dds.
The engine zooms towards the pointer, so every step turns the wheel with the pointer on the probe, which keeps it in view at
every zoom. One wheel step at a time, a picture after each: the probe's colour per step is the mip level per camera height.
"""
import os

HERE = os.path.dirname(os.path.abspath(__file__))
PROBE = (798, 260)        # the probe's centre on the start camera (b27 d00: x 757 to 838, y 228 to 292)
AWAY = (1350, 650)
IN, OUT = 4, 5


def step(button, n=1):
    return [f'mousemove {PROBE[0]} {PROBE[1]}', 'sleep 0.5'] + [f'click {button}'] * n + ['sleep 2', f'mousemove {AWAY[0]} {AWAY[1]}', 'sleep 1.5']


STEPS = [(step(IN), f'{i} wheel step{"s" if i > 1 else ""} in from the start camera, the pointer on the probe') for i in range(1, 9)]
STEPS += [(step(OUT, 8), 'back to the start camera (8 steps out)')]
STEPS += [(step(OUT), f'{i} wheel step{"s" if i > 1 else ""} out from the start camera') for i in range(1, 5)]
STEPS += [(['mousemove 1350 650', 'sleep 0.3', 'key F3', 'sleep 3'], 'the air map mode at that zoom (no country colour: the constant check reads here)')]
READ = """Reading each picture: the probe's colour names the texture level the engine samples there.
- atlas0.dds, its own mip levels: red 0, yellow 1, green 2, cyan 3, blue 4, magenta 5, white 6 (the shader clamps to 0..6; a blend of two neighbours is one level between them).
- atlas1.dds: orange. atlas2.dds: purple.
P1 is answered yes if the colour steps through those levels with the zoom (the engine uses the authored mips), and no if it stays one colour while the weave beside it blurs (the engine builds its own).
If the probe is orange or purple at every step, the profile is not at High texture quality: say which value of texture_quality the options screen calls High, and the run is to be made again.
The pictures also show the T0 weave at the full 512 level, which the b27 run did not: the corduroy finding of 18 November was made on atlas1.
"""
index = ['probe P1 of the Woven World (docs/plans/map_style/proposal.md 5C.5): written by commands.py; edit the script, never the files.',
         'before the boot: set the Linux profile to High texture quality (settings.txt texture_quality: the value the options screen shows as High; b27 ran at 1 = Medium) and put the old value back after the run.',
         'run: DRIVE_OVERLAY=/mnt/c/Users/klimp/OneDrive/Documents/Paradox Interactive/Hearts of Iron IV/mod/zin/tools/acceptance/work/map-style-t0 (rebuild its manifests first: python docs/plans/map_style/t0/t0_overlay.py), with a copy of these cmd files as the drive folder. No console file is needed.',
         'd00 the start: the camera as the game opens it on Parim, default map mode, paused. Assumes nothing; leaves the start camera.']
for i, (lines, picture) in enumerate(STEPS, 1):
    open(os.path.join(HERE, f'cmd-{i}.txt'), 'w', encoding='utf-8', newline='\n').write('\n'.join(lines) + '\n')
    index.append(f'{i} {picture}.')
sleeps = sum(float(l.split()[1]) for s, _ in STEPS for l in s if l.startswith('sleep'))
index.append(f'timing: {len(STEPS)} steps sleep {sleeps:.0f} s in all; with the drive\'s capture time per command (about 9 s) the run takes about {(sleeps + 9 * len(STEPS)) / 60:.0f} minutes after d00.')
open(os.path.join(HERE, 'index.txt'), 'w', encoding='utf-8', newline='\n').write('\n'.join(index) + '\n\n' + READ)
print(len(STEPS), 'steps;', f'{sleeps:.0f} s of sleeps')
