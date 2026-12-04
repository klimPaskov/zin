"""The red border of a demilitarised state and of 'no access' (owner's brief of 21 November 2026, section 11), composited offline.

It models gfx/FX/border.shader of the installed game (pixel shader, lines 125 to 150) on the border strips the game draws with:
    pulse  = saturate(smoothstep(0, 1, (0.8 - |u - 0.5|) + sin(t * 2.5) * 0.15)) * sel.a
    rgb    = saturate(tex.rgb + sel.rgb * saturate(pulse - tex.a * 0.35)) * max(1, pulse)
    alpha  = max(tex.a, pulse - 0.2)
u runs across the border mesh (the strip's rows), sel is BORDER_COLOR_DEMILITARIZED or an entry of BORDER_COLOR_CUSTOM_HIGHLIGHTS.
The game's distance fog, day and night, the fog of war and the colour grade are not modelled; a lift fitted on run 17fc500b3 (the base
game's red, before ZIN set its own) stands in for them, and the model's prediction of run 8781ec09c (ZIN's own dull red) is printed as
its check.

Usage: python docs/plans/ui_fixes/scripts/red_border.py   (writes docs/plans/ui_fixes/red_border.jpg and prints the measurements)
"""
import json, math, sys
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw, ImageFont
from scipy.ndimage import distance_transform_edt
from skimage.morphology import skeletonize

ROOT = Path(__file__).resolve().parents[4]
GAME = Path('C:/Program Files (x86)/Steam/steamapps/common/Hearts of Iron IV')
CAP = ROOT / 'docs/plans/zin-lead/captures'
OUT = ROOT / 'docs/plans/ui_fixes/red_border.jpg'

# the candidates: (label, (r, g, b, a))
CANDIDATES = {
    'base game': (1.0, 0.06, 0.0, 0.9),
    'ZIN now (c3)': (0.55, 0.16, 0.09, 0.45),
    'proposed': None,   # filled from tools/content/data/map_look.json (c3 graphicsDefines) when it carries the proposal
}
PROPOSAL = (0.75, -1.0, -1.0, 1.4)
NO_ACCESS_BASE = (1.0, 0.06, 0.0, 1.0)        # BORDER_COLOR_CUSTOM_HIGHLIGHTS 1: bad, while active (base game, ZIN does not set it now)
NO_ACCESS_PROPOSAL = (0.85, -1.0, -1.0, 1.0)


def strip_profile(path):
    """Mean RGBA (0..1) of each row of the strip: the profile across the border."""
    a = np.asarray(Image.open(path).convert('RGBA')).astype(float) / 255
    return a.mean(axis=1)


def smoothstep(x):
    x = np.clip(x, 0, 1)
    return x * x * (3 - 2 * x)


def shade(profile, sel, u, phase=0.0):
    """Colour and alpha of the border at the across-coordinates u (0..1), at sine phase in [-1, 1] (-1: the dimmest moment)."""
    rows = profile.shape[0]
    tex = profile[np.clip((u * rows).astype(int), 0, rows - 1)]
    r, g, b, a = sel
    pulse = np.clip(smoothstep((0.8 - np.abs(u - 0.5)) + phase * 0.15), 0, 1) * a
    add = np.clip(pulse - tex[..., 3] * 0.35, 0, 1)[..., None] * np.array([r, g, b])
    rgb = np.clip(tex[..., :3] + add, 0, 1) * np.maximum(1, pulse)[..., None]
    alpha = np.clip(np.maximum(tex[..., 3], pulse - 0.2), 0, 1)
    return np.clip(rgb, 0, 1), alpha


def srgb_lin(c):
    c = np.asarray(c, float) / 255
    return np.where(c <= 0.04045, c / 12.92, ((c + 0.055) / 1.055) ** 2.4)


def lum(c):
    return srgb_lin(c) @ np.array([0.2126, 0.7152, 0.0722])


def ratio(c1, c2):
    l1, l2 = lum(c1), lum(c2)
    return (max(l1, l2) + 0.05) / (min(l1, l2) + 0.05)


# Machado, Oliveira and Fernandes (2009), severity 1.0, on linear RGB
DEUTAN = np.array([[0.367322, 0.860646, -0.227968], [0.280085, 0.672501, 0.047413], [-0.011820, 0.042940, 0.968881]])
PROTAN = np.array([[0.152286, 1.052583, -0.204868], [0.114503, 0.786281, 0.099216], [-0.003882, -0.048116, 1.051998]])


def cvd(c, m):
    lin = np.clip(srgb_lin(c) @ m.T, 0, 1)
    s = np.where(lin <= 0.0031308, lin * 12.92, 1.055 * lin ** (1 / 2.4) - 0.055)
    return s * 255


def lab(c):
    lin = srgb_lin(c)
    m = np.array([[0.4124, 0.3576, 0.1805], [0.2126, 0.7152, 0.0722], [0.0193, 0.1192, 0.9505]])
    xyz = lin @ m.T / np.array([0.95047, 1.0, 1.08883])
    f = np.where(xyz > 0.008856, np.cbrt(xyz), 7.787 * xyz + 16 / 116)
    return np.array([116 * f[1] - 16, 500 * (f[0] - f[1]), 200 * (f[1] - f[2])])


def de2000(c1, c2):
    L1, a1, b1 = lab(c1); L2, a2, b2 = lab(c2)
    C1, C2 = math.hypot(a1, b1), math.hypot(a2, b2); Cb = (C1 + C2) / 2
    G = 0.5 * (1 - math.sqrt(Cb ** 7 / (Cb ** 7 + 25 ** 7)))
    a1p, a2p = (1 + G) * a1, (1 + G) * a2
    C1p, C2p = math.hypot(a1p, b1), math.hypot(a2p, b2)
    h1p, h2p = math.degrees(math.atan2(b1, a1p)) % 360, math.degrees(math.atan2(b2, a2p)) % 360
    dL, dC = L2 - L1, C2p - C1p
    dh = h2p - h1p
    if C1p * C2p == 0: dh = 0
    elif dh > 180: dh -= 360
    elif dh < -180: dh += 360
    dH = 2 * math.sqrt(C1p * C2p) * math.sin(math.radians(dh / 2))
    Lp, Cp = (L1 + L2) / 2, (C1p + C2p) / 2
    hp = (h1p + h2p) / 2 if abs(h1p - h2p) <= 180 else (h1p + h2p + 360) / 2
    if C1p * C2p == 0: hp = h1p + h2p
    T = 1 - 0.17 * math.cos(math.radians(hp - 30)) + 0.24 * math.cos(math.radians(2 * hp)) + 0.32 * math.cos(math.radians(3 * hp + 6)) - 0.20 * math.cos(math.radians(4 * hp - 63))
    SL = 1 + 0.015 * (Lp - 50) ** 2 / math.sqrt(20 + (Lp - 50) ** 2); SC = 1 + 0.045 * Cp; SH = 1 + 0.015 * Cp * T
    RT = -2 * math.sqrt(Cp ** 7 / (Cp ** 7 + 25 ** 7)) * math.sin(math.radians(60 * math.exp(-((hp - 275) / 25) ** 2)))
    return math.sqrt((dL / SL) ** 2 + (dC / SC) ** 2 + (dH / SH) ** 2 + RT * (dC / SC) * (dH / SH))


def load(rel):
    return np.asarray(Image.open(CAP / rel).convert('RGB')).astype(float)


def main():
    data = json.loads((ROOT / 'tools/content/data/map_look.json').read_text(encoding='utf-8'))
    gd = data['looks'][data['active']]['graphicsDefines']
    now = tuple(gd[f'BORDER_COLOR_DEMILITARIZED_{k}'] for k in 'RGBA')
    if now != CANDIDATES['ZIN now (c3)']:
        CANDIDATES['proposed'] = now
        CANDIDATES['ZIN now (c3)'] = (0.55, 0.16, 0.09, 0.45)
    else:
        CANDIDATES['proposed'] = PROPOSAL
    hl = gd.get('BORDER_COLOR_CUSTOM_HIGHLIGHTS')
    no_access_prop = tuple(hl[4:8]) if hl else NO_ACCESS_PROPOSAL
    state = strip_profile(GAME / 'map/terrain/border_state_0.dds')
    country = strip_profile(ROOT / 'map/terrain/border_country_0.dds')

    # the path: the base game's red line of run 17fc500b3 d15 (same camera as 8781ec09c d00: river offset 0, 0)
    A, B = load('17fc500b3/d15.png'), load('8781ec09c/d00.png')
    box = (slice(330, 610), slice(640, 960))
    red = (A[..., 0] - A[..., 1] > 60) & (A[..., 0] > 150)
    keep = np.zeros_like(red); keep[box] = True
    red &= keep
    red[410:490, 765:840] = False                      # the unit counters
    skel = skeletonize(red)
    dist = distance_transform_edt(~skel)
    seen_w = 2 * dist[red].mean() + 1                  # the visible width of the base game's line

    # the mesh width: the width at which the base game's line, modelled, shows as wide as it is seen (alpha above 0.25)
    u = np.linspace(0, 1, 401)
    def visible(sel, prof):
        _, al = shade(prof, sel, u)
        return (al > 0.25).mean()
    mesh_w = seen_w / visible(CANDIDATES['base game'], state)

    # the lift: final = (1 - alpha) * land + alpha * (L0 + gain * rgb), fitted per channel on run 17fc500b3's base-game line
    land_a = np.median(A[box][~red[box]], axis=0)
    core_a = A[red & (dist < 0.6)]
    obs = np.percentile(core_a, 50, axis=0)
    rgb_c, al_c = shade(state, CANDIDATES['base game'], np.array([0.5]))
    emitted = (obs - (1 - al_c[0]) * land_a) / al_c[0]
    gain = 1.0
    L0 = np.clip(emitted - gain * rgb_c[0] * 255, 0, 255)

    def composite(land, sel, prof, d, phase=0.0):
        """land: H x W x 3, d: distance in px from the line's centre (inf off the line)."""
        uu = np.clip(0.5 + d / mesh_w, 0, 1)
        rgb, al = shade(prof, sel, uu, phase)
        al = np.where(d <= mesh_w / 2, al, 0)[..., None]
        em = np.clip(L0 + gain * rgb * 255, 0, 255)
        return land * (1 - al) + em * al

    def core(land, sel, prof, phase=0.0):
        return composite(np.array([[land]], float), sel, prof, np.array([[0.0]]), phase)[0, 0]

    # check: the model's ZIN-now line on 8781's land against the line the game drew there (thin: the strip's black band only)
    land_b = np.median(B[box].reshape(-1, 3), axis=0)
    pred_now = core(land_b, CANDIDATES['ZIN now (c3)'], state)
    seen_now = np.median(B[(dist < 0.6) & keep], axis=0)
    print(f'mesh width {mesh_w:.1f} px (seen base-game line {seen_w:.1f} px); lift L0 {L0.round()}')
    print(f'check 17fc500b3 base-game line: seen {obs.round()} on {land_a.round()}, model {core(land_a, CANDIDATES["base game"], state).round()}')
    print(f'check 8781ec09c ZIN-now line: seen {seen_now.round()} on {land_b.round()}, model {pred_now.round()}')

    # the grounds: the land colours of the newest map pictures (8781ec09c, 8781ec09c_wa2), clustered, plus the tan of 17fc500b3
    pix = []
    for f in sorted((CAP / '8781ec09c').glob('d*.png')) + sorted((CAP / '8781ec09c_wa2').glob('d*.png')):
        a = load(f.relative_to(CAP))[100:880:6, 0:1500:6].reshape(-1, 3)
        water = (a[:, 2] > a[:, 0] + 12) & (a[:, 2] > a[:, 1] - 4)
        pix.append(a[~water])
    pix = np.concatenate(pix)
    rng = np.random.default_rng(7); pix = pix[rng.choice(len(pix), 40000, replace=False)]
    k = 12; cent = pix[rng.choice(len(pix), k, replace=False)]
    for _ in range(30):
        lab_ = np.argmin(((pix[:, None] - cent[None]) ** 2).sum(-1), axis=1)
        cent = np.array([pix[lab_ == i].mean(0) if (lab_ == i).any() else cent[i] for i in range(k)])
    share = np.bincount(lab_, minlength=k) / len(lab_)
    grounds = [c for c, s in sorted(zip(cent, share), key=lambda t: lum(t[0])) if s > 0.01] + [land_a]

    rows = []
    for name, sel in CANDIDATES.items():
        for phase in (-1.0, 0.0):
            stats = []
            for g in grounds:
                c = core(g, sel, state, phase)
                stats.append((ratio(c, g), de2000(c, g), ratio(cvd(c, DEUTAN), cvd(g, DEUTAN)), de2000(cvd(c, DEUTAN), cvd(g, DEUTAN))))
            s = np.array(stats)
            rows.append((name, phase, s[:, 0].min(), np.median(s[:, 0]), s[:, 1].min(), s[:, 3].min()))
    print('\ndemilitarised (state strip), core of the line, over', len(grounds), 'grounds:')
    print(f'{"candidate":16} {"phase":>6} {"min ratio":>9} {"med ratio":>9} {"min dE":>7} {"min dE deutan":>13}')
    for r in rows: print(f'{r[0]:16} {r[1]:6.1f} {r[2]:9.2f} {r[3]:9.2f} {r[4]:7.1f} {r[5]:13.1f}')
    na = []
    for name, sel in (('no access, base', NO_ACCESS_BASE), ('no access, proposed', no_access_prop)):
        uu = np.linspace(0.3, 0.7, 41)
        s = []
        for g in grounds:
            line = composite(np.tile(g, (1, len(uu), 1)).astype(float), sel, country, (uu - 0.5)[None] * mesh_w)[0]
            # the halo's colour is what a reader sees as the line's colour; the core is the ink stroke under it
            halo = line[(np.abs(uu - 0.5) > 0.08)].mean(0)
            s.append((ratio(halo, g), de2000(halo, g), de2000(cvd(halo, DEUTAN), cvd(g, DEUTAN)), halo))
        na.append((name, min(x[0] for x in s), min(x[1] for x in s), min(x[2] for x in s), s[len(s) // 2][3]))
    print('\nno access (ZIN country strip), halo of the line:')
    for r in na: print(f'{r[0]:22} min ratio {r[1]:.2f}  min dE {r[2]:.1f}  min dE deutan {r[3]:.1f}  colour on a mid ground {r[4].round()}')

    # the sheet
    crop = (640, 340, 960, 600)
    d = dist.copy(); d[dist > mesh_w] = np.inf
    panels = [('game, run 8781ec09c (ZIN now): unchanged picture', B)]
    for name in ('base game', 'proposed'):
        panels.append((f'model: {name} {tuple(round(v, 2) for v in CANDIDATES[name])}', composite(B, CANDIDATES[name], state, d, -1.0)))
    sc = 2
    W, H = (crop[2] - crop[0]) * sc, (crop[3] - crop[1]) * sc
    font = ImageFont.load_default()
    try: font = ImageFont.truetype('C:/Windows/Fonts/segoeui.ttf', 22); small = ImageFont.truetype('C:/Windows/Fonts/segoeui.ttf', 17)
    except OSError: small = font
    sheet = Image.new('RGB', (W * 3 + 40, H + 790), (24, 24, 28))
    dr = ImageDraw.Draw(sheet)
    dr.text((10, 8), 'The red border of a demilitarised state, at the pulse\'s dimmest moment, on run 8781ec09c d00 (1600 x 900)', fill=(240, 240, 240), font=font)
    for i, (t, img) in enumerate(panels):
        im = Image.fromarray(np.clip(img, 0, 255).astype(np.uint8)).crop(crop).resize((W, H), Image.LANCZOS)
        sheet.paste(im, (10 + i * (W + 10), 44))
        dr.text((10 + i * (W + 10), 48 + H), t, fill=(230, 230, 230), font=small)
    # swatches: the line's core over every ground, now and proposed, and the no-access line on the ZIN strip
    y0 = H + 90
    dr.text((10, y0), 'The line over each ground of the newest map pictures (12 clusters of 8781ec09c and _wa2, plus 17fc500b3 tan), dimmest moment; figures: luminance ratio and colour difference (CIEDE2000) of the line centre against the ground, drawn at twice the game size', fill=(240, 240, 240), font=small)
    sw = 74
    names = [('ZIN now', CANDIDATES['ZIN now (c3)'], state), ('base game', CANDIDATES['base game'], state), ('proposed', CANDIDATES['proposed'], state),
             ('no access, base', NO_ACCESS_BASE, country), ('no access, proposed', no_access_prop, country)]
    for j, (lbl, sel, prof) in enumerate(names):
        y = y0 + 30 + j * 128
        dr.text((10, y + 30), lbl, fill=(230, 230, 230), font=small)
        for i, g in enumerate(grounds):
            tile = np.tile(g, (80, sw, 1)).astype(float)
            yy = np.abs(np.arange(80) - 40)[:, None] * np.ones((1, sw)) / 2
            tile = composite(tile, sel, prof, yy, -1.0)
            c = tile[40, sw // 2]
            sheet.paste(Image.fromarray(np.clip(tile, 0, 255).astype(np.uint8)), (190 + i * (sw + 6), y))
            dr.text((192 + i * (sw + 6), y + 82), f'{ratio(c, g):.2f}  {de2000(c, g):.0f}', fill=(200, 200, 200), font=small)
    sheet.save(OUT, quality=90)
    print('\nwrote', OUT.relative_to(ROOT))


if __name__ == '__main__':
    main()
