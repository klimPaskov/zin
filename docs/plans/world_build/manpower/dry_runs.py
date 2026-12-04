"""Four ways to make the starting armies fit the recruitable people (playtest F12), as dry runs on the applied build: nothing in forces,
laws or populations changes (the lead, 28 November 2026: the owner chooses in the morning). Measure: manpower_audit.py's (the recruitable
people at the start, state manpower times the law share, against the starting divisions plus a quarter for a year of reinforcement).

    python -B dry_runs.py      writes dry_runs.json and dry_runs.png beside it

  1. armies scaled to the recruitable people: each realm fields at most what it can keep up for a year (ratio 1), in whole divisions,
     at least one; the four opening wars' sides before and after;
  2. a higher conscription share: the share the median realm needs to reach 1, and what that share gives the great eastern realms;
  3. the story's powerful realms given more people: the tier-a realms that fail, and the population each needs;
  4. a smaller battalion (the sub-units' manpower scaled down, division counts and populations kept): the size the median realm needs,
     and what still fails, alone and with way 1 for the rest."""
import os, re, glob, json, statistics
HERE = os.path.dirname(os.path.abspath(__file__))
Z = os.path.abspath(os.path.join(HERE, '..', '..', '..', '..'))
rows = {r['tag']: r for r in json.load(open(os.path.join(HERE, 'manpower_audit.json'), encoding='utf-8'))['rows']}
rd = lambda p: open(p, encoding='utf-8-sig', errors='replace').read()
roster = json.load(open(os.path.join(Z, 'tools/content/data/world/roster.json'), encoding='utf-8'))['realms']
name_of = {r['tag']: r['name'] for r in roster}; tag_of = {r['name']: r['tag'] for r in roster}
# division counts and tiers from the forces builder's unit files
for f in glob.glob(os.path.join(Z, 'history/units/*_world.txt')):
    tag = os.path.basename(f)[:3]
    if tag not in rows: continue
    t = rd(f)
    rows[tag]['divisions'] = len(re.findall(r'division_template\s*=\s*"', t))
    m = re.search(r'tier ([a-z])', t[:400]); rows[tag]['tier'] = m.group(1) if m else None
R = list(rows.values())
for r in R:
    r['per_div'] = r['divisions_manpower'] / max(1, r['divisions'])
med_ratio = statistics.median(r['ratio'] for r in R)

# 1. armies scaled
for r in R:
    keep = r['recruitable'] / 1.25                       # the men it can field and keep up for a year
    d = max(1, min(r['divisions'], int(keep // r['per_div']))) if r['per_div'] else r['divisions']
    r['w1_divisions'] = d; r['w1_men'] = int(d * r['per_div']); r['w1_ratio'] = round(r['recruitable'] / (1.25 * r['w1_men']), 2)
wars = json.load(open(os.path.join(Z, 'tools/content/data/first_wars.json'), encoding='utf-8'))['wars']
war_rows = []
for w in wars:
    side = lambda names, key: sum(rows.get(tag_of.get(n), {}).get(key, 0) for n in names)
    war_rows.append(dict(war=w['name'], sideA=w['sideA'], sideB=w['sideB'],
                         before=[side(w['sideA'], 'divisions_manpower'), side(w['sideB'], 'divisions_manpower')],
                         after=[side(w['sideA'], 'w1_men'), side(w['sideB'], 'w1_men')],
                         divisions_before=[side(w['sideA'], 'divisions'), side(w['sideB'], 'divisions')],
                         divisions_after=[side(w['sideA'], 'w1_divisions'), side(w['sideB'], 'w1_divisions')]))
# 2. a higher share
need_share = sorted(r['share'] / r['ratio'] for r in R if r['ratio'] > 0)
share_median = statistics.median(need_share)
w2 = dict(share_for_median=round(share_median, 3), today_limited=0.025, fails_at_that_share=sum(1 for r in R if r['ratio'] * share_median / r['share'] < 1),
          eastern=[dict(realm=name_of.get(t), recruitable_today=rows[t]['recruitable'], at_share=int(rows[t]['pop'] * share_median), men_in_field=rows[t]['divisions_manpower']) for t in ('OST', 'STA', 'DLB', 'NRS') if t in rows])
# 3. more people for the story's powerful realms (tier a) that fail
w3 = [dict(realm=name_of.get(r['tag']), tier=r.get('tier'), people_today=r['pop'], people_needed=int(r['required'] / r['share']), times=round(r['required'] / r['share'] / max(1, r['pop']), 1))
      for r in sorted(R, key=lambda r: r['ratio']) if r.get('tier') == 'a' and r['ratio'] < 1]
# 4. a smaller battalion
k_median = med_ratio                                    # men per division times k brings the median realm to 1
w4_left = [r for r in R if r['ratio'] / k_median < 1]
w4 = dict(scale=round(k_median, 2), infantry_battalion_men=int(1000 * k_median), fails_left=len(w4_left),
          with_way1_for_the_rest=dict(realms_scaled=len(w4_left), divisions_cut=sum(r['divisions'] - max(1, min(r['divisions'], int((r['recruitable'] / 1.25) // (r['per_div'] * k_median)))) for r in w4_left)))
# 5. combined (the lead, 28 November 2026): the battalion at a world scale K5, the base levy share raised to S5, no standing division
#    below a population floor (they fight with levies, a later design), and way 1's trim only for what still fails
K5, S5 = 0.2, 0.05
# the floor: the people that can keep up one division of the median size a year at S5 with K5 battalions
med_div = statistics.median(r['per_div'] for r in R if r['per_div'] > 0)
FLOOR = int(round(1.25 * med_div * K5 / S5, -3))
for r in R:
    share5 = max(r['share'], S5) if r['share'] > 0 else S5
    rec5 = r['pop'] * share5
    if r['pop'] < FLOOR:
        r['w5_divisions'] = 0; r['w5_men'] = 0; r['w5_ratio'] = None; r['w5_levy_only'] = True; continue
    per5 = r['per_div'] * K5
    d = r['divisions']
    if rec5 < 1.25 * d * per5:
        d = max(1, min(d, int((rec5 / 1.25) // per5)))
    r['w5_divisions'] = d; r['w5_men'] = int(d * per5); r['w5_ratio'] = round(rec5 / (1.25 * r['w5_men']), 2) if r['w5_men'] else None
    r['w5_trimmed'] = d < r['divisions']
w5_fail = [r for r in R if r.get('w5_ratio') is not None and r['w5_ratio'] < 1]
w5_median = statistics.median(min(50.0, max(r['pop'] * max(r['share'], S5) / (1.25 * r['divisions_manpower'] * K5), 0)) for r in R)
w5_wars = []
for w in wars:
    side = lambda names, key: sum(rows.get(tag_of.get(n), {}).get(key, 0) for n in names)
    w5_wars.append(dict(war=w['name'], men_before=[side(w['sideA'], 'divisions_manpower'), side(w['sideB'], 'divisions_manpower')],
                        men_after=[side(w['sideA'], 'w5_men'), side(w['sideB'], 'w5_men')],
                        divisions_before=[side(w['sideA'], 'divisions'), side(w['sideB'], 'divisions')],
                        divisions_after=[side(w['sideA'], 'w5_divisions'), side(w['sideB'], 'w5_divisions')]))
w5 = dict(battalion_scale=K5, infantry_battalion_men=int(1000 * K5), base_share=S5, floor_people=FLOOR,
          median_ratio_before_trim=round(w5_median, 2), levy_only_realms=sum(1 for r in R if r.get('w5_levy_only')),
          trimmed_realms=sum(1 for r in R if r.get('w5_trimmed')), divisions_trimmed=sum(r['divisions'] - r['w5_divisions'] for r in R if r.get('w5_trimmed')),
          still_failing=len(w5_fail), wars=w5_wars)
# the ten named realms
NAMED = ['AEN', 'LER', 'EEK', 'CLD', 'NRS', 'GNW', 'OST'] + [r['tag'] for r in sorted(R, key=lambda r: r['ratio']) if r['tag'] not in ('AEN',)][:3]
named = []
for t in NAMED:
    if t not in rows: continue
    r = rows[t]
    named.append(dict(realm=name_of.get(t, t), tag=t, people=r['pop'], divisions=r['divisions'], men=r['divisions_manpower'], ratio=r['ratio'],
                      w1=dict(divisions=r['w1_divisions'], men=r['w1_men'], ratio=r['w1_ratio']),
                      w2_ratio=round(r['ratio'] * share_median / r['share'], 2), w4_ratio=round(r['ratio'] / k_median, 2),
                      w5=dict(divisions=r['w5_divisions'], men=r['w5_men'], ratio=r['w5_ratio'], levy_only=bool(r.get('w5_levy_only')))))
out = dict(median_ratio=med_ratio, realms=len(R), failing=sum(1 for r in R if r['ratio'] < 1), way1_wars=war_rows, way2=w2, way3_tier_a=w3, way4=w4, way5=w5, named=named)
json.dump(out, open(os.path.join(HERE, 'dry_runs.json'), 'w', encoding='utf-8', newline='\n'), ensure_ascii=False, indent=1)

# the picture: the ten realms' ratio today and under each way (log scale, 1 is the line)
from PIL import Image, ImageDraw, ImageFont
import math
W, H = 1180, 80 + 56 * len(named)
im = Image.new('RGB', (W, H), (250, 248, 242)); d = ImageDraw.Draw(im)
try: f = ImageFont.truetype('arial.ttf', 15); fs = ImageFont.truetype('arial.ttf', 12)
except OSError: f = fs = ImageFont.load_default()
x0, x1 = 200, 1120; lo, hi = math.log10(0.005), math.log10(30)
X = lambda v: x0 + (math.log10(max(v, 0.005)) - lo) / (hi - lo) * (x1 - x0)
d.text((12, 10), 'Recruitable people against the starting army plus a year of reinforcement (1 = enough), log scale', fill=(30, 30, 30), font=f)
cols = [('today', (90, 90, 90)), ('1 armies scaled', (40, 110, 200)), (f'2 share {share_median:.1%}', (220, 130, 30)), (f'4 battalion x{k_median:.2f}', (60, 160, 80)), (f'5 combined', (150, 60, 160))]
for i, (lab, c) in enumerate(cols): d.rectangle((x0 + i * 180, 36, x0 + i * 180 + 14, 50), fill=c); d.text((x0 + i * 180 + 20, 35), lab, fill=(30, 30, 30), font=fs)
for v in (0.01, 0.1, 1, 10):
    d.line((X(v), 60, X(v), H - 10), fill=(200, 200, 200) if v != 1 else (180, 40, 40), width=1 if v != 1 else 2); d.text((X(v) + 2, H - 24), str(v), fill=(90, 90, 90), font=fs)
for j, n in enumerate(named):
    y = 70 + j * 56
    d.text((12, y + 8), f"{n['realm']} ({n['people']:,})", fill=(30, 30, 30), font=fs)
    for i, v in enumerate([n['ratio'], n['w1']['ratio'], n['w2_ratio'], n['w4_ratio'], n['w5']['ratio']]):
        if v is None: d.text((x0 + 4, y + i * 9 - 3), 'no standing division: levies only', fill=cols[i][1], font=fs); continue
        d.rectangle((x0, y + i * 9, X(v), y + i * 9 + 7), fill=cols[i][1])
im.save(os.path.join(HERE, 'dry_runs.png'))
print(json.dumps(dict(median=med_ratio, w2=w2['share_for_median'], w2_fails=w2['fails_at_that_share'], w4=w4, tier_a=len(w3), w5={k: v for k, v in w5.items() if k != 'wars'}), indent=0))
