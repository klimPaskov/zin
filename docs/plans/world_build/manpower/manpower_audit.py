"""Every realm's recruitable manpower at the start against its starting divisions and a year of reinforcement (playtest F12)."""
import os, re, glob, json, collections
Z = r'C:\Users\klimp\OneDrive\Documents\Paradox Interactive\Hearts of Iron IV\mod\zin'
rd = lambda p: open(p, encoding='utf-8-sig', errors='replace').read()
# sub-unit manpower
sub_mp = {}
for f in glob.glob(os.path.join(Z, 'common/units/*.txt')):
    t = rd(f)
    for m in re.finditer(r'^\t([a-z0-9_]+)\s*=\s*\{(.*?)^\t\}', t, re.S | re.M):
        mm = re.search(r'\bmanpower\s*=\s*(\d+)', m.group(2))
        if mm: sub_mp[m.group(1)] = int(mm.group(1))
# law conscription
laws = {}
t = rd(os.path.join(Z, 'common/ideas/00_zin_laws.txt'))
for m in re.finditer(r'^\t\t([a-z_]+)\s*=\s*\{(.*?)^\t\t\}', t, re.S | re.M):
    mm = re.search(r'\bconscription\s*=\s*(-?[\d.]+)', m.group(2))
    if mm: laws[m.group(1)] = float(mm.group(1))
# state manpower by owner
pop = collections.Counter()
for f in glob.glob(os.path.join(Z, 'history/states/*.txt')):
    t = rd(f)
    o = re.search(r'\bowner\s*=\s*([A-Z0-9]{3})', t); mp = re.search(r'\bmanpower\s*=\s*(\d+)', t)
    if o and mp: pop[o.group(1)] += int(mp.group(1))
# country law
law_of = {}
for f in glob.glob(os.path.join(Z, 'history/countries/*.txt')):
    tag = os.path.basename(f)[:3]; t = rd(f)
    for l in laws:
        if re.search(r'\b' + l + r'\b', t): law_of[tag] = l; break
# divisions: template manpower x divisions
need = {}
for f in glob.glob(os.path.join(Z, 'history/units/*_world.txt')):
    tag = os.path.basename(f)[:3]; t = rd(f)
    tmpl = {}
    for m in re.finditer(r'division_template\s*=\s*\{\s*name\s*=\s*"([^"]+)"(.*?)\n\}', t, re.S):
        tmpl[m.group(1)] = sum(sub_mp.get(u, 0) for u in re.findall(r'\b(zin_[a-z0-9_]+)\s*=\s*\{\s*x', m.group(2)))
    total = 0
    for m in re.finditer(r'division_template\s*=\s*"([^"]+)"', t): total += tmpl.get(m.group(1), 0)
    need[tag] = total
rows = []
BASE = laws.get('volunteer_only', 0.01)
for tag, n in need.items():
    if not n: continue
    law = law_of.get(tag); c = laws.get(law, 0.025) if law else 0.025
    recruitable = pop[tag] * c
    required = n * 1.25        # the divisions plus a quarter for a year of reinforcement
    rows.append(dict(tag=tag, pop=pop[tag], law=law, share=c, recruitable=int(recruitable), divisions_manpower=n, required=int(required), ratio=round(recruitable / required, 2) if required else None))
rows.sort(key=lambda r: r['ratio'])
fails = [r for r in rows if r['ratio'] < 1]
print('realms with divisions', len(rows), 'fail', len(fails))
for r in fails[:40]: print(r)
json.dump(dict(note='Recruitable manpower at the start (state manpower x the law share) against the starting divisions plus a quarter for a year of reinforcement (playtest F12); ratio under 1 fails.', rows=rows), open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'manpower_audit.json'), 'w', encoding='utf-8', newline='\n'), indent=1)
