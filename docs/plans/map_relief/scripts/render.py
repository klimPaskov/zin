"""Pictures of the relief prototype (light from the north-west, heights exaggerated three times, as the audit's).

python render.py [A|B]   (default B) -> pictures/<tag>_*.jpg, each under 600 KB.
Every crop shows today, the candidate, and a base-game crop of the same kind of ground at the same pixel scale (the base
game's window is found by search: the most mountainous, the most cliffed coast, a typical plain), so roughness can be judged
against the base game's own. A change map shows where the candidate differs from today by more than 2 height units.
"""
import os, sys
import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage as ndi
from common import SCR, SEA, load_zin, load_vanilla, read_bmp, shade_rgb, edges, save_jpeg, label, font, gblur, slope_of

TAG = sys.argv[1] if len(sys.argv) > 1 else 'B'
a, meta = load_zin(); v, _ = load_vanilla()
H0 = a['H'].astype(np.float32); K = a['K']; land = K == 1
_, Hc = read_bmp(os.path.join(SCR, f'heightmap_candidate_{TAG}.bmp')); Hc = Hc.astype(np.float32)
VH = v['H'].astype(np.float32); VL = v['K'] == 1
reg_edge = edges(a['G']) & land
# base-game search fields at a quarter of the size
q = 4
vs = slope_of(VH)[::q, ::q]; vl = VL[::q, ::q].astype(np.float32)
vsea = ~VL[::q, ::q]
vshore = VL[::q, ::q] & ndi.binary_dilation(vsea, np.ones((3, 3), bool))


def base_window(kind, w, h):
    """Top-left of a base-game window of w x h px for a kind of ground: 'mountain', 'coast', 'plain' (searched, deterministic)."""
    W, Hh = max(1, w // q), max(1, h // q)
    best, bxy = -1e9, (0, 0)
    for y0 in range(0, vs.shape[0] - Hh, max(4, Hh // 6)):
        for x0 in range(0, vs.shape[1] - W, max(4, W // 6)):
            lf = vl[y0:y0 + Hh, x0:x0 + W].mean()
            s = vs[y0:y0 + Hh, x0:x0 + W]; L = vl[y0:y0 + Hh, x0:x0 + W] > 0
            if kind == 'mountain':
                if lf < 0.85: continue
                sc = np.percentile(s[L], 75)
            elif kind == 'coast':
                if not 0.35 < lf < 0.75: continue
                sh = vshore[y0:y0 + Hh, x0:x0 + W]
                sc = s[sh].mean() if sh.any() else -1
            else:
                if lf < 0.97: continue
                sc = -abs(np.median(s[L]) - 0.32) - 0.5 * np.percentile(s[L], 95)   # typical plains slope, few hills
            if sc > best:
                best, bxy = sc, (x0 * q, y0 * q)
    return bxy


def panel(H, L, box, scale, borders=None):
    x0, x1, y0, y1 = box
    rgb = shade_rgb(H[y0:y1, x0:x1], L[y0:y1, x0:x1])
    if borders is not None:
        rgb[borders[y0:y1, x0:x1]] = (0.95, 0.85, 0.2)
    im = Image.fromarray((rgb * 255).astype(np.uint8))
    if scale != 1.0:
        im = im.resize((round(im.width * scale), round(im.height * scale)), Image.LANCZOS if scale < 1 else Image.NEAREST)
    return im


def triple(box, name, title, kind, scale=1.0, vertical=None, marks=(), vxy=None):
    x0, x1, y0, y1 = box
    bx, by = vxy if vxy else base_window(kind, x1 - x0, y1 - y0)
    vbox = (bx, bx + x1 - x0, by, by + y1 - y0)
    ims = [panel(H0, land, box, scale, reg_edge), panel(Hc, land, box, scale, reg_edge), panel(VH, VL, vbox, scale)]
    for im in ims[:2]:
        dr = ImageDraw.Draw(im)
        for mx, my, txt in marks:
            X = (mx - x0) * scale; Y = (my - y0) * scale
            dr.ellipse((X - 4, Y - 4, X + 4, Y + 4), outline=(255, 40, 40), width=2)
            dr.text((X + 6, Y - 8), txt, fill=(255, 255, 255), font=font(14))
    w, h = ims[0].size
    vertical = w > h * 1.2 if vertical is None else vertical
    gap = 8
    titles = [f'TODAY  {title}', f'CANDIDATE {TAG}', f'BASE GAME, same scale, {kind}: x {bx}-{bx + x1 - x0}, y {by}-{by + y1 - y0}']
    if vertical:
        im = Image.new('RGB', (w, 3 * h + 2 * gap), (30, 30, 30))
        for i, p in enumerate(ims):
            im.paste(p, (0, i * (h + gap)))
        label(im, [(10, i * (h + gap) + 8, t) for i, t in enumerate(titles)], 18)
    else:
        im = Image.new('RGB', (3 * w + 2 * gap, h), (30, 30, 30))
        for i, p in enumerate(ims):
            im.paste(p, (i * (w + gap), 0))
        label(im, [(i * (w + gap) + 10, 8, t) for i, t in enumerate(titles)], 16)
    return save_jpeg(im, f'{TAG}_{name}', maxw=2400)


def whole():
    s = 0.36
    pb = panel(H0, land, (0, 5120, 0, 2560), s, reg_edge); pa = panel(Hc, land, (0, 5120, 0, 2560), s, reg_edge)
    pv = panel(VH, VL, (0, VH.shape[1], 0, VH.shape[0]), s)
    W = max(pb.width, pv.width)
    im = Image.new('RGB', (W, pb.height * 2 + pv.height + 16), (30, 30, 30))
    im.paste(pb, (0, 0)); im.paste(pa, (0, pb.height + 8)); im.paste(pv, (0, 2 * pb.height + 16))
    label(im, [(10, 8, 'TODAY, whole map'), (10, pb.height + 16, f'CANDIDATE {TAG}'), (10, 2 * pb.height + 24, 'BASE GAME, whole map at the same scale')], 18)
    save_jpeg(im, f'{TAG}_01_whole_map.jpg', maxw=2000)


def change_map():
    dif = Hc - H0
    rgb = shade_rgb(H0, land) * 0.75 + 0.25
    up = land & (dif > 2); dn = land & (dif < -2)
    rgb[dn] = rgb[dn] * 0.35 + np.array([0.15, 0.35, 0.95]) * 0.65
    rgb[up] = rgb[up] * 0.35 + np.array([0.95, 0.35, 0.15]) * 0.65
    im = Image.fromarray((rgb[::2, ::2] * 255).astype(np.uint8))
    share = (up | dn).sum() / land.sum() * 100
    label(im, [(10, 8, f'Candidate {TAG} against today: blue lower, red higher by more than 2 units; plain colours unchanged ({share:.0f}% of land changed)')], 18)
    save_jpeg(im, f'{TAG}_00_change_map.jpg', maxw=2000)


def prof():
    W, Hh = 2200, 1100
    im = Image.new('RGB', (W, Hh), (250, 250, 248)); d = ImageDraw.Draw(im); f = font(16)
    cuts = [('Umbravel N-S at x 4020 (y 0-640)', 'v', 4020, 0, 640), ('Hirolon, the Wall and Kingson W-E at y 1480 (x 2780-3560)', 'h', 1480, 2780, 3560),
            ('Liotus W-E at y 2420 (x 4300-5120)', 'h', 2420, 4300, 5120), ('Cold Lands N-S at x 1350 (y 150-760)', 'v', 1350, 150, 760)]
    ph = Hh // len(cuts)
    for i, (tt, kind, c, s0, s1) in enumerate(cuts):
        top = i * ph
        b = H0[s0:s1, c] if kind == 'v' else H0[c, s0:s1]; af = Hc[s0:s1, c] if kind == 'v' else Hc[c, s0:s1]
        def pts(vv):
            return [(40 + j * (W - 80) / (len(vv) - 1), top + ph - 20 - (float(h) - 80) * (ph - 50) / 180) for j, h in enumerate(vv)]
        d.line(pts(np.full(len(b), SEA)), fill=(120, 160, 220), width=1)
        for y0 in (150, 200, 250):
            yy = top + ph - 20 - (y0 - 80) * (ph - 50) / 180; d.line([(40, yy), (W - 40, yy)], fill=(225, 225, 225)); d.text((4, yy - 8), str(y0), fill=(120, 120, 120), font=f)
        d.line(pts(b), fill=(190, 60, 60), width=2); d.line(pts(af), fill=(30, 30, 30), width=2)
        d.text((50, top + 6), tt + f'   red: today   black: candidate {TAG}   blue: sea level 95', fill=(0, 0, 0), font=f)
    save_jpeg(im, f'{TAG}_10_profiles.jpg')


def main():
    change_map(); whole()
    triple((2980, 4760, 0, 640), '02_umbravel.jpg', 'Umbravel, x 2980-4760, y 0-640', 'mountain', 0.8, True)
    triple((2700, 3560, 1000, 1900), '03_middle_lands_wall_kingson.jpg', 'Middle Lands, Hirolon, the Wall, Kingson, x 2700-3560, y 1000-1900', 'mountain', 0.9,
           False, marks=[(2877, 1517, 'Hirolon'), (3440, 1420, 'outer ring'), (3215, 1420, 'Wall today')])
    triple((2330, 2830, 980, 1360), '04_dark_lands_coasts.jpg', 'Dark Lands coasts, x 2330-2830, y 980-1360', 'coast', 1.4, False)
    triple((300, 1900, 80, 760), '05_cold_lands_ranges.jpg', 'Cold Lands ranges, x 300-1900, y 80-760', 'mountain', 0.75, True)
    triple((4280, 5120, 2120, 2560), '06_liotus_smoking_teeth.jpg', 'Liotus, x 4280-5120, y 2120-2560', 'mountain', 1.0, True,
           marks=[(4685, 2381, 'Ergo'), (4429, 2342, 'Argul'), (4721, 2519, 'Pego')])
    triple((1240, 1640, 300, 560), '07_close_zoom_cold_lands_x3.jpg', 'close zoom x3, x 1240-1640, y 300-560', 'mountain', 2.0, True)
    triple((2380, 2640, 1020, 1240), '09_close_zoom_dark_lands_coast_x3.jpg', 'close zoom x3, x 2380-2640, y 1020-1240', 'coast', 2.4, False)
    triple((900, 1500, 1050, 1450), '12_west_lands_plains_untouched.jpg', 'West Lands plains, x 900-1500, y 1050-1450', 'plain', 1.2, False)
    triple((3600, 4400, 1250, 1750), '13_east_lands_north.jpg', 'East Lands, x 3600-4400, y 1250-1750', 'plain', 1.0, False)
    # the Wall and Kingson at three zooms (picture px per map px: 0.8, 1.6, 4)
    if TAG in ('D', 'E'):
        triple((2950, 3750, 1000, 1900), '16_wall_kingson_zoom1.jpg', 'Wall and Kingson, zoom 1, x 2950-3750, y 1000-1900', 'mountain', 0.8, False,
               marks=[(3344, 1591, 'gorge'), (2877, 1517, 'Hirolon'), (3060, 1494, 'Parim')])
        triple((3200, 3520, 1360, 1800), '17_wall_kingson_zoom2.jpg', 'Wall and Kingson, zoom 2, x 3200-3520, y 1360-1800', 'mountain', 1.6, False)
        triple((3280, 3460, 1490, 1650), '18_wall_kingson_zoom4.jpg', 'Wall and Kingson, zoom 4, x 3280-3460, y 1490-1650', 'mountain', 4.0, False)
        triple((2740, 3260, 1080, 1720), '19_middle_lands_lowland.jpg', 'Middle Lands lowland (Aenor), x 2740-3260, y 1080-1720', 'plain', 1.2, False,
               marks=[(3060, 1494, 'Parim'), (2877, 1517, 'Hirolon'), (3190, 1242, 'Konori'), (3113, 1567, 'Hunhun')])
    else:
        triple((2950, 3750, 1000, 1900), '16_wall_kingson_zoom1.jpg', 'Wall and Kingson, zoom 1, x 2950-3750, y 1000-1900', 'mountain', 0.8, False,
               marks=[(3461, 1472, 'Kingson Gate'), (3357, 1562, 'gorge'), (2877, 1517, 'Hirolon')])
        triple((3220, 3540, 1250, 1720), '17_wall_kingson_zoom2.jpg', 'Wall and Kingson, zoom 2, x 3220-3540, y 1250-1720', 'mountain', 1.6, False)
        triple((3300, 3480, 1420, 1580), '18_wall_kingson_zoom4.jpg', 'Wall and Kingson, zoom 4, x 3300-3480, y 1420-1580', 'mountain', 4.0, False)
    if TAG == 'E':                                    # the wrap line at the middle of each picture (the map rolled by half)
        global H0, Hc, land, reg_edge
        keep = (H0, Hc, land, reg_edge)
        H0, Hc, land, reg_edge = (np.roll(v, 2560, axis=1) for v in keep)
        triple((2560 - 400, 2560 + 400, 0, 2560), '21_wrap_edge_far.jpg', 'the wrap line (centre), far: x 4720 to 400 across the line, all rows', 'coast', 0.3, False)
        triple((2560 - 300, 2560 + 300, 300, 800), '22_wrap_edge_mid.jpg', 'the wrap line (centre), mid: rows 300-800', 'coast', 1.2, False)
        triple((2560 - 70, 2560 + 70, 1200, 1300), '23_wrap_edge_close.jpg', 'the wrap line (centre), close x4: rows 1200-1300', 'coast', 4.0, False)
        H0, Hc, land, reg_edge = keep
    if TAG == 'E':                                    # the south-east beside the base game's Himalaya front and Tibet's edge, same scale
        triple((4280, 5120, 2060, 2560), '20_south_east_himalaya.jpg', 'South-east East Lands, x 4280-5120, y 2060-2560', 'Himalaya', 1.0, True,
               marks=[(4685, 2381, 'Ergo')], vxy=(3640, 640))
    prof()


if __name__ == '__main__':
    main()
