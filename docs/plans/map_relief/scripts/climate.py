"""Climate prototype: new weather for every strategic region of ZIN, from a north-to-south ramp (no equator), height, the sea
and a Zol term for Umbravel; and the permanent-snow and desert texture changes that follow from the same ramp.

python climate.py [A|B]   (default B; reads the live map read-only and SCR/heightmap_candidate_<tag>.bmp)
Writes into SCR (default C:\\zmap\\relief):
  weather/<file name of the region>.txt   the region file with only its weather block replaced (ready to compare or copy)
  climate_regions.csv                      one row per region: before and after annual mean, cold months, snow, sandstorm, texture changes
  climate_rows.json, texture_changes.json  the tables of prototype.md
and pictures 12 to 14 into docs/plans/map_relief/pictures.

Temperatures: annual mean by row (anchor table ROW_T, monotonic, hottest at the south edge), minus LAPSE per height unit above
105, minus ZOL_COLD in Umbravel (and fading over the sea round it); seasons peak in July everywhere; the seasonal half-range
shrinks to the south and on coasts, and Umbravel has almost no seasons ("no seasons to speak of", vault Dead Lands note).
Weather chances: for each month the region is matched with the base game's region-months of nearest temperature and dryness
(dryness = share of desert terrain), and the mean of the five nearest is used; sea regions are matched with base-game seas.
"""
import csv, glob, json, os, re, sys
import numpy as np
from PIL import Image
from scipy import ndimage as ndi
from common import SCR, SEA, MOD, VAN, load_zin, load_vanilla, read_bmp, edt_wrap, save_jpeg, label, font, tag_index, gblur

ROW_T = [(0, -15.0), (250, -9.0), (550, -2.0), (850, 5.0), (1100, 11.0), (1400, 16.0), (1700, 20.5), (2000, 24.5), (2300, 28.0), (2560, 31.5)]
LAPSE = 0.085          # degrees per height unit above 105 (a summit at 235 is about 11 degrees colder than the plain below)
ZOL_COLD = 7.0         # Umbravel is colder than its latitude
ZOL_SEA_REACH = 140.0  # px over which the Zol term fades on the sea round Umbravel (land outside Umbravel takes none)
TAG = sys.argv[1] if len(sys.argv) > 1 else 'B'
# Middle-row winters (the defines lane's proposal, approved by the lead on 27 November 2026: the world bible's "light frost except
# on the downs and under the Wall" for the Middle Lands). The row ramp alone makes the middle rows' winters Mediterranean (Middle
# Lands Dec to Feb +5.6 to +17.5 C on E4A), and an inland term alone could not fix it (WINTER_K 24 on distance from the sea left
# the coastal Middle Lands at +17 and the Central Mainland, all near the Great Lake or the sea, unchanged). So land in the middle
# rows gets a colder cold half of the year: extra cold = (WINTER_BASE + WINTER_INLAND * continentality) * a row weight (1 over
# WINTER_ROWS, fading to 0 over WINTER_FADE px) * max(0, cos) ** WINTER_SHAPE of the month: January all of it, December and
# February 0.92, November and March 0.66 (the approved Nov and Mar sit about 4 C above Dec to Feb), April to October nothing. CLIMATE_WINTER_K scales both (0 gives the earlier model).
# Snow: the colder months are matched with the base game as before, but the snow the term adds is held to the light-frost band
# (Dec to Feb up to 0.08 on lowland, 0.25 on upland, blizzard up to 0.02 on upland only; Nov and Mar 0.02 to 0.08), snow a region
# already had without the term is kept, and the snow taken off becomes light rain up to 0.25. Upland: the share of a region's
# land at height 115 or more, or within UNDER_WALL px of ground at 170 or more (under the Wall and other ranges), or owned by a
# realm of the downs (DOWNS: Konori and Hunhun, "the downs of Konori and Hunhun carry herds", docs/world/regions/middle_lands.md),
# counted fully upland from a share of 0.5.
# Islands and coasts stay maritime: the term applies to the four continents only (land masses of CONTINENT_PX or more; a first
# run without this gave the Pupor Isles and the Ember Lands continental winters), in full from continentality COAST_CONT inland
# and to COAST_SHARE of it on the coast.
WINTER_K = float(os.environ.get('CLIMATE_WINTER_K', '1.0'))
WINTER_BASE, WINTER_INLAND, WINTER_SHAPE = 8.0, 8.0, 0.6
CONTINENT_PX, COAST_SHARE, COAST_CONT = 400000, 0.4, 0.3
# Only the geography groups named here take the term (CLIMATE_WINTER_GROUPS, comma-separated; 'all' for every group). The canon
# frame (docs/world/FRAME.md) gives the Middle Lands "temperate" winters like German and Burgundian lands, but the East Lands a
# "mild north" (the owner's own words), the Magical Lands "temperate to warm" and the West Lands a "mild and warm south"; run on
# every group, the term cooled the inland East and Magical Lands by up to 14 C, so it is scoped to the Middle Lands until the lead
# rules on the others (27 November 2026).
WINTER_GROUPS = tuple(g for g in os.environ.get('CLIMATE_WINTER_GROUPS', 'middle_lands').split(',') if g)
UNDER_WALL, DOWNS = 40.0, ('KON', 'HNH')
WINTER_ROWS, WINTER_FADE = (900, 1800), 400
OUT = os.environ.get('CLIMATE_OUT', SCR)          # where weather/ and the tables go (default the scratch folder)
PICS = os.environ.get('CLIMATE_NO_PICS') != '1'   # pictures into docs/plans/map_relief/pictures


def rules(w, tmi, is_land):
    if tmi > 2:
        w['snow'] = min(w['snow'], 0.02 * max(0, 6 - tmi)); w['blizzard'] = 0.0
    if tmi > -2:
        w['min_snow_level'] = 0.0
    if tmi < 4:
        w['sandstorm'] = 0.0
    if is_land:
        w['arctic_water'] = 0.0
    return w


def winter_row_weight(y):
    lo, hi = WINTER_ROWS
    return float(np.clip(1 - max(lo - y, y - hi, 0) / WINTER_FADE, 0, 1))
KEYS = ['no_phenomenon', 'rain_light', 'rain_heavy', 'snow', 'blizzard', 'arctic_water', 'mud', 'sandstorm', 'min_snow_level']
MONTH_DAYS = [30, 27, 30, 29, 30, 29, 30, 30, 29, 30, 29, 30]
SUMMIT_SNOW_H = 238.0   # height above which summits carry permanent snow whatever the latitude
PERM_SNOW_T, PERM_SNOW_HIGH_T, PERM_SNOW_OFF_T = -12.0, -5.0, -3.0   # lowland ice; high ground (height 170+) snow; snow kept no warmer than this
DESERT_IDX = (3, 7, 8, 12); SNOW_IDX = (16, 19)


def row_t(y):
    ys, ts = zip(*ROW_T)
    return np.interp(y, ys, ts)


def parse_regions(folder):
    regs = {}
    for fn in glob.glob(os.path.join(folder, '*.txt')):
        s = open(fn, encoding='utf-8-sig', errors='replace').read()
        s_ = re.sub(r'#[^\n]*', '', s)                     # comments (vanilla province lists carry some)
        rid = int(re.search(r'\bid\s*=\s*(\d+)', s_).group(1))
        pr = re.search(r'provinces\s*=\s*\{([^}]*)\}', s_)
        periods = []
        for m in re.finditer(r'period\s*=\s*\{([^{}]*(?:\{[^{}]*\}[^{}]*)*)\}', s_):
            b = m.group(1); p = {}
            t = re.search(r'temperature\s*=\s*\{\s*(-?[\d.]+)\s+(-?[\d.]+)', b); p['t'] = (float(t.group(1)), float(t.group(2)))
            for k in KEYS:
                mm = re.search(k + r'\s*=\s*(-?[\d.]+)', b); p[k] = float(mm.group(1)) if mm else 0.0
            periods.append(p)
        regs[rid] = dict(file=fn, text=s, provinces=[int(x) for x in pr.group(1).split()] if pr else [], periods=periods)
    return regs


def vanilla_table():
    v, vm = load_vanilla()
    regs = parse_regions(os.path.join(VAN, 'map', 'strategicregions'))
    terr = vm['terr']; kind = {}
    for line in open(os.path.join(VAN, 'map', 'definition.csv'), encoding='utf8', errors='replace'):
        f = line.strip().split(';')
        if len(f) > 6 and f[0].isdigit():
            kind[int(f[0])] = f[4]
    rows = []
    for rid, r in regs.items():
        lp = [p for p in r['provinces'] if kind.get(p) == 'land']
        sea = len(lp) == 0
        dry = np.mean([terr[p] == 'desert' for p in lp]) if lp else 0.0
        for mi, p in enumerate(r['periods'][:12]):
            rows.append((sea, sum(p['t']) / 2, dry, [p[k] for k in KEYS], p['t'][1] - p['t'][0]))
    return rows


def analog(rows, sea, T, dry, k=5):
    cand = [r for r in rows if r[0] == sea]
    dist = np.array([((r[1] - T) / 3.0) ** 2 + ((r[2] - dry) / 0.15) ** 2 for r in cand])
    idx = np.argsort(dist)[:k]
    w = np.mean([cand[i][3] for i in idx], 0)
    return dict(zip(KEYS, w))


def weather_block(months):
    out = ['\tweather={']
    for mi, m in enumerate(months):
        out.append('\t\tperiod={')
        out.append(f'\t\t\tbetween={{ 0.{mi} {MONTH_DAYS[mi]}.{mi} }}')
        out.append(f'\t\t\ttemperature={{ {m["tmin"]:.1f} {m["tmax"]:.1f} }}')
        for k in KEYS:
            out.append(f'\t\t\t{k}={m[k]:.3f}')
        out.append('\t\t}')
    out.append('\t}')
    return '\n'.join(out)


def main():
    a, meta = load_zin()
    K = a['K']; land = K == 1; P = a['P']; T = a['T']; O = a['O']
    ny, nx = K.shape
    _, Hc = read_bmp(os.path.join(SCR, f'heightmap_candidate_{TAG}.bmp')); Hc = Hc.astype(np.float32)
    Y = np.broadcast_to(np.arange(ny)[:, None], (ny, nx)).astype(np.float32)
    Z = land & (O == tag_index(meta, 'ZOL'))
    dZ = edt_wrap(Z)
    dsea = edt_wrap(K == 2)
    cont = 1 - np.exp(-dsea / 250.0)
    zol = np.where(Z, ZOL_COLD, np.where(K == 2, ZOL_COLD * np.exp(-dZ / ZOL_SEA_REACH), 0.0))
    Hs = gblur(Hc, 2)
    Tpx = row_t(Y) - LAPSE * np.maximum(Hs - 105, 0) * land - zol
    # ---------------------------------------------------------------- regions
    regs = parse_regions(os.path.join(MOD, 'map', 'strategicregions'))
    vrows = vanilla_table()
    SR = a['SR']
    lab = SR.ravel(); n = np.bincount(lab, minlength=max(regs) + 1).astype(np.float64)
    def rmean(f, mask):
        num = np.bincount(lab, (f * mask).ravel(), minlength=len(n)); den = np.bincount(lab, mask.ravel().astype(float), minlength=len(n))
        return num / np.maximum(den, 1), den
    Tm_l, nl = rmean(Tpx, land); Tm_s, ns = rmean(Tpx, K == 2)
    H_l, _ = rmean(Hc, land); C_l, _ = rmean(cont, land)
    high = land & ((Hc >= 115) | (edt_wrap(Hc >= 170) <= UNDER_WALL) | np.isin(O, [tag_index(meta, t) for t in DOWNS]))
    U_l, _ = rmean(high.astype(np.float32), land)
    lab_, nlab_ = ndi.label(land)
    for y_ in np.nonzero(land[:, 0] & land[:, -1])[0]:                 # the map wraps: masses across the seam are one
        a_, b_ = lab_[y_, 0], lab_[y_, -1]
        if a_ != b_: lab_[lab_ == b_] = a_
    sz_ = np.bincount(lab_.ravel()); conti = land & (sz_[lab_] >= CONTINENT_PX)
    conti_l, _ = rmean(conti.astype(np.float32), land)
    inl = np.clip(cont / COAST_CONT, 0, 1); inl = inl * inl * (3 - 2 * inl)
    inl_l, _ = rmean(inl, land)
    G_ = a['G']; names_ = meta['regs']
    grp = land.copy() if 'all' in WINTER_GROUPS else land & np.isin(G_, [names_.index(g) + 1 for g in WINTER_GROUPS])
    grp_l, _ = rmean(grp.astype(np.float32), land)
    dry_l, _ = rmean(np.isin(T, DESERT_IDX).astype(np.float32), land)
    Zs, _ = rmean(Z.astype(np.float32), land | (K == 2))
    yc, _ = rmean(Y, np.ones_like(land))
    snow_now, _ = rmean(np.isin(T, SNOW_IDX).astype(np.float32), land)
    Tpx_land_snow = land & (Tpx < PERM_SNOW_T); Tpx_land_nosnow = land & (Tpx > PERM_SNOW_OFF_T)
    os.makedirs(os.path.join(OUT, 'weather'), exist_ok=True)
    table = []; reg_T = {}
    for rid, r in sorted(regs.items()):
        is_land = nl[rid] > ns[rid]
        Tmean = Tm_l[rid] if is_land else Tm_s[rid]
        dry = dry_l[rid] if is_land else 0.0
        s = float(np.clip(yc[rid] / ny, 0, 1))
        amp = (13.0 - 8.0 * s) * ((0.55 + 0.45 * C_l[rid]) if is_land else 0.5)
        amp *= (1 - 0.55 * Zs[rid])
        spread = (8.0 + 3.0 * C_l[rid] + 3.0 * dry) if is_land else 5.0
        wint = (WINTER_K * (WINTER_BASE + WINTER_INLAND * C_l[rid]) * winter_row_weight(yc[rid]) * (1 - Zs[rid])
                * conti_l[rid] * grp_l[rid] * (COAST_SHARE + (1 - COAST_SHARE) * inl_l[rid])) if is_land else 0.0
        u = min(1.0, U_l[rid] / 0.5) if is_land else 0.0
        months = []
        for mi in range(12):
            c = np.cos(2 * np.pi * mi / 12)
            tmi = Tmean - amp * c - wint * max(0.0, round(c, 9)) ** WINTER_SHAPE
            w = rules(analog(vrows, not is_land, tmi, dry), tmi, is_land)
            extra = tmi - (Tmean - amp * c)
            if extra < 0:                                   # the winter term made this month colder: its added snow stays light
                w0 = rules(analog(vrows, not is_land, tmi - extra, dry), tmi - extra, is_land)
                band = (0.08 + 0.17 * u) if c > 0.6 else (0.02 + 0.06 * u)
                snow_hi = max(w0['snow'], band); bliz_hi = max(w0['blizzard'], 0.02 * u)
                off = max(0.0, w['snow'] - snow_hi) + max(0.0, w['blizzard'] - bliz_hi)
                w['snow'] = min(w['snow'], snow_hi); w['blizzard'] = min(w['blizzard'], bliz_hi)
                to_rain = min(off, max(0.0, 0.25 - w['rain_light'])); w['rain_light'] += to_rain; w['no_phenomenon'] += off - to_rain
            months.append(dict(w, tmin=tmi - spread, tmax=tmi + spread, tmid=tmi))
        before = [sum(p['t']) / 2 for p in r['periods'][:12]]
        reg_T[rid] = (np.mean(before) if before else np.nan, Tmean)
        blk = weather_block(months)
        txt = re.sub(r'\tweather\s*=\s*\{.*?\n\t\}', lambda m_: blk, r['text'], count=1, flags=re.S)
        open(os.path.join(OUT, 'weather', os.path.basename(r['file'])), 'w', encoding='utf-8', newline='\n').write(txt)
        rp = P[SR == rid] if False else None
        table.append(dict(id=rid, file=os.path.basename(r['file']), kind='land' if is_land else 'sea', y=round(float(yc[rid])), cont=round(float(C_l[rid]), 2), upland=round(float(U_l[rid]), 2), winter_extra=round(float(wint), 1),
                          djf=round(float(np.mean([months[i]['tmid'] for i in (11, 0, 1)])), 1), novmar=round(float(np.mean([months[i]['tmid'] for i in (10, 2)])), 1), jul=round(float(months[6]['tmid']), 1), snow_djf=round(float(np.mean([months[i]['snow'] for i in (11, 0, 1)])), 3),
                          height=round(float(H_l[rid]), 1) if is_land else None, dry=round(float(dry), 2),
                          zol=round(float(Zs[rid]), 2), T_before=round(float(reg_T[rid][0]), 1), T_after=round(float(Tmean), 1),
                          cold_before=sum(t < 0 for t in before), cold_after=sum(m['tmid'] < 0 for m in months),
                          snow_before=round(float(np.mean([p['snow'] for p in r['periods'][:12]])), 3) if r['periods'] else None,
                          snow_after=round(float(np.mean([m['snow'] for m in months])), 3),
                          sand_after=round(float(np.mean([m['sandstorm'] for m in months])), 3),
                          perm_snow_now=round(float(snow_now[rid]), 3)))
    with open(os.path.join(OUT, 'climate_regions.csv'), 'w', newline='', encoding='utf-8') as f:
        w = csv.DictWriter(f, fieldnames=list(table[0])); w.writeheader(); w.writerows(table)
    # ---------------------------------------------------------------- texture changes by the same ramp
    snow_now_px = land & np.isin(T, SNOW_IDX)
    # Umbravel takes no permanent snow: its ground is ash and black frost (vault, Dead Lands); it needs the black-ash tile instead
    # snow lies on the highest summits everywhere (owner on E: hot lowlands at the Himalaya's foot, snow only on the heights)
    add_snow = land & ~Z & ((Tpx < PERM_SNOW_T) | ((Hs > 170) & (Tpx < PERM_SNOW_HIGH_T)) | (Hs > SUMMIT_SNOW_H)) & ~snow_now_px
    drop_snow = snow_now_px & (((Tpx > PERM_SNOW_OFF_T) & (Hs <= SUMMIT_SNOW_H)) | Z)
    ash = Z & ~np.isin(T, DESERT_IDX)
    desert_px = land & np.isin(T, DESERT_IDX)
    cold_desert = desert_px & (Tpx < 4)
    G = a['G']; regs_names = meta['regs']
    tex = {}
    for nm, mk in (('add_perm_snow', add_snow), ('drop_perm_snow', drop_snow), ('desert_where_cold', cold_desert), ('umbravel_black_ash', ash)):
        by_sr = np.bincount(SR[mk], minlength=len(n)); by_g = np.bincount(G[mk], minlength=len(regs_names) + 1)
        tex[nm] = dict(px=int(mk.sum()), by_region={regs_names[i - 1]: int(c) for i, c in enumerate(by_g) if i and c},
                       strategic_regions=[[int(i), os.path.basename(regs[i]['file']), int(c)] for i, c in sorted(enumerate(by_sr), key=lambda t: -t[1]) if c >= 200 and i in regs])
    json.dump(tex, open(os.path.join(OUT, 'texture_changes.json'), 'w'), indent=1)
    np.save(os.path.join(OUT, 'climate_Tpx.npy'), Tpx.astype(np.float16))
    # ---------------------------------------------------------------- latitude and region tables
    Tb = np.full(len(n), np.nan); Ta = np.full(len(n), np.nan)
    for rid, (tb, ta) in reg_T.items():
        Tb[rid] = tb; Ta[rid] = ta
    TBpx = Tb[SR]; TApx = Ta[SR]
    rows = []
    for y0 in range(0, ny, 160):
        mk = land[y0:y0 + 160]
        rows.append(dict(rows=f'{y0}-{y0 + 160}', before=round(float(np.nanmean(TBpx[y0:y0 + 160][mk])), 1),
                         after=round(float(np.nanmean(TApx[y0:y0 + 160][mk])), 1),
                         after_min=round(float(np.nanmin(np.where(mk, TApx[y0:y0 + 160], np.nan))), 1),
                         after_max=round(float(np.nanmax(np.where(mk, TApx[y0:y0 + 160], np.nan))), 1),
                         perm_snow_after=round(float((((snow_now_px & ~drop_snow) | add_snow)[y0:y0 + 160][mk]).mean() * 100), 1)))
    regrows = []
    for gi, nm in enumerate(regs_names, 1):
        mk = land & (G == gi)
        if not mk.any():
            continue
        yy = np.nonzero(mk)[0]; y1, y2 = np.percentile(yy, [33.3, 66.7])
        regrows.append(dict(region=nm, before=round(float(np.nanmean(TBpx[mk])), 1), after=round(float(np.nanmean(TApx[mk])), 1),
                            north_third=round(float(np.nanmean(TApx[mk & (Y < y1)])), 1), south_third=round(float(np.nanmean(TApx[mk & (Y > y2)])), 1),
                            coldest_region=round(float(np.nanmin(TApx[mk])), 1), warmest_region=round(float(np.nanmax(TApx[mk])), 1)))
    json.dump(dict(rows=rows, regions=regrows, anchors=ROW_T, lapse=LAPSE, zol=ZOL_COLD), open(os.path.join(OUT, 'climate_rows.json'), 'w'), indent=1)
    # ---------------------------------------------------------------- pictures
    if not PICS:
        return
    def tmap(Tr):
        t = np.clip((Tr + 20) / 52, 0, 1)
        rgb = np.stack([t, 0.35 + 0.3 * (1 - np.abs(t - 0.5) * 2), 1 - t], -1)
        rgb = np.where(land[..., None], rgb, np.array([0.82, 0.86, 0.9]))
        return rgb
    b = tmap(TBpx); af = tmap(TApx)
    sw = snow_now_px; b[sw] = (1, 1, 1)
    sa = (snow_now_px & ~drop_snow) | add_snow; af[sa] = (1, 1, 1)
    im_b = Image.fromarray((b[::2, ::2] * 255).astype(np.uint8)); im_a = Image.fromarray((af[::2, ::2] * 255).astype(np.uint8))
    im = Image.new('RGB', (im_b.width, im_b.height * 2 + 8), (30, 30, 30)); im.paste(im_b, (0, 0)); im.paste(im_a, (0, im_b.height + 8))
    label(im, [(10, 8, 'BEFORE: strategic region annual mean temperature (blue -20 C, red +32 C; white: permanent snow terrain)'),
               (10, im_b.height + 16, 'AFTER: annual mean from the ramp, height and Zol term; white: permanent snow by the same ramp')], 20)
    save_jpeg(im, f'{TAG}_14_climate_before_after.jpg', maxw=2000)
    pix = np.clip((Tpx + 25) / 57, 0, 1)
    rgb = np.stack([pix, 0.35 + 0.3 * (1 - np.abs(pix - 0.5) * 2), 1 - pix], -1)
    rgb = np.where(land[..., None], rgb, np.array([0.82, 0.86, 0.9]))
    rgb[add_snow] = (1, 1, 1); rgb[drop_snow] = (1, 0, 1); rgb[cold_desert] = (0.2, 0.2, 0.2)
    im = Image.fromarray((rgb[::2, ::2] * 255).astype(np.uint8))
    label(im, [(10, 8, 'Pixel annual mean (ramp + height + Zol). White: permanent snow to add; magenta: permanent snow to remove; dark grey: desert texture on ground under 4 C')], 18)
    save_jpeg(im, f'{TAG}_15_climate_pixels_texture_changes.jpg', maxw=2000)
    print(json.dumps(rows, indent=0)[:3000]); print(json.dumps(regrows, indent=0)); print(json.dumps({k: (v['px'], v['by_region']) for k, v in tex.items()}))


if __name__ == '__main__':
    main()
