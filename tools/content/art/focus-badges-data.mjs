// Writes tools/content/data/focus_badges.json (K159; docs/plans/zin-art/icon_families.md): the frame families of the focus badges, the
// peoples' materials, the bans, and the family of every focus tree branch. The branch rows come from the table the lead accepted
// (docs/plans/zin-art/focus_branch_families.json); SUB adds the sub-branches read by hand before each tree is drawn.
// usage: node tools/content/art/focus-badges-data.mjs   (then: node tools/content/modules/focus_art.mjs plan, and badge-pack)
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const ZIN = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..', '..');
const table = JSON.parse(fs.readFileSync(`${ZIN}/docs/plans/zin-art/focus_branch_families.json`, 'utf8'));
const data = {
  about: 'Focus badges (K159; docs/plans/zin-art/icon_families.md). Written by tools/content/art/focus-badges-data.mjs; do not edit. families: the frame families, each with frame variants that the cells of one sheet take in turn, so no family repeats one plaque. materials: the stuff a people makes the same forms of (men use the family metals). bans: every emblem of our world that no badge may show, written into the style pack and every brief. trees: the family of each branch, keyed by the branch head focus (a focus takes the family of the nearest head up its first-prerequisite chain). Read by tools/content/modules/focus_art.mjs (badge-pack, plan, badge-briefs).',
  look: 'painted dark-fantasy grand-strategy national focus badges, hand-painted in oils and a little worn: deep bevelled frames of aged metal, stone, wood or horn with real depth and shadow, matte rather than polished, rich but not glossy colour, warm light from the upper left',
  // Each family's `round` lists its round outlines (0-based). A family keeps rounds to at most a third of its variants (the lead, 15 November
  // 2026: the owner hated "everything in circles"); focus_badges.test.mjs holds the rule.
  families: {
    war: { name: 'WAR', palette: 'blackened iron and bronze; crimson, steel-blue or rust core', variants: [
      'a kite shield of blackened iron with a bronze rim, two crossed spears behind it jutting out past the rim, small pennants on the spears',
      'a heater shield of blackened iron hung on two crossed lances, their steel heads jutting above its top corners',
      'a heater shield on two crossed notched swords, a battered war-horn hung across its top',
      'a tall pavise shield between two short pennants on poles, a chain looped across its foot',
      // The horned helm over a fan of arrows read as a skull at the game's size and its fletching came back pink (b029, b030).
      'a broad shield of riveted iron plates under a crest of an open-faced iron helm with cheek-guards and a tall white horsehair plume',
      'a tall pointed arch of blackened iron spear-shafts lashed together, a bronze spearhead at its peak and two axes crossed at its foot'], round: [] },
    // No core may be purple, violet, indigo, plum or pink: the sheets are drawn on a magenta key and the cut cannot tell those
    // hues from it (Lerendor b08's plum cushion, 23 November 2026).
    court: { name: 'COURT', palette: 'bright worn gold; deep red, royal blue or deep green core', variants: [
      'a crowned cartouche of gilded scrollwork with curling leaves and a blank gold ribbon across its foot',
      'a high throne-back arch of carved gilded wood, plain round knobs on its two posts and a smooth rounded top with no crest, its seat cushion as the foot',
      'a seal-shield under a small crown, two tasselled cords hanging from its sides',
      'a lozenge flanked by two hanging banners on a gilded bar, a small crown on the bar',
      'an oval mirror-frame of gilded leaves under a coronet of points',
      'a squared gilded panel with corner rosettes and a canopy of drapery above it'], round: [4] },
    old: { name: 'OLD POWERS', palette: 'weathered stone, moss and silver; night-blue or pale green core', variants: [
      'a mossy lintel of two rough standing stones and a capstone, a band of worn silver set into the capstone',
      'a pointed arch of two leaning rough standing stones meeting at the top, ivy and oak leaves growing over them',
      'a squared weathered stone stele with a carved border, oak leaves sprouting at its two upper corners',
      'a weathered stone doorway half sunk in earth, roots growing over its lintel',
      'a carved standing stone slab with a hole through its top, ivy curling around it',
      'a pair of ancient twisted roots arching over a pale stone'], round: [] },
    // No shell in the vaults: a scallop-shell niche over candles and a water bowl reads as a church altar (b046 Olen, 23 November 2026).
    faith: { name: 'FAITH (the House of the First Light, the Deliverer)', palette: 'white dressed stone, pale gold and silver; soft blue or warm cream core', variants: [
      'a deep lamp niche of smooth pale stone with a small hanging oil lamp at its apex and a plain carved stone ring in its vault',
      'a tall pointed arch of pale dressed stone with twelve small brass lamps set along its curve, each with a tiny flame',
      'a tall square lantern of pale gold bars with a flame at its crown',
      'a smooth pale stone alcove with a shelf of candles at its foot and a plain carved stone ring in its vault',
      'a pale stone gable like a shrine front, a row of small silver flames along its two slopes, a pale gold panel at its heart',
      'an arched lamp niche whose small open door shows the flame inside'], round: [] },
    sea: { name: 'TRADE AND SEA', palette: 'tarred rope, weathered bronze and oak; sea-green, teal or ochre core', variants: [
      'a shield-shaped frame of thick knotted tarred ship\'s rope over a bronze rim, an iron anchor across its foot',
      "a ship's carved prow and stern-post rising at either side, a rope slung between them",
      'a merchant\'s cartouche edged with stamped coins, a balance pan hanging at each side',
      'a shield-shaped hull of tarred oak planks bound in bronze, a lantern hook at its top',
      "a trader's strongbox lid with iron straps and a padlock, standing upright as a frame",
      'a squared frame of two crossed oars and a furled sail on its yard, lashed together with rope'], round: [] },
    craft: { name: 'CRAFT AND LAND', palette: 'dark iron, copper and oak; russet or ochre core', variants: [
      'a squared plaque of dark riveted iron with clipped corners, a smith\'s hammer and tongs crossed behind it jutting out at the sides',
      'a pointed gable of two golden wheat and barley sheaves leaning together, bound with twine, with no leaves, fruit or berries',
      'a squared frame of pegged oak beams with riveted copper corner plates, nothing hung from it',
      'a plain iron bar frame bound to an oak beam, a pick and a shovel crossed behind it',
      'a wooden yoke-frame with a plough share hung below it',
      "a squared arch of cut stone blocks with a mason's mallet and chisel crossed behind"], round: [] },
    lore: { name: 'LORE', palette: 'silver, ivory and old vellum; deep blue, night-blue or slate-teal core', variants: [
      'the blank pages of an open book fanned wide like wings behind a pointed arch of twisted silver wire set with one clear crystal',
      'a tall scroll unrolled upright as the frame, its top and bottom ends curling forward, a plain wax seal at its foot',
      'a tall carved ivory lectern frame set with three crystals, a quill crossed behind it',
      'a stack of closed books as the foot of an arched reading frame of carved ivory'], round: [] },
    dark: { name: 'DARK POWERS', palette: 'blackened iron, old bone and verdigris; sickly pale green or ember-red core', variants: [
      'a spiked arch of blackened iron thorns bound with old bone, shaped like a broken crown, chains hanging from its corners',
      'a tall pointed gate of grave-iron bars with hanging chains and a cracked bone clasp at its foot',
      'a jagged shard-frame of black glass and iron spikes',
      'a barrow doorway of black stones with a bone lintel and grave-moss'], round: [] },
    far: { name: 'FAR ROADS', palette: 'pale horn, weathered leather and frost-silver; ice-blue or sand-gold core', variants: [
      'a wide crest of two great curved pale horns above a worn leather strap, a small round brass boss at the top',
      'two crossed walking staffs with a net of travelling cord strung between them, a small lantern hanging at one side',
      'a weathered leather saddlebag flap as a frame, brass buckles at its foot, a walking staff behind it',
      'a sand-scoured arch of bone tied with cloth strips, a small round brass boss set into its keystone'], round: [] },
  },
  materials: {
    men: '',
    // No living foliage: the model fills living branches and vines with purple berries whatever the brief says (b029, b039, gala
    // b04 and b07 v2 of 23 November 2026); leaves carved in the wood cannot fruit.
    elves: 'pale silver-grey grown wood, smooth and flowing, carved in low relief with oak and beech leaves',
    sun_elves: 'gold leaf on pale polished stone, carved in low relief with long slender leaves',
    dwarves: 'massive carved dark stone blocks with gold inlay and gold rivets',
    dwarf_goblins: 'rough dark stone and crude brass rivets',
    giants: 'rough-hewn grey boulders and lashed tree trunks',
    tiruun: 'rough-hewn grey boulders and lashed tree trunks',
    groonar: 'rough-hewn grey boulders and lashed tree trunks',
    orcs: 'crude black iron and bone, lashed with hide',
    goblins: 'crude black iron, scrap brass and bone, lashed with hide',
    the_dead: 'bone and grave-iron, cold and unrotting',
    demons: 'ember-cracked black glass and scorched iron',
    devils: 'ember-cracked black glass and scorched iron',
    trolls: 'rough timber and boulders lashed with rope',
    yeti: 'blue ice and white fur bound with sinew',
    ents: 'living bark and moss',
    tree_people: 'living bark and moss',
    small_folk: 'plain carved wood and copper',
    gnomes: 'polished brass and small carved gemstones',
    mycids: 'pale mushroom flesh and spore-dusted bark',
    dark_elves: 'black stone and dark silver with pale crystals',
    // The new realms' peoples (docs/lore/vault/04 - Peoples/Peoples of the New Realms (proposed).md).
    kuthar: 'grey barrow-stone and tarnished old gold, cold and still',
    nyelith: 'pale salt-grey stone, bleached driftwood and faded silver, still and colourless',
    taxum: 'plain grey stone and dark bound leather with dull brass corners',
    chalgwyn: 'mossy river stones and pale carved wood, wet with spring water',
    arcanists: 'fired red-brown clay with plain pressed patterns, bound with dark iron bands',
  },
  bans: [
    'a harp on any field', 'bunches of grapes or purple berries (purple cannot be cut from the magenta key)', 'a triskelion or triple spiral', 'a fleur-de-lis, even as a finial or crest on a frame', 'a scallop or fan shell, even as a crest or ornament on a frame (b050, b062 and b045: the sea and court frames grew scallop crests)', 'a ring of small stars or tokens on a blue field (a real flag)', 'a raised fist', 'a red disc on a white flag or pennant (a real flag)', 'a ship\'s spoked steering wheel (ships steer by tiller or steering-oar)', 'a Greek temple front of columns and a pediment', 'a hotel desk bell', 'a fisherman\'s yellow oilskin or sou\'wester','a cross of any form', 'a crescent with a star', 'an eagle displayed or a double-headed eagle',
    'a lion rampant on a shield', 'a shamrock', 'a thistle', 'a maple leaf', 'a hexagram', 'a pentagram', 'a hammer and sickle',
    'a rising sun with rays as a flag', 'any real flag', 'a church gable or spire', 'a skull emblem',
    'text, letters, numbers, runes or writing of any kind, even on ribbons, pages or banners'],
  // A focus whose own subject belongs to another family takes that family whatever its branch (the lead's lesson of 15 November 2026,
  // K195: coin is not the sea; a treasury, a ledger or a bank is the court's, a forge or a mine the craft's). Matched on the focus key
  // and name by focus_art.mjs focusFamilies; the first rule that matches wins.
  subjectFamilies: [
    // Whole words only: "quarrel", "forgets" and "famine" must not match.
    { family: 'court', match: '\\b(treasur\\w*|ledgers?|bankers?|exchequer|audit\\w*|coffers?|tax|taxes|mint|tribute)\\b' },
    { family: 'craft', match: '\\b(forges?|anvils?|foundr\\w*|smiths?|smithies|mines?|mining|quarry|quarries|timber|lumber|sawmills?|kilns?|workshops?|ironworks)\\b' },
  ],
  trees: {},
};
// Sub-branches read by hand from the focus names, sheet by sheet before a tree is drawn: a nearer head wins over its branch, so a deep
// branch that turns to another theme takes that theme's frames from there down (K159 rule: every row is read again before its sheet).
const SUB = {
  aenor: {
    the_golden_court: 'court', the_loyal_clergy: 'faith', the_kings_war: 'war', golden_king_reborn: 'court', buy_the_captains: 'war', treasury_of_war: 'war',
    royal_foundries: 'craft', kingdoms_armouries: 'craft', universities: 'lore', common_army: 'war', common_defence: 'war',
    scholars_of_the_cause: 'lore', honorary_crowns: 'court', the_kings_tasters: 'court',
    king_without_a_house: 'far', son_of_ein: 'court', call_the_free_peoples: 'war', light_of_glo: 'old', dragon_banner: 'war', men_of_selen: 'war',
    no_crown_by_force: 'court', retake_parim: 'war', the_people_choose: 'court',
    abandoned_throne: 'court', open_temple_vaults: 'faith', send_for_the_stranger: 'far', treaties_not_conquest: 'court', the_fourth_age_ends: 'lore',
  },
};
// A tree whose hand-read sub-branches name focuses its rebuilt design no longer has (Aenor's rework, answer 309) keeps the row already in
// focus_badges.json, written when its badges were planned, instead of failing the whole run.
const PRIOR = fs.existsSync(`${ZIN}/tools/content/data/focus_badges.json`) ? JSON.parse(fs.readFileSync(`${ZIN}/tools/content/data/focus_badges.json`, 'utf8')) : { trees: {} };
for (const t of table.trees) {
  try {
  const heads = t.branches.map(b => b.head), fam = Object.fromEntries(t.branches.map(b => [b.head, b.family]));
  const sub = SUB[t.tree] ?? {};
  if (Object.keys(sub).length) {
    // each sub-head goes right after its nearest listed ancestor head (after that head's earlier sub-heads), so its cells sit beside its branch
    const d = JSON.parse(fs.readFileSync(`${ZIN}/docs/design/focus/${t.tree}.json`, 'utf8')), by = new Map(d.focuses.map(f => [f.key, f]));
    const after = new Map();
    for (const f of d.focuses) {
      if (!(f.key in sub)) continue;
      if (!by.has(f.key)) throw new Error(`${t.tree}: no focus ${f.key}`);
      if (heads.includes(f.key)) { fam[f.key] = sub[f.key]; continue; }
      let c = by.get(f.prerequisite?.[0]?.[0]), anc = null;
      for (let n = 0; c && n < 200 && !anc; n++) { if (heads.includes(c.key)) anc = c.key; else c = by.get(c.prerequisite?.[0]?.[0]); }
      const at = anc === null ? 0 : heads.indexOf(anc) + 1 + (after.get(anc) ?? 0);
      heads.splice(at, 0, f.key); fam[f.key] = sub[f.key];
      if (anc !== null) after.set(anc, (after.get(anc) ?? 0) + 1);
    }
    for (const k of Object.keys(sub)) if (!by.has(k)) throw new Error(`${t.tree}: no focus ${k}`);
  }
  const branches = {}; for (const h of heads) branches[h] = fam[h];
  data.trees[t.tree] = { people: t.people.split(', ').filter(p => p && p !== '?'), branches };
  } catch (e) {
    if (!/: no focus /.test(e.message) || !PRIOR.trees[t.tree]) throw e;
    console.log(`${t.tree}: kept the row of focus_badges.json (${e.message})`);
    data.trees[t.tree] = PRIOR.trees[t.tree];
  }
}
// tools/content/assets_bulk/plan_unsheeted_focus.mjs adds the creature trees' materials and tree rows (peoples this table does not
// list) to the same file: keep every material and tree it wrote that this table does not define, so a rerun never drops them.
const OUT = `${ZIN}/tools/content/data/focus_badges.json`;
if (fs.existsSync(OUT)) {
  const prior = JSON.parse(fs.readFileSync(OUT, 'utf8'));
  for (const [k, v] of Object.entries(prior.materials ?? {})) if (!(k in data.materials)) data.materials[k] = v;
  for (const [k, v] of Object.entries(prior.trees ?? {})) if (!(k in data.trees)) data.trees[k] = v;
}
fs.writeFileSync(OUT, JSON.stringify(data, null, 1) + '\n');
console.log(Object.keys(data.trees).length, 'trees');
