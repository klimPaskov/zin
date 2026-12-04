"""Middle Lands winters (the defines lane's proposal, approved by the lead on 27 November 2026): python climate_winter.py

The world bible asks for "wet westerly winters, long warm summers, light frost except on the downs and under the Wall"
(docs/world/regions/middle_lands.md); climate.py's weather (computed on relief D, C:\\zmap\\relief\\weather) gave the 23 Middle
Lands regions no frost and no snow in any month (Dec to Feb midpoints +5.6 to +17.5 C). The approved targets
(docs/plans/zin_defines/beyond_defines.md section 3): Dec to Feb about -5 to +9 C, Nov and Mar about -1 to +13 C, April to October
unchanged; lowland snow 0.05 to 0.08, regions mostly hills or mountains 0.15 to 0.25 with blizzard up to 0.02; rain_light about 0.25.

How (the region files are post-processed: relief D's heightmap was removed in the clean-up of 27 November, and every other
region's file stays byte-identical):
1. The seasonal swing is widened in the cold half only. Each region's Dec to Feb midpoints move down by the amount that maps the
   23 regions' old range onto the target range in order (the coldest, north-east, to -5; the warmest, the far south, to +9); Nov and
   Mar the same onto -1 to +13. The three winter months keep their shape; tmin and tmax keep their spread.
2. Each changed month's weather is matched again with the base game, exactly as climate.py does (the five base-game region-months
   nearest in temperature and dryness), and climate.py's rules apply: no snow or blizzard above +2 C (snow fades to 0.02 * (6 - t)),
   no min_snow_level above -2 C, no sandstorm under +4 C, no arctic water on land.
3. Upland share u: the share of a region's land at height 115 or more on the amplified relief E4A (hills and up; definition.csv's
   terrain marks almost none of the Middle Lands as hills, so it cannot find the downs and the Wall's flanks), over 0.5 counted as
   fully upland (only Southwestern Middle Lands, 0.63, reaches it). Upland regions match base-game months of mostly hilly or
   mountain regions.
4. Snow is fitted into the approved bands. The base game's months at -5 to 0 C are those of Poland and the Baltic, so the cold
   northern lowlands first took 0.2 to 0.3 snow with blizzard, far over "light frost". For each region the Dec to Feb snow may reach
   0.05 to 0.08 in the lowland and 0.15 to 0.25 fully upland (by u in between), blizzard 0.02 * u, Nov and Mar snow 0.02 to 0.08;
   more is scaled down month by month, and the snow and blizzard taken off become light rain (wet westerly winters) up to 0.25,
   the rest no weather. Less is never raised: the no-snow-above-+2 C rule still decides where snow falls at all.
The result is checked against the targets and printed; writes SCR/weather_ml/<file> (the 23 files) and SCR/weather_ml.json.
"""
import glob, json, os, re
import numpy as np
import climate as C
from common import SCR, MOD, VAN, load_zin, read_bmp

HIGH = ('hills', 'mountain')
DJF, NM = (11, 0, 1), (10, 2)
TARGET_DJF, TARGET_NM = (-5.0, 9.0), (-1.0, 13.0)


def terrain_of(root):
    t = {}
    for line in open(os.path.join(root, 'map', 'definition.csv'), encoding='utf8', errors='replace'):
        f = line.strip().split(';')
        if len(f) > 6 and f[0].isdigit() and f[4] == 'land': t[int(f[0])] = f[6]
    return t


def vanilla_rows_by_upland():
    """climate.vanilla_table's rows, each with the share of its land provinces that are hills or mountains."""
    regs = C.parse_regions(os.path.join(VAN, 'map', 'strategicregions')); tv = terrain_of(VAN); rows = []
    for r in regs.values():
        lp = [p for p in r['provinces'] if p in tv]
        if not lp: continue
        dry = np.mean([tv[p] == 'desert' for p in lp]); up = np.mean([tv[p] in HIGH for p in lp])
        for p in r['periods'][:12]:
            rows.append((False, sum(p['t']) / 2, dry, [p[k] for k in C.KEYS], p['t'][1] - p['t'][0], up))
    return rows


def fit(months, ix, snow_hi, bliz_hi):
    """Scale the months' snow down so their mean is at most snow_hi, cap blizzard at bliz_hi; what is taken off goes to light rain
    up to 0.25 and the rest to no weather (the chances of a month keep their sum)."""
    mean = np.mean([months[i]['snow'] for i in ix]); k = min(1.0, snow_hi / mean) if mean > 0 else 1.0
    for i in ix:
        m = months[i]; off = m['snow'] * (1 - k) + max(0.0, m['blizzard'] - bliz_hi)
        m['snow'] *= k; m['blizzard'] = min(m['blizzard'], bliz_hi)
        to_rain = min(off, max(0.0, 0.25 - m['rain_light'])); m['rain_light'] += to_rain; m['no_phenomenon'] += off - to_rain


def main():
    global SR, land, H4A
    a, meta = load_zin(); SR = a['SR']; land = a['K'] == 1
    H4A = read_bmp(os.path.join(SCR, 'heightmap_candidate_E4A.bmp'))[1]
    src = os.path.join(SCR, 'weather'); out = os.path.join(SCR, 'weather_ml'); os.makedirs(out, exist_ok=True)
    regs = C.parse_regions(src); tz = terrain_of(MOD)
    ml = {rid: r for rid, r in regs.items() if 'Middle Lands' in os.path.basename(r['file'])}
    assert len(ml) == 23, len(ml)
    vrows = vanilla_rows_by_upland()
    mid = lambda r: [sum(p['t']) / 2 for p in r['periods'][:12]]
    old_djf = {rid: np.mean([mid(r)[i] for i in DJF]) for rid, r in ml.items()}
    old_nm = {rid: np.mean([mid(r)[i] for i in NM]) for rid, r in ml.items()}
    remap = lambda v, lo, hi, t: t[0] + (v - lo) * (t[1] - t[0]) / (hi - lo)
    lo_d, hi_d, lo_n, hi_n = min(old_djf.values()), max(old_djf.values()), min(old_nm.values()), max(old_nm.values())
    report = []
    for rid, r in sorted(ml.items()):
        lp = [p for p in r['provinces'] if p in tz]
        dry = float(np.mean([tz[p] == 'desert' for p in lp])) if lp else 0.0
        m = (SR == rid) & land
        up = float((H4A[m] >= 115).mean()) if m.any() else 0.0
        u = min(1.0, up / 0.5); upland = u >= 1.0
        pool = [v for v in vrows if (v[5] > 0.5) == upland]
        d_djf = old_djf[rid] - remap(old_djf[rid], lo_d, hi_d, TARGET_DJF)
        d_nm = old_nm[rid] - remap(old_nm[rid], lo_n, hi_n, TARGET_NM)
        months = []
        for mi, p in enumerate(r['periods'][:12]):
            t0 = sum(p['t']) / 2; half = (p['t'][1] - p['t'][0]) / 2
            shift = d_djf if mi in DJF else d_nm if mi in NM else 0.0
            if shift == 0.0:
                months.append(dict({k: p[k] for k in C.KEYS}, tmin=p['t'][0], tmax=p['t'][1], tmid=t0)); continue
            tmi = t0 - shift
            w = C.analog(pool, False, tmi, dry)
            if tmi > 2: w['snow'] = min(w['snow'], 0.02 * max(0, 6 - tmi)); w['blizzard'] = 0.0
            if tmi > -2: w['min_snow_level'] = 0.0
            if tmi < 4: w['sandstorm'] = 0.0
            w['arctic_water'] = 0.0
            months.append(dict(w, tmin=tmi - half, tmax=tmi + half, tmid=tmi))
        lerp = lambda a, b: a + (b - a) * u
        fit(months, DJF, lerp(0.08, 0.25), 0.02 * u)
        fit(months, NM, lerp(0.02, 0.08), 0.0)
        blk = C.weather_block(months)
        txt = re.sub(r'\tweather\s*=\s*\{.*?\n\t\}', lambda m_: blk, r['text'], count=1, flags=re.S)
        open(os.path.join(out, os.path.basename(r['file'])), 'w', encoding='utf-8', newline='\n').write(txt)
        mm = lambda k, ix: round(float(np.mean([months[i][k] for i in ix])), 3)
        report.append(dict(id=rid, file=os.path.basename(r['file']), upland_share=round(up, 2), u=round(u, 2), upland=upland,
                           djf_before=round(old_djf[rid], 1), djf_after=mm('tmid', DJF), novmar_before=round(old_nm[rid], 1),
                           novmar_after=mm('tmid', NM), jul=round(months[6]['tmid'], 1), snow_djf=mm('snow', DJF),
                           blizzard_djf=mm('blizzard', DJF), snow_novmar=mm('snow', NM), rain_light_djf=mm('rain_light', DJF),
                           unchanged_apr_oct=all(months[i]['tmid'] == mid(r)[i] for i in range(3, 10))))
    json.dump(report, open(os.path.join(SCR, 'weather_ml.json'), 'w'), indent=1)
    for x in report:
        print(f"{x['id']:4d} u {x['u']:.2f} DJF {x['djf_before']:5.1f} -> {x['djf_after']:5.1f}  NM {x['novmar_before']:5.1f} -> {x['novmar_after']:5.1f}"
              f"  Jul {x['jul']:5.1f}  snow {x['snow_djf']:.3f} bliz {x['blizzard_djf']:.3f} snowNM {x['snow_novmar']:.3f} rainL {x['rain_light_djf']:.3f}")


if __name__ == '__main__':
    main()
