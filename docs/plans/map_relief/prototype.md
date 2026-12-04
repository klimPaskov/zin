# Relief and climate prototype (21 November 2026)

**Status:** a prototype on a scratch copy; nothing under `map/`, `history/` or `common/` was changed.
Four candidate heightmaps exist. The owner rejected **A**, **B** and **C** on 21 November; **D** is the fourth round and the one now put to him (section R4).
The candidate files are in `C:\zmap\relief\` (`heightmap_candidate_C.bmp`, `_B.bmp`, `_A.bmp`, the weather blocks for C in `weather\`, tables); the scripts in `scripts/` make them deterministically from fixed seeds.
Everything here was measured on files or rendered as offline hillshades; nothing was seen in the game, so no look is called fixed.

## R4. Round 4: candidate D (`scripts/relief_d.py` with `scripts/wall_d.py`, seed 20261124)

The owner on C (relayed by the lead, 21 November): "too artificial and kingson is supposed to be like half circle not oval and more in the south. And aenor should still have more complex terrain, right now everything there is just too boring."
The lead's reading: C's Wall was a ruler-straight double line of even height and the gully pass a regular texture; Kingson a half circle further south; Aenor's lowland needs real character (valleys and terraces, downs, low ridges, scattered hills, the lake basin, forests' gentle relief).

What I took from the owner's Middle Lands drawing (`docs/reference/originals/Erdae-working.jpg`, looked at, nothing copied; positions mapped through the geography model's sheet transform, 47 points, rms 0.09 px): Kingson is drawn as a D. Its straight side is the Gigantic Mountains, the Wall itself, running north-north-east to south-south-west; its curved side is a thin range bulging east and round to the south. On the drawing its north tip lies beside Kunheim at about map (3255, 1392) and its south end near (3200, 1615) and Dragon Mountain, south of where C put it. So the ring is a half circle open to the west, and the Wall's own face closes it: Kingson lies in the Wall's lee, not between two ranges.

What D is (C otherwise unchanged: the size hierarchy, Umbravel, the Smoking Teeth, Hirolon, the west coast, Parim's bluff):

- **The Wall as a natural range**: the crest wanders east and west by a slow noise (up to about 12 px, only about 3 px along Kingson's straight side). It thickens and thins (half-width 27 px ±28%, wider where higher), peaks vary in height (±10% at 70 px and ±7% at 22 px), and short braided secondary crests run beside it in three places. 22 spurs of different lengths (18–58 px, bent) run off both sides, short ones only on Kingson's side. The whole Wall window is then eroded at full resolution (uplift and stream power, 140 steps), so its valleys follow drainage and grow downstream instead of a regular gully texture. It still rises straight from the plain with no apron: summits 195–232, the plain beside it at 96–116.
- **Kingson as a half circle, further south**: the Wall's face from (3384, 1452) to (3318, 1684) is the straight side; the ring is a half ellipse bulging 80 px east, thin (half-width about 13 px), irregular in width and height, standing at about 96 above the plain (lower than the Wall). Inside the half circle there are 15,153 px; the plateau floor (inside the ring's foot) is 11,320 px at a median 172. Today's Kingson is 41,376 px in three states, so the half circle is about 1.1 of one of today's Kingson states. The gorge (the Great River's way out to the lake plain) cuts the Wall at 62% of the way south along the straight side; the Kingson Gate cuts the ring on the east.
- **Aenor's lowland**: the downs of Konori and Hunhun (16 units above the lowland, ridged); low ridges between the Vale's rivers (5–12 units); two river terraces stepping up from the big rivers' floors; 48 scattered irregular hills of 8–26 units; the land falling gently into the Great Lake's basin; small hummocks in the forests. All of it is kept off the west-coast band, Hirolon and the Wall. The gully texture of C is gone from the lowland, and the dither is down to ±0.3.

| Measure | ZIN today | C | D | Base game |
| --- | --- | --- | --- | --- |
| Land above 150 | 30.1% | 11.7% | 13.2% | 5.7% |
| Flat high tables (share of land) | 6.24% | 0.04% | 0.10% | 0.65% |
| Densest 11-value height band above 140 | 8.6% | 4.4% | 4.1% | 4.0% |
| Wall faces per million land px | 2,199 | 0 | 3 | 67 |
| Land slope p50 / p90 / p99 | 0.34 / 3.70 / 9.37 | 0.40 / 2.12 / 4.94 | 0.41 / 2.07 / 5.19 | 0.49 / 2.20 / 5.08 |
| Shore with a jump of 30+ within 4 px | 33.1% | 1.4% | 1.6% | 4.3% |
| Relief land: flat / ridge / valley | 11.4% / 48.3% / 43.6% | 3.0% / 43.6% / 46.8% | 3.0% / 43.0% / 45.7% | 5.4% / 51.8% / 50.1% |
| Relief land: median slope / median 31 px relief | 1.89 / 75 | 1.51 / 55 | 1.48 / 55 | 1.44 / 45 |
| Land provinces spanning 60+ / 40+ (today's provinces) | 10.5% / 21.9% | 2.8% / 6.3% | 3.1% / 6.8% | 1.0% / 4.9% |

Hirolon's ring is today's ground (largest difference 0); Parim's bluff rises from 101 at the water to 112–113.

Pictures of D (today | D | base-game crop of the same ground kind, same scale): `pictures/D_16_wall_kingson_zoom1.jpg`, `D_17_wall_kingson_zoom2.jpg`, `D_18_wall_kingson_zoom4.jpg` (the Wall and Kingson at three zooms), `D_19_middle_lands_lowland.jpg` (Aenor's lowland beside a base-game plain), `D_01_whole_map.jpg`, `D_03_middle_lands_wall_kingson.jpg`, `D_02_umbravel.jpg`, `D_00_change_map.jpg`, `D_10_profiles.jpg`, `D_14`/`D_15` climate.

My own judgement, crop by crop, of whether a player would take it for natural ground:

- Zoom 1: the Wall reads as one narrow, high, bending range with uneven spurs, with Kingson's D in its lee; the lowland round it is broken by hills and downs like the base game's plains.
- Zoom 2: the Wall's flanks are cut by drainage valleys of different sizes; the ring is thin and uneven. A few spurs are still straight and evenly tapered, which reads as made.
- Zoom 4: the Wall's valleys are natural in form; the plateau floor still shows the fine dither stipple, and the ring's inner face is smoother than any base-game slope.
- Aenor's lowland at the same scale as a base-game plain: comparable in how much is going on, with more small hills and less dendritic valley pattern than the base game's.

Climate on D: annual mean by rows from −16.9 °C at the top to +27.2 °C at the bottom; the weather blocks in `C:\zmap\relief\weather` are computed on D.

## R. Round 3: candidate C (`scripts/relief_c.py`, seed 20261123)

The owner on A and B (relayed by the lead, 21 November): "no, now its too flat and basic, they are too clean and weird and the great wall is still wrong and messy and kingson would be too big, it should be relatively small. And the wall mountains aren't very wide, they start relatively like suddenly, so there is no slow build up to them, thats why they are like a wall."
The lead added that the owner's own remarks 5 and 6 (section 0) are the direction where the lead's earlier notes conflict, and asked for character everywhere: sharp crests, branching spurs and cut valleys like the base game's; a real size hierarchy; lowlands alive but not domes; no terracing bands; Hirolon at full height; Umbravel's basin as ruin, not a drawn shape; every crop beside today's and the base game's at the same scale; the Wall and Kingson at three zooms.

What C is: candidate A's size hierarchy (section 2.2), with these changes:

- **The Great Wall of Aenor** is built explicitly as one narrow, very high, continuous range (`WALL` in the script): crest from the Organ cape (x 3290, y 1060) south past Kingson to the Giant Mountains (x 3330, y 1800), about 60 px wide at its foot, rising straight from the plain on both sides with no apron and no foothills (nothing else is allowed within 30 px of it), lower at its northern end over the Organ coast road (45% of full height), with gullies and spurs on both flanks and a crest of peaks and saddles.
  Measured by row: summits 215–235 (199 at y 1580 beside the gorge) against the plain at 100–106 to the west.
  It is cut only at its gates from the geography model: the Great River Gorge (moved east with the Wall, to x 3357, y 1562), the South Gate (x 3343, y 1766); the Kingson Gate (x 3461, y 1472) and the Lunhrim Notch (x 3395, y 1280) cut Kingson's outer ring and Lunhrim.
  Today's Wall line is cleared to lowland, so no parallel ridge is left behind.
- **Kingson is small**: the Wall stands about 90 px (crest to crest) from Kingson's outer ring; the plateau between them, south of Lunhrim, is 11,882 px at height 167–174.
  Today's Kingson is 41,376 px in three states (13,792 px a state on average), so the plateau is 0.86 of one of today's Kingson states, about 1.1 with the ring's inner slopes: one small state instead of three.
  The outer ring is thin (about 28 px at its foot) and stands at 191–199, 20–25 above the plateau and about 90 above the Magical Lands east of it (98–108), so it reads as a ring; it is lower than the Wall.
- **Size hierarchy** (unchanged from A): the greatest ranges are the far-north range of Umbravel (170 above the lowland), the Cold Mountains and the Melty Mountains (165), Isengar (160), Yeldenne and the Icy Mountains (150); the Wall is 128 above the plain but narrow and steep; Lunhrim 100; the Magic Mountains east of the Wall 38–45; Dragon Mountain 70.
- **Character**: a second erosion pass at full resolution (24 steps, every pixel) cuts branching gullies into all ranges and into the uplands; the uplands are hill-scale broken country, not domes (amplitudes cut by about a third, with structure at 60–140 px); the lowland has low unevenness at 40 to 420 px and shallow valleys along all drainage over about 600 px; heights are dithered by ±0.4 before 8-bit rounding, so gentle slopes do not draw terrace bands.
- **Hirolon's ring of stones** (x 2822–2933, y 1462–1573) is today's ground at full height (largest difference 0); the west coast stays lowland.
- **Umbravel's basin** has a broken floor (about 160 tilted blocks with cracks between them, a few units of relief) and a rim ragged at three scales; the neat inner ring of A is gone.

| Measure | ZIN today | C | Base game |
| --- | --- | --- | --- |
| Land above 150 | 30.1% | 11.7% | 5.7% |
| Flat high tables (share of land) | 6.24% | 0.04% | 0.65% |
| Largest table (px) | 209,654 | 1,901 | 20,817 |
| Densest 11-value height band above 140 | 8.6% | 4.4% | 4.0% |
| Land height p50 / p95 / p99 | 115 / 233 / 237 | 108 / 178 / 227 | 107 / 153 / 213 |
| Wall faces per million land px | 2,199 | 0 | 67 |
| Land slope p50 / p90 / p99 | 0.34 / 3.70 / 9.37 | 0.40 / 2.12 / 4.94 | 0.49 / 2.20 / 5.08 |
| Shore with a jump of 30+ within 4 px | 33.1% | 1.4% | 4.3% |
| Relief land (31 px range 30+): share of land | 45.3% | 32.4% | 32.4% |
| Relief land: flat / ridge / valley | 11.4% / 48.3% / 43.6% | 3.0% / 43.6% / 46.8% | 5.4% / 51.8% / 50.1% |
| Relief land: median slope / median 31 px relief | 1.89 / 75 | 1.51 / 55 | 1.44 / 45 |
| Land provinces spanning 60+ / 40+ height units (today's provinces) | 10.5% / 21.9% | 2.8% / 6.3% | 1.0% / 4.9% |

The wall-face measure finds no walls on the Wall because its flanks are mountain slopes, not a step between two flat grounds; the owner's "like a wall" is in its narrowness and its sudden rise from the plain.

Pictures of C (today, C and a base-game crop of the same kind at the same scale in each):

| Picture | What it shows |
| --- | --- |
| `pictures/C_01_whole_map.jpg` | The whole map, with the base game's whole map at the same scale. |
| `pictures/C_16_wall_kingson_zoom1.jpg`, `C_17_wall_kingson_zoom2.jpg`, `C_18_wall_kingson_zoom4.jpg` | The Wall and Kingson at three zooms (0.8, 1.6 and 4 picture px per map px). |
| `pictures/C_03_middle_lands_wall_kingson.jpg` | The Middle Lands with Hirolon, the Wall and Kingson. |
| `pictures/C_02_umbravel.jpg` | Umbravel with its broken basin. |
| `pictures/C_05_cold_lands_ranges.jpg`, `C_07_close_zoom_cold_lands_x3.jpg` | The Cold Lands ranges. |
| `pictures/C_06_liotus_smoking_teeth.jpg` | The Smoking Teeth. |
| `pictures/C_04_dark_lands_coasts.jpg`, `C_09_close_zoom_dark_lands_coast_x3.jpg` | Coasts. |
| `pictures/C_12_west_lands_plains_untouched.jpg`, `C_13_east_lands_north.jpg` | Lowlands beside a base-game plain. |
| `pictures/C_00_change_map.jpg`, `C_10_profiles.jpg` | Where C differs from today; profiles (the Wall and Kingson at y 1480). |
| `pictures/C_14_climate_before_after.jpg`, `C_15_climate_pixels_texture_changes.jpg` | The climate on C. |

Asked of each crop whether it could be mistaken for the base game's country (my own judgement, by eye):

- Whole map and the Cold Lands: close; ranges with branching spurs and cut valleys among broken hill country.
- The East: broken hill country with its named ranges; closer than A's domes.
- The Wall at zoom 1 and 2: it reads as one narrow wall-like range with Kingson's plateau and ring beside it; it is straighter and more regular than any base-game range, which is the owner's design, not a natural form.
- At zoom 4 the Wall's and the uplands' gullies are finer-grained and more regular than the base game's mountains at the same scale, which have larger, smoother forms; this is the clearest remaining difference.
- The plains: alive at whole-map and zoom-1 scale; at close zoom the dither shows as a fine stipple in the hillshade (it will be under the game's textures, not verified).
- Shores are gentler than the base game's (1.4% against 4.3% with a jump of 30+).

Climate on C (the same model as section 3): annual mean by rows of 160 from −17.0 °C at the top to +27.6 °C at the bottom, rising all the way; no region south of row 1900 has a month below freezing (coldest annual mean there 21.0 °C); the East 14.1 °C in its north third and 25.3 °C in its south; Umbravel −17.4 °C, the coldest land; the Middle Lands 15.0 °C (11.8 north, 18.1 south).
Texture changes on C: add permanent snow on 310,032 px (all Cold Lands), remove it on 20,307 px (19,902 in the East's south-east), desert on ground under 4 °C 3,299 px, Umbravel to black ash 622,745 px.

### Parim on the Great Lake (owner, 21 November, relayed by the lead)

The owner: "if its supposed to be parim, then why isn't parim on the coast of the great lake on the map then? fix this, parim should be on the coast of the great lake".
The Middle Lands chapter (`docs/world/regions/middle_lands.md`, lines 74–76) puts Parim on the lake's north shore, on its bluff, where the Aenar enters the lake.

Where it stands today (measured from the live files):

- State 1011 (`history/states/1011-Parim.txt`, AEN, metropolis) has six provinces (8366, 8443, 8577, 8595, 8596, 8654); its victory point is province 8577 (urban, 104 px, centre x 3059, y 1460).
- The victory-point marker (`map/unitstacks.txt`, province 8577, type 38) stands at map x 3056, z 1099, which is pixel x 3056, y 1461; the state's building positions (`map/buildings.txt`, 41 rows for state 1011) stand at x 3057, z 1099 (air base, anti-air) and x 3086, z 1093 (bunker, supply node, special project); `map/positions.txt` is empty.
- The Great Lake's north shore is lake province 9166; the nearest lake water to the marker is at x 3057, y 1505: **Parim stands 44 px north of the lake**, and the nearest of its provinces (8595) is 34 px from the water. No province of state 1011 touches the lake.
- Between Parim and the shore lie Aenor provinces of three other states: 8838, 8641, 8789, 8805 and 8806 (state 449), 8968, 8951, 8887 and 9106 (state 1013) and 9012 (state 1012).
- The Aenar (in `rivers.bmp`) enters the lake at x 3068, y 1504, straight south of the city: the river mouth is where the chapter places it; only the city is in the wrong place.
- The ground today falls gently from 114 at the city to the water over about 15 px, with no bluff; A, B and the first C had flattened it to about 97–100.

What the relief now does (candidate C, `relief_c.py`, "Parim's bluff"): on the north shore within about 48 px of x 3064, y 1500 the land rises about 17–20 units over the first 7–8 px from the water (shore 93–100, bluff top 111–115) and the city ground lies behind it; the Aenar keeps a low notch at x 3068 (102–103), so the mouth stays open and the bluff is a low rise, not a cliff wall.

What must move in the write (not done):

1. **Province re-cut**: Parim's victory-point province 8577 is re-cut onto the bluff so it touches lake 9166 at the Aenar's mouth (on either side of the river), and state 1011 takes the shore provinces between the old city and the lake (or the re-cut redraws them so that it does); the provinces of states 449, 1012 and 1013 lose that strip. The re-cut keeps the river as a province border.
2. **Victory point and unit stacks**: all 15 `unitstacks.txt` rows of province 8577 move to the bluff top (about x 3060, y 1494 for the type 38 marker, z = 2560 − y), with heights taken from the new heightmap (`regenerate_map_positions` for 8577).
3. **Buildings**: the 41 `buildings.txt` rows of state 1011 move inside its new provinces, the city's own models near the shore; a dockyard or naval base row is not possible on a lake and is not proposed.
4. **City look**: the city's spread in `map/cities.bmp` and its urban ground (index 13) in `terrain.bmp` move with it to the bluff.
5. **definition.csv**: 8577 keeps `urban`; its coastal flag stays false (the flag concerns the sea).
6. **Game look**: the city model on the bluff top, not on its slope; the lake reads as reached from the city at strategic zoom.

Open for the owner on C: whether the Wall's line, height and narrowness are right; whether Kingson's single small state is right; whether the gullies are too fine at close zoom; whether some coasts should keep cliffs.

Sources read: the audit `docs/plans/audit_20261121/map_terrain.md` (sections 1 to 8a), `docs/specs/owner_brief_20261121.md` (sections 2 and 3), `docs/specs/owner_answers_20261121.md` (with the lines added the same evening), `docs/generation/assumptions.md`, `docs/plans/zin-map/k212/wa_build.py`, `docs/plans/map_style/proposal.md`, the geography model `tools/content/data/geography/aoaz.json`, the lore notes `docs/lore/regions/east_lands.md`, `zols_mistake.md`, `hirolon.md`, `middle_lands.md`, the skill `.claude/skills/hoi4-map-states/SKILL.md`, and the local wiki pages `hoi4_wiki/strategic_region_modding.md` and `hoi4_wiki/map_modding.md` (weather).

## 0. What the owner and the lead said during this work

The owner wrote directly to this session (verbatim, in order):

1. "no that is wrong, hirolon's ring is now gone and the wall of aenor isn't truly gigantic mountains now anymore, fix this"
2. "there should be clearly a mountain range, right now there is just a mess on the right"
3. "and you still kept mountains on the west coast."
4. "also, you made everything just noise now, most land in aenor should be flat."
5. "you are making everything too generic and same looking. where are river low lands? Why is the height everywhere the same? Why are mountain sizes all so small and similar to each other? Why is the east so mountainous still weirdly. The gigantic mountains should really be big and the mountains east of it should be much smaller, and kingson right ring are mountains that are a little bigger than surrounding, so you can see its like in a ring. Right now its all just messy."
6. "though gigantic mountains (wall of aenor) is enormous, it isn't the largest mountain range. Far north of umbravel and cold lands could have larger mountains and the east lands as well."

Relayed by the lead session (the owner's words in quotation marks):

7. "why is it changing the terrain so much? why is it adding so much noise?" with the lead's rule: the land keeps its shape; ranges stay where they run and plains stay plains; only the named faults change; no noise laid over the map; relief detail from structure and only in hill and mountain country; untouched regions shown unchanged.
8. "if its changing the map based on vanilla terrain, etc. Then its fine, if its supposed to be this noisy." with the lead's reading: roughness at the base game's level for the same kind of ground is accepted; put a base-game crop of the same kind beside each crop.

Relayed by the map audit session: "don't include the hirolon mountains in the circles": the ring ridge round the basin near x 2860, y 1500 is Hirolon's ring of stones (x 2822–2933, y 1462–1573) and stays, crests included; only the other ridges round the west-coast bay (circle B) and the north-west coastal ridges (circle A) go.

### What changed in the method after these notes

- Remarks 1 to 4 were met within candidate A's first method (ranges from today's heights): Hirolon's ring restored, the Wall rebuilt as one massif, the west coast lowland, the plains' noise removed.
- Remarks 5 and 6 led to candidate A as committed in 87bd56cf1: ranges from the geography model's named ranges with a size hierarchy, uplands and river lowlands.
- Notes 7 and 8 and the Hirolon correction led to candidate B (`scripts/relief_b.py`): it starts from today's heightmap and leaves everything as it is except the named faults; roughness is added only as drainage valleys and relaxed scarps inside existing hill and mountain country, at the base game's level; Hirolon's box is today's ground byte for byte; every crop picture now has a base-game crop of the same ground kind beside it, and a change map shows where B differs from today.
- Candidate A did not keep the land's shape (today's ranges were re-drawn from the geography model and the East's unnamed ranges were lowered to hills) and it lowered Hirolon's crests (today's maximum 233, A's 188); it stays here as the alternative that answers remarks 5 and 6 most literally.

## 1. Results

### 1.1 Today, the candidates and the base game

Measured by `scripts/measure.py` with the audit's definitions (slope after a σ 2 blur; table = land at 150+ with a 31 px range under 20; wall = slope over 6 with flat ground 9 px either side and a drop of 30+; coast jump = highest land within 4 px of a shore pixel minus 95; ridge and valley from the Hessian of a σ 4 blur).
The script reproduces the audit's figures for today's map within a few percent (walls 2,199 against the audit's 2,292 per million; the other rows match).

| Measure | ZIN today | Candidate A | Candidate B | Base game |
| --- | --- | --- | --- | --- |
| Land above 150 | 30.1% | 15.4% | 19.4% | 5.7% |
| Flat high tables (share of land) | 6.24% | 0.61% | 0.76% | 0.65% |
| Largest table (px) | 209,654 | 8,239 | 10,329 | 20,817 |
| Densest 11-value height band above 140 | 8.6% | 6.4% | 4.2% | 4.0% |
| Land height p50 / p95 / p99 | 115 / 233 / 237 | 112 / 189 / 234 | 111 / 193 / 224 | 107 / 153 / 213 |
| Wall faces per million land px | 2,199 | 3 | 53 | 67 |
| Land slope p50 / p90 / p99 | 0.34 / 3.70 / 9.37 | 0.39 / 1.92 / 4.23 | 0.29 / 2.80 / 5.79 | 0.49 / 2.20 / 5.08 |
| Shore with a jump of 30+ within 4 px | 33.1% | 1.1% | 8.6% | 4.3% |
| Shore with a jump of 60+ within 4 px | 15.07% | 0.02% | 0.48% | 0.02% |
| Relief land (31 px range 30+): share of land | 45.3% | 31.1% | 41.9% | 32.4% |
| Relief land: flat / ridge / valley | 11.4% / 48.3% / 43.6% | 2.5% / 39.4% / 39.4% | 7.9% / 44.0% / 44.2% | 5.4% / 51.8% / 50.1% |
| Relief land: median slope / median 31 px relief | 1.89 / 75 | 1.43 / 52 | 1.74 / 60 | 1.44 / 45 |
| Mountain-typed land that is table (today's types) | 25.5% | 1.3% | 2.6% | 1.1% |
| Land provinces spanning 60+ / 40+ height units (today's provinces) | 10.5% / 21.9% | 2.3% / 5.9% | 3.5% / 11.0% | 1.0% / 4.9% |
| Land pixels changed by more than 2 units | | 89.4% | 39.6% | |

Reading B against the base game:

- Tables, wall faces, the shared ceiling and the slope tail are at the base game's level; the ridge and valley shares of hill and mountain ground (44% and 44%) are near its 52% and 50%.
- Land above 150 stays 3.4 times the base game's share because B keeps today's ranges where and as large as they are; only their level tops and walls change.
- Shores with a jump of 30+ fall from 33% to 8.6%, about twice the base game's 4.3%: the cap leaves today's low coastal steps alone and cuts only the cliffs; it can be tightened (`coast_c0`, `coast_slope` in `relief_b.py`).
- Provinces still straddle height because they are today's provinces; the re-cut (section 5) is what brings that to the base game's 1%.
- 39.6% of land pixels changed by more than 2 units: Umbravel and the Liotus table (rebuilt as a whole, about 14% of land), the mountain and hill country where valleys were cut, the Middle Lands corrections and the cliffed shores; plains elsewhere are unchanged (`pictures/B_00_change_map.jpg`).

### 1.2 Candidate B by region

| Region | Above 150 today / B | Walls per million today / B | Coast 30+ today / B | Slope p99 today / B |
| --- | --- | --- | --- | --- |
| Cold Lands | 15.9% / 9.2% | 482 / 85 | 10.3% / 2.1% | 5.3 / 4.0 |
| Dark Lands | 40.0% / 20.2% | 9,068 / 24 | 68.3% / 22.3% | 16.7 / 5.9 |
| East Lands | 41.6% / 34.8% | 537 / 84 | 25.8% / 11.9% | 8.3 / 6.0 |
| Ember Lands | 37.3% / 18.3% | 4,163 / 0 | 58.8% / 18.7% | 17.6 / 6.0 |
| Islands of the South | 1.4% / 0.0% | 317 / 0 | 3.8% / 1.0% | 7.7 / 3.9 |
| Lands of the Sun | 21.6% / 11.2% | 1,423 / 0 | 28.5% / 10.9% | 13.9 / 6.0 |
| Magical Lands | 24.8% / 18.9% | 767 / 0 | 45.0% / 21.6% | 9.4 / 5.3 |
| Middle Lands | 32.7% / 26.7% | 1,206 / 15 | 55.6% / 9.6% | 11.7 / 7.2 |
| North Lands | 27.6% / 16.8% | 2,442 / 0 | 25.9% / 10.9% | 12.6 / 6.5 |
| South Lands | 8.2% / 7.1% | 1,025 / 15 | 25.8% / 10.2% | 5.2 / 4.2 |
| Triton's Islands | 29.6% / 3.3% | 715 / 417 | 17.3% / 3.6% | 13.7 / 8.0 |
| West Lands | 10.3% / 3.9% | 653 / 7 | 27.2% / 8.6% | 11.6 / 4.7 |
| Umbravel | 56.7% / 16.4% | 12,236 / 11 | 67.0% / 0.2% | 7.4 / 6.6 |

Triton's Islands keep the most wall faces (417 per million): their narrow ridged islands leave the slope relaxation little room; the Dark Lands and the Ember Lands keep the most cliffed shores (22% and 19%).

### 1.3 The Middle Lands in B (profile and box measures)

- Hirolon's ring of stones (x 2822–2933, y 1462–1573) is today's ground exactly (largest difference 0).
- The Wall's summits by row: 249 at y 1350, 227 at 1400, 233 at 1480, 248 at 1560, 235 at 1620; its crest (blurred) lies 45 to 75 px east of today's (y 1350: 3244 to 3289; y 1480: 3202 to 3275; y 1560: 3159 to 3234).
- Kingson's plateau floor (median by row): 170, 184, 164, 151, 158.
- Kingson's outer ring keeps today's form: 214, 227, 211, 226, 219, at or a little below the Wall.
- The coastal ridges of circle A and the bay ridges of circle B (outside Hirolon) are lowland; the Magic Mountains east of the outer ring are at about half their relief.

### 1.4 Pictures

Hillshades light from the north-west with heights exaggerated three times, like the audit's; yellow lines are region borders.
Every B crop shows today, candidate B and a base-game crop of the same kind of ground at the same pixel scale (found by search in the base game's map: the most mountainous window, the most cliffed coast, a typical plain; the window is named in the picture).

| Picture | What it shows |
| --- | --- |
| `pictures/B_00_change_map.jpg` | Where B differs from today by more than 2 units (blue lower, red higher); everything in plain colour is unchanged. |
| `pictures/B_01_whole_map.jpg` | The whole map: today, B and the base game's whole map at the same scale. |
| `pictures/B_02_umbravel.jpg` | Umbravel: the sunken basin, broken ranges, the far-north range, ash plains. |
| `pictures/B_03_middle_lands_wall_kingson.jpg` | Hirolon kept, the west coast lowland, the Wall moved east, Kingson's plateau and outer ring. |
| `pictures/B_04_dark_lands_coasts.jpg`, `B_09_close_zoom_dark_lands_coast_x3.jpg` | Cliffed coasts eased, beside the base game's most cliffed coast. |
| `pictures/B_05_cold_lands_ranges.jpg`, `B_07_close_zoom_cold_lands_x3.jpg` | Today's ranges in their places with valleys cut and walls relaxed. |
| `pictures/B_06_liotus_smoking_teeth.jpg` | The Liotus table rebuilt as the Smoking Teeth. |
| `pictures/B_10_profiles.jpg` | Profiles: Umbravel at x 4020, Hirolon–Wall–Kingson at y 1480, Liotus at y 2420, the Cold Lands at x 1350. |
| `pictures/B_12_west_lands_plains_untouched.jpg` | An untouched region: the West Lands' plains are the same in B as today. |
| `pictures/B_13_east_lands_north.jpg` | The East Lands' north beside a base-game plain. |
| `pictures/B_14_climate_before_after.jpg`, `B_15_climate_pixels_texture_changes.jpg` | The climate on B (section 3). |
| `pictures/A_*.jpg` | Candidate A's pictures (today and A only), kept for comparison. |

## 2. Method

### 2.1 Candidate B (`scripts/relief_b.py`, seed 20261122)

The land, sea and lake mask is today's, pixel for pixel; sea heights are kept (clipped to 94 at most) and the K212 lakes are untouched.

1. **Local relief**: today's height minus the local lowland under it (a grey opening of 81 px, blurred 20 px).
2. **Middle Lands** (audit 8a and the corrections above): the ridges of circles A and B and the west-coast band go down to the lowland, except Hirolon's ring of stones, which is left as it is; the Wall (today's range west of Kingson, found along the Gigantic Mountains' line) is moved east by up to 80 px, its relief raised 1.7 times and widened 1.35 times; Kingson's floor between the Wall and its outer ring becomes a plateau at about 150 or higher; the Magic Mountains east of the outer ring are halved; the outer ring stays as it is.
3. **The shared ceiling** (229 to 239) is broken by varying the relief of hill and mountain country by slow noise (±12%), so summits stand at different heights.
4. **Valleys**: stream-power erosion without uplift (60 steps at half resolution, wrapping east–west; `scripts/spl.py`) on these heights; the cut it makes is applied, as up to 42% of the local relief, only where today's ground has relief (local relief 14 to 40 and above), with fine ridged detail of 8% of the local relief; plains and lowlands are not touched.
5. **Wall scarps** relaxed to slopes no steeper than about 3.8 units per px between neighbours (thermal relaxation, 60 passes, hill and mountain country only; the Wall's band keeps more of its steepness).
6. **The Wall boosted** once more inside its band (relief above the lowland × 1.45) so it stands above Kingson's outer ring.
7. **Shore cliffs**: land may rise no faster than a cap of 7 units plus about 3.6 units per px from the water (varied by noise), so today's low coastal steps stay and cliffs ease; heights above 204 approach 251 smoothly instead of clipping.
8. **Rebuilt as a whole** (they are faults in their entirety): Umbravel, the Liotus table and the owned edge band take candidate A's redesign (2.2, items 3 to 5).

### 2.2 Candidate A (`scripts/relief.py`, seed 20261121)

1. Ranges from the geography model's 58 named ranges, each a ridge along its line as wide as its `halfWidth` and as high as its class (3: 42, 4: 80, 5: 112 above the lowland), with overrides: the Gigantic Mountains 140 (the Wall, moved east), the Magic Mountains 44–52, Kingson's outer ring 95–104, and larger ranges than the Wall in the far north and the East (the Cold Mountains 165, Isengar 160, Yeldenne and Icy 150, the Melty Mountains 165, a far-north range of Umbravel 170); today's unnamed high ground survives as low hills (at most 20; 9 in the East).
2. Middle Lands as in B, but with Hirolon's ring rebuilt from today's drawn ring at up to 72 above the lowland and lower toward the shore (which lowered its crests).
3. **Umbravel, "a ruined country"**: a great sunken basin (an ellipse of 300 × 118 px round x 3995, y 222, rim warped by noise; floor 98 to 103, just above sea level, with a faint broken ring near its middle as the only hint of what stood there); a broken black range round the basin and a second one farther out, each cut by radial gaps through which the dead valleys run to the sea; shattered spurs; a far-north range along the north edge; ash plains on the coasts. The basin is an outlet of the erosion step, so the valleys inside the rim drain into it.
4. **Liotus, the Smoking Teeth**: the lore names the south-east of the East "a mountain mass of black volcanoes, the greatest in the world" over "red clay country", Mount Ergo the highest cone (`docs/lore/regions/east_lands.md`); so the table becomes a volcanic massif along the model's `range_hellfire` line on a dissected volcanic upland, with cones at every volcano of the model (Ergo radius 80 px, Argul, Pego, Plutondo, the Avalon vent field, Pego's cones; radial gullies, summit craters), and the land off the massif hill and upland country.
5. **Edge band** (K217): low waste fading to the edge where open sea lies inward.
6. **Lowland**: a gentle rise from the coast, broad uplands by region (amplitude 6 in the Middle Lands, 26 to 42 elsewhere), foothill piedmonts, and wide flat river lowlands along the big rivers of the computed drainage.
7. **Erosion** with uplift (170 steps), composition, coast cap and soft top as in B.

## 3. Climate (`scripts/climate.py`, run on B)

### 3.1 Model

- Annual mean by row, no equator, rising all the way south: −15 °C at row 0, −9 at 250, −2 at 550, +5 at 850, +11 at 1100, +16 at 1400, +20.5 at 1700, +24.5 at 2000, +28 at 2300, +31.5 at the south edge.
- Height cools by 0.085 °C per height unit above 105 (a summit at 235 is about 11 °C colder than the plain).
- Zol: Umbravel's land is 7 °C colder than its latitude, and the term fades over the sea round it within about 140 px; no other land takes it (the East Lands lie outside Zol's influence).
- Seasons peak in July everywhere; the seasonal half-range is 13 °C in the north and 5 °C in the south, smaller on coasts, and Umbravel's is cut by half ("no seasons to speak of", vault Dead Lands note).
- Weather chances: for each month a region takes the mean of the five base-game region-months nearest in temperature and dryness (share of desert terrain), land with land and sea with sea; snow and blizzard are removed above +2 °C, sandstorm below +4 °C, `min_snow_level` above −2 °C, and land never takes `arctic_water`.
- The output keeps the base game's 12 periods per region and its keys (`hoi4_wiki/strategic_region_modding.md`, kit block "region-weather-keys"); all 844 region files are in `C:\zmap\relief\weather\` with only the `weather` block replaced (680 land, 164 sea); `climate_regions.csv` lists every region with its before and after values.

### 3.2 By latitude (land, rows of 160 px)

| Rows | Mean today | Mean B | Lowest region | Highest region | Permanent snow |
| --- | --- | --- | --- | --- | --- |
| 0–160 | −9.3 | −16.7 | −28.3 | −5.9 | 41.9% |
| 160–320 | −6.7 | −13.8 | −21.5 | −4.7 | 8.0% |
| 320–480 | −2.9 | −9.3 | −21.5 | −0.8 | 8.7% |
| 480–640 | −0.5 | −4.5 | −12.6 | 0.3 | 4.5% |
| 640–800 | 2.9 | 0.0 | −7.2 | 7.5 | 2.3% |
| 800–960 | 9.3 | 4.1 | −3.9 | 9.6 | 0 |
| 960–1120 | 14.3 | 8.2 | 3.8 | 12.6 | 0 |
| 1120–1280 | 21.7 | 11.1 | 4.1 | 15.4 | 0 |
| 1280–1440 | 23.2 | 13.9 | 7.1 | 18.4 | 0 |
| 1440–1600 | 19.4 | 16.2 | 10.2 | 19.5 | 0 |
| 1600–1760 | 16.2 | 18.5 | 14.0 | 23.2 | 0 |
| 1760–1920 | 9.4 | 19.7 | 15.3 | 23.7 | 0 |
| 1920–2080 | 4.9 | 21.8 | 16.8 | 25.6 | 0 |
| 2080–2240 | 0.4 | 23.1 | 16.8 | 28.5 | 0 |
| 2240–2400 | −7.5 | 25.8 | 17.6 | 30.0 | 0 |
| 2400–2560 | −10.5 | 26.9 | 21.9 | 31.3 | 0 |

The 160 land regions south of row 1900 had up to 8 months below freezing; they now have none, and the coldest of them (a mountain region) has an annual mean of 16.8 °C.
Land regions with any month below freezing: 397 today, 203 in B.

### 3.3 By region (land owned by the region's realms, annual mean °C)

| Region | Today | B | North third | South third | Coldest region | Warmest region |
| --- | --- | --- | --- | --- | --- | --- |
| Umbravel | −5.9 | −17.6 | −21.3 | −12.9 | −28.3 | 4.1 |
| Cold Lands | −2.2 | −5.3 | −10.9 | 1.3 | −15.4 | 13.6 |
| North Lands | 10.6 | 4.0 | 2.6 | 5.7 | 1.3 | 11.4 |
| Dark Lands | 25.5 | 9.7 | 9.2 | 10.0 | 7.7 | 14.4 |
| West Lands | 15.7 | 12.1 | 7.9 | 16.3 | 3.8 | 24.6 |
| Magical Lands | 22.4 | 14.0 | 9.3 | 18.1 | 0.7 | 22.3 |
| Middle Lands | 23.6 | 13.4 | 10.0 | 16.6 | 4.1 | 21.6 |
| Triton's Islands | 21.5 | 17.0 | 15.0 | 18.9 | 12.4 | 26.9 |
| East Lands | 6.6 | 19.5 | 14.2 | 23.8 | 2.9 | 30.7 |
| Ember Lands | 1.8 | 23.6 | 20.0 | 26.0 | 17.1 | 29.0 |
| Islands of the South | 0.4 | 25.7 | 23.9 | 27.9 | 21.9 | 28.6 |
| South Lands | −5.5 | 26.2 | 22.7 | 28.3 | 16.8 | 30.7 |
| Lands of the Sun | −8.1 | 27.6 | 25.1 | 28.9 | 17.1 | 31.3 |

Every region is warmer in its south third than its north third; the far south is hot; the East is mild in the north (14.2 °C) and hot in the south (23.8 °C); Umbravel is the coldest land.
Region means include their mountains, which keeps the Middle Lands' mean (13.4) below its lowland's (about 16 at Aenor's rows); the Middle Lands and the Dark Lands are much cooler than today's model, which put the Dark Lands at 25.5.

### 3.4 Terrain textures that must change (same ramp, on B; `texture_changes.json` lists every strategic region)

| Change | Pixels | Where |
| --- | --- | --- |
| Add permanent snow (annual mean below −12 °C, or height 170+ below −5 °C), Umbravel excepted | 211,360 | Cold Lands 210,886 (most in regions 8 Central Cold Lands 83,897, 7 Western Cold Lands 65,495, 17 Central Cold Lands III 16,481, 26 Eastern Cold Lands II 14,781), North Lands 474 |
| Remove permanent snow (annual mean above −3 °C, or in Umbravel) | 20,290 | East Lands 19,902 (regions 660, 664 and 659 in the south-east), the rest single pixels |
| Desert texture on ground under 4 °C | 3,918 | Cold Lands 3,209, Middle Lands 608 (high ground in region 246), North Lands 101 |
| Umbravel's ground to the black-ash tile | 622,745 | All of Umbravel (regions 679, 680, 11, 10, 75, 5, 152 and a piece of 196); needs the black-ash atlas tile the map look plans (`docs/plans/map_style/proposal.md`) |

No new desert is proposed: today's deserts lie in the warm south and stay; the hot south's other ground is a texture and colour-map question for the map look.

## 4. The write plan (not done)

Nothing below is written by this task; the order matters because later steps read earlier results.
All writes go through the map skill's scratch-modRoot route (a scratch copy of the mod with the map and the records, the operation run there, the bytes copied back), never `hoi4_map_inspect` or `hoi4_map_rewrite` on the live workspace; the map tool owns `.hoi4-agent-world.json` and records adopted rasters with `record_world_outputs`; overhaul content belongs to `.zin-content.json`.

1. **Owner look first**: the owner chooses between A and B (or asks for B with some of A's parts, such as A's larger far-north ranges or A's river lowlands); then the chosen heightmap is laid over a scratch copy only and shown in the isolated Linux game (the lead's run) at three zoom levels; nothing else changes in that run.
2. **Heightmap** `map/heightmap.bmp` from the chosen script, re-run after the owner's answers to section 6.
3. **Rivers** `map/rivers.bmp` regenerated from the candidate's drainage (`relief_fields_B.npz` holds the half-resolution drainage area): sources, joins and widths from drainage area, every river on a valley floor and ending in the sea or a lake; Umbravel's dead valleys carry no water; the Long Ice per 4.1.
4. **Normals** `map/world_normal.bmp` (half size, 24-bit) derived from the new heightmap by the map lane's generator.
5. **Ground** `map/terrain.bmp`: permanent snow added and removed per 3.4; Umbravel to the black-ash index once the atlas has that tile; mountain, hills and plains indices from each pixel's relief class (31 px relief and slope, calibrated to the base game's per-province figures in the audit's section 2); towns kept off scarps.
6. **Colour map and atlas** (map look lane): `colormap_rgb_cityemissivemask_a.dds` regenerated from the new height, the climate field (`climate_Tpx.npy`) and the ground; the water colour maps stay (the coast mask is unchanged); the atlas gains the black-ash tile.
7. **Province re-cut** (section 5), then `definition.csv` terrain types from relief, not from the drawn class.
8. **Kingson and the Wall's borders**: the moved Wall now covers the west part of today's Kingson; Kingson shrinks to the plateau and its outer ring, moves to the Magical Lands (owner, answers file) and stays in the Oath; the land west of the new Wall goes to the Middle Lands realms beside it; the Wall becomes the hard border.
9. **Strategic regions** redrawn along the land, then `climate.py` re-run on the new regions; `weatherpositions.txt` kept in step (every region needs its rows).
10. **Positions**: every building, unit stack, victory point and weather position stores a height and land heights changed in mountain country, on coasts and in the rebuilt areas, so `regenerate_map_positions` runs for all affected land provinces after the heightmap and the re-cut (K212 left `WALLS = False` because of exactly this cost); then the skill's validation list (naval bases with a sea-province row, supply nodes and railways in owned land provinces, region pieces before and after).
11. **Supply and adjacency**: railways and supply hubs that cross the Wall re-checked; the Wall's named gates (the Kingson Pass, the Lunhrim Notch) become the crossings and the rest of the crest impassable if the lead wants the hard border in movement as well.
12. **Game look checks**: the Wall reads as the main range of the Middle Lands at strategic zoom and Kingson's ring is visible; Hirolon's ring looks as before; plains show no 8-bit contour bands under the game's light; shores meet the water without walls or flooded strips (land below 95 is drawn under water); units and towns stand on the ground on slopes; the wrap seam and the edge band; snow and ash read as intended.

### 4.1 The Long Ice (plan only)

One river body from its first neck (x 775) to the central sea: a continuous water channel whose width grows downstream from about 8 to about 24 px, cut as several lake provinces whose ends meet at angled necks instead of square ends, banks of gentle land with the ranges set back at least 30 px from the water, and its mouth open to the sea if the owner agrees (K113 kept it 4 px short: question 4 below).

### 4.2 Places the owner named that this prototype does not model

- Krokkum (answers file, row 38): "a small realm in a ring of mountains in the hills beside Hirolon" needs its own small ring once its place is fixed.
- Dardan's waste round Lororotume (row 36) may want broken ground of its own.

## 5. What the province re-cut needs from this relief

Inputs, all in `C:\zmap\relief\` or regenerated by the scripts:

- the chosen heightmap and its fields (`relief_fields_B.npz`: local relief `rel`, hill-and-mountain weight `Mtn`, half-resolution drainage area `A2`, Kingson's plateau `wK`, the rebuilt areas `redo`, Hirolon's box `hir`, the removed ridges `rem`; `relief_fields_A.npz` adds the basin and the river lowlands);
- crest lines: ridge skeleton of the new heightmap (Hessian ridge, height 130+, lines of 30+ px, the audit's crest method), which provinces and realm borders in ranges should follow;
- river lines: drainage area over about 3,000 px, the network the new `rivers.bmp` will draw; lowland provinces take rivers as borders;
- scarp lines: slope over 3 after a σ 2 blur (the Wall's flanks, the plateau rim, the basin rim), at which provinces end rather than straddle;
- outlines of the plateau, the basin and Hirolon's ring;
- Parim's site: province 8577 and state 1011 reach lake 9166 at the Aenar's mouth (x 3068, y 1504) on the bluff, with the river as a province border there (section R, Parim).

Targets, measured with `measure.py` and the audit's width measure: no land province under 30 px or 3 px wide or less; at most the base game's 1% of land provinces spanning 60+ height units; mountain, hills and plains types from relief; province sizes following the base game's spread (median about 160 px) and the land.

## 6. Honest limits and open choices

What a hillshade cannot show:

- How the game's light, normals, atlas tiles and colour map render either candidate at any zoom; whether lowland 8-bit steps show as contour bands; whether the soft top's bunching of the highest summits reads as flat.
- Whether shores look too low beside the water plane, or flood a strip.
- Whether units and towns float or sink on steeper ground, and how movement and supply feel.

Measured faults that remain in B:

- Shores with a jump of 30+ are twice the base game's share (8.6% against 4.3%), most in the Dark Lands (22%) and the Ember Lands (19%).
- Triton's Islands keep wall faces (417 per million against the base game's 67 for the whole map).
- Land above 150 is 3.4 times the base game's share, because B keeps today's ranges.
- In B the East keeps today's unnamed ranges (the owner's remark 5 called the East "weirdly" mountainous); A lowers them to hills; B does not, because the lead's rule keeps ranges where they run.
- B does not add A's larger far-north ranges or A's river lowlands (remarks 5 and 6), for the same reason.
- The climate runs on today's blocky strategic regions, so weather still changes along straight lines until the regions are redrawn.
- The base-game comparison windows are found by a simple search (most mountainous, most cliffed coast, typical plain), so they show the base game's strongest relief of each kind, not its average.

Choices that are mine, not the owner's (each a parameter at the top of the scripts):

- B: the Wall's shift (80 px), gain and width; Kingson's plateau level (150 or the ground's own height where higher); the Magic Mountains at half; the valley depth (42% of local relief) and slope limit; the coast cap.
- A: the size table and which ranges are larger than the Wall; Dragon Mountain kept at 78; uplands and river lowlands by region.
- Both: Umbravel's design (the basin's size and place, two broken ranges with radial gaps, the far-north range, the faint ring inside the basin); the Smoking Teeth as a volcanic massif with cone sizes; the temperature anchors, lapse rate, Zol term of 7 °C, snow thresholds, and weather weights borrowed from the base game's nearest climates; Umbravel without permanent snow (black ash and black frost, from the vault).

Questions for the owner (for the question round, with options):

1. B (today's land kept, only the faults fixed) or A (ranges rebuilt with a size hierarchy and river lowlands), or B with some of A's parts (A's larger far-north and eastern ranges, A's river lowlands, A's quieter East)?
2. Is Kingson's plateau the right size now (the Wall moved 80 px east), or smaller still?
3. Should anything stand visibly in Umbravel's basin, or should it be empty?
4. Should the Long Ice reach the open sea?
5. Which ranges are the world's greatest: the Melty and Cold Mountains, then the Wall, then the Smoking Teeth?
6. Where is Krokkum's ring beside Hirolon?
7. Should some coasts keep real cliffs (the Dark Lands, Herrodon's northern rim), or should all shores stay low?

## Scripts

| Script | Does |
| --- | --- |
| `scripts/common.py` | Reads the live map and the base game read-only (cached in the scratch folder), writes BMPs with the original header, wrap-aware distance, periodic noise, hillshade and JPEG helpers. |
| `scripts/measure.py` | The audit's measures for the base game, today, A and B; writes `measures.json` and the tables above. |
| `scripts/spl.py` | Uplift and stream-power erosion with priority-flood routing on an east–west wrapping grid (numba). |
| `scripts/relief.py` | Candidate A (`heightmap_candidate_A.bmp`, `relief_fields_A.npz`, `relief_run_A.json`). |
| `scripts/relief_b.py` | Candidate B (`heightmap_candidate_B.bmp`, `relief_fields_B.npz`, `relief_run_B.json`); needs A's output for Umbravel, Liotus and the edge band. |
| `scripts/relief_c.py` | Candidate C (`heightmap_candidate_C.bmp`, `relief_fields_C.npz`, `relief_run_C.json`): A's hierarchy, the explicit Wall and ring, the full-resolution gully pass, dithering. |
| `scripts/render.py` | `python render.py B`: the B pictures with base-game crops of the same kind and the change map. |
| `scripts/climate.py` | `python climate.py B`: weather for all 844 regions, the latitude and region tables, the texture-change lists and pictures 14 and 15. |

Run order: `python relief.py`, `python relief_b.py`, `python relief_c.py`, `python measure.py`, `python render.py C`, `python climate.py C` (about twenty minutes in all; Python 3 with numpy, scipy, numba and Pillow).
The A pictures were made by the committed version of `render.py` in 87bd56cf1 (today and A only).

## G. Game look of candidate E (21 November 2026, isolated Linux run)

Overlay `C:\zmap\relief\overlay_E` (970 files: heightmap, world_normal, terrain.bmp, definition.csv terrain, unit and building heights, 844 weather blocks, the edge band's rivers, trees, colour map and 117 unowned band states) laid over the Linux copy with `DRIVE_OVERLAY`; slot held 20:56 to 22:02; `ZIN_MEM_HIGH=4500M`; the copy restored by the normal sync afterwards and `drop-cache.sh` run; the Windows game not touched.
Sheet: `game_look_E.jpg` (16 of 64 captures; steps in `capture_E/commands.py` and `capture_E/index_extra.txt`).

What the run shows (by eye, against what each step claims):

- The game loaded the overlay and reached the campaign with no crash; error.log holds 525 lines, all script lines (`controller: invalid event target` in `common/collections/zin_regions.txt` and `zin_cold.txt`) and one duplicate supply-node entity; no map, height, terrain or region error.
- At mid and far zoom every map mode tried (F1 to F10) draws the political paper map with realm colours and the night tint of the capture hour, so the relief reads only faintly there; the relief is seen at the floor zoom (d42 the Wall's foothills with rock ground and summit snow, d46 Aenor's plain with the Aenar, d50 the south-east hills with snow).
- The edge band: no seam and no ridge at the wrap line, but at far and mid zoom the band shows as a pale cyan straight stripe running the map's full height (d51, d55, d61, d63): the parchment colour under the unowned-land tint does not read as "beyond the map". Not acceptable as it stands; the band's tone and the unowned tint need a style-lane decision.
- Umbravel at mid zoom (d53) shows the camera past the north edge: the empty space of K219, as the wrap research said.
- Not checked in this run: the Wall and Kingson at the floor in daylight, the Himalaya's front at middle zoom without the night tint, the terrain map mode (no mode showed plain terrain); a daylight run (an hour set before capture) or a terrain-only mode would be needed.

### G2. Second game look of E (daylight, 21 November 2026, 22:32 to 23:11)

Same overlay plus two test-only render files kept out of the mod (overlay `C:\zmap\relief\overlay_E2`): `gfx/FX/standardfuncsgfx.fxh` with `#define NO_NIGHT`, and `common/defines/zz_relief_test.lua` with `NGraphics.MAP_MODE_TERRAIN_TRANSPARENCY = 1.0` (and the naval one) for the F5 terrain mode. Sheet: `game_look_E_daylight.jpg`; steps `capture_E/commands2.py`, index `capture_E/index_daylight.txt`.

- Daylight worked: no night tint anywhere (the south-east's pale blue patches are the permanent-snow ground added to the summits above 238, not night).
- The colour-fade define did nothing: F5 draws the same realm colours as F1 in ZIN's map look, so no terrain-readable view was captured. A next try would set the realm-colour fill off in a test copy of `gfx/FX/constants.fxh` (`GB_OPACITY_NEAR`, `GB_OPACITY_FAR` to 0), again in the overlay only.
- Under ZIN's paper map look at mid zoom the relief reads only as faint shading under the realm colours; even near, the Wall (d11) and its west flank (d6) show as light ridging in the colours, not as a massive range. Whether the Wall is "bigger, not thin" cannot be judged from these pictures.
- The camera drags drift from their targets after several moves (the south-east step aimed at Mount Ergo landed on Stabilo, about 200 px north-west); console `goto_province` is unusable after the first console command (see the capture notes), so a future run should take each place as its own short drag from a known point.
- Rivers: the overlay keeps today's rivers.bmp (only the edge band cleared); measured against E, 19.0% of river pixels lie more than 8 units above the floor of a 9 px window (today's heightmap: 7.8%), most in the East Lands, Umbravel and the Middle Lands near the Wall. Regenerating rivers from E's drainage is the write plan's step 3 and was not done.
- error.log: the same 525 script lines as run 1, no map error.

### G3. Rivers of E and the third game look (21 to 22 November 2026)

- **Rivers** (`scripts/rivers_e.py`, file `C:\zmap\relief\rivers_E3.bmp`, sha256 ed96aa37…): routed on E itself, 8-neighbour on a smoothed float surface with gentle meander noise, every diagonal step given a corner pixel (orthogonal only), a branch that would touch another side by side stops there. 367 rivers, each with exactly one source; no 2x2 blocks; none in Umbravel or the edge band. River pixels more than 8 units above a 9 px valley floor: 4.1% (today's rivers on E 19.0%; today's rivers on today's map 7.8%). Straight axis runs of 15+ px: 7.6% of river pixels (today 2.6%; a 4-neighbour first try reached 30% and was replaced). Fewer river pixels than today (46,100 against 116,926).
- **Third run** (overlay `overlay_E3t` = E with these rivers, test-only `NO_NIGHT` and `GB_OPACITY_NEAR/FAR = 0` so no realm fill): with the fill gone the relief reads at far zoom (d8: the Wall, Kingson's ring and the ranges show as shaded ridges). At mid and near zoom the colour map still dominates, and it is today's colour map, painted for today's relief, so its pale bands follow the old ranges, not E's. A view that shows E alone needs the colour map off (test-only `COLORMAP_OVERLAY_STRENGTH = 0`, overlay `overlay_E3c`, built) or a colour map regenerated from E (write plan step 6).
- **Camera**: drags at a fixed zoom are exact (the Wall landing checked against Parim's label, within about 5 px); every wheel zoom out and back in shifts the view north by an amount that grows with the number of cycles, so the next run keeps one zoom per set of places and corrects each landing by its labels.
- The fourth run (`overlay_E3c`) was started and stopped at once at 00:05 to free the slot for the Windows Live Tools night check; it waits for that check's line in the overnight summary or 02:00.
- The hold from 02:28 ("ZIN relief E fourth game look (no colour map)") was left by this lane: its background waiter took the slot when it came free, then the waiter task was stopped so the run could wait for the combined E4 and pilot look, and the waiter had no trap on EXIT to release the hold; the lead released it at 03:21. The combined run takes and releases the slot in one script with `trap ... EXIT`.

### E4: Kingson rebuilt (22 November 2026, the lead's note on worker 6's pilot)

E's Kingson read as compass and ruler (an arc with concentric bands, a straight crest chord). E4 (`scripts/relief_e4.py`, `wall_d.KINGSON_V2`) keeps the half-circle impression and its southern place and changes only that window: the Wall's crest along Kingson wanders up to about 11 px; the rim is an irregular ridge whose height varies along it, with two saddles and no concentric bands, cut by the window's own erosion; the floor (14,543 px inside the rim, plateau about 168) tilts toward the gorge and is cut by small streams; the basin drains through the rim's saddles to the north-east (by the Kingson Gate) and east to the long lake, and the rivers (`rivers_E4.bmp`) follow. 75,159 px differ from E, all within the window or about 60 px of it. Files: `heightmap_candidate_E4.bmp` (sha256 65e7d50b…), `rivers_E4.bmp` (44b55f57…), overlays `overlay_E4` and `overlay_E4c` (the latter with the test-only render settings). Picture: `pictures/E4_kingson_vs_E.jpg`. `terrain.bmp` and `definition.csv` in the overlay are still E's.

### P. Combined game look of E4 with the map rebuild pilot (22 November 2026, 09:37 to 10:07, no captures)

Script `scripts/run_P.sh` (copy of `C:\zmap\relief\run_P.sh`), steps `capture_E/commands3.py`; overlays `overlay_P_c` (terrain readable) and `overlay_P_d` (political daylight), each worker 6's 17 pilot files plus the test-only render files over `overlay_E4`.
- Boot 1 synced and died with SIGSEGV right after the single-player launch (`profile/crashes/hoi4_20261122_075816`); error.log adds 103 "setup as coastal but has no port building in the nudger. This will likely crash the game." lines for the pilot's stand-in definition rows, invalid `naval_base` on 15020 and 15091, buildings outside their states (8269, 9472, 10429, 8898) and two one-pixel provinces; E3's run had none of these.
- Boot 2 refused: worker 2's 09:34 build changed the tree under `overlay_E4`'s manifest (`Stale overlay source: localisation/replace/world_l_english.yml`), so the E4 base needs its manifest rebuilt before the next run.
- The slot, the game lock and the cache were released by the script's EXIT trap.

### P2. Game look of E4 alone (22 November 2026, 10:34 to about 11:20)

Script `scripts/run_E4.sh` (copy of `C:\zmap\relief\run_E4.sh`), steps `capture_E/commands3.py`, sheets `scripts/sheets_E4.py`.
Overlays: `overlay_E4t` (boot 1, terrain readable) and `overlay_E4d` (boot 2, political daylight), both on `overlay_E4` with the manifest rebuilt by `scripts/refresh_manifest.py` at tree head 8092e4652; `scripts/preflight_overlay.py` passed for both (no stale source, no pilot file, only heightmap, rivers and world_normal differ from E3).
Relief E4: heightmap 65e7d50b, rivers 44b55f57, world_normal regenerated; terrain.bmp, definition.csv terrain, weather and unit and building heights are E's.
Test-only render settings, none of them in the mod: boot 1 NO_NIGHT, GB_OPACITY 0 and COLORMAP_OVERLAY_STRENGTH 0 (the colour map is today's, painted for today's relief); boot 2 NO_NIGHT only.

- Both boots ran all 19 steps and quit cleanly; the slot, the game lock and the cache were released by the EXIT trap.
- error.log has 533 lines in each boot against E3's 525. The 8 new lines are all content, none from the map: 3 "Unexpected token: execution_type" in `common/ai_strategy/zin_first_wars.txt` (lines 70, 181, 376) and 5 "invalid event target: owner" at `common/scripted_effects/zin_cold.txt:845`.
- A "Word from Goldoroth" message and its dismiss prompt cover the right middle of every capture in both boots.

Where the camera landed, read from the labels in each capture (the drags did not reach several targets):

- `P_E4_far.jpg`: d1 and d2 show the whole of Aenor, Kingson and the south-east land; d19 stopped at far zoom over the western ocean with Coldor top left and Aenor on the right, not the whole map.
- `P_E4_wall.jpg`: d4 is centred near Ollolor, about 150 map px west of the Wall; the Wall shows as a grey rock band from Dunelaeth southward on the right, partly under the message. d5 (near) is the Aenor lowland around Ollolor and Hungohon with the rock band at the right edge.
- `P_E4_kingson.jpg`: d7 is nearly the d4 framing; d8 (near) is Kunhrim and Dunelaeth with the grey rock band of the Wall across the right half.
- `P_E4_lowland.jpg`: missed; d10 and d11 landed on the northern isles (Blackton, Maruunos, the Darks), not Parim and the Great Lake.
- `P_E4_south_east.jpg`: d13 is Tabilo and Opmi in the south-east; d14 (near) is snow and frost texture east of Mostok, and the rendered slope cannot be read from it.
- `P_E4_sun_isles.jpg`: missed; d16 is open sea between Barzuth's coast and the Elvana isles, and d17 (near) is open sea only.

Rendered relief, as seen: at the game's mid and near zoom the heightmap shading is weak in both boots; the Wall reads mostly through the rock texture band, not through a raised ridge, and no framing reached the Kingson ring or Mount Ergo squarely.

## R. Stronger relief: which levers carry it (owner answer 123, 22 November 2026)

The owner chose "Stronger relief" (answer 123, fdf0fbaaa): E4's land shapes stay, and the mountains and valleys must read much more strongly at mid and near zoom, toward K201 (a Tolkien-like inked map mixed with realistic terrain).

How the engine draws relief, read from the installed `gfx/FX/pdxmap.shader`, `standardfuncsgfx.fxh`, `constants.fxh` and `common/defines/00_graphics.lua`:

- The mesh height is the heightmap value times 0.01 world units per map pixel step (`vHeight *= 0.01f` in pdxmap.shader), so 255 is about 25 units on a 5120-unit map; the geometry alone hardly shows at mid zoom.
- The pixel normal is `map/world_normal.bmp`, turned by the terrain atlas normal. The relief at mid zoom is almost entirely this normal under the sun. `build_overlay.py` writes it with a tilt factor of 0.08 per height unit and pixel, which matches the live file.
- The sun is a point at `SUN_HEIGHT` 600 above world z `SUN_LATITUDE` 848; Aenor lies near world z 1060, so the sun stands about 70 degrees high there and shading is weak. The ambient term from the top (`AMBIENT_LIGHT_POS_Z`, value 0.924) is nearly as strong as the sun and flattens it further. Both are defines a mod may ship.
- The colour map (`map/terrain/colormap_rgb_cityemissivemask_a.dds`, overlay strength 0.75) is painted for today's relief: it still carries today's ridges as painted shading, which show as ghost ranges across E4 (visible in every left-hand panel of the field).
- Terrain atlas textures and their blend (rock on slopes) carry the rest; they were not varied in this field.

Field: `scripts/field.py`, pictures `pictures/R_field_wall_kingson.jpg`, `R_field_aenor_east.jpg` and `R_field_north_cold.jpg`, twelve variations each.
The renderer is an offline approximation of that lighting (normal, point sun, ambient, colour map albedo); it leaves out the atlas textures, specular, shadows, tone mapping and camera tilt, so it ranks levers against each other and does not show the game.

- V1 and V2 (normal map tilt 2.5 and 4 times): the Wall stands out; V2 becomes harsh and noisy.
- V3 (V1 with SUN_HEIGHT 300 and ambient 0.55): more contrast on every slope.
- V4 and V5 (shading baked into today's colour map, then ink): stronger, but the ghost ranges of today's colour map remain.
- V6 and V7 (heightmap range: lowland pressed to 96 to 108, ranges lifted to 250): little visible change beyond V3, because the normal tilt already carries the shading.
- V8 (V3 with the colour map's old relief removed): the clearest single step; the Wall and Kingson read as the only ranges and the lowland reads flat.
- V9 (V8 with E4's own shading baked into the colour map) and V10 (V9 with light ink): the strongest readable relief in this field.
- V11 (V10 with the range change): close to V10.

Measured, not decided: the two strongest candidates for a game look are V9 and V10; both need the colour map rebuilt from E4, and the ink of V10 is drawn by code, which the owner's no-code-art rule may forbid (a generated ink layer would replace it). No concept pictures were generated for this field.

### R2. Camera landings measured, and the wall and cloud layering (22 November 2026)

The E4-alone captures were measured by phase correlation of the mid-zoom frames and by the victory-point markers' map positions (`map/unitstacks.txt` type 38).
- The middle-button drag pans exactly as written: d3 to d4 moved 205.8 by 25.0 screen px for a written 205 by 25, in both boots.
- Steps 1 to 3 land the middle zoom at map (3334, 1405), not at the assumed START_MID (3489, 1500). That start error carried into every framing of P2. Both boots land within 5 screen px of each other.
- One near-and-back zoom cycle moves the camera about 78 map px north (100 screen px at five places in both boots), and the near zoom alone about 37.
- The far zoom shows about half the map's width, so no single frame shows the whole map.

`capture_E/commands4.py` starts from the measured landing and drags every place from the position it computes. It moves 37 map px south before each near zoom, and it replaces "the whole map" with three far frames (west, middle, east). Every step first right-clicks the event message away.
The far-and-back drift is not measured, so the far frames are named only by half of the map.

The east-west seam becomes the cloud wall (design 22), written by worker 10's own steps (`docs/plans/map_frame/scripts/wall_rules.py`, `cloud_wall.py`), which import `scripts/common.py` read-only.
The pipeline per TAG is: relief, `edge_band.py`, this lane's colour map (`SCR/colormap_TAG.dds`), `wall_rules.py`, `cloud_wall.py`, then `build_overlay.py`.
`build_overlay.py` layers its outputs in that order (the later one wins). It takes `SCR/cloud_TAG/heightmap.bmp` when present, puts the snow index where `terrain_cloud.npy` is set (a test-only stand-in until the cloud tile is generated), reads the normal tilt from `RELIEF_S`, and wraps the normal map's x gradient across the seam.

### R3. Overlays for the V9 game look (22 November 2026)

The lead's answers: the colour map is map data the generator derives, so rebuilding it for E4 with E4's own shading is allowed, with its colours still from the terrain sources and the generated terrain art; code-drawn ink is not (K152). Ink must be a generated stroke or hachure atlas placed by data, so this look runs V9 only.

- `scripts/relief_colormap.py E4` writes `SCR/colormap_E4.dds` from the edge band's colour map. It divides out the painted luminance detail over land only (a first try over land and sea left pale rims along the coasts) and multiplies in E4's hill shading (north-west light, 35 degrees, strength 0.45). The alpha channel is kept, and the first and last columns stay identical.
- `RELIEF_S=0.20 OVERLAY_NAME=V9 python build_overlay.py E4` builds `SCR/overlay_V9` with the normal map tilted 2.5 times today's, layered with worker 10's `wall_E4` and `cloud_E4` (975 files).
- `scripts/boot_overlays.py V9` writes `overlay_V9t` and `overlay_V9d`. Both carry the V9 lighting defines (`SUN_HEIGHT` 300, `AMBIENT_LIGHT_POS_Z` value 0.55), which are the candidate's proposal. Boot 1 adds the test-only no night and no realm fill; boot 2 only no night.
- Three non-game files committed after the 09:39 content build (`art/source/provenance.jsonl` and two lore notes) would make the sync refuse. For paths under docs/, art/source/ and .hoi4-imagegen/ the boot manifests take the tree's current hash and list them in `refreshed.json`; any stale game path stops the script.
- `scripts/preflight_overlay.py` passed for both: no stale source, no pilot file, provinces.bmp and adjacencies.csv as E3's, and the buildings and unitstacks rows as E3's.
- `scripts/run_V9.sh` (copy of `C:\zmap\relief\run_V9.sh`) runs both boots with the measured-landing steps `cmds_Q` (`capture_E/commands4.py`).

### R4. V6 and V7 for the game look (owner answer 125, 22 November 2026)

The owner chose "v7 v6 i think" (answer 125) from the field sheets. So the game look tests V6 (lowland pressed, ranges lifted, normals 2.5 times, sun 300, ambient 0.55, on the present colour map) and V7 (V6 plus baked shading and ink). V8 to V11, the cleaned colour map, are not in this look.

- `scripts/amp_relief.py E4 E4A E4B` writes the V6 heightmap: land up to 120 pressed into 96 to 108, land above lifted linearly to 250 (E4's highest point is 252). Land mean drops from 124.0 to 117.7, and 63 percent of land ends below 109.
- `build_overlay.py` with `GROUND_FROM=overlay_E4 TERRAIN_TAG=E4 RELIEF_S=0.20` builds `overlay_V6` and `overlay_V7`. Against the E4 look they differ only in the heightmap, the normal map and the unit and building heights, and V7 also in the colour map. Rivers (`rivers_E4.bmp`), terrain.bmp and definition.csv are E4's.
- Ink (the lead's ruling: generated art placed by data, never drawn by code). Two atlases were generated with hoi4_imagegen (chatgpt_login, gpt-6-luna, high effort, gui_texture family, real alpha), recorded in the imagegen ledger under `docs/assets/map_relief/`:
  - `ink_hachure_atlas-v1` (plan-08acf6bdbf156005): fine engraved marks.
  - `ink_hachure_atlas_bold-v1` (plan-44b9b4d7c4b5cc6f, the first as its geometry anchor): bold marks made to stay readable at 12 to 24 px.
- The fine atlas's hairlines vanished when shrunk into the half-size colour map, and larger stamps did not save them, so V7 uses the bold one.
- `scripts/ink_stamps.py` slices the 16 cells, crops each mark to its alpha, rotates and scales it, and composites it on the E4 heightmap:
  - 163 upright peak marks on summits above 180;
  - 605 crest marks on ridge lines above 135;
  - 1,881 hachures rotated downslope on slopes steeper than 2 units per px.
  The composite is shrunk to the colour map's size and laid over the colour with strength 0.95 (`relief_colormap.py E4B --no-clean --ink E4`, after the 0.45 bake).
- Measured on the V7 colour map: the peak and crest marks read along the Wall and across the south-east, and the old colour map's ghost ridges still show beside the Wall.
- Boot overlays `overlay_V6t`, `V6d`, `V7t` and `V7d` carry the proposed lighting defines; t adds the test-only no night and no realm fill, d only no night. The preflight passed for all four.
- `scripts/run_look.sh` (copy of `C:\zmap\relief\run_look.sh`) runs the four boots in one slot hold with the measured-landing steps; `BOOTS` can shorten the list.

### R5. The cloud wall and its test in the same look, summits only, V9 kept as a spare (22 November 2026)

- The lead accepted the ink atlas and asked for peak marks on the true summits only. `ink_stamps.py` now keeps a summit only when it is above 200, stands 20 above the mean of the 81 px around it, and is 100 map px from the next. That gives 68 peak marks over the map, against 163 before. With the space they left, there are 772 crest marks and 2,637 hachures.
- The provenance of both atlases is in `art/source/provenance.jsonl` (commit f68e0ad19, only these two lines, written through a temporary index).
- Worker 10's `wall_rules.py` and `cloud_wall.py` ran for E4A and E4B: 105 wall states, no breaches. The cloud is built over V7's own colour map (`colormap_E4B.dds`) and over the edge band's for V6.
- `build_overlay.py` puts the cloud's stand-in index over the ground taken from overlay_E4 too, so `GROUND_FROM` no longer hides the cloud.
- `capture_E/commands4.py --wall` writes `cmds_V7d`. It is the same first 18 steps (the five places), followed by worker 10's eight wall-test steps (`docs/plans/map_frame/scripts/wall_test_steps.py`, imported read-only) in place of the far frames, because they end at the ceiling.
- `run_look.sh` runs each boot with its own steps when `cmds_<boot>` exists. Before taking the slot it rebuilds the boot manifests and runs the preflight, because other lanes keep committing non-game files, and a stale game file stops it.
- V9 is rebuilt as a spare (`overlay_V9`, `V9t`, `V9d`, preflight passed) and is not run. It was built without `GROUND_FROM`, so its rivers and ground classes are the edge band's, not E4's.
- Frame 7 (worker 10: the band strips and the ZIN title, `docs/plans/map_frame/README.md` section 8, commit 67cfe56ea) is merged into `overlay_V6` and `overlay_V7` with `frame_build.py --merge` (12 files). `boot_overlays.py` now starts from the base overlay's content.json, so the merged entries reach the boots. The preflight passed again.
- The V6 daylight boot (`cmds_V6d`, `commands4.py --frame`) adds five frame steps after its far frames. The camera is dragged past the north or south edge at middle zoom, where it stops against the edge, so each edge frame starts from a known row. The frames are: far over the north edge at the title, middle on the north strip, middle on the south strip, far over the south edge, and middle on the south strip across the wrap line.
- The first run is the daylight boots only (`BOOTS="V6d V7d"`, the coordinator's order); V6t and V7t come in a later turn.
- The lead moved frame 7 out of the daylight boots: a new mesh must not risk the two boots the owner judges the relief by. `overlay_V6` and `overlay_V7` are rebuilt without it. `boot_overlays.py` merges frame 7 into the terrain-readable boots only (`--no-frame` leaves it out), and the five edge frames are in `cmds_V6t` and `cmds_V7t`. V6d runs `cmds_Q`, and V7d runs `cmds_V7d` with the wall test. The preflight passed for all four boots, with no frame file in V6d or V7d.

### P3. Daylight game look of V6 and V7 (22 November 2026, 13:35 to 14:04, no captures)

`BOOTS="V6d V7d" scripts/run_look.sh`, on the coordinator's word passed by the lead. Its pre-slot refresh and preflight passed.
- V6d synced, booted at 13:38 and crashed with SIGSEGV while executing history (`profile/crashes/hoi4_20261122_113837`). Its error.log has 1,587 lines against E4's 533.
- The cause is in the log. All 105 cloud wall state files (worker 10's `wall_rules.py`) begin with a UTF-8 BOM, and the game's state parser rejects them: 108 lines of `Unexpected token: ﻿state, near line: 1`, then 105 "Definition for state id ... is either missing or invalid" and "Missing State ID" lines for states 2339 to 2445. The tree's own state files have no BOM.
- drive.sh's closing sync (the tree's own manifest) then refused: `art/source/provenance.jsonl` no longer matches the 09:39 content build, because other lanes keep appending to it. So the Linux copy kept V6d's files.
- V7d's sync refused ("Edited private file", the leftover wall state), so no game started.
- The slot, the game lock and the cache were released by the EXIT trap.
- `scripts/preflight_overlay.py` now fails on any served history/states file that starts with a BOM (check 4). It finds the 105 in V6d and none in the E4 look.
- Before a rerun: worker 10's wall states must be written without a BOM, and the tree's manifest must match provenance.jsonl again (a content build) so the copy can be restored.
- The lead's ruling after P3: one new thing per look. V6 and V7 are rebuilt for relief only (`NO_WALL=1`: no wall or cloud layers, the heightmaps as E4A and E4B, the edge band's 117 states). V7d runs `cmds_Q` without the wall test, which gets its own boot later. Frame 7 stays in the terrain-readable boots. The preflight passed for all four (no BOM in any served state file).
- Worker 10 fixed the wall states (c62ef177a: no BOM, a breach check against one, the output folder cleared on every run).
- `run_look.sh` now restores the Linux copy with the tree's own sync (`zin-live.sh sync`) as its first step under the slot, and stops if that refuses. The run waits for the lead's ZIN content build, which brings the tree's manifest back in line with provenance.jsonl.

### P4. Daylight game look of V7, and V6's two failed boots (22 November 2026, after the integration apply dbb335478)

- The apply moved the tree's manifest, so `scripts/rebase_manifests.py` rebased `overlay_V6` and `overlay_V7` on it (the overlay's own files' hashes kept). The apply touched no map or state file under the overlays; only `localisation/replace/world_l_english.yml` moved in the world manifest.
- The Linux copy first had to be repaired, all under a pool slot. Its manifest still named the crashed run's overlay hashes, while its files already held the tree's bytes: 974 paths, each checked against `git show HEAD`. After that, aborted syncs left 9 copied files without a manifest update. The tree's `art/source/provenance.jsonl` had moved on from the build's bytes (8c4b285d6), which other lanes keep committing to. The scratch helpers `C:\zmap\relief\fix_copy_manifest.py` and `preplace.py` (settle, list, write) set an entry only where the bytes in the copy match HEAD or the applied manifest exactly. The sync then passed: 19,656 managed files.
- `zin-live.sh sync` writes the copy's manifest only at its end, so an aborted sync leaves "Edited private file" for the next one.
- `scripts/boot_overlays.py` now serves the build's own bytes of a stale non-game path (found in its git history by the manifest's hash) instead of taking the tree's newer hash. A refreshed provenance had made V6d's closing sync stop on "Stale source" and leave the copy dirty.
- V6d, first boot: all 24 steps were captured, but a second right-click on the bare map opened the Diplomacy panel over the left third of every frame. In the integration build, a right-click on the map opens Diplomacy. `capture_E/commands4.py` now right-clicks the message once, on the first step only.
- V6d, second boot: no frames. The drive folder still held the first boot's `d00.png` and `done-1` to `done-24`, so the step loop pushed steps 1 to 8 before drive.sh had cleared it. Step 9 then waited 40 minutes for a frame that never came, holding a slot and a 9 GB WSL VM. `scripts/run_look.sh` now starts each boot in an empty folder. It gives the game 30 minutes to boot (`BOOTWAIT`, since one boot under memory pressure took 25) and each step 3 minutes (`STEPWAIT`). A miss or a dead game ends the whole run at once, and the EXIT trap quits the game, drops the cache and releases the slot.
- V7d booted and captured all 24 steps. Its closing sync passed, and vmmemWSL was 1.75 GB afterwards.
- error.log has 421 lines against E4's 533 (the E4 look ran on the build before the apply). 420 of them are the integration build's `common/collections/zin_regions.txt` lines 116 and 125 ("controller: invalid"); the other is "Duplicate of building_supply_node". The relief overlay adds no line of its own.
- Its boot showed two event messages, and the single right-click closed one: "Word from Gunwyn" stays at the right side of every V7d frame. The E4 look's frames also carry one message.
- Sheets (E4 today above V7, the same steps), all rendered, not judged: `pictures/V_V7_far.jpg`, `V_V7_wall.jpg`, `V_V7_kingson.jpg`, `V_V7_lowland.jpg`, `V_V7_south_east.jpg`, `V_V7_sun_isles.jpg` (`scripts/sheets_V.py`).
- Rendered at mid zoom: V7's slopes read as darker shade bands on the north-west lit ground (clearest on the south-east slope, d13). The ghost ranges of today's colour map are gone from the cleaned land. Realm colours and borders read as before.
- Rendered at near zoom, full size: the ink stamps do not read as strokes. Hachures and crests show only as a soft mottle in the shading, and no peak mark is legible in the near frames (d5, d8, d14). Shrinking the atlas into the half-size colour map (2560 by 1280 for a 5120 by 2560 map) leaves each stamp a few texels wide.
- V6d was shot on 23 November after the integration apply 5ce2aeac5 (section P5).
- Ink needs a carrier other than the colour map: this near-zoom finding is the reason. The colour map is drawn at half the map's resolution and blended at overlay strength 0.75, so stamps sized to read at 12 to 24 screen px shrink to a few texels and blur into the shading. Ink that should read as strokes needs a texture drawn at screen scale over the terrain, for example a map-object or decal layer, or a detail texture of its own. Which engine layer can carry it is not measured yet.
- The event messages at the start come as a stack. The box has no button of its own: each right-click on it removes one message, and the silver spikes at its left count the stack (four at V7d's start, three after one right-click). From V6d on, `scripts/run_look.sh` dismisses one message per step before step 1, and checks each newest frame with `capture_E/dismiss_count.py` (the box's empty lower part reads mean 24 and std 7; frames without it read mean 52 or more). It stops after 15. Those frames are kept as `pre-dK.png`, and the look's own frames keep their numbers d1 to d24. No step of `commands4.py` right-clicks any more.
- Slot rule (owner answer 151, 23 November 2026): a waiting or running look is stopped only through its own PID. `scripts/run_look.sh` writes its PID and take text to `C:\zmap\relief\run_look.pid` at start, and `scripts/stop_look.sh` stops that PID and its process tree. It sends TERM to the script first so its trap releases what it holds, then confirms that no slot hold carries the run's text. Never stop slot takes by a pattern: on 23 November a pattern kill of `heavy-slot.sh take` ended eight other lanes' waiting takes. ZIN's own takes start with `zin-lane:` (the pool keeps one slot for them), so the V6d re-run takes as `TXT="zin-lane: V6d relief look"`.

### P5. Daylight game look of V6 (23 November 2026, after the integration apply 5ce2aeac5)

- Two false starts before the game. The first stopped at `boot_overlays.py`: the overlays' manifests predated the apply (`common/ai_faction_theaters/zin_theaters.txt` stale), so `scripts/rebase_manifests.py V6 V7` rebased them; outside the overlay the apply moved only `localisation/replace/world_l_english.yml`, no map or state file. The second took the slot, and its restore sync refused on "Stale source: art/source/provenance.jsonl", which other lanes had committed past the build.
- Root fix: `scripts/fill_pre.py` finds the applied build's own bytes of each such path in git history (by the tree manifest's hash), and `scripts/preplace.py` puts them in the copy and its manifest before the sync. `scripts/run_look.sh` runs both inside its `restore()` before the first boot.
- The third start booted. Four stacked messages were dismissed one at a time, and steps 1 to 23 were captured; step 23 (the wrap-line zoom-out) took longer than the 3-minute step wait, so the run stopped there and its trap quit the game, dropped the cache and released the slot. Step 24 is only a zoom reset. The step wait is now 5 minutes.
- Because the game had not quit when drive.sh's closing sync ran, that sync refused and the copy kept the overlay. `scripts/restore_copy.sh` put it back (19,679 managed files, 973 written), and `run_look.sh` now runs `restore()` again in its EXIT trap after the game has quit.
- After the run, `drop-cache.sh` removed 110 dead Steam shared-memory files once the WSL Steam client had exited, and vmmemWSL measured 2.2 GB. No root cache drop was needed.
- error.log has 1 line ("Duplicate of building_supply_node"). The 420 `zin_regions.txt` lines of the V7d look are gone in this build, so V6's count and V7's count are not comparable.
- No V6 frame shows the message box or the Diplomacy panel (`capture_E/dismiss_count.py`: d1 to d19 read "box no"). Several V6 frames carry a hover tooltip where the cursor rests (d1, d7, d8, d14); V7's frames carry the "Word from Gunwyn" box instead. Both are capture artefacts, not part of the look.
- Sheets (E4 today, V7 and V6, the same steps), rendered, not judged: `pictures/V_V7_V6_far.jpg`, `V_V7_V6_wall.jpg`, `V_V7_V6_kingson.jpg`, `V_V7_V6_lowland.jpg`, `V_V7_V6_south_east.jpg`, `V_V7_V6_sun_isles.jpg` (`scripts/sheets_V.py V7d V6d`). They go to the lead for the owner's pick between V6 and V7.

### P6. Anchored reshoot of V6d and V7d (23 and 24 November 2026, three holds, no sheets yet)

The lead asked for every sheet to start from an absolute camera, because on 1.20 a lost step shifted every later frame.
The anchor is the Find window's "go to capital" button (`capture_E/commands4.py --anchored`).
- Hold 1 (24 November, 02:42): the window works (ctrl+f opens it, the button moves the camera, Escape closes it), but the anchored camera is not step 3's: d4's map lies 20 px left of and 114 px below d3's. The run stopped as planned. Every frame also carried a stack of four messages in a wide style that `dismiss_count.py` did not see. Frames: `C:\zmap\relief\anchor_fail_24nov\`.
- Offline fixes (commit a7e4d9dc0): `dismiss_count.py` finds the wide stack and gives the right-click point (`capture_E/prove_boxes.py`: 51 frames with a box read yes, 124 clean frames read no). `measure_anchor.py` measures the first anchor against d3 and every place is dragged from the go-to-capital camera (3350, 1315).
- Hold 2 (24 November, 06:11): four right-clicks cleared the stack and every later frame was clean. The first anchor measured -21, 121 against the expected -20, 114 (tolerance 8). The second anchor repeated the first only within a few px (four sends: 0,-1 / -1,-6 / 0,-5 / -1,-1), so the exact-equality test stopped the run at step 7.
- The lead then accepted later anchors within 8 px of the first, and asked for each V6/V7 pair to be aligned by its measured offset.
- `capture_E/align_pair.py` fits the V6 frame onto the V7 frame by a scale and a shift (nine local shifts, least squares), resamples it once and crops both to their overlap inside the map view (x 0 to 1480, y 180 to 900, clear of the top bar and the right-hand buttons). Measured on 24 November: one boot's anchor re-sends fitted within 0 to 1 px (zoom differences up to 0.29 %), and tonight's V6d against 23 November's V7d fitted within 0 px at step 1 and 1 px at step 3 (V6 scaled -1.05 %, shifted 0, -16 px).
- A mean grey difference near zero is not reachable even for two captures of one scene (2.8 to 7.1 after alignment, from sub-pixel offsets on the textured map), so each sheet states its pair's scale, shift and fit instead, and `sheets_V.py` refuses a pair whose fit is worse than 1 px.
- Clean-up on 27 November 2026 (the lead): the scratch copy went from 2.5 to 1.5 GB. Candidates A to D, the plain candidate and their relief fields, the overlays E, E4c, P_c, P_d and V9 (with V9d and V9t), the V9 colour map and the E, E2, E3, Pc, Pd and 23 November V7d frames were removed; their evidence is in the sheets under `pictures/` and in this file. The two 23 November V7d frames of the alignment proof are kept as `C:\zmap\relief\proof_frames_24nov\`. Kept: E, E4, E4A and E4B, the overlays E3 (the preflight's reference), E4, E4d, E4t, V6 and V7 with their boot overlays, the E4 look frames and the V6d frames of 24 November.

### F. Small relief features from a list (owner answer 244, 27 November 2026)

The owner wants the small terrain of his original map: short ridges and hill lines that wall in small realms, small ranges between valleys, landmark peaks and small isles and chains. The world-build lane surveys his map and writes the list; `scripts/relief_features.py <features.json>` lays it over the amplified pilot heightmap and makes the four relief layers as `scripts/pilot_relief.py` does (its colour-map step is now the shared function `colormaps`, and a rerun reproduced every delivered hash).
- The format, the height scale and each kind's shape are in the script's docstring.
- Test list (not delivered): one ridge, one peak, one isle and one chain at test positions. The first run raised 13,421 px for a 16 px wide ridge, because the smoothed ground under a feature can sit above a hollow next to it; the lift now fades in over the feature's outer edge (2,131 px). The first peak read as a noisy blob and the first coasts left single-pixel specks; the peak now has a summit and five to eight radial spurs, and isles have no speck under 6 px and no hole.
- Rivers are not rerouted; the report lists river pixels a feature lifts by more than 6 (the test ridge: 16).

### W. Middle Lands winters (the defines lane's proposal, approved by the lead, 27 November 2026)

`scripts/climate_winter.py` post-processes the 23 Middle Lands region files of `C:\zmap\relief\weather` (computed on relief D, whose heightmap went in the clean-up) into `C:\zmap\relief\weather_ml\`; the full set of 844 with those 23 replaced is `C:\zmap\relief\world\weather\` for the world build, and `weather_ml.json` has the table.
- Dec to Feb midpoints went from +5.6..+17.5 to -5.0..+9.0 C, Nov and Mar from +7.8..+19.2 to -1.0..+13.0, April to October byte-for-byte unchanged; the text outside the weather blocks is unchanged.
- Matching the colder months with the base game first gave the cold northern lowlands 0.2 to 0.3 snow and blizzard up to 0.085 (Polish and Baltic months), so snow is fitted into the approved bands by the region's upland share on E4A (land at height 115 or more; definition.csv marks almost none of the Middle Lands as hills): lowland Dec to Feb snow at most 0.08 with no blizzard, fully upland (Southwestern Middle Lands, 0.63) 0.18 with blizzard 0.02, Nov and Mar 0.02 to 0.04. Snow taken off became light rain up to 0.25. The warm south keeps no snow by the +2 C rule (Southeastern 0.05, Southwestern II 0.01, the far south 0).
- The same change in the model (the defines lane's follow-up, so the world build can rerun climate on its new regions): `climate.py` gained a winter term for the cold half of the year in the middle rows (rows 900 to 1800, fading over 400 px), stronger inland, on the continents only (islands and coasts stay maritime) and only for the geography groups in `CLIMATE_WINTER_GROUPS` (default `middle_lands`). Snow the term adds is held to the light-frost band, snow a region already had is kept; upland by height 115+, within 40 px of ground at 170+ (under the Wall) or owned by Konori or Hunhun (the downs). Measured on E4A, every region's file in `C:\zmap\relief\world\weather_model\` (report `weather_model_report.txt`):
  - Middle Lands Dec to Feb +5.6..+17.5 (mean +10.3) to -3.5..+14.3 (mean +2.7), Nov and Mar to +2.6..+17.0, April to October unchanged; the downs of Konori 0.14 and 0.16 snow, Hunhun's Southern Middle Lands 0.21, the warm coastal far south frost-free.
  - Central Mainland: four regions with Middle Lands land changed (Dec to Feb mean +12.8 to +11.9); Western Mainland unchanged.
  - Not applied, for the lead: run on every group, the term cooled the inland East Lands and Magical Lands by up to 14 C and the West Lands by up to 9.5 C, against the frame's "mild north" (East Lands, the owner's words), "temperate to warm" (Magical Lands) and "mild and warm south" (West Lands).

### X. The map edge strip removed (owner, 27 November 2026: "why do i still see this btw? fix this")

The mod closes the wrapping seam with a strip of impassable states down both side edges (every row land, about 39 px wide, up to 74; 105 states within 120 px of an edge); no other land reaches column 0 or 5119. The edge band (section E) only faded the strip, and read as a pale cyan stripe. `scripts/edge_clean.py` turns the strip into open sea on the pilot heightmap and gives the realms a natural coast where they met it: the coast meanders on both sides of the old straight line, growing up to 30 px into the old strip in places and cut back in others (smoothed with a radius-3 disk, islets under 150 px near the old strip removed, land eased to the shore over 10 px). Both variants have the seam columns sea on every row:
- `C:\zmap\relief\world\edge_clean\` (cut up to 12 px): 199,256 strip px to sea, 2,609 realm px cut, 10,628 px grown; the east coast still reads nearly straight over about 700 px.
- `C:\zmap\relief\world\edge_clean_bays\` (`EDGE_CUT=45`, cut up to 45 px): 9,837 realm px cut and 10,628 grown, so the realms keep about as much land; the coasts carry bays and read far less straight.
Each holds the heightmap, the world normal, both colour maps (the strip's parchment tone filled from the nearest sea colour) and `removed.png`. Picture: `C:\zmap\relief\world\edge_clean_compare.jpg` (today, gentle, bays; the seam in the middle of each panel).
