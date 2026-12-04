# Flags v2: the heraldry rules, the ideology sets and the field for the owner (proposal, 21 November 2026)

Status: the owner chose treatment A, "arms with one charge", for every realm (answer 112, 58b648d49); production is planned below under "Production (treatment A)"; nothing is installed and no shipped flag is changed.
The field is complete: fourteen families, two treatments each, six realms per treatment with each realm's four ideology flags, 84 numbered sheets, each read at full size and at 41 by 26 and 10 by 7.
Start with the fourteen family overviews (`family_NN_<family>.jpg`), which put each treatment's six base flags side by side, then open the numbered sheets of the treatments that look right.

## Why the flags came out as lone objects

The audit (`docs/plans/audit_20261121/portraits_flags.md`, systemic causes 8 to 10) traced it to the briefs, not to the image model.
The additions' brief (`tools/content/heraldry/additions_designs.mjs`, `brief()`) asks for "one bold flat appliqued device ... centred ... the cloth is one undivided single-colour wool with no stripes, bands or divisions"; the roster briefs (`tools/content/art/flag-jobs.mjs`, `k126-flag-jobs.mjs`) carry the same K68 field ruling.
`heraldry.json` forbids a charge twice in a culture and lets a beast, a fish or a landform be the main charge with no further test, so kin looked unrelated by rule and the sea got its fish.
The additions have no meaning field, so a sled was chosen for Kvitloch and a club for Ghurgorak.

## The new rules

`tools/content/data/world/heraldry_v2.json` holds them; `tools/content/heraldry/flags_v2.mjs` builds the briefs from them and lints a written design.

- A flag is heraldry: a divided field or an ordinary, and at most one charge that sits on a division, an ordinary, a chief or a canton, or is counterchanged across a line.
- Every charge and every telling division has a recorded meaning from the realm's history, law, house, faith or craft; a design without one is refused.
- Banned: a lone object on a plain field, a picture of the name, a sign taken only from a land feature, a cartoon, over-detail, letters, real-world crosses, stars (the Auric excepted), crescents, eagles, tricolours.
- Kinship is loose: the culture family's colours or one small shared mark, never a structural device repeated across every flag; the v1 "never twice in a culture" rule is lifted.
- The finish is Aenor's installed flag: woven wool, flat stitched appliqué, couched outlines, no shading, never clip-art or vector art.
- Aenor's flag and the Worshipdom's Auric banner stay as they are (K158, K160).

The families written so far: Aenor's six old crowns, the West, Maelwen's Isles, the Cold Lands, the North, the Dark Lands, the elven houses, the dwarf holds, Elzon's garrisons.
Added in the second round: the Ember Lands, the eastern crowns, the south, the southern isles and the Lands of the Sun (fourteen families in all).
Aenor's lamp-gold charter border belongs only to Aenor's real subjects (Kingson, Corogon, the Klungori, Aenoro); the free realms of the Oath of Parim drop it (lead, after the owner's answer 12).

## The ideology sets

The mod's four groups, in Aoaz's terms (`common/ideologies/00_ideologies.txt`, `localisation/replace/zin_ideologies_l_english.yml`): Wild (`neutrality`: Clan Moot, Seclusion, Freeholds, Tribal Chieftaincy), Light (`democratic`: Free Council, Elder Kinship, Warden Host, Sanctuary), Dominion (`fascism`: High Crown, Golden Court, Warlordship, Conquering Host), Shadow (`communism`: Dread Lordship, Worship-Cult, Grave Dominion, Devouring Horde).
Most realms start Wild, so the plain arms are the Wild flag, and the other three are read from them so the realm is known under every government.
Two methods are offered, one per treatment, so the owner chooses both a look and a way of changing it:

- **Marks** (treatments A): Light sets the arms in a broad border of the family's light tincture and takes off any crown (a council's hall, no one lord); Dominion sets the family's rank mark in a band across the top with gold thread (a crown, the orcs' Warking's teeth, the Order's black chief for Elzon's garrisons); Shadow dyes the field black and keeps the realm's colour only as a narrow border, metals turned to bone grey.
- **Dye** (treatments B): nothing added or removed; Light undyes the darkest field colour to the family's pale tint, Dominion deepens the field and turns every white or silver to gold, Shadow counterchanges field and charge with black in place of the field's colour.

Engine facts (`hoi4_wiki/cosmetic_tag_modding.md`, Flag; `documentation/effects_documentation.md`, `set_cosmetic_tag`): flag files are `<TAG>.tga` and `<TAG>_<group>.tga` in `gfx/flags`, `medium` and `small`; a base country's ideology flag beats a cosmetic tag's plain flag, so every cosmetic tag needs its own four group files once realms have ideology flags.

## Formables, focuses and events

Every formable, focus or event that renames a realm sets a cosmetic tag in the same effect, with a full set of flags:

- a formed realm takes the forming realm's arms and adds the formable's own mark from its founding story, keeping the family colours;
- a realm renamed by a revolution, a conversion or a new dynasty keeps its division and changes the charge or the colours the story names;
- a civil-war breakaway keeps the parent's charge and counterchanges the field with the culture's dissent border (the v1 `dynamic.kinds.breakaway` rule is kept).

## The field (numbered sheets)

`field.json` holds every design with its meaning and starting government; `briefs.json` is the brief of each sheet (built by `node tools/content/heraldry/flags_v2.mjs --briefs`).
Each sheet shows two realms in rows, with four columns: Wild (the plain arms), Light, Dominion, Shadow; the realm's starting government is marked as its base flag, and each flag is shown at full size with its 41 by 26 and 10 by 7 versions enlarged and at true size.
Treatment A in every family is heraldic arms with one meaningful charge, its ideology flags made by marks; treatment B is the world bible's charge-free field banners, its ideology flags made by dye, so the owner sees both ends of "recognisable and relatively simple" side by side.
Sheets that failed the read were drawn again (the version in brackets); the faults that remain are named in the line of their sheet, and those sheets would be drawn again only for a treatment the owner chooses.

- **01** `sheet_01.jpg` (v3): Aenor's six old crowns and the realms of the Middle Lands, A Crown arms; Leimon, Arcedor. Arcedor keeps a doubled crown under Dominion (its own crown plus the rank crown).
- **02** `sheet_02.jpg` (v2): Aenor's six old crowns and the realms of the Middle Lands, A Crown arms; Merandor, Eronola. Passed the full-size and game-size read.
- **03** `sheet_03.jpg` (v2): Aenor's six old crowns and the realms of the Middle Lands, A Crown arms; Avenora, Torenor. Passed the full-size and game-size read.
- **04** `sheet_04.jpg` (v2): Aenor's six old crowns and the realms of the Middle Lands, B Law-cloths; Leimon, Arcedor. Passed the full-size and game-size read.
- **05** `sheet_05.jpg` (v2): Aenor's six old crowns and the realms of the Middle Lands, B Law-cloths; Merandor, Eronola. Merandor's Light flag cuts the knot at the fly edge.
- **06** `sheet_06.jpg` (v1): Aenor's six old crowns and the realms of the Middle Lands, B Law-cloths; Avenora, Torenor. Passed the full-size and game-size read.
- **07** `sheet_07.jpg` (v3): The West, A Clan cloth and charter arms; Gunwyn, Werlendor. Werlendor's torc still reads loosely as a handle.
- **08** `sheet_08.jpg` (v1): The West, A Clan cloth and charter arms; Pellkith, Girdon. Passed the full-size and game-size read.
- **09** `sheet_09.jpg` (v2): The West, A Clan cloth and charter arms; Corogon, Buldor. Corogon's seal is a plain black disc; Dominion's crown is drawn as a ring.
- **10** `sheet_10.jpg` (v2): The West, B Halved cloths; Gunwyn, Werlendor. Passed the full-size and game-size read.
- **11** `sheet_11.jpg` (v2): The West, B Halved cloths; Pellkith, Girdon. Passed the full-size and game-size read.
- **12** `sheet_12.jpg` (v2): The West, B Halved cloths; Corogon, Buldor. Passed the full-size and game-size read.
- **13** `sheet_13.jpg` (v1): Maelwen's Isles, A Chart-house arms; Adel, Raerby. Passed the full-size and game-size read.
- **14** `sheet_14.jpg` (v2): Maelwen's Isles, A Chart-house arms; Pollos, Fineger. Fineger's ram head keeps some line detail.
- **15** `sheet_15.jpg` (v3): Maelwen's Isles, A Chart-house arms; Nondondor, Santon. Nondondor's rope crown is right; Dominion adds a second small crown.
- **16** `sheet_16.jpg` (v2): Maelwen's Isles, B Sea-house cloths; Adel, Raerby. Passed the full-size and game-size read.
- **17** `sheet_17.jpg` (v2): Maelwen's Isles, B Sea-house cloths; Pollos, Fineger. Passed the full-size and game-size read.
- **18** `sheet_18.jpg` (v1): Maelwen's Isles, B Sea-house cloths; Nondondor, Santon. Passed the full-size and game-size read.
- **19** `sheet_19.jpg` (v2): The Cold Lands, A Hearth-law arms; Coldor, Melkgard. Coldor's horn reads like a boat at the small size.
- **20** `sheet_20.jpg` (v2): The Cold Lands, A Hearth-law arms; Horidor, Austklev. Passed the full-size and game-size read.
- **21** `sheet_21.jpg` (v2): The Cold Lands, A Hearth-law arms; Xison, Vindael. Xison's rings read as a row of o's; Vindael's feather reads as a leaf.
- **22** `sheet_22.jpg` (v1): The Cold Lands, B Rag-strip cloths; Coldor, Melkgard. Passed the full-size and game-size read.
- **23** `sheet_23.jpg` (v1): The Cold Lands, B Rag-strip cloths; Horidor, Austklev. Passed the full-size and game-size read.
- **24** `sheet_24.jpg` (v2): The Cold Lands, B Rag-strip cloths; Xison, Vindael. Passed the full-size and game-size read.
- **25** `sheet_25.jpg` (v1): The North, A Strait arms and pine arms; Lerendor, Eilaar. Dominion adds a third crown over the two joined crowns.
- **26** `sheet_26.jpg` (v2): The North, A Strait arms and pine arms; Eekedor, Silgour. Silgour's crown carries a small flame (borrowed from the style anchor).
- **27** `sheet_27.jpg` (v1): The North, A Strait arms and pine arms; Tolvael, Heodwa Lands. Passed the full-size and game-size read.
- **28** `sheet_28.jpg` (v2): The North, B Seamed cloths; Lerendor, Eilaar. Lerendor's linked rings still read as 'oo' at the small size.
- **29** `sheet_29.jpg` (v1): The North, B Seamed cloths; Eekedor, Silgour. Passed the full-size and game-size read.
- **30** `sheet_30.jpg` (v2): The North, B Seamed cloths; Tolvael, Heodwa Lands. Passed the full-size and game-size read.
- **31** `sheet_31.jpg` (v2): The Dark Lands, A Taken crown and clan arms; Goldoroth, Dondor. Passed the full-size and game-size read.
- **32** `sheet_32.jpg` (v1): The Dark Lands, A Taken crown and clan arms; Brakurg, Bordon. Passed the full-size and game-size read.
- **33** `sheet_33.jpg` (v2): The Dark Lands, A Taken crown and clan arms; Dulundur, Skragdurg. Passed the full-size and game-size read.
- **34** `sheet_34.jpg` (v2): The Dark Lands, B Hide and iron cloths; Goldoroth, Dondor. Goldoroth's small crown reads as an arrowhead.
- **35** `sheet_35.jpg` (v1): The Dark Lands, B Hide and iron cloths; Brakurg, Bordon. Passed the full-size and game-size read.
- **36** `sheet_36.jpg` (v2): The Dark Lands, B Hide and iron cloths; Dulundur, Skragdurg. Passed the full-size and game-size read.
- **37** `sheet_37.jpg` (v2): The elven houses of the Magical Lands, A House arms in the undyed border; Magical Forest, Kaeraleth. Passed the full-size and game-size read.
- **38** `sheet_38.jpg` (v2): The elven houses of the Magical Lands, A House arms in the undyed border; Herrodon, Andos Enda. Passed the full-size and game-size read.
- **39** `sheet_39.jpg` (v1): The elven houses of the Magical Lands, A House arms in the undyed border; Nolorim, Eldafaen. Passed the full-size and game-size read.
- **40** `sheet_40.jpg` (v1): The elven houses of the Magical Lands, B Bands and chevrons of the houses; Magical Forest, Kaeraleth. Passed the full-size and game-size read.
- **41** `sheet_41.jpg` (v1): The elven houses of the Magical Lands, B Bands and chevrons of the houses; Herrodon, Andos Enda. Passed the full-size and game-size read.
- **42** `sheet_42.jpg` (v1): The elven houses of the Magical Lands, B Bands and chevrons of the houses; Nolorim, Eldafaen. Passed the full-size and game-size read.
- **43** `sheet_43.jpg` (v1): The dwarf holds, A Hold arms; Dovhrim, Brekund. Passed the full-size and game-size read.
- **44** `sheet_44.jpg` (v2): The dwarf holds, A Hold arms; Brundahrim, Gromkerm. Shadow keeps a red border rather than the realm colour.
- **45** `sheet_45.jpg` (v2): The dwarf holds, A Hold arms; Daskund, Horrost. Passed the full-size and game-size read.
- **46** `sheet_46.jpg` (v1): The dwarf holds, B Grey cloths with a forge mark; Dovhrim, Brekund. Passed the full-size and game-size read.
- **47** `sheet_47.jpg` (v2): The dwarf holds, B Grey cloths with a forge mark; Brundahrim, Gromkerm. Passed the full-size and game-size read.
- **48** `sheet_48.jpg` (v1): The dwarf holds, B Grey cloths with a forge mark; Daskund, Horrost. Passed the full-size and game-size read.
- **49** `sheet_49.jpg` (v2): Elzon's garrison realms, A Camp arms with the Order's corner; Zarghoroth, Brogmar. Passed the full-size and game-size read.
- **50** `sheet_50.jpg` (v2): Elzon's garrison realms, A Camp arms with the Order's corner; Ghurgorak, Rikskrit. Passed the full-size and game-size read.
- **51** `sheet_51.jpg` (v2): Elzon's garrison realms, A Camp arms with the Order's corner; Glitritik, Skribik. Passed the full-size and game-size read.
- **52** `sheet_52.jpg` (v1): Elzon's garrison realms, B Field banners with the Order's corner; Zarghoroth, Brogmar. Passed the full-size and game-size read.
- **53** `sheet_53.jpg` (v1): Elzon's garrison realms, B Field banners with the Order's corner; Ghurgorak, Rikskrit. Passed the full-size and game-size read.
- **54** `sheet_54.jpg` (v1): Elzon's garrison realms, B Field banners with the Order's corner; Glitritik, Skribik. Passed the full-size and game-size read.
- **55** `sheet_55.jpg` (v2): The Ember Lands, A Sworn arms and warden arms; Puvulan, Oxur. Passed the full-size and game-size read.
- **56** `sheet_56.jpg` (v2): The Ember Lands, A Sworn arms and warden arms; Khorvrath, Mirolon. Passed the full-size and game-size read.
- **57** `sheet_57.jpg` (v2): The Ember Lands, A Sworn arms and warden arms; Halia, Nan. Passed the full-size and game-size read.
- **58** `sheet_58.jpg` (v1): The Ember Lands, B Black cloth and watch cloth; Puvulan, Oxur. Passed the full-size and game-size read.
- **59** `sheet_59.jpg` (v1): The Ember Lands, B Black cloth and watch cloth; Khorvrath, Mirolon. Passed the full-size and game-size read.
- **60** `sheet_60.jpg` (v2): The Ember Lands, B Black cloth and watch cloth; Halia, Nan. Passed the full-size and game-size read.
- **61** `sheet_61.jpg` (v2): The eastern crowns, A Lantern and measure arms; Ostoroth, Noris. Noris (row 2) gained a crown with a flame and a ring row that the design does not have; a redraw is needed if A is chosen.
- **62** `sheet_62.jpg` (v2): The eastern crowns, A Lantern and measure arms; Mostok, Azano. Azano's tally still reads as a comb.
- **63** `sheet_63.jpg` (v2): The eastern crowns, A Lantern and measure arms; Stabilo, Naamis. Passed the full-size and game-size read.
- **64** `sheet_64.jpg` (v2): The eastern crowns, B Seams and rings; Ostoroth, Noris. Passed the full-size and game-size read.
- **65** `sheet_65.jpg` (v2): The eastern crowns, B Seams and rings; Mostok, Azano. Passed the full-size and game-size read.
- **66** `sheet_66.jpg` (v2): The eastern crowns, B Seams and rings; Stabilo, Naamis. Passed the full-size and game-size read.
- **67** `sheet_67.jpg` (v1): The south, A Water-law arms; Wahatud, Miaed. Passed the full-size and game-size read.
- **68** `sheet_68.jpg` (v2): The south, A Water-law arms; Ombarat, Tumo. Dominion adds a row of rings along the foot that the design does not have.
- **69** `sheet_69.jpg` (v2): The south, A Water-law arms; Shindor, Dwaarqaad. Passed the full-size and game-size read.
- **70** `sheet_70.jpg` (v1): The south, B Banded desert cloths; Wahatud, Miaed. Passed the full-size and game-size read.
- **71** `sheet_71.jpg` (v1): The south, B Banded desert cloths; Ombarat, Tumo. Passed the full-size and game-size read.
- **72** `sheet_72.jpg` (v2): The south, B Banded desert cloths; Shindor, Dwaarqaad. Dwaarqaad's open ring is clean; Shindor is a plain three-part cloth.
- **73** `sheet_73.jpg` (v1): The southern isles of the Yonic peoples, A Bark-cloth arms; Lanuyo, Howan. Passed the full-size and game-size read.
- **74** `sheet_74.jpg` (v1): The southern isles of the Yonic peoples, A Bark-cloth arms; Verde, Tamoyyan. Passed the full-size and game-size read.
- **75** `sheet_75.jpg` (v2): The southern isles of the Yonic peoples, A Bark-cloth arms; Sidea, Yongyong. Passed the full-size and game-size read.
- **76** `sheet_76.jpg` (v1): The southern isles of the Yonic peoples, B Tally and lattice cloths; Lanuyo, Howan. Passed the full-size and game-size read.
- **77** `sheet_77.jpg` (v1): The southern isles of the Yonic peoples, B Tally and lattice cloths; Verde, Tamoyyan. Passed the full-size and game-size read.
- **78** `sheet_78.jpg` (v2): The southern isles of the Yonic peoples, B Tally and lattice cloths; Sidea, Yongyong. Sidea's drum-beats read as a bar chart; a redraw is needed if B is chosen.
- **79** `sheet_79.jpg` (v1): The Lands of the Sun, A Noon arms; Gala, Elvana. Passed the full-size and game-size read.
- **80** `sheet_80.jpg` (v2): The Lands of the Sun, A Noon arms; Igara, Yeni Alang. Yeni Alang's three still lines read as a menu icon; a redraw is needed if A is chosen.
- **81** `sheet_81.jpg` (v1): The Lands of the Sun, A Noon arms; Tor Luni, Goodin. Passed the full-size and game-size read.
- **82** `sheet_82.jpg` (v1): The Lands of the Sun, B Noon cloths; Gala, Elvana. The Sun cloths of treatment B are very pale and sparse.
- **83** `sheet_83.jpg` (v1): The Lands of the Sun, B Noon cloths; Igara, Yeni Alang. The Sun cloths of treatment B are very pale and sparse.
- **84** `sheet_84.jpg` (v1): The Lands of the Sun, B Noon cloths; Tor Luni, Goodin. Passed the full-size and game-size read.

Overviews: `family_01_aenor_crowns.jpg` to `family_14_lands_of_the_sun.jpg`; the worked example: `worked_example_ghurgorak.jpg`.

**Ghurgorak, the worked example.** What was wrong: a shaded club, brown on brown, a lone weapon with no story, a smear at 10 by 7 (audit 5.1). What is right: sea grey for the corsairs, the black canton of the Order's camp-standard they never cut off, and a broad red fess bearing seven white oar-blades, the oar-benches of the Long Assault fleet that survived the spore-air below the Mushroom Forest (`docs/world/regions/magical_lands.md` 3.4 and 4.4); treatment B keeps only the fess and the canton.

## How each sheet is made and checked

1. `hoi4_imagegen` `hoi4.image_interface`, family `gui_texture`, kind `background`, canvas 1600 by 640, provider `chatgpt_login`, model `gpt-6-luna`, style pack none, one style anchor: Aenor's installed flag source `art/source/flags/k68/realm-flags-k68-AEN.png`.
   The `flag` family makes one 82 by 52 flag per call and cannot hold a realm's four flags side by side; the sheets are concept pictures, and a chosen design is drawn later through the `flag` family one file at a time.
2. Each flag is cut from the sheet and resized to 41 by 26 and 10 by 7 (resizing only); the review sheet shows each flag at full size with both small sizes beside it.
3. Each flag is read at full size before it reaches a review sheet: no lone object, no cartoon, no clip-art, no picture of the name, the four columns plainly one realm; a failing sheet is drawn again, never shown.
4. Every generation is recorded in `art/source/provenance.jsonl` as a `design_mockup` that is not shipped.

## What the read caught, and the brief rules it added

The first drawings showed the faults the owner has refused before, and each became a line of the brief frame or a redesign: a charge drawn as a cross in a circle (Leimon's loaf), C-shaped crescents (Avenora), rows of squares and notched edges that read as battlements (Leimon, Girdon, Austklev, Zarghoroth, Azano), chains (Xison, Merandor), a stair (Halia), letters (Werlendor's D, Eekedor's question mark, Heodwa's and Noris's rows of O's, Shindor's staff), a tricolour or an unadorned two-band cloth (Xison, Dondor, Skragdurg, Gromkerm), crossed tools (Daskund), a quartering drawn as a cross (Dulundur), the Auric drawn as two crossed triangles (Kaeraleth), cartoons (Eronola's glove, Herrodon's owl, Dondor's bowler-hat helm, Brundahrim's cauldron, Sidea's top-hat drum, Yongyong's megaphone, Gunwyn's rook drawn as a chess piece), and Aenor's lamp-crown copied from the style anchor into other realms' crowns.
The ideology grammar was corrected twice: Light keeps a crown that is part of the arms and lightens instead of whitening, and Dominion adds one mark, never a row of crowns.

## Production (treatment A)

The owner chose treatment A for every realm (answer 112): arms with one charge, the ideology flags made by marks.
The lead's ruling of 22 November 2026 holds the charge rule strictly, and this section is the production plan; nothing is installed until the lead says so.

### The strict charge rule, applied before any drawing

Each charge sits on a division, an ordinary, a chief or a canton, or is counterchanged; a big object straddling a line or standing in an open part of the field counts as a lone object.
All 84 A designs of the field were read again against `heraldry_v2.json`, and 42 were moved onto an ordinary or into a chief, each keeping its meaning; the earlier wording stays in `field.json` as `arms_before`.
Moved onto a fess: Leimon's loaf, Torenor's horn, Werlendor's torc, Corogon's seal, Nondondor's rope crown, Coldor's horn, Austklev's tusk, Vindael's feather, Eilaar's crown, Heodwa's horn, Bordon's horn, Nolorim's horn, Eldafaen's spear-halves, Gromkerm's gate-bolt, Ostoroth's lantern, Naamis's galley, Mostok's blade, Stabilo's rod, Tamoyyan's wave-chart and Gala's hind.
Onto a pale: Adel's sounding-lead, Fineger's ram's head, Eekedor's hanging sword, Goldoroth's crown, Oxur's seat and Tor Luni's standing stone.
Into a chief: Eronola's stone, Lerendor's crowns, Melkgard's crown, Skragdurg's axe, Mirolon's crown and Howan's doorway.
Onto a base: Gunwyn's rook, Brekund's eye and pick, Zarghoroth's anvil and Sidea's drum.
Onto a chevron's point or a pile: Avenora's rings, Igara's crane, Dwaarqaad's ring and Herrodon's owl.
Made counterchanged: Raerby's roundel and Miaed's horns.
The rest already placed their charge on an ordinary or are geometric (lozenges, bars, rings set apart).

### Where the production designs live

`tools/content/data/world/heraldry_v2.json` `realms` holds one record per realm tag: family, starting government, arms, meaning and source.
It holds 89 now: the 81 field realms with real tags (Merandor, Avenora and Brogmar are field examples without a tag and are not produced) and the nine of "Redraw first".
The other 223 realms get their A design written into it family by family, each read against the rule before its family is drawn.
Before install, `tools/content/heraldry/build_heraldry.mjs` takes each installed realm's blazon and meaning from `realms`, so the realm flag cell test checks the new flags against the design they were drawn from; that generator change and its test are part of the first install, not of the drawing.

### Count

312 realm tags (156 in `heraldry.json`, 156 in `heraldry_additions.json`) and 15 cosmetic tags set in script today: `zin_cosmetic_aenor_captains`, `_aenor_court`, `_aenor_faithful`, `_aenor_host`, `_free_holds`, `_goldoroth_great`, `_gromatrak`, `_heulfaenn`, `_margorodai`, `_muzerar`, `_rhabtarkia`, `_tarkia`, `_worshipdom_east`, `zin_host_of_einar` and `zin_kingdom_of_light`.
Each tag gets four flags (`_neutrality`, `_democratic`, `_fascism`, `_communism`) and the plain `<TAG>.tga`, which is the file of its starting government; each file at 82 by 52, 41 by 26 and 10 by 7.
That is 327 sets, 1,308 drawn flags, 1,635 file names and 4,905 TGA files.
A cosmetic tag's flags derive from its realm's arms by the cosmetic rules above (a formed realm adds its founding mark, a rename changes the charge or colours its story names, a breakaway counterchanges with the dissent border).

The 312 realms by family, as proposed (region and people from `heraldry.json` and `heraldry_additions.json`):

| Family | Realms | Rule |
| --- | --- | --- |
| Aenor's crowns | 21 | men of the Middle Lands |
| The West | 12 | men of the West Lands |
| Maelwen's Isles | 11 | men of Triton's Islands |
| The Cold Lands | 13 | men of the Cold Lands |
| The North | 11 | men of the North Lands |
| The Dark Lands | 14 | men and orcs of the Dark Lands |
| The elven houses | 14 | elves of the Magical and Middle Lands |
| The dwarf holds | 9 | dwarves anywhere |
| Elzon's garrisons | 5 | Zarghoroth, Rikskrit, Glitritik, Ghurgorak, Skribik |
| The Ember Lands | 10 | men, demons and the dead of the Ember Lands |
| The eastern crowns | 20 | men of the East Lands |
| The south | 6 | men, shemaar and suunaq of the South Lands |
| The southern isles | 7 | men of the southern islands and Tamoyyan |
| The Lands of the Sun | 10 | sun elves, elves and men of the Lands of the Sun |
| Not yet in a family | 149 | 137 realms of the other peoples (goblins, venkir, streimai, chalgwyn, yeti and the rest), the six men's realms of the Magical Lands, the orc realms SKO and POT, the demon realms VES and SHC outside the Ember Lands, ZOL, and RAK of the suunaq in the East |

The lead's ruling on the last row (22 November 2026): peoples with three or more realms get a people-family, kin by the people's own colours (goblins 12, venkir 8, streimai 7, chalgwyn 6, and so on); a single-realm people takes its region family's ideology marks but not its kin mark.

Hold (lead, 22 November 2026): realm borders and names are being redone as pass 13 (answer 116), so the realms it touches are not drawn until worker 3's realm list arrives through the lead: the realms at Austklev's and Ghaahu's places, Stabilo, the Pale Ring, the Heart Ring, Wardon, Sevaron, Portogalor, Titanos and every new realm.

### Order

1. The nine of "Redraw first", in six sheets: Freshon with Pazoma, Selen with Herez, Noleksun with Hunhun, Konori, Brekund, Sempos.
2. Then family by family in the table's order, the rest of each family's realms two to a sheet; the lead checks each family's sheets at full size before the next family starts.
3. Then the 149 once their families are ruled, people by people.
4. Then the 15 cosmetic tags, each beside its realm's set.

### Image requests

One sheet per two realms, as in the field: `hoi4_imagegen` `hoi4.image_interface`, family `gui_texture`, kind `background`, canvas 1600 by 640, provider `chatgpt_login`, model `gpt-6-luna`, style pack none, the one style anchor (`art/source/flags/k68/realm-flags-k68-AEN.png`), two rows of four flags (Wild, Light, Dominion, Shadow) so a realm's four flags are drawn together and read as one cloth.
The briefs come from `tools/content/heraldry/flags_v2.mjs` with the production records; the Dominion rank mark goes above the arms, and where the arms already have a chief the mark sits in that chief.
About 164 sheets (156 for the realms, 8 for the cosmetic tags) and, by the field's redraw rate, up to 50 more redraws: about 210 requests, sent one at a time with no parallel runner, and stopped at once on a sign-in refusal.
Drawing each of the 1,308 flags through the `flag` family separately would cost eight times as many requests and lose the four-in-a-row check, so the sheets are the drawing and the `flag` family is the install route.

### Install route (only on the lead's word)

1. Each flag is cut from its sheet at the cell grid (`scripts/review_sheets.py` `cut_flags`; slicing only) into `art/source/flags/v2/<family>/<TAG>_<group>.png`, and the starting government's cell also as `<TAG>.png`.
2. `hoi4.image_process` with `import` (family `flag`, feature slug `flags_v2`): the family's own processing flattens it and makes the 82 by 52, 41 by 26 and 10 by 7 ladder.
3. `hoi4.image_validate` (size, opaque, style, tga), `hoi4.image_preview`, `hoi4.image_review` (the five rubric questions, read at 82 by 52 and 10 by 7), then `hoi4.image_install` writes `gfx/flags/<TAG>[_group].tga`, `gfx/flags/medium/` and `gfx/flags/small/` as 32-bit TGA with a bottom-left origin.
4. A runner through the tool's stdio client does steps 2 to 3 for a whole family, since the 1,635 file names need four calls each; it stops on the first refused validation and reports it.
5. `build_heraldry.mjs` then reads the installed realms' designs, and the realm flag cell test and the heraldry tests run before the commit.

### Production record

The nine of "Redraw first", read at full size and at 41 by 26 and 10 by 7 (review sheets in `production/`, raw sheets in `docs/assets/flags_v2_prod/source_png/`, every generation in `art/source/provenance.jsonl` as a `flag_sheet` not yet accepted):

| Realm | Sheet kept | What the earlier drawings got wrong |
| --- | --- | --- |
| Freshon | `prod_101_v3.jpg` row 1 | the Dominion crown took the style anchor's flame (v2); the Shadow flag kept the Dominion crown (v1) |
| Pazoma | `prod_108_v1.jpg` row 1 | the upright sword read as a cross (v1, so it lies level on a fess); the Shadow flag kept the white field or lost the fess (101 v3, 107 v2), so its Shadow flag is named in its record |
| Selen, Herez | `prod_102_v2.jpg` | the Dominion crown cut Selen's pale short (v1) |
| Noleksun, Hunhun | `prod_103_v1.jpg` | passed at the first drawing |
| Konori | `prod_107_v2.jpg` row 2 | a chess knight (104 v2), then a head rising out of the base into the red (104 v3) |
| Brekund | `prod_105_v3.jpg` row 1 | the style anchor's crown and a chain on a one-row sheet (v1), the eye drawn as a scythe (v2) |
| Sempos | `prod_106_v3.jpg` row 1 | a one-row sheet at the wrong aspect (v1), a ring for a crown and the branch rising into the open field (v2) |

Drawn beside them and passed: Leimon (`prod_104_v3.jpg` row 2), Dovhrim (`prod_105_v3.jpg` row 2), Corogon (`prod_106_v3.jpg` row 2).
Arcedor (`prod_108_v1.jpg` row 2) repeats the field's fault, a second crown stacked on its own under Dominion, and is drawn again with its family.
Remaining softness, not a failure of the rules: the dwarf Dominion mark on `prod_105_v3.jpg` is a gold-outlined crown with round points rather than the heavy black band crown with three gold studs of v2; the family's sheets will name it more firmly.
What the round taught the brief (`flags_v2.mjs`): two realms to every sheet, never one, because a one-row sheet loses the flag's aspect and invites the anchor's shapes; the column rules once per sheet so a brief stays under 4,000 characters, with no rule text in brackets (the brief strips bracketed text); the Shadow flag dyes even a white field black, keeps the ordinaries and the charge, and adds no crown; the Dominion crown is empty, with no flame or jewel; a full-height pale runs on under the crown; a realm may name its own kin mark, Dominion mark and Shadow flag.

The lead accepted the nine at full size on 22 November 2026, Pazoma from `prod_108_v1.jpg` and Konori from `prod_107_v2.jpg`, with Leimon, Dovhrim and Corogon; the lead's note for the rest: keep a charge inside its ordinary or division, as Herez's key and Selen's arrows sit, not riding over both colours as Hunhun's saddle does.

Aenor's family, the rest of the Middle Lands men (designs in `heraldry_v2.json` `realms`, drawn on sheets 109 to 117):

| Realm | Sheet kept | Notes |
| --- | --- | --- |
| Arcedor | `prod_115_v1.jpg` row 1 | its Dominion flag is a plain gold band across the top, never a second crown (108 and 109 stacked one); its Shadow flag keeps the pale with a bone-grey edge |
| Eronola | `prod_109_v1.jpg` row 2 | |
| Torenor | `prod_110_v1.jpg` row 1 | the crown under the Wall (replaces Infous) |
| Safeton | `prod_117_v1.jpg` row 1 | the capsized hull of "we go under and come up again"; 110 read as a moustache and 115 as an upright boat; its Dominion crown is drawn in outline only |
| Aenor | `prod_111_v1.jpg` row 1 | K158: the installed flag stays its Wild flag and its base file `AEN.tga`, although Aenor starts under Dominion; only Light, Dominion (a gold band across the top, no second crown) and Shadow are cut from the sheet |
| Aenoro | `prod_111_v1.jpg` row 2 | the five Isle Houses on a fess, within Aenor's charter border |
| Kingson | `prod_116_v1.jpg` row 1 | the ember in iron tongs on the roof's point, within the charter border (112 lost the border) |
| Klungori Guard | `prod_116_v1.jpg` row 2 | the warren-boss's war-cap on a granite pale, within the charter border (112 lost the border) |
| Fotan | `prod_113_v1.jpg` row 1 | the toll-post with one ring between the two charters' colours; the old chain links are a banned chain |
| Corduma | `prod_113_v1.jpg` row 2 | the knot of the Moot of Mothers on a nebuly fess (the Cursed Lands, tag CUR) |
| Tezmona | `prod_114_v1.jpg` row 1 | the three watch-fires of the dragon-watch in a black chief (replaces Perlona, tag PRL) |

Not drawn in this family: Hornan's Kos (HRN), dropped with no successor by the owner's ruling 3 (`middle_lands.md` 10.2), whose tag still holds states in the build; and the Bloody Forest (BLO), now Zol's beasts and not men (`middle_lands.md` 5.2), which waits for the realms outside the families.
Hunhun stays on `prod_103_v1.jpg`; two drawings with a smaller saddle (114, 117) still set it across the bend's edge.
The cutter was fixed twice in this family (`scripts/review_sheets.py`): a sheet drawn as a card with torn transparent edges takes the card's colour as the ground, and each row and column of a flag is filled between its edges so a field colour close to the ground (the Klungori's grey pale) stays in the flag; the install cut will be made from the cell edges with the same mask.

The lead accepted Aenor's family as read on 22 November 2026; `AEN.tga` stays the installed flag (K158) and Hunhun stays on `prod_103_v1.jpg`.

The West (`west_lands.md` 4.3 to 4.5; sheets 118 to 127). Native clans carry the downs' green and black in the field and a gold torc under Dominion; settler realms carry the lake-blue hoist stripe and a plain gold band crown; the marches carry neither kin mark.

| Realm | Sheet kept | Notes |
| --- | --- | --- |
| Gunwyn | `prod_127_v1.jpg` row 1 | the Rookwyn rook with the barley-ear on a black fess; on a base (118, 124) it stood up into the green |
| Werlendor | `prod_125_v1.jpg` row 1 | the half torc on a green fess; under Dominion a gold band, since the torc is already its crown (118 added a second torc) |
| Girdon | `prod_119_v1.jpg` row 1 | the five stepping-stones on the line between green and river blue |
| Saopon | `prod_119_v1.jpg` row 2 | the guild book's dwarf ingot on the river band |
| Kradlon | `prod_126_v1.jpg` row 1 | the broken hazel tally on a white pale; 120 drew two bars that read as an equals sign |
| Buldor | `prod_120_v1.jpg` row 2 | the companies' white swallow-tailed pennon in a red chief over the black plague seam |
| Pellkith | `prod_125_v1.jpg` row 2 | the three moot-stakes in a black chief; the Dominion torc sits between them (121 pushed the stakes out of the chief) |
| Thenon | `prod_126_v1.jpg` row 2 | the Mother Olive's branch with its grafted shoot on an olive-green fess; 121 drew the torc as a thin C |
| Wennarith | `prod_122_v1.jpg` row 1 | the empty ferry-barge under the uncut white rope |
| Tumm-Melk | `prod_122_v1.jpg` row 2 | the Great Barrow's doorway in a red mound, within a narrow green border |
| Lambin | `prod_127_v1.jpg` row 2 | Branorn's granary on four staddle-stones on a green fess; on a base (123, 124) it rose out of it |
| Varnondor | `prod_123_v1.jpg` row 2 | Oslin's barrow-fire behind glass on a red fess |
| Corogon, Sempos | `prod_106_v3.jpg` | accepted earlier |

Not drawn: Gwed-Stenn (the Ronbo Watch) and Forbo, new realms of the West's second pass with no tag in the build yet, held with the other new realms.
What the West taught: a charge set on a base stands up across its top edge into the open field, so a charge that must stay inside goes on a fess, where every drawing so far has kept it; the torc is named as a heavy twisted U with knobbed ends, because a bare "torc" came out as a thin C; a realm whose own charge is its rank sign takes the gold band under Dominion.
The cutter now tells a see-through ground (the alpha is the mask) from a torn card (the card's colour, read in the gutters, is the ground); the review sheet's realm column is wider, with the tag under the name.

The lead accepted the West on 22 November 2026 with two fixes, both drawn: Wennarith and Tumm-Melk again with the native clans' one torc, the heavy twisted U (`prod_122_v2.jpg`, which replaces `prod_122_v1.jpg`), and Gunwyn and Lambin again under the new Shadow rule (`prod_127_v2.jpg`, which replaces `prod_127_v1.jpg`): a black ordinary on a field the Shadow turns black is kept in bone grey or outlined in the realm's colour, so the arms keep their structure (`flags_v2.mjs`).

Maelwen's Isles (`maelwens_isles.md` 5.2 to 5.5; sheets 128 to 135). The chart-houses are kin by sea-green and silver alone: the family's thin silver border was dropped, because the Light flag's broad border is the same silver white and the two would merge (the family's `kin_mark` says so). The corsairs carry black in the field, the wreck-lords storm grey and fire orange, and every realm takes Kusion's rope crown under Dominion except Nondondor, whose arms are the rope crown and which takes the gold band.

| Realm | Sheet kept | Notes |
| --- | --- | --- |
| Adel | `prod_128_v1.jpg` row 1 | the sounding-lead on a silver pale |
| Raerby | `prod_128_v1.jpg` row 2 | the banks-court's halved roundel, counterchanged; 135 drew a Shadow flag with no black |
| Pollos, Fineger | `prod_129_v1.jpg` | the strong-room's three keys on one ring; the ram that led the first families over the ice |
| Seitai | `prod_133_v1.jpg` row 2 | the grey seal of the first wrecked pilots on a sea-green fess (130 drew it too, with a less clear Shadow) |
| Lyktovordai | `prod_135_v1.jpg` row 1 | the great lamp-glass on a silver bend; the glass-blower's pipe read as a spoon (130) and a caged globe as a cross in a circle (134) |
| Surla, Kapovordai | `prod_131_v1.jpg` | the empty fire-basket of the wreck-right; the windward capes' kite (Halenor and the Windy Lands renamed by the chapter) |
| Santon, Benan | `prod_132_v1.jpg` | the corsairs' sword on a black bend; Torni's dues-book (the old hermit crab is a sea creature and is not used) |
| Nondondor | `prod_133_v1.jpg` row 1 | Kusion's rope crown; the gold band under Dominion |

Not drawn: Iskaklevo (the harpies) and the Cursed Square (the drowned dead), realms outside the families; the second pass's five new realms wait with the other new realms.

The lead accepted the West's fixes and Maelwen's Isles on 22 November 2026; Raerby is cut from `prod_128_v1.jpg` (its Shadow dyes the field black with the halved roundel in bone grey), never from the second row of `prod_135_v1.jpg`.

The Cold Lands, its men's realms (`cold_lands.md` section 4; sheets 136 to 141), each with the hearth-law's narrow ember-red stitch and the bronze band crown under Dominion:

| Realm | Sheet kept | Notes |
| --- | --- | --- |
| Naepu (FEA) | `prod_136_v1.jpg` row 1 | the Bound Spears on a white fess (replaces Fearno) |
| Worlond | `prod_136_v1.jpg` row 2 | the Twin Firs of the neck's forest lords on a black fess |
| Holdon | `prod_137_v1.jpg` row 1 | the hand laid on the hide at the snowline fair, in a white chief |
| Pertolor | `prod_137_v1.jpg` row 2 | the black-faced fleece of the sheep vale, on a white pale |
| Omar | `prod_138_v1.jpg` row 1 | the unpaid antler-tally on a white fess; the K68 skull is left out; the tally-cuts are faint |
| Kvittumm | `prod_138_v1.jpg` row 2 | the herders' moot-fire, where one household takes Einar in |
| Poloto | `prod_139_v1.jpg` row 1 | the exile ships' burned oar |
| Coldor | `prod_139_v1.jpg` row 2 | the aurochs horn on a storm-grey fess |
| Melkgard | `prod_140_v1.jpg` row 1 | the empty iron crown on its hook in the black chief; a gold band under Dominion |
| Horidor | `prod_140_v1.jpg` row 2 | the guide-pole with its red rag on the white bend |
| Xison | `prod_141_v1.jpg` row 1 | the road league's five rings on a black fess; at 10 by 7 they still read as a row of small o's, the field's old note |
| Vindael | `prod_141_v1.jpg` row 2 | the notched feather on a red fess |

Held: Wonderland (AUT, formerly Austklev) and the North Yeti Lands (the realm at Ghaahu's place), which pass 13 changes, and the second pass's new realms (Hendair, Grindok, Belor, Faaennar, Udrav, Nimm, Hozoson, Essenus, Etoses, Gaadon); the yeti, giants, trolls, goblins, orcs, frost-wights and Ilvaro go with the realms outside the families.

The lead accepted the Cold Lands men on 22 November 2026 and kept Xison's rings: at 10 by 7 every charge is a few pixels, and the black fess with its white dots still reads as Xison's own.

The North (`north_lands.md` section 4; sheets 142 to 151), every flag with the Arbitration Court's thin white seam on one division. The Leren take the ice-crown under Dominion, and the Pine Crowns a crown of pale wood with three rounded points; a realm whose arms carry crowns (Lerendor, Eilaar, Silgour) takes the gold band.

| Realm | Sheet kept | Notes |
| --- | --- | --- |
| Lerendor, Eilaar | `prod_142_v1.jpg` | the two joined crowns in a strait-blue chief; the White King's crown on a pale-blue fess |
| Eekedor, R'en | `prod_143_v1.jpg` | the sword hung from the weighing beam of the Arbitration Court; the cormorant of the strait's gateway |
| Silgour, Dolpar | `prod_144_v1.jpg` | the counterchanged double crown; the Lake Writ's charter (Dolpar is landless at the start and releasable) |
| Heodwa Lands | `prod_145_v1.jpg` row 2 | the bound horn of the Hill Pact |
| Tolhon | `prod_146_v1.jpg` row 2 | the bridge of Sirtum, where the Herring Peace was sworn |
| Tolvael | `prod_147_v1.jpg` row 2 | the pine log no envoy's axe could split |
| Mina, Molot | `prod_151_v1.jpg` | the walled-up square workings of Mine Din; the march's notched path-stake |

What the North cost: the Pine Crowns' Dominion mark took three tries. A plain wooden circlet came out as a ring seen from above and read as a halo (148 v1, 149 v1, 150 v1), square pegs read as a battlement row (148 v2 to 150 v2), and the rounded-point wooden crown of the first drawings is the rule now. Mina's open doorway (147) read as the letter n and Molot's bent stake (146) as a letter; both are now closed and straight.
Held: the second pass's new realms (Raggar, Floodskar, Silkarun, Neelskar, Kravskar, Pertawn, Belg); Horrost and Lomkerm go with the dwarf holds, and Moggrum and Neelkarun with the realms outside the families.

The lead accepted the North on 22 November 2026 except Lerendor, whose two crowns broke "at most one charge" and claimed the North that K178 gave to Eilaar's White King; Lerendor is drawn again with the single strait crown of House Sonarvik, its points raised ship prows (`prod_152_v1.jpg` row 2, which replaces row 1 of `prod_142_v1.jpg`).

The Dark Lands (`dark_lands.md` section 4; sheets 152 to 161). The men take the First Men's black three-pointed crown under Dominion (Goldoroth, whose arms are the Taken Crown, takes the gold band); the orc clans carry red and black and take the Warking's teeth, a black chief with three red points, and no crown.

| Realm | Sheet kept | Notes |
| --- | --- | --- |
| Goldoroth | `prod_152_v1.jpg` row 1 | the Taken Crown with its one pale stone on a black pale |
| Dondor, Blackton | `prod_153_v1.jpg` | the garrison helm; the league's empty high seat |
| Brakurg, Doldes | `prod_154_v2.jpg` | the Volcano Clans' ring; the Dark Gate's open arched gateway (154 v1's gate leaves read as a bow-tie, and the K68 gate-chain is a banned chain) |
| Bordon | `prod_159_v2.jpg` row 2 | the horn of the Road-Peace |
| Dreson | `prod_161_v1.jpg` row 2 | the three fen piles; its Shadow keeps the fess in bone grey |
| Dulundur, Mukogh | `prod_156_v2.jpg` | the four fires of the four valleys; the Meat Moot's grounded spear |
| Skragdurg | `prod_160_v1.jpg` row 2 | the felling axe in the chief; its Shadow keeps the chief in bone grey |
| Britadon | `prod_157_v2.jpg` row 2 | the running boar |
| Dun, Naghesh | `prod_158_v2.jpg` | the counterchanged toll-sail; the rag-pole strips of the Wild Lands moor |
| Belonton | `prod_161_v1.jpg` row 1 | the broken shackle as a squared U with a snapped bar (an open ring and two C-shapes failed); at full size it reads more as a snapped bracket than a shackle |

What the Dark Lands taught: the column rule's crown wording made every orc Dominion flag stack a crown on the Warking's teeth (sheets 154 to 159 v1), so a Dominion mark that is not a crown is now written as the whole of the change with no crown of any kind (`flags_v2.mjs`); a rank mark can also leak into the Shadow flag (Dreson on 155 v2), which a realm's Shadow note now forbids by name.
Held: Ghulmogh and Krahgul, new realms of the second pass; the giants, trolls, goblins, demons and the other peoples of the Dark Lands go with the realms outside the families; Zhavesh, Kuthar and the strange realms likewise.

### The ideology flags reimagined (owner answer 134)

On 22 November 2026 the owner saw sheet 152 and rejected the marks method for every realm: "no, different ideology aren't just extra some colours on existing flags. It should be completely unique reimaginations, that would still fit culture, and crown, etc."
The elven sheets in progress were stopped on the lead's word: 162 and 163 were drawn, and the request for 164 had been sent when the run was stopped; none of them is kept.
The Wild flags drawn so far are each realm's plain arms and stay, since the owner did not criticise them.
The Light, Dominion and Shadow flags drawn by marks (sheets 101 to 163) are superseded and will not be cut.

The rule now (`heraldry_v2.json` `ideology`): each of the other three flags is the realm's own new arms, imagined from what that realm would become under that rule, with a different division or ordinary, a different charge and a different choice among the family's colours, and its own recorded meaning.
It still reads as the same people through the family's colours and cloth, the culture's own kind of charges and the family's kin mark, and it carries a crown only where that rule and that realm would crown.

- **Light** (Free Council, Elder Kinship, Warden Host, Sanctuary): the realm ruled by its council, its eldest, its wardens or its shelter; the arms show what that rule keeps or guards, with no crown unless the council itself is crowned.
- **Dominion** (High Crown, Golden Court, Warlordship, Conquering Host): the realm under one crowned or sworn master; the arms show that master's claim from the realm's own story, and gold leads the metals.
- **Shadow** (Dread Lordship, Worship-Cult, Grave Dominion, Devouring Horde): the realm given to the dark; the arms show what the realm becomes when its own story turns, black leads the field, and no crown unless a dark lord wears one.

The pilot, four realms of four families (`realms[tag].ideology`; no family is drawn this way until the owner accepts it):

| Realm | Light | Dominion | Shadow |
| --- | --- | --- | --- |
| Aenor (starts Dominion; its installed flag stays `AEN.tga`, K158) | the Concord of Parim as a free council: an open bronze lamp with a bare white flame on a lake-blue fess, on Parim white, no crown | the Golden Court of Edranel: a broad gold crown of five plain points set with three red stones, in a black chief over red, the colours of Aen's Mantle | the Lamp put out: a bronze lamp upside down with no flame on an ash-grey fess, on black within a narrow lake-blue border |
| Goldoroth (starts Dominion) | Aurdael restored when the King is freed (K144): a white three-pointed crown with an empty socket where the shadow's stone was, on the point of a chevron, gold over ash grey like a valley | Kerath the iron king demanding the Hearth-Iron: a grey iron crown of three points on a black chevron, on fire red | the one ship the King took over the Dark Sea to ask Death for his sons: a square-sailed ship counterchanged across a wavy line, black over sea grey |
| Gunwyn (starts Wild) | the Lawspeaker's stone at the Oath-Ring, where the wergild is set: a black standing stone on a white pale, on downs green | Dyfan's king-torc made whole, Werlendor's half taken back: a black torc riveted whole on an old-gold fess, on black | the rooks turned carrion, the drowned hostage's blood never paid: a black rook with raised wings and a bone in its beak on a blood-red pale, on black |
| Herrodon (starts Light) | Queen Maelis, Varner's pupil, keeping a lantern of the Lantern Chain lit and sheltering Teste: a silver lantern lit pale blue on a night-slate pale, on white | the hill queen crowned over the crest, claiming the Boundary Groves and Velakton's dale: a silver circlet of three low points in a night-slate chief cut as three peaks, on silver | the Hall-Owl leading toward Filion's tower: a black owl with spread wings and cold green eyes on a grey-green fess, on black |

Every Herrodon flag keeps the elven houses' narrow undyed border; Gunwyn's keep the downs' green and black.
The pilot is drawn three flags to a row (Light, Dominion, Shadow), and the review sheet sets each realm's Wild flag beside them from the sheet it was accepted on (Aenor's from its installed flag): `production/pilot_201.jpg` (Aenor, Goldoroth) and `production/pilot_202.jpg` (Gunwyn, Herrodon), built by `scripts/pilot_sheet.py`, two requests.
Read at full size and game size: Aenor's three, Gunwyn's three and Herrodon's Light and Shadow read as drawn. Aenor's Shadow lamp lies empty but upright rather than upside down; Goldoroth's Light crown sits in the gold above the chevron, and its socket is not shown; Goldoroth's Shadow ship sails on waves, nearer a scene than the counterchanged charge described; Herrodon's Dominion peaks fill the lower field like a landscape, with the circlet above them.

### The start flag, judgment, and new identities (answers 135 and 136, the lead's fix)

Three refinements of 22 November 2026 change the pilot, and they hold for every realm:

1. **The start flag is the accepted arms.** The engine shows `<TAG>_<group>.tga` whenever it exists, so the flag of a realm's starting government is the one every player sees; it is the realm's accepted arms (the plain arms of the field and production sheets; Aenor's installed flag, K158), and only the other three governments are designed anew.
2. **Judgment, not a method** (answer 136: "not all flags are full reimaginings, like sometimes just adding a communist emblem is fine. Like still use critical thinking."). Each variant is designed as that realm would really present itself under that rule: often a full reimagining, sometimes a fitting small change that is truer (a council's sign added, a crown taken off), and never one mark or dye applied the same way to every realm. Each variant in `realms[tag].ideology` records its `approach` (accepted arms, reimagined, kept close) and `why`.
3. **A new identity breaks with the old arms** (answer 135: "sometimes the flag would be completely different as well obviously, when a realm takes on a different identity, like forms some formable or gets puppeted or something else"). A formable, a puppet flying its overlord's manner, a conquest, a conversion or a new dynasty from elsewhere gets a flag designed from that identity's own story and culture, as a cosmetic tag with its own plain flag and governments (`ideology.identity`).

The pilot as it now stands:

| Realm | Start | Wild | Light | Dominion | Shadow |
| --- | --- | --- | --- | --- | --- |
| Aenor | Dominion: the installed flag | the installed flag (K158) | reimagined: the lamp lit on a lake-blue fess, because a free Concord lays the Golden Crown aside | the installed flag (start) | reimagined: the lamp upside down and empty, because a crown that sold its light keeps neither its blue nor its crown |
| Goldoroth | Dominion: its accepted arms | kept close: the same cloth with the black pale left empty, because without its King it is the same realm of men and the empty place is the one true change | reimagined: Aurdael's gold valley and the crown with the stone's socket empty, because a freed realm would not fly the cloth of its captivity | its accepted arms (start) | reimagined: the King's ship over the Dark Sea, counterchanged on one wavy line with no waves drawn |
| Gunwyn | Wild: its accepted arms | its accepted arms (start) | reimagined: the Lawspeaker's stone | reimagined: Dyfan's torc made whole | reimagined: the carrion rook with a bone |
| Herrodon | Light: its accepted arms | reimagined: two Hall-Owls in a white chief, the hill halls before the White Winter joined them, because the one-owl arms belong to the queenship | its accepted arms (start) | reimagined: the circlet in a night-slate chief cut as three small peaks, held to a third of the chief | the Hall-Owl turned lure (as drawn) |

The identity flag of the pilot: **the Downs Wardenry**, Gunwyn as Girdon's puppet (cosmetic tag `GNW_DOWNS_WARDENRY`), river blue with the settlers' lake-blue hoist stripe and a white fess bearing Girdon's five stepping-stones with the pulled Grey Ford stone set back in the middle (`west_lands.md` 3.10, 4.3); nothing of the downs' green and black or the rook remains.
Kept aside: Goldoroth's iron-crown design as a candidate identity for a route that crowns Kerath anew, and Herrodon's lantern, which belongs to a queen's act and so is neither its Wild nor its start flag.

Drawn on two sheets of three columns (`prod_203-v1`, `prod_204-v1`, two requests) and laid out by `scripts/pilot2_sheet.py` from `production/pilot2_layout.json` as `production/pilot2.jpg`: each realm's Wild, Light, Dominion and Shadow, the start flag marked and taken from where the accepted arms were drawn, the Downs Wardenry in a fifth column beside Gunwyn.
Read at full size and game size: Aenor's lamp is now upside down; Goldoroth's empty pale, its crown with the empty socket and Herrodon's two hill-hall owls read as designed. Goldoroth's Shadow ship still sails on a wave line and Herrodon's Dominion peaks still fill the lower field, both nearer a picture than a charge; they are left as drawn for the owner's word.

### The owner's verdict on the pilot (answer 137) and pilot 3

"aenor dominion flag would be the wild, so switch them. And don't add this gene thing, its not appropriate with aenor, which is not an eastern realm, what was the thinking there? Absolutely no relation to aenor culture. And yes, keep each realm's variants closer to its own arms more often. And the base flag of herrodon should be the current wild one. I don't like the lamp."
The owner approved the direction; production goes family by family once the lead has checked pilot 3.

- **The culture check** (`heraldry_v2.json` `rules.culture`, each family's `material` and `foreign`, `flags_v2.mjs` `lintCulture`, run by `lintDesign` on the arms and every government's variant, and stated in every cell brief): every charge belongs to the realm's own culture's material world, drawn in that culture's own form; the oil lamp, read as a genie's lamp, has no place in a western crown and is used nowhere. The lint finds no foreign object in the 136 realm designs written so far.
- **Closer to the arms**: a variant reads first as that realm's cloth, its own field, ordinary or charge carried over; a full reimagining is kept for a realm whose story under that rule truly breaks with its arms.
- **The switches**: Aenor's Wild is the Mantle's black and red with the Golden King's crown in chief (its start flag, Dominion, is the installed flag); Goldoroth's Wild is the iron crown on a black chevron over fire red (its start flag, Dominion, is the grey-and-black pale); Herrodon's start flag, Light, is the owl on the white pile.

Pilot 3 (`production/pilot3.jpg`, from `prod_205-v1` and `prod_206-v1`, two requests; laid out from `production/pilot3_layout.json`):

| Realm | Wild | Light | Dominion | Shadow |
| --- | --- | --- | --- | --- |
| Aenor | the Mantle and the Golden King's crown | kept close: lake blue within the charter's gold border, the chain of union along the foot, no crown | the installed flag (start) | kept close: the crown cracked in iron grey, the chain broken, on black within a lake-blue border |
| Goldoroth | the iron crown on a black chevron | kept close: the fire-red border kept, a gold valley rising, the crown with its empty socket | the grey-and-black pale (start) | kept close: grey and black with the red border, the King's ship counterchanged, no water |
| Gunwyn | the rook (start) | kept close: the Lawstone on the black fess | kept close: the whole torc on the black fess | kept close: the white rook with a bone on a blood-red fess |
| Herrodon | kept close: two piles, two owls, the hill halls | the owl on the white pile (start) | kept close: the owl on its pile, the crowned chief above | kept close: the owl turned lure on a grey-green pile |

### Answer 139: the options board

The owner rejected pilot 3: "no, i don't like the flags still. Also, why would shadow flag be really just a broken crown? It should be like a skull maybe instead. And also why would goldoroth emblem change to a ship on shadow? Fix these issues. Should still be logical and have better emblems and like culture. Why are gunwyn and herrodon bird emblems? Can't you come up with something more original maybe?"
The Aenor family production under pilot 3's rules was stopped (sheets 207 to 212 drawn, superseded, none kept).
Rules added (`options_answer139.json`): Shadow carries the dark rule's own signs (skull, bones, the grave, the dead lord's marks) in the realm's own hand, never a broken copy of the arms; an emblem changes only for a reason the realm's story gives, stated in one line for every option (the logic check); base arms are reopened, with no birds for Gunwyn and Herrodon and no land symbols, household objects or farm symbols; every option passes the culture check.
51 numbered options for the four pilot realms, each with its one-line logic, are laid out as one board per realm (`production/options_AEN.jpg`, `options_GOL.jpg`, `options_GNW.jpg`, `options_HRR.jpg`, by `scripts/options_board.py`): a row of start-flag options and a row per other government, each cell numbered, at its two game sizes, with its logic under it.
Goldoroth L3, the barley ear, was replaced on the lead's word (a farm symbol, K154) by the freed King's crown held up in a gauntlet, and L4, the sword laid down under the crown, was added; six options already drawn are reused (`production/options_reuse.json`), and the rest are sheets 214 to 219, six requests.
The cutter (`scripts/review_sheets.py`) now finds each flag by its own outline on a see-through sheet whose flags are not on an even grid.

### The owner's picks and the clean finish (answers 140 and 141)

Picks: Aenor W1, L1, S1, its Dominion the installed design redrawn ("Yes, same design, clean"); Goldoroth B1 (start), W1, L1, S1; Gunwyn B1, the boar-headed war-horn (start), L1, D2, S1; Herrodon B4, the White Winter's wolf (start), W2, D2, S1. They are written into `heraldry_v2.json` `realms[tag].ideology` with their option numbers, and each start pick is the realm's arms.
The finish (answer 141: "i don't like the wool texture btw on flags. Keep flags normal."): normal, clean flag cloth seen flat, even flat field colours, no wool, weave, stitching or cloth texture, charges finely drawn like the painted arms of a real flag, never glossy and never crude vector shapes (K158). It is `rules.finish` and the first sentence of every brief (`flags_v2.mjs` FRAME), and the sheets are drawn with the style pack `flags_v2_clean` and a plain grey ground as the only anchor (an empty reference list made the tool add four mod window backgrounds to sheets 220 to 234, which Haiku B found; their provenance carries a correction). Every flag drawn in the wool finish, Wild flags included, is superseded and will be redrawn; the accepted designs remain starting points where the owner did not reopen them.
The picks redrawn in the clean finish: `production/clean_pilot.jpg` (sheets 220 and 221, two requests). Every pick reads at 41 by 26 and 10 by 7. One drawing fault: Goldoroth's Wild put the empty black pale at the hoist instead of down the middle.

The owner answered "Flatter charges" (answer 142): the charges are drawn like real painted or printed flag arms, clear shapes in flat colour with clean inner lines and at most light shading, no 3D modelling and no rendered fur, bone, horn or metal detail; still never crude vector shapes (K158), and readable at 41 by 26 (`rules.finish`, the brief's first sentence).
The picks redrawn flatter: `production/flat_pilot.jpg` (sheets 222 and 223, with Goldoroth's Dominion and Aenor's Shadow drawn again on 224 because their pales came out off-centre; three requests). Goldoroth's Wild pale is now in the middle and Herrodon's undyed border shows. Two small drifts remain: Goldoroth's Dominion lost its fire-red border, and Aenor's Shadow shows its lake-blue border only faintly.

Read at full size and game size: Goldoroth's, Gunwyn's and Herrodon's read as designed, and Goldoroth's socket and counterchanged ship are now right. Aenor's Light is nearly bare, blue with the border and the chain only, and may want a charge from Aenor's own world (a sealed charter); Herrodon's Dominion circlet reads as a ring with one spike rather than a crown. Both are left for the lead's word.

### First results in the flat finish (answers 143 and 144)

The owner accepted the flat finish (answer 143) and asked to judge the first results before full-scale drawing; he also found Aenor's and Goldoroth's Shadow flags too alike (answer 144). Aenor's Shadow is now death wearing Aen's crown on Aenor's own blue over the broken chain; Goldoroth's is his option S3, the bone hand holding the Taken Crown, inside its red border; Goldoroth's start flag has its red border back. `flags_v2.mjs` `lintDistinct` checks every government's flag of every realm against every other realm's (field colour, ordinaries, main charges) and catches the old pair.
First results: `production/first10_1.jpg` to `first10_4.jpg`, 14 realms (Aenor, Goldoroth, Freshon, Pazoma, Selen, Herez, Noleksun, Hunhun, Konori, Leimon, Arcedor, Eronola, Aenoro, Kingson), sheets 225 to 231 and 234. Sheet 230 (Torenor, Safeton) came back inside a mottled frame, against the flat finish, and is held back; the run was stopped before 232 for the owner's judgement.
Faults seen in the read: Noleksun's stepped base drawn as a battlement row; Leimon's Light loaf cut in four reads as a cross; Selen's bound arrows cross in an X on Light and Dominion; Herez's key bits look like small battlements.

### Objects and the quota (answer 148)

The owner: "don't add like objects on flags, like pickaxes, shovels, etc. I don't like that. Like arrow or other symbolic object is fine i suppose. But only very select few should have this. Otherwise it is too generic."
No tool or working object is a charge in any government's flag (picks, shovels, anvils, hammers, tongs, axes, yokes, jars, bowls, loaves, ploughs, oars, ingots, gates, locks, lanterns, bells, gauges, drums, tallies, charters, scales and the like).
A symbolic object (an arrow, a sword, a key, a horn, a spear) appears only on a realm marked `symbolic_object` in `heraldry_v2.json`, where the object is the realm's identity, about one realm in eight per lane; most flags carry divisions, ordinaries, colours, heraldic figures (beasts, abstract and geometric signs) and the family's crowns as rank marks.
Shadow keeps the dark rule's signs (skulls, bones, graves). `flags_v2.mjs` `lintObjects` and `symbolicQuota` check it; every lane runs them with the other checks.
Worker 7's lane keeps three: Gunwyn's war-horn and Herrodon's hill-horn and spears (both the owner's picks, answer 140) and Selen's arrows (the owner's own example); Pazoma, Herez, Noleksun, Leimon, Arcedor, Torenor and Fotan were redrawn without their objects, and Freshon, Eronola, Safeton, Aenoro, Hunhun, Konori, Corduma and Tezmona lost an object from one government's flag.
Kingson's arms are redesigned from Aenor's own Dominion flag (the lead, answer 148): three options, KIN-B1 to B3, its crown and chain on Aenor's blue with one division of its own.
Every flag is drawn through `hoi4_imagegen` (`scripts/run_sheets.mjs` calls `hoi4.image_interface`); none is drawn in code.

### Edges, Shadows and the approved realms (answer 149)

The owner, on the a147 sheets: "i don't like the red outline or stripes added to the edges. Fix this." and "don't overdo the shadow flags with bones always."
No flag carries a border, bordure, outline, hem or edge stripe (the Mantle stitch, Aenor's charter border, the undyed border, a white hoist band); kinship is shown by colour, and `lintEdges` checks it.
Only a minority of Shadows carry bones or skulls; the others carry other dark signs (black fields, black flames, a grave-mound, a black sun, a hooded wraith, the dark god's signs), each in the realm's own composition. A Shadow that only turns, cuts, drowns or eclipses the realm's own sign is the damaged copy of the arms the owner refused in answer 139; the realm's sign may stay when the dark rule's own sign is added beside it (the lead's reading, 22 November 2026).
`shadowBones` counts the Shadows with bones, and `lintSameCharge` accepts a Shadow whose charge is the arms' own sign turned or chained, since that is the dark rule's sign and not a re-pose.
Selen, Torenor, Aenoro and Freshon are approved as drawn and locked (`locked` in `heraldry_v2.json`); Torenor's Mantle hoist stripe is dropped by the same answer, and Aenoro keeps its charter border because the owner approved it as drawn.
Konori is approved with its horse on the red, a white horse on Light and a horse in its Shadow, and is locked on those designs.
Locked realms are skipped by the object, quota and same-charge checks; the quota in worker 7's lane reads four against three because Torenor's horn came back with the owner's approval.

### Named figures, not abstract marks (answer 152)

The owner, on the combined pages: "some flags use too abstraft things. Like a square with a line in it. That is too abstract. Flags should have actual symbols to associate them by, but they again must not be always the same generic thing or simple object, etc." and "Remove the fire thing from aenor's crown."
Every flag of every government carries at least one named figure a viewer can recognise and name: a beast or its head, a hand, an eye, an antler or tusk, a crown, a tower, a gate or door, a bridge, a standing stone, the sun, the moon or a star, a weapon, a tree, a branch or a sheaf, a flame, a ship, all from the realm's own culture and history.
A roundel, lozenge, billet, bar, line, square, block, dot, ring, step or notch only supports a figure; a flag of such marks alone fails, and so does a Dominion flag that only sets a crown over such marks, unless the realm's own arms are the crown.
Objects stay limited by answer 148 (the quota is full at 17), so the figures are mostly beasts, bodies, buildings, heavens and plants, and the same figure type must not become the sign of many realms.
`flags_v2.mjs` `lintAbstract` fails any government's design without a named figure, `family_briefs.mjs` refuses to build a brief for such a realm, and `symbolRecurrence` lists any figure type that is the main sign of more than about one realm in twelve in the set checked, and `variantRecurrence` any figure that appears on more than about one realm in ten across all four governments (rank marks and the dark rule's signs excepted); run it on the whole roster, since a figure that is fine in one lane can be generic across four; `familyRecurrence` holds each family tighter, to about one realm in five per figure.
Aenor's crown is crown and chain only: the flame inside the crown is removed from the installed flag and from every flag that repeats it (answer 141's "crown, flame, chain" is superseded).
Kingson's arms are option B1: lake blue, a broad white chevron, a small gold crown of five round-tipped points on the chevron's point and a gold chain along the foot, its Dominion start flag.

### The lead's read of the answer-152 set (22 November 2026)

Every lint passed flags the owner had already refused, so the checks were widened to catch what the read found.
`lintVariantRepeat` fails two governments that carry the same figures with nothing new added (a crown or rank mark, a chain or a new figure): a change of count, pose, position, cut or colour alone adds nothing (answer 147). A realm's own charge carried into another government with something genuine added passes, since answers 136 and 137 want variants close to the arms (the lead's narrowing).
Synonyms count as one charge (flame, fire, watch-fire and torch; ship, boat, hull and sail; cord, rope and knot; a wax seal is its own charge).
`deviceRecurrence` fails a treatment used as a stock mark across realms: a ring-shaped circlet for Dominion (crowns are drawn with clear points), a reused torc, the beast turned upside down for Shadow, chains.
`lintTerrain` fails terrain (a mountain or peak) as a government's only figure (K154).
`scripts/smudge_check.py` reports a wide faint patch inside one flat colour area of a drawn cell; it was tuned on the Klungori Guard's Light and misses fainter patches, so every cell is still read by eye.
The owner's approved drawings (the five of answer 149, the picks of answer 140 and Kingson's B1) are kept as approved.

### Battle banners read from afar (answer 163)

The owner: "don't add thin lines and small gemetric things to corners, etc. You have to think that these flags will be like shown in battles, so it means they have to be understood from afar."
Every government's flag is one bold figure on broad fields and ordinaries.
No line, seam, cord, stitch row, fimbriation or narrow band is thinner than about one twelfth of the flag's height.
No secondary mark is smaller than about one fifth of the height, and there are no rows of many small things.
Nothing sits in a corner, in the canton, at the masthead, at the head of a pale or beside the charge unless it is the main charge.
A Dominion's crown is large and part of the charge: the beast wears it, the hall carries it, the ship's sail bears it.
The isles' rope crown is drawn large, with thick rope and three rope loops as its points, never as a corner mark.
`flags_v2.mjs` `lintBanner` fails these words in a design (seam, thin, narrow, cord, stitches, fimbriation, edged by a band, a small crown or circlet, rows of five or more small things, corner, canton, masthead, at the fly's top, beside it).
`scripts/banner_check.py` checks each drawn cell at 10x7 pixels: the main silhouette must keep at least three pixels unlike the field. Pixel tests for line width and mark size flagged nearly every cell (antialiased rims and many-part charges), so line width and mark size are judged from the design text and by eye.
The realms the owner approved by name keep their drawings: Aenor, Kingson's B1, the Goldoroth, Gunwyn and Herrodon picks, Selen, Torenor, Aenoro, Freshon and Konori (`locked` or `approved_163`).
The abstract start arms not approved by name were redrawn with a real symbol from each realm's culture, keeping its colours and idea: Buldor's black bear, Wennarith's water-horse, Varnondor's beacon-tower, Corduma's ram, Pazoma's guild-hall, Stabilo's bronze serpent of the bought wells and Nan's mountain ram (the storm-petrel drawn first was a bird, which answer 139 refused). `lintCulture` fails any bird by the family's name or a species' name (petrel, gull, heron, swan, hawk, eagle, raven, owl, dove and the rest). Aenoro's roundels stay.
Answer 164 makes Corogon start under Dominion: its start flag is the crowned black seal with Aenor's chain, the chain drawn as three great links hanging from the seal.

### Contrast that reads on a battlefield (answer 171)

The owner, on the answer-163 set: "contrasts are weird on a lot of portraits, fix this and some still would look weird on a battlefield." He meant the flags: grey on grey, black charges on red or dark grounds, pale charges on pale fields, dark red on black, and whole flags in washed-out greys read as mud from afar.
Every brief carries the heraldic rule of tincture (`flags_v2.mjs` `TINCTURE`, added by `cellsBrief`): each charge is light on dark or dark on light, never colour on colour, metal on metal or grey on grey.
`scripts/contrast_check.py` gates every drawn cell, measured on the cut cell in WCAG luminance ratios. The main charge against the ground around it must reach 3:1. Neighbouring fields must reach 1.8:1, unless they are two saturated, bright colours at least 60 degrees of hue apart, such as a red and blue division. No more than 45% of the flag may be unsaturated mid-grey (light silver counts as a metal). At 10x7, blurred, the silhouette must keep at least three pixels clearly off the median.
The image model splits one tincture into near-identical shades, so the check merges palette colours closer than 48 RGB levels and ignores two edge areas of one tincture cut apart by a charge. A charge that reaches the edge is taken as the largest area that is neither a band nor a pale. Cells it cannot read are listed for a read by eye.
The answer-171 round measured all 496 current cells. It changed the tinctures of 152 failing designs to readable ones in each realm's own colours, keeping each design: grey grounds became white, bone-white or black, black charges on red became white, and metal on metal became colour on metal. It drew them on sheets 334 to 357; four cells drawn again after the read by eye (Dondor's Light, Daskund's Wild, Nan's Wild, Tor Luni's Shadow). Eight redrawn cells still fail a measure but read well by eye and are listed in `production/a171_contrast.md` with every before-and-after number.
The owner's named approvals were measured too, and the twelve that fail are listed for him unchanged: Goldoroth's four governments (grey grounds), Konori's Wild, Dominion and Shadow (a black horse on red), Torenor's Shadow, Gunwyn's Wild, Dominion and Shadow, and Aenoro's Dominion.
"bone-white" is a colour, not bones, for the Shadow bones count; "red-eyed" is a sign of the dark rule.

### The banner style (answers 177 and 178)

The owner, on the a171 pages: "no, i don't like them, don't add like those lines and shapes. Focus more on like got style and lotr style flags. right now they look weird. Some are good, but i still don't like most of the flags. And how in real world medieval flags looked like, how ancient rome flags looked like, etc. Sometimes having text on flags even is fine, like with rome the sqr or something that was written." Right after: "don't use this much white and black only flags." On his twelve named approvals: "Recolour them too".
The flags move away from heraldic ordinaries (fesses, pales, bends, chevrons, chiefs, bands) and geometric shapes toward war banners. The films' banners set the style only; no sigil or flag is copied from them, and every design comes from ZIN's own cultures.
What makes each model read (research of 23 November 2026):
- The great-house banners of epic fantasy film and television: one large sigil (a beast, a tree, an eye, a hand, a crown) filling most of the cloth's height, centred on a plain field of one strong colour, in two or three colours in all. Contrast does the work, with no ordinaries, borders or small marks. A house's words are rare on the banner itself.
- Medieval banners of arms, gonfanons and standards: the banner of arms carries the arms across the whole cloth, and often the beast fills it. The gonfanon hangs from a crossbar with tails at the fly, and the standard is a long tapering flag with a rounded or split fly ([Gonfalon](https://en.wikipedia.com/wiki/Gonfalon), [Heraldic flag](https://wikipedia.com/wiki/Royal_flag), [Swallowtail](https://en.Wikipedia.com/wiki/Swallowtail_(flag))). A HOI4 flag is a fixed rectangle, so tails, tapers and swallowtails cannot shape the cloth. The medieval option is a banner of arms: the beast large on one colour or on a field halved in two colours, counterchanged where it crosses the line.
- Roman vexilla: a nearly square cloth hung from a crossbar, red (the one surviving cloth, in Moscow, is scarlet linen with a Victoria). It has a fringe along the foot and often an inscription naming the unit, such as LEG II AUG ([Vexillum](https://en.wikipedia.org/wiki/Vexillum), [FOTW, Roman Empire](https://crwflags.com/FOTW/FLAGS/it_rmemp.html)). SPQR on a flag is the popular image, but Flags of the World finds no ancient flag bearing it. The Roman option is a rich field with the sigil in the middle, a short inscription in large capitals only where the culture writes on its standards, and a broad fringe drawn as one solid scalloped hem at the foot.
Text is short, large, in the realm's own name or tongue, and never more than one short line. The dark lands write in notches on staves, so their standards carry no letters.
`flags_v2.mjs` `bannerBrief` replaces the old frame's rule that a charge sits on a division and never alone on a plain field. `lintBannerStyle` fails a design led by an ordinary, band or geometric shape, and a design in black and white alone. Birds and fish stay refused, and the battle-banner, named-figure, tincture and contrast rules all stand.
Answer 178 makes contrast come from the realm's own rich colours (crimson, royal blue, deep green, gold, purple, ochre): a gold sigil on deep red, a white tree on black-green, a red beast on gold. Flags of black, white and grey only are a rare exception. `contrast_check.py` measures each cell's share of real colour (saturation over 0.3, not near black). A cell under 5% counts as black, white and grey only, and a roster run fails when it finds more than five such cells. On 23 November the current roster held 126 (most of them Shadows and the 171 recolours), so it fails this gate until the banner style redraws it. `bannerBrief` tells the model never to draw only in black and white, and `lintBannerStyle` fails a design that names no colour but black and white.
Pilot (`production/pilot177.json`, `scripts/pilot177.mjs`, sheets 360 to 367): Aenor, Goldoroth, Gunwyn, Herrodon, Konori, Ruthiana (an elven house), Dovhrim (a dwarf hold) and Gala (a realm of the Sun). Each has four numbered start options (1 sigil banner, 2 emblem banner, 3 medieval banner of arms, 4 standard in the Roman manner), then its Shadow and one other government. Nothing scales before the owner's yes. The twelve named approvals are recoloured after the pilot, since the style may change them anyway.

### Banner type by culture, and text only where a culture writes (answer 180)

The owner, on the pilot: "don't overwrite the flags already accepted. The aenor flag for example right now is good. And don't add text unnecessarily, only for like really religious countries or countries that have this culture, like the romans, for like abbreviations, etc. Sometimes like runes are fine to put on a flag, etc. so like arabic text flags, some eastern flags could have that religious like text. So yes, mix by culture."
Each realm takes the banner type that suits its culture: 1 one large sigil on a plain field (great houses, clans and warbands), 2 the sigil with one companion figure (elven houses and the isle and Sun peoples), 3 a medieval banner of arms on a field halved in two colours (old feudal kingdoms of men), or 4 a standard in the Roman manner with a broad fringe (chartered dominions, military orders, runic holds and sacred-script realms).
Text is allowed only where a culture writes on its standards, as `languages.json` records its script: the runes of the dwarves and the Cold Lands, the sacred scripts of Noris (sand script, right to left), the Gala (sun-hand), the Sunhot (noon-script) and the Tumoan askers (riddle-glyphs), and the grave rite's ash script and the Netherborn's cinder glyphs. The lead ruled on 23 November that Aenor's chartered dominions are not Roman-like: they take Aenor's own style (the halved banner of arms, or one sigil for Fotan, Noleksun and Safeton) with no text. Gunwynic clan-ogham is notches, so thin lines, and Leren cut letters are not written on standards.
`scripts/banner_types.py` proposes every realm's type, sigil and colours in `production/banner_types_180.md` and writes `banner_type` and, where allowed, `banner_text` into each realm's record. `flags_v2.mjs` `lintBannerText` fails letters, runes, glyphs or an inscription on any realm without `banner_text`. The pilot's options AEN-4 and LVF-4 (AEN and RUTH) fail it and drop: Aenor's flag is kept as installed, and the elves do not write on their banners.
Flags the owner accepted stay as drawn: Aenor's installed flag, Kingson's B1, the Goldoroth, Gunwyn and Herrodon picks, Selen, Torenor, Aenoro, Freshon and Konori. They are recoloured only where the contrast gate fails, and shown to him.
After the table is read, the realms are drawn family by family, each family read before the next. The Middle Lands went first (`production/middle_lands_180.json`, applied by `scripts/apply_family.py`, briefs by `scripts/family_banners.mjs`, sheets 370 to 377, pages `production/ml180_1.jpg` and `ml180_2.jpg`). Twelve realms were drawn in their types, and five cells of the owner's kept flags were recoloured for the contrast gate with their designs unchanged: Konori's Wild, Dominion and Shadow, Torenor's Shadow and Aenoro's Dominion. Seven new cells miss a gate measure but read clearly by eye: hue pairs such as green beside blue and red on violet, and pillars and flames measured as the ground. Nothing is installed before the image ledger is fixed and the owner says yes on the first families.

### A field of concepts before any family (answer 186)

The owner, on the Middle Lands pages: "no, too basic and all look the same. Don't just use pictures of animals, we have been through this over and over manyh times now." Family production stopped.
`production/concepts_186.json` holds 32 numbered concepts, each a different composition after a different historical banner tradition, set on a ZIN realm whose culture suits it as an example only. The traditions include Byzantine devices, the Norman gonfanon, the Mongol sulde and nine-banner circle, Turkic, Japanese mon and sun-and-cloud banners, Venetian, Genoese and Pisan gonfalons, Burgundian staves, Hanseatic stripes and city banners, the Persian derafsh, the Roman vexillum, checky and semé fields, the bordure, the swallowtail and the Tudor standard. Most use symbols with meaning (towers, crowns, keys, swords, suns, stars, trees, ships, flames, hands, gates), and several combine a sigil with a pattern, a border or a second element.
`flags_v2.mjs` `conceptBrief` allows what the banner frame forbids (patterns, borders, divided and rayed fields, shaped flies drawn inside the rectangle) and keeps the flat finish, rich colours, no text and no birds or fish. `scripts/concepts186.mjs` builds the briefs, and `scripts/concepts186_pages.py` builds the numbered pages `production/c186_1.jpg` and `c186_2.jpg` from sheets 380 to 383.
For the owner's choice, five concepts lean on real flags: 16's red-and-gold rayed field reads like the Rising Sun flag and should not be used, 27 recalls Japan's sun disc, 12 the European ring of stars, 4 a crescent-free Islamic standard, and 8 Hamburg's castle.

### Drawn like actual medieval flags (answer 187)

The owner, on the same pages: "they all look very cartoony still, not like actual medieval flags", and then "it still must not have the woven texture or other textures. What i mean by cartoony is the design." He also said "its fine if they resemble real world flags a little. if they fit the realm, then its fine."
The concepts are redrawn in the manner of fourteenth-century armorials: figures painted as in a roll of arms, with a dark outline and lively hand-drawn heraldic forms, lean beasts, and crowns, keys, towers and ships in their period shapes. They are never smooth vector, clip-art or mascot shapes, and the finish stays clean and flat. `conceptBrief` carries this and asks for wide 41:26 cells, since square reference banners pulled the first test square.
Style anchors (public domain or CC0, Wikimedia Commons, kept under `docs/assets/flags_v2_prod/period_anchors/` and recorded with their pages and checksums in `production/concepts_186.json`): Armorial de Gelre banners, Gelre folio 46r, and the Zurich Armorial banner of Basel are sent to the model as style anchors for drawing manner only, never their arms or their parchment. Codex Manesse folio 43v is shown on the pages only, since its banner bears an eagle.
Concepts 16 and 27 became two period compositions (a Gelre beast over a paly field, a Zurich staff), and the first 16 and 27 come back as 33 and 34 on the owner's word that a likeness to a real flag is fine where it fits the realm.
Review question (a lint cannot judge it), answered for every cell and printed on the pages: would this pass for a flag in a medieval manuscript? 25 yes, 8 near (the eastern forms, the jewelled star, the sun with a face, the rayed field, the staff's sun) and 1 no (34, Japanese work). Pages `production/c187_1.jpg` to `c187_3.jpg` show each concept beside a crop of its period source.

### A banner language for each people (answers 188 and 191)

The owner, on the c187 field: "okay, its better, but the designs still get repetitive and different cultures are too similar. Like gala flag looks like some men realm flag in the east. Still account for the zin cultures when creating the flags." Then: "i didnt' see any with text btw, few select realms should have text on their banners".
`production/banner_language_188.json` (readable as `production/banner_language_188.md`) gives each of 28 flag-flying peoples of Aoaz its own forms, field shape and cut, colours and real-world period source. The sources come from `tools/content/data/world/cultures.json`, `languages.json` and `docs/world/`, and every form is a proposal, never canon. No form in the table belongs to two peoples. Not every people draws on European rolls of arms:
- the elves draw on Insular illumination and the coast elves on the Thera frescoes;
- the Gala draw on Mycenaean palace art and the Sunhot on Mughal and Rajput standards;
- the dwarves draw on Assyrian relief and the Ishtar Gate;
- the steppe riders draw on Mongol manuscripts and the Orran on Pictish stones;
- the giants draw on Bronze Age rock carving.
Each people's period source is a public-domain or free-licensed Wikimedia Commons image, fetched by `scripts/period_anchors.py` (500 px thumbnails, the only size Wikimedia serves to scripts), recorded with its page, licence and checksum, and kept outside git. It is sent to the model as a style anchor for drawing manner only. The goblins' Bosch figure has a bird's head, so it is shown on the pages only.
`flags_v2.mjs` `peopleBrief` draws each row in its people's own manner: flat, outlined, no texture. `scripts/concepts188.mjs` builds the briefs after the bird, text, battle-banner and named-figure checks, and `scripts/concepts188_pages.py` builds the pages `production/c188_1.jpg` to `c188_6.jpg`. Each concept appears beside its people's source, at 41x26 and 10x7, with its contrast numbers and one line on why that people would fly it.
Answer 191 marks twelve realms, about one in ten, that write on their banners for a sacred, legal or civic reason, in the table's text section: Noris, Naamis, Gala, Dovhrim, Oxur, Khorvrath, Tumo, Dwaarqaad, Yeni Alang, Eekedor, Corogon and Stabilo. Each has one lettered concept, after a Roman vexillum's lettered cloth or a medieval banner with a scroll or lettered border, built by `scripts/concepts191.mjs`. Words are proposals: CAEL LIOR from the proposed Galic roots, the initials C R E, CONSVLES CORO, IVSTA MENSVRA. Scripts and runes are drawn as script. `banner_types.py` gives Eekedor, Corogon, Stabilo and Yeni Alang `banner_text` for answer 191.
After the read by eye, three cells were redrawn on sheet 466: Dondor's helm crest (the boar repeated Gunwyn's), the Gala's first rain (it drew a sun, the Sunhot's form) and the Sunhot sun (a heart in it read as modern). The Gala redraw shows a hand above the rain, since the model read "sun-hand" as a hand. Two overlaps remain for the owner's choice: the dwarves' hold-door and the Shemaar sealed door are both doors, and the dwarves' runes, the Cold Lands' frost-runes and the Netherborn's cinder glyphs look alike when drawn.

### Raw sheets stay out of git (the lead, 22 November 2026)

The concept sheets and prompt records under `docs/assets/flags_v2_prod/` are the image tool's working files and stay untracked; `.gitignore` ignores the folder, as it does the other image-tool workspaces.
Rejected, superseded and unchosen sheets are never committed, and nothing is deleted: their provenance lines stay as generation records with hashes.
A sheet becomes durable only when cells cut from it are installed: then the sheet and its prompt record are copied to `art/source/flags/v2_sheets/`, committed with the install, and the installed flag's provenance points at that copy; `checks/assets.mjs` must pass on that layout before the first install.
The workspace is removed when the feature is complete, so nothing durable may depend on it; the files already tracked there stay tracked.

### For production workers

You draw only the families the lead gives you, and send every sheet to worker 7 for a first read before the lead.
Families: worker 7 has Aenor's crowns and the Middle Lands, the West and Maelwen's Isles; Haiku B has the Cold Lands, the North and the Dark Lands; Haiku C has the elven houses, the dwarf holds and Elzon's garrisons. The rest are assigned later. Each worker stops after its first ten realms for the owner's judgement.
Sheet numbers, so idempotency keys never collide: worker 7 from 225, Haiku B from 400, Haiku C from 600. Keep your own runner log file in your scratchpad.

1. **Read the rules.** `tools/content/data/world/heraldry_v2.json`: `rules` (finish, culture), `ideology` (answers 134 to 144: the start flag is the realm's arms; the other governments by judgment, Shadow by death signs, no birds, a one-line why for each), the family's `colours`, `kin_mark`, `rank_mark`, `material` and `foreign`, and each realm's `realms[TAG]`. The world chapter for your region (`docs/world/regions/`) gives each realm's story.
2. **Write the designs** into `realms[TAG]`: `arms` and `meaning` for the start flag (the earlier accepted design, unless the owner reopened it), and `ideology[group]` with `arms`, `why`, `meaning` and `approach` for the other three. Keep a charge on its ordinary; no crosses, crescents, battlement or tooth rows, chains, letters, stars (the Auric excepted), land symbols or farm symbols; no birds; skulls are heraldic skulls. Write JSON through a scratch copy and copy it back (OneDrive sometimes refuses a direct write).
3. **Check.** `lintDesign`, `lintCulture`, `lintDistinct`, `lintEdges`, `lintObjects`, `lintSameCharge`, `lintAbstract` and `symbolRecurrence` in `flags_v2.mjs` (import the module and call them); fix every finding, and look at your realms' neighbours and rivals first for likeness.
4. **Build briefs.** `node docs/plans/flags_v2/scripts/family_briefs.mjs <root> <out.json> <first sheet number> TAG,TAG,...`: four flags per realm, two realms to a 2 by 4 sheet; it refuses a foreign object, a bird or a brief over 4,000 characters.
5. **Draw.** `node docs/plans/flags_v2/scripts/run_sheets.mjs <root> <briefs.json> <log.jsonl> <first> <last> v1` (provider `chatgpt_login`, model `gpt-6-luna`, one request at a time; style pack `flags_v2_clean` with the plain grey ground `production/neutral_ground_1600x640.png` as the only anchor, so no mod art is sent: an empty reference list lets the tool add mod window backgrounds, and the first results 220 to 234 went out with four). Stop at once on a sign-in refusal and tell the lead; never sign in yourself.
6. **Read every sheet** at full size and at 41 by 26 and 10 by 7 (`scripts/pilot2_sheet.py` with a layout like `production/first10_1.json`; `scripts/review_sheets.py` `cut_flags` cuts cells). Redraw a failing sheet only with a changed brief; a sheet drawn in a frame or with texture fails the finish.
7. **Record provenance**: one `design_mockup` line per sheet in `art/source/provenance.jsonl` (`scripts/provenance_production.py` shows the fields), `accepted` false.
8. **Commit** only your own paths through a temporary index (`hoi4-shared-git-commit`), and send your sheets to worker 7.

### Provenance

Every sheet is a `flag_sheet` record in `art/source/provenance.jsonl` (prompt, plan id, request id, reference hash, output hash, the realms it holds), first as not accepted.
The raw sheets of accepted families are kept in `art/source/flags/v2/<family>/sheets/` so the shipped flags can be traced to them; at install each cut cell gets its own record with the sheet hash, the cell and the installed file hashes, and the sheet record is marked accepted.
Superseded sheets stay in the ledger as not accepted.

## Open items

### Redraw first

These nine realms' accepted flags no longer match their heraldry, so the realm flag cell test fails on them (`docs/plans/roster_v2_build/suite_pending.md`).
By the lead's ruling of 22 November 2026 they get no old-style edits and are drawn first in the flags v2 round, in the family the owner picks.
Their treatment A designs, in `heraldry_v2.json` `realms`, keep each realm's colours and meaning and put the charge on an ordinary: Freshon a slate ox kneeling on a Parim-white fess, Pazoma a white sword on a deep-lake pale, Selen three bound arrows on a birch-white pale, Herez an iron key on a march-ochre fess, Noleksun a spade on a chalk-white base cut in steps, Hunhun the empty saddle of the Horse-Oath on a felt-white bend (the mare and the hoof-marks are left out), Konori the horse's head on the felt-white base, Brekund the eye and pick on a dovetailed black base with its three reckoning-notches, and Sempos a gold olive branch on a grey hill in base.
The seven Middle Lands realms among them are free realms of the Oath of Parim, not crowns that knelt under the Mantle, so they carry no Mantle stitch at the hoist (`middle_lands.md` section 8 gives it to the six crowns only) and are kin by their tongue's colours; Sempos, a hill-town of the settler kingdom of Corogon, carries the settlers' lake-blue hoist stripe and their plain gold band crown under Dominion (the realm records' `kin` and `rank_mark`).
What each design said before (`tools/content/data/world/heraldry.json` and `heraldry_additions.json`):

- FRE Freshon (charter border dropped, cd9a2881a): a plain field of slate, a kneeling ox in Parim white, large in the centre.
- PAZ Pazoma (charter border dropped, cd9a2881a): a plain field of Parim white, a sword upright in deep lake, large in the centre.
- SEL Selen (charter border dropped, cd9a2881a): a plain field of wood green, three arrows bound with a withy, points down, in birch white, large in the centre.
- HER Herez (charter border dropped, cd9a2881a): a plain field of field green, a great iron key, bit downward, in march ochre outlined in chalk white, large in the centre.
- NOL Noleksun (charter border dropped, cd9a2881a): a plain field of palisade brown, a long-handled ditching spade, blade down and cut in steps, in chalk white, large in the centre.
- HNH Hunhun (charter border dropped, cd9a2881a): divided diagonally from the upper hoist corner, felt white above and steppe red below; a mare courant in steppe red outlined in felt white, an empty saddle with hanging stirrups in steppe gold on her back, and three small hoof-marks in steppe red in base.
- KON Konori (1281c1783): divided across, steppe red above and felt white below; a horse's head in black felt, large in the centre.
- BEK Brekund (f515391d1): a black pick laid across a white closed eye drawn as one heavy curved lid, over a delving-brown base cut in dovetails with three white reckoning-notches, on lamp white.
- SMP Sempos (6a68a1286, K214): a gold olive branch rising from a grey hill, on dull green.

## Generation record

Concept sheets through `hoi4_imagegen` `hoi4.image_interface` (family `gui_texture`, the `flag` family making one flag per call), provider `chatgpt_login`, model `gpt-6-luna`, one style anchor (`art/source/flags/k68/realm-flags-k68-AEN.png`); every generation, kept or superseded, is a `design_mockup` record in `art/source/provenance.jsonl` with its prompt, plan, request id and hashes.
The raw sheets stay in `docs/assets/flags_v2/source_png/` (not committed); the scripts that cut and lay out the review sheets are in `scripts/` (slicing and resizing only).
