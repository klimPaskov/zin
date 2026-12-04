"""Roster v2, tranche T1b: the overlay of the new realms (docs/plans/roster_v2_build/plan.md, section 4 step 1).

roster_v2.json says what each new realm is in the chapters' prose (people, culture, tongue, seat, ruler, standing, flag); the game needs ids.
This script turns each of the 119 new realms on the map into a row in the shape of roster.json's realms (the shape of the K128 rows), with
the basis of every field, and writes tools/content/data/world/roster_v2_overlay.json. It also lists the renames of the continued realms.
The migration (tools/migrations/roster_v2.mjs) reads the overlay; nothing in the game reads it directly.

Where a field comes from:
  people     the chapter's people, by the PEOPLE table below (a strange realm by its own line)
  culture    the culture the continued realms of the same land and people use; else the culture of the realms that hold its states today
  language   the game language the continued realms with the same chapter tongue use (Kethric is alerhic, Margic tritonic, ...); else the
             TONGUES table; else the language of the realms that hold its states today
  faith, calendar   the faith and calendar of the continued realms of its culture; else of the realms that hold its states today
  form       the ruler's title (King, Lord, Chief, ...) and the standing (league, free city)
  overlord   the standing ("subject of Lerendor", "pays the Iron Yoke", "Noris's client")
  tree       the shared tree the continued realms of its land use most (owner: "Shared first, bespoke later")
  roots      the chapter's own words: the realm table's reason to exist, wants and fears, or the realm's prose block
  sign       the chapter's flag line
  capital    the state named as its seat in ownership_v2.json, else its state most surrounded by its own states

    python tools/migrations/roster_v2_overlay.py            writes the overlay (deterministic)
"""
import json
import re
import sys
from collections import Counter
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / 'docs/world/roster/tools'))
import chapters  # noqa: E402
import judgements as J  # noqa: E402

OUT = ROOT / 'tools/content/data/world/roster_v2_overlay.json'
LAND_REGION = {'maelwens_isles': 'tritons_islands', 'umbravel': 'zols_mistake'}

# The chapter's people -> roster people id, by the first matching pattern (the realm's own line wins where listed in STRANGE_PEOPLE).
PEOPLE = [
    (r'goblins', 'goblins'), (r'dark elves', 'dark_elves'), (r'\bsunhot\b', 'sun_elves'), (r'\belves\b', 'elves'), (r'dwarves', 'dwarves'),
    (r'ogres', 'ogres'), (r'\borcs\b', 'orcs'), (r'trolls', 'trolls'), (r'demons', 'demons'), (r'\bdead\b', 'the_dead'), (r'\bmen\b', 'men'),
]
# Strange realms whose people the PEOPLE table cannot read; each borrows the kit nearest in kind (lib/roster.mjs GAME_PEOPLE).
STRANGE_PEOPLE = {
    'wardon': ('giants', 'the stone watchers of Dardan are stone shapes of giant size'),
    'the_hunt_of_grukzel': ('the_dead', 'the Dumbgul ride as the dead of the long nights, none of them living'),
    'ilvaro': ('men', 'the Wind-Wife is a Lesser Spirit; her household of knot-wives are women of the coasts'),
    'kravskar': ('men', "the Seer's keepers are men"),
    'ardiru': ('nurioth', 'the iruen are fire spirits; the salamander kin of the Ember Lands carry the nearest kit'),
    'tholmis': ('men', 'the Blindfold Folk are men under the gorgon'),
    'taloro': ('men', 'men and their made things'),
    'zirqaal': ('demons', 'bound storm-spirits; the spirit kit nearest in kind'),
    'laisura': ('sun_elves', 'the Savalia are Sunhot dream-walkers'),
    'the_cursed_square': ('the_dead', "the drowned dead of the reef"),
    'the_mukrom_galleries': ('mukrom', "answer 350: the Mukrom, a beast people (the winged mountain beasts of answer 126), not the Iselwen whose states they take"),
    # answer 398: two one-state wild realms from the peoples proposal; each borrows the men's kit until its own portraits are drawn
    'seyrun': ('men', "answer 398: the Seyrun are a mortal people of their own look (the peoples proposal A2); the men's kit until their pool is drawn"),
    'the_unrelieved': ('men', "answer 398: empty harnesses of men's colonial make (the peoples proposal B3); the men's kit until their own pictures are drawn"),
}
# Chapter tongues no continued realm shows, -> game language.
TONGUES = {
    'hunoric': 'aenoran', 'eronolan': 'aenoran', "the margic of the league's age": 'tritonic', 'the camp tongue': 'coldic',
    "every sailor's tongue": 'coldic', 'horns': 'dondric', "the horde cant and the ogres' own deep words": 'orcish',
    'mirolic and common': 'mirolic', 'the kindling': 'nurioth', 'wahatic with miaedic': 'noric', 'iddunic with shindric': 'alerhic',
}
SUBJECT = [
    (r'pays the iron yoke', 'tributary', 'goldoroth'), (r'sworn to ([A-Z][\w\' -]+)', 'sworn realm', None),
    (r"([A-Z][\w' -]+?)'s protectorate", 'protectorate', None), (r"under ([A-Z][\w' -]+?)'s protection", 'protectorate', None), (r"([A-Z][\w' -]+?)'s client", 'protectorate', None),
    (r"([A-Z][\w' -]+?)'s chartered dominion", 'chartered dominion', None),
    (r'(?:subject|vassal) of ([A-Z][\w\' -]+?)(?:[;,()]|$)', 'vassal', None),
]
FORM = [
    (r'\bleague\b', 'league'), (r'\b(free city|free town|free port|city)\b', 'city-state'), (r'\bmoot\b', 'moot'),
    (r'\b(King|Queen|Watch-King)\b', 'kingdom'), (r'\b(Prince|Princess)\b', 'principality'), (r'\b(High Priest|Priestess|Abbot|Seer|Speaker)\b', 'theocracy'),
    (r'\b(Warden|Keeper)\b', 'wardenship'), (r'\b(Captain)\b', 'captaincy'), (r'\b(Chief|Chieftain|Eldest|Elder|Big Snik|War-)\b', 'clan'),
    (r'\b(Harbour-Mistress|Harbour-Master|Mistress|Master)\b', 'city-state'), (r'\b(Lord|Lady|Count|Countess|Jarl|Thane)\b', 'lordship'),
]
# Roots for a realm the chapter describes outside a realm block (middle_lands.md:631, :669-670 for Krokkum).
STORY = {'krokkum': "King Smash's realm in the Grano, the grey hill country beside Hirolon; Krokkum is Trollish for \"the bowl\". Its seat Ugrum stands over Holos, the cave King Smash brought with him from the Troll Forest."}
# Cultures the votes get wrong for a strange realm.
# The chapter a realm is written in: its land, or "chapterLand" where the region redraw (owner answer 133) moved it to another land.
# Chapter text, the culture vote and the new key read the chapter's land, so a region move changes no realm's people, culture, faith,
# calendar or key; region and focus tree follow the new land.
chapter_land = lambda r: r.get('chapterLand', r['land'])
# The stance at the start: a realm under Aenor's rule is not Wild (owner answer 147: "they are under aenor's rule, which means they arent
# really wild realms"); it starts under Dominion, the High Crown, unless its people take a Light stance of their own (elves, sun elves, ents)
# or it is a wild or strange realm. Every other new realm takes the build's default (modules/countries.mjs), so its stance is null here.
AENOR_DOMINION = 'zin_crown_high'
LIGHT_PEOPLES = {'elves', 'sun_elves', 'ents'}
CULTURE_OVERRIDE = {'the_mukrom_galleries': ('mukrom_galleries', "answer 350: the Mukrom, winged mountain beasts (answer 126), keep no speech, faith or court; their own culture, modelled on the Kaar's"),
                    'perloja': ('goblin_warrens', "goblins who left Skribik's moot (docs/world/realms/magical_lands.md, Perloja)"),
                    'geelon': ('iron_clans', "a brood of the Ember Broods, Brogmar's culture (docs/world/realms/magical_lands.md, Geelon)"),
                    'mpe': ('winter_crown', "men of the Winter Crown (docs/world/realms/cold_lands.md, Mp'E); its castle state is Pertolor's today"),
                    'gromost':('wall_delvers', "the dwarves of the Wall's east face (magical_lands.md 3): the Wall dwarves' culture"),
                    'kennhrim': ('wall_delvers', "the dwarves of the Wall's southern east face (magical_lands.md 3): the Wall dwarves' culture"),
                    'the_hunt_of_grukzel': ('dondor_brutes', 'riders in old Dondric gear (dark_lands.md); the realms of its states are a moon-clan kind')}
STRIP = re.compile(r'\s*\[[^\]]*\]')


def clean(s):
    return STRIP.sub('', s or '').replace('**', '').strip()


# Adjectives the rule below gets wrong (an earthly word, or a realm renamed whose old adjective still fits).
ADJECTIVES = {"Roka's Domain": 'Rokan', 'The Unrelieved': 'Unrelieved', 'The Troll Forest': 'Trollish', 'Baelimor': 'Baelic', 'The Hunt of Grukzel': 'Grukzel', 'Sedo': 'Sedoan',
              # the Cold Lands' restored names (answer 404)
              'Wonderland': 'Wonderland', 'The North Yeti Lands': 'North Yeti', 'Titanos': 'Titanian'}


def adjective(name):
    """A realm's adjective: the name itself for a name of several words, a hyphen or four letters or fewer (as the base game does for
    awkward names), else the name with -an, -n, -i or -ian."""
    if name in ADJECTIVES:
        return ADJECTIVES[name]
    bare = re.sub(r'^The ', '', name)
    if ' ' in bare or '-' in bare or "'" in bare or len(bare) <= 4:
        return bare
    w = bare
    if w.endswith('a'):
        return w + 'n'
    if w.endswith('e'):
        return w + 'an'
    if w.endswith('o'):
        return w[:-1] + 'an'
    if w[-1] in 'iu':
        return w + 'an'
    if w.endswith('y'):
        return w[:-1] + 'ian'
    return w + 'i' if w[-1] in 'nlr' else w + 'ian'


def master_rows():
    out = {}
    for land, (h, col) in J.MASTER.items():
        t = chapters.find_table(J.LAND_FILES[land], h, need=col)
        line, heading, header, rows = t
        for r in rows:
            out[(land, clean(r['Realm']).split(' (')[0].lower())] = r
    return out


def prose_blocks(land):
    """The realm blocks of a chapter ('**Name, the ...**' then 'Field: text' lines): {name: {field: text}}; a line without a field
    continues the field before it."""
    lines = chapters.read(J.LAND_FILES[land])
    out = {}
    for i, l in enumerate(lines):
        m = re.match(r'^\*\*([^*,.]+)[,.][^*]*\*\*\s*(.*)$', l)
        if not m:
            continue
        fields, last = ({'Text': clean(m.group(2))}, 'Text') if m.group(2) else ({}, None)
        for k in lines[i + 1:i + 30]:
            if not k.strip() or k.startswith('**') or k.startswith('#') or k.startswith('|'):
                break
            f = re.match(r'^([A-Z][A-Za-z ]{1,24}): (.*)$', k.strip())
            if f:
                last = f.group(1)
                fields[last] = clean(f.group(2))
            elif last:
                fields[last] += ' ' + clean(k)
        out.setdefault(m.group(1).strip().lower(), fields)
    return out


NOTE_WORDS = re.compile(r"\b(lanes?|owner|owner's|first pass|second pass|the game|label|chapter|section \d|lead accepted|catalogue's|strange kind|nowhere else in the world)\b", re.I)


def player_text(s):
    """Text a player reads: no working notes (the owner's labels, sections, lanes), as CLAUDE.md section 2 rule 4 asks."""
    s = re.sub(r'`[^`]*`', '', s or '').replace('*', '')
    s = re.sub(r'\s*\([^()]*(§|section|lane|owner|K\d)[^()]*\)', '', s, flags=re.I)
    s = re.sub(r"\b([Tt])he owner's ", r'\1he ', s)
    parts = re.split(r'(?<=[.;])\s+', s)
    keep = [x for x in parts if not NOTE_WORDS.search(x)]
    s = ' '.join(keep).strip()
    s = re.sub(r';$', '.', s)
    return re.sub(r'\s{2,}', ' ', s)


def lower_first(s, text):
    """A wants or fears clause after 'It wants': its first word lowercased unless the chapter only ever writes it capitalised (a name)."""
    s = s.strip().rstrip('.')
    w = re.match(r"[A-Za-z']+", s)
    if w and re.search(r'\b' + re.escape(w.group(0).lower()) + r'\b', text):
        return s[0].lower() + s[1:]
    return s


def sentence(s):
    s = s.strip().rstrip('.')
    return (s[0].upper() + s[1:] + '.') if s else ''


def land_sources(by_tag):
    """The West's and Maelwen's Isles' hand-out tables ('Realm after the second pass | States | Held in the first pass by'): for each realm,
    today's tags its states come from (the first-pass holders are today's realms under today's names)."""
    names = {o['name'].lower(): t for t, o in by_tag.items()}
    alias = {'the ronbo': 'ronbo', 'the seite islands': 'seite islands', 'the lens': 'the lens', 'the windy lands': 'windy lands', 'surla': 'halenor', 'iskaklevo': 'kitodolwai'}
    out = {}
    for land in ('west_lands', 'maelwens_isles'):
        t = chapters.find_table(J.LAND_FILES[land], r'handed out once', first_col_re=r'^Realm after')
        line, heading, header, rows = t
        col = next(h for h in header if h.startswith('Held'))
        for r in rows:
            realm = clean(r[header[0]])
            tags = []
            for part in clean(r[col]).split(','):
                nm = re.sub(r'\s*\d+$', '', part.strip()).lower()
                nm = alias.get(nm, nm)
                if nm in names:
                    tags.append(names[nm])
            out[realm] = tags
    return out


def main():
    v = json.loads((ROOT / 'docs/world/roster/roster_v2.json').read_text(encoding='utf8'))
    roster = json.loads((ROOT / 'tools/content/data/world/roster.json').read_text(encoding='utf8'))
    own = json.loads((ROOT / 'tools/content/data/world/ownership_v2.json').read_text(encoding='utf8'))
    tags = {t['key']: t['tag'] for t in json.loads((ROOT / 'docs/plans/roster_v2_build/new_tags_draft.json').read_text(encoding='utf8'))['tags']}
    by_tag = {r['tag']: r for r in roster['realms']}
    on = [r for r in v['realms'] if r.get('onMap') and r['kind'] != 'unowned wilderness block']
    by_name = {r['name'].lower(): r for r in on}
    by_seat = {re.split(r'\s*\(|[;,]', r.get('seat') or '')[0].strip().lower(): r for r in on if r.get('seat')}
    rows = master_rows()
    blocks = {land: prose_blocks(land) for land in ('middle_lands', 'west_lands', 'maelwens_isles')}
    states_of = {}
    for s in own['states']:
        states_of.setdefault(s['holder'], []).append(s)
    base = lambda t: re.split(r'[,;(]', str(t))[0].strip().lower()
    # votes from the continued realms
    tongue_vote, culture_vote, faith_by_culture = {}, {}, {}
    for r in on:
        if r['today'] == 'new' or r['today']['tag'] not in by_tag:
            continue
        o = by_tag[r['today']['tag']]
        tongue_vote.setdefault(base(r['tongue']), Counter())[o.get('language')] += 1
        culture_vote.setdefault((chapter_land(r), base(r['people'])), Counter())[o['culture']] += 1
    for o in roster['realms']:
        faith_by_culture.setdefault(o['culture'], Counter())[(json.dumps(o.get('faith'), sort_keys=True), o.get('calendar'))] += 1
    tree_vote = {}
    for o in roster['realms']:
        if o.get('focusTier') == 'shared' and str(o.get('focusTree', '')).startswith('shared_'):
            tree_vote.setdefault(o['region'], Counter())[o['focusTree']] += 1

    def today_majority(key, field):
        c = Counter()
        for s in states_of.get(key, []):
            o = by_tag.get(s['today'])
            if o and o.get(field) is not None:
                c[json.dumps(o[field], sort_keys=True)] += 1
        return json.loads(c.most_common(1)[0][0]) if c else None

    out, problems, texts, block_cache = [], [], {}, {}
    existing_keys = {o['key'] for o in roster['realms']}
    new_key = lambda r: r['key'] if r['key'] not in existing_keys else f"{r['key']}_{chapter_land(r).split('_')[0]}"

    def parse_standing(standing, name):
        """(overlord key, subject type) from a chapter's standing; (None, None) for a free realm."""
        for pat, typ, fixed in SUBJECT:
            m = re.search(pat, standing, re.I if fixed else 0)
            if m:
                lord = fixed or m.group(1).strip()
                lk = by_name.get(lord.lower()) or by_name.get(('the ' + lord).lower()) or by_seat.get(lord.lower())
                if not lk:
                    problems.append(f"{name}: overlord \"{lord}\" is no realm on the map")
                    return None, None
                return (new_key(lk) if lk['today'] == 'new' else by_tag[lk['today']['tag']]['key']), typ
        return None, None
    all_blocks = lambda land: block_cache.setdefault(land, prose_blocks(land))
    for r in sorted((r for r in on if r['today'] == 'new'), key=lambda r: (chapter_land(r), r['name'])):
        key = new_key(r)
        basis = {}
        # people
        if r['key'] in STRANGE_PEOPLE:
            people, basis['people'] = STRANGE_PEOPLE[r['key']][0], 'strange: ' + STRANGE_PEOPLE[r['key']][1]
        else:
            people = next((pid for pat, pid in PEOPLE if re.search(pat, str(r['people']), re.I)), None)
            basis['people'] = f"chapter: {r['people']}"
            if not people:
                people = today_majority(r['key'], 'people')
                basis['people'] = f"the people of its states today (chapter: {r['people']})"
        # culture
        cv = culture_vote.get((chapter_land(r), base(r['people'])))
        special = {'dark_elves': 'nuril', 'ogres': 'ogre_clans', 'trolls': 'troll_tribes'}
        if people in special:
            culture, basis['culture'] = special[people], f'the culture of the {people.replace("_", " ")}'
        elif cv:
            culture, basis['culture'] = cv.most_common(1)[0][0], f"continued realms of the {chapter_land(r).replace('_', ' ')} with the people \"{base(r['people'])}\""
        else:
            culture, basis['culture'] = today_majority(r['key'], 'culture'), 'the culture of the realms that hold its states today'
        # language
        tv = tongue_vote.get(base(r['tongue']))
        if r['tongue'] is None and people == 'sun_elves':
            language, basis['language'] = 'sunhot', 'Sunhot'
        elif tv and tv.most_common(1)[0][0]:
            language, basis['language'] = tv.most_common(1)[0][0], f"continued realms with the tongue {base(r['tongue'])}"
        elif base(r['tongue']) in TONGUES:
            language, basis['language'] = TONGUES[base(r['tongue'])], f"the tongue {r['tongue']} by the lane's table"
        elif re.match(r'^(none|no tongue|unknown)', base(r['tongue'])):
            language, basis['language'] = None, f"no spoken tongue ({r['tongue']})"
        else:
            language, basis['language'] = today_majority(r['key'], 'language'), f"the language of the realms that hold its states today (chapter: {r['tongue']})"
        # faith and calendar
        fc = faith_by_culture.get(culture)
        if fc:
            f, cal = fc.most_common(1)[0][0]
            faith, calendar, basis['faith'] = json.loads(f), cal, f'continued realms of the culture {culture}'
        else:
            faith, calendar, basis['faith'] = today_majority(r['key'], 'faith'), today_majority(r['key'], 'calendar'), 'the realms that hold its states today'
        # standing
        standing = r.get('standing') or ''
        overlord, subject = parse_standing(standing, r['name'])
        ruler = r.get('ruler') or ''
        form = next((f for pat, f in FORM if re.search(pat, standing + ' ' + ruler)), 'lordship')
        if r['key'] in CULTURE_OVERRIDE:
            culture, basis['culture'] = CULTURE_OVERRIDE[r['key']]
        if culture == 'mukrom_galleries':   # beasts: no speech, no faith and no reckoning, as the Kaar's culture (answer 350; the lead)
            faith, calendar, basis['faith'] = {'id': 'none', 'name': '(none written)', 'pantheon': 'none', 'follows': 'none recorded'}, 'none', 'answer 350: a beast people'
            language, basis['language'] = None, 'answer 350: the mukrom have no speech'
        if r['kind'] == 'wild realm':
            form = 'wild land'
        # chapter text
        land_text = texts.setdefault(chapter_land(r), ' '.join(chapters.read(J.LAND_FILES[chapter_land(r)])))
        row = rows.get((chapter_land(r), r['name'].lower())) or rows.get((chapter_land(r), re.sub(r'^the ', '', r['name'].lower())))
        why = clean((row or {}).get('Why it exists') or (row or {}).get('Reason to exist') or '')
        wants, fears = clean((row or {}).get('Wants') or ''), clean((row or {}).get('Fears') or '')
        block = blocks.get(chapter_land(r), {}).get(r['name'].lower()) or blocks.get(chapter_land(r), {}).get(re.sub(r'^the ', '', r['name'].lower())) or {}
        if re.match(r'^(a strange realm, )?(see )?section \d', why, re.I) or len(why) < 60:
            block = block or all_blocks(chapter_land(r)).get(r['name'].lower()) or all_blocks(chapter_land(r)).get(re.sub(r'^the ', '', r['name'].lower())) or {}
            if block:
                why = ''
        if block:
            why = block.get('Why it exists', '') or block.get('Why they stay', '') or block.get('Why it stays', '') or why
            wants, fears = block.get('Wants', '') or wants, block.get('Fears', '') or fears
        lead = sentence(block.get('People and culture', '') or block.get('Text', '') or block.get('What they are', '') or block.get('What it is', '')) if block else ''
        if r['key'] in STORY:
            lead, why = STORY[r['key']], ''
        story = ' '.join(x for x in [lead,
            sentence(why),
            f"It wants {lower_first(wants, land_text)}." if wants else '',
            f"It fears {lower_first(fears, land_text)}." if fears else ''] if x)
        if not player_text(story):
            problems.append(f"{r['name']}: no chapter text for its roots")
        flag = clean(r.get('flag') or '')
        # capital: the state named as the seat, else its state with the most neighbours of its own
        mine = states_of.get(r['key'], [])
        seat = re.split(r'\s*\(|[;,]', r.get('seat') or '')[0].strip()
        cap = next((s for s in mine if (s['name'] or '').lower() == seat.lower()), None)
        cap_basis = 'the state named as its seat'
        if not cap and mine:
            ids = {s['id'] for s in mine}
            cap = sorted(mine, key=lambda s: (-sum(1 for t in mine if abs(t['centroid'][0] - s['centroid'][0]) + abs(t['centroid'][1] - s['centroid'][1]) < 160), s['id']))[0]
            cap_basis = f'the most central of its states (no state is named {seat})'
        region = LAND_REGION.get(r['land'], r['land'])
        tv2 = tree_vote.get(region)
        tree = tv2.most_common(1)[0][0] if tv2 else 'shared_east_lands'
        out.append({
            'key': key, 'rosterKey': r['key'], 'tag': tags.get(r['key']), 'name': r['name'], 'adjective': adjective(r['name']),
            'people': people, 'kind': None, 'culture': culture, 'cultureSecondary': None, 'language': language,
            'faith': faith, 'calendar': calendar, 'heraldry': culture, 'region': region,
            'subRegion': r.get('region') or f"the land of {seat}",
            'capital': {'name': seat, 'state': cap['id'] if cap else None, 'point': cap['centroid'] if cap else None, 'basis': cap_basis},
            'weight': {'targetStates': r['states']['target']},
            'overlord': overlord, 'subjectType': subject, 'behaviour': None,
            'stance': AENOR_DOMINION if overlord == 'aenor' and people not in LIGHT_PEOPLES and r['kind'] not in ('wild realm', 'strange realm') else None,
            'source': {'decision': 'owner answer 93 (21 November 2026): roster v2', 'chapter': f"docs/world/regions/{r['source']}", 'roster': 'docs/world/roster/roster_v2.json'},
            'politicalForm': form,
            'governmentNote': player_text(clean(f"{ruler}{', of ' + r['house'] if r.get('house') and r['house'] not in ('none', 'none known') else ''}.")) if ruler else None,
            'focusTier': 'shared', 'focusTree': tree,
            'roots': {'story': player_text(story), 'canon': 'proposed'},
            'sign': {'device': player_text(flag), 'origin': '', 'meaning': '', 'canon': 'proposed'},
            'population': round((r.get('populationMillions') or 0) * 1_000_000),
            'ruler': {'name': ruler, 'house': r.get('house')},
            'strangeKind': r.get('strangeKind'),
            # the chapter's words about where the realm lies, for the ownership allocator's seat placement (not roster data)
            'placeText': ' '.join(x for x in [seat, block.get('Where', ''), r.get('region') or '', why, story] if x),
            'basis': basis,
        })
    renames = []
    for r in on:
        if r['today'] != 'new' and r['today']['tag'] in by_tag and by_tag[r['today']['tag']]['name'] != r['name']:
            o = by_tag[r['today']['tag']]
            renames.append({'tag': o['tag'], 'key': o['key'], 'from': o['name'], 'to': r['name'], 'adjective': adjective(r['name']), 'region': r.get('region'), 'chapter': f"docs/world/regions/{r['source']}"})
    # the continued realms whose standing or ruler the chapters change
    continued = []
    for r in on:
        if r['today'] == 'new' or r['today']['tag'] not in by_tag:
            continue
        o = by_tag[r['today']['tag']]
        lord, typ = parse_standing(r.get('standing') or '', r['name'])
        if lord and lord == o.get('overlord'):
            typ = o.get('subjectType')  # the same overlord keeps today's kind of bond (Kingson stays a chartered dominion)
        row = {'tag': o['tag'], 'key': o['key'], 'name': r['name'], 'chapter': f"docs/world/regions/{r['source']}"}
        returning = r.get('source') == 'docs/world/roster/returning.json'   # a returning realm keeps today's bond (owner answer 247)
        # unless an answer gives it a bond (returning.json standing: Khrazael the Nether's subject, answer 247)
        if (lord, typ) != (o.get('overlord'), o.get('subjectType')) and (not returning or r.get('standingByAnswer')):
            row['overlord'] = {'from': o.get('overlord'), 'to': lord}
            row['subjectType'] = {'from': o.get('subjectType'), 'to': typ}
        row['ruler'] = {'name': r.get('ruler'), 'house': r.get('house')}
        row['population'] = round((r.get('populationMillions') or 0) * 1_000_000)
        row['targetStates'] = r['states']['target']
        continued.append(row)
    # the returning realms that come back with an allowed people (owner answer 247; docs/world/roster/returning.json): the people, and
    # the culture, language, faith and calendar most used by today's realms of that people in the same land (else by any realm of the land)
    ret_path = ROOT / 'docs/world/roster/returning.json'
    if ret_path.exists():
        land_of = {x['today']['tag']: x['land'] for x in on if x['today'] != 'new'}
        by_c = {c['tag']: c for c in continued}
        # Bazgor continues Zhavokh's tag ZHA as a realm of the chapter, its ash wraiths barred (K106, K220) and replaced by orcs and
        # ogres (answers 247, 253): it takes the same people change as the returning realms
        bazgor = {'tag': 'ZHA', 'land': 'ember_lands', 'people': 'orcs and ogres, the war-host of the Hell', 'peopleKit': 'orcs',
                  'barred': 'ash wraiths (invented)', 'source': 'ember_lands.md (Bazgor); answers 247, 253'}
        for x in json.load(open(ret_path, encoding='utf-8'))['realms'] + [bazgor]:
            o = by_tag.get(x['tag'])
            if not o or x['people'] == 'as today' or not x.get('peopleKit') or x['peopleKit'] == o.get('people'):
                continue
            pool = [b for t, b in by_tag.items() if land_of.get(t) == x['land'] and b.get('people') == x['peopleKit'] and t != x['tag']]
            pool = pool or [b for t, b in by_tag.items() if land_of.get(t) == x['land'] and t != x['tag']]
            def most(field):
                vals = [json.dumps(b.get(field), sort_keys=True) for b in pool if b.get(field) is not None]
                return json.loads(Counter(vals).most_common(1)[0][0]) if vals else o.get(field)
            row = by_c.get(x['tag'])
            if row is None:
                row = {'tag': o['tag'], 'key': o['key'], 'name': o['name'], 'chapter': x['source']}
                continued.append(row); by_c[x['tag']] = row
            row['people'] = {'from': o.get('people'), 'to': x['peopleKit'], 'why': f"owner answer {x.get('answer') or 247}: {x.get('barred')} replaced by {x['people']}"}
            # the kind (the people's display name) and the heraldry follow the people too: the barred kind and its heraldry go
            for f in ('culture', 'language', 'faith', 'calendar', 'heraldry'):
                row[f] = {'from': o.get(f), 'to': most(f)}
            row['kind'] = {'from': o.get('kind'), 'to': None, 'why': 'the barred kind goes; the people names it'}
        # a continued realm whose people an answer makes men while its court, culture and kind stay (roster_v2_characters.mjs moves the
        # courtiers' people with it): Zhen's Arcanists are men of a craft guild, the guild its culture and its courtiers' identity
        # (answer 343; the lead, 28 November 2026)
        for tag, to, why in (('ZHN', 'men', "owner answer 343: the Arcanists are men of a craft guild; the guild stays Zhen's culture and its courtiers' identity"),):
            o = by_tag.get(tag)
            if not o or o.get('people') == to:
                continue
            row = by_c.get(tag)
            if row is None:
                row = {'tag': o['tag'], 'key': o['key'], 'name': o['name'], 'chapter': 'docs/specs/owner_answers_20261121.md'}
                continued.append(row); by_c[tag] = row
            row['people'] = {'from': o.get('people'), 'to': to, 'why': why, 'courtFollows': True}
    # a realm an answer cuts from a roster realm keeps that realm's people of today (docs/plans/world_build/split_realms.json; answer 299:
    # the moth-folk of the Bloodsap Wood keep Nurolena's people, culture, tongue, faith, calendar and heraldry, while Nurolena becomes men)
    split_path = ROOT / 'docs/plans/world_build/split_realms.json'
    if split_path.exists():
        by_key_today = {r['key']: r for r in roster['realms']}
        for sp in json.load(open(split_path, encoding='utf-8'))['realms']:
            row = next((o for o in out if o.get('key') == sp['key']), None)
            src = by_key_today.get(sp['cutFrom'])
            if row is None or src is None:
                continue
            for f in ('people', 'kind', 'culture', 'language', 'faith', 'calendar', 'heraldry'):
                row[f] = src.get(f)
            row.setdefault('basis', {})['people'] = f"answer {sp['answer']}: the people of {src['name']} today, which {sp['name']} keeps ({sp['why']})"
    for o in out:
        for f in ('people', 'culture', 'faith', 'calendar', 'tag'):
            if o[f] is None:
                problems.append(f"{o['name']}: no {f}")
    doc = {
        'schema': 1,
        'owner': 'tools/migrations/roster_v2_overlay.py; regenerate, never by hand',
        'note': "The new realms of roster v2 as roster.json rows, each field with its basis (docs/plans/roster_v2_build/plan.md, section 4 step 1), and the renames of the continued realms. Values marked by a table in the script are the lane's proposals, not the owner's.",
        'sources': land_sources(by_tag), 'realms': out, 'renames': sorted(renames, key=lambda x: x['tag']), 'continued': sorted(continued, key=lambda x: x['tag']), 'problems': problems,
    }
    with open(OUT, 'w', encoding='utf8', newline='\n') as fh:
        fh.write(json.dumps(doc, ensure_ascii=False, indent=1) + '\n')
    print(f'{len(out)} new realms, {len(renames)} renames, {len(problems)} problems')
    for p in problems:
        print('  ' + p)


if __name__ == '__main__':
    main()
