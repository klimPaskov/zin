// The politics input of the drawn-map import: the 156 realms of the roster as the `realms` of the map tool's workspace
// form of `create_world.countries` (map tool ADR 0069, request ZR-8), in world pixels of the 5,120 x 2,560 frame.
//
//   node tools/politics/realm_seeds.mjs            build, validate and print the summary; writes nothing
//   node tools/politics/realm_seeds.mjs --write    also write tools/politics/data/realm_seeds.json, realm_seeds_report.json
//                                                  and create_world_call.json (the preview call with the countries)
//   node tools/politics/realm_seeds.mjs --check    validate the committed realm_seeds.json against the land and the rules
//   node tools/politics/realm_seeds.mjs --schema   validate create_world_call.json against the tool's published
//                                                  map-operation schema (origin/main, read-only, the tool's own Ajv)
//   --no-drawing                                   build on the model's land alone (the private drawing is absent)
//
// What it does, in order (every step is deterministic; ties break by roster order, then reading order):
//   1 capitals   A realm whose roster capital names a site of the import's geography model takes that site's point. A
//                realm without a site takes the anchor of CAPITAL_ANCHORS: a drawn label read off the owner's drawing in
//                the world frame, a model feature (pass, river end, range, lake, strait end) or a model area (the pole of
//                a forest, plain, ice field or desert the roster names as the realm's land). A realm with neither falls
//                back to its old capital: the old map's capital state centre, moved by the displacement field of the
//                realms whose capitals are sites (old frame to new frame, per roster region). Every point then snaps to
//                the nearest pixel of the land the import reads from the drawing (world_inputs.mjs), PLACE.marginPx
//                inside its coast and PLACE.edgeClearPx inside the frame edge, outside other realms' claims, the unowned
//                area and its own exclusions, and at least PLACE.minSeparationPx from every other realm's points; the
//                snap distance is reported. A site that already stands on that land keeps its exact point.
//   2 seeds      SEED_ANCHORS adds the separate lands the roster or the dossiers name; then every old state of a realm
//                whose projected centre falls on a landmass the realm does not yet stand on, within
//                PLACE.seedMaxFromCapitalPx of its capital, adds one seed there, unless that landmass holds another
//                realm's point (one-owner islands keep one realm) or another realm has more old states on it.
//   3 claims     CLAIMS: lands, model areas or bands along ranges the canon gives to one realm.
//   4 exclusions BARRIERS: the canon lands of one region that the realms of a neighbouring region on the same
//                landmass must not grow into (the far side of the Great Wall belt, the lands north and south of the
//                Zilin marches, the two sides of the Cold Lands neck, the East and South Lands beyond Olen's lowland,
//                the Sun Desert west of the Hardtmuth chain). A contested strip between the two sides stays free.
//   5 unowned    WILD_LANDS: the wild lands the dossiers name, where the model places them and no realm's point lies;
//                where one meets a realm's claim the claim wins (a claim is the roster's or the canon's fixed land, a
//                wild land the dossier's proposal) and the wild land keeps WILD.claimClearancePx from it.
//   6 weights    WEIGHT: target states (the roster's stated extent, else the realm's state count on the old map) over
//                WEIGHT.statesPerUnit, clamped to the tool's 0.05 to 100.
//   7 borders    NATURAL_BORDERS: one-sided exclusion bands along the rivers and ranges the canon names between two
//                realms, where the line lies between their seats.
//   8 subjects   the roster's subject relations go to the report only (the tool's realm object has no overlord).
//   1b labels    with the drawing surface present (map rebuild M7): a realm the drawing labels (its name or its
//                capital's name, written as a region, land, city, island or a named forest, desert or hills:
//                drawnLabelPoints) stands where the
//                drawing puts it: a capital farther than LABEL.moveCapitalPx from every label of the realm (its own or
//                a former land's) moves onto its own nearest label (snapped as above); otherwise the own label, and the
//                labels of its former lands (formerLabels), within LABEL.sourceMaxPx become sources of the realm's
//                territory, so the realm covers its drawn regions.
//   9 territory  with the drawing surface present (map rebuild M7): every realm's land is grown over the drawn terrain
//                (realm_territory.mjs: ranges, rivers, lakes and the edges of drawn colour regions cost more to cross;
//                claims fixed, exclusions and wild lands closed, weights balanced towards the target states) and sent
//                as its claim, so borders follow the drawing and every realm is one piece on each of its lands; the
//                exclusions then have done their work and are not sent.
// Output is in the tool's schema (points as { x, y }, no connectedMainland), validated by countries_validator.mjs
// before anything is written; --schema checks the written create_world call against the tool's published schema.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { FRAME, pointInPolygons, circleRing, components, outlines, bandMask, fillRings, erodeBox, dilateBox, ringArea } from './geometry.mjs';
import { loadWorld, toPx, ZONE_GRID, PATHS, ZIN, SURFACE_EDGE } from './world_inputs.mjs';
import { validateCountries, validateSubjects, RULES } from './countries_validator.mjs';
import { cellClasses, stepCost, growTerritories, race, tidy, onePiecePerLand, slitMask, cellOf, valueNoise, TERRAIN, BALANCE } from './realm_territory.mjs';
import { isLandClass as SURFACE_LAND, drawnLabelPoints, STRATEGIC_RANGES, CLOSED_WATERS } from '../content/geography/drawing_surface.mjs';
import { OUT as DRAWN_REGIONS, MASK as DRAWN_REGION_MASK } from './drawn_regions.mjs';
import { regionRealms, drawnSeat, drawnSeatRows } from '../migrations/roster_additions.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
export const OUT = Object.freeze({ seeds: path.join(here, 'data/realm_seeds.json'), report: path.join(here, 'data/realm_seeds_report.json'), call: path.join(here, 'data/create_world_call.json') });
export const PREVIEW_CALL = 'tools/content/data/geography/import/palette_call.json'; // the palette route of the map rebuild (drawing_surface.mjs)
export const DEFAULT_TOOL = process.env.HOI4_AGENT_TOOLS_DIR ?? 'C:/Users/klimp/Documents/Projects/hoi4-agent-tools';

// ---------------------------------------------------------------------------------------------------- tuning
export const PLACE = Object.freeze({
  // a point stands this far inside the coast of both readings of the land; the coast the map write generates moves by
  // up to about ten pixels from the drawing's (31 October 2026: Vindael's seat fell in the water at 3 px; Drak's needs its own anchor)
  marginPx: 8,
  minSeparationPx: 20, // points of two realms at least this far apart (about one province of the import)
  snapReachPx: 220, // how far a point may move to reach acceptable land
  seedSnapReachPx: 40, // how far an old state's centre may move to reach a land
  seedMaxFromCapitalPx: 320, // an old state projected farther than this from the realm's capital adds no seed
  seedMinLandPx: 400, // an old state adds a seed only on a model land of at least this many pixels (about one province)
  validatorMinSeparationPx: 12, // below this the validator warns that two realms' points may share a province
  edgeInPx: 24, // an anchor on an area's or land's edge (ADDITION_ANCHORS side) stands this far inside it
  // a generated point keeps this far from the frame edge: clear of the map write's impassable wall at the east and west
  // seam (48 px, world_inputs.mjs SURFACE_EDGE; no city or capital in the wall) and a province's depth from the north
  // and south edges, where the drawn land runs off the frame
  edgeClearPx: Object.freeze({ x: 72, y: 16 }),
});
/** Drawn labels that place a realm (map rebuild M7): the label kinds read as a realm's place, and how far a capital may
 * stand from its realm's label before it moves onto it. */
export const LABEL = Object.freeze({ kinds: Object.freeze(['region', 'land_region', 'city', 'city_or_locality', 'island']), ownKinds: Object.freeze(['forest', 'desert', 'hills', 'uplands', 'grassland', 'swamp']), moveCapitalPx: 150, sourceMaxPx: 250 });
const labelKey = t => t.normalize('NFD').replace(/[\u0300-\u036f]/gu, '').toLowerCase().replace(/[^a-z]/gu, '');
/** Addition seats (map rebuild M11): how far an island seat looks for a free drawn island and the safe pixels it needs,
 * how near another realm's point makes a drawn region crowded (two point discs, TERRITORY.pointClearPx), and the scan
 * stride in pixels. */
export const SEAT = Object.freeze({ isleReachPx: 160, isleMinSafePx: 40, crowdPx: 64, strideCells: 2 });
export const FIELD = Object.freeze({
  sigmaPx: 160, // Gaussian reach of one capital-site anchor in the old-to-new displacement field
  priorWeight: 0.15, // weight of the region's mean displacement where no anchor is near
});
export const WEIGHT = Object.freeze({ statesPerUnit: 4, min: 0.05, max: 100, decimals: 2, populationPerState: 250000 });
export const POLYGON = Object.freeze({ tolPx: 2, minAreaPx: 64, bandMinRadiusPx: 12 });
export const WILD = Object.freeze({
  claimClearancePx: 8, // a wild land keeps this far from any realm's claim (the claim wins where they meet)
  landCoverPx: 8, // a wild land that is a whole model island grows this far so its outline covers the drawn coast
});
export const COUNTRIES_OPTIONS = Object.freeze({
  islands: 'one-owner',
  islandsReason: 'Every drawn island in the dossiers belongs to one realm or is a named wild place; the approved layout of 17 October 2026 gives each small island one owner (docs/generation/assumptions.md, "a small island has one owner"). With one-owner a landmass no seed is on goes whole to the first realm that reaches it over the sea (ADR 0060).',
  // not part of the released schema (4.5.0: the countries object is strict); kept here as the intended rule
  connectedMainlandNotSent: 'The tool\'s schema has no connectedMainland key. The intended rule stands: every mainland realm is one connected piece in the approved layout (docs/generation/assumptions.md, "Every mainland country is one connected piece; island possessions are allowed"); the territory service joins a realm\'s seeds on its capital\'s landmass by a corridor (ADR 0060). Check the preview for split realms.',
  subjectsNotSent: 'The tool\'s realm object has no overlord key (ADR 0069 leaves subjects grown inside an overlord out); the 19 subject relations are the mod\'s own (its build writes them into the country histories) and are listed in this report under subjects.',
});

// ---------------------------------------------------------------------------------------------------- canon tables
// Roster region -> the repaired model's region zones that lie in it (used only to report a capital that stands in
// another region's zone; the zones are coarse and never decide a placement).
export const REGION_ZONES = Object.freeze({
  middle_lands: ['middle_lands', 'aenor_isle'], north_lands: ['north_lands'], cold_lands: ['cold_lands', 'windwaith'], west_lands: ['west_lands'],
  dark_lands: ['dark_lands'], ember_lands: ['ember_lands', 'nether'], east_lands: ['east_lands'], south_lands: ['south_lands'],
  islands_of_the_south: ['islands_south'], tritons_islands: ['tritons_islands'], lands_of_the_sun: ['lands_sun'], magical_lands: ['magical_lands'], zols_mistake: ['zols_mistake'],
});

// Capitals of the realms whose roster capital has no site. `at` is a world pixel read off the owner's drawing (the
// registered sheets warped into the world frame, the import's own reading) where the drawing labels the realm or its
// town (or, with `method: 'dossier text'`, a point chosen from the dossier's description where the drawing has no
// label); `feature` names a model feature; `area` a model area whose pole is used; `land` a model land (its pole or
// its western headland); `old: true` the projected old capital.
// Every entry is a proposal (the dossiers mark these seats P) unless `status` says otherwise.
export const CAPITAL_ANCHORS = Object.freeze({
  // Middle Lands (docs/lore/regions/middle_lands.md 2, 10, 11)
  KLU: { feature: 'pass_south_gate', offset: [-36, -4], basis: 'Hungohon, the garrison town at the western foot of the South Pass (middle_lands.md 10, 11).' },
  NOL: { old: true, basis: 'Saelori, the crossing of the south-eastern roads; the old map\'s Noleksun seat (middle_lands.md 10).' },
  FRE: { old: true, basis: 'Hordorton, a spring where the lake road meets the south road; the old map\'s Freshon seat (middle_lands.md 10).' },
  // Lakeside sites moved onto the dry land of the same seat (the site stands 8 to 9 px from the lake shore on the import, so the seat
  // takes the nearest point 31 px from the water that the realm owns).
  HNH: { at: [3193, 1585], overridesSite: true, basis: 'Ulrono, the moot-ground of the Hunhun Downs (site_hunhun): the site stands 9 px from the Great Lake shore, so the seat moves 40 px east onto dry land 31 px from the water (middle_lands.md 10).' },
  MOA: { at: [4745, 1631], overridesSite: true, basis: 'Gonnois, the lake city of the Hot Lake\x27s east shore (site_mora): the site stands 8 px from the water, so the seat moves 23 px inland onto dry land 31 px from the shore (lake towns, middle_lands.md 10).' },
  PAZ: { method: 'dossier text', at: [3172, 1652], basis: 'Horlomon, a lake town on a deep bay (middle_lands.md 10): the Great Lake\'s south-east bay between the Hunhun Downs and the Saeton reeds, since Parim, Silesire, Dolepar and Grafas hold the north, east, south and west lobes.' },
  FOT: { feature: 'strait_narrow', end: 0, basis: 'Deoreh, the narrowest crossing of the Leren Sea on the Middle Lands side: the Middle Lands end of the Narrow Strait (middle_lands.md 10).' },
  // At the ridge's south end the throne-cave shared a province with Yavieth's seat (map write of 31 October 2026,
  // MAP_WORLD_REALM_POINT_CONFLICT), so Glimzig stands where neither Yavieth's seat nor Kingson's claimed vale reaches.
  BRR: { at: [3409, 1631], basis: 'Glimzig, the throne-cave deep under the Cursed Mountains, set apart from Yavieth\'s roosts and outside the Kingson Vale (middle_lands.md 2.9, 10).' },
  OLO: { feature: 'range_deodolor', t: 0.5, basis: 'Tovodor in the Deodolor Hills north of the Stone Forest (middle_lands.md 2.3, 3.7).' },
  DNL: { area: 'forest_kingdom', basis: 'Thamiel, a hill in the Kingdom Forests (the model\'s Dunelaeth forest) at the foot of Lunhrim (middle_lands.md 10, 11).' },
  ANR: { area: 'forest_crown', basis: 'Baeldran, the oldest stand of the Aenor Forest (middle_lands.md 2.5a, 11).' },
  CUR: { area: 'waste_cursed_lands', basis: 'Morluma, deep in the sour ground of the Cursed Lands (middle_lands.md 10).' },
  BLO: { area: 'forest_bloody', basis: 'Giritren, the oldest stand of red oak in the Bloody Forest (middle_lands.md 10).' },
  TIR: { feature: 'river_hilorn', end: 'source', basis: 'Tirbur, where the Hilorn\'s head-streams meet, furthest from the Hilorn Gap (hirolon.md 10).' },
  // North Lands (north_lands.md 10, 11; labels of the East-Earth sheet)
  MOO: { at: [3040, 752], basis: 'The drawn label Molot at the island\'s northern tip, with Knorvik (drawn Allegro) beside it.' },
  KER: { at: [3068, 818], basis: 'The drawn label Keredor-Hellekton; Nuadoso, the shared inlet of the double crown.' },
  TLV: { at: [2845, 860], basis: 'The drawn labels Sensai and Gil\'dul (Kerhil): the long vale on the island\'s west coast.' },
  TOL: { at: [2770, 945], basis: 'Migur, the island principality\'s harbour: the drawn island west of the long vale (land_island_008).' },
  HEO: { at: [2935, 866], basis: 'The drawn labels Heodwa Lands and Agniy (drawn Agnas): the central hills.' },
  HRA: { at: [2895, 908], basis: 'The drawn High Mountains at the island\'s centre; Ilmahrim, the deep hall.' },
  MIA: { at: [3150, 880], basis: 'The drawn labels Mina, Mine Din, Fargur and Thowson: the Etonia ore hills; Gilvian below them.' },
  DOL: { feature: 'lake_evian', side: 'west', basis: 'Parur, the lake league\'s market on Dolpar (the model\'s lake_evian), with the drawn Cinargo west of it.' },
  MUS: { at: [2893, 990], basis: 'The drawn label Must... under the Solondor Mountains: Krakur, the dwarf goblins\' largest warren.' },
  // Cold Lands (cold_lands.md 10, 11; labels of the Cold Lands sheet)
  FEA: { at: [1610, 458], basis: 'The drawn town Azenoalion on the Naepu.' },
  AUT: { at: [1612, 712], basis: 'The drawn town Vaestia where the east-coast forest meets the coast, beside the drawn Wonderland (Austklev).' },
  WRL: { area: 'forest_worlond', basis: 'Tarvak, a forest town in the Worlond Forest on the neck.' },
  PLT: { feature: 'river_fandan', end: 'mouth', basis: 'Fandhavn at the Fandan mouth, beside the drawn label Poloto.' },
  HLD: { at: [700, 684], basis: 'The drawn town Fentene, the snowline fair-town on the south coast facing the Coldor Channel; the import reads the channel just south of the label, so the seat stands on the coast north of it.' },
  GLI: { feature: 'range_coldor_mountains', t: 0.15, basis: 'Drikzig in the warm-spring valleys of the Coldor Mountains; the drawn glens Agoron and Belor lie beside the range\'s western end.' },
  XIS: { at: [300, 640], basis: 'Akahew, where the upland road meets the coast road: the west coast below the drawn Rion and Yeneldmore (the drawn label itself lies on water as the import reads it).' },
  PRT: { at: [1150, 440], basis: 'The drawn labels Pertogor and Londor (Faaennar): the sheep vale east of Melkgard.' },
  OMR: { at: [1000, 272], basis: 'The drawn label Omar beside Mp\'E: the border moor between Melkgard and Mp\'E.' },
  POT: { at: [740, 195], basis: 'The drawn label Portogalor on the north coast beside the Olsuaon Massif.' },
  KVI: { at: [272, 300], basis: 'The drawn moot-town Esrom by Gaadon in the far north-west.' },
  ORW: { at: [330, 278], basis: 'The drawn labels Orewell and Guerlon: the iron town of the Orewell lowland.' },
  NIV: { at: [400, 178], basis: 'The drawn label Titanos (Nivaros) on the heights of the far north-west.' },
  OXU: { at: [3168, 2236], basis: "Elzon's empty tower at Nazerun in the Nezer hills, north of Gelroze, where the Red Wake keeps its seat by leave of the crowns of Nezer (owner K107, 9 November 2026; the design takes one of Nezer's states, docs/plans/k107_red_necromancers/design.md)." },
  NRV: { at: [2920, 1602], basis: "The seat the K128 map write gave Nerivaellora (border revision 3, owner approval of 13 November 2026): the centre of its capital province." },
  SKO: { at: [3127, 1609], basis: "The seat the K128 map write gave Skurmoroth (border revision 3, owner approval of 13 November 2026): the centre of its capital province." },
  SKB: { at: [3407, 1551], basis: "The seat the K128 map write gave Skribik (border revision 3, owner approval of 13 November 2026): the centre of its capital province." },
  KVT: { at: [3587, 1100], basis: "The seat the K128 map write gave Kvitloch (border revision 3, owner approval of 13 November 2026): the centre of its capital province." },
  NTL: { at: [3656, 1173], basis: "The seat the K128 map write gave Naitalor (border revision 3, owner approval of 13 November 2026): the centre of its capital province." },
  LBH: { at: [3964, 1431], basis: "The seat the K128 map write gave Lebsahia (border revision 3, owner approval of 13 November 2026): the centre of its capital province." },
  ZRG: { at: [3566, 1297], basis: "The seat the K128 map write gave Zarghoroth (border revision 3, owner approval of 13 November 2026): the centre of its capital province." },
  RIX: { at: [3513, 1463], basis: "The seat the K128 map write gave Rikskrit (border revision 3, owner approval of 13 November 2026): the centre of its capital province." },
  GLT: { at: [3715, 1608], basis: "The seat the K128 map write gave Glitritik (border revision 3, owner approval of 13 November 2026): the centre of its capital province." },
  LVF: { at: [3620, 1375], basis: "The seat the K128 map write gave Living Forest (border revision 3, owner approval of 13 November 2026): the centre of its capital province." },
  VDN: { at: [3706, 1397], basis: "The seat the K128 map write gave Vardorn (border revision 3, owner approval of 13 November 2026): the centre of its capital province." },
  ELL: { at: [3578, 1561], basis: "The seat the K128 map write gave Eldalaeth (border revision 3, owner approval of 13 November 2026): the centre of its capital province." },
  GLR: { at: [3635, 1837], basis: "The seat the K128 map write gave Gloam Rings (border revision 3, owner approval of 13 November 2026): the centre of its capital province." },
  LNW: { at: [3973, 1336], basis: "The seat the K128 map write gave Luniwelo (border revision 3, owner approval of 13 November 2026): the centre of its capital province." },
  NMR: { at: [3694, 1369], basis: "The seat the K128 map write gave Naelmora (border revision 3, owner approval of 13 November 2026): the centre of its capital province." },
  UNS: { at: [3652, 1111], basis: "The seat the K128 map write gave Nurlaeth (border revision 3, owner approval of 13 November 2026): the centre of its capital province." },
  YEI: { at: [775, 625], basis: "Ghaumbhu, the high cave of the Yeti Lands, in the Coldor Mountains' foothills north of Holdon (owner, 9 November 2026: the yetis are north of the Long Ice, which the Coldor Channel became; asked where, \"Into the mountains\"): between Dountumm's Hendair and Glimzit, north of the river they cross when it freezes." },
  GHH: { area: 'ice_north_yeti_lands', basis: 'Huummal, the hum-cave of the snow plain the drawing calls North Yeti Lands (Ghaahu).' },
  // The westward headland lies in the open-sea band the edge cut leaves thin, and the generated coast put the seat in the water
  // (map write of 31 October 2026, MAP_WORLD_REALM_POINT_WATER): the council port stands inland at the arm's middle instead.
  VND: { land: 'land_island_001', side: 'centre', basis: 'Porideon, the council port of the Vindael ice arm, at the middle of what the open-sea band leaves of the arm (the model\'s land_island_001).' },
  // West Lands (west_lands.md 10, 11; labels of the West-Earth sheet)
  WER: { feature: 'range_erg', t: 0.5, basis: 'Caer-Erg, the hill-fort at the Erg spur on the drawn Erg finger.' },
  LAB: { at: [1070, 1175], basis: 'The drawn label Lambin: Faennon, the granary town of the eastern downs.' },
  THN: { at: [860, 1220], basis: 'The drawn label Thenon: Tummin in the olive lowland.' },
  DOB: { at: [800, 1350], basis: 'The drawn basin label (HKY, the Ronbo basin) under the Herlitz Mountains: Luddum.' },
  BRU: { at: [860, 1420], basis: 'The drawn Dusty Mountains: Hrennost, where the West\'s first powder was made from their saltpetre.' },
  GRO: { feature: 'range_bolpor_boldor', t: 0.5, basis: 'Hrunost in the Bolpor and Boldor Mountains on the east flank of the Kulolo valley.' },
  SAO: { feature: 'lake_ilurdor', side: 'north', basis: 'Lochon, the guild town on the Ilurdor lagoon at the Kulolo mouth.' },
  BLD: { at: [920, 1390], basis: 'The drawn town Toples at the crossroads of the southern roads.' },
  CRG: { at: [1320, 1430], basis: 'The drawn label Corogon: Oslodon, the consuls\' port on the bay facing the central sea.' },
  WEN: { at: [1480, 1420], basis: 'The drawn label Argo (Wennarith) on the Varnondor peninsula\'s eastern bend.' },
  // Dark Lands (dark_lands.md 10, 11; labels of the Dark Lands sheet)
  DRK: { feature: 'pass_dark_gate', basis: 'Doldes, the gate hold on the Dark Gate pass.' },
  BUN: { at: [2473, 1150], basis: 'The drawn label South Goldor at the Goldoroth Volcano: the warm deep caves the volcano heats (Burnikzig).' },
  VES: { at: [2529, 1242], basis: 'The drawn Goldoroth Dead Lands, renamed the Goldoroth Ash Fields, facing the Sea of Dolon.' },
  BLK: { at: [2723, 1098], basis: 'The drawn label Blackton on the eastern coast: Dontadur, the largest of the five harbours.' },
  BLN: { at: [2457, 1281], basis: 'The drawn Belonton Border: Notle, the sea-orc harbour on the borderland coast.' },
  TRO: { area: 'forest_troll', basis: 'Holos, Smash\'s great cave in the Troll Forest\'s heart.' },
  HOO: { at: [2651, 1114], basis: 'The drawn Giant Forest by the Giant River: Maruunos, the cairn-hall.' },
  DAK: { area: 'forest_dark', basis: 'Notdertu, the forest hold of the Dark Forests\' band.' },
  SKR: { at: [2540, 1112], basis: 'The drawn Fonoor Forest: Gollonlon at the forest\'s edge.' },
  DUN: { at: [2784, 1181], basis: 'The drawn labels Dun and Dunbulinor: Dobudo on the Dun Sea.' },
  BRT: { at: [2607, 1278], basis: 'The drawn label Britadon: the hill hold of the south-east iron hills.' },
  WIL: { at: [2401, 1181], basis: 'The drawn label Wild Lands: Zudertu, the largest winter camp.' },
  // Ember Lands (ember_lands.md 2, 10, 11)
  KHO: { method: 'dossier text', at: [3040, 2300], basis: 'Khorvazel in the Nether foothills: the island\'s south coast facing the Nether across the Nether Sound (ember_lands.md 11).' },
  HAL: { method: 'dossier text', at: [3540, 1925], basis: 'Halon, the salt pans of the peninsula\'s Veleeda coast: the south shore of the arm of the Mirolon peninsula east of Miherta\'s tongue (the tongue is too narrow for both seats); the model puts the lowland further east on the eastern mainland.' },
  OLE: { at: [3670, 2050], basis: 'The drawn labels Gelbus and Luminor east of the Great Swamp: the shrine-town of the isle of the Holy Breeze.' },
  // East Lands (east_lands.md 10, 11; labels of the mirrored South-Earth sheet)
  ERC: { old: true, basis: 'Atonto on its river in the southern mountains; the old map\'s Erco seat (the drawing\'s Morodor lies beyond the frame).' },
  PLO: { at: [4840, 2230], basis: 'The drawn label Plutondo above the Plutondo Vents: Vobibiz in the southern valley.' },
  DLB: { at: [4130, 1480], basis: 'The drawn Delbiz Grasslands: Furtonlin, the horse-fair town toward the rift coast.' },
  KRS: { at: [4171, 1995], basis: 'The drawn label read as Kersian: Osrale at the junction of the Lake Road and the Gold Road.' },
  MOS: { at: [4343, 1950], basis: 'The drawn label Mostok: Cereosa at the central road junction.' },
  AZA: { at: [4380, 2000], basis: 'The drawn label read as Azano beside Mostok: Ceralon, the house\'s city.' },
  OBM: { at: [4271, 2050], basis: 'The drawn label Obmi at the jungle\'s edge: Kerdoco.' },
  PRN: { at: [4157, 2150], basis: 'The drawn label Pornyior beside the drawn Argon: Nerhuus below the devils\' mountains (the roster says below Mount Ergo; see the owner questions).' },
  WOQ: { at: [4280, 1100], basis: 'The drawn label Woqood on the snow coast: Pehami, the sealers\' moot on the Kusmeel coast.' },
  ORA: { land: 'land_island_004', side: 'centre', basis: 'Nodoqood, the harbour of the drawn isle Orato (the model\'s land_island_004).' },
  // South Lands (south_lands.md 10, 11)
  WAH: { feature: 'site_sun_desert', basis: 'Biir-Raab, the greatest oasis of the dune sea: the model\'s Sun Desert town.' },
  // Magical Lands (magical_lands.md 10, 11)
  LCC: { old: true, basis: 'Hidirim, the best harbour of the northern rift shore; the old map\'s Lccimio seat (the drawing labels Lccimio there).' },
  // The Drak Furnace site lies where the generated east coast cuts the land (map write of 31 October 2026,
  // MAP_WORLD_REALM_POINT_WATER): Castronuro stands inland on the same forge-ground instead.
  DRA: { at: [4780, 1922], overridesSite: true, basis: 'Castronuro, the forge-city at the Drak Furnace, set back from the east coast the map write generates.' },
  ELD: { method: 'dossier text', at: [3880, 1640], basis: 'Lenkei, the Archive at the southern end of the rift coast where the old roads stop (roster: the southern rift shore); the old map and the drawn Endelond label put it in the north-east instead (owner question Q-61).' },
  // The vale's pole lay 4 px from the unowned Herrodon crest, and the seat's province fell in the wild land (map write of
  // 31 October 2026, MAP_WORLD_REALM_POINT_CONFLICT): Testebur stands lower in the vale, clear of the crest.
  TES: { at: [3658, 1106], basis: 'Testebur, where the Teste Brook leaves the Teste Vale, below the Herrodon crest.' },
  LUV: { feature: 'strait_rift_narrows', end: 1, basis: 'Hisemrak, the quay town at the Rift Narrows.' },
  // Triton's Islands (tritons_islands.md 10, 11)
  FNG: { land: 'land_island_022', side: 'centre', basis: 'Kapai, the pilots\' harbour of the northern isles: the northernmost Triton island (land_island_022).' },
  BEN: { feature: 'range_benan', t: 0.5, basis: 'Torni, a cove under the Benan Mountains (the model\'s range_benan).' },
  SEI: { land: 'land_island_029', side: 'centre', basis: 'Vesko, the moot isle of the four Seite isles: the long isle under the drawn Seite Islands label (land_island_029).' },
  WND: { at: [445, 1655], basis: 'Audailon, the windward capes\' harbour: the drawn Sondor, Cheko and Amarelo on the south of the eastern arc.' },
  HLN: { land: 'land_island_059', side: 'centre', basis: 'Sonrale, the wreck-right lords\' harbour on the storm isles by the Kilos Sound (former Kim Sound): the isle south-east of the sound (land_island_059).' },
  SNT: { land: 'land_island_014', side: 'centre', basis: 'Straton on the outer western arc facing the Santon Sea (land_island_014).' },
  // Islands of the South (islands_of_the_south.md 2, 10, 11)
  SDE: { land: 'land_island_027', side: 'centre', basis: 'Ponwan at the end of the western arc: its westernmost island (land_island_027).' },
  KEA: { land: 'land_island_034', side: 'centre', basis: 'Tuwang, the terrace town of the rice isles, next along the western arc (land_island_034).' },
  KAM: { land: 'land_island_041', side: 'centre', basis: 'Bukonyo above the tally-caves of the cave island (land_island_041).' },
  YON: { land: 'land_island_026', side: 'centre', basis: 'Yongwa on the Yong lagoon ring: the model\'s ring-shaped island land_island_026.' },
  // Lands of the Sun (lands_of_the_sun.md 2, 10, 11)
  SOY: { land: 'land_island_023', side: 'centre', basis: 'Ileslia, the main harbour of the northern isles: the northernmost island of the Sun group (land_island_023).' },
  GOO: { method: 'dossier text', at: [430, 2300], basis: 'Elgagen, the largest Sunfolk steading of the western grasslands, west of the Sun Mountains.' },
  LIG: { area: 'plain_sun_grasslands', basis: 'Eldoga, the largest valley of the eastern lowland and the Sun Grasslands.' },
  IHU: { feature: 'volcano_great', basis: 'Holang, the harbour of Hol under the Great Volcano.' },
  GOF: { area: 'forest_god', basis: 'The Keepers\' Glade in the God Forest south of Sun Lake.' },
});

// Seats of the roster additions (K94, map rebuild M11) whose place names no drawn region: the model feature, area, land
// or drawn label their K94 place text names (docs/plans/owner_review_20261105/creature_realms.md). `extreme` takes the
// range's vertex farthest that way, `side` an area's or land's edge that way (moved inward); every seat is a proposal.
// An addition whose place names a drawn region is seated on it by tools/migrations/roster_additions.mjs.
export const ADDITION_ANCHORS = Object.freeze({
  VAE: { land: 'land_island_047', side: 'centre', basis: 'Dumgil isle (land_island_047).' },
  LMK: { feature: 'range_wely_fair', t: 0.5, basis: 'The Wely and Fair ring (range_wely_fair).' },
  NUH: { area: 'ice_lerenwaith', side: 'north', basis: 'The snows of Lerendor\'s North (ice_lerenwaith), north of Lerendor\'s own seed there.' },
  NIM: { label: 'Mina', basis: 'Mina\'s ore hills: the drawn Mina.' },
  KNO: { land: 'land_island_008', side: 'centre', basis: 'Deelor isle (land_island_008).' },
  VST: { feature: 'range_icy_mountains', t: 0.6, offset: [24, 0], basis: 'Glacier valleys below the Icy crest, on its landward side (range_icy_mountains).' },
  VRH: { area: 'ice_northern_cliffs', side: 'south', basis: 'The north snowfields toward the Roof Cliffs (ice_northern_cliffs), on their landward edge.' },
  HII: { feature: 'range_cold_mountains', extreme: 'north', basis: 'The Cold Mountains\' north arc (range_cold_mountains).' },
  ORN: { feature: 'cape_wonderland', offset: [0, -24], basis: 'Above Austklev (cape_wonderland, Austklev Point).' },
  HLG: { feature: 'lake_ice_tarn', side: 'centre', basis: 'The Cold Tarn (lake_ice_tarn), on its shore.' },
  VID: { land: 'land_island_053', side: 'centre', basis: 'Braenndor isle (land_island_053).' },
  VAT: { land: 'land_island_028', side: 'centre', basis: 'Lochvait isle (land_island_028).' },
  DSK: { feature: 'range_fog_eye', extreme: 'west', basis: 'The western peaks of the Fog and Eye Mountains (range_fog_eye).' },
  PEK: { area: 'marsh_kulolo_fen', basis: 'Kulolo Fen (marsh_kulolo_fen).' },
  ULW: { area: 'forest_west_wood', basis: 'The West Wood (forest_west_wood).' },
  NGH: { feature: 'peninsula_nothingness', basis: 'The Nothingness Peninsula (peninsula_nothingness).' },
  ZHA: { area: 'forest_death', basis: 'Vokh-Gul, the first of its two forests (forest_death; Vokh-Ashkar is forest_hell).' },
  KHR: { land: 'land_island_054', side: 'centre', basis: 'Fornia isle (land_island_054).' },
  VNG: { land: 'land_island_010', side: 'centre', basis: 'Dolgarunon isle (land_island_010).' },
  MOH: { area: 'marsh_mirolon', side: 'east', basis: 'The east edge of the Great Swamp of Mirolon (marsh_mirolon), Hiravorn\'s keepers.' },
  THY: { feature: 'cape_mushroom', basis: 'Mushroom Head (cape_mushroom).' },
  ZIL: { area: 'marsh_zilin_fens', basis: 'The Zilin Fens (marsh_zilin_fens).' },
  MIH: { area: 'forest_fallen', side: 'south', basis: 'The Fallen Forest\'s south edge (forest_fallen).' },
  NSH: { land: 'land_island_013', side: 'centre', basis: 'Neshil isle (land_island_013).' },
  GHU: { feature: 'range_reeto', extreme: 'west', basis: 'The western Reeto Heights (range_reeto).' },
  ERG: { feature: 'volcano_ergo', offset: [48, 48], basis: 'South-east of the cone, clear of the wild Mount Ergo round it. ' +'The Ergos caldera: Mount Ergo (volcano_ergo; east_lands.md reads the card\'s "Ergos" as Mount Ergo).' },
  BUU: { feature: 'range_melty', t: 0.5, basis: 'The Melty pocket in the Melty Mountains (range_melty).' },
  NUA: { feature: 'volcano_avalon', basis: 'The Rhachia Fires (volcano_avalon).' },
  BRZ: { label: 'Morodor', basis: 'The Barzoth ruin in Erco\'s Kalioth: the drawn Morodor, Kalioth\'s former label (east_lands.md 2A 12).' },
  NUU: { feature: 'volcano_reeto', offset: [36, -40], basis: 'The Reeto Fire spur, north-east of the cone and clear of the wild Reeto caves round it (volcano_reeto).' },
  ATS: { area: 'desert_sun', side: 'north', basis: 'The north margin of the dune sea (desert_sun).' },
  LBS: { feature: 'range_hardtmuth', t: 0.75, offset: [-32, 0], basis: 'White dunes at the Hardtmuth foot, west of the range\'s southern half (range_hardtmuth).' },
  DWA: { feature: 'range_noris_rise', t: 0.5, method: 'dossier text', basis: 'The sealed tomb plateau: the Noris Rise is the one plateau of the South Lands in the model (range_noris_rise); the vault places no tomb.' },
  ASH: { feature: 'volcano_fire_mountain', basis: 'The vent valley under the Fire Mountain (volcano_fire_mountain).' },
  SEB: { feature: 'range_hardtmuth', t: 0.25, offset: [-32, 0], basis: 'The Hardtmuth western foothills, west of the range\'s northern half (range_hardtmuth).' },
  STI: { land: 'land_island_059', side: 'centre', basis: 'Sang Tilu isle (land_island_059).' },
  TRY: { land: 'land_island_027', side: 'centre', basis: 'Tariyyan isle (land_island_027).' },
  TAM: { land: 'land_island_026', side: 'west', basis: 'The isle the model names Tamoyyan (land_island_026), which Yong\'s lagoon seat shares.' },
  NIP: { land: 'land_island_038', side: 'centre', basis: 'Kamu Kolan isle (land_island_038).' },
  KOA: { land: 'land_island_067', side: 'centre', basis: 'The Bukonyan lagoon (land_island_067).' },
  YAS: { land: 'land_island_042', side: 'centre', basis: 'Yongka Sinya isle (land_island_042).' },
  RON: { land: 'land_island_057', side: 'centre', method: 'dossier text', basis: 'Lua, the waking islet: the Islands of the South sheet is not registered, so the drawn Lua has no world point; the model\'s Tuwa Ronga (land_island_057), a small central isle, stands for it.' },
  PLH: { label: 'Poolho Cold Lands', basis: 'A northern isle for the drawn Poolho: the drawn Poolho Cold Lands.' },
  KTD: { land: 'land_island_014', side: 'centre', basis: 'The isle the model names Kitodolwai (land_island_014).' },
  RFW: { land: 'land_island_070', side: 'centre', basis: 'Margolohu isle (land_island_070).' },
  STO: { land: 'land_island_029', side: 'centre', basis: 'Sterrotumai isle (land_island_029).' },
  AUO: { land: 'land_island_032', side: 'centre', basis: 'Austoklevo isle (land_island_032).' },
  SAE: { feature: 'cape_wonderland', offset: [-40, 0], basis: 'Austklev\'s coast forest, inland of Austklev Point (cape_wonderland).' },
  HOT: { feature: 'range_loron', t: 0.5, basis: 'The Loron Mountains, the north-western highland of Lerendor (range_loron).' },
  MUD: { feature: 'range_erg', t: 0.5, basis: 'The Erg Mountains, the dark spur at the tip of Gunwaith\'s western finger (range_erg).' },
  KRT: { feature: 'range_mirolon_mountains', extreme: 'east', basis: 'The east end of the Mirolon Mountains (range_mirolon_mountains), beside the drawn Mirolon.' },
});

// Extra seeds the canon names (separate lands); old-state seeds are added automatically.
export const SEED_ANCHORS = Object.freeze({
  LER: [{ area: 'ice_lerenwaith', basis: 'Lerendor\'s North (former Lerenwaith) is part of Lerendor (decision K49; roster extent).' }],
  PUV: [{ land: 'land_island_033', side: 'centre', basis: 'The isle of Exhoros (drawn Vez) off Volgan\'s coast (roster extent).' }, { land: 'land_island_060', side: 'centre', basis: 'Unlo, an isle of Volgan\'s coast (ember_lands.md 2, 11).' }],
  MIR: [{ area: 'marsh_mirolon', basis: 'The Great Swamp of Mirolon (roster extent).' }],
  // K56: the Castle of Yeldenne and its valley are Pertolor's land. The valley is no model feature a claim can name (only its ranges and pass are), so the castle is a seed; Omar keeps its seat state and its northern and foothill states.
  PRT: [{ at: [962, 238], basis: 'The Castle of Yeldenne at Mp\x27E, in the high valley between the Yeldenne Heights and the Isengar Mountains (site_yeldenne; decision K56).' }],
});

// Claims: land the canon gives to one realm whole.
export const CLAIMS = Object.freeze({
  ZOL: [{ zone: 'zols_mistake', basis: 'Zol\'s Mistake is the whole black north and every black island of the Kusmeel (zols_mistake.md; roster extent).' }],
  NET: [{ land: 'land_nether_island', basis: 'The Nether is the volcanic land south of the Ember Lands island (nether.md; the model\'s land_nether_island).' }],
  VND: [{ land: 'land_island_001', basis: 'The Vindael arm is an island joined to the mainland only by winter ice (cold_lands.md, the Vindael arm: land_island_001).' }],
  ORH: [{ land: 'land_aenor_isle', basis: 'Orohaf holds Aenor Isle with Rish and the Tinta Hills (roster extent; middle_lands.md 2.8).' }],
  KIN: [{ area: 'plain_kingson_vale', basis: 'Kingson is the ringed Kingson Vale (roster extent; middle_lands.md 2.7).' }],
  HIR: [{ band: { range: 'range_grano' }, basis: 'The eastern Grano, the ring\'s eastern crest (hirolon.md 2.2, 11).' }],
});

// Exclusions between the canon lands of regions that share a landmass. Each side lists the regions whose realms are
// kept out of the polygon of the other side; a strip between the two polygons stays open to natural growth.
const GREAT_WALL_WEST = [[3156, 1083], [3188, 1172], [3228, 1261], [3253, 1344], [3284, 1426], [3308, 1499], [3291, 1565], [3243, 1635], [3188, 1725], [3160, 1839]];
const GREAT_WALL_EAST = [[3459, 1057], [3489, 1142], [3530, 1232], [3556, 1318], [3587, 1400], [3615, 1496], [3591, 1599], [3536, 1682], [3489, 1756], [3465, 1857]];
// Natural borders between two realms that the canon names (the repaired model's `naturalBorders` per region, after the
// geography model spec section 6, and the dossiers). Until the tool grows ownership along rivers and ranges, each
// becomes a pair of exclusions: a band NATURAL.bandPx wide along the named line on each realm's side, which the other
// realm may not enter. A border applies only where its line separates the two seats (the straight line between the
// capitals crosses it); bands keep clear of the realm's own claims and seeds. Lines are model ranges (their crest
// paths) and model rivers (the repaired model's river courses).
export const NATURAL = Object.freeze({ bandPx: 96, claimClearancePx: 8 });
export const NATURAL_BORDERS = Object.freeze([
  { realms: ['CLD', 'MLK'], lines: ['range_isengar_mountains', 'river_fandan'], basis: 'Coldor and Melkgard: the Fandan River and the Ormolak (former Isengar) Mountains (repaired model, Cold Lands; cold_lands.md 2).' },
  { realms: ['CLD', 'HOR'], lines: ['river_naepu'], basis: 'Coldor and Horidor: the Naepu ridge and the Naepu River (repaired model, Cold Lands).' },
  { realms: ['GNW', 'GIR'], lines: ['river_grey'], basis: 'Gunwyn and Girdon: the Grey River, crossed at the Grey Ford (west_lands.md 2; repaired model, West Lands).' },
  { realms: ['GIR', 'BLD'], lines: ['range_fog_eye'], basis: 'Girdon and Buldor: the Fog and Eye ridge (repaired model, West Lands; roster: Buldor lies south of the Fog and Eye range).' },
  { realms: ['GIR', 'SAO'], lines: ['river_kulolo'], basis: 'Girdon and Saopon: the Kulolo River (west_lands.md 2; repaired model, West Lands).' },
  { realms: ['AEN', 'SEL'], lines: ['river_selenar'], basis: 'Aenor and Selen: the River Selenar (middle_lands.md 2.5; repaired model, Middle Lands).' },
  { realms: ['AEN', 'HIR'], lines: ['range_grano', 'river_hilorn'], basis: 'Aenor and Hirolon: the Grano hills and the River Hilorn (hirolon.md 2.1; repaired model, Middle Lands).' },
  { realms: ['AEN', 'KIN'], lines: ['range_gigantic', 'river_great'], basis: 'Aenor and Kingson: the Gigantic Mountains and the Great River gorge (middle_lands.md 2.7; repaired model, Middle Lands).' },
  { realms: ['AEN', 'BLO'], lines: ['range_crown_north'], basis: 'Aenor and the Bloody Forest: the northern Crown Mountains (the Konori Heights; repaired model, Middle Lands).' },
  { realms: ['AEN', 'HER'], lines: ['range_grey_hills'], basis: 'Aenor and Herez: the Grey Hills (middle_lands.md 2.9; repaired model, Middle Lands).' },
  { realms: ['AEN', 'CUR'], lines: ['range_grey_hills'], basis: 'Aenor and the Cursed Lands: the Grey Hills (repaired model, Middle Lands).' },
  { realms: ['HRR', 'ANE'], lines: ['river_andos'], basis: 'Herrodon and Andos Enda: the Andos Water (magical_lands.md 2; repaired model, Magical Lands).' },
  { realms: ['MAG', 'MSH'], lines: ['river_elwen'], basis: 'The Magical Forest and the Mushroom Forest: the Elwen River (magical_lands.md 2; repaired model, Magical Lands).' },
  { realms: ['GOL', 'BOR'], lines: ['range_goldoroth'], basis: 'Goldoroth and Bordon: the Goldoroth Mountains (repaired model, Dark Lands).' },
  { realms: ['NRS', 'STA'], lines: ['range_noris_rise'], basis: 'Noris and Stabilo: the Noris Rise and the Flaming Forests (repaired model, East Lands).' },
  { realms: ['NRS', 'NAA'], lines: ['river_fosoco', 'range_woqood_alps'], basis: 'Noris and Naamis (former Gondolin): the Fosoco River and the Woqood Spires (repaired model, East Lands).' },
  { realms: ['STA', 'DRA'], lines: ['range_drak'], basis: 'Stabilo and Drak: the Drak Mountains (repaired model, East Lands).' },
]);
// Natural borders the canon names that are not lines of the model, and why they are not exclusions.
export const NATURAL_NOT_APPLIED = Object.freeze([
  { border: 'Nolorim and the Worshipdom: the Lake of Mirolon (magical_lands.md 2)', reason: 'A lake, not a line; the lake itself already separates the two seats on the land the import reads.' },
  { border: 'Lerendor\'s North and Lerendor: the Loron highland (north_lands.md 2)', reason: 'Both are one realm (decision K49).' },
  { border: 'Dondor and Goldoroth: the Darkness ridge and the inner sea (repaired model, Dark Lands)', reason: 'The Dondor and Goldoroth arms are separate lands; the sea already divides them.' },
  { border: 'The Sun Mountains and the Sukro Mountains split the Lands of the Sun\'s realms (lands_of_the_sun.md 2)', reason: 'The canon does not say which realms each range divides.' },
]);

export const BARRIERS = Object.freeze([
  {
    id: 'great_wall',
    basis: 'The Great Wall of Aenor is the natural range between the Middle Lands and the Magical Lands (decision K2; middle_lands.md 2.9). The belt of the range and its foothills (the repaired model\'s zone_great_wall, about 300 px wide) stays open; the land beyond each foothill edge is the other region\'s.',
    sides: [
      { name: 'Magical Lands beyond the eastern foothills', keepOut: ['middle_lands'], polygon: [...GREAT_WALL_EAST, [4150, 1857], [4150, 850], [3330, 850]] },
      { name: 'Middle Lands beyond the western foothills', keepOut: ['magical_lands'], polygon: [...GREAT_WALL_WEST, [2550, 1839], [2550, 1083]] },
    ],
  },
  {
    id: 'zilin_marches',
    basis: 'Mirolon is the Ember Lands\' peninsula on the southern neck of the central landmass, closed toward the Zilin side by the Mirolon Mountains and their passes (ember_lands.md 2). Its tongue and the arm east of it, south of the Zilin marches, are Mirolon\'s; the Middle and Magical Lands north of the marches are kept from Mirolon\'s realms; the Great Swamp and the Lake of Mirolon between stay open.',
    sides: [
      { name: 'Mirolon south of the Zilin marches', keepOut: ['middle_lands', 'magical_lands'], polygon: [[3150, 1960], [3430, 1960], [3430, 1880], [3700, 1880], [3700, 2100], [3150, 2100]] },
      { name: 'the Middle and Magical Lands north of the Zilin marches', keepOut: ['ember_lands'], polygon: [[2550, 850], [4060, 850], [4060, 1850], [2550, 1850]] },
    ],
  },
  {
    id: 'cold_neck',
    basis: 'The Neridor Mountains and the Worlond Forest belt divide the West Lands from the Cold Lands; the Neck Road is the only road (west_lands.md 2; cold_lands.md 2). The import reads the neck as land (y 880 to 1000, x 750 to 1250), so each region\'s realms keep to their side of it: Holdon\'s coast, the Yeti Lands and the Worlond Forest are the Cold Lands\', the Gunwyn Downs the West\'s, and the neck itself stays open.',
    sides: [
      { name: 'the Cold Lands north of the neck', keepOut: ['west_lands'], polygon: [[560, 880], [1750, 880], [1750, 60], [560, 60]] },
      { name: 'the West Lands south of the neck', keepOut: ['cold_lands'], polygon: [[560, 990], [1750, 990], [1750, 1720], [560, 1720]] },
    ],
  },
  {
    id: 'olen_lowland',
    basis: 'The model puts Mirolon\'s eastern lowland, where the drawing writes Olen\'s Gelbus and Luminor, on the eastern mainland with the East and South Lands (land_eastern_mainland). Olen, an Ember Lands realm, stays on that lowland and out of the Sun Desert and the East Lands beyond it; the Ember Lands island and the Nether are separate lands the import keeps apart (the Ember Narrows and the Nether Sound are water), so they need no barrier.',
    sides: [
      { name: 'the Sun Desert and the East Lands beyond Olen\'s lowland', keepOut: ['ember_lands'], polygon: [[3270, 2150], [3800, 2150], [3800, 1700], [4300, 1700], [4300, 2559], [3270, 2559]] },
    ],
  },
  {
    id: 'hardtmuth',
    basis: 'The South Lands lie between the Sea of the Sun on the west and the Hardtmuth chain on the east (south_lands.md 2); Miaed holds the passes and the south coast. The Sun Desert west of the chain is the South Lands\'; the northern desert, the great river valley and the southern hills east of the Ergo country are the East Lands\'.',
    sides: [
      { name: 'the Sun Desert west of the Hardtmuth chain', keepOut: ['east_lands'], polygon: [[3500, 2110], [3840, 2110], [3880, 2200], [3930, 2300], [3975, 2420], [3975, 2559], [3500, 2559]] },
      { name: 'the East Lands north of the desert and east of the Ergo country', keepOut: ['south_lands'], polygon: [[3700, 1650], [5119, 1650], [5119, 2559], [4300, 2559], [4300, 2000], [3700, 2000]] },
    ],
  },
]);

// Wild lands the dossiers name (all proposed there). Shapes: a circle round a model point, a band along part of a
// range, a model area shrunk by `erodePx`, or a whole model land.
/** Land a realm keeps out of, in world pixels (soft walls of the territory growth, map rebuild M7); a `hard` keep-out,
 * an owner ruling, is closed to the realm, and `outside` closes everything outside a closed strategic range
 * (drawing_surface.mjs STRATEGIC_RANGES) to it. */
export const REALM_KEEP_OUT = Object.freeze({
  HIR: [
    { name: 'Outside the Hiloron ring', hard: true, outside: 'range_hiloron_ring', basis: 'K89: Hirolon is landlocked inside its ring, open only to the south by the Hilorn Gap; it holds nothing beyond the gap.' },
    { name: 'The Novez shore below the ring', hard: true, polygon: [[2790, 1588], [2866, 1590], [2905, 1594], [2935, 1650], [2790, 1650]], basis: 'K89: Hirolon lies inside its ring; the shore south of the ring\'s southern arc is outside it (the drawing: Holo and Novez).' },
    { name: 'The coast west of the ring', hard: true, polygon: [[2700, 1440], [2817, 1440], [2817, 1588], [2700, 1588]], basis: 'K89: the strip of coast west of the ring\'s sea face lies outside the ring.' },
  ],
});
export const WILD_LANDS = Object.freeze([
  // K89: Hirolon has no coast; the drawn ring closed along the coast (drawing_surface.mjs RULINGS hiloron_ring_west) is
  // ground nobody holds, so the ring's crest, not Hirolon, meets the sea. The band takes all ground (not only the rough
  // crest) half a province deep inside it: the 4.11.1 write gave Hirolon provinces 9556 and 9783, which joined interior
  // land to crest that touches the sea (map_compare_20261108.md finding 1); it stops short of the Hilorn Gap
  { id: 'hiloron_ring_coast', name: 'The sea face of the Hiloron Mountains', allGround: true, path: { points: [[2833, 1488], [2826, 1500], [2822, 1515], [2821, 1535], [2822, 1552], [2826, 1566], [2836, 1578], [2850, 1585], [2862, 1589]], radiusPx: 16 }, basis: 'K89 (5 November 2026): Hirolon is landlocked, its ring open only by the southern pass; the ring\'s coastal crest is wild.' },
  { id: 'mount_ergo', name: 'Mount Ergo', circle: { feature: 'volcano_ergo', radiusPx: 34 }, basis: 'The devils\' mountain; a wild land, not a country (east_lands.md 11).' },
  { id: 'mount_argul', name: 'Mount Argul', circle: { feature: 'volcano_argon', radiusPx: 34 }, basis: 'The devils\' second mountain (former Mount Argon, K48); a wild land (east_lands.md 11).' },
  { id: 'reeto_caves', name: 'The Reeto caves', circle: { feature: 'volcano_reeto', radiusPx: 34 }, basis: 'The ogres\' caves under the Reeto Heights; a wild land (east_lands.md 11).' },
  { id: 'melty_glaciers', name: 'The high Melty glaciers', band: { range: 'range_melty', from: 2, to: 3, radiusPx: 16 }, basis: 'The high glaciers of the Melty Mountains; a wild land (east_lands.md 11). Only the crest south of Ostoroth\'s seat.' },
  { id: 'kherith_isles', name: 'The Kherith Isles', land: 'land_island_054', basis: 'The volcanic islets in the Sea of Lava where devils lair (former Death Islands); not a country (ember_lands.md 2, 11).' },
  { id: 'the_abyss', name: 'The Abyss', area: { id: 'chasm_abyss', erodePx: 8 }, basis: 'Roka\'s domain; no country is made for him (ember_lands.md 11). Puvulan holds the rim.' },
  { id: 'lustras_hills', name: 'The Lustras Hills', band: { range: 'range_lustras', radiusPx: 24 }, basis: 'The krors\' hills (the drawn Sacomananos); nobody settles them (magical_lands.md 9, 11).' },
  { id: 'herrodon_crest', name: 'The crest of the Herrodon Mountains', band: { range: 'range_herrodon', from: 1, to: 15, radiusPx: 14 }, basis: 'Nobody lives on the Herrodon crest (magical_lands.md 2, 11); Herrodon holds the south slope.' },
  { id: 'fallen_forest', name: 'The heart of the Fallen Forest', area: { id: 'forest_fallen', erodePx: 24 }, basis: 'The Magical Forest leaves the Fallen Forest wild (roster extent; magical_lands.md 11).' },
  { id: 'magic_mountains', name: 'The high snows of the Magic Mountains', band: { range: 'range_magic_1', radiusPx: 14 }, basis: 'Where Golbran is said to live; a wild land (magical_lands.md 11).' },
]);

// Where a wild land the dossiers name is not placed, and why.
export const WILD_NOT_PLACED = Object.freeze([
  { name: 'The Lost Lands', basis: 'magical_lands.md 11', reason: 'The drawn Lost and Filion labels lie on the strip of north coast where the drawing also puts Andos Enda\'s seat Enliras (the site is within 30 px); a separate wild strip there would cut the realm\'s capital off. Left to Andos Enda and Herrodon.' },
  { name: 'Dragon Mountain\'s summit', basis: 'magical_lands.md 11', reason: 'The roster gives Yavieth "the mountain" (1 state) and its site stands on the mountain; the roster wins.' },
  { name: 'The open dune sea of the Sun Desert and the deep southern sand', basis: 'south_lands.md 11', reason: 'Wahatud is the league of the dune sea\'s oases (about 4 states); the model\'s Sun Desert area is the realm\'s land, so a wild polygon would swallow it.' },
  { name: 'The Plutondo Dunes', basis: 'east_lands.md 11', reason: 'The model\'s dunes area holds Rhachia\'s seat Pordoce (site_avalon).' },
  { name: 'The Cursed Square', basis: 'tritons_islands.md 11; roster (Benan)', reason: 'A reef where islanders live on wrecks, the model\'s coast_cursed_square point; it is a place on the water and Benan is its nominal holder.' },
  { name: 'The Death Islands of the Dark Lands', basis: 'dark_lands.md 9', reason: 'The drawn dots east of the black island have no land of their own in the model.' },
  { name: 'The high snows of Lunhrim and the Organ Mountains; the Forests of Darkhere', basis: 'middle_lands.md 11', reason: 'The dossier itself has them held on the map by Kunhrim, Aenor and Glimik.' },
]);

// Choices made here where the canon is silent or contradicts itself: each is a question for the owner.
export const OWNER_QUESTIONS = Object.freeze([
  { id: 'Q-50', realms: ['YEL'], question: 'Yeldenne\'s roster capital is Simoto, the model\'s site_yeldenne_landing on the Gulf of Minnolomak, about 400 px from the Castle of Yeldenne and the valley of Mp\'E it is meant to serve; a one-state realm cannot hold both. The site stands on water as the import reads the land, so the seat is the nearest land, 63 px south-west of it. Should the landing move below the castle, or the realm\'s seat move to the valley?' },
  { id: 'Q-51', realms: ['LER'], question: 'Lerendor\'s North (decision K49) is seeded in the drawn snow country (Lerenwaith); Sonargur lies on the island\'s south coast with Tolvael, the Heodwa Lands, Hrakbrund and Mustnom between. The map tool joins a realm\'s pieces on one landmass by a corridor, which will cut through those realms. Accept the corridor, or make Lerendor\'s North a separate realm under the same crown?' },
  { id: 'Q-52', realms: ['LER'], question: 'The Low-ness Islands and Ferlinon\'s pine hills (roster extent) have no model feature; the old map\'s Low-ness state projects onto the drawn island of Tolhon. Not placed: where are they?' },
  { id: 'Q-53', realms: ['PRN'], question: 'The drawing labels Pornyior beside Argon (now Mount Argul); the roster says "the slopes below Mount Ergo". The seat follows the drawing. Which mountain?' },
  { id: 'Q-54', realms: ['IHU', 'SOY'], question: 'The model puts Ossi Luni (former Hengyang, Soyano\'s) on the same island as Hol\'s Great Volcano (Ihuy\'s seat). One owner per island gives it to Ihuy; Soyano\'s seat Ileslia is on the northernmost Sun isle (land_island_023). Agree?' },
  { id: 'Q-55', realms: ['OLE', 'HAL', 'MIR'], question: 'The drawing writes Gelbus and Luminor (Olen) on the lowland east of Mirolon, which the model makes part of the eastern mainland (land_eastern_mainland), so Olen, an Ember Lands realm, stands alone on the East and South Lands\' landmass (the olen_lowland barrier keeps it out of the Sun Desert and the East Lands beyond). Halia\'s salt coast stands on the arm of the Mirolon peninsula east of Miherta\'s tongue, on the central mainland with Mirolon. Keep Olen on that lowland, or move it to an isle off Mirolon\'s south coast?' },
  { id: 'Q-56', realms: ['HIR', 'TIR'], question: 'Hirolon claims the crests of its proposed ring (the Hiloff Rim from Hirolon Head to the Hilorn mouth, and the Grano; hirolon.md 2.2) and Tirlan grows inside it from Tirbur at the Hilorn\'s head-streams. Accept the ring as Hirolon\'s fixed land?' },
  { id: 'Q-57', realms: ['KIN'], question: 'Kingson claims the model\'s whole Kingson Vale plain (plain_kingson_vale, about 200 by 300 px including the gorge), larger than its three roster states. Keep the whole vale, or claim only the valley floor?' },
  { id: 'Q-58', realms: ['ZOL', 'HRR', 'ANE'], question: 'Ten wild lands are left unowned (Mount Ergo, Mount Argul, the Reeto caves, the high Melty glaciers, the Kherith Isles, the Abyss, the Lustras Hills, the Herrodon crest, the heart of the Fallen Forest, the high snows of the Magic Mountains); every one is proposed in its dossier, and whether the game accepts ownerless states is still to be verified in the Linux run (ADR 0069). Where a wild land meets a realm\'s claim the claim wins: Zol\'s Mistake\'s claim (the roster\'s "Edvoid\'s Mistake" coast, which the model\'s zone puts on the Magical Lands\' northern tip at about x 3555 to 3645, y 868 to 892) cuts the eastern end of the Herrodon crest. Keep them unowned, or give each to the realm that borders it as the old map did; and is that northern tip Zol\'s?' },
  { id: 'Q-59', realms: [], question: 'Realm sizes follow the roster\'s stated extent where it gives a state count and the old map\'s state count otherwise (WEIGHT); in regions where the roster states fewer states than the land holds (the Magical Lands most of all) the realms grow larger than their extent, or the wild lands must grow. Accept, or state extents for the remaining realms?' },
  { id: 'Q-60', realms: ['MAG', 'YAV', 'ANE'], question: 'Not placed as wild land: the Lost Lands (the drawn Lost and Filion labels lie where Andos Enda\'s seat stands), Dragon Mountain\'s summit (the roster gives Yavieth the mountain), the dune sea (Wahatud\'s oases), the Plutondo Dunes (Rhachia\'s seat stands in them), the Cursed Square (a reef on the water) and the Dark Lands\' Death Islands (no land in the model). Agree?' },
  { id: 'Q-61', realms: ['ELD'], question: 'The roster puts Eldafaen on the southern rift shore and its Archive at the southern end of the rift coast; the old map\'s seat and the drawn Endelond label lie in the north-east of the Magical Lands by the Fallen Forest. The seat follows the roster (south of the Rift Narrows). Which is right, and is Endelond a separate part?' },
  { id: 'Q-62', realms: ['SEI', 'WND', 'SNT', 'HLN', 'LEN', 'FNG'], question: 'The Triton realms without sites sit on the islands the drawing labels or, where it does not, on the islands the old map gave them: the Seite Islands on the long isle under their label, the Windy Lands on the south of Raerby\'s arc, Santon on the outer western arc, Halenor on the isle by the Kilos Sound (land_island_059), the Lens on the narrow isle east of Adel, Fineger on the northernmost isle. Agree?' },
]);
// What the import's reading of the drawing does that the model does not, measured on the land of commit 95324a05
// (annotations force the model's land and sea outside a 6-px coast band); for the map lead, not the owner.
export const IMPORT_OBSERVATIONS = Object.freeze([
  'Every landmass the realms stand on matches the model\'s lands: the West and Cold Lands are one land at the neck, the rift coast belongs to the Central Mainland, and the Ember Lands island, the Nether and the East and South Lands are three separate lands.',
  'The model\'s island land_island_009 reads as two pieces (the drawn passage between Pollos and Benan): Pollos and Benan stand on the northern piece, Nondondor on the southern. Each piece holds a seat, so no realm is cut off.',
  'Mirolon\'s eastern lowland, where the drawing writes Olen, is part of the eastern mainland in the model and the import, not of the Mirolon peninsula (owner question Q-55).',
  'Three capital sites stand on water or within 3 px of the coast as the import reads the land and are moved to the nearest land: Yeldenne\'s landing (63 px), Hunhun (4 px) and Mora (3 px). The model\'s site positions may want the same correction.',
  'The workspace\'s common/country_tags holds only the 19 October world\'s 305 old Y tags (00_zin_countries.txt) and the dynamic tags; the roster\'s 156 tags are written by the mod\'s build to common/country_tags/01_zin_realms.txt (tools/content/modules/countries.mjs). Until the build has written it, the tool refuses every realm (MAP_WORLD_REALM_TAG_UNKNOWN).',
]);

// ---------------------------------------------------------------------------------------------------- helpers
const round = (v, d = 0) => { const f = 10 ** d; return Math.round(v * f) / f; };
const ip = p => [Math.round(p[0]), Math.round(p[1])];

export function featureIndex(world) {
  const g = world.geography, m = world.repaired, idx = new Map();
  for (const s of g.sites) idx.set(s.id, { kind: 'site', point: toPx(s.at), raw: s });
  for (const p of g.places) idx.set(p.id, { kind: 'place', point: toPx(p.at), raw: p });
  for (const v of g.volcanoes) idx.set(v.id, { kind: 'volcano', point: toPx(v.at), raw: v });
  for (const p of g.passes) idx.set(p.id, { kind: 'pass', point: toPx(p.position), raw: p });
  for (const r of g.ranges) idx.set(r.id, { kind: 'range', path: r.path.map(toPx), halfWidthPx: r.halfWidth * FRAME.width, raw: r });
  const riverPaths = new Map((m.rivers ?? []).filter(r => r.geometry?.type === 'LineString').map(r => [r.id, r.geometry.coordinates.map(toPx)]));
  for (const r of g.rivers) idx.set(r.id, { kind: 'river', source: r.source ? toPx(r.source) : null, mouth: r.mouth ? toPx(r.mouth) : null, path: riverPaths.get(r.id) ?? null, raw: r });
  // the rivers of the waters the owner closed (drawing_surface.mjs CLOSED_WATERS) run where the model has sea
  for (const w of CLOSED_WATERS) if (w.river) idx.set(w.river.id, { kind: 'river', source: w.river.path[0], mouth: w.river.path.at(-1), path: w.river.path.map(p => [...p]), raw: { id: w.river.id, name: w.river.name } });
  for (const s of g.straits) idx.set(s.id, { kind: 'strait', ends: s.between.map(toPx), raw: s });
  for (const l of g.lakes) idx.set(l.id, { kind: 'lake', rings: l.polygons.map(r => r.map(toPx)), raw: l });
  g.lands.forEach((l, k) => idx.set(l.id, { kind: 'land', index: k, rings: l.polygons.map(r => r.map(toPx)), raw: l }));
  for (const k of ['forests', 'deserts', 'marshes', 'ice', 'plains', 'hills']) for (const f of m[k] ?? []) idx.set(f.id, { kind: 'area', rings: areaRings(f.geometry), raw: f });
  for (const r of m.regions) idx.set(r.id, { kind: r.kind === 'zone' ? 'zone' : 'region', rings: areaRings(r.geometry), raw: r });
  return idx;
}
/** Outer and hole rings of a GeoJSON area in pixels (even-odd fill gives the area). */
function areaRings(geometry) {
  const parts = geometry.type === 'Polygon' ? [geometry.coordinates] : geometry.type === 'MultiPolygon' ? geometry.coordinates : [];
  return parts.flat().map(r => r.map(toPx));
}
function pathPoint(path, t) {
  const lens = [0];
  for (let k = 1; k < path.length; k++) lens.push(lens[k - 1] + Math.hypot(path[k][0] - path[k - 1][0], path[k][1] - path[k - 1][1]));
  const target = Math.max(0, Math.min(1, t)) * lens[lens.length - 1];
  for (let k = 1; k < path.length; k++) if (lens[k] >= target) { const f = lens[k] === lens[k - 1] ? 0 : (target - lens[k - 1]) / (lens[k] - lens[k - 1]); return [path[k - 1][0] + f * (path[k][0] - path[k - 1][0]), path[k - 1][1] + f * (path[k][1] - path[k - 1][1])]; }
  return path[path.length - 1];
}
const ringCentroid = ring => [ring.reduce((s, p) => s + p[0], 0) / ring.length, ring.reduce((s, p) => s + p[1], 0) / ring.length];

/** Mask (zone grid) of rings filled even-odd. */
function gridMaskOfRings(rings) {
  const scaled = rings.map(r => r.map(p => [p[0] / ZONE_GRID.cell, p[1] / ZONE_GRID.cell]));
  return fillRings(scaled, new Uint8Array(ZONE_GRID.w * ZONE_GRID.h), 1, ZONE_GRID.w, ZONE_GRID.h);
}
/** Chamfer distance (in cells) inside a mask to its outside. */
function insideDistance(mask, w, h) {
  const INF = 1e9, d = new Float64Array(w * h);
  for (let i = 0; i < d.length; i++) d[i] = mask[i] ? INF : 0;
  const a = 1, b = Math.SQRT2;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const i = y * w + x; if (!d[i]) continue;
    let v = d[i];
    if (x > 0) v = Math.min(v, d[i - 1] + a); else v = Math.min(v, a);
    if (y > 0) { v = Math.min(v, d[i - w] + a); if (x > 0) v = Math.min(v, d[i - w - 1] + b); if (x + 1 < w) v = Math.min(v, d[i - w + 1] + b); } else v = Math.min(v, a);
    d[i] = v;
  }
  for (let y = h - 1; y >= 0; y--) for (let x = w - 1; x >= 0; x--) {
    const i = y * w + x; if (!d[i]) continue;
    let v = d[i];
    if (x + 1 < w) v = Math.min(v, d[i + 1] + a); else v = Math.min(v, a);
    if (y + 1 < h) { v = Math.min(v, d[i + w] + a); if (x + 1 < w) v = Math.min(v, d[i + w + 1] + b); if (x > 0) v = Math.min(v, d[i + w - 1] + b); } else v = Math.min(v, a);
    d[i] = v;
  }
  return d;
}

/**
 * The roster additions as map realms: every row seated on the drawing (drawnSeat), in `additions` or moved to `realms`, with an
 * empty capital site (they have no site in the model), in key order so a move between sections seats them the same.
 */
export const additionRealms = roster => drawnSeatRows(roster).map(a => ({ ...a, capital: { name: null, siteId: null }, addition: a }));
/** An addition's seat: ADDITION_ANCHORS, else the drawn region roster_additions.mjs seated it on. */
const additionAnchor = r => ADDITION_ANCHORS[r.tag] ?? (r.addition.capital?.point ? { at: r.addition.capital.point, method: r.addition.capital.drawnRegion ? 'drawn region' : 'drawn label', basis: r.addition.capital.basis } : null);
/** Every tag the map may place: the realms and the additions. */
export const mapTags = roster => new Set([...roster.realms, ...(roster.additions ?? [])].map(r => r.tag));

// Realms the owner retired that the roster still lists until their content is removed: they get no land on the map.
// Yeldenne is a town in Pertolor's land, not a country (decision K56).
export const RETIRED_REALMS = new Set(['YEL']);
/** The realms the map places: the site realms (less the retired), then the additions unless `additions` is false. */
export const mapRealms = (roster, { additions = true } = {}) => [...roster.realms.filter(r => !RETIRED_REALMS.has(r.tag) && !drawnSeat(r)), ...(additions ? additionRealms(roster) : [])];

// ---------------------------------------------------------------------------------------------------- the build
export async function buildRealmSeeds({ world: given, drawing = true, additions = true } = {}) {
  const world = given ?? await loadWorld({ drawing, marginPx: PLACE.marginPx });
  const W = FRAME.width, H = FRAME.height;
  // the roster additions (K94, K96) stand on the map beside the realms; their content comes later (map rebuild M11)
  const realms = mapRealms(world.roster, { additions });
  const byKey = new Map(realms.map(r => [r.key, r]));
  const features = featureIndex(world);
  const feature = id => { const f = features.get(id); if (!f) throw new Error(`unknown model feature ${id}`); return f; };
  const issues = [];
  const zoneAt = (x, y) => world.zones[Math.min(ZONE_GRID.h - 1, Math.floor(y / ZONE_GRID.cell)) * ZONE_GRID.w + Math.min(ZONE_GRID.w - 1, Math.floor(x / ZONE_GRID.cell))];
  const inEdge = (x, y) => x < PLACE.edgeClearPx.x || x >= W - PLACE.edgeClearPx.x || y < PLACE.edgeClearPx.y || y >= H - PLACE.edgeClearPx.y;
  const safeAt = (x, y) => x >= 0 && y >= 0 && x < W && y < H && world.safe[y * W + x] === 1 && !inEdge(x, y);
  // landmasses: 4-connected components of the land the import reads (full resolution); a strait of any width splits
  const comps = components(world.surface, W, H);
  const compAt = p => comps.labels[Math.floor(p[1]) * W + Math.floor(p[0])];
  const landAt = p => { const k = world.landIndex[Math.floor(p[1]) * W + Math.floor(p[0])]; return k >= 0 ? world.geography.lands[k].id : null; };
  const wildLandIds = new Set(WILD_LANDS.filter(w => w.land).map(w => w.land)); // a wild island takes no seed
  const landPixels = new Map();
  for (let i = 0; i < world.landIndex.length; i++) { const k = world.landIndex[i]; if (k >= 0) { const id = world.geography.lands[k].id; landPixels.set(id, (landPixels.get(id) ?? 0) + 1); } }

  // ---- old frame to new frame
  const oldCentre = new Map();
  for (const list of Object.values(world.centres.countries)) for (const s of list) oldCentre.set(s.id, [s.centre[0], H - s.centre[1]]);
  const oldCapitalState = new Map(world.assignment.capitals.map(c => [c.tag, c.state]));
  const sites = new Map(world.geography.sites.map(s => [s.id, s]));
  const anchors = [];
  for (const r of realms) {
    const s = sites.get(r.capital.siteId), o = oldCentre.get(oldCapitalState.get(r.tag));
    if (s && o) { const n = toPx(s.at); anchors.push({ region: r.region, old: o, d: [n[0] - o[0], n[1] - o[1]] }); }
  }
  const field = (p, region) => {
    const list = anchors.filter(a => a.region === region);
    const mean = list.length ? [list.reduce((s, a) => s + a.d[0], 0) / list.length, list.reduce((s, a) => s + a.d[1], 0) / list.length] : [0, 0];
    let sw = FIELD.priorWeight, sx = FIELD.priorWeight * mean[0], sy = FIELD.priorWeight * mean[1];
    for (const a of list) { const w = Math.exp(-((p[0] - a.old[0]) ** 2 + (p[1] - a.old[1]) ** 2) / (2 * FIELD.sigmaPx ** 2)); sw += w; sx += w * a.d[0]; sy += w * a.d[1]; }
    return [sx / sw, sy / sw];
  };
  const project = (o, region) => { const d = field(o, region); return [o[0] + d[0], o[1] + d[1]]; };

  // ---- polygons: claims, exclusions, unowned
  const polygonFromMask = mask => outlines(mask, ZONE_GRID.w, ZONE_GRID.h, ZONE_GRID.cell, { tolPx: POLYGON.tolPx, minAreaPx: POLYGON.minAreaPx });
  const zoneLandMask = zoneName => {
    const m = new Uint8Array(ZONE_GRID.w * ZONE_GRID.h);
    for (let c = 0; c < m.length; c++) if (world.zones[c] === zoneName && world.zoneLand[c]) m[c] = 1;
    return m;
  };
  const bandMaskOf = ({ range, from, to, radiusPx }) => {
    const f = feature(range);
    const p = f.path.slice(from ?? 0, to === undefined ? undefined : to + 1);
    const r = Math.max(POLYGON.bandMinRadiusPx, radiusPx ?? f.halfWidthPx);
    return bandMask(p, r, ZONE_GRID.w, ZONE_GRID.h, ZONE_GRID.cell);
  };
  const bandPolygons = band => polygonFromMask(bandMaskOf(band));
  const areaMaskOf = (id, erodePx = 0) => {
    const m = gridMaskOfRings(feature(id).rings);
    return erodePx > 0 ? erodeBox(m, Math.round(erodePx / ZONE_GRID.cell), ZONE_GRID.w, ZONE_GRID.h) : m;
  };
  const areaPolygons = id => polygonFromMask(areaMaskOf(id));
  const landPolygons = id => polygonFromMask(gridMaskOfRings(feature(id).rings));

  const claims = new Map(), claimNotes = new Map(), claimSpecs = new Map();
  for (const [tag, list] of Object.entries(CLAIMS)) {
    const polys = [], notes = [], specs = [];
    for (const c of list) {
      let p;
      if (c.zone) p = polygonFromMask(zoneLandMask(c.zone));
      else if (c.land) p = landPolygons(c.land);
      else if (c.area) p = areaPolygons(c.area);
      else if (c.band) p = bandPolygons(c.band);
      polys.push(...p);
      specs.push({ kind: c.zone ? 'zone' : c.land ? 'land' : c.area ? 'area' : 'band', polygons: p });
      notes.push({ source: c.zone ? `zone ${c.zone}` : c.land ? `land ${c.land}` : c.area ? `area ${c.area}` : `band along ${c.band.range}`, polygons: p.length, basis: c.basis });
    }
    claims.set(tag, polys); claimNotes.set(tag, notes); claimSpecs.set(tag, specs);
  }
  // Wild lands are built as masks on the zone grid; land a realm claims is cut out of them (a claim is the roster's or
  // the canon's fixed land, so it wins over a dossier's proposed wild land), with WILD.claimClearancePx between them.
  const claimMask = gridMaskOfRings([...claims.values()].flat());
  const claimGuard = dilateBox(claimMask, Math.ceil(WILD.claimClearancePx / ZONE_GRID.cell), ZONE_GRID.w, ZONE_GRID.h);
  const wildReport = [];
  for (const wl of WILD_LANDS) {
    let m;
    if (wl.circle) m = gridMaskOfRings([circleRing(feature(wl.circle.feature).point, wl.circle.radiusPx)]);
    else if (wl.path) m = bandMask(wl.path.points, wl.path.radiusPx, ZONE_GRID.w, ZONE_GRID.h, ZONE_GRID.cell);
    else if (wl.band) m = bandMaskOf(wl.band);
    else if (wl.area) m = areaMaskOf(wl.area.id, wl.area.erodePx ?? 0);
    else if (wl.land) m = dilateBox(gridMaskOfRings(feature(wl.land).rings), Math.ceil(WILD.landCoverPx / ZONE_GRID.cell), ZONE_GRID.w, ZONE_GRID.h);
    let cut = 0;
    for (let c = 0; c < m.length; c++) if (m[c] && claimGuard[c]) { m[c] = 0; cut++; }
    const p = polygonFromMask(m);
    wildReport.push({ id: wl.id, name: wl.name, kind: wl.circle ? 'circle' : wl.band || wl.path ? 'band' : wl.area ? 'area' : 'land', ...(wl.allGround ? { allGround: true } : {}), polygons: p, basis: wl.basis, ...(cut ? { cutByClaimsPx: cut * ZONE_GRID.cell ** 2 } : {}), ...(wl.land ? { land: wl.land } : {}) });
  }
  // the barriers keep a region's realms out of its neighbours' lands; an addition stands where its drawn place is, and
  // its roster region is only the plan's grouping (the Noris belt's region is an open question), so no barrier holds it
  const regionOf = tag => { const r = realms.find(x => x.tag === tag); return r.addition ? null : r.region; };
  // natural borders as one-sided bands (built after the capitals, below); the per-realm lists start empty
  const borderExclusions = new Map(), borderReport = [];
  const exclusionsFor = region => BARRIERS.flatMap(b => b.sides.filter(s => s.keepOut.includes(region)).map(s => ({ barrier: b.id, name: s.name, polygon: s.polygon })));

  // ---- capitals
  const placed = []; // { tag, p }
  const forbiddenCache = new Map();
  const forbiddenFor = tag => {
    if (forbiddenCache.has(tag)) return forbiddenCache.get(tag);
    const own = exclusionsFor(regionOf(tag)).map(e => e.polygon);
    const others = [...claims].filter(([t]) => t !== tag).flatMap(([, ps]) => ps);
    const f = { own, others: [...others, ...wildReport.flatMap(w => w.polygons)] };
    forbiddenCache.set(tag, f);
    return f;
  };
  const acceptable = (tag, x, y, { comp = null, extra = null } = {}) => {
    if (!safeAt(x, y)) return false;
    if (comp !== null && comps.labels[y * W + x] !== comp) return false;
    for (const q of placed) if (q.tag !== tag && Math.hypot(q.p[0] - x, q.p[1] - y) < PLACE.minSeparationPx) return false;
    const f = forbiddenFor(tag);
    if (pointInPolygons(x, y, f.own) || pointInPolygons(x, y, f.others)) return false;
    if (extra && !extra(x, y)) return false;
    return true;
  };
  const snap = (tag, start, reach, opts = {}) => {
    const cx = Math.round(start[0]), cy = Math.round(start[1]);
    for (let r = 0; r <= reach; r++) {
      let best = null, bd = Infinity;
      for (let dy = -r; dy <= r; dy++) for (let dx = -r; dx <= r; dx++) {
        if (Math.max(Math.abs(dx), Math.abs(dy)) !== r) continue;
        const x = cx + dx, y = cy + dy;
        if (!acceptable(tag, x, y, opts)) continue;
        const d = dx * dx + dy * dy;
        if (d < bd) { bd = d; best = [x, y]; }
      }
      if (best) return { p: best, distPx: round(Math.sqrt(bd), 1) };
    }
    return null;
  };
  const poleOf = (rings, compHint = null) => {
    const m = gridMaskOfRings(rings);
    for (let c = 0; c < m.length; c++) {
      if (!m[c]) continue;
      const x = (c % ZONE_GRID.w) * ZONE_GRID.cell + 2, y = Math.floor(c / ZONE_GRID.w) * ZONE_GRID.cell + 2;
      if (!safeAt(x, y) || (compHint !== null && comps.labels[y * W + x] !== compHint)) m[c] = 0;
    }
    const d = insideDistance(m, ZONE_GRID.w, ZONE_GRID.h);
    let best = -1, bd = 0;
    for (let c = 0; c < d.length; c++) if (m[c] && d[c] > bd) { bd = d[c]; best = c; }
    if (best < 0) return ringCentroid(rings[0]);
    return [(best % ZONE_GRID.w) * ZONE_GRID.cell + 2, Math.floor(best / ZONE_GRID.w) * ZONE_GRID.cell + 2];
  };
  const sidePoint = (rings, side) => {
    const pts = rings.flat();
    if (side === 'west') { const p = pts.reduce((a, b) => (b[0] < a[0] ? b : a)); return [p[0] + 12, p[1]]; }
    if (side === 'north') { const p = pts.reduce((a, b) => (b[1] < a[1] ? b : a)); return [p[0], p[1] - 10]; }
    return ringCentroid(rings[0]);
  };
  // an edge of an area or land: its farthest point that way, moved PLACE.edgeInPx inward
  const edgePoint = (rings, side) => {
    const pts = rings.flat(), [axis, sign] = { north: [1, -1], south: [1, 1], west: [0, -1], east: [0, 1] }[side];
    const p = pts.reduce((a, b) => (b[axis] * sign > a[axis] * sign ? b : a));
    return axis ? [p[0], p[1] - sign * PLACE.edgeInPx] : [p[0] - sign * PLACE.edgeInPx, p[1]];
  };
  const shift = (p, a) => (a.offset ? [p[0] + a.offset[0], p[1] + a.offset[1]] : p);
  const resolveAnchor = (a, r) => {
    if (a.at) return { start: a.at, method: a.method ?? 'drawn label', source: `world (${a.at[0]}, ${a.at[1]})` };
    if (a.label) {
      const l = drawnLabelPoints().find(x => x.name === a.label && x.at);
      if (!l) throw new Error(`${r.tag}: no drawn label ${a.label}`);
      return { start: shift(l.at, a), method: 'drawn label', source: `label ${a.label}` };
    }
    if (a.area && a.side && a.side !== 'centre') return { start: shift(edgePoint(feature(a.area).rings, a.side), a), method: 'model area edge', source: `${a.area} (${a.side})` };
    if (a.land && (a.side === 'south' || a.side === 'east')) return { start: shift(edgePoint(feature(a.land).rings, a.side), a), method: 'model land edge', source: `${a.land} (${a.side})`, comp: null };
    if (a.old) {
      const o = oldCentre.get(oldCapitalState.get(r.tag));
      return { start: project(o, r.region), method: 'old capital', source: `old state ${oldCapitalState.get(r.tag)} at (${round(o[0])}, ${round(o[1])}) moved by the displacement field` };
    }
    if (a.area) return { start: poleOf(feature(a.area).rings), method: 'model area', source: a.area };
    if (a.land) { const f = feature(a.land); return { start: a.side === 'west' || a.side === 'north' ? sidePoint(f.rings, a.side) : poleOf(f.rings), method: 'model land', source: a.land, comp: null }; }
    const f = feature(a.feature);
    let p;
    if (f.kind === 'range' && a.extreme) { const [axis, sign] = { north: [1, -1], south: [1, 1], west: [0, -1], east: [0, 1] }[a.extreme]; p = f.path.reduce((q, v) => (v[axis] * sign > q[axis] * sign ? v : q)); }
    else if (f.kind === 'range') p = pathPoint(f.path, a.t ?? 0.5);
    else if (f.kind === 'river') p = a.end === 'mouth' ? f.mouth : f.source;
    else if (f.kind === 'strait') p = f.ends[a.end ?? 0];
    else if (f.kind === 'lake') p = sidePoint(f.rings, a.side ?? 'centre');
    else p = f.point;
    if (a.offset) p = [p[0] + a.offset[0], p[1] + a.offset[1]];
    return { start: p, method: 'model feature', source: a.feature };
  };

  // ---- the additions' seats on the drawing (map rebuild M11): the model's island names and the drawn islands disagree
  // where a sheet registers poorly (Triton's Islands), and several additions share small drawn regions
  const regionMask = world.classes && existsSync(DRAWN_REGION_MASK) ? new Uint16Array(readFileSync(DRAWN_REGION_MASK).buffer.slice(0)) : null;
  const regionRows = regionMask ? JSON.parse(readFileSync(DRAWN_REGIONS, 'utf8')).regions : null;
  // an island seat: the drawn island nearest the model's island that holds no other realm's point, at its safe pixel
  // nearest the middle of its safe land
  const freeIsle = (tag, start) => {
    const R = SEAT.isleReachPx, taken = new Set(placed.filter(q => q.tag !== tag).map(q => compAt(q.p)));
    const near = new Map();
    for (let y = Math.max(0, Math.round(start[1]) - R); y < Math.min(H, Math.round(start[1]) + R); y++) for (let x = Math.max(0, Math.round(start[0]) - R); x < Math.min(W, Math.round(start[0]) + R); x++) {
      if (!safeAt(x, y)) continue;
      const c = comps.labels[y * W + x];
      if (c < 0 || taken.has(c)) continue;
      const d = Math.hypot(x - start[0], y - start[1]), e = near.get(c) ?? { d: Infinity, sx: 0, sy: 0, n: 0, px: [] };
      e.d = Math.min(e.d, d); e.sx += x; e.sy += y; e.n++; e.px.push(x, y); near.set(c, e);
    }
    const best = [...near.values()].filter(e => e.n >= SEAT.isleMinSafePx).sort((p, q) => p.d - q.d)[0];
    if (!best) return null;
    const mx = best.sx / best.n, my = best.sy / best.n;
    let p = null, bd = Infinity;
    for (let k = 0; k < best.px.length; k += 2) { const d = (best.px[k] - mx) ** 2 + (best.px[k + 1] - my) ** 2; if (d < bd) { bd = d; p = [best.px[k], best.px[k + 1]]; } }
    return { p, why: `the nearest drawn island with no other seat (${round(best.d)} px from the model's)` };
  };
  // a crowded drawn region: the region's safe pixel farthest from the other realms' points near it
  const spreadInRegion = (tag, start, name) => {
    if (!regionMask || !name) return null;
    const ids = regionRows.map((g, i) => (g.name === name && g.box ? i + 1 : 0)).filter(Boolean);
    if (!ids.length) return null;
    const id = ids.sort((a, b) => Math.hypot(...regionRows[a - 1].centroid.map((v, k) => v - start[k])) - Math.hypot(...regionRows[b - 1].centroid.map((v, k) => v - start[k])))[0];
    const [x0, y0, x1, y1] = regionRows[id - 1].box, reach = SEAT.crowdPx;
    const others = placed.filter(q => q.tag !== tag && q.p[0] > x0 - reach && q.p[0] < x1 + reach && q.p[1] > y0 - reach && q.p[1] < y1 + reach).map(q => q.p);
    if (!others.some(o => Math.hypot(o[0] - start[0], o[1] - start[1]) < reach)) return null;
    let p = null, bd = -1;
    for (let y = y0; y <= y1; y += SEAT.strideCells) for (let x = x0; x <= x1; x += SEAT.strideCells) {
      if (regionMask[y * W + x] !== id || !safeAt(x, y)) continue;
      const d = Math.min(...others.map(o => Math.hypot(o[0] - x, o[1] - y)));
      if (d > bd + 1e-9) { bd = d; p = [x, y]; }
    }
    return p ? { p, why: `spread in the crowded drawn ${name} (${round(bd)} px from the nearest other seat)` } : null;
  };

  const records = new Map();
  for (const r of realms) records.set(r.tag, { tag: r.tag, key: r.key, name: r.name, region: r.region, subRegion: r.subRegion, capitalName: r.capital.name, conflicts: [], proposed: [] });
  // sited capitals first (fixed; snapped only when the site is not on safe land)
  for (const r of realms) {
    const s = sites.get(r.capital.siteId);
    if (!s || CAPITAL_ANCHORS[r.tag]?.overridesSite) continue;
    const rec = records.get(r.tag), start = toPx(s.at), p0 = ip([Math.floor(start[0]), Math.floor(start[1])]);
    let p = p0, dist = 0;
    if (world.safe[p0[1] * W + p0[0]] !== 1) {
      const sn = snap(r.tag, start, PLACE.snapReachPx);
      if (!sn) { issues.push(`${r.tag}: site ${s.id} is not on land and no land is within ${PLACE.snapReachPx} px`); continue; }
      p = sn.p; dist = sn.distPx;
      rec.conflicts.push(`The capital site ${s.id} (${round(start[0])}, ${round(start[1])}) is not on the land the import reads (or within ${PLACE.marginPx} px of its coast); the nearest acceptable land is ${dist} px away.`);
    }
    rec.capital = { point: p, method: 'site', source: s.id, snapPx: dist, status: 'canon' };
    placed.push({ tag: r.tag, p });
  }
  const seatCapital = r => {
    if (records.get(r.tag).capital || (sites.get(r.capital.siteId) && !CAPITAL_ANCHORS[r.tag]?.overridesSite)) return;
    const a = r.addition ? additionAnchor(r) : CAPITAL_ANCHORS[r.tag] ?? { old: true, basis: 'No canon anchor; the old map\'s capital state, moved into the new frame.' };
    if (!a) { issues.push(`${r.tag}: a roster addition with no seat (ADDITION_ANCHORS or a drawn region)`); return; }
    const res = resolveAnchor(a, r);
    if (r.addition && world.classes) {
      const moved = a.land ? freeIsle(r.tag, res.start) : a.method === 'drawn region' ? spreadInRegion(r.tag, res.start, r.addition.capital.drawnRegion) : null;
      if (moved) { res.method = `${res.method}, ${moved.why}`; res.start = moved.p; }
    }
    const sn = snap(r.tag, res.start, PLACE.snapReachPx);
    const rec = records.get(r.tag);
    if (!sn) { issues.push(`${r.tag}: no acceptable land within ${PLACE.snapReachPx} px of the anchor (${round(res.start[0])}, ${round(res.start[1])})`); return; }
    rec.capital = { point: sn.p, method: res.method, source: res.source, anchor: ip(res.start), snapPx: sn.distPx, basis: a.basis, status: 'proposed' };
    rec.proposed.push(`Capital ${r.capital.name ?? '(unnamed)'}: ${a.basis}`);
    if (sn.distPx > 60) rec.conflicts.push(`The anchor (${ip(res.start).join(', ')}) is ${sn.distPx} px from the nearest acceptable land; check the placement.`);
    placed.push({ tag: r.tag, p: sn.p });
  };
  // the roster realms first; with the drawing, the additions after the drawn labels have moved the realms' capitals
  // (below), so an addition spreads from where its neighbours finally stand
  for (const r of realms) if (!r.addition || !world.classes) seatCapital(r);
  // ---- the drawing's labels place the realms (map rebuild M7)
  if (world.classes) {
    const labels = drawnLabelPoints().filter(l => LABEL.kinds.includes(l.kind) || LABEL.ownKinds.includes(l.kind));
    // a label is a place of the realm only when it is read as a land, city, island or the realm's own named ground
    const labelPass = r => {
      const rec = records.get(r.tag);
      if (!rec.capital) return;
      // own labels: the realm's name or its capital's; former labels: the lands it took in (formerLabels)
      const own = new Set([r.name, r.capital?.name].filter(Boolean).map(labelKey));
      const former = new Set((r.formerLabels ?? []).map(x => x.replace(/\s*\(.*\)$/u, '')).map(labelKey).filter(k => !own.has(k)));
      const c = rec.capital.point;
      const dist = l => Math.hypot(l.at[0] - c[0], l.at[1] - c[1]);
      // a drawn region the owner moved the realm off (REGION_LEAVES) no longer places it
      const left = new Set((REGION_LEAVES[r.tag]?.regions ?? []).map(labelKey));
      const ownHits = labels.filter(l => own.has(labelKey(l.name)) && !left.has(labelKey(l.name))).map(l => ({ l, d: dist(l) })).sort((x, y) => x.d - y.d || x.l.at[0] - y.l.at[0]);
      const formerHits = labels.filter(l => former.has(labelKey(l.name)) && LABEL.kinds.includes(l.kind)).map(l => ({ l, d: dist(l) })).sort((x, y) => x.d - y.d || x.l.at[0] - y.l.at[0]);
      // a former land within reach seeds the realm's growth there; it never moves the capital
      rec.formerSources = [];
      for (const { l, d } of formerHits) {
        if (d > LABEL.sourceMaxPx) continue;
        const sn = snap(r.tag, l.at, PLACE.seedSnapReachPx, { comp: compAt(c) });
        if (sn) rec.formerSources.push({ label: l.name, point: sn.p });
      }
      const hit = ownHits[0];
      if (!hit) return;
      rec.drawnLabel = { name: hit.l.name, kind: hit.l.kind, reading: hit.l.reading, at: hit.l.at, distPx: round(hit.d) };
      // the capital moves only when no label of the realm (its own or a former land's) stands near it
      const nearAny = hit.d <= LABEL.moveCapitalPx || (formerHits[0] && formerHits[0].d <= LABEL.moveCapitalPx);
      if (!nearAny) {
        const k = placed.findIndex(q => q.tag === r.tag && q.p === c);
        if (k >= 0) placed.splice(k, 1);
        const sn = snap(r.tag, hit.l.at, PLACE.snapReachPx);
        if (!sn) { placed.push({ tag: r.tag, p: c }); rec.conflicts.push(`The drawn label ${hit.l.name} (${hit.l.at.join(', ')}) has no acceptable land within ${PLACE.snapReachPx} px; the capital stays.`); return; }
        rec.capital = { ...rec.capital, point: sn.p, method: 'drawn label (M7)', movedFrom: c, movedPx: round(hit.d), snapPx: sn.distPx };
        placed.push({ tag: r.tag, p: sn.p });
      } else if (hit.d <= LABEL.sourceMaxPx) {
        const sn = snap(r.tag, hit.l.at, PLACE.seedSnapReachPx, { comp: compAt(c) });
        if (sn) rec.labelSource = sn.p;
      }
    };
    for (const r of realms) if (!r.addition) labelPass(r);
    // the additions are seated after the realms' capitals have moved, so a crowded region spreads them from where
    // their neighbours finally stand; then their own drawn labels place them as the realms' do
    for (const r of realms) if (r.addition) seatCapital(r);
    for (const r of realms) if (r.addition) labelPass(r);
  }
  for (const rec of records.values()) {
    if (!rec.capital) continue;
    const z = zoneAt(...rec.capital.point);
    rec.capital.zone = z;
    rec.capital.land = landAt(rec.capital.point);
    // the zones are coarse (straight-edged region boxes grown over the frame), so a mismatch is a note, not a conflict
    if (z && !(REGION_ZONES[rec.region] ?? []).includes(z)) rec.capital.zoneNote = `stands in the repaired model's ${z} zone, not a zone of ${rec.region}; the zones are coarse and the placement follows the drawing and the dossier`;
  }

  // ---- seeds: canon anchors, then old states on other lands
  const seedCandidates = new Map(); // comp -> [{ tag, p, from, count }]
  for (const [tag, list] of Object.entries(SEED_ANCHORS)) {
    const r = realms.find(x => x.tag === tag), rec = records.get(tag);
    rec.seeds ??= [];
    for (const a of list) {
      const res = resolveAnchor(a, r);
      const sn = snap(tag, res.start, PLACE.snapReachPx);
      if (!sn) { rec.conflicts.push(`Seed anchor ${res.source} has no acceptable land nearby; not placed.`); continue; }
      rec.seeds.push({ point: sn.p, method: res.method, source: res.source, snapPx: sn.distPx, basis: a.basis, status: 'proposed' });
      rec.proposed.push(`Seed: ${a.basis}`);
      placed.push({ tag, p: sn.p });
    }
  }
  const realmComps = tag => new Set([records.get(tag).capital?.point, ...(records.get(tag).seeds ?? []).map(s => s.point)].filter(Boolean).map(compAt));
  const compsWithPoints = () => { const m = new Map(); for (const q of placed) { const c = compAt(q.p); if (!m.has(c)) m.set(c, new Set()); m.get(c).add(q.tag); } return m; };
  const oldStatesOf = new Map();
  for (const st of world.assignment.states) { const r = byKey.get(st.realm); if (!r) continue; if (!oldStatesOf.has(r.tag)) oldStatesOf.set(r.tag, []); oldStatesOf.get(r.tag).push(st); }
  const taken = compsWithPoints();
  for (const r of realms) {
    const own = realmComps(r.tag);
    for (const st of oldStatesOf.get(r.tag) ?? []) {
      const o = oldCentre.get(st.id); if (!o) continue;
      const pr = project(o, r.region);
      const sn = snap(r.tag, pr, PLACE.seedSnapReachPx);
      if (!sn) continue;
      const c = compAt(sn.p);
      if (own.has(c)) continue;
      const cap = records.get(r.tag).capital.point;
      // only a separate land of the model: a strip the drawing's reading splits off a mainland (a sheet edge, a pencil
      // line) is not an island of the realm's
      const seedLand = landAt(sn.p);
      if (!seedLand || seedLand === landAt(cap) || (landPixels.get(seedLand) ?? 0) < PLACE.seedMinLandPx || wildLandIds.has(seedLand)) continue;
      if (Math.hypot(sn.p[0] - cap[0], sn.p[1] - cap[1]) > PLACE.seedMaxFromCapitalPx) {
        records.get(r.tag).conflicts.push(`Old state ${st.id} projects to (${sn.p.join(', ')}), ${round(Math.hypot(sn.p[0] - cap[0], sn.p[1] - cap[1]))} px from the capital, beyond ${PLACE.seedMaxFromCapitalPx} px; the old map's land there does not match the drawing, so no seed is added.`);
        continue;
      }
      if (!seedCandidates.has(c)) seedCandidates.set(c, []);
      seedCandidates.get(c).push({ tag: r.tag, p: sn.p, state: st.id, snapPx: sn.distPx });
    }
  }
  for (const [c, list] of [...seedCandidates].sort((a, b) => a[0] - b[0])) {
    const holders = taken.get(c);
    const counts = new Map();
    for (const e of list) counts.set(e.tag, (counts.get(e.tag) ?? 0) + 1);
    const order = [...counts].sort((a, b) => b[1] - a[1] || realms.findIndex(x => x.tag === a[0]) - realms.findIndex(x => x.tag === b[0]));
    if (holders && holders.size) {
      for (const [tag, n] of order) records.get(tag).conflicts.push(`${n} old state(s) of this realm fall on a land that already holds ${[...holders].join(', ')}; no seed added there.`);
      continue;
    }
    const [winner, n] = order[0];
    for (const [tag, m] of order.slice(1)) records.get(tag).conflicts.push(`${m} old state(s) fall on a land where ${winner} has ${n}; the island goes to ${winner} (one owner).`);
    const pick = list.filter(e => e.tag === winner).sort((a, b) => a.snapPx - b.snapPx || a.state - b.state)[0];
    const sn = snap(winner, pick.p, PLACE.seedSnapReachPx);
    if (!sn) continue;
    const rec = records.get(winner);
    rec.seeds ??= [];
    rec.seeds.push({ point: sn.p, method: 'old states', source: `old state ${pick.state} (${n} old state(s) on this land)`, snapPx: round(pick.snapPx + sn.distPx, 1), status: 'proposed', land: landAt(sn.p) });
    placed.push({ tag: winner, p: sn.p });
    taken.set(c, new Set([winner]));
  }

  // ---- natural borders: one-sided bands along the canon's lines
  const cross2 = (a, b, p) => (b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0]);
  const segCross = (a, b, c, d) => { const d1 = cross2(c, d, a), d2 = cross2(c, d, b), d3 = cross2(a, b, c), d4 = cross2(a, b, d); return d1 * d2 < 0 && d3 * d4 < 0; };
  /** Nearest point of a set of polylines: { d, side (+1/-1), atEnd } where atEnd means past a polyline's free end. */
  const nearestOnLines = (lines, p) => {
    let best = null;
    for (const path of lines) for (let k = 1; k < path.length; k++) {
      const a = path[k - 1], b = path[k], dx = b[0] - a[0], dy = b[1] - a[1], l2 = dx * dx + dy * dy;
      const tRaw = l2 ? ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / l2 : 0, t = Math.max(0, Math.min(1, tRaw));
      const q = [a[0] + t * dx, a[1] + t * dy], d = Math.hypot(p[0] - q[0], p[1] - q[1]);
      if (!best || d < best.d) best = { d, side: Math.sign(cross2(a, b, p)) || 1, atEnd: (k === 1 && tRaw < 0) || (k === path.length - 1 && tRaw > 1) };
    }
    return best;
  };
  const pointsOf = tag => { const rec = records.get(tag); return [rec.capital.point, ...(rec.seeds ?? []).map(s => s.point)]; };
  const ownClaimGuard = tag => dilateBox(gridMaskOfRings(claims.get(tag) ?? []), Math.ceil(NATURAL.claimClearancePx / ZONE_GRID.cell), ZONE_GRID.w, ZONE_GRID.h);
  for (const nb of NATURAL_BORDERS) {
    const [A, B] = nb.realms;
    const ca = records.get(A).capital.point, cb = records.get(B).capital.point;
    // each named line counts only where the straight line between the two seats crosses it; the seats' sides come
    // from the crossed segment (a line's left and right are consistent along its own direction)
    const crossed = [], missed = [];
    for (const id of nb.lines) {
      const path = feature(id).path;
      const k = path ? path.findIndex((q, i) => i > 0 && segCross(ca, cb, path[i - 1], q)) : -1;
      if (k > 0) crossed.push({ id, path, sideA: Math.sign(cross2(path[k - 1], path[k], ca)), sideB: Math.sign(cross2(path[k - 1], path[k], cb)) });
      else missed.push(id);
    }
    if (!crossed.length) { borderReport.push({ realms: nb.realms, lines: nb.lines, applied: false, reason: 'on this map no named line lies between the two seats (the straight line from capital to capital crosses none of them)', basis: nb.basis }); continue; }
    const r = NATURAL.bandPx;
    const bandOf = (path, side) => {
      const m = new Uint8Array(ZONE_GRID.w * ZONE_GRID.h);
      const xs = path.map(p => p[0]), ys = path.map(p => p[1]);
      const c0 = Math.max(0, Math.floor((Math.min(...xs) - r) / ZONE_GRID.cell)), c1 = Math.min(ZONE_GRID.w - 1, Math.ceil((Math.max(...xs) + r) / ZONE_GRID.cell));
      const r0 = Math.max(0, Math.floor((Math.min(...ys) - r) / ZONE_GRID.cell)), r1 = Math.min(ZONE_GRID.h - 1, Math.ceil((Math.max(...ys) + r) / ZONE_GRID.cell));
      for (let j = r0; j <= r1; j++) for (let i = c0; i <= c1; i++) {
        const n = nearestOnLines([path], [(i + 0.5) * ZONE_GRID.cell, (j + 0.5) * ZONE_GRID.cell]);
        if (n.d <= r && !n.atEnd && n.side === side) m[j * ZONE_GRID.w + i] = 1;
      }
      return m;
    };
    const applied = [];
    for (const [tag, other, otherSideOf] of [[A, B, l => l.sideB], [B, A, l => l.sideA]]) {
      const m = new Uint8Array(ZONE_GRID.w * ZONE_GRID.h), guard = ownClaimGuard(tag);
      for (const l of crossed) { const b = bandOf(l.path, otherSideOf(l)); for (let c = 0; c < m.length; c++) if (b[c] && !guard[c]) m[c] = 1; }
      const polys = polygonFromMask(m);
      const hit = pointsOf(tag).find(p => pointInPolygons(p[0], p[1], polys));
      if (hit) { borderReport.push({ realms: nb.realms, lines: crossed.map(l => l.id), applied: false, for: tag, reason: `the band on ${other}'s side holds ${tag}'s point (${hit.join(', ')})`, basis: nb.basis }); continue; }
      if (!borderExclusions.has(tag)) borderExclusions.set(tag, []);
      borderExclusions.get(tag).push({ border: `${A}|${B}`, name: `${other}'s side of ${crossed.map(l => l.id).join(' and ')}`, polygons: polys });
      applied.push(tag);
    }
    if (applied.length) borderReport.push({ realms: nb.realms, lines: crossed.map(l => l.id), ...(missed.length ? { linesNotBetweenSeats: missed } : {}), applied: true, excludedRealms: applied, basis: nb.basis });
  }

  // ---- weights and overlords
  const oldCounts = new Map(world.assignment.realms.map(x => [x.tag, x]));
  for (const r of realms) {
    const rec = records.get(r.tag), oc = oldCounts.get(r.tag);
    let target, basis;
    if (r.addition) { target = r.addition.weight.targetStates; basis = 'roster addition'; }
    else if (oc?.extentStates) { target = oc.extentStates; basis = 'roster extent'; }
    else if (oc?.states) { target = oc.states; basis = 'old map state count'; }
    else { target = r.population / WEIGHT.populationPerState; basis = 'population'; }
    const value = round(Math.min(WEIGHT.max, Math.max(WEIGHT.min, target / WEIGHT.statesPerUnit)), WEIGHT.decimals);
    rec.weight = { value, targetStates: target, basis };
    if (r.overlord) {
      const o = byKey.get(r.overlord);
      if (!o) issues.push(`${r.tag}: overlord key ${r.overlord} is not a roster realm`);
      else rec.overlord = { tag: o.tag, subjectType: r.subjectType };
    }
  }

  // ---- territory over the drawn terrain (map rebuild M7)
  const territory = world.classes ? growRealmTerritory({ world, realms, records, claims, claimSpecs, exclusionPolygons: tag => [...exclusionsFor(regionOf(tag)).map(e => e.polygon), ...(borderExclusions.get(tag) ?? []).flatMap(e => e.polygons), ...(REALM_KEEP_OUT[tag] ?? []).filter(k => k.polygon).map(k => k.polygon)], wild: wildReport, features }) : null;
  const wildLands = territory ? territory.wild : wildReport;

  // ---- assemble, in the tool's schema: points are { x, y } objects of integer world pixels
  const P = p => ({ x: p[0], y: p[1] });
  const poly = ring => ring.map(P);
  const exclusionPolygons = tag => [...exclusionsFor(regionOf(tag)).map(e => e.polygon), ...(borderExclusions.get(tag) ?? []).flatMap(e => e.polygons)];
  const countries = {
    source: 'workspace',
    realms: realms.filter(r => records.get(r.tag).capital).map(r => {
      const rec = records.get(r.tag);
      const out = { tag: r.tag, capital: P(rec.capital.point) };
      // a seed whose land went to a neighbour (one piece per landmass) is not sent
      const seeds = (rec.seeds ?? []).filter(s => !territory || territory.owns(r.tag, s.point));
      if (seeds.length < (rec.seeds ?? []).length) { rec.conflicts.push(`${(rec.seeds ?? []).length - seeds.length} seed(s) on the capital's own landmass dropped: the realm is one piece there.`); rec.seeds = seeds; }
      if (seeds.length) out.seeds = seeds.map(s => P(s.point));
      const own = territory ? territory.claims.get(r.tag) : claims.get(r.tag);
      if (own?.length) out.claim = own.map(poly);
      const ex = territory ? [] : exclusionPolygons(r.tag);
      if (ex.length) out.exclude = ex.map(poly);
      out.weight = rec.weight.value;
      if ((out.seeds?.length ?? 0) > RULES.maxSeeds || (out.claim?.length ?? 0) > RULES.maxClaimPolygons || (out.exclude?.length ?? 0) > RULES.maxExcludePolygons) issues.push(`${r.tag}: more seeds, claim or exclusion polygons than the schema allows`);
      return out;
    }),
    unowned: wildLands.flatMap(w => w.polygons).map(poly),
    islands: COUNTRIES_OPTIONS.islands,
  };
  if (countries.unowned.length > RULES.maxUnownedPolygons) issues.push(`${countries.unowned.length} unowned polygons, more than the schema's ${RULES.maxUnownedPolygons}`);
  for (const r of realms) {
    const rec = records.get(r.tag);
    rec.claim = claimNotes.get(r.tag) ?? [];
    rec.exclude = [...exclusionsFor(regionOf(r.tag)).map(e => ({ barrier: e.barrier, name: e.name })), ...(borderExclusions.get(r.tag) ?? []).map(e => ({ border: e.border, name: e.name, polygons: e.polygons.length }))];
  }
  const subjects = realms.filter(r => records.get(r.tag).overlord).map(r => ({ tag: r.tag, overlord: records.get(r.tag).overlord.tag, subjectType: records.get(r.tag).overlord.subjectType }));
  if (territory) for (const r of realms) { const t = territory.report.get(r.tag); if (t) records.get(r.tag).territory = t; }
  return { countries, records: [...records.values()], wild: wildLands, borders: borderReport, subjects, issues, world, territory: territory?.summary ?? null };
}

/**
 * Territory tuning: the model lines that also mark borders, the smallest part of a realm sent as a claim ring, the
 * guard round the wild lands (cells), the rough classes a wild
 * range or mountain keeps (a wild land drawn along a range is its rough ground, not a band of the model's), the
 * east and west wall bands (world pixels) no claim covers (the map write's impassable wall, HOI4 Agent Tools ZR-24),
 * the half width of the line no realm grows across along a strategic range outside its passes (world pixels, wide
 * enough that no diagonal step jumps it), and the disc of its own land round each realm's capital and seeds (world
 * pixels, about one mountain province across, over the land the realm may reach; land that close to points of two
 * realms is left to the map tool): the map tool gives the province under a point to its realm and refuses another
 * realm's claim over it (MAP_WORLD_REALM_CLAIM_OVERLAP).
 */
/**
 * The realms of each named drawn region on the zone grid (map rebuild M11, owner K95 and K96): every realm with a point
 * (capital or seed) in it, and the realms regionRealms gives it (its name, an addition seated on it, the K96 decisions).
 * A region with no realm is open to all; land outside the named regions (ranges, rivers, unnamed patches) is open too.
 * Reads the private mask of drawn_regions.mjs; null when it is absent (the build without the drawing).
 * Returns { allowedAt(cell) -> Set or null, report(owner) }.
 */
export function drawnRegionRealms({ grid, list, records, mask = existsSync(DRAWN_REGION_MASK) ? new Uint16Array(readFileSync(DRAWN_REGION_MASK).buffer.slice(0)) : null, rows = existsSync(DRAWN_REGIONS) ? JSON.parse(readFileSync(DRAWN_REGIONS, 'utf8')).regions : null }) {
  if (!mask || !rows) return null;
  const W = FRAME.width, cell = ZONE_GRID.cell, n = grid.w * grid.h;
  // the region of a cell: the id most of its pixels carry, when they are at least half the cell
  const regionOf = new Uint16Array(n), count = new Map();
  for (let j = 0; j < grid.h; j++) for (let i = 0; i < grid.w; i++) {
    count.clear();
    for (let y = j * cell; y < (j + 1) * cell; y++) for (let x = i * cell; x < (i + 1) * cell; x++) { const id = mask[y * W + x]; if (id) count.set(id, (count.get(id) ?? 0) + 1); }
    let best = 0, bc = 0;
    for (const [id, k] of count) if (k > bc || (k === bc && id < best)) { best = id; bc = k; }
    if (bc * 2 >= cell * cell) regionOf[j * grid.w + i] = best;
  }
  const regionAtPoint = p => {
    for (let r = 0; r <= DRAWN.pointReachPx; r++) for (let dy = -r; dy <= r; dy++) for (let dx = -r; dx <= r; dx++) {
      if (Math.max(Math.abs(dx), Math.abs(dy)) !== r) continue;
      const x = Math.round(p[0]) + dx, y = Math.round(p[1]) + dy;
      if (x >= 0 && y >= 0 && x < W && y < FRAME.height && mask[y * W + x]) return mask[y * W + x];
    }
    return 0;
  };
  const index = new Map(list.map((r, k) => [r.tag, k]));
  const rosterRealms = list.filter(r => !r.addition), additions = list.filter(r => r.addition).map(r => r.addition);
  const allowed = new Array(rows.length + 1).fill(null), outcome = new Array(rows.length + 1).fill(null);
  list.forEach((r, k) => {
    const rec = records.get(r.tag);
    for (const p of [rec.capital.point, ...(rec.seeds ?? []).map(s => s.point)]) { const id = regionAtPoint(p); if (id && rows[id - 1]?.name) (allowed[id] ??= new Set()).add(k); }
  });
  rows.forEach((g, i) => {
    if (!g.name || !g.areaPx) return;
    const rr = regionRealms(g, rosterRealms, additions);
    outcome[i + 1] = rr.outcome;
    for (const t of rr.tags) if (index.has(t) && !REGION_LEAVES[t]?.regions.includes(g.name)) (allowed[i + 1] ??= new Set()).add(index.get(t));
  });
  // a drawn patch that carries several labels has no drawn edge between them: its regions share the union of their
  // realms, and growth over the drawn terrain divides it (the nearest-label split would draw straight lines)
  const byPatch = new Map();
  rows.forEach((g, i) => { if (g.name && g.patch !== null && g.patch !== undefined) { if (!byPatch.has(g.patch)) byPatch.set(g.patch, []); byPatch.get(g.patch).push(i + 1); } });
  for (const ids of byPatch.values()) {
    if (ids.length < 2) continue;
    const union = new Set(ids.flatMap(id => [...(allowed[id] ?? [])]));
    // a region of the patch with no realm (a reading, a wild land) stays open to all
    for (const id of ids) if (allowed[id]) allowed[id] = union;
  }
  return {
    allowedAt: c => (regionOf[c] ? allowed[regionOf[c]] : null),
    report(owner) {
      const held = new Map(), tot = new Map(), realmIn = new Float64Array(list.length), realmAll = new Float64Array(list.length);
      for (let c = 0; c < n; c++) {
        const id = regionOf[c], o = owner[c];
        if (o >= 0) { realmAll[o]++; if (id && allowed[id]?.has(o)) realmIn[o]++; }
        if (!id || !rows[id - 1]?.name || !grid.land[c]) continue;
        tot.set(id, (tot.get(id) ?? 0) + 1);
        if (o >= 0 && allowed[id]?.has(o)) held.set(id, (held.get(id) ?? 0) + 1);
      }
      const regions = [...tot].sort((a, b) => a[0] - b[0]).map(([id, t]) => ({ name: rows[id - 1].name, sheet: rows[id - 1].sheet, realms: allowed[id] ? [...allowed[id]].map(k => list[k].tag) : [], outcome: outcome[id] ?? 'points only', areaPx: t * cell * cell, heldShare: allowed[id] ? round((held.get(id) ?? 0) / t, 3) : null }));
      const realms = list.map((r, k) => ({ tag: r.tag, inOwnRegionsShare: realmAll[k] ? round(realmIn[k] / realmAll[k], 3) : 0 }));
      const counted = regions.filter(g => g.heldShare !== null && g.areaPx >= DRAWN.floorMinPx), countedPx = counted.reduce((a, g) => a + g.areaPx, 0);
      const heldShare = countedPx ? round(counted.reduce((a, g) => a + g.areaPx * g.heldShare, 0) / countedPx, 3) : null;
      return { heldFloor: DRAWN.heldFloor, floorMinPx: DRAWN.floorMinPx, heldShare, regionsBelowFloor: counted.filter(g => g.heldShare < DRAWN.heldFloor).map(g => `${g.name} ${g.heldShare}`), regions, realms };
    },
  };
}
/** Drawn-region tuning: how far a point looks for its region (world pixels), the share of a region its realms must
 * hold before the report lists it (regions of at least floorMinPx, K96's threshold), the share of all those regions'
 * land their realms must hold (the test enforces it), and the smallest piece of a region (cells) fixed to its realm. */
// heldShareFloor: 0.94 since K128 (border revision 3): the new realms take pockets (forests, ranges) inside drawn regions by design.
export const DRAWN = Object.freeze({ pointReachPx: 8, heldFloor: 0.8, floorMinPx: 1500, heldShareFloor: 0.94, minPieceCells: 24 });
// foreignClaimClearPx: no realm's claim comes this near another realm's capital or seed (world pixels, to the nearest claimed
// pixel). The map tool gives each point a province of its own and refuses a claim over more than half of it
// (MAP_WORLD_REALM_CLAIM_OVERLAP); on the 4.11.1 map half of every capital's province lay within 32 px of the capital.
export const TERRITORY = Object.freeze({ rangeLinePx: 6, riverLinePx: 4, minPartPx: 64, wildGuardCells: 1, guardReachCells: 6, edgeJitterCells: 6, edgeJitterCellsScale: 20, strategicWallPx: 6, pointClearPx: 32, foreignClaimClearPx: 36, roughClasses: Object.freeze(['grey', 'black', 'brown', 'brown_range', 'red', 'white']), wallPx: SURFACE_EDGE.wallPx });
/** Claim kinds that fix land to a realm; area and band claims (the model's shapes) only seed the realm's growth. */
const FIXED_CLAIM_KINDS = new Set(['zone', 'land']);
/**
 * Drawn regions a realm no longer holds by its name (owner decisions after K96): the drawing labels the region for the
 * realm, the owner moved the realm. The region is open to the realms whose points stand in it or round it.
 */
export const REGION_LEAVES = Object.freeze({
  YEI: Object.freeze({ regions: Object.freeze(['Yeti Lands', 'Yeti Shallows']), basis: "owner, 9 November 2026: the Coldor Channel is the Long Ice, a river, and the yetis are north of it, in the Coldor Mountains' foothills north of Holdon; the drawn shelf south of the river goes to the realms of the south bank" }),
});
/**
 * Every realm's land grown over the drawn terrain on the zone grid (realm_territory.mjs), as claim rings per realm in
 * world pixels, and the wild lands redrawn on the drawn ground. Sources are each realm's capital, seeds and drawn label,
 * and the pole of each area or band claim; zone and land claims are fixed to it; its exclusions cost it
 * TERRAIN.excludeFactor (a soft wall); the wild lands are closed (a band or circle wild land keeps only its rough drawn
 * ground, TERRITORY.roughClasses); the model's range crests and river courses cost TERRAIN.lineStep to cross; targets
 * are the realms' target states over the land the realms can reach. Land in the east and west wall bands is left out.
 */
export function growRealmTerritory({ world, realms, records, claims, claimSpecs, exclusionPolygons, wild, features }) {
  const W = FRAME.width, H = FRAME.height, cell = ZONE_GRID.cell;
  // an outline of land at the frame edge runs half a cell beyond it: it is held to the frame
  const inFrame = ring => ring.map(([x, y]) => [Math.min(W - 1, Math.max(0, x)), Math.min(H - 1, Math.max(0, y))]);
  const grid = cellClasses(world.classes, W, H, cell, world.classIds.length, SURFACE_LAND);
  // the drawn land (cell majority), less the wall bands at the seam
  const wallCells = Math.ceil(TERRITORY.wallPx / cell);
  for (let j = 0; j < grid.h; j++) for (let i = 0; i < grid.w; i++) if (i < wallCells || i >= grid.w - wallCells) grid.land[j * grid.w + i] = 0;
  const n = grid.w * grid.h, list = realms.filter(r => records.get(r.tag).capital);
  // model lines: range crests and river courses
  const lines = new Uint8Array(n);
  for (const f of features.values()) {
    if (f.kind === 'range' && f.path?.length > 1) { const m = bandMask(f.path, TERRITORY.rangeLinePx, grid.w, grid.h, cell); for (let c = 0; c < n; c++) if (m[c]) lines[c] = 1; }
    if (f.kind === 'river' && f.path?.length > 1) { const m = bandMask(f.path, TERRITORY.riverLinePx, grid.w, grid.h, cell); for (let c = 0; c < n; c++) if (m[c]) lines[c] = 1; }
  }
  // borders follow the drawn regions (owner K95 and K96 of 8 November 2026): no ground noise
  const step = stepCost(grid, world.classIds, lines, TERRAIN, null);
  // wild lands on the drawn ground: a band or circle keeps its rough cells
  const rough = new Set(TERRITORY.roughClasses.map(id => world.classIds.indexOf(id)));
  const wildMask = new Uint8Array(n), wildOut = [];
  for (const w of wild) {
    const m = gridMaskOfRings(w.polygons);
    const roughOnly = (w.kind === 'band' || w.kind === 'circle') && !w.allGround;
    let px = 0;
    for (let c = 0; c < n; c++) { if (!m[c] || !grid.land[c] || (roughOnly && !rough.has(grid.cls[c]))) m[c] = 0; else { wildMask[c] = 1; px++; } }
    const polygons = px ? outlines(m, grid.w, grid.h, cell, { tolPx: 1e-6, minAreaPx: TERRITORY.minPartPx }).map(inFrame) : [];
    wildOut.push({ ...w, polygons, drawnGroundPx: px * cell * cell });
  }
  const guard = dilateBox(wildMask, TERRITORY.wildGuardCells, grid.w, grid.h);
  // sources: points, drawn labels, the poles of area and band claims
  const sourcePoints = list.map(r => { const rec = records.get(r.tag); return [rec.capital.point, ...(rec.seeds ?? []).map(s => s.point), ...(rec.labelSource ? [rec.labelSource] : []), ...(rec.formerSources ?? []).map(f => f.point)]; });
  const fixed = new Int16Array(n).fill(-1);
  list.forEach((r, k) => {
    for (const spec of claimSpecs.get(r.tag) ?? []) {
      const m = gridMaskOfRings(spec.polygons);
      if (FIXED_CLAIM_KINDS.has(spec.kind)) { for (let c = 0; c < n; c++) if (m[c] && grid.land[c] && !wildMask[c]) fixed[c] = k; continue; }
      // an area or band: its land cell farthest inside it seeds the realm
      let best = -1, bd = -1;
      const d = cellDistance(m, grid.w, grid.h);
      for (let c = 0; c < n; c++) if (m[c] && grid.land[c] && !wildMask[c] && d[c] > bd) { bd = d[c]; best = c; }
      if (best >= 0) sourcePoints[k].push([(best % grid.w) * cell + cell / 2, Math.floor(best / grid.w) * cell + cell / 2]);
    }
  });
  // a point in a wild land's guard grows from the nearest open land cell instead (within TERRITORY.guardReachCells)
  const sources = sourcePoints.map(ps => ps.map(p => {
    const c0 = cellOf(p, cell, grid.w);
    if (!guard[c0]) return c0;
    const x0 = c0 % grid.w, y0 = Math.floor(c0 / grid.w);
    let best = c0, bd = Infinity;
    for (let dy = -TERRITORY.guardReachCells; dy <= TERRITORY.guardReachCells; dy++) for (let dx = -TERRITORY.guardReachCells; dx <= TERRITORY.guardReachCells; dx++) {
      const x = x0 + dx, y = y0 + dy, c = y * grid.w + x, d = dx * dx + dy * dy;
      if (x < 0 || y < 0 || x >= grid.w || y >= grid.h || guard[c] || !grid.land[c] || d >= bd) continue;
      bd = d; best = c;
    }
    return best;
  }));
  // a realm's own points come before another realm's claim (the map tool's order: points first)
  sources.forEach((cells, k) => { for (const c of cells) if (fixed[c] >= 0 && fixed[c] !== k) fixed[c] = -1; });
  // the strategic ranges are walls no realm grows across outside their passes (K88: borders follow the impassable ranges;
  // the drawn ring can leave a gap the traced one closes)
  const wall = new Uint8Array(n);
  for (const sr of STRATEGIC_RANGES) {
    const p = sr.range.pathPx, m = bandMask(sr.range.closed ? [...p, p[0]] : p, TERRITORY.strategicWallPx, grid.w, grid.h, cell);
    for (let c = 0; c < n; c++) if (m[c]) wall[c] = 1;
    for (const ps of sr.passes) { const m2 = bandMask([ps.atPx, ps.atPx], ps.widthPx / 2 + TERRITORY.strategicWallPx, grid.w, grid.h, cell); for (let c = 0; c < n; c++) if (m2[c]) wall[c] = 0; }
  }
  // the wild lands and a guard round them, so no claim outline touches an unowned one; the walls; a realm's hard keep-outs
  const hard = list.map(r => {
    const keep = (REALM_KEEP_OUT[r.tag] ?? []).filter(k2 => k2.hard);
    if (!keep.length) return null;
    const ps = keep.filter(k2 => k2.polygon).map(k2 => k2.polygon), m = ps.length ? gridMaskOfRings(ps) : new Uint8Array(n);
    for (const k2 of keep.filter(k3 => k3.outside)) { const inside = gridMaskOfRings([STRATEGIC_RANGES.find(sr => sr.range.id === k2.outside).range.pathPx]); for (let c = 0; c < n; c++) if (!inside[c]) m[c] = 1; }
    return m;
  });
  const closedBase = (k, c) => guard[c] === 1 || wall[c] === 1 || (hard[k] !== null && hard[k][c] === 1);
  // the named drawn regions (map rebuild M11, K96): a region is open only to its realms (drawnRegionRealms)
  const drawn = drawnRegionRealms({ grid, list, records });
  const closed = drawn ? (k, c) => closedBase(k, c) || (drawn.allowedAt(c) !== null && !drawn.allowedAt(c).has(k)) : closedBase;
  // a region of one realm is that realm's land, fixed like a claim (the canon's claims and walls win), so it stays the
  // realm's even where another region lies between it and the capital; regions of several realms are shared by growth
  let regionFixedCells = 0;
  // land within TERRITORY.pointClearPx of another realm's point is left to growth: the map tool refuses a claim over a
  // point's province
  const nearPoint = new Int16Array(n).fill(-1);
  if (drawn) {
    const rc = Math.ceil(TERRITORY.pointClearPx / cell);
    list.forEach((r, k) => {
      const rec = records.get(r.tag);
      for (const p of [rec.capital.point, ...(rec.seeds ?? []).map(s2 => s2.point)]) {
        const c0 = cellOf(p, cell, grid.w), x0 = c0 % grid.w, y0 = Math.floor(c0 / grid.w);
        for (let dy = -rc; dy <= rc; dy++) for (let dx = -rc; dx <= rc; dx++) {
          const x = x0 + dx, y = y0 + dy;
          if (dx * dx + dy * dy > rc * rc || x < 0 || y < 0 || x >= grid.w || y >= grid.h) continue;
          const c = y * grid.w + x;
          nearPoint[c] = nearPoint[c] === -1 || nearPoint[c] === k ? k : -2;
        }
      }
    });
  }
  if (drawn) for (let c = 0; c < n; c++) {
    const a = drawn.allowedAt(c);
    if (!a || a.size !== 1 || !grid.land[c] || fixed[c] >= 0 || guard[c] || wall[c]) continue;
    const k = a.values().next().value;
    if ((hard[k] !== null && hard[k][c] === 1) || (nearPoint[c] !== -1 && nearPoint[c] !== k)) continue;
    fixed[c] = k; regionFixedCells++;
  }
  // a speck of a region (a few cells the grid splits off its patch) is not fixed: growth gives it to its surroundings
  if (drawn) {
    const fromRegion = new Uint8Array(n);
    for (let c = 0; c < n; c++) if (fixed[c] >= 0 && drawn.allowedAt(c)?.size === 1) fromRegion[c] = 1;
    const parts = components(fromRegion, grid.w, grid.h), size = new Map();
    for (let c = 0; c < n; c++) if (parts.labels[c] >= 0) size.set(parts.labels[c], (size.get(parts.labels[c]) ?? 0) + 1);
    for (let c = 0; c < n; c++) if (parts.labels[c] >= 0 && size.get(parts.labels[c]) < DRAWN.minPieceCells) { fixed[c] = -1; regionFixedCells--; }
  }
  // the canon's keep-out polygons are drawn with straight edges: their edge is read at a noise-displaced cell
  // (TERRITORY.edgeJitterCells), so the border a soft wall makes wanders like a drawn one
  const jitter = new Int32Array(n);
  for (let j = 0; j < grid.h; j++) for (let i = 0; i < grid.w; i++) {
    const a = TERRITORY.edgeJitterCells, c = TERRITORY.edgeJitterCellsScale;
    const x = Math.min(grid.w - 1, Math.max(0, Math.round(i + a * valueNoise('zin-keep-out:x', i, j, c)))), y = Math.min(grid.h - 1, Math.max(0, Math.round(j + a * valueNoise('zin-keep-out:y', i, j, c))));
    jitter[j * grid.w + i] = y * grid.w + x;
  }
  const excl = list.map(r => { const ps = exclusionPolygons(r.tag); if (!ps.length) return null; const m = gridMaskOfRings(ps), out = new Uint8Array(n); for (let c = 0; c < n; c++) out[c] = m[jitter[c]]; return out; });
  const penalty = (k, c) => (excl[k] !== null && excl[k][c] === 1 ? TERRAIN.excludeFactor : 1);
  // its capital and seeds hold a disc of its own land (TERRITORY.pointClearPx) over the land it may reach from them (no
  // wall, keep-out or wild land crossed, but across a drawn region's edge: the map tool refuses another realm's claim
  // over a point's province); two realms' discs are split by the nearer point
  const clear = Math.ceil(TERRITORY.pointClearPx / cell), nearest = new Float64Array(n).fill(Infinity), seen = new Int32Array(n).fill(-1);
  let flood = 0;
  list.forEach((r, k) => {
    const rec = records.get(r.tag);
    for (const p of [rec.capital.point, ...(rec.seeds ?? []).map(s2 => s2.point)]) {
      const c0 = cellOf(p, cell, grid.w), x0 = c0 % grid.w, y0 = Math.floor(c0 / grid.w), queue = [c0];
      flood++; seen[c0] = flood;
      while (queue.length) {
        const c = queue.pop(), x = c % grid.w, y = (c - x) / grid.w, d = (x - x0) ** 2 + (y - y0) ** 2;
        if (!grid.land[c] || closedBase(k, c) || penalty(k, c) > 1) continue;
        if (d < nearest[c]) { nearest[c] = d; fixed[c] = k; }
        for (const [nx2, ny2] of [[x - 1, y], [x + 1, y], [x, y - 1], [x, y + 1]]) {
          const q = ny2 * grid.w + nx2;
          if (nx2 < 0 || ny2 < 0 || nx2 >= grid.w || ny2 >= grid.h || seen[q] === flood || (nx2 - x0) ** 2 + (ny2 - y0) ** 2 > clear * clear) continue;
          seen[q] = flood; queue.push(q);
        }
      }
    }
  });
  // targets: target states over the land the realms may own
  let free = 0;
  for (let c = 0; c < n; c++) if (grid.land[c] && !guard[c]) free++;
  const states = list.map(r => records.get(r.tag).weight.targetStates);
  const perState = free / states.reduce((x, y) => x + y, 0);
  const targets = states.map(t => t * perState);
  // a realm's land grows with the square of its weight: start each at the square root of its target share
  const meanTarget = targets.reduce((x, y) => x + y, 0) / targets.length;
  const grown = growTerritories(grid, step, sources, targets, targets.map(t => Math.sqrt(t / meanTarget)), closed, fixed, BALANCE, penalty);
  // land no realm of its region reached (a region cut off from its realms) goes to the realms around it
  const filled = drawn ? race(grid, step, sources, grown.weights, closedBase, Int16Array.from(grown.owner), penalty) : null;
  const owner = filled ? filled.owner : grown.owner;
  let fillCells = 0;
  if (filled) for (let c = 0; c < n; c++) if (owner[c] >= 0 && grown.owner[c] < 0) fillCells++;
  const tidied = tidy(grid, owner, sources, fixed);
  // one piece per landmass: the capital's piece (or the largest) stays, the others join their neighbours
  const landParts = components(grid.land, grid.w, grid.h);
  const merged = onePiecePerLand(grid, owner, sources.map(c => c[0]), landParts.labels, fixed);
  // a checkerboard corner of two realms would make their outlines cross: the corner cell joins its diagonal partner
  let corners = 0;
  for (let changed = true; changed;) {
    changed = false;
    for (let j = 0; j + 1 < grid.h; j++) for (let i = 0; i + 1 < grid.w; i++) {
      const a = j * grid.w + i, b = a + 1, c = a + grid.w, d = c + 1;
      if (owner[a] >= 0 && owner[a] === owner[d] && owner[b] >= 0 && owner[b] === owner[c] && owner[a] !== owner[b] && fixed[b] < 0) { owner[b] = owner[a]; corners++; changed = true; }
    }
  }
  // land within TERRITORY.pointClearPx of points of two realms is claimed by neither: the map tool gives each point its
  // own province and grows the land between them itself, while a claim over the other's point province is refused
  const pointRealm = new Int16Array(n).fill(-1), contested = new Uint8Array(n);
  list.forEach((r, k) => {
    const rec = records.get(r.tag);
    for (const p of [rec.capital.point, ...(rec.seeds ?? []).map(s2 => s2.point)]) {
      const c0 = cellOf(p, cell, grid.w), x0 = c0 % grid.w, y0 = Math.floor(c0 / grid.w);
      for (let dy = -clear; dy <= clear; dy++) for (let dx = -clear; dx <= clear; dx++) {
        const x = x0 + dx, y = y0 + dy, c = y * grid.w + x;
        if (dx * dx + dy * dy > clear * clear || x < 0 || y < 0 || x >= grid.w || y >= grid.h) continue;
        if (pointRealm[c] < 0) pointRealm[c] = k; else if (pointRealm[c] !== k) contested[c] = 1;
      }
    }
  });
  let shared = 0;
  for (let c = 0; c < n; c++) if (contested[c] && owner[c] >= 0) { owner[c] = -1; shared++; }
  // land within TERRITORY.foreignClaimClearPx of another realm's point is claimed by no realm but the point's: walls,
  // keep-outs and exclusions stop a realm's own disc, so another realm's land can reach nearer than pointClearPx, and the
  // map tool refuses a claim over most of a point's province. The tool grows that land itself. Where another realm's point
  // stands nearer than twice that, the two pins split the land between them, so the reach is half their distance.
  let pointCleared = 0;
  {
    const pins = list.flatMap((r, k) => { const rec = records.get(r.tag); return [rec.capital.point, ...(rec.seeds ?? []).map(s2 => s2.point)].map(p => ({ p, k })); });
    for (const { p, k } of pins) {
      const near = Math.min(Infinity, ...pins.filter(q => q.k !== k).map(q => Math.hypot(q.p[0] - p[0], q.p[1] - p[1])));
      const R = Math.min(TERRITORY.foreignClaimClearPx, near / 2), rc = Math.ceil(R / cell) + 1;
      const [px, py] = p, x0 = Math.floor(px / cell), y0 = Math.floor(py / cell);
      for (let y = Math.max(0, y0 - rc); y <= Math.min(grid.h - 1, y0 + rc); y++) for (let x = Math.max(0, x0 - rc); x <= Math.min(grid.w - 1, x0 + rc); x++) {
        const c = y * grid.w + x;
        if (owner[c] < 0 || owner[c] === k) continue;
        // distance from the point to the nearest pixel centre of the cell
        const dx = Math.max(x * cell + 0.5 - px, 0, px - (x * cell + cell - 0.5)), dy = Math.max(y * cell + 0.5 - py, 0, py - (y * cell + cell - 0.5));
        if (dx * dx + dy * dy < R * R) { owner[c] = -1; pointCleared++; }
      }
    }
  }
  // mainland pieces: a realm with more than one piece on one landmass is reported
  const land = components(grid.land, grid.w, grid.h);
  const claimsOut = new Map(), report = new Map();
  const area = new Map();
  let detachedAll = 0;
  for (const o of owner) if (o >= 0) area.set(o, (area.get(o) ?? 0) + 1);
  list.forEach((r, k) => {
    const mine = new Uint8Array(n);
    for (let c = 0; c < n; c++) if (owner[c] === k) mine[c] = 1;
    const pieces = components(mine, grid.w, grid.h), perLand = new Map();
    for (let c = 0; c < n; c++) { const p = pieces.labels[c]; if (p < 0) continue; const l = land.labels[c]; if (!perLand.has(l)) perLand.set(l, new Set()); perLand.get(l).add(p); }
    const split = [...perLand.values()].filter(s2 => s2.size > 1).length;
    // land in pieces other than the largest on each landmass
    const pieceSize = new Map();
    for (let c = 0; c < n; c++) if (pieces.labels[c] >= 0) pieceSize.set(pieces.labels[c], (pieceSize.get(pieces.labels[c]) ?? 0) + 1);
    let detached = 0;
    for (const ps of perLand.values()) if (ps.size > 1) { const sz = [...ps].map(p => pieceSize.get(p)).sort((a, b) => b - a); detached += sz.slice(1).reduce((a, b) => a + b, 0); }
    detachedAll += detached;
    const rings = outlines(slitMask(owner, k, grid), grid.w, grid.h, cell, { tolPx: 1e-6, minAreaPx: TERRITORY.minPartPx }).map(inFrame);
    rings.sort((p, q) => Math.abs(ringArea(q)) - Math.abs(ringArea(p)));
    claimsOut.set(r.tag, rings.slice(0, RULES.maxClaimPolygons));
    report.set(r.tag, { areaPx: (area.get(k) ?? 0) * cell * cell, targetPx: Math.round(targets[k] * cell * cell), weight: round(grown.weights[k], 3), lands: perLand.size, ...(split ? { splitLands: split, detachedPx: detached * cell * cell } : {}), rings: rings.length, ...(rings.length > RULES.maxClaimPolygons ? { ringsDropped: rings.length - RULES.maxClaimPolygons } : {}) });
  });
  const splitRealms = [...report].filter(([, v]) => v.splitLands).map(([t]) => t);
  const summary = { grid: { w: grid.w, h: grid.h, cell }, terrain: TERRAIN, balance: BALANCE, tuning: TERRITORY, freeLandPx: free * cell * cell, perStatePx: Math.round(perState * cell * cell), tidiedPx: tidied * cell * cell, mergedPiecesPx: merged * cell * cell, cornerCells: corners, sharedPointLandPx: shared * cell * cell, foreignPointClearedPx: pointCleared * cell * cell, realmsSplitOnALand: splitRealms, detachedPx: detachedAll * cell * cell, ...(drawn ? { drawnRegions: drawn.report(owner), regionFixedPx: regionFixedCells * cell * cell, filledPx: fillCells * cell * cell } : {}) };
  const index = new Map(list.map((r, k) => [r.tag, k]));
  // a point stands on its realm's land, or on land near points of two realms that the map tool divides
  const owns = (tag, p) => { const c = cellOf(p, cell, grid.w); return owner[c] === index.get(tag) || (contested[c] === 1 && pointRealm[c] >= 0 && owner[c] < 0); };
  return { claims: claimsOut, wild: wildOut, report, summary, owns };
}
/** Chamfer distance (in cells) of each cell of a mask to its outside. */
function cellDistance(mask, w, h) {
  const d = new Float32Array(w * h);
  for (let i = 0; i < d.length; i++) d[i] = mask[i] ? 1e9 : 0;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const i = y * w + x; if (!d[i]) continue; d[i] = Math.min(d[i], x > 0 ? d[i - 1] + 1 : 1, y > 0 ? d[i - w] + 1 : 1, x > 0 && y > 0 ? d[i - w - 1] + 1.4 : 1.4, x + 1 < w && y > 0 ? d[i - w + 1] + 1.4 : 1.4); }
  for (let y = h - 1; y >= 0; y--) for (let x = w - 1; x >= 0; x--) { const i = y * w + x; if (!d[i]) continue; d[i] = Math.min(d[i], x + 1 < w ? d[i + 1] + 1 : 1, y + 1 < h ? d[i + w] + 1 : 1, x + 1 < w && y + 1 < h ? d[i + w + 1] + 1.4 : 1.4, x > 0 && y + 1 < h ? d[i + w - 1] + 1.4 : 1.4); }
  return d;
}

/** Land predicate for the validator: the land the import reads (the surface the generator places points on). */
export const landPredicate = world => (x, y) => x >= 0 && y >= 0 && x < FRAME.width && y < FRAME.height && world.surface[y * FRAME.width + x] === 1;

export function reportOf(build, validation) {
  const { records, wild, borders, subjects, issues, world } = build;
  return {
    schema: 1,
    generatedBy: 'tools/politics/realm_seeds.mjs (deterministic; regenerate with --write, never edit by hand)',
    target: 'hoi4_map_rewrite create_world.countries, workspace form (map tool ADR 0069; schemas/map-operation.schema.json of the tool\'s main branch after PR 44, release 4.5.0; request ZR-8)',
    frame: { width: FRAME.width, height: FRAME.height, origin: 'top-left', unit: 'world pixel' },
    inputs: Object.fromEntries(Object.entries(world.hashes).map(([k, v]) => [k, { path: PATHS[k], sha256: v }])),
    drawing: world.drawn ? { path: PATHS.drawing, sha256: world.drawn.sha256, use: 'read in memory only; points must stand on the land the import reads from it' } : null,
    surface: world.drawn ? 'the drawing as the import reads it (illustrated heuristic with the surface-override annotations of preview_call.json) less the model lakes the import carves; points keep PLACE.marginPx from its coast and generated points PLACE.edgeClearPx from the frame edge' : 'model land only (lands less lakes; the private drawing was absent)',
    tuning: { PLACE, FIELD, WEIGHT, POLYGON, WILD, NATURAL },
    options: COUNTRIES_OPTIONS,
    barriers: BARRIERS.map(b => ({ id: b.id, basis: b.basis, sides: b.sides.map(s => ({ name: s.name, keepOut: s.keepOut })) })),
    wildLands: wild.map(w => ({ id: w.id, name: w.name, polygons: w.polygons.length, basis: w.basis, status: 'proposed' })),
    wildNotPlaced: WILD_NOT_PLACED,
    naturalBorders: borders,
    naturalBordersNotApplied: NATURAL_NOT_APPLIED,
    // map rebuild M11 (K95, K96): the share of each named drawn region its realms hold, and of each realm's land inside them
    drawnRegions: build.territory?.drawnRegions ?? null,
    subjects: { relations: subjects, validation: validateSubjects(subjects, records.map(r => r.tag)), note: COUNTRIES_OPTIONS.subjectsNotSent },
    summary: {
      realms: records.length,
      capitalsByMethod: records.reduce((m, r) => ({ ...m, [r.capital?.method ?? 'unplaced']: (m[r.capital?.method ?? 'unplaced'] ?? 0) + 1 }), {}),
      sitesMovedOntoLand: records.filter(r => r.capital?.method === 'site' && r.capital.snapPx > 0).map(r => ({ tag: r.tag, site: r.capital.source, movedPx: r.capital.snapPx })),
      capitalsMovedOver60Px: records.filter(r => r.capital && r.capital.method !== 'site' && r.capital.snapPx > 60).map(r => ({ tag: r.tag, movedPx: r.capital.snapPx })),
      seeds: records.reduce((s, r) => s + (r.seeds?.length ?? 0), 0),
      realmsWithClaims: records.filter(r => r.claim.length).map(r => r.tag),
      subjects: records.filter(r => r.overlord).length,
      naturalBordersApplied: borders.filter(b => b.applied).map(b => b.realms.join('|')),
    },
    ownerQuestions: OWNER_QUESTIONS,
    importObservations: IMPORT_OBSERVATIONS,
    validation: { ok: validation.ok, errors: validation.errors, warnings: validation.warnings },
    issues,
    realms: records.map(r => ({
      tag: r.tag, key: r.key, name: r.name, region: r.region, subRegion: r.subRegion,
      capital: r.capital ? { name: r.capitalName, ...r.capital } : null,
      seeds: r.seeds ?? [], claim: r.claim, exclude: r.exclude, weight: r.weight, overlord: r.overlord ?? null,
      conflicts: r.conflicts, proposed: r.proposed,
    })),
  };
}

/** The data file with one realm and one unowned polygon per line, so a change reads as a change of that realm. */
export function formatSeeds(doc) {
  const c = doc.countries, list = items => items.map(x => `   ${JSON.stringify(x)}`).join(',\n');
  return `{\n "schema": ${doc.schema},\n "note": ${JSON.stringify(doc.note)},\n "countries": {\n  "source": ${JSON.stringify(c.source)},\n  "realms": [\n${list(c.realms)}\n  ],\n  "unowned": [\n${list(c.unowned)}\n  ],\n  "islands": ${JSON.stringify(c.islands)}\n }\n}\n`;
}

/**
 * The ready `create_world` call: the verified preview call of the import (preview_call.json, the same tool, workspace
 * and operation) with `countries` added. It stays a preview; the lead turns `preview` off for the write.
 */
export function createWorldCall(countries) {
  const base = JSON.parse(readFileSync(path.join(ZIN, PREVIEW_CALL), 'utf8'));
  const [op, ...rest] = base.arguments.operations;
  if (op?.kind !== 'create_world' || rest.length) throw new Error(`${PREVIEW_CALL} is not one create_world operation`);
  return { ...base, arguments: { ...base.arguments, preview: true, operations: [{ ...op, countries }] } };
}
/** Errors of a create_world call's operations against the tool's published map-operation schema (read-only use). */
export async function schemaCheck(call, { tool = DEFAULT_TOOL, ref = 'origin/main' } = {}) {
  const V = await import(pathToFileURL(path.join(ZIN, 'tools/content/geography/validate_import.mjs')).href);
  const schema = V.toolSchema(tool, ref, V.SCHEMAS.operation);
  const ajv = V.toolAjv(tool);
  return call.arguments.operations.flatMap(op => V.schemaErrors(ajv, schema, op));
}

async function main(argv) {
  const args = argv.slice(2);
  if (args.includes('--schema')) {
    const seeds = JSON.parse(readFileSync(OUT.seeds, 'utf8'));
    const errs = await schemaCheck(JSON.parse(readFileSync(OUT.call, 'utf8')));
    const own = await schemaCheck(createWorldCall(seeds.countries));
    console.log(`create_world_call.json against the tool's map-operation schema (origin/main): ${errs.length ? 'INVALID' : 'valid'}; realm_seeds.json in the preview call: ${own.length ? 'INVALID' : 'valid'}`);
    for (const e of [...errs, ...own]) console.log(`  ${e}`);
    if (errs.length || own.length) process.exitCode = 1;
    return;
  }
  if (args.includes('--check')) {
    const world = await loadWorld({ drawing: !args.includes('--no-drawing'), marginPx: 0 });
    const seeds = JSON.parse(readFileSync(OUT.seeds, 'utf8'));
    const v = validateCountries(seeds.countries, { isLand: landPredicate(world), knownTags: mapTags(world.roster), minSeparationPx: PLACE.validatorMinSeparationPx });
    console.log(`realm_seeds.json: ${v.ok ? 'valid' : 'INVALID'}; ${v.errors.length} errors, ${v.warnings.length} warnings`);
    for (const e of [...v.errors, ...v.warnings]) console.log(`  ${e.code}: ${e.message}`);
    if (!v.ok) process.exitCode = 1;
    return;
  }
  const build = await buildRealmSeeds({ drawing: !args.includes('--no-drawing'), additions: !args.includes('--no-additions') });
  const v = validateCountries(build.countries, { isLand: landPredicate(build.world), knownTags: mapTags(build.world.roster), minSeparationPx: PLACE.validatorMinSeparationPx });
  const report = reportOf(build, v);
  console.log(`${build.countries.realms.length} realms, ${build.countries.realms.reduce((s, r) => s + (r.seeds?.length ?? 0), 0)} seeds, ${build.countries.realms.filter(r => r.claim).length} realms with claims, ${build.countries.unowned.length} unowned polygons; validation ${v.ok ? 'passes' : 'FAILS'} (${v.errors.length} errors, ${v.warnings.length} warnings); ${build.issues.length} issues`);
  for (const e of [...v.errors, ...v.warnings]) console.log(`  ${e.code}: ${e.message}`);
  for (const i of build.issues) console.log(`  issue: ${i}`);
  if (args.includes('--write')) {
    if (!v.ok || build.issues.length) { console.error('not written: the result does not validate'); process.exitCode = 1; return; }
    mkdirSync(path.dirname(OUT.seeds), { recursive: true });
    const doc = { schema: 1, note: 'The realms of tools/content/data/world/roster.json as the workspace form of create_world.countries (map tool ADR 0069). World pixels of the 5,120 x 2,560 frame, top-left origin. Generated by tools/politics/realm_seeds.mjs; numbers and ids only. Per-realm inputs, canon basis and proposals: realm_seeds_report.json.', countries: build.countries };
    writeFileSync(OUT.seeds, formatSeeds(doc));
    writeFileSync(OUT.report, `${JSON.stringify(report, null, 1)}\n`);
    writeFileSync(OUT.call, `${JSON.stringify(createWorldCall(build.countries))}\n`);
    console.log(`wrote ${[OUT.seeds, OUT.report, OUT.call].map(f => path.relative(process.cwd(), f)).join(', ')}`);
  }
}
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main(process.argv).catch(e => { console.error(e); process.exitCode = 1; });
