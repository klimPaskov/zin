"""T0 first tapestry grade: three look-up tables by curve, and the grade file that names them. python t0_grade.py

Each table is a colour curve applied to the game's own neutral cube (gfx/world/colorcorrection_neutral.tga, 1024 x 32,
24-bit, measured to be the identity within rounding), with that file's header and footer. No painting.
The game's day table (colorcorrection_standard.tga, also used for the mid and far heights) multiplies by about 1.25 and
clips everything above input 197 of 255 to white, with blue shadows: linen would turn white under it. The tapestry curve
keeps a smaller gain, rolls the highlights off instead of clipping, lifts the blacks a little and warms them, and lowers
the saturation slightly with height (flat light, cloth, a linen veil far away).
The overlay's gfx/posteffect_volumes.txt is the mod's own file with the table of the three day height blocks replaced
(default, mid_distance, max_distance); every region block inherits them. Night is left as it is (tranche T4).
"""
import json, os, re
import numpy as np
import t0_lib as L

GRADES = {   # starting values, tuned in captures
    'zin_weave_day': dict(gain=1.16, knee=0.70, lift=(0.030, 0.024, 0.019), white=(1.0, 0.985, 0.955), saturation=0.96, veil=0.0),
    'zin_weave_mid': dict(gain=1.16, knee=0.70, lift=(0.036, 0.029, 0.023), white=(1.0, 0.985, 0.955), saturation=0.93, veil=0.03),
    'zin_weave_far': dict(gain=1.14, knee=0.70, lift=(0.042, 0.034, 0.027), white=(1.0, 0.985, 0.955), saturation=0.90, veil=0.06),
}
BLOCKS = {'default': 'zin_weave_day', 'mid_distance': 'zin_weave_mid', 'max_distance': 'zin_weave_far'}
VEIL = np.array([0xCE, 0xBC, 0xA6]) / 255.0   # linen


def curve(rgb, gain, knee, lift, white, saturation, veil):
    """rgb in 0..1 as displayed (gamma). Gain with a soft shoulder above `knee`, a warm black lift, a warm white, less
    saturation, and a thin linen veil."""
    v = rgb * gain
    over = v > knee
    v = np.where(over, knee + (1 - knee) * (1 - np.exp(-(v - knee) / (1 - knee))), v)
    grey = (v * np.array([0.2126, 0.7152, 0.0722])).sum(-1, keepdims=True)
    v = grey + (v - grey) * saturation
    v = v * np.array(white)
    lift = np.array(lift)
    v = lift + (1 - lift) * v
    v = v * (1 - veil) + VEIL * veil
    return np.clip(v, 0, 1)


neutral, head, tail = L.tga24_read(L.GAME + r'\gfx\world\colorcorrection_neutral.tga')
h, w, _ = neutral.shape
x, s, y = np.arange(w) % 32, np.arange(w) // 32, 31 - np.arange(h)      # rows are stored bottom-up: green rises upward
ident = np.stack([np.tile((x * 255 / 31)[None, :], (h, 1)), np.tile((y * 255 / 31)[:, None], (1, w)), np.tile((s * 255 / 31)[None, :], (h, 1))], 2)
assert np.abs(neutral - ident).max() <= 2, 'the neutral table is not the identity cube'
rep = dict(neutral_max_difference_from_identity=float(np.abs(neutral - ident).max()), tables={})
os.makedirs(L.WORK, exist_ok=True)
for name, g in GRADES.items():
    out = np.rint(curve(ident / 255.0, **g) * 255).astype(np.uint8)
    data = L.tga24_write(out, head, tail)
    assert len(data) == os.path.getsize(L.GAME + r'\gfx\world\colorcorrection_neutral.tga')
    L.stage_write(f'gfx/world/{name}.tga', data)
    np.save(os.path.join(L.WORK, f'{name}.npy'), out[::-1].reshape(32, 32, 32, 3).transpose(1, 0, 2, 3))   # [b][g][r]
    look = lambda c: [int(v) for v in np.rint(curve(np.array(c) / 255.0, **g) * 255)]
    rep['tables'][name] = dict(params=g, greys={str(v): look((v, v, v)) for v in (0, 32, 64, 96, 128, 160, 192, 224, 255)}, linen=look((0xCE, 0xBC, 0xA6)), weld=look((0x5C, 0x6B, 0x3A)), woad=look((0x13, 0x28, 0x3F)), gold=look((0xFA, 0xEC, 0x98)))
# the identity curve gives the identity table back (the writer and the layout are right)
same = np.rint(curve(ident / 255.0, gain=1, knee=2, lift=(0, 0, 0), white=(1, 1, 1), saturation=1, veil=0) * 255).astype(np.uint8)
assert np.abs(same.astype(int) - np.rint(ident).astype(int)).max() == 0
text = open(os.path.join(L.ZIN, 'gfx', 'posteffect_volumes.txt'), encoding='utf-8').read()
for block, table in BLOCKS.items():
    pat = re.compile(r'(posteffect_values = \{\s*name = ' + block + r'\s[^}]*?lut = ")[^"]+(")')
    text, n = pat.subn(lambda m: m.group(1) + f'gfx/world/{table}.tga' + m.group(2), text)
    assert n == 1, (block, n)
L.stage_write('gfx/posteffect_volumes.txt', text.encode('utf-8'))
rep['blocks'] = BLOCKS
json.dump(rep, open(os.path.join(L.WORK, 'grade_report.json'), 'w'), indent=1)
print(json.dumps(rep['tables']['zin_weave_day'], indent=1)); print('grade written')
