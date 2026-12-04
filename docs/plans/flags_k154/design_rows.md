# K154 design rows: banners that remember

## Resume note (flags lane, 15 November 2026, stopped on the lead's usage order)

**Done.**
- The Middle Lands bulk redraw is drawn in two image turns, sheets MLA to MLN in `docs/assets/k154_middle_lands/source_png`, cut by crop into `cells/` (`<TAG>-v1` first turn, `-v2` second, `-v3` second versions); provenance 3c64ed885 and 51a595c68.
- The lead's verdicts on all 48 rows are below ("Verdict").
- 26 banners are installed:
  - 540773643: Aenoro, Arcedor, Bloody Forest, Brekund, Burrikkrit, Hornan's Kos, Klungori Guard, Korrazek, Kunhrim.
  - 615fc6315: Lerendor (v3), Aenor Forest, Hirolon, Dunelaeth, Nerivaellora, Otkrag, Selen, Skurmoroth (v3), Vaemur, the Magical Forest, Daldar, Kilinti, Noloreh, Etzurrin, and Hunhun, Kingson and Cursed Lands (v3) enriched.
- The install route:
  1. a design row in `tools/content/heraldry/k154_designs.mjs` (`K154_OVERRIDES` for realm records, `K154_ADAPT` for additions);
  2. `build_heraldry.mjs --write` and `additions_designs.mjs --write`, which must give 0 findings;
  3. hoi4_imagegen import, validate, preview and review of the cell;
  4. an entry in `INSTALLED` of `tools/content/art/k154-flags-finish.mjs`, then `--apply --only <tags>`;
  5. `additions_banners.mjs --write`;
  6. build_heraldry.test, additions_designs.test and map_colours.test.
- Also committed: K161 (a6d8197b8), the landless members (fa9132c59), the seats (d9399a090), behaviour.test (fdd5b34bd) and Safeton's extent (4452a421b).

**Kept by the lead's verdict.** Konori keeps its horse head (neither felt standard is as striking, rule 1).

**Half-done.**
- Safeton's redo waits: a ship's hull or prow out of the mud is still a coast symbol, so it needs a new main charge from its history.
- The other 11 kept flags of the 16 rows not yet drawn need no drawing (see their verdicts).

**Next, only on the lead's word.**
- The verdict tables for the other regions, from `audit.md`, before any request is spent.
- Tranche C1 of the fall's 59 realms (`tools/content/data/world/aenor_fall_realms.json`, plan `docs/plans/aenor_fall/k162_tranche_plan.md`).

Status: design rows for row K154, written on 14 November 2026 from the research (`research.md`) and the audit (`audit.md`). The first test sheet was refused by the owner (K158, 15 November 2026); Aenor's flag stays and the Worshipdom's banner is accepted with a new star (K160); the next test is drawn at full size, and nothing is redrawn in bulk before it passes.
The eight great realms come first, for the owner's test sheet; every realm of the Middle Lands follows, by name.
Each row names the history its banner records and marks that history established or proposed exactly as its source does; where a realm's roots were too thin, the missing piece is proposed in the row and marked so.

## The stranger's test (the lead, 15 November 2026)

Every row is read against one question before it is drawn: **could a stranger guess the realm's land, climate or coast from the main charge?** If so, the row fails and its main charge is rewritten from an event, a house, a faith, a craft or a law of the realm. This is the owner's own test of K154 ("any sea realm is getting a fish or similar ... a desert country gets something resembling a desert"). It catches more than fish and trees: oars, rudders and hulls are the sea, cones are the forest, and a horned cairn on a pasture is the high pasture. The sea, the land and the weather may stay in the colours, a band or a small second element, never in the main charge.

The second K158 sheet (15 November 2026) set the drawing standard for every row: Aenor's appliqué surface, an ornamental band or border in the people's own pattern, and a second element (section "What the test sheet taught").

## The lead's rules for the bulk redraw (15 November 2026)

1. A new banner goes in only if it is at least as striking as the one it replaces. Where the current flag passes the stranger's test, it is kept and at most enriched (a band, a second element); its charge is not swapped. Only the flags that fail the land test get a new main charge.
2. The main charge is one a host would carry: a beast, a crown, a weapon, a star, a tower, a hand, a figure, a ship's prow, or a great tree in a people's own stylised form where the tree is their law and not their scenery. A tool or a vessel may be a second element, never the main charge. The story goes into the choice of the bold charge and its details, not into a still life.
3. Every banner has a band or border in its people's own pattern.
4. No real-world devices.
5. Aen's label only where the row's history needs it, drawn small.

Each region gets a verdict table (keep / keep and enrich / install / redo) from the audit before any request is spent, so only what needs drawing is drawn. The Middle Lands verdicts are on each row below ("Verdict").

## Method

Every element answers to a fact of the realm's own roots (research rules 1 to 3): a founding, a house, a law, a faith, a craft or an event, never the land, the weather or a local beast.
Each banner is built in layers (rule 4): a field or division for the realm's lasting identity, at most one band or ordinary, one main charge, and one or two marks, three charges in all at most.
A division says something: per pale for two equal partners, a canton for an honour or a name earned, a chief or base for an overlord, a ward or a founding ground, and a border for a younger line or a charter (rules 5, 8, 9 and 17).
The family lines and marks of `heraldry.json` stay, because they are already history: Aen's label for the Ainic realms, the lamp-gold charter border of the Charters of Parim for the realms the data makes Aenor's subjects, the Orran nebuly cord-line, the Eastern stepped line, the Boreal indented line, the Sylvan engrailed and Galic invected lines, and the peoples' own lines.
A relic object goes on a banner only when it is the realm's direct identity (K68); a beast appears only as a secondary mark, and only when the sources give it a story as a house badge.
Where the current flag departs from the realm's sign of record in the history files, the row returns to the sign of record.
Colours keep the tincture rule (a light charge on a dark ground or the reverse) and use the culture's palette names from `heraldry.json`; the added cultures have only unnamed hex palettes in `cultures.json`, so their rows use the tincture names of the realm's current design and give the hex value, and those names stay provisional.
Realms of one culture share a field logic and differ by their charges and marks (rule 28), so the Stayed Houses, the lake dominions, the holts and the Redbark read as kin.
There are no letters, no real-world national or religious emblems, no masonry for the Great Wall of Aenor, and no named god on any banner.
Every row ends with the small-size check at 41 by 26 pixels (rule 22): the field, one division, one band and one main charge must read. It is a check on the design, not the size it is drawn at: every banner is drawn at full size, clean and well made, and only then reduced (K158).

## What the test sheet taught (14 and 15 November 2026)

**The owner's word (K158 and K160, 15 November 2026).** The owner refused the sheet: "Why did you replace flags with code simple art? Also, the flag of aenor was good before, it doesn't really need change." Nothing had been replaced in the game, but the brief asked for flat shapes made to survive the game's small sizes, and the sheet showed the banners at those sizes enlarged, so they read to him as crude code drawings. Asked what the redraw should do, he wrote: "the aenor flag doesn't have any shadows, what are you talking about? The flag of worshipdom and kingdom of light looks good now. use the same flag for kingdom of light as for worshipdom, i like worshipdom better. redraw most." And for the Auric he chose six equal points in a ring. So:

- Aenor keeps its current flag unchanged: the gold lamp-crown on lake blue above the chain, with no shading. The Mantling stays Aenor's story, but not on its flag.
- The Worshipdom's star banner is accepted in its colours and layout, and the star becomes six equal points as one solid shape in a ring (K160). The Kingdom of Light flies the same banner, not the gold one.
- Most other flags are redrawn from culture and history (K154), but not as on the sheet. What passes (Aenor's crown, the Worshipdom's star) is a clean, bold, well-drawn design at full resolution; what fails is the blocky, pixel-looking drawing (the lead's reading, not the owner's words).
- **Drawing size.** Every banner is drawn at full size and shown at full size beside the current flag, never enlarged from 41 by 26; the small sizes go in a corner of the sheet only. The small-size rules below stay as checks on the design: they decide what a banner may contain, not how coarsely it is drawn.
- **Surface (the second retest sheet, the lead, 15 November 2026).** The banners are drawn in Aenor's own surface, which is the surface of the current flags: appliqué charges with stitched edges couched in gold thread, on a fine even weave, lit flat, with no shading and no folds. The first K158 retest drew the designs as flat vector fills and they read plainer than the current flags, close to what the owner refused; flatness is not the cure. Richness comes from the design, never from shading or texture effects.
- **Richness.** "Too simple" was the owner's first complaint, so every banner keeps an ornamental band or border in its people's own pattern, as the current flags have (Aenor's chain, Lerendor's pearls, Buldor's striped border, Gala's vine), beside the main charge and the second element of its design row.
- No banner is redrawn in bulk before the owner passes the next test sheet.

**The lead's calls on the first sheet (14 November 2026)**, which stay as checks on every later row:

- At 41 by 26 the field, one division, one border and one bold main charge read; thin rods, ropes, beads and knots turn to texture, so a main charge has a broad silhouette and a line that must read is drawn as a band.
- A plain ring floating above another charge reads as a halo, a religious sign; a crown or circlet sits on what it crowns, or has points.
- Square points on a crown read as a battlement; a crown has pointed or leaf-shaped tines.
- Two parallel uprights with a cross-piece read as the letter H, and one upright across a level division or with a cross-grip reads as a T or a cross; uprights cross in saltire or lie in bend.
- Two charges of one colour stacked close blur into one shape; they differ in colour or stand apart.
- A drawing that only the sheet can judge is drawn and judged there, not argued in the row: Coldor's crown is open until it is drawn again.

The 49 Middle Lands rows were read against these on 14 November 2026. Changed: Aenoro (the oar in bend, so it does not cross the division as a cross), Noleksun (the spade in bend with a D-grip), Kunhrim and Rhavoth (crowns of pointed tines), Sorrolo (the crown seated on the beam), Nerivaellora (the poles crossed under the stone), and the small-size checks of Snaritik, Infous, Perlona, Dunelaeth, the Cursed Lands, Korrazek and Faenveniel (thin lines drawn as bands, a broad post). The other rows already pass these three tests.

The Middle Lands rows were read against the stranger's test on 15 November 2026. Failed and rewritten: Lerendor (the two crowns joined by one ring), the Magical Forest (seven house-signs), Aenor Forest (the rangers' water jar), Aenoro (the lamp-crown over the five houses), Otkrag (the spring egg), Safeton (the spring bucket) and Skurmoroth (the empty pay-pouch). Passed: Sulbael's ladle and Verdahil's poured jar (rites of giving), Infous's rope-haul (the first night-barge), Kilinti's bound axe (a law), Eronola's ploughshare and Tirlan's pannier (crafts). Aellaethadorn, Faenveniel and Snaritik are withdrawn (K161).

Single-charge banners (the lead's ruling, 14 November 2026): a spare banner is right only where spareness is that people's own grammar and the row says so, and no more than about one banner in eight across a region; when in doubt, richer. In the Middle Lands only Hirolon stays spare (the giants' banners carry one charge and nothing else); Aellaethadorn (an unstrung bow in canton), Faenveniel (the Salt Oak's acorn in canton), Nerivaellora (a field strewn with hall-pegs), Etzurrin (the spared households' knot), Skribik (the refused crown cast down) and Ukhazorr (the broken tally-stick) took a second element that carries history. Outside the Middle Lands, the audit passed two banners that fail the bar: the Nether (NET, Ember Lands) bears a five-pointed figure in one unbroken line within a ring of fire, and Shachihata (SHC, South Lands) a pentagram point downward; both read as real-world occult devices and are redesigned when their regions' rows are written.

## The eight great realms

### Aenor (AEN)

- Decision: the current flag stays unchanged (K158, owner, 15 November 2026: "the flag of aenor was good before, it doesn't really need change"): the gold five-point lamp-crown with its flame on lake blue, above a gold chain, with no shading. It is the model the other great realms are drawn after: clean shapes with a fine stitched edge round each, flat clear colours on a woven field, and more than one element (the crown and the chain).
- Remembers: the five-point lamp-crown is the crown of Aen's own realm, under which Aen joined the kingdoms and which the Concord keeps (`heraldry.json` Aenor `meaning`; the audit passes it as an office). The realm's sign of record is the Mantle of Aen (`history/middle_lands.json` Aenor `sign`, established); the method's rule that a flag returns to the sign of record gives way here to the owner's decision, and the Mantle stays Aenor's story in its roots, events and focus art. The K154 row that put the Mantle on the flag is withdrawn.
- Small-size check: a gold crown on blue over a gold line reads at once at 41 by 26.

### Lerendor (LER)

- Verdict (15 November 2026): redo.
- Remembers: the Ship-Bond of 1A 207, when a Sonarvik captain led the Aenoran hulls through the shoals of the Narrow Strait, and the wedding of 4A 411 that set the strait kingdom and Lerendor's North on one head (Roots of the North Lands, adopted K68; `history/north_lands.json` Lerendor `roots` and `sign`, established; the wedding is in the `founding` field, which carries no canon mark).
- Composition: per pale, the strait kingdom of House Sonarvik at the hoist and Lerendor's North of House Heskdal at the fly, because the High Crown is two equal crowns joined by one wedding (research rule 5); no label, because the Leren came to Aen as partners and never as subjects (established), which departs from the Ainic family grammar and is for the owner to confirm. The two crowns stand side by side across the division, joined by the ring.
- Colours:
  - Strait blue (hoist): the strait the Leren know better than anyone, the Sonarvik crown.
  - Leren silver (fly): the western ice-crown of Lerendor's North.
  - Clasp gold (the ring): the wedding of 4A 411.
- Charges:
  - Main: two crowns side by side across the division, each its own shape and neither Aenor's lamp-crown: at the hoist House Sonarvik's strait crown, a band of tall narrow points like ships' prows, silver on the blue; at the fly House Heskdal's ice-crown, a band of jagged uneven points, blue on the silver; both edged in clasp gold and joined through their bands by one broad gold ring, the wedding of 4A 411.
  - Secondary: the pearl band along the base in salt white, the one place the sea stays on the banner.
- Border or pattern: none; the division carries the union, and the sources name no Leren craft pattern.
- Current flag: whale flukes rising from the sea (audit: fail, a local sea beast); the two crowns joined by one ring replace it, the strait-whale stays in the realm's events and focus art, and the sea keeps only the pearl band.
- Small-size check: at 41 by 26 a halved field with two pale crowns and a gold ring between them reads; at 10 by 7 the halved field carries the flag.

### Coldor (CLD)

- Remembers: the Ember-Horn, the clay-lined aurochs horn in which the last fire-keepers of the Sunfields carried a coal of the old king's hearth into the first Long Dark, from which every clan that stayed relit its fire and from which the hearth-law comes, and Queen Ilvra's crowning with her hand on the horn in 4A 850 (Roots of the Cold Lands, adopted K68; `history/cold_lands.json` Coldor `roots` and `sign`, established; the circlet of white iron is in the `founding` field, which carries no canon mark).
- Composition: a plain field within a border, because the Winter Crown took the clans' own moot-cloth mark instead of inventing one, and the border of hearth-stones is the hearth-law round it.
- Colours:
  - Deep night (field): the first Long Dark, the sign's night-blue.
  - Frost white (horn, circlet and border): the white iron of the crown and the hearth-stones; the sign gives the horn gold, which the culture's palette lacks, so the horn keeps the current frost white.
  - Hearth red (the coal): the fire that feeds whoever reaches it.
- Charges:
  - Main: the Ember-Horn, curved, mouth upward, bound with three bands, one hearth-red coal at its mouth.
  - Secondary: Queen Ilvra's crown of keepers above the horn, drawn as a low band of white iron with small pointed or leaf-shaped tines (the lead, 14 November 2026, from the K154 test sheet): a plain floating circlet reads as a halo, and square tines read as a battlement.
- Border or pattern: a border of square hearth-stones in frost white with an indented inner edge (the Boreal family line), the hem the established sign itself gives the banner.
- Current flag: the bronze-bound aurochs horn alone on slate grey (audit: pass, a made object); the horn stays, the field moves to the sign's night, and the hearth-stone border and Ilvra's circlet are added.
- Small-size check: a white curved horn with one red spot under a small white crown, inside a white blocky frame on near-black, reads at once at 41 by 26; the crown's tines blur, so its outline must not be a ring.

### Buldor (BLD)

- Remembers: the Long Grief, when the women of Toples sewed the first company banners from the shrouds of the plague dead, and the first contract-book written on the backs of the plague-rolls in 2A 1100 (Roots of the West Lands, adopted K68; `history/west_lands.json` Buldor `roots` and `sign`, established).
- Composition: a plain field within a border, because the shroud's seam is the companies' whole law and belongs round the cloth, as every company sews a black seam into its banner at its founding.
- Colours:
  - Steel blue (field): the companies' trade; the sign's grey is not in the palette.
  - Buff (pennon and border): the shroud cloth.
  - Company brown (the seam and stitch): the stitch that closed the shroud; the palette has no black.
  - Olive and livery red (the roll and its seal): the plague-roll and the contract sealed on it.
- Charges:
  - Main: the white swallow-tailed pennon on its staff, seamed down its length, the Captain-General's first shroud-banner that is never carried so that it can never fall.
  - Secondary: a sealed roll in base, olive with a livery-red seal, the contract-book on the plague-rolls.
- Border or pattern: a border of buff sewn with a running stitch of company brown, its inner edge indented, the shroud-stitch of the women of Toples.
- Current flag: the swallow-tailed pennon within a livery-red border (audit: pass, a made banner); the pennon stays, the sealed roll is added and the border becomes the shroud-stitch.
- Small-size check: a pale pennon on blue inside a pale frame reads, and the roll reads as a small light bar in base.

### Noris (NRS)

- Remembers: Qasud ben Melar ending the War of the Eighth Well in 2A 1214 with a gourd of the Seven Wells' water hung under his lance-head, and the Seven Wells dug by seven tribes together so that no tribe could own them (Roots of the East Lands, adopted K68; `history/east_lands.json` Noris `roots` and `sign`, established).
- Composition: a field with a base cut in steps (the Eastern men's stepped line), because the wells were dug together on one hill and the base holds them as common ground under the king's lance.
- Colours:
  - Deep indigo (field): the indigo-robed riders.
  - Robe white (the lance): the rider's standard carried before the king.
  - Well ochre (the gourd and the base): the Seven Wells, where every king is chosen and the gourd is filled before every war.
  - Indigo (the well-mouths): the water no man may own.
- Charges:
  - Main: the gourd-lance upright, a robe-white lance with a well-ochre gourd hung by its cord beneath the blade.
  - Secondary: seven small indigo rings in a row on the base, the Seven Wells, one for each tribe that dug them.
- Border or pattern: none; the sources name no craft pattern for the riders, and a standard carried before the king stays bare.
- Current flag: the lance with the gourd (audit: pass, a weapon); it stays, and the base of the Seven Wells is added.
- Small-size check: a white upright with a gold knob on indigo over a stepped gold base reads, and the seven rings read as a dotted row, which is enough.

### Gala (GAA)

- Remembers: the First Rain and the spring of the Mirror at Sodoli, which the court keeps and does not own, and Lerion's host at Dardan, whom the Alliance's captains called the hind's host when the late banner came over the ridge (Roots of the Lands of the Sun, adopted K68; `history/lands_of_the_sun.json` Gala `roots` and `sign`, established).
- Composition: a plain field with a canton, because the court's identity is the Mirror it keeps, and the hind the Alliance named it by at Dardan belongs in the honour place of a canton, like a name earned in war (research rule 8).
- Colours:
  - Deep harbour (field): the blue silk on which the hind was carried to Dardan.
  - Gala gold (the Mirror's rim): the court that keeps the spring.
  - Rain blue (the Mirror's water): the First Rain.
  - Keeper grey and court white (the canton and the hind): the keepers of the Mirror, and the white hind.
- Charges:
  - Main: the Mirror of First Rain, a round stone basin seen from above, its rim Gala gold with an invected inner edge (the Galic line), its still water rain blue, one drop falling into its centre.
  - Secondary: in a keeper-grey canton, the white hind with her head lowered to drink, the badge of Lerion's host (a beast allowed only as a secondary house badge with its own story in the sources).
- Border or pattern: none; the invected rim is the family line and the banner's only ornament.
- Current flag: the silver hind (audit: fail, a local beast); the hind moves to the canton as the Dardan badge, and the Mirror becomes the main charge.
- Small-size check: a gold ring with a blue centre on dark blue reads clearly, and the hind is a white mark in the corner, which is all a canton needs to be at this size.

### Magical Forest (MAG)

- Verdict (15 November 2026): install after a redraw.
- Remembers: the First Listening, when the feuding houses met under the oldest Singing Grove to fight and stayed to listen, and made the first precedent that a house speaks only while it holds a bough the grove has let fall, from which come the council's vote and its book of precedents (Roots of the Magical Lands, adopted K68; `history/magical_lands.json` Magical Forest `roots` and `sign`, established).
- Composition: a plain field within a border, because the council has no ruling house to divide the field for: the houses are equal and only the holder of the bough speaks.
- Colours:
  - Deep wood (field): the council's own forest colour from the sign.
  - Elven silver (the rings and the border): the Kindred Song, silver in every elven achievement.
  - Moon white (the bough): the sign gives mist grey, which does not meet the contrast rule on deep wood at game size; the lead may restore mist grey with a silver outline.
- Charges:
  - Main: seven small house-signs in silver set truly in a ring: a bell for the Kindred Song, a key, a cup, a span of the silver bridges, a quill for the book of precedents, a spindle and a lamp-house. No harp (a white harp on green is a real-world flag).
  - Secondary: the fallen bough of the First Listening laid level at the ring's heart.
- Border or pattern: a border of silver filigree tracery, the craft of the silver bridges between the tree-cities, its inner edge engrailed as the family draws every elven line.
- Current flag: the fallen bough laid level (audit: fail, a tree); the bough stays only as the small relic inside the council ring, and the ring of houses becomes the main charge.
- Small-size check: a silver ring of beads round a small pale bar on dark green, inside a silver edge, reads as a ring with something kept inside it.

### Worshipdom (WOR)

- Remembers: the Deliverer's faith, whose sign the Worshipdom shows from its first day over the hostels that shelter pilgrims from every land (decision K155; `heraldry.json` Worshipdom `meaning`); the valleys' first rule, that a guest is fed before he is asked his name, stays its story (Roots of the Magical Lands, adopted K68; `history/magical_lands.json` Worshipdom `roots`, established).
- Composition: a plain field, decided in K155, with the star in a ring large in the centre, as on the banner the owner accepted from the test sheet (K158). The Kingdom of Light, its later form, flies this same banner unchanged (K158: "use the same flag for kingdom of light as for worshipdom, i like worshipdom better"); the gold banner of the test is withdrawn.
- Colours:
  - Hostel white (field): the hostels that feed a guest before asking who he is.
  - Bread brown (the Auric and its ring): the brown of the hermit's bread.
- Charges:
  - Main: the Auric, in bread brown, centred: a solid star of six equal points, one pointing straight up, cut as one flat shape with no inner lines, inside a thin closed ring that touches the tips of all six points (K160, owner, 15 November 2026, choosing "Six equal points in a ring"). It is never drawn as two triangles laid over each other, never as one unbroken interlaced line, and never in blue.
  - Secondary: none, by decision K155.
- Border or pattern: none.
- Current flag: the hand offering a round loaf (audit: pass, a gesture); K155 replaces it with the Auric. The test sheet's banner is accepted in its colours and layout; only its star is redrawn, from three long and three short points to six equal points.
- Drawn (21 November 2026, the art-first lane): `art/source/flags/k68/realm-flags-k68-WOR.png` is the accepted K154 test banner with the star redrawn to six equal points (`docs/plans/art_first/README.md`, section 3); it waits for the next build.
- Small-size check: a brown ringed star on cream reads as one ringed figure on a plain field, the simplest banner of the great realms by decision.

## The Middle Lands

Aenor's own row stands among the great realms above; the other 49 realms of the region follow by name.

### Aellaethadorn (AET)

- Withdrawn: the realm is folded back into Selen (K161, owner, 15 November 2026); no banner is drawn. Its row is kept below for the record.

- Remembers: the oath of Aen's time never to loose an arrow at the crown's men, kept by teaching the bow to Selen's rangers instead, who still fletch their arrows the house's way (Roots of the Middle Lands, K128 section, established; `roster.json` `roots` and `sign`, established).
- Composition: a plain field within a border, the shared field logic of the three Stayed Houses, which differ only by their charges.
- Colours:
  - Old-forest green (field, `#3a5a3a`): the old forests of the west the Stayed Houses would not leave.
  - Silver (the arrow and the border, `#d8dcd8`): the Kindred Song, as in every elven achievement.
- Charges:
  - Main: a single silver arrow point-down, the oath laid before the crown's envoys, its fletching cut in the house's three-vaned way.
  - Secondary: in a canton of silver at the hoist, a green unstrung bow, the bow the house teaches to Selen's rangers instead of drawing it on the crown's men; the unstrung bow is a design reading of the oath, not an object named in the sources (the lead's ruling on single-charge banners, 14 November 2026).
- Border or pattern: a silver border worked in a herringbone of fletching cuts with an engrailed inner edge, the fletching craft the house taught Selen.
- Current flag: an arrow pointing down across an oak leaf (audit: pass, the leaf secondary); the arrow stays, the leaf goes, and the fletching border carries the house's craft.
- Small-size check: one pale downward stroke on green inside a pale frame, with a pale corner holding a dark curve, reads at once; the arrow and the bow differ in colour and stand apart, so they do not blur into one shape.

### Aenor Forest (ANR)

- Verdict (15 November 2026): redo.
- Remembers: the Standing Silence, the year of no Baelim voice after the Redbark fired the forest's edge in 2A 1120 and after the Order's cutters did not come back in 3A 860, when the closed cones of the dead trees were found laid in rows at the edge; the Baelim have never shown a sign of their own, and the banner is the boundary-mark Selen's rangers have painted since 2A 1121 (Roots of the Middle Lands, adopted K68; `history/middle_lands.json` Aenor Forest `roots` and `sign`, established).
- Composition: a field with a base, because the rows were laid at the forest's edge, and the base is that edge where the rangers set their mark.
- Colours:
  - Dew silver (field): the silence of the waiting years.
  - Stand green (base): the stands of the Baelim.
  - Deep shade (the blaze-marks' outline): the Standing Silences.
  - Root brown (the jar): the rangers' water jar.
- Charges:
  - Main: the rangers' longbow strung and upright, an arrow nocked and pointing down into the base line: the boundary Selen's rangers keep and do not cross.
  - Secondary: the rangers' water jar, small, on the base at the fly, the water they leave at the forest's edge in dry summers.
- Border or pattern: a dew-silver border whose inner edge is knotted like root-work, the Baelim people's gnarled line, drawn so that it never reads as waves.
- Current flag: a gnarled tree of three trunks (audit: fail, a local tree); the kept cones of the established sign replace it; a cone is the fruit of a tree, and the row presents it as the rite of keeping, which the owner should judge on the test sheet.
- Small-size check: two dark upright ovals on a pale field over a green base read as two kept objects, though their cone shape will not read at this size.

### Aenoro (ORH)

- Verdict (15 November 2026): installed (540773643).
- Remembers: the Night of the Sea, when the Water clan's eldest woman steered the last boat through the drowning streets at the steering-oar until the tide turned, and the isle's place as a land of the crown under Aenor's lamp-crown (Roots of the Middle Lands, established by K122 and K128; `history/middle_lands.json` Aenoro `roots` and `sign`, established).
- Composition: per fess, because every queen of the five houses is chosen at the turn of the tide, holding her house's oar until the water stands still, and the halved field is that turning hour; the lamp-crown stands in chief where an Ainic realm bears the label, because the isle is the crown's own land (K128).
- Colours:
  - Sea grey (upper half): the tide-houses of the isle.
  - Deep sea (lower half): the drowned country whose last law the houses keep.
  - Foam white (the roundels): the five houses, in the white the isle's ships have flown since the Tide-Oath.
  - Lamp gold (crown and border): Aenor's crown and the Charters of Parim, borrowed from the lake palette.
- Charges:
  - Main: Aenor's five-point lamp-crown, large on the division, the isle's place as the crown's own land (K120, K128) (the stranger's test, 15 November 2026: an oar on an island realm is the sea).
  - Secondary: five foam-white roundels in a row on the deep half, the five houses whose queen is chosen at the turn of the tide (proposed reading of the established roots).
- Border or pattern: the charter border, a plain border of lamp gold (the seal-cord of the Charters of Parim), as the established sign requires.
- Current flag: the white steering-oar under the lamp-crown on plain sea grey (audit: pass, a tool; failed by the stranger's test of 15 November 2026); the lamp-crown becomes the main charge, the oar goes, and the tide division, the five houses and the charter border are added.
- Small-size check: a gold crown on a halved grey field over a row of white dots, inside a gold frame, reads at 41 by 26.

### Arcedor (ARO)

- Verdict (15 November 2026): installed (540773643).
- Remembers: the grave-fields of the Order's levies, where in the first year of sowing a child found an ear of barley growing through a cracked grave-slab and the household ploughed round it, and the first sheaf left standing for the names every harvest since (Roots of the New Realms, proposed; `roster.json` `roots` and `sign`, proposed).
- Composition: a plain field with Aen's label and the charter border, the shared field logic of the three lake dominions of the Vale (Arcedor, Leimon, Eronola), which differ by their charges.
- Colours:
  - Lake blue (field): the lake Aenorans who keep the lamp and the plough.
  - Parim white (the slab): the grave-slab of the fields that were graves.
  - Lamp gold (the ear and the border): the harvest left standing, and the Charters of Parim.
  - Pale gold (the label): Aen's label.
- Charges:
  - Main: a grave-slab standing upright, cracked across its face.
  - Secondary: a single ear of barley rising through the crack, the find of the first sowing.
  - Mark: Aen's label in chief.
- Border or pattern: the charter border of lamp gold.
- Current flag: a gold ear of barley through a crack in a grey flagstone (audit: review, a renewal but a plant); the slab becomes the main charge and the ear stays small inside it, as the event.
- Small-size check: a pale upright block with a gold line through it on blue, under a pale label and inside a gold frame, reads.

### Bloody Forest (BLO)

- Verdict (15 November 2026): installed (540773643).
- Remembers: the cord-trees, where the Wolf, Bear and Raven clans hung their mothers' cords, and the raid-hide the war-chiefs carry so that the clan's dead go with them; a blood-price is a knot tied for the dead into the killer's clan cord (Roots of the Middle Lands, adopted K68; `history/middle_lands.json` Bloody Forest `roots` and `sign`, established).
- Composition: a plain field within a border, the shared field logic of the Redbark realms (the Bloody Forest and Hornan's Kos), whose banners differ by their charges.
- Colours:
  - Redbark (field): the oaks that bleed when cut.
  - Antler bone (the hide and the border): the clans' antler-craft.
  - Deep bark (the cord): the mothers' cords in the oaks.
- Charges:
  - Main: a stretched raid-hide on its frame in antler bone, painted with a single red drop, the leaf-and-drop the mothers cut when a name is tied.
  - Secondary: a cord hanging from the frame's lower edge with three knots, the three clans and the blood-price.
- Border or pattern: an antler-bone border with a nebuly inner edge, the cord-line of the Old Knots that every Orran banner draws.
- Current flag: a red oak leaf letting fall one drop (audit: fail, a plant); the raid-hide carries the drop instead, and the cord adds the clans.
- Small-size check: a pale rectangle with a red spot on red, inside a pale wavy frame, reads; the knots will blur, the cord will not.

### Brekund (BEK)

- Verdict (15 November 2026): installed (540773643).
- Remembers: the charter of 4A 96, when the Lord of the Deep Hall stood a keg of the hold's powder in the gate before Aenor's envoy, sealed it with the clan's black wax and cut its fuse short with a hand-axe, and the dwarves' law that a clan which cuts its reckoning into the rock owns the rock it has cut (Roots of the New Realms, proposed; `roster.json` `roots` and `sign`, proposed).
- Composition: a field with a base cut dovetailed (the dwarven line), because the hold was founded by cutting its reckoning into the west face, and the base is that cut rock.
- Colours:
  - Lamp white (field): the delvers' lamps.
  - Black powder (the keg): the powder sold to the crown and nobody else.
  - Anvil gold (the hoops): the delving-clans' smithcraft.
  - Delving brown (the base): the west face of the range the clans claimed.
- Charges:
  - Main: a squat black keg bound with three gold hoops, its fuse cut short.
  - Secondary: three plain notches cut into the base in lamp white, the clan's reckoning.
- Border or pattern: none; the dovetailed base is the dwarves' own cut, and a second ornament would crowd it.
- Current flag: the powder-keg with a cut fuse (audit: pass, a made thing); the keg stays and the reckoning base is added; the roots speak of the crown's charter, but `roster.json` gives Brekund no overlord, so no charter border is drawn until the lead confirms its status.
- Small-size check: a dark barrel with gold bands on a pale field over a brown notched base reads clearly.

### Burrikkrit (BRR)

- Verdict (15 November 2026): installed (540773643).
- Remembers: the first warband's shuttered lantern, set in the throne-cave of Glimzig in 3A 38 and relit from its own flame at every king's death, over which the Lamp Truce of 4A 96 was sworn; the hobgoblin kings hold the throne by holding the lantern (Roots of the Middle Lands, adopted K68; `history/middle_lands.json` Burrikkrit `roots` and `sign`, established).
- Composition: a field with a base cut potenty (the goblin line, a warren in section), because the lantern stands in the throne-cave of the warren.
- Colours:
  - Pit black (field): the warm caves.
  - Salvage gold (the lantern and the crown): the salvage that pays the warrens.
  - Fire-pot orange (the light): the flame that has never gone out.
  - Deep moss (the base): the warrens of the range.
- Charges:
  - Main: the shuttered iron lantern with one shutter open on its light.
  - Secondary: a small crude crown above it, the hobgoblin king's crown that every warren under him bears and Skribik refused.
- Border or pattern: none; the potenty base carries the warren.
- Current flag: the shuttered lantern with one shutter open (audit: pass, a made thing); it stays, and the king's crown and the warren base are added.
- Small-size check: a gold box with an orange slit under a small gold point on black over a notched green base reads.

### Cursed Lands (CUR)

- Verdict (15 November 2026): keep the current flag and enrich it.
- Remembers: the Last Cord of the Moot of Mothers, on which the black knot for the Night of the Sea was the last tie, carried into the eldest barrow of the grey downs; and the souring of the downs by the Black Roots in 3A 744, which the Veiled count as the second land to die of being asked too much (Roots of the Middle Lands, adopted K68; `history/middle_lands.json` Cursed Lands `roots` and `sign`, established).
- Composition: a field with a base, because the Last Cord lies in the eldest barrow, and the base is that barrow.
- Colours:
  - Veil grey (field): the mourning hoods for the drowned.
  - Char (the base and the first knot): the barrow and the black knot of the Night of the Sea.
  - Undyed wool (the cord): the cord the mothers spin.
  - Cord red (the second knot): the second death of land.
- Charges:
  - Main: the current flag's gold-edged grey cord looped in one black knot, the last tie for the Night of the Sea.
  - Secondary: a second knot, small and red, lower on the cord, for the souring of the downs.
- Border or pattern: a barrow band along the base, its upper edge cut nebuly, the cord-line of the Old Knots.
- Current flag: the grey cord looped in one black knot (audit: pass, a made sign); the cord stays, and the second knot and the barrow base record the second death.
- Small-size check: the cord is drawn thick, as a twisted rope, and its loop long and narrow so that it reads as a hanging cord and not as a ring or a letter (K154 test sheet review, 14 November 2026); a pale hanging loop with a dark and a red knot on grey over a dark wavy base reads.

### Daldar (DLD)

- Verdict (15 November 2026): install after a redraw.
- Remembers: the found-tithe, by which a holt that was found paid coin and fruit and was left alone, and the Aenoran orchardist who found the first door, was given a cup of cider and a found-tithe's worth of gold to forget it, and whose grandchildren bring the tithe to the same door at harvest (Roots of the New Realms, proposed; `roster.json` `roots` and `sign`, proposed).
- Composition: a field with a base cut escartelly (the gnomes' own line), the shared field logic of the holts (Olodor, Sorrolo, Daldar) in holt green and pot gold.
- Colours:
  - Holt green (field): the holts hidden under the hills.
  - Lamp cream (the door): the holt-door seen by a guest who pays.
  - Pot gold (the glow and the base): the gold within, given freely.
  - Bird red (the cup): the cider of the found-tithe.
- Charges:
  - Main: the holt-door, square and open, warm light within, on its stepped threshold.
  - Secondary: the cup of cider, small, on the steps.
- Border or pattern: a narrow gold border notched in the holts' escartelly line.
- Current flag: a round green hill with an arched opening and a gold glow (audit: review, a home that reads as a hill); the hill goes, and the door is square, never round (a round door is another work's emblem).
- Small-size check: a pale square with a gold slit on green over a gold base with a red cup reads.

### Dunelaeth (DNL)

- Verdict (15 November 2026): redo.
- Remembers: the Staying, when the household would not leave its dead of the Ember Lands campaign under the grave-beeches and sent Herrodon's envoy home with a single leaf instead of an answer, and the guides it gave the resistance over the Lunhrim Notch (Roots of the Middle Lands, adopted K68; `history/middle_lands.json` Dunelaeth `roots` and `sign`, established).
- Composition: a field with a base shaped as a low grave-mound, because the household lives on the wrong side of the mountains for its dead, and the mound is the whole reason for the realm.
- Colours:
  - Dusk (field): the sign's twilight blue, the winter nights on the Notch.
  - Kingdom green (the mound): the Kingdom Forests where the dead lie.
  - Old silver (the staff): the Kindred Song in its old western form.
  - Moon white (the leaf): the answer sent to Herrodon.
- Charges:
  - Main: an open hand raised palm outward with one beech leaf held upright between its fingers: the Staying's answer to Herrodon's envoy.
  - Secondary: three low grave-mounds in base, the dead the household would not leave.
- Border or pattern: the grave-mounds' edge engrailed, the Sylvan line, and the chain band of the current flag along the base.
- Current flag: a whole beech tree on a mound (audit: fail, a tree); the tree goes, the mound stays as the graves, and the guide's staff becomes the main charge.
- Small-size check: the staff is drawn broad and set a little in bend, because a thin upright turns to texture and reads as a stroke at 41 by 26 (K154 test sheet review, 14 November 2026); a silver slant rising from a green mound on dark blue reads, and the leaf is a light speck at its head.

### Eronola (ERO)

- Verdict (15 November 2026): keep the current flag.
- Remembers: the Furrow Grant, by which Aen gave the veterans of the War of Men strips measured by a single furrow each, and the boundary-stones the furrow-families kept under the topsoil through the Order's survey and raised again to find the strips matched the grant (Roots of the New Realms, proposed; `roster.json` `roots` and `sign`, proposed).
- Composition: a plain field with Aen's label and the charter border, the shared field logic of the three lake dominions.
- Colours:
  - Lake blue (field): the lake Aenorans of the western farms.
  - Parim white (the share): the first plough of the first grant-furrow.
  - Pale gold (the boundary-stone and the label): the stones raised again, and Aen's label.
  - Lamp gold (the border): the Charters of Parim.
- Charges:
  - Main: a ploughshare, point down, turned bright along one curved edge, worn thin and reset but never replaced.
  - Secondary: a squat boundary-stone in base, half under the base line, the stone kept under the topsoil.
  - Mark: Aen's label in chief.
- Border or pattern: the charter border of lamp gold.
- Current flag: a black ploughshare on furrow brown (audit: pass, a tool); the share stays, and the boundary-stone, the label and the border are added; furrow brown is not in the lake palette and gives way to lake blue.
- Small-size check: a pale blade on blue with a small pale block below it, under a label and inside a gold frame, reads.

### Etzurrin (ETZ)

- Verdict (15 November 2026): install after a redraw.
- Remembers: the great flood, when the first coven-mother said the water would stop at the boundary stone, and it did, and she tied a red cord to the stone for every household the water spared (Roots of the New Realms, proposed; `roster.json` `roots` and `sign`, proposed).
- Composition: per fess, the upper half the water's last reach and the lower half the ground it spared, the line itself the flood-mark the covens read.
- Colours:
  - Reed straw (upper half, `#b8a868`): the reeds the bog gives.
  - Bog green (lower half, `#3e4a2c`): the covens' swamp.
  - Bone white (the stone): the bone beads of the coven-mothers; a provisional name, not in the culture's hex palette.
  - Cord red (the cords): the cords of the spared households, the colour of the current design.
- Charges:
  - Main: the standing stone where the water stopped, bound with red cords.
  - Secondary: the covens' knot in the canton as a plain cord knot of three loops, as on the stone; never an endless or interlaced knot.
- Border or pattern: a hem of small bone beads, the beads the bog witches wear.
- Current flag: a white heron in black water with a knotted red cord in its beak (audit: fail, a heron); the heron goes, and the stone and its cords, the covens' own record of the flood, replace it.
- Small-size check: a pale upright with red bands across a two-tone field, and a red spot in the upper hoist, reads; the knot is drawn large because a small one turns to texture.

### Faenveniel (FNV)

- Withdrawn: the realm is folded back into Selen (K161, owner, 15 November 2026); no banner is drawn. Its row is kept below for the record.

- Remembers: the Staying, when Faenveniel was the first house to say it would not go east, and took its name in the Salt Oak's shade on the day the other houses left (Roots of the Middle Lands, K128 section, established; `roster.json` `roots` and `sign`, established).
- Roots too thin: the sources give the house one deed and one object, and the object is a tree, so the banner has no made thing to carry; proposed: on the day the other houses went east, Faenveniel's eldest set the house's carved door-post upright on the shore beside the Salt Oak, so that the house would have a door where it stayed, and the post has stood there in the tide ever since.
- Composition: a plain field within a border, the shared field logic of the three Stayed Houses.
- Colours:
  - Old-forest green (field, `#3a5a3a`): the old forests of the west.
  - Silver (the post and the border, `#d8dcd8`): the Kindred Song.
- Charges:
  - Main: a carved door-post standing upright (proposed), the house's door where it stayed.
  - Secondary: in a canton of silver at the hoist, a green acorn of the Salt Oak, the token of the house's name-day in the oak's shade; a seed shown small as a token of a day, not as a plant of the land (the lead's ruling on single-charge banners, 14 November 2026).
- Border or pattern: a plain silver border with an engrailed inner edge, the Stayed Houses' shared border.
- Current flag: an oak with its roots in the waves (audit: fail, tree and sea); the proposed door-post replaces it, and the Salt Oak stays in the house's story.
- Small-size check: a plain upright reads as a stroke at 41 by 26 (K154 test sheet review, 14 November 2026), so the door-post is drawn broad, with a carved head wider than its shaft; a pale post with a broad head on green inside a pale frame reads.

### Fotan (FOT)

- Verdict (15 November 2026): keep the current flag.
- Remembers: 3A 1104, when the Leren captain Ostvar, married into the Aenoran ferry-house at Deoreh, cut his ship's anchor-chain and stretched it across the landing to make the Order's tribute ships pay to pass; the red over white are the two families who held the chain between them (Roots of the Middle Lands, adopted K68; `history/middle_lands.json` Fotan `roots` and `sign`, established).
- Composition: per fess, the Leren captain's red over the ferry-house's white, a marriage of two houses shown as two halves (research rule 5); no charter border, because Fotan refuses any charter that would make its toll a crown's.
- Colours:
  - Chain red (upper half): the Leren captain's house.
  - Quay white (lower half): the Aenoran ferry-house.
  - Tar black (the chain): Ostvar's anchor-chain.
  - Toll brass (the label and the chain's edging): the toll the house takes.
- Charges:
  - Main: a black chain drawn taut straight across the field along the division, edged in toll brass so that it reads on both halves.
  - Mark: Aen's label in toll brass on the red.
- Border or pattern: none, by the lordship's own refusal of a charter.
- Current flag: two iron chain-links hooked together (audit: pass, a made thing); the chain of the sign of record replaces the two links, on the two families' field.
- Small-size check: a dark band across a red-over-white field reads at once; the field and band are deliberately not a plain two-band flag, because the chain crosses it.

### Freshon (FRE)

- Verdict (15 November 2026): keep the current flag (the kneeling ox is the fever-years ox let through the closed roads, a deed).
- Remembers: the fever years of 2A 640, when the spring-houses became the hospitals of the southern Vale and a cart bearing the kneeling ox was let through every closed road, and the ox's horns that hung over the first spring-house until demon raiders burned it in 2A 1240 (Roots of the Middle Lands, adopted K68; `history/middle_lands.json` Freshon `roots` and `sign`, established).
- Composition: a plain field with Aen's label and the charter border, because Freshon is a chartered spring-town of the Oath; its Golden Charter of 4A 1731 is not shown, because it was bought and is held as a debt, not granted as an honour.
- Colours:
  - Bell bronze (field): the warm red-brown of the sign.
  - Parim white (the cart): the white ox painted on the sick-carts.
  - Pale gold (the horns and the label): the lost horns, and Aen's label.
  - Lamp gold (the border): the Charters of Parim.
- Charges:
  - Main: a two-wheeled sick-cart, the cart let through every closed road in fever years.
  - Secondary: a pair of ox horns set above it as over a door, the horns of the first spring-house.
  - Mark: Aen's label in chief.
- Border or pattern: the charter border of lamp gold.
- Current flag: a kneeling ox (audit: fail, a local beast); the ox's cart and its lost horns replace the beast.
- Small-size check: a pale cart with two wheels on brown under a small pair of curves reads; the label and gold frame read as edges.

### Herez (HER)

- Verdict (15 November 2026): keep the current flag.
- Remembers: the iron key of the last Kalioth fort at Hugomon, found hanging inside the gate when the garrison had starved after Dardan, given by Edran to Hezar in 1A 1687, and buried under a hearth by the hill-chiefs under the Order (Roots of the Middle Lands, adopted K68; `history/middle_lands.json` Herez `roots` and `sign`, established).
- Composition: a field above a base, as the sign of record gives it, the base the hearth the key was buried under through the tribute years.
- Colours:
  - Field green (field): the march's colour in the sign.
  - Beacon red (base): the hearth, and the beacons of the frontier.
  - Chalk white (the key and the label): the iron key turned once in the old gate at every taking of the march.
  - Lamp gold (the border): the Charters of Parim.
- Charges:
  - Main: a great iron key, bit downward, its bit reaching into the base.
  - Mark: Aen's label in chief.
- Border or pattern: the charter border of lamp gold.
- Current flag: the great iron key on plain field green (audit: pass, an office); the key stays, and the red base of the sign of record, the label and the border are added.
- Small-size check: a white key on green over a red base, inside a gold frame, reads.

### Hirolon (HIR)

- Verdict (15 November 2026): redo.
- Remembers: the first stone of the Eldest Cairn, a squared field-stone carried out of the last broken dike on the Night of the Sea with the Moot's tally-notch cut in its face, on which every later stone rests, first shown painted on a hide at the Cairn Treaty with Harion in 4A 3 (Roots of the Middle Lands, adopted K68; `history/middle_lands.json` Hirolon `roots` and `sign`, established).
- Composition: a field with an arched base (the giants' line), because every later stone of the cairn rests on this one, and the giants' grammar asks for one huge charge filling the flag.
- Colours:
  - Cairn brown (field): the cairns that are the giants' memory; the sign's russet is not in the palette.
  - Deep earth (the base and the notch): the cairn's foot, and the tally-notch.
  - Stone (the stone): the dike-stone, carried out of the sea.
- Charges:
  - Main: a giant's hand raised from the base holding up the squared dike-stone, the Moot's tally-notch cut in its face: the first stone of the Eldest Cairn carried out of the last broken dike.
- Border or pattern: a band of scales along the base, as on the current flag.
- Current flag: a tapered standing stone (audit: pass, a raised monument); the squared dike-stone of the sign of record replaces it, so that the banner shows the drowned dike and not a bare monument.
- Small-size check: a big pale square with one dark notch on brown reads at any size.

### Hornan's Kos (HRN)

- Verdict (15 November 2026): installed (540773643).
- Remembers: the Raven clan's drum that tells the hours of the Organ Coast Road, struck at the turn of the tide when the shelf is bared and again before it drowns, and the cords on which the mothers tie a new name at every Tying (Roots of the New Realms, proposed; `roster.json` `roots` and `sign`, proposed).
- Composition: a plain field within a border, the shared field logic of the Redbark realms.
- Colours:
  - Redbark (field): the bark red of the current design, the Redbark clans.
  - Antler bone (the drum): the hide drum.
  - Deep bark (the raven): the raven painted on the real drum.
  - Ochre (the cord and the border): the clans' cords.
- Charges:
  - Main: a round hide war-drum with a black raven painted on its face, as the real drum is painted, because the Raven clan was the first to cross.
  - Secondary: a short knotted cord hanging from the drum's rim, the names tied at the Tying.
- Border or pattern: an ochre border with a nebuly inner edge, the Orran cord-line.
- Current flag: the war-drum with a raven on bark red (audit: pass, a made thing); the drum stays, and the cord and the Orran border are added.
- Small-size check: a pale disc with a dark mark on red inside an ochre wavy frame reads.

### Hunhun (HNH)

- Verdict (15 November 2026): keep the current flag and enrich it.
- Remembers: the banner-mare of the War of Men's last battle, killed under Aen's banner and buried in the first horse-barrow under her empty saddle, on which the Horse-Oath was sworn at midsummer of 1A 9 (Roots of the Middle Lands, adopted K68; `history/middle_lands.json` Hunhun `roots` and `sign`, established).
- Composition: a field with an arched base, the first horse-barrow, because the oath was sworn on it; Aen's label and the charter border follow the family and the Oath.
- Colours:
  - Steppe red (field): the sign's dark red.
  - Steppe gold (the saddle): the saddle kept for the lawful king.
  - Felt white (the stirrups and the label): the empty stirrups, and Aen's label.
  - Horse brown (the barrow): the horse-barrows facing east.
  - Lamp gold (the border): the Charters of Parim.
- Charges:
  - Main: the current flag's leaping banner-mare, with her empty saddle on her back and its stirrups hanging empty: the saddle she was buried under, on which the Horse-Oath was sworn.
- Border or pattern: the current flag's band.
- Current flag: a mare courant (audit: fail, a local beast); the mare's empty saddle and her barrow replace the beast, and the riderless mare stays in the Gathering's rite.
- Small-size check: a gold saddle shape with two white drops on red over a brown mound reads.

### Infous (IFO)

- Verdict (15 November 2026): keep the current flag.
- Remembers: the winter the Order closed the vale, when the rope-families drove the first ring-bolt into the rock below the pass and hauled the first night-barge down the gorge with seed-grain and a family of children (Roots of the New Realms, proposed; `roster.json` `roots` and `sign`, proposed).
- Composition: a field with a base, the rock of the gorge's foot where the bolt is driven; Aen's label and the charter border follow the family and the Oath.
- Colours:
  - Charter blue (field): the vale-folk's charter colour; the current river blue is not in the palette.
  - Granite (the base): the rock of the gorge's foot.
  - Snowline white (the bolt): the iron bolt no rope-family lets go slack.
  - Pass gold (the rope and the sack): the haul of the first night-barge.
  - Lamp gold (the border): the Charters of Parim.
- Charges:
  - Main: an iron ring-bolt set in the base with a rope run through it, pulled taut up into the field.
  - Secondary: a small sack of seed-grain at the rope's end, the first load.
  - Mark: Aen's label in chief.
- Border or pattern: the charter border of lamp gold.
- Current flag: the ring-bolt and taut rope on river blue (audit: pass, made things); the bolt and rope stay, and the grain-sack, label and border are added.
- Small-size check: the rope must be drawn thick and the ring-bolt large, or the line turns to texture at 41 by 26 (K154 test sheet review, 14 November 2026); drawn so, a pale ring on a grey base with a gold band rising from it reads, and the sack is a small pale knot at its end.

### Kaurnolk (KAU)

- Verdict (15 November 2026): keep the current flag.
- Remembers: the first loan of the houses of the tarn, sealed in the famine winter before the Peace of the One Crown with red wax from the house's own candle and never opened, and the Masked Night held on the tarn shore in Mistfall (Roots of the New Realms, proposed; `roster.json` `roots` and `sign`, proposed).
- Composition: a plain field, because the houses' first law is never to be seen, and the banner says as little as the houses do.
- Colours:
  - Night (field, `#1a1a22`): the night violet of the current design.
  - Letter white (the packet): the sealed sheet, from the current design.
  - Wine (the seal, `#4a0e1a`): the red wax of the house's candle.
  - Gold (the mask, `#c9b06a`): the masks of the Masked Night.
- Charges:
  - Main: a folded sheet closed with a round red wax seal, its ribbon uncut.
  - Secondary: a small half-mask in chief, the Masked Night.
- Border or pattern: none, for the same reason as the plain field.
- Current flag: the round red wax seal on a folded white packet (audit: pass, a seal of office); the sealed sheet stays and the mask is added.
- Small-size check: a pale square with a red spot on near-black reads; the mask is a small gold mark above it.

### Kilinti (KIL)

- Verdict (15 November 2026): install after a redraw.
- Remembers: the Timber Bargain of 1A 77, when the eldest oak let fall a single bough before Aen's envoy and the ents' answer became law: the kingdom may have every tree that falls and none that stands (Roots of the Middle Lands, adopted K68; `history/middle_lands.json` Kilinti `roots` and `sign`, established).
- Composition: a field with a base cut rooted (the ents' line), because the bough fell to the ground before the envoy, and the base is that ground of the moot-grove.
- Colours:
  - Sap amber (field): the sign's pale gold.
  - Bark umber (the axe): the timber trade of the edge-folk.
  - Moss pale (the cord and the bough): the forest's terms.
  - Ent green (the base): the moot-grove.
- Charges:
  - Main: a felling axe laid level with its blade bound shut in a cord, the bargain that no axe goes to a standing tree; this is a design reading of the law, not an object named in the sources.
  - Secondary: the fallen bough laid level on the base, small, the relic of the ents' answer, a piece of whose wood the Reeves keep at Ollolor (K68).
- Border or pattern: a narrow gold border, added to the drawn banner (rule 3).
- Current flag: the eldest tree with three root-strands (audit: fail, a tree); the bound axe replaces it and the fallen bough stays small as the relic.
- Small-size check: a dark level axe on amber over a green base reads; the bough is a pale bar on the base.

### Kingson (KIN)

- Verdict (15 November 2026): keep the current flag and enrich it.
- Remembers: the Pass Vigil, kept under the Order's ban on fire by carrying one live ember in iron tongs from hearth to hearth for nearly twelve centuries until it was carried up to open the forts in 3A 1244, and the vale's tale that Aen set one of his sons to keep the fire at the pass, which the chroniclers neither confirm nor deny (Roots of the Middle Lands, adopted K68; `history/middle_lands.json` Kingson `roots` and `sign`, established).
- Composition: a plain field with Aen's label and the charter border; the label has its sharpest meaning here, the mark of a son of the house in the vale named for Aen's son, and the charter border is the Pass Charter given at the Charters of Parim in 4A 3.
- Colours:
  - Snowline white (field): the sign's field, the heights where every fire was banned.
  - Granite (the tongs): the black iron tongs.
  - Pass gold (the ember): the vigil fire, which the sign calls red-hot and which the culture's palette draws in gold.
  - Charter blue (the label): Aen's label.
  - Lamp gold (the border, edged in vale slate to stand off the white field): the Pass Charter.
- Charges:
  - Main: the current flag's ember crest.
  - Secondary: small iron tongs gripping its foot, the ember carried from hearth to hearth under the Order's ban.
- Border or pattern: the current flag's band.
- Current flag: a tall vigil flame between two pale points on a chevron field (audit: pass, a rite); the tongs and ember of the sign of record replace the flame, and the peak-like chevron goes because it reads as mountains.
- Small-size check: a dark pair of jaws with a gold spot on white, under a blue label inside a gold frame, reads.

### Klungori Guard (KLU)

- Verdict (15 November 2026): installed (540773643).
- Remembers: the unfinished oath of the Unbinding's last company, sworn not to disband until the last of the Order's creatures leaves the range, and the warren-boss's helm from the Tunnel Fight of 4A 887, hung upside down on the Accord tower when the lamp was relit (Roots of the Middle Lands, adopted K68; `history/middle_lands.json` Klungori Guard `roots` and `sign`, established).
- Composition: a plain field with Aen's label and the charter border, the Guard holding the Pass Charter of the South Pass.
- Colours:
  - Pass gold (field): the vale-folk's pass colour of the current design; the sign's plain grey of a sworn company would leave the iron helm unreadable.
  - Granite (the helm and the nail): the iron war-helm.
  - Charter blue (the label): Aen's label.
  - Lamp gold (the border, edged in granite): the Pass Charter.
- Charges:
  - Main: the iron goblin war-helm hung upside down from a nail.
  - Mark: Aen's label in chief.
- Border or pattern: the charter border of lamp gold.
- Current flag: the inverted goblin war-helm (audit: pass, a made thing); the helm stays, now hung from its nail as in the sign, with the label and the border.
- Small-size check: a dark inverted bowl on gold with a blue label above reads.

### Konori (KON)

- Verdict (15 November 2026): redo, drawn beside the current horse head, which stays unless the standard beats it.
- Remembers: the white felt of Arrovez, pressed in 1A 288 from the hair of every Hundred's founding herd, with an open hook-brand at its heart that is no Hundred's and red tassels at its corners for the lifters' hands (Roots of the Middle Lands, adopted K68; `history/middle_lands.json` Konori `roots` and `sign`, established).
- Composition: a plain field with Aen's label and the charter border; the felt itself is the union of the Hundreds, so the field does not need dividing.
- Colours:
  - Horse brown (field): the founding herds; the sign's plateau ochre would be light on light under the white felt.
  - Felt white (the felt): the felt of the lifting.
  - Steppe red (the tassels): the lifters' hand-holds.
  - Black felt (the hook): the brand no Hundred may use.
  - Steppe gold (the label) and lamp gold (the border): Aen's label and the Charters of Parim.
- Charges:
  - Main: the felt war-standard: a great square of white felt hung from a crossbar on a lance, red tassels at its four corners, and the iron hook-brand as the lance's finial, a curved iron hook with a ring end, never a letter.
- Border or pattern: the charter border of lamp gold, and a band in the steppe's stepped pattern along the base.
- Current flag: a horse's head (audit: fail, a local beast); the felt of the sign of record replaces it.
- Small-size check: a white square with red corners and a dark mark at its centre, on brown, reads at once.

### Korrazek (KRR)

- Verdict (15 November 2026): installed (540773643).
- Remembers: the first toll the Horn Court ever took, a single gold coin paid by a lost Kalioth patrol it led out of the gullies, kept at the maze's centre, and the white path that is the way out (Roots of the New Realms, proposed; `roster.json` `roots` and `sign`, proposed).
- Composition: a plain field within a border, because the banner is stitched so that the path can be traced with a finger from the border inward, and the border is where the path begins.
- Colours:
  - Sour brown (field, `#7a3a1e`): the sour gullies.
  - Stone white (the path): the white stone of the maze, from the current design.
  - Coin tan (the coin and the border, `#c9a06a`): the gold coin of the first toll.
- Charges:
  - Main: a square-cornered spiral path in stone white, opening at the border and winding in.
  - Secondary: a gold coin at its heart.
- Border or pattern: a coin-tan border with one gap where the path enters, the stitched way in that every child of the gullies can trace.
- Current flag: the square-cornered spiral with a gold dot (audit: pass, a made mark); the spiral stays and is joined to a border, so that the way in reads as part of the banner.
- Small-size check: the path is drawn with at most three turns and walls as wide as the path, because a fine spiral turns to texture at 41 by 26 (K154 test sheet review, 14 November 2026); drawn so, a pale square spiral with a gold centre on brown reads as a maze.

### Kunhrim (KUN)

- Verdict (15 November 2026): installed (540773643).
- Remembers: the drowning of the Stone Road, when the Deep King's last command let the sea into the deep roads, which Kunhrim says it only carried out, and the Sea-Door sealed in 1A 1660 at the head of its old road, which no dwarf of the massif may touch (Roots of the Middle Lands, adopted K68; `history/middle_lands.json` Kunhrim `roots` and `sign`, established; the dispute over the command is established and stays open).
- Composition: a field with a base cut dovetailed (the dwarven line); the sign's wavy band of sea becomes the base with the sealed door, which keeps the sea out, so that the banner shows the deed and not the water.
- Colours:
  - Black powder (field and the door): the sign's black.
  - Lamp white (the crown): the crown no dwarf has worn since the Great Hall drowned.
  - Stone grey (the base): the massif; the sign's dark blue is not in the palette.
- Charges:
  - Main: the Deep King's crown, an iron circlet of sharp pointed tines: square points read as a battlement (K154 test sheet review, 14 November 2026).
  - Secondary: a closed squared door on the base, the sealed Sea-Door.
- Border or pattern: none; the dovetailed base is the dwarves' cut.
- Current flag: the five-point deep-king crown (audit: pass, an office); the crown keeps its square points, and the Sea-Door base replaces the band of sea.
- Small-size check: a pale crown on black over a grey notched base with a dark door reads.

### Leimon (LEI)

- Verdict (15 November 2026): keep the current flag.
- Remembers: the great treadwheel crane of the Stendorler quarry, whose crane-wrights stopped work for the crown after a keystone slipped and killed a crew in the first lift of the Parim bridges, until the Charters gave them the final word on every lift (Roots of the New Realms, proposed; `roster.json` `roots` and `sign`, proposed).
- Composition: a plain field with Aen's label and the charter border, the shared field logic of the three lake dominions.
- Colours:
  - Lake blue (field): the lake Aenorans of the quarry towns.
  - Parim white (the crane): the grey stone of Parim's bridges, drawn light to stand on the blue.
  - Lamp gold (the hook and the border): the hook that held the first keystone, and the Charters of Parim.
  - Pale gold (the keystone and the label): the slipped keystone, and Aen's label.
- Charges:
  - Main: the treadwheel crane with its hook hanging empty, as it hung the day the work was stopped.
  - Secondary: a single keystone in base, the stone of the first lift.
  - Mark: Aen's label in chief.
- Border or pattern: the charter border of lamp gold.
- Current flag: the treadwheel crane with a gold hook (audit: pass, a craft machine); the crane stays, and the keystone, label and border are added.
- Small-size check: a pale wheel and arm on blue with a gold hook reads; the keystone is a small wedge below.

### Modhi Rodirik (MDH)

- Verdict (15 November 2026): keep the current flag (the lit hollow oak is the night library itself).
- Remembers: the night libraries of the Unlit and the first hollow in which a reader kept a lamp through the night, so that a stranger who came at dusk might see the library was awake (Roots of the New Realms, proposed; `roster.json` `roots` and `sign`, proposed).
- Composition: a plain field, because the field is itself the dark trunk and the night: the readers hold that a library is known by its one light.
- Colours:
  - Night violet (field, `#3a3550`): the dusk at which counsel is asked.
  - Lamp gold (the window, `#c9b27a`): the one light.
  - Parchment (the book, `#e9e3d0`): the library.
- Charges:
  - Main: a single lit window, tall and pointed, cut into the dark.
  - Secondary: an open book in base, the library the window keeps awake.
- Border or pattern: none; a library that shows more than one light wants to be asked.
- Current flag: a dark hollow oak with one gold-lit window (audit: review, a dwelling but a tree); the tree goes and the lit window stays alone on the dark.
- Small-size check: one gold upright slot on dark violet with a pale shape below reads.

### Nerivaellora (NRV)

- Verdict (15 November 2026): redo.
- Remembers: the house's moving halls, carried a little inland each century, by which it has outlasted every claim of the horse-folk and the crown (Roots of the Middle Lands, K128 section, established; `roster.json` `roots` and `sign`, established).
- Roots too thin: the sources give the house a custom and a tree, and the tree is its only sign; proposed: when the house moves its halls inland, it carries the threshold-stone of the old hall on two poles and lays it first in the new hall, so that every hall of Nerivaellora is entered over the stone of the hall the house stayed in.
- Composition: a plain field within a border, the shared field logic of the three Stayed Houses.
- Colours:
  - Old-forest green (field, `#3a5a3a`): the old forests of the west; the current pale sky gives way to the shared field.
  - Silver (the stone and the border, `#d8dcd8`): the Kindred Song.
  - Grey (the poles, `#8a8270`): the house's travelling-poles; a provisional name.
- Charges:
  - Main: the hall's carved gable-beast in silver, the long-necked wooden head that rides the ridge-end of the moving hall.
  - Secondary: two carrying-poles crossed small beneath it, the hall carried a little inland each century.
- Border or pattern: a silver border set with hall-pegs, its inner edge engrailed.
- Current flag: a pine leaning hard to one side (audit: fail, a local tree); the proposed threshold-stone replaces it, and the bent pines stay in the house's story.
- Small-size check: a pale block over a pale X on green inside a pale frame reads at 41 by 26.

### Noleksun (NOL)

- Verdict (15 November 2026): keep the current flag.
- Remembers: the Oath of Eight Hearths of 4A 774, sworn by each town's founder-family driving its own ditching spade into the common ground at Saelori, and the stepped blade that copies the old stone lining of the ditches cut under the fields by the western march of the Bridge Kingdom (Roots of the Middle Lands, adopted K68; `history/middle_lands.json` Noleksun `roots` and `sign`, established; that the ditches survive from Tarkia is established by K64).
- Composition: a field with a base cut in steps, the older stonework under the fields: the march-folk's straight-lined banner stands on the Eastern stepped line of the people who cut the first ditches, so the banner shows both layers.
- Colours:
  - Field green (field): the sign's dark green, the farmed fields.
  - Palisade brown (the base): the ground the eight towns dig together.
  - Chalk white (the spade and the label): the spade of the Oath and Aen's label.
  - Lamp gold (the border): the Charters of Parim.
- Charges:
  - Main: a long-handled ditching spade in bend, blade down into the base, its blade cut in steps and its handle ending in a D-shaped grip: an upright spade with a cross-grip reads as a T or a cross (K154 test sheet review, 14 November 2026).
  - Mark: Aen's label in chief.
- Border or pattern: the charter border of lamp gold.
- Current flag: the ditching spade on palisade brown (audit: pass, a tool); the spade stays, and the stepped base, the label and the border are added.
- Small-size check: a white diagonal on green driven into a stepped brown base reads; the stepped blade blurs, the slant does not.

### Noloreh (NOH)

- Verdict (15 November 2026): install after a redraw.
- Remembers: the Esiroth death-spear, a spear planted at every grave with a tail from the lead mare's foal of that year bound to it, and the first spear of Noloreh, planted on the day the Hunhun granted the march (Roots of the New Realms, proposed; `roster.json` `roots` and `sign`, proposed).
- Composition: a plain field with a canton, because the march is a grazing granted by the Hunhun, the longest the Esiroth were ever given, and a granted right sits in the canton (research rule 8).
- Colours:
  - Dry-grass tan (field, `#8a6a3a`): the long grazing of the march.
  - Cream (the spear, tail and saddle, `#e0d0a0`): the white tail of the death-spear.
  - Cord red (the binding): the red-bound spearhead of the current design.
  - Herd green (the canton, `#3a5a2e`): the grant of the pasture.
- Charges:
  - Main: a spear planted upright with a long white tail bound below its red-bound head.
  - Secondary: in the canton, a small empty saddle, the arms of the Hunhun who granted the march.
- Border or pattern: a band in the steppe's stepped pattern along the base, added to the drawn banner (rule 3).
- Current flag: the horse-tail standard on its spear (audit: pass, a war banner); it stays, and the Hunhun grant is added in the canton.
- Small-size check: a pale upright with a hanging pale tail on tan reads; the canton is a green corner with a pale mark.

### Olodor (OLO)

- Verdict (15 November 2026): keep the current flag.
- Remembers: the treasury of a beaten king of the Vale that taught the gnomes that gold has a memory, and the first village-king, crowned with the gold rim of his own full pot struck off and beaten round, its handles standing as side-points (Roots of the Middle Lands, adopted K68; `history/middle_lands.json` Olodor `roots` and `sign`, established).
- Composition: a field with a base cut escartelly (the gnomes' line), the shared field logic of the holts.
- Colours:
  - Holt green (field): the sign's dark green, the hidden holts.
  - Pot gold (the crown): the gold freely given.
  - Lamp cream (the torc): the gold given away before the luck turns.
  - Root brown (the base): the holts under the roots.
- Charges:
  - Main: the pot-rim crown, a circlet beaten from a pot's gold rim with its two handles standing as side-points.
  - Secondary: an open-ended torc below it, the gold of the holts given freely and never taken.
- Border or pattern: none; the escartelly base carries the people's line.
- Current flag: a five-point crown of pot gold (audit: pass, an office); the crown takes the pot-rim and handle points of the sign of record, and the torc and base are added.
- Small-size check: a gold circlet with two side-lugs on green over a brown base reads, and it differs from every five-point crown in the region.

### Otkrag (OTR)

- Verdict (15 November 2026): redo.
- Remembers: the first rudder the roost took from a wreck under the highest ledge, wedged upright in the cliff so the next ship running before the storm could see it, which Selen's rangers agreed stays with the roost, and the egg every roost throws to the storm each spring (Roots of the New Realms, proposed; `roster.json` `roots` and `sign`, proposed).
- Composition: a field with a pale, the grey sleeve on which the raiders sew the rudder (sign origin).
- Colours:
  - Storm purple (field, `#5a4a6e`): the storms the roost counts its dead among.
  - Sleeve grey (the pale, `#c4c8d0`): the raiders' grey sleeve.
  - Blood red (the rudder, `#8a2f2a`): the rudder taken from the wreck; the current design's black does not read on the dark field.
- Charges:
  - Main: an open hand raised on the pale holding up the spring egg, the egg every roost throws to the storm each spring.
  - Secondary: the rudder's iron pintle, small, in base.
- Border or pattern: a border of the raiders' running stitch in grey.
- Current flag: a ship's rudder wedged in a cleft of grey rock (audit: pass, a made thing); the rudder stays, the rock gives way to the sleeve, and the spring egg is added.
- Small-size check: a red upright on a grey central band on purple reads.

### Pazoma (PAZ)

- Verdict (15 November 2026): keep the current flag.
- Remembers: the guild-hall bell of Horlomon, cast in 1A 410 from the lords' swords the Peace of the One Crown took up, with one blade kept whole for its clapper, printed inside every book the paper-makers hid under the Order (Roots of the Middle Lands, adopted K68; `history/middle_lands.json` Pazoma `roots` and `sign`, established).
- Composition: a plain field with Aen's label and the charter border; the Golden Charter of 4A 1734 is not shown, because it was bought, not granted.
- Colours:
  - Deep lake (field): the sign's deep blue, the deep bay of Horlomon.
  - Lamp gold (the bell and the border): the bell, and the Charters of Parim.
  - Parim white (the blade and the label): the one sword kept whole, and Aen's label.
- Charges:
  - Main: a bronze bell whose clapper is a sword-blade.
  - Mark: Aen's label in chief.
- Border or pattern: the charter border of lamp gold.
- Current flag: a sword upright (audit: pass, a weapon); the bell of the sign of record replaces the bare sword, and the sword survives as its clapper.
- Small-size check: a gold bell with a white stroke hanging inside it on dark blue reads.

### Perlona (PRL)

- Verdict (15 November 2026): keep the current flag (the lamb tied to the stake is the bargain itself).
- Remembers: the first spring the shepherds of the highest pasture tied a lamb at the boundary stake when the dragon had taken a whole flock below, and found in the morning the cord bitten through and the flock behind it untouched (Roots of the New Realms, proposed; `roster.json` `roots` and `sign`, proposed).
- Composition: a plain field with Aen's label; the roots call Perlona a chartered dominion, but `roster.json` gives it no overlord, so no charter border is drawn until the lead confirms its status.
- Colours:
  - March ochre (field): the march-folk's own colour; the current grey-green is not in the palette.
  - Chalk white (the stake and the label): the boundary stake, and Aen's label.
  - Beacon red (the cord): the cord bitten through.
- Charges:
  - Main: the boundary stake standing empty, a red cord hanging from it bitten through.
  - Mark: Aen's label in chief.
- Border or pattern: none, for the reason above.
- Current flag: a white lamb tied to a grey stake (audit: review, an offering but a beast); the lamb goes and the empty stake, the morning after the bargain, remains.
- Small-size check: a thin stake turns to texture at 41 by 26 (K154 test sheet review, 14 November 2026), so the stake is drawn as a broad squared post with the bitten cord hanging thick from it; a white post with a red tail on ochre reads.

### Rhavoth (RHV)

- Verdict (15 November 2026): keep the current flag.
- Remembers: the oath of the march sworn by a lesser king of the Kalioth to hold the downs for the crown while the crown lasted, and the point the first mound-warden broke from his crown and set in the gate-post of the march fort as the pledge, saying the crown would be whole when the oath was released (Roots of the New Realms, proposed; `roster.json` `roots` and `sign`, proposed).
- Composition: a field with an arched base, the barrow raised over the king and his sworn together.
- Colours:
  - Barrow slate (field, `#3b3f4a`): the barrow-field.
  - Grave gold (the crown and stake, `#c9b98a`): grave-gold, the crown of the dead.
  - Grave olive (the base and border blocks, `#8c8a6e`): the mound and its kerb.
- Charges:
  - Main: a low crown of sharp pointed tines with one tine missing, hung from a barrow-stake: square points read as a battlement (K154 test sheet review, 14 November 2026).
- Border or pattern: a border compony of grave olive and grave gold, the kerb of grey fort-stones round the mounds.
- Current flag: the crown with one point missing on a barrow-stake (audit: pass, an office); it stays, and the barrow base and the kerb border are added.
- Small-size check: a gold crown with a gap on a dark field over an arched base reads at 41 by 26, and the gap is the widest space between its tines so that it survives; the border reads as a blocky frame.

### Safeton (SFT)

- Verdict (15 November 2026): redo.
- Remembers: the ship-houses' survival of the Order by sinking their hulls in the Safen mud and raising them every one on a single tide in 3A 1260 under the sign the smugglers had chalked on doors, and the bucket of lake water every barge pours into the sea at the spring sailing (Roots of the Middle Lands, adopted K68; `history/middle_lands.json` Safeton `roots` and `sign`, established).
- Composition: a field with a base, the Safen mud the hulls were sunk in; Aen's label and the charter border follow the family and the Oath.
- Colours:
  - Deep lake (field): the barge-folk of the lake's only outflow.
  - Parim white (the hull and the label): the chalk of the smugglers' mark, and Aen's label.
  - Bell bronze (the base): the mud.
  - Pale gold (the bucket): the lake water poured at the spring sailing.
  - Lamp gold (the border): the Charters of Parim.
- Charges:
  - Main: a ship's prow rising upright out of the mud base, the smugglers' chalk sign drawn in a few white strokes on its bow: every hull raised on a single tide in 3A 1260 (a prow is a host's charge, and the raising is the deed, not the sea).
- Border or pattern: the charter border of lamp gold; no label (rule 5).
- Current flag: a black hull keel upward on pale gold (audit: review, a founding hall or only sea); the hull stays as the chalk mark of the smugglers, which is history and not sea, and the mud, the bucket, the label and the border are added.
- Small-size check: a white upturned hull on dark blue over a brown base reads at once.

### Selen (SEL)

- Verdict (15 November 2026): redo.
- Remembers: the Quiet Law, sworn when three bands broken in the War of Men each laid one arrow point-down at the root of the oak at the Selenar ford, and the bound arrows Edran's ranger guards carried as their only standard in 1A 1614 (Roots of the Middle Lands, adopted K68; `history/middle_lands.json` Selen `roots` and `sign`, established).
- Composition: a plain field with Aen's label and the charter border; when the Host of Selen musters, the war banner shows the arrows points up (research rule 21).
- Colours:
  - Wood green (field): the Weald.
  - Birch white (the arrows): the sign's white arrows.
  - Hazel gold (the withy): the withy cut from the Moot Tree at every First Warden's choosing.
  - Ash silver (the label): Aen's label.
  - Lamp gold (the border): the Charters of Parim.
- Charges:
  - Main: three arrows bound together point-down with a withy, one for each of the three bands and moot-leagues; when the Host musters, the war banner shows them points up.
- Border or pattern: the charter border of lamp gold.
- Current flag: the hollow oak of the Moot Tree (audit: review, an assembly but a tree); the bound arrows of the sign of record replace the tree.
- Small-size check: three white strokes bound by a gold band on green read at once.

### Skribik (SKB)

- Verdict (15 November 2026): keep the current flag.
- Remembers: the refusal, when the king of Burrikkrit called the warrens of the range under his crown and Skribik's lamp-keepers held their lamps up in their fists and kept them there (Roots of the Middle Lands, K128 section, established; `roster.json` `roots` and `sign`, established).
- Composition: a field with a chief cut potenty (the goblin line); Burrikkrit's banner shows a crown over its lantern, and Skribik's chief stays empty above the lamp, so the difference between the two banners is the record of the refusal (research rule 7).
- Colours:
  - Cave black (field): the warren's dark.
  - Hoard gold (the fist): the goblins' gold.
  - Lamp yellow (the flame): the lamp held up.
  - Warren green (the chief): the warren of the range.
- Charges:
  - Main: a goblin's fist raised, holding a lamp up, no crown over it.
  - Secondary: Burrikkrit's crude crown lying broken on its side at the foot of the field, the crown the lamp-keepers refused; the empty chief above and the cast-down crown below say the refusal twice, once by absence and once by deed (the lead's ruling on single-charge banners, 14 November 2026).
- Border or pattern: none; the potenty chief carries the line.
- Current flag: a goblin's fist holding a lamp up (audit: pass, a gesture); it stays, and the empty chief makes the absent crown visible.
- Small-size check: a gold fist and yellow spot on black under a notched green band, with a small gold shape lying at the foot, reads; the broken crown lies apart from the fist so the two do not merge.

### Skurmoroth (SKO)

- Verdict (15 November 2026): redo.
- Remembers: the orc bands the Order brought from the Dark Lands to keep the southern passes and left behind unpaid when it fell, who took the high pastures as the wage they were never paid and marked each with a horned cairn (Roots of the Middle Lands, K128 section, established; `roster.json` `roots` and `sign`, established).
- Composition: a field with a base cut raguly (the orcish line, the hewn stakes of the holds).
- Colours:
  - Hide brown (field): the holds.
  - Bone (the cairn and its horns): the cairn raised on every pasture taken.
  - Lucky ochre (the pouch): the wage.
  - Peat (the base): the stakes of the holds.
- Charges:
  - Main: an orc war-cleaver upright, the empty pay-pouch hung upside down from its haft: the wage the Order never paid its orc bands.
- Border or pattern: the raguly base of the orcish line.
- Current flag: a cairn topped with a goat's horns (audit: pass, a built shrine); it stays, and the empty pouch and the base are added.
- Small-size check: a pale stacked shape with two hooks on brown over a jagged dark base reads.

### Snaritik (SNR)

- Withdrawn: the realm is folded back into Selen (K161, owner, 15 November 2026); no banner is drawn. Its row is kept below for the record.

- Remembers: the day an Aenoran column climbed the coast mountains without paying at the bottom of the rope, and the warren cut the rope-way above it (Roots of the Middle Lands, K128 section, established; `roster.json` `roots` and `sign`, established).
- Composition: a plain field within a border; the rope-way runs across the upper field from edge to edge, as the Crag Warrens string them between the crags, and is cut in the middle.
- Colours:
  - Crag grey (field, `#6a6a62`): the crag grey of the current design.
  - Straw gold (the rope and the border, `#b8a848`): the rope-ways.
  - Bone white (the stone): the falling stone, from the current design.
- Charges:
  - Main: a rope-way strung across the upper field and cut through in the middle, its two ends hanging.
  - Secondary: a falling stone below the cut.
- Border or pattern: a straw-gold border with a potenty inner edge, the goblin line.
- Current flag: a rope cut through above a falling stone (audit: pass, a made sign); it stays, drawn as a strung rope-way so the cut is a deed and not a frayed cord.
- Small-size check: the rope-way must be drawn as a thick braided band, at least a twelfth of the flag's height, or it turns to texture at 41 by 26 (K154 test sheet review, 14 November 2026); drawn so, a gold band broken in the middle with a pale spot below on grey reads.

### Sorrolo (SRR)

- Verdict (15 November 2026): keep the current flag.
- Remembers: the first king of Sorrolo, who opened his holt door on one market day each season and weighed a stranger's gold against an acorn of his own, so that the holt that could not hide learned to be visited, and the crowning done at the weighing before the strangers (Roots of the New Realms, proposed; `roster.json` `roots` and `sign`, proposed).
- Composition: a plain field, because the weighing is done in the open, before the strangers; the holts' shared pot-rim crown marks it as a holt of Olodor's people.
- Colours:
  - Root brown (field): the holts' own brown; the current stone grey is not in the palette.
  - Pot gold (the scales and the nugget): the gold weighed.
  - Holt green (the acorn): the acorn of the king's own.
  - Lamp cream (the crown): the crowning at the weighing.
- Charges:
  - Main: a pair of small scales held level, an acorn in one pan and a gold nugget in the other.
  - Secondary: a small pot-rim crown set on the beam's top at its pivot, touching it, with its two handles standing as side-points: a circlet floating above the beam reads as a halo (K154 test sheet review, 14 November 2026).
- Border or pattern: none, for the reason the field is plain.
- Current flag: a pair of brass scales with an acorn and a nugget (audit: pass, a trade tool); the scales stay, and the holts' crown is added.
- Small-size check: a gold balance shape on brown with a small pale crown seated on it reads; the acorn and the nugget blur into two pan weights, which is enough.

### Sulbael (SUL)

- Verdict (15 November 2026): keep the current flag.
- Remembers: the hungry winter after the ship-houses sank their hulls, when the eldest keeper filled the ladle at the spring and held it out to the first ship-captain who came to the wood, and the cask the ship-houses send to the wood every First Water since (Roots of the New Realms, proposed; `roster.json` `roots` and `sign`, proposed).
- Composition: a field with a base, because the keepers gave the sunken crews water through the mud-winters, and the base holds the hull they watered.
- Colours:
  - Grove green (field, `#3f6b3a`): the keepers' groves.
  - Straw (the ladle, `#d6c98a`): the worn wooden ladle.
  - Spring teal (the water and the hull, `#8fc0b8`): the spring water given without count.
  - Moss brown (the base): the moss brown of the current design.
- Charges:
  - Main: a wooden water-ladle held out level, brimming.
  - Secondary: a small hull keel upward on the base, the ship-houses' sunken hulls, borrowed from Safeton's sign as the realm the keepers kept alive.
- Border or pattern: none; the roots speak of the crown's charter, but `roster.json` gives Sulbael no overlord, so no charter border is drawn until the lead confirms its status.
- Current flag: a wooden water-ladle held out brimming (audit: pass, a made thing); the ladle stays, and the ship-houses' hull is added.
- Small-size check: a pale ladle on green over a brown base with a small pale hull reads.

### Talsel (TLS)

- Verdict (15 November 2026): keep the current flag.
- Remembers: the Charters of Parim in 4A 3, when the school's first keeper sealed the charter beside an hourglass whose sand lay in the lower bulb and was never turned, and the school's libraries and its Keeper of the Books (Roots of the New Realms, proposed; `roster.json` `roots` and `sign`, proposed).
- Composition: a plain field within a border, a school's banner kept quiet and orderly as its public story is.
- Colours:
  - Reading slate (field, `#2e2a3a`): the slate grey of the current design.
  - Bone (the glass and its sand, the book, `#d8d0bc`): the school's pages.
  - Binding bronze (the frame, the cord and the border, `#8a7a5a`): the bindings of the oldest books.
- Charges:
  - Main: an hourglass in a bronze frame, all its sand lying in the lower bulb.
  - Secondary: a closed book bound with a cord in base, the culture's own sign of the school's books.
- Border or pattern: a bronze border sewn with a binder's stitch, the bookbinding of the libraries; the sources name the libraries but not the craft, so this stays a design reading.
- Current flag: a white hourglass in a black frame (audit: pass, a made thing); the hourglass stays, and the bound book and the border are added.
- Small-size check: a pale hourglass on dark slate with a pale block below, inside a bronze frame, reads.

### Tirlan (TIR)

- Verdict (15 November 2026): keep the current flag.
- Remembers: the grain-pannier the crew of the Aenoran grain ship threw ashore after the households in 1A 612, in which the first harvest-share went up to the giants under the Old Promise, and which the giants carried back full of Parim grain in the Wet Year of 4A 1544 (Roots of the Middle Lands, adopted K68; `history/middle_lands.json` Tirlan `roots` and `sign`, established).
- Composition: a field with a chief cut double-arched (the small folk's line), because Tirlan lives under Hirolon's ward and the giants are the hedge round the field: the warding realm's sign sits in chief over the ward's own, as overlords do in civic arms (research rule 17).
- Colours:
  - Basin green (field): the three low valleys of the Hilorn.
  - Harvest yellow (the pannier): the harvest-share.
  - Hearth brown (the chief): the giants' halls the share is carried to.
  - Loaf cream (the stone): Hirolon's dike-stone.
- Charges:
  - Main: an upright wicker grain-pannier with two shoulder-straps.
  - Secondary: in the chief, a small squared stone with one notch, Hirolon's sign, the Old Promise that holds.
- Border or pattern: none; the double-arched chief carries the line.
- Current flag: a wicker grain-pannier on a two-coloured field (audit: pass, a craft object); the pannier stays, and the ward's chief with Hirolon's stone is added.
- Small-size check: a yellow basket on green under a brown band with a pale square reads.

### Ukhazorr (UKA)

- Verdict (15 November 2026): keep the current flag.
- Remembers: the first statue of the oldest garden, the open hand of a crown tax-gatherer who climbed the hill to ask a tithe and was answered by the Eldest Mother lifting her veil, whose name the mothers keep in their cords (Roots of the New Realms, proposed; `roster.json` `roots` and `sign`, proposed).
- Composition: a field with a chief whose lower edge is nebuly, the chief drawn as the mothers' veil, short and lifted; the nebuly edge is the cord-line the Orran-speaking peoples draw.
- Colours:
  - Veil blue (field): the veil blue of the current design.
  - Veil dark (the chief, `#2a2a2a`): the mothers' veil.
  - Stone pale (the hand, `#a8b0a0`): the stone of the gardens.
- Charges:
  - Main: a single hand of stone raised open, its flat side outward, under the veil.
  - Secondary: a tax-gatherer's tally-stick lying broken in base, the tithe the Eldest Mother's answer refused (proposed, as the roots are) (the lead's ruling on single-charge banners, 14 November 2026).
- Border or pattern: a hem of small round beads, the culture's hem in `heraldry_additions.json`; the sources name the mothers' cords and veils but no bead craft, so this stays a style choice to confirm.
- Current flag: a grey hand of stone raised open (audit: pass, a gesture); the hand stays, and the veil chief tells whose answer it was.
- Small-size check: a pale open hand on blue under a dark wavy band, with a short broken bar below it, reads; the tally-stick is drawn thick and dark so it does not read as a second wrist.

### Vaemur (VAE)

- Verdict (15 November 2026): redo.
- Remembers: the first Pilot of the Hall, who brought a drifting merchantman in to the isle and was paid the pilot's price in coin and cargo, and the long knives of the wreckers that meet the ship that will not pay (Roots of the New Realms, proposed; `roster.json` `roots` and `sign`, proposed).
- Composition: a plain field, the tide-hall's dark water, with the price and the knife set one above the other: pay or the knife.
- Colours:
  - Deep sea (field, `#1f4e6b`): the hall half under the sea.
  - Sand (the bale, `#d9c99a`): the cargo paid.
  - Sea-green (the knife and the bale's cords, `#7fb3c4`): the wreckers' long knife.
- Charges:
  - Main: the wreckers' long knife upright, point down: the knife that meets the ship that will not pay.
  - Secondary: the corded bale, the pilot's price, small in base.
- Border or pattern: the chain hem of the tide-folk along the base.
- Current flag: a white spiral conch-horn on a black rock (audit: review, an instrument but a sea shell); the conch and rock go, and the price and the knife of the Hall's first piloting replace them; the conch stays in the Hall's rite.
- Small-size check: a pale bale with a light bar above it on dark blue reads.

### Verdahil (VRD)

- Verdict (15 November 2026): keep the current flag.
- Remembers: the first winter of the Order's governors, when the revel-master poured a jar of the summer's wine on the glade's threshold between a family of runaways and the soldiers behind them, and the soldiers went no farther (Roots of the New Realms, proposed; `roster.json` `roots` and `sign`, proposed).
- Composition: a field with a narrow band across it, the line of poured wine that is the glade's boundary, so the ordinary itself is the deed.
- Colours:
  - Leaf green (field, `#6a8a2e`): the night green of the current design, the glades.
  - Lamp gold (the jar and the pipe, `#e0c070`): the lamps hung in the glades.
  - Wine red (the band, `#8a2e4a`): the poured wine, edged in lamp gold to stand on the green.
- Charges:
  - Main: a round clay jar tipped over, pouring into the band below it.
  - Secondary: a reveller's pipe in chief, the pipes that carry farther than any horn.
- Border or pattern: none; the band is the boundary, and a border would draw a second one.
- Current flag: a round clay wine-jar wreathed in red vine-leaves, pouring gold (audit: pass, a made vessel); the jar stays, the vine-leaves go, and the poured line and the pipe are added.
- Small-size check: a gold jar above a red band on green reads.
