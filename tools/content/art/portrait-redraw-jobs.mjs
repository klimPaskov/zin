// Portrait redraw jobs of the owner review of 5 November 2026 (docs/plans/owner_review_20261105/portraits_plan.md).
//   node tools/content/art/portrait-redraw-jobs.mjs        writes docs/plans/owner_review_20261105/portrait_jobs.json
// One job per pool portrait of data/world/portrait_pools.json: a single close head-and-shoulders portrait made with the hoi4_imagegen
// MCP (family leader_portrait, provider chatgpt_login, model gpt-6-luna), saved as art/source/portraits/v5/<people>/<id>.png and wired
// by the `redraw` operation of data/world/portrait_reassign.json. The brief follows hoi4-character-art-direction section 8: the inhuman
// anatomy first with the clause of data/world/portrait_anatomy.json, then the member's own row of the pool's variety matrix, then the
// culture's dress, the scale cue and the frame. Deterministic: the same tables write the same jobs.
// Owner drawings (data/world/owner_drawings.json) are sent as subject references only to a pool whose characters all belong to the
// drawing's owner (owner rule of 5 November 2026: one reference informs at most one country).
import { readFileSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(here, '../../..');
const DATA = path.join(here, '../data/world');
const read = f => JSON.parse(readFileSync(path.join(DATA, f), 'utf8'));
const pools = read('portrait_pools.json'), cultures = read('cultures.json').cultures, anatomy = read('portrait_anatomy.json');
const drawings = read('owner_drawings.json').drawings, roster = read('roster.json');
const realm = new Map(roster.realms.map(r => [r.tag, r]));
export const OUT = path.join(ROOT, 'docs/plans/owner_review_20261105/portrait_jobs.json');
export const DRAWINGS_DIR = 'docs/reference/originals/owner-drawings';

// Great realms and the realms the country selection features come first (owner review: the look-alike leaders).
const FIRST = ['LER', 'CLD', 'NRS', 'BLD', 'WOR', 'MIR', 'AEN', 'MAG', 'GAA', 'ANR', 'PUV', 'GOL'];

const hash = s => parseInt(createHash('sha256').update(s).digest('hex').slice(0, 8), 16);
// Row i of a pool takes value (offset + i * stride) of each axis. The strides are coprime with the axis lengths, so members of one pool
// differ on every axis until the pool outgrows the axis, and the pool's own offset keeps two realms' first members apart.
const pick = (axis, pool, i, salt) => axis[(hash(pool + salt) + i * [1, 3, 5, 7, 11, 13][hash(salt) % 6]) % axis.length];

const AGE_MEN = ['about 23, a first beard shadow', 'about 30, lean-faced', 'about 37, first lines at the eyes', 'about 44, grey at the temples', 'about 51, deep forehead lines and greying hair', 'about 58, grey hair, sagging cheeks, liver spots', 'about 66, thinning white hair and deep wrinkles', 'about 74, very old, loose wrinkled skin, sparse white hair'];
const AGE_LONG = ['young for his people, unlined', 'in his prime, a few fine lines', 'of middle years, lined at the eyes and mouth', 'old, deeply lined, hair gone grey or white', 'very old, the face creased and weathered like old leather'];
const FACE = ['a long narrow face', 'a broad square face', 'a round fleshy face', 'a face with a pointed chin and wide cheekbones', 'a gaunt, hollow-cheeked face', 'a heavy-jowled face', 'an angular face with a jutting jaw', 'a short wide face with a low brow'];
const NOSE = ['a hooked nose', 'a broad flat nose', 'a long straight nose', 'a short snub nose', 'a nose broken and set crooked', 'a bulbous red-veined nose', 'a thin pinched nose', 'a wide nose with flared nostrils'];
// Marks large enough to read at 156 x 210 (the first tranche showed ear notches and moles vanish at game size).
const MARK = ['a long pale scar across the left cheek', 'heavily pockmarked cheeks', 'a wide burn scar over the jaw and neck', 'a badly healed split upper lip', 'a ruddy face with broken red veins', 'a deep scar through the right eyebrow', 'a gap of missing front teeth', 'a drooping, half-closed left eye', 'blotchy, sun-damaged skin', 'a crooked, flattened nose', 'a white scar across the bridge of the nose', 'heavy bags under bloodshot eyes'];
const BEARD = ['clean-shaven, cropped hair', 'a full thick beard', 'a long drooping moustache and a shaved chin', 'a short pointed beard', 'bald on top with a fringe of hair at the sides', 'long hair tied back and a week of stubble', 'a braided beard', 'a shaved head and heavy stubble', 'side-whiskers and a shaved chin', 'a thin goatee and receding hair'];
const HAIR_WOMAN = ['hair pulled back tightly under a plain cap', 'greying hair in a heavy braid', 'short-cropped hair', 'hair wound in a coil at the nape', 'loose dark hair streaked with grey', 'hair hidden under a wrapped headcloth'];
const BUILD = ['lean', 'heavy-set', 'broad-shouldered', 'thin and narrow-shouldered', 'thick-necked', 'wiry'];
const EXPRESSION = ['a stern frown', 'a wry half-smile', 'tired, heavy-lidded eyes', 'a suspicious squint', 'a proud raised chin', 'an open, warm look', 'a cold flat stare', 'a worried, drawn look', 'a grim set mouth', 'amused creases at the eyes'];
const ANGLE = ['head turned a quarter to the left', 'head turned a quarter to the right', 'facing the viewer straight on', 'three-quarter view to the left, eyes on the viewer', 'three-quarter view to the right, looking past the viewer', 'head slightly bowed, eyes raised to the viewer', 'chin raised, looking down at the viewer'];
const LIGHT = ['soft daylight from the upper left', 'warm lamplight from the right', 'cool overcast light', 'low warm light from the lower left', 'firelight from the left', 'even north light', 'hard noon light from above', 'pale morning light from the right'];
const STATION = ['in plain court dress with a high collar', 'in worn mail and a leather jerkin', 'in a dark travelling coat', 'in a padded war coat', 'in rich embroidered formal robes', 'in a simple wool tunic and cloak', 'in a steel breastplate over a coloured doublet', 'in a dark scholarly gown with a chain of office', 'in a sheepskin vest over a linen shirt', 'in a belted leather coat with brass buttons'];

// Skin and features of men by region (owner answers Q-103 and the southern islands rule, 07_peoples_appearance.md section 2 and 4).
const SKIN = {
  cold_lands: ['very fair, windburnt skin', 'pale skin reddened by frost', 'fair, weather-chapped skin'],
  north_lands: ['fair, ruddy skin', 'pale freckled skin', 'fair skin tanned by sea wind'],
  middle_lands: ['fair skin', 'olive skin', 'light olive, sun-touched skin', 'ruddy fair skin'],
  west_lands: ['fair, ruddy skin', 'pale skin', 'fair, weathered skin'],
  east_lands: ['olive skin', 'light brown skin', 'tawny sun-browned skin'],
  ember_lands: ['sun-browned olive skin', 'deeply tanned skin', 'olive skin dried by heat'],
  south_lands: ['brown skin', 'dark brown skin', 'deep brown, desert-weathered skin'],
  islands_of_the_south: ['warm brown skin with a rounder face, a broad nose and a soft brow (Malay and Javanese look)'],
  tritons_islands: ['sea-weathered, deeply tanned skin'],
  lands_of_the_sun: ['sun-browned skin', 'golden-tanned skin'],
  magical_lands: ['fair skin', 'pale skin', 'light olive skin'],
  dark_lands: ['sallow, grey-olive skin', 'pale, unhealthy skin'],
  zols_mistake: ['grey, ashen skin'],
};

// Per-people variation axes for the non-human peoples (the human axes do not apply to them).
const PEOPLE_AXES = {
  orcs: [['one tusk broken short', 'long yellowed tusks', 'small chipped tusks', 'tusks capped with iron', 'uneven tusks, the left one longer'], ['olive-green hide', 'grey-green hide', 'dark moss-green hide with black mottling', 'pale sickly green hide', 'brown-green hide streaked with ash paint'], ['a shaved scalp with a single topknot', 'matted black hair', 'a bald, scarred scalp', 'long braided black hair', 'a crest of coarse black hair', 'iron rings in braided hair']],
  goblins: [['ears bent and torn', 'tall ears pierced with brass rings', 'short ears laid back', 'one ear cut off'], ['olive mottled skin', 'yellow-green skin', 'grey-green warty skin', 'dark green skin with pale blotches'], ['short spiky black hair', 'a bald knobbly head', 'a tuft of white hair', 'a greasy hood pushed back']],
  hobgoblins: [['a spiked iron helm', 'a bare head with a heavy jaw', 'a leather cap with iron studs', 'a horned helm'], ['dark orange-brown hide', 'grey-brown hide', 'rust-red hide'], ['small mean eyes', 'heavy-lidded yellow eyes', 'one milky blind eye']],
  dwarf_goblins: [['a tall flat-topped black cap', 'a battered felt cap', 'a bare green scalp'], ['a grimace showing small teeth', 'a sly lopsided grin', 'a sour pout'], ['a very long nose', 'a long hooked nose', 'a long warty nose']],
  dwarves: [['a very long thick beard bound with iron rings', 'a forked braided beard', 'a grey beard tucked into the belt', 'a short burned beard regrowing in patches', 'a white beard in three braids'], ['an iron helm', 'a bare head with braided hair', 'a fur hood thrown back', 'a leather smith cap'], ['soot on the face', 'a burn scar on the cheek', 'a crooked broken nose', 'one eye scarred shut']],
  gnomes: [['a reddish pointed cap with a yellow tassel', 'a faded red pointed cap', 'a dark red cap pulled low'], ['a long grey-white beard', 'a white beard to the knees tucked in the belt', 'a thin forked white beard'], ['small sly blue eyes', 'merry squinting eyes', 'sharp suspicious eyes']],
  small_folk: [['a straw hat', 'a bare head of straight brown hair', 'a woollen hood pushed back', 'a bare head of thinning hair'], ['a farm apron over a homespun shirt', 'a harvest cloak', 'a plain wool cloak over farm clothes'], ['a sheaf of wheat on the shoulder', 'a basket strap on the shoulder', 'a sickle at the shoulder']],
  trolls: [['grey-violet rock-textured skin', 'green-brown stony hide', 'mossy grey hide with lichen'], ['short yellow tusks', 'one tusk snapped off', 'stubby black tusks'], ['small yellow eyes', 'small dull red eyes', 'tiny pale eyes under a heavy brow']],
  ogres: [['large lower tusks', 'one great tusk and one stump', 'tusks bound with copper wire'], ['coarse grey-brown skin', 'pale lumpy skin', 'dark leathery skin'], ['a bald lumpy head', 'a few strands of greasy hair', 'a bone-spiked leather cap']],
  giants: [['cracked grey rock plates', 'brown sandstone-like hide', 'pale frost-grey stone hide'], ['moss and lichen on the brow', 'tufts of grass in the cracks', 'icicles in the cracks of the brow'], ['small deep-set amber eyes', 'small deep-set dark eyes', 'small deep-set pale eyes']],
  // Owner decision of 6 November 2026 (07_peoples_appearance.md): pale ash-white fur and calm dark eyes, never glowing, superseding the cards.
  yeti: [['pale ash-white shaggy fur', 'long pale ash-white fur matted with snow', 'ash-white fur greying at the muzzle', 'thick pale fur streaked with old scars'], ['calm dark eyes', 'small calm dark eyes under a heavy brow', 'calm dark eyes, one scarred shut'], ['a fanged mouth', 'a broken fang', 'long yellowed fangs', 'a scarred lip over the fangs']],
  tree_people: [['a crown of dark green needles', 'a crown of pale new shoots', 'a crown of rusty autumn needles'], ['rough brown bark', 'grey cracked bark', 'red-brown resinous bark'], ['yellow eyes deep in knots', 'one yellow eye and one closed knot', 'two small yellow eyes and a yellow mouth']],
  ents: [['a crown of broad oak leaves', 'a crown of birch leaves', 'a bare winter crown'], ['moss-covered bark', 'pale grey bark', 'dark furrowed bark'], ['yellow eyes deep in the bark', 'one bright yellow eye', 'yellow eyes and a long crack of a mouth']],
  demons: [['two short black horns', 'long curved black horns', 'broken stumps of horns', 'ram-curled horns'], ['red skin stretched over bone, ribs and tendons showing', 'dark crimson cracked skin', 'brick-red withered skin with sores'], ['a wide mouth full of jagged broken fangs', 'a lolling black tongue and rotten fangs', 'a lipless grin of ugly teeth']],
  the_dead: [['a crowned skull with a broken iron crown', 'a bare skull with a cracked crest', 'a helmed skull, the visor raised', 'a skull with a broken jaw bound with wire', 'a skull under a mail coif', 'a skull with a rotted plume crest'], ['rusted plate armour', 'black mail and a tattered mantle', 'robes of rank with gold grave-cloth', 'lamellar scale armour'], ['grave-light green', 'pale blue light', 'amber light', 'cold grey dawn light']],
  spirits: [['a hood with a void inside and two glowing eyes', 'a hood with one great eye', 'a shape of bark and leaf-like wisps with glowing eyes'], ['green-gold light', 'pale silver light', 'deep amber light'], ['wisps drifting from the shoulders', 'leaves turning in the air around the hood', 'motes of light rising']],
  mycids: [['a broad grey-brown fungal cap', 'a cluster of small pale caps', 'a tall ribbed cap'], ['mycelium threads hanging in place of hair', 'thick white mycelium strands', 'spore dust drifting from the gills'], ['pale eyes', 'milky blind-looking eyes', 'small dark eyes']],
  elves: [['short silver hair', 'long black hair', 'short-cropped dark hair', 'cropped ash-blond hair', 'red-brown hair tied in a knot', 'a shaved head with a single braid', 'thin, greying straw-coloured hair', 'cropped iron-grey hair'], ['a bare brow', 'a green travelling cloak clasp', 'a plain bronze pin', 'a band of dark leather across the brow', 'a single silver ear cuff', 'a torn ear and a plain collar', 'a wooden toggle at the throat'], ['large grey eyes', 'large green eyes', 'large pale blue eyes']],
  sun_elves: [['long golden hair', 'close-bound pale gold hair', 'long white-gold hair'], ['a high gold collar', 'white and gold robes', 'a sun disc pendant'], ['amber eyes', 'pale gold eyes', 'clear grey eyes']],
  unknown: [['a hooded face in shadow'], ['heavy chains of office'], ['a guild cap']],
};
const AGE_PEOPLE = ['young', 'in prime', 'middle-aged, worn', 'old, sagging and scarred', 'very old, withered'];

// Scale cues inside the frame (07_peoples_appearance.md section 3).
const SCALE = {
  giants: 'Scale cue: a huge head seen from a low vantage; a man (1.8 m) standing on the shoulder, clearly visible and smaller than one of the giant eyes, shows the size.',
  trolls: 'Scale cue: seen from a low vantage, a tiny man (1.8 m) at the lower edge beside the shoulder shows the huge size.',
  ents: 'Scale cue: branches and crown fill the frame; a tiny man at the base reads as very small.',
  tree_people: 'Scale cue: branches and crown fill the frame; a tiny man at the base reads as very small.',
  ogres: 'Scale cue: a low vantage looking up; a whole normal-size doorway frames the head and shoulders and looks small beside the ogre.',
  goblins: 'Scale cue: a human-size hand or tool beside the face looks large next to the small goblin.',
  yeti: 'Scale cue: seen from a low vantage, the head and shoulders fill the frame, snow falling.',
  demons: 'Scale cue: seen from a low vantage, towering; a small chained thrall at the lower edge shows the size.',
  dwarves: 'Scale cue: a human-size hand on the dwarf\'s shoulder or a human-size doorway beside the face shows how short he is.',
  gnomes: 'Scale cue: a human-size hand or tool beside the face looks huge next to the tiny gnome.',
  small_folk: 'Scale cue: a human-size tool or basket beside the face looks large next to the small folk.',
  dwarf_goblins: 'Scale cue: a human-size walking stick beside the face looks tall next to the tiny figure.',
  sun_elves: 'Scale cue: a tall being over three metres; a low vantage looking up.',
};

// Culture looks that the owner's rules override (07_peoples_appearance.md section 4).
// Elves came out handsome and drifted toward women on first attempts (tranche T04): elf briefs state the sex and a plain feature outright.
const ELF_PLAIN = ['a long crooked nose', 'hollow, sunken cheeks', 'heavy-lidded, tired eyes', 'a thin, hard, lipless mouth', 'a jutting chin and deep nose-to-mouth lines', 'a weathered, sun-lined face'];
const LOOK_OVERRIDE = {
  // Giants (tranche T09): the culture line "moss-bearded" pulled a human beard; the owner forbids a tall human or a human with a bigger head.
  cairn_giants: 'cairn giants of the high stones: moss and lichen in patches on their rock, never a beard',
  hill_giants: 'hill giants: rough-hewn rock, never a beard',
  ice_giants: 'ice giants: pale frost-grey stone, rime in the cracks, never a beard',
  gala_court: 'the court of King Lorien: golden or white-gold hair, ageless faces, white and gold robes, never armour or war coats',
  hearth_folk: 'farm life: aprons, straw hats with the whole brim inside the frame, sheaves and baskets; no pipes, no tankards, no waistcoats, no curly hair set',
  southern_islanders: 'batik-like cloth, a songkok or headcloth, island jewellery of wood and shell; no tattoos on the face or body',
  chart_islanders: 'sea-weathered faces, cord and shell jewellery; no tattoos',
  zilin_pilgrims: 'pilgrims in plain undyed travelling robes with grey sashes and wooden prayer beads; never long hair with a full beard in white robes, no halo, no cross, not resembling any real religious figure',
};

// The noun of one being of each people in a prompt (the people keys are data names, never prompt words).
const NOUN = { orcs: 'an orc', goblins: 'a goblin', hobgoblins: 'a hobgoblin', dwarf_goblins: 'a dwarf goblin', dwarves: 'a dwarf', gnomes: 'a gnome', small_folk: 'one of the small folk', trolls: 'a forest troll', ogres: 'an ogre', giants: 'a primeval giant', yeti: 'a yeti', tree_people: 'a Coniferon, a walking tree being', ents: 'a walking tree being of the old forests', demons: 'a demon', the_dead: 'one of the skeletal dead', spirits: 'a forest spirit', elves: 'an elf', sun_elves: 'a sun elf', mycids: 'a mycid, a fungal being', unknown: 'a guild master whose face is hidden' };
// Peoples without human skin, age or dress: no human blemish, age or clothing line is written for them.
const BARE = new Set(['the_dead', 'spirits', 'tree_people', 'ents', 'mycids', 'yeti', 'giants', 'trolls']);
const LONG_LIVED = new Set(['elves', 'sun_elves']);
// First attempts of the goblinoid peoples drifted to handsome or human faces (tranche T05): their plain features lead the brief.
const PLAIN_PEOPLE = {
  orcs: 'a flat, wide nose and a heavy lower brow; bare hide with no beard or stubble; not a handsome face',
  goblins: 'a domed, knobbly skull, a long pointed nose, a receding chin and a wide mouth of small sharp teeth; warty olive-green skin, never the wrinkled face of an old man; not an old man with pointed ears',
  gnomes: 'a small narrow face with a pointed chin, a domed skull and tiny sly eyes; not a dwarf, not a human elder',
  hobgoblins: 'a long, heavy goblinoid skull, a jutting underbite with lower tusks, a flat snout-like nose and small deep-set eyes; not a man with tusks, not a soldier with a human face',
  the_dead: 'no hood with embroidered bands, no stole, nothing that reads as clerical dress',
  trolls: 'the shoulders are the largest mass in the picture and the small head sits sunk low between them',
  mycids: 'no human nose, lips or skin anywhere on the face',
  yeti: 'the fur under the mouth is short and ends well above the shoulder mantle, never a beard-length mass',
  gnomes: 'the whole pointed cap, tip included, well below the top edge',
  small_folk: 'a broad, short, flat face wider than it is long, a wide upturned nose, wide-set small eyes and huge ears; not a small human, not a human face with pointed ears',
  giants: 'a head like a cracked weathered boulder, a craggy shelf of brow, no human nose, lips or beard; moss and lichen grow in patches on the rock, never as a beard; not a stone-skinned man',
  ogres: 'a sloping forehead, a broad lumpy nose and a slack, heavy jaw; bare hide with no beard or stubble; not a fat human',
};
const CROWNED = new Set(['tree_people', 'ents']);
// First attempts of men came out smooth and handsome (tranches T03 and T08): every man's brief names a plain feature outright.
const PLAIN = ['pitted, sun-damaged skin and sunken cheeks', 'thick uneven eyebrows and a lumpy nose', 'coarse uneven skin and small tired eyes', 'a weak chin and uneven teeth'];
const plain = row => `: ${row(['plain', PLAIN])}`;
const cap = s => s[0].toUpperCase() + s.slice(1);
// Style anchors sent with every job (style_mode replace): vanilla leader portraits from the kit shelf whose sitters match the region, so
// the style references do not pull faces from another part of the world (the shelf's random pick gave Leren men East Asian features).
const SHELF = '.claude/skills/hoi4-feature-assets/assets/vanilla_reference/portraits/leaders';
const STYLE_EUROPE = ['portrait_SWI_rolf_henne.png', 'portrait_NOR_jonas_lie.png', 'portrait_AUS_alois_of_liechtenstein.png', 'portrait_POL_pavel_bermondt_avlov.png'];
const STYLE_SOUTH = ['Portrait_Africa_Generic_2.png', 'Portrait_The_Raj_Political_Leader_Generic_2.png', 'portrait_SWI_rolf_henne.png', 'portrait_NOR_jonas_lie.png'];
const STYLE_ISLANDS = ['portrait_PHI_back_soon.png', 'portrait_bhu_jigme_wangchuk.png', 'portrait_SWI_rolf_henne.png', 'portrait_NOR_jonas_lie.png'];
const styleFor = region => (region === 'south_lands' ? STYLE_SOUTH : region === 'islands_of_the_south' ? STYLE_ISLANDS : region === 'east_lands' || region === 'lands_of_the_sun' || region === 'ember_lands' ? STYLE_SOUTH.slice(1).concat(STYLE_EUROPE[2]) : STYLE_EUROPE).map(f => ({ path: `${SHELF}/${f}`, role: 'style_anchor' }));
// The tracked copy of the approved yeti picture (docs/assets/meshy_inputs/source_png/zin_yeti_band_meshy_input-v3.png, same bytes).
const YETI_LOOK = { path: 'art/source/portraits/v5/references/yeti_look.png', role: 'subject_anchor' };
const drawingsOf = people => drawings.filter(d => d.people === people || (people === 'spirits' && d.people === 'spirits'));
const designOf = d => d.why;

export function buildJobs() {
  const jobs = [];
  for (const pool of pools.pools) {
    const tags = [...new Set(pool.characters.map(c => c.tag))];
    const culture = cultures[pool.culture] ?? {};
    // God Forest Keepers are spirits (owner answer Q-106).
    const people = pool.culture === 'god_forest_keepers' ? 'spirits' : pool.people;
    const nonHuman = people !== 'men';
    const region = realm.get(tags[0])?.region ?? 'middle_lands';
    const female = pool.sex === 'female';
    const ownDrawings = drawingsOf(people).filter(d => tags.length && tags.every(t => t === d.owner));
    // The yeti look of 6 November 2026 is fixed by one approved picture, sent to every yeti job as its subject reference.
    const lookRefs = people === 'yeti' ? [YETI_LOOK] : [];
    const look = LOOK_OVERRIDE[pool.culture] ?? (culture.people === pool.people ? culture.heraldry_and_look?.portrait : null);
    const realms = tags.map(t => realm.get(t)?.name).filter(Boolean);
    for (const [i, m] of pool.members.entries()) {
      const id = m.sprite.replace(/^GFX_zin_portrait_/, '');
      const row = k => pick(k[1], pool.key, i, k[0]);
      const lines = [];
      if (nonHuman) {
        const a = anatomy.peoples[people] ?? anatomy.peoples.unknown;
        const axes = PEOPLE_AXES[people] ?? PEOPLE_AXES.unknown;
        lines.push(`${cap(NOUN[people] ?? NOUN.unknown)} of Aoaz, a non-human being: ${a.features}${PLAIN_PEOPLE[people] ? `; ${PLAIN_PEOPLE[people]}` : ''}.`);
        lines.push(`Not ${a.reject.join(', not ')}; ${anatomy.clause}.`);
        // Ice giants are frost-grey stone; the shared giant axis would give them brown or orange rock (tranche T12).
        const own = [...axes.map((ax, j) => (pool.culture === 'ice_giants' && j === 0 ? 'pale frost-grey stone hide, never brown or orange' : pick(ax, pool.key, i, `ax${j}`))), ...(BARE.has(people) || LONG_LIVED.has(people) ? [] : [row(['age', AGE_PEOPLE]), row(['mark', MARK])])];
        const faceless = ['the_dead', 'spirits', 'tree_people', 'ents', 'mycids'].includes(people);
        // Female non-humans read male unless a hair cue carries the sex (tranches T12 and T17).
        if (female) own.unshift(people === 'yeti' ? 'clearly female, shown by long braided fur at the temples' : 'clearly female, shown by long braided hair, earrings and a softer jaw');
        lines.push(`This individual: ${own.join(', ')}; ${faceless ? '' : `${row(['expr', EXPRESSION])}, `}${row(['angle', ANGLE])}.`);
      } else {
        const skin = row(['skin', SKIN[region] ?? SKIN.middle_lands]);
        lines.push(`A ${female ? 'woman' : 'man'} of Aoaz, ${row(['age', AGE_MEN])}, ${row(['build', BUILD])}, with ${row(['face', FACE])}, ${row(['nose', NOSE])}, ${skin}, ${female ? row(['hair', HAIR_WOMAN]) : row(['beard', BEARD])}, ${row(['mark', MARK])}.`);
        lines.push(`Expression: ${row(['expr', EXPRESSION])}; ${row(['angle', ANGLE])}. A real, imperfect, individual face, not a model face${plain(row)}; ${female ? 'clearly a woman' : 'clearly a man'}.`);
      }
      if (LONG_LIVED.has(people)) lines.push(`Elves age slowly: ${row(['agel', pool.culture === 'gala_court' ? AGE_LONG.slice(0, 3) : AGE_LONG])}, ${row(['mark', MARK])}, ${row(['eplain', ELF_PLAIN])}. ${female ? 'Clearly a woman' : 'Clearly a man, a male elf with a heavy jaw and brow'}, not a model face. Pale to tan skin, never dark.`);
      const cname = (culture.name ?? pool.culture).replace(/^the /i, ''), where = realms.filter(r => !cname.includes(r)).slice(0, 3);
      lines.push(`Culture: the ${cname}${where.length ? ` of ${where.join(', ')}` : ''}${look ? `: ${look.replace(/\.+$/, '')}` : ''}.${BARE.has(people) || pool.culture === 'gala_court' || LOOK_OVERRIDE[pool.culture] ? '' : ` Dressed ${row(['station', STATION])}.`}`);
      if (SCALE[people]) lines.push(SCALE[people]);
      // Worker findings (tranche T03): trees ran their crowns into the top edge and were given collars and mantles.
      if (CROWNED.has(people)) lines.push('No clothing, collar or mantle: bark only. The whole crown and every branch tip stay inside the frame, below the top edge.');
      if (ownDrawings.length) lines.push(`The attached subject references are the owner's drawings of this people (${ownDrawings.map(designOf).join('; ')}): keep their design features, proportions and look, and change only the finish to a painted portrait; draw a new individual, not a copy of the drawn figure.${people === 'yeti' ? ' The colour follows the last reference, not the drawings: pale ash-white fur and calm dark eyes.' : ''}`);
      lines.push(`Close head-and-shoulders portrait: the whole head${nonHuman ? ' (with ears, horns, tusks, crown or helm)' : ''} inside the frame with a clear band of plain background above its highest point (hair, crown, helm, crest or plume), about a tenth of the height, eyes at about 38% of the height, shoulders running off the sides and bottom. ${cap(row(['light', LIGHT]))}. Painterly oil portrait with visible brushwork. No cross, cross-shaped or four-armed ornament, no church vestments, no embroidered bands or panels on robes (K26). No text, no frame, no second figure${SCALE[people] ? ' except the scale cue' : ''}. Not resembling anyone from books, films or games.`);
      jobs.push({
        id, sprite: m.sprite, pool: pool.key, people, culture: pool.culture, sex: pool.sex, tags,
        priority: tags.some(t => FIRST.includes(t)) ? 1 : nonHuman ? 2 : 3,
        out: `art/source/portraits/v5/${people}/${id}.png`,
        references: [...ownDrawings.map(d => ({ path: `${DRAWINGS_DIR}/${d.img}.jpg`, role: 'subject_anchor', drawing: d.img })), ...lookRefs],
        style_refs: styleFor(region),
        idempotency_key: `or20261105-${id}-a`,
        brief: lines.join(' ').replace(/\s+/g, ' ').trim(),
      });
    }
  }
  // The legacy portraits of each people (GFX_zin_portrait_<people>_<sex>_<n>, modules/portraits.mjs), drawn from the gpt-6-astra sheets
  // portraits-<people>.png: the realm portrait database and the mechanic characters without a pool wear them. Each becomes a single
  // picture art/source/portraits/v5/legacy/<people>_<sex>_<n>.png, which modules/art.mjs prefers to the old sheet.
  const LEGACY_REGION = { men: 'middle_lands' };
  for (const people of ['men', 'elves', 'sun_elves', 'giants', 'ents', 'yeti', 'trolls', 'orcs', 'the_dead', 'demons']) {
    for (const [sex, n] of [['male', 1], ['female', 1], ['male', 2], ['female', 2]]) {
      const id = `legacy_${people}_${sex}_${n}`, key = `legacy.${people}`, i = (n - 1) * 2 + (sex === 'female' ? 1 : 0);
      const row = k => pick(k[1], key, i, k[0]), female = sex === 'female', a = anatomy.peoples[people], lines = [];
      if (id === 'legacy_men_male_1') {
        // Many court and council characters of the mechanics wear this one portrait at once, so it is a plain, unremarkable official.
        lines.push('A man of the Middle Lands of Aoaz, about 50, an unremarkable, plain court official: an ordinary tired face, thinning brown hair going grey, clean-shaven, a little heavy at the jaw, no scars or striking marks. Expression: neutral and attentive; head turned a quarter to the left. Dressed in a dark wool coat with a plain high collar and a small chain of office.');
      } else if (people === 'men') {
        lines.push(`A ${female ? 'woman' : 'man'} of the Middle Lands of Aoaz, ${row(['age', AGE_MEN])}, ${row(['build', BUILD])}, with ${row(['face', FACE])}, ${row(['nose', NOSE])}, ${row(['skin', SKIN[LEGACY_REGION.men]])}, ${female ? row(['hair', HAIR_WOMAN]) : row(['beard', BEARD])}, ${row(['mark', MARK])}.`);
        lines.push(`Expression: ${row(['expr', EXPRESSION])}; ${row(['angle', ANGLE])}. A real, imperfect, individual face, not a model face; ${female ? 'clearly a woman' : 'clearly a man'}. Dressed ${row(['station', STATION])}.`);
      } else {
        const axes = PEOPLE_AXES[people], faceless = ['the_dead', 'ents'].includes(people);
        lines.push(`${cap(NOUN[people])} of Aoaz${female ? `, of female form, clearly female, shown by ${people === 'yeti' ? 'long braided fur at the temples' : 'long braided hair or mane'}` : ''}, a non-human being: ${a.features}. Not ${a.reject.join(', not ')}; ${anatomy.clause}.`);
        lines.push(`This individual: ${axes.map((ax, j) => pick(ax, key, i, `ax${j}`)).join(', ')}; ${faceless ? '' : `${row(['expr', EXPRESSION])}, `}${row(['angle', ANGLE])}.`);
        if (LONG_LIVED.has(people)) lines.push(`Elves age slowly: ${row(['agel', AGE_LONG])}. Pale to tan skin, never dark.`);
        if (SCALE[people]) lines.push(SCALE[people]);
      }
      lines.push(`Close head-and-shoulders portrait: the whole head inside the frame with a clear band of plain background above its highest point (hair, crown, helm, crest or plume), about a tenth of the height, eyes at about 38% of the height, shoulders running off the sides and bottom. ${cap(row(['light', LIGHT]))}. Painterly oil portrait with visible brushwork. No cross, cross-shaped or four-armed ornament, no church vestments, no embroidered bands or panels on robes (K26). No text, no frame, no second figure${SCALE[people] ? ' except the scale cue' : ''}. Not resembling anyone from books, films or games.`);
      jobs.push({ id, sprite: `GFX_zin_portrait_${people}_${sex}_${n}`, pool: key, people, culture: null, sex, tags: [], priority: 2, legacy: true, out: `art/source/portraits/v5/legacy/${people}_${sex}_${n}.png`, references: people === 'yeti' ? [YETI_LOOK] : [], style_refs: styleFor('middle_lands'), idempotency_key: `or20261105-${id}-a`, brief: lines.join(' ').replace(/\s+/g, ' ').trim() });
    }
  }
  jobs.sort((a, b) => a.priority - b.priority || a.pool.localeCompare(b.pool, 'en') || a.id.localeCompare(b.id, 'en'));
  for (const j of jobs) if (j.brief.length > 4000) throw new Error(`${j.id}: brief is ${j.brief.length} characters (the limit is 4000)`);
  return jobs;
}

// The pieces of a brief, shared with the additions writer (portrait-additions-jobs.mjs).
export const PARTS = { pick, AGE_MEN, FACE, NOSE, MARK, BEARD, EXPRESSION, ANGLE, LIGHT, STATION, BUILD, SKIN, PEOPLE_AXES, AGE_PEOPLE, NOUN, SCALE, PLAIN_PEOPLE, BARE, LONG_LIVED, styleFor, cap, anatomy, YETI_LOOK, ELF_PLAIN, AGE_LONG, PLAIN };

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const jobs = buildJobs();
  writeFileSync(OUT, JSON.stringify({ schema: 'zin-portrait-redraw-jobs/1', generator: 'tools/content/art/portrait-redraw-jobs.mjs', family: 'leader_portrait', provider: 'chatgpt_login', model: 'gpt-6-luna', feature_slug: 'owner_review_portraits', jobs }, null, 1) + '\n');
  const by = {}; for (const j of jobs) by[j.priority] = (by[j.priority] ?? 0) + 1;
  console.log(JSON.stringify({ jobs: jobs.length, byPriority: by, withDrawings: jobs.filter(j => j.references.length).length }));
}
