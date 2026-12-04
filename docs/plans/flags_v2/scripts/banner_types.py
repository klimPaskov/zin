"""Owner answer 180: each realm's banner type by culture, and where its standards may carry text.

  python docs/plans/flags_v2/scripts/banner_types.py <root> <out.md> [--write]

Reads each realm's start arms (tools/content/data/world/heraldry_v2.json), its tongue (docs/world/roster/roster_v2.json) and its people's
script (tools/content/data/world/languages.json), and proposes:
- the banner type: 1 one large sigil on a plain field (great houses, clans, warbands); 2 the sigil with one companion figure (elven
  houses, isle and sun peoples, after the emblem banners of epic fantasy film); 3 a medieval banner of arms on a field halved in two
  colours (old feudal kingdoms of men); 4 a standard in the Roman manner with a broad fringe (chartered or military orders, runic holds,
  sacred-script realms), with a short inscription only where text is allowed;
- text allowed only where a culture writes on its standards (owner: "only for like really religious countries or countries that have
  this culture, like the romans, for like abbreviations ... Sometimes like runes are fine ... some eastern flags could have that religious
  like text"): the runes of runic peoples (Coldic frost-runes, dwarven hold-runes; Gunwynic clan-ogham is notches, so thin lines, and Leren
  cut letters are not written on standards),
  sacred scripts of the east and south (Noric sand script, Galic sun-hand, Sunhot noon-script, Shemaar riddle-glyphs), the rite and cinder
  glyphs of the dark orders, and nothing else (Aenor's chartered dominions are not Roman-like: the lead, 23 November);
- the sigil and colours from the current start arms (rich colours only; answer 178).
Flags the owner accepted (Aenor's installed flag and his named approvals) are kept and only recoloured where the contrast gate fails.
With --write, each realm's banner_type and, where allowed, banner_text are written into heraldry_v2.json for the briefs and lintBannerText.
"""
import json
import os
import re
import sys

root, out = sys.argv[1:3]
HP = f'{root}/tools/content/data/world/heraldry_v2.json'
raw = open(HP, encoding='utf-8', newline='').read()
V = json.loads(raw)
R = V['realms']
roster = json.load(open(f'{root}/docs/world/roster/roster_v2.json', encoding='utf-8'))['realms']
tongue = {}
for x in roster:
    td = x.get('today')
    t = td.get('tag') if isinstance(td, dict) else None
    for tt, h in R.items():
        if (t == tt or h.get('name') == x.get('name')) and h.get('ideology'):
            tongue.setdefault(tt, (x.get('tongue') or '', x.get('languageFamily') or '', x.get('people') or '', x.get('culture') or ''))

APPROVED = {'AEN': "Aenor's installed flag (K158), kept", 'KIN': 'option B1 (answer 152), kept', 'GOL': 'answer 140 pick, kept',
            'GNW': 'answer 140 pick, kept', 'HRR': 'answer 140 pick, kept', 'SEL': 'answer 149, kept', 'IFO': 'answer 149, kept',
            'ORH': 'answer 149, kept', 'FRE': 'answer 149, kept', 'KON': 'answer 149, kept'}
# Scripts a culture writes on its standards (languages.json), matched on the roster tongue.
TEXT = [(r'\bcoldic\b', 'Coldic frost-runes'), (r'\bdwarvish\b', 'dwarven hold-runes'), (r'\bnoric\b', 'Noric sand script, written right to left'), (r'\bgalic\b', 'Galic sun-hand'),
        (r'sunfolk', 'Sunhot noon-script'), (r'tumoan|askers', 'Shemaar riddle-glyphs'), (r'rite-tongue', 'the ash script of the grave rite'),
        (r'infernal', 'Netherborn cinder glyphs')]
TEXT_191 = {'EEK': 'the Court of the weighing hook writes its judgements (answer 191; proposed initials)', 'CRG': "Corogon's consuls seal every act (answer 191; proposed words)", 'STA': 'the league of the Measure writes its creed (answer 191; proposed motto)', 'YEN': 'Sunhot noon-script: the pilgrims write the name of the watcher (answer 191)'}
DOMINION_TONGUE = r'novezan|parimic|common, plateau'
DOMINION_TYPE = {'FOT': 1, 'NOL': 1, 'SFT': 1}  # strait toll-lords, palisade towns and lake bargemen: one sigil
TYPE_BY_FAMILY = {'aenor_crowns': 3, 'west': 1, 'maelwen_isles': 2, 'dark_lands': 1, 'dwarf_holds': 4, 'elven_houses': 2,
                  'elzon_garrisons': 4, 'cold_lands': 1, 'north': 3, 'east': 1, 'south': 1, 'southern_isles': 2, 'ember_lands': 1,
                  'lands_of_the_sun': 2}
TYPE_NAME = {1: '1 sigil banner', 2: '2 sigil and companion', 3: '3 banner of arms, halved field', 4: '4 standard, Roman manner'}
FIG = re.compile(r"\b(horse|ox|bull|boar|wolf|ram|stag|hind|deer|elk|bear|lion|hound|fox|hare|otter|seal|whale|serpent|snake|dragon|wyrm|goat|ibex|bison|griffin|hand|eye|skull|crown|tower|gate|door|doorway|bridge|hall|standing stone|stone|barrow|sun|moon|star|sword|spear|spears|axe|bow|tree|oak|pine|olive|branch|leaf|sheaf|barley|thorn|flame|fire|ship|galley|boat|hull|sail|anchor|key|horn|war-horn|torc|wax seal|seal|camel|octopus|crab|lynx|beaver|badger|sheep|dolphin|lighthouse|bough|antlers?|feather|bulrushes|well-mouth|well|hut|huts|monolith|beacon-tower|water-horse|saddle|war-cap|pillars?|bulrush)\b", re.I)
RICH = re.compile(r"\b((?:deep |dark |pale |bright |royal |steppe |lake |sea |sky |night |forest |downs |blood |wood |river |strait |fire-|caravan |bronze |iron )?(?:red|crimson|scarlet|maroon|wine|blue|azure|teal|green|gold|golden|ochre|purple|violet|brown|bronze|orange|amber|silver|indigo|rust|sea-green|sky blue|lake blue))\b", re.I)


def gov_name(g):
    return {'neutrality': 'Wild', 'democratic': 'Light', 'fascism': 'Dominion', 'communism': 'Shadow'}[g]


rows = []
for t, r in sorted(R.items(), key=lambda x: (x[1].get('family', ''), x[1].get('name', ''))):
    if not r.get('ideology'):
        continue
    tg, lf, people, culture = tongue.get(t, ('', '', '', ''))
    low = tg.lower()
    text = next((name for pat, name in TEXT if re.search(pat, low)), None)
    typ = TYPE_BY_FAMILY.get(r['family'], 1)
    # The lead's ruling on the table (23 November): Aenor's chartered dominions are not Roman-like; they take Aenor's own style, the
    # halved banner of arms or the sigil banner, with no text.
    if r['family'] == 'aenor_crowns' and re.search(DOMINION_TONGUE, low):
        typ, text = DOMINION_TYPE.get(t, 3), None
    if re.search(r'konoric|orran|steppe', low):
        typ = 1
    # Owner answer 191: a few realms with a legal or civic tradition of inscriptions write on their banners too.
    text = text or TEXT_191.get(t)
    if text and typ in (1, 2, 3) and r['family'] in ('dwarf_holds', 'east', 'south', 'ember_lands'):
        typ = 4
    figs = []
    for m in FIG.finditer(r['arms']):
        w = m.group(1).lower()
        if w not in figs:
            figs.append(w)
    cols = []
    for m in RICH.finditer(r['arms']):
        w = m.group(1).lower()
        if w not in cols:
            cols.append(w)
    rows.append({'tag': t, 'name': r['name'], 'family': r['family'], 'tongue': tg or '(none in the roster)', 'start': gov_name(r['start']),
                 'type': typ, 'sigil': ', '.join(figs[:2]) or '(read the arms)', 'colours': ', '.join(cols[:3]) or "(rich colours to choose: today black, white and grey)",
                 'text': text, 'kept': APPROVED.get(t) or (('locked: ' + r['locked'][:40]) if r.get('locked') else None)})
    if '--write' in sys.argv:
        r['banner_type'] = typ
        if text:
            r['banner_text'] = text
        else:
            r.pop('banner_text', None)

fam_rule = ('Type by family, then by culture: aenor_crowns 3 (feudal kingdoms, and the chartered dominions in the style of Aenor with no text; '
            'Fotan, Noleksun and Safeton 1; steppe and Orran peoples 1); west 1; maelwen_isles 2; dark_lands 1; dwarf_holds 4 with '
            'hold-runes; elven_houses 2; elzon_garrisons 4 without letters; cold_lands 1 with frost-runes allowed; north 3; east 1 (Noris 4 with sand script); south 1 (Tumo and the Askers 4 with riddle-glyphs); southern_isles 2; '
            'ember_lands 1 (the rite and cinder realms 4); lands_of_the_sun 2 with sun-hand or noon-script allowed.')
lines = ['# Banner type by culture (owner answer 180)', '',
         "Proposal for the owner's read, generated by `scripts/banner_types.py` from heraldry_v2.json, the roster's tongues and languages.json; nothing is drawn from it before his yes.",
         'Types: 1 one large sigil on a plain field; 2 the sigil with one companion figure; 3 a medieval banner of arms on a field halved in two colours; 4 a standard in the Roman manner with a broad fringe and, only where text is allowed, a short inscription.',
         fam_rule,
         'Sigils and colours are read from the current start arms; where a realm is in black, white and grey today, its rich colours are chosen at drawing (answer 178).',
         'Kept: the flags the owner accepted stay as drawn and are only recoloured where the contrast gate fails.', '',
         '| Realm | Tag | Family | Tongue | Start | Type | Sigil | Colours | Text allowed | Kept |', '|---|---|---|---|---|---|---|---|---|---|']
for x in rows:
    lines.append(f"| {x['name']} | {x['tag']} | {x['family']} | {x['tongue'][:40]} | {x['start']} | {TYPE_NAME[x['type']]} | {x['sigil']} | {x['colours']} | {x['text'] or 'no'} | {x['kept'] or ''} |")
n = {k: sum(1 for x in rows if x['type'] == k) for k in TYPE_NAME}
lines += ['', f"Counts: {', '.join(f'{TYPE_NAME[k]}: {v}' for k, v in n.items())}; text allowed on {sum(1 for x in rows if x['text'])} realms of {len(rows)}."]
open(out, 'w', encoding='utf-8', newline='\n').write('\n'.join(lines) + '\n')
if '--write' in sys.argv:
    tmp = HP + '.tmp'
    open(tmp, 'w', encoding='utf-8', newline='').write(json.dumps(V, indent=2 if raw.startswith('{\n  ') else 1, ensure_ascii=False) + '\n')
    os.replace(tmp, HP)
print(len(rows), n)
