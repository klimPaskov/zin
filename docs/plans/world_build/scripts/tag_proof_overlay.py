"""The tag-ceiling proof overlay (the lead, 27 November 2026): live ZIN plus enough test tags that the tag indices reach past roster v2's
(448 realm tags and 85 dynamic ones, 533 in all), every tag with its four ideology flags as the worst case of the flag sheets, and the
three flag-sheet defines of tools/content/data/defines.json in effect (their rows, as the content builder writes them at fromStage 1).
The three highest-index test tags hold one state each and the last one is the bookmark's default, so the top bar, the diplomacy list and
the map's flag icons show the highest indices. For the isolated Linux profile only (tools/acceptance overlay-sync.sh / drive.sh with
DRIVE_OVERLAY); nothing is written to the live mod.

    python -B tag_proof_overlay.py OUT_DIR [N_TEST_TAGS]     default 156 test tags: 312 + 156 static and 75 dynamic = 543 tag indices

The test flags are copies of live realm flags (test-only, never shipped); each test tag's source flag is listed in OUT_DIR/report.json."""
import os, sys, json, hashlib, re, shutil

ZIN = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', '..', '..'))
OUT = os.path.abspath(sys.argv[1]); N = int(sys.argv[2]) if len(sys.argv) > 2 else 156
IDEOLOGIES = ['democratic', 'fascism', 'communism', 'neutrality']
sha = lambda b: hashlib.sha256(b).hexdigest()
rd = lambda rel: open(os.path.join(ZIN, rel), 'rb').read()

world = json.load(open(os.path.join(ZIN, '.hoi4-agent-world.json'), encoding='utf-8'))
content = json.load(open(os.path.join(ZIN, '.zin-content.json'), encoding='utf-8'))
W = {f['relativePath']: f for f in world['files']}; C = {f['relativePath']: f for f in content['files']}
files = {}

def put(rel, b):
    files[rel] = b
    if rel in W: W[rel]['sha256'] = sha(b)
    elif rel in C: C[rel]['sha256'] = sha(b)
    else: C[rel] = dict(relativePath=rel, sha256=sha(b))

# the live tags, in load order
tag_re = re.compile(r'^\s*([A-Z][A-Z0-9]{2})\s*=\s*"([^"]+)"', re.M)
live_static = tag_re.findall(rd('common/country_tags/01_zin_realms.txt').decode('utf-8-sig'))
live_dynamic = tag_re.findall(rd('common/country_tags/zz_zin_dynamic_countries.txt').decode('utf-8-sig'))
taken = {t for t, _ in live_static + live_dynamic}
cands = [p + f'{i:02d}' for p in 'XW' for i in range(100)] + [p + a + b for p in 'XW' for a in 'ABCDEFGHJKLMNPRSTUVZ' for b in '0123456789']
tests = [t for t in cands if t not in taken][:N]
assert len(tests) == N

# flags: every live tag with a flag gets its four ideology flags; every test tag gets a copy of a live flag set
flagged = [t for t, _ in live_static if os.path.exists(os.path.join(ZIN, f'gfx/flags/{t}.tga'))]
src_of = {}
for i, t in enumerate(tests): src_of[t] = flagged[(i * 7) % len(flagged)]
for sub in ('gfx/flags', 'gfx/flags/medium', 'gfx/flags/small'):
    for t in flagged:
        b = rd(f'{sub}/{t}.tga')
        for ide in IDEOLOGIES:
            if not os.path.exists(os.path.join(ZIN, f'{sub}/{t}_{ide}.tga')): put(f'{sub}/{t}_{ide}.tga', b)
    for t in tests:
        b = rd(f'{sub}/{src_of[t]}.tga')
        put(f'{sub}/{t}.tga', b)
        for ide in IDEOLOGIES: put(f'{sub}/{t}_{ide}.tga', b)

# the tags, their countries files and names (loaded between the realms and the dynamic tags, so the dynamic ones move up by N)
put('common/country_tags/02_zin_tagtest.txt', ('# The tag-ceiling proof (test only, never shipped)\n' + ''.join(f'{t} = "countries/{t} - Test.txt"\n' for t in tests)).encode())
for i, t in enumerate(tests):
    r, g, b = (37 * i) % 200 + 40, (91 * i) % 200 + 40, (53 * i) % 200 + 40
    put(f'common/countries/{t} - Test.txt', f'graphical_culture = zin_men_gfx\ngraphical_culture_2d = western_european_2d\ncolor = {{ {r} {g} {b} }}\ncolor_ui = {{ {r} {g} {b} }}\n'.encode())
loc = 'l_english:\n' + ''.join(f' {t}: "Test Realm {t}"\n {t}_DEF: "the Test Realm {t}"\n {t}_ADJ: "Test {t}"\n {t}_WORLD_DESC: "A test realm of the flag-sheet proof."\n' for t in tests)
put('localisation/english/zin_tagtest_l_english.yml', b'\xef\xbb\xbf' + loc.encode('utf-8'))

# the flag-sheet defines, as the content builder writes them (modules/defines.mjs: `${table}.category.key = value -- why`)
rows = [r for r in json.load(open(os.path.join(ZIN, 'tools/content/data/defines.json'), encoding='utf-8'))['rows'] if r.get('table') == 'NDefines_Graphics' and r['key'].startswith('COUNTRY_FLAG')]
assert len(rows) == 3, rows
d = rd('common/defines/zin_defines.lua').decode('utf-8')
d = d.rstrip('\n') + '\n' + ''.join(f"{r['table']}.{r['category']}.{r['key']} = {r['value']} -- the tag-ceiling proof (fromStage 1)\n" for r in rows)
put('common/defines/zin_defines.lua', d.encode('utf-8'))

# the three highest-index test tags each take one state of Aenor's, and the last one is the bookmark's default
top = tests[-3:]
aen = []
for rel in sorted(W):
    if rel.startswith('history/states/'):
        t = rd(rel).decode('utf-8-sig', errors='replace')
        if re.search(r'^\s*owner\s*=\s*AEN\b', t, re.M) and 'impassable' not in t: aen.append((rel, t))
picked = aen[len(aen) // 2: len(aen) // 2 + 3]
given = []
for tag, (rel, t) in zip(top, picked):
    sid = int(re.search(r'^\s*id\s*=\s*(\d+)', t, re.M).group(1))
    nt = re.sub(r'(^\s*owner\s*=\s*)AEN\b', r'\g<1>' + tag, t, flags=re.M)
    nt = re.sub(r'(^\s*add_core_of\s*=\s*)AEN\b', r'\g<1>' + tag, nt, flags=re.M)
    raw = rd(rel); put(rel, (b'\xef\xbb\xbf' if raw.startswith(b'\xef\xbb\xbf') else b'') + nt.encode('utf-8'))
    put(f'history/countries/{tag} - Test.txt', (f'capital = {sid}\nset_research_slots = 3\nset_stability = 0.6\nset_war_support = 0.3\n'
        'set_politics = { ruling_party = neutrality last_election = "1746.3.1" election_frequency = 48 elections_allowed = no }\n'
        'set_popularities = { neutrality = 70 democratic = 10 fascism = 10 communism = 10 }\n').encode())
    given.append(dict(tag=tag, state=sid, file=rel))
bm = rd('common/bookmarks/world.txt').decode('utf-8')
bm = re.sub(r'default_country = "[A-Z0-9]+"', f'default_country = "{top[-1]}"', bm)
if f'"{top[-1]}" = {{' not in bm:
    assert '\n\t\t"AEN" = {' in bm
    bm = bm.replace('\n\t\t"AEN" = {', f'\n\t\t"{top[-1]}" = {{ history = "{top[-1]}_WORLD_DESC" ideology = neutrality }}\n\t\t"AEN" = {{', 1)
put('common/bookmarks/world.txt', bm.encode('utf-8'))

# the overlay folder (as overlay-build.mjs writes it): files/, world.json, content.json
shutil.rmtree(OUT, ignore_errors=True)
for rel, b in files.items():
    p = os.path.join(OUT, 'files', rel); os.makedirs(os.path.dirname(p), exist_ok=True); open(p, 'wb').write(b)
world['files'] = sorted(W.values(), key=lambda f: f['relativePath'])
content['files'] = sorted(C.values(), key=lambda f: f['relativePath'])
open(os.path.join(OUT, 'world.json'), 'w', encoding='utf-8', newline='\n').write(json.dumps(world, indent=2) + '\n')
open(os.path.join(OUT, 'content.json'), 'w', encoding='utf-8', newline='\n').write(json.dumps(content, indent=2) + '\n')
# every overlay file matches its manifest entry; a live file changed since the last apply (provenance and the like) is listed, since
# overlay-sync.sh takes it from the profile copy, which holds the applied bytes
stale_live = []
for f in world['files'] + content['files']:
    p = os.path.join(OUT, 'files', f['relativePath'])
    if os.path.exists(p): assert sha(open(p, 'rb').read()) == f['sha256'], 'hash mismatch ' + f['relativePath']
    elif f['relativePath'] in files: raise AssertionError('not written ' + f['relativePath'])
for rel in ('art/source/provenance.jsonl',):
    if rel in C and os.path.exists(os.path.join(ZIN, rel)) and sha(rd(rel)) != C[rel]['sha256']: stale_live.append(rel)
report = dict(static_live=len(live_static), test=N, dynamic=len(live_dynamic), tag_indices=len(live_static) + N + len(live_dynamic),
              highest_static=tests[-1], highest_given_states=given, default_country=top[-1], flags_per_size=len(flagged) * 5 + N * 5,
              defines=[f"{r['table']}.{r['category']}.{r['key']} = {r['value']}" for r in rows], test_flag_sources=src_of, carried=len(files), stale_live=stale_live)
open(os.path.join(OUT, 'report.json'), 'w', encoding='utf-8').write(json.dumps(report, indent=1))
print(json.dumps({k: v for k, v in report.items() if k != 'test_flag_sources'}))
