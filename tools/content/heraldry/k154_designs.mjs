// K154 banners (owner, 14 November 2026: the flags were too simple and too often the realm's land, sea or weather; K158, 15 November
// 2026: Aenor's appliqué surface is the drawing standard). The lead's rules for the bulk redraw (15 November 2026): a new banner goes in
// only if it is at least as striking as the one it replaces, and a current flag that passes the land test is kept and at most enriched;
// the main charge is one a host would carry, a tool or vessel only ever a second element; every banner has a band or border in its
// people's own pattern; no real-world devices; Aen's label only where the row's history needs it. The rows, the verdicts and what each
// banner remembers are in docs/plans/flags_k154/design_rows.md.
//
// Each realm record listed in K154_OVERRIDES takes its banner from here, read after K155 and before the sign, K68 and K65 rows
// (build_heraldry.mjs). Each roster addition listed in K154_ADAPT takes the device text here in place of its sign's device
// (additions_designs.mjs); the sign itself is not changed. A row is added only when its drawn banner is installed, so that the design
// hash and the tracked flag preview change together.
const charge = (key, n, name, cls, meaning) => [`k154_${key}${n === 1 ? '' : `_${n}`}`, { id: `k154_${key}${n === 1 ? '' : `_${n}`}`, name, meaning: meaning ?? `${name}, drawn as one bold appliquéd emblem`, class: cls }];

export const K154_CHARGES = Object.fromEntries([
  charge('bloody_forest', 1, 'stretched raid-hide on its antler-bone frame, painted with a single red drop', 'token', 'the raid-hide the war-chiefs carry so that the clan\'s dead go with them, painted with the leaf-and-drop the mothers cut when a name is tied'),
  charge('bloody_forest', 2, 'cord hanging from the frame with three knots', 'token', 'the three clans and the blood-price, a knot tied for the dead into the killer\'s clan cord'),
  charge('burrikkrit', 1, 'shuttered iron lantern with one shutter open on its light', 'token', 'the first warband\'s lantern, relit from its own flame at every king\'s death'),
  charge('burrikkrit', 2, 'small crude crown of bent iron above the lantern', 'crown', 'the hobgoblin king\'s crown, which every warren under him bears'),
  charge('klungori_guard', 1, 'goblin war-helm hung from a ring', 'token', 'the warren-boss\'s helm from the Tunnel Fight of 4A 887, hung on the Accord tower when the lamp was relit'),
  charge('kunhrim', 1, 'dwarf king\'s circlet of sharp pointed tines', 'crown', 'the Deep King\'s circlet, whose last command let the sea into the deep roads'),
  charge('kunhrim', 2, 'closed squared door set in the base under a gold lintel', 'token', 'the Sea-Door sealed in 1A 1660 at the head of the old Stone Road, which no dwarf of the massif may touch'),
  charge('orohaf', 2, 'five roundels in a row', 'token', 'the five houses of the isle, whose queen is chosen at the turn of the tide'),
  // the Middle Lands, second turn (the lead's verdicts of 15 November 2026)
  charge('lerendor', 1, 'two different crowns side by side, one with prow-shaped points and one with jagged ice points, their bands joined by a ring', 'crown', 'the strait crown of House Sonarvik and the ice-crown of House Heskdal, set on one head by the wedding of 4A 411'),
  charge('aenor_forest', 1, 'strung longbow with an arrow nocked and pointing down into the base line', 'weapon', 'the boundary Selen\'s rangers keep and do not cross'),
  charge('aenor_forest', 2, 'small clay water jar on the base', 'token', 'the water Selen\'s rangers leave at the forest\'s edge in dry summers'),
  charge('hirolon', 1, 'giant\'s hand raising a squared stone with one notch cut in its face', 'token', 'the first stone of the Eldest Cairn, carried out of the last broken dike on the Night of the Sea with the Moot\'s tally-notch'),
  charge('dunelaeth', 1, 'open hand raised, its inner face outward, holding one beech leaf upright', 'token', 'the Staying: the household sent Herrodon\'s envoy home with a single leaf instead of an answer'),
  charge('selen', 1, 'three arrows bound with a withy, points down', 'weapon', 'the three bands and moot-leagues bound as one; the war banner shows the points up when the Host musters'),
  charge('magical_forest', 1, 'seven small house-signs in a ring: a bell, a key, a cup, a bridge-span, a quill, a spindle and a small house with a lit window', 'token', 'the elected council of seven equal houses'),
  charge('magical_forest', 2, 'fallen bough laid level', 'token', 'the bough the oldest grove let fall at the First Listening'),
  charge('kilinti', 1, 'felling axe laid level, its blade bound shut with a cord', 'weapon', 'the Timber Bargain of 1A 77: the kingdom may have every tree that falls and none that stands'),
  charge('kilinti', 2, 'fallen bough laid level', 'token', 'the bough the eldest oak let fall before Aen\'s envoy'),
  charge('hunhun', 2, 'empty saddle with its stirrups hanging empty, on the mare\'s back', 'token', 'the saddle the banner-mare was buried under, on which the Horse-Oath was sworn at midsummer of 1A 9'),
]);

export const K154_OVERRIDES = {
  orohaf: {
    primary: ['five_point_lamp_crown', 'lamp gold', 1], secondary: ['k154_orohaf_2', 'foam white'], noCrown: true,
    division: 'per_fess', field: ['sea grey', 'deep sea'], on: null, borrow: ['lake_aenoran:five_point_lamp_crown', 'lake_aenoran:lamp gold'],
    form_note: 'The lamp-crown sits large across the division and the five roundels stand in a row on the deep half.',
    meaning: 'The isle is a land of the crown under Aenor\'s lamp-crown, and its five houses choose their queen at the turn of the tide, as the Water clan\'s eldest woman steered the last boat on the Night of the Sea.',
  },
  bloody_forest: {
    primary: ['k154_bloody_forest', 'antler bone', 1], secondary: ['k154_bloody_forest_2', 'deep bark'], noCrown: true,
    division: 'bordure', field: ['redbark', 'antler bone'], on: null,
    form_note: 'An antler-bone border with a nebuly inner edge, the cord-line of the Old Knots that every Orran banner draws.',
    meaning: 'The clans carry their dead with them on the raid-hide, and every blood-price is a knot in the cord: the Wolf, the Bear and the Raven bound into one.',
  },
  burrikkrit: {
    primary: ['k154_burrikkrit', 'salvage gold', 1], secondary: ['k154_burrikkrit_2', 'salvage gold'], noCrown: true,
    division: 'base', field: ['pit black', 'deep moss'], on: null,
    form_note: 'A deep moss base cut potenty, the warren in section.',
    meaning: 'The hobgoblin kings hold the throne by holding the lantern of the first warband, over which the Lamp Truce of 4A 96 was sworn.',
  },
  klungori_guard: {
    primary: ['k154_klungori_guard', 'granite', 1], secondary: null, noCrown: true,
    division: 'plain', field: ['pass gold'], on: null,
    form_note: 'The helm hangs from its ring under Aen\'s label in charter blue, within a narrow border.',
    meaning: 'The Unbinding\'s last company swore not to disband until the last of the Order\'s creatures leaves the range, and hung the warren-boss\'s helm on the Accord tower when the lamp was relit.',
  },
  kunhrim: {
    primary: ['k154_kunhrim', 'lamp white', 1], secondary: ['k154_kunhrim_2', 'anvil gold'],
    division: 'base', field: ['delving black', 'stone grey'], on: null,
    form_note: 'A stone grey base cut dovetailed, the dwarven line, with the sealed door set in it.',
    meaning: 'Kunhrim carried out the Deep King\'s last command and let the sea into the deep roads, and keeps the Sea-Door sealed at the head of the old road.',
  },
  // the Middle Lands, second turn (the lead's verdicts of 15 November 2026)
  lerendor: {
    primary: ['k154_lerendor', 'clasp gold', 1], secondary: null,
    division: 'per_pale', field: ['strait blue', 'Leren silver'],
    form_note: 'The silver prow-crown stands on the strait-blue half and the blue ice-crown on the silver half, joined by one small gold ring; a row of salt-white pearls runs along the base.',
    meaning: 'The strait kingdom and Lerendor\'s North wear one crown since the wedding of 4A 411, and the sea keeps only the pearl band.',
  },
  aenor_forest: {
    primary: ['k154_aenor_forest', 'root brown', 1], secondary: ['k154_aenor_forest_2', 'root brown'], noCrown: true,
    division: 'base', field: ['dew silver', 'stand green'],
    form_note: 'A dew-silver border whose inner edge is knotted like root-work, the Baelim people\'s gnarled line.',
    meaning: 'Selen\'s rangers keep the forest\'s edge and leave water at it in dry summers, the law of the boundary since 2A 1121.',
  },
  hirolon: {
    primary: ['k154_hirolon', 'stone', 1], secondary: null, noCrown: true,
    division: 'base', field: ['cairn brown', 'deep earth'],
    form_note: 'An arched base with a band of scales along it.',
    meaning: 'Every later stone of the Eldest Cairn rests on the first, carried out of the last broken dike with the Moot\'s tally-notch.',
  },
  dunelaeth: {
    primary: ['k154_dunelaeth', 'old silver', 1], secondary: null, noCrown: true,
    division: 'base', field: ['dusk', 'kingdom green'],
    form_note: 'The base drawn as three low grave-mounds with engrailed edges, a chain band along the foot.',
    meaning: 'The household would not leave its dead under the grave-beeches and answered Herrodon\'s envoy with a single leaf.',
  },
  selen: {
    primary: ['k154_selen', 'birch white', 1], secondary: null, noCrown: true,
    division: 'plain', field: ['wood green'],
    meaning: 'The three bands and moot-leagues of Selen are bound as one; when the Host musters, the arrows point up.',
  },
  magical_forest: {
    primary: ['k154_magical_forest', 'elven silver', 1], secondary: ['k154_magical_forest_2', 'moon white'], noCrown: true,
    division: 'plain', field: ['deep wood'],
    form_note: 'A border of silver interlaced tracery, the craft of the silver bridges.',
    meaning: 'Seven equal houses keep the council and its book of precedents, and a house speaks only while it holds a bough the grove has let fall.',
  },
  kilinti: {
    primary: ['k154_kilinti', 'bark umber', 1], secondary: ['k154_kilinti_2', 'deep grove'], noCrown: true,
    division: 'base', field: ['sap amber', 'ent green'],
    form_note: 'A rooted base and a narrow gold border.',
    meaning: 'The ents\' answer became law in 1A 77: the kingdom may have every tree that falls and none that stands.',
  },
  hunhun: {
    primary: ['mare_courant', 'steppe red', 1], secondary: ['k154_hunhun_2', 'steppe gold'], noCrown: true,
    form_note: 'The current banner-mare, now with her empty saddle on her back.',
    meaning: 'The banner-mare of the War of Men\'s last battle lies under her empty saddle, on which the Horse-Oath was sworn.',
  },
  kingson: {
    primary: ['vigil_flame', 'pass gold', 1], secondary: null, noCrown: true,
    form_note: 'The current ember crest, now gripped at its foot by small dark iron tongs, the ember carried from hearth to hearth.',
    meaning: 'One live ember was carried in iron tongs from hearth to hearth for nearly twelve centuries, until it opened the forts in 3A 1244.',
  },
  cursed_lands: {
    primary: ['sign_cursed_lands', 'undyed wool', 1], secondary: null, noCrown: true,
    form_note: 'The base\'s upper edge looped like a cord drawn through loops; a second knot, small and cord red, lower on the cord.',
    meaning: 'The black knot for the Night of the Sea was the last tie of the Moot of Mothers; the red knot is the downs soured in 3A 744.',
  },
};

// Roster additions: [device, why the banner departs from the sign's own device].
export const K154_ADAPT = {
  ARO: ['A white grave-slab standing upright, cracked across its face, with a gold ear of barley rising through the crack, under Aen\'s label in pale gold, within a lamp-gold charter border, on lake blue', 'K154: the slab carries the find of the first sowing; the ear alone was a plant'],
  BEK: ['A black pick laid across a white closed eye drawn as one heavy curved lid, over a delving-brown base cut in dovetails with three white reckoning-notches, on lamp white', 'K154 and RECONCILE 8: the clan\'s reckoning beneath the sign; the pick across the closed eye for the thing below that is not named (middle_lands.md section 8), no powder at the start'],
  HRN: ['A round war-drum of pale hide laced to its rim with a black raven painted on its head and a knotted gold cord hanging below, within a gold border with a nebuly inner edge, on bark red', 'K154: the cords of the Tying and the Orran border are added to the drum'],
  KRR: ['A broad square-cornered spiral path in stone white entering through a gap in a coin-tan border and winding in to a gold coin at its heart, on sour brown', 'K154: the spiral is joined to the border so that the way in reads as part of the banner'],
  // the Middle Lands, second turn (the lead's verdicts of 15 November 2026)
  NRV: ['A silver carved gable-beast\'s head with a long neck and open jaws, two small carrying-poles beneath it, within a silver border set with pegs, on old-forest green', 'K154: the moving halls; the leaning pine was the land'],
  OTR: ['An open hand holding up a white egg on a broad grey pale, a small iron rudder-pin in base, within a grey running-stitch border, on storm purple', 'K154: the spring egg; the rudder was the sea'],
  SKO: ['A bone war-cleaver standing upright on a peat base cut raguly, an empty ochre pouch hung from its haft on a cord, on hide brown', 'K154: the unpaid wage; the horned cairn was the high pasture'],
  VAE: ['A long sea-green wrecker\'s knife upright with its point down over a small corded sand bale, a chain band along the base, on deep sea-blue', 'K154: the pilot\'s price or the knife; the conch was the sea'],
  DLD: ['An open square door with warm light within on gold steps, a small red cup on the steps, within a notched gold border, on holt green', 'K154: the found-tithe; a round door in a hill is another work\'s emblem'],
  NOH: ['A spear planted upright with a long white tail bound below its red-bound head, a small cream saddle in a green square at the upper hoist, the base cut in gold steps, on dry-grass tan', 'K154: the Hunhun grant in canton and the steppe band'],
  ETZ: ['A bone-white standing stone bound with red cords, a red cord knot of three loops in the upper hoist, on reed straw over bog green, with a hem of small bone beads', 'K154: the covens\' stone where the flood stopped; the heron was the land'],
  // Eilaar (K178, the lead's word of 15 November 2026): House Heskdal's ice-crown, the crown that left the Leren union in 4A 1698.
  ELR: ['House Heskdal\'s broad ice-crown with tall jagged uneven points standing alone, in strait blue edged in clasp gold, the younger sceptre of the union in gold laid in bend behind it, within a slate-grey border notched with mast-tally marks, on Leren silver', 'K178: the crown that left the union; the sign\'s gate of two stones read as a letter and its upright sceptre as a thin rod'],
};
