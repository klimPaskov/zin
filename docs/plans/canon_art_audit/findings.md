# Canon art audit: shipped pictures that contradict the established look

Audit of 9 November 2026, asked for by the owner after the Velkhar super-event pictures ("okay, look for more of these inconsistencies", K104).
Read-only: no art, canon or wiring was changed.
The lead routes the fixes and puts the canon questions to the owner.

**Disposition:** queued for the lead. Each row carries its fix route; section 9 lists the owner questions.

## 1. Scope, method and limits

- **Canon gathered:** the vault Appearance sections and established text (`docs/lore/vault/03 - Figures/`, `04 - Peoples/`, `08 - Artifacts/`), Names and Retcons, decisions K1 to K104, `portrait_anatomy.json`, the realm signs (`tools/content/data/world/history/*.json`, `heraldry_additions.json`) and the owner-chosen design references in `art/source/design_refs/`. The working canon sheet is in the session notes folder (`canon_art_audit_canon_sheet.md`).
- **Pictures checked: 2,147.**
  - 31 super-event pictures.
  - 163 event and news pictures.
  - 24 loading screens, 4 menu backdrops and 1 bookmark.
  - 135 Chronicle plates.
  - 976 portraits (10 lore, 40 people, 629 pool, 296 additions).
  - 294 flags.
  - 519 icons (175 focus, 146 idea pictures, 171 decision, 27 achievement).
- **How they were viewed:**
  - Story pictures and lore portraits were viewed from their source PNGs, beside their design references.
  - Portraits and flags were viewed on labelled contact sheets at shipped size or 2x, with zooms where in doubt.
  - Small icons were viewed on sheets.
  - Every row below was seen in the picture itself, not taken from the prompt.
- **Five worst rows re-checked by the auditor at full size:** `load_8`, `zin_se_the_cliff`, `glo_given`, `beat_lorien_gift`, `beat_golbran`, plus the Einar/Varner/Golbran wiring in `common/characters/zin_einar.txt`. All hold.
- **Limits:**
  - Decision icons (32 px) and idea pictures (64 px) were judged at sheet size only.
  - Rows marked *(unsure)* are judgement calls.
  - There is no design-reference file for Aurevan A, Lorien v3 B, Luisa D or Bastian v2 B, so those were judged against the canon text only.
  - Most event "beat" pictures have no generation prompt in `art/source/provenance.jsonl`, which is a provenance gap.
  - 3D unit and landmark textures were not in scope.
- **Severity scale:** **look** means wrong figure or look; **detail** means wrong detail. Fine pictures are counted, not listed.

## 2. Totals

| Group | Checked | Fine | Wrong look | Wrong detail |
| --- | --- | --- | --- | --- |
| Super events, news, loading, menu, bookmark | 99 | 76 | 6 | 17 |
| Event pictures (`zin_evt_*`) | 124 | 80 | 6 | 38 (about 20 firm) |
| Chronicle plates | 135 | 123 | 2 | 10 (4 firm) |
| Portraits | 976 | about 910 | about 20 individual, plus K103 counts (section 7) | about 16 |
| Flags | 294 | 258 | 5 | 31 |
| Icons | 519 | about 507 | 0 | 4 firm, about 8 owner questions |

## 3. Velkhar (for the session redrawing him)

The three super-event pictures already known (`zin_se_velkhar_marches`, `zin_se_velkhar_broken`, `zin_se_ending_children_of_velkhar`) are confirmed in the superseded K37/K39 look. `zin_se_ending_children_of_velkhar` also has tattered purple banners across Parim and green rim-light, which the redraw must remove too.

Further Velkhar pictures found:

| Picture | What it shows | Severity | Route |
| --- | --- | --- | --- |
| `gfx/leaders/zin/lore/zin_velkhar.dds` | K81 look: short wand with a coal tip, no crown, no staff (K104 wants a crown and a black-bone staff with one red gem) | look | redraw (K104 names the portrait; confirm the Velkhar session has it) |
| `gfx/event_pictures/zin/zin_evt_velkhar_broken.dds` | A colossal iron-plated knight collapsing into rubble; source still named `volgan_broken.png` | look | redraw |
| `gfx/event_pictures/zin/zin_news_velkhar_broken.dds` | The same giant empty plate-armour knight shattering; Velkhar has no armoured body | look | redraw (owner question if an armoured "manifested body" is wanted) |
| `zin_se_nafeher_falls` | Purple storm with a green whirl over his throne hall, crimson-purple banners | detail | redraw sky and banners |
| `zin_se_black_compact` | His grave-warriors in purple and ember gear with green grave-lanterns | detail | redraw or regrade |
| Chronicle `velkhar`, `velkhar_comes`, `velkhar_marches`, `return_of_velkhar`, `breaking_velkhar` (`rename-k81-*`) | Storm-only scenes with no figure and no old palette | fine | a redraw may add his canon figure, but nothing on them is wrong |

## 4. Tier 1: seen in every session (leaders, flags, menu, loading screens)

### 4.1 Named characters and their portraits

| Picture or wiring | Canon line | What contradicts it | Severity | Route |
| --- | --- | --- | --- | --- |
| `common/characters/zin_einar.txt`: `zin_einar`, `zin_einar_companion_1`, `zin_einar_companion_2` | Einar v4 D: black hair, glowing blue eyes, light-blue armour and helmet (K39, K43) | All three wear `GFX_zin_portrait_men_male_1`, a generic man; no Einar portrait exists (ref `design_refs/einar_v4_d.png` does) | look | redraw an Einar portrait, then rewire |
| same file: `zin_golbran` (recruited in `history/countries/MAG - Magical Forest.txt`) | Golbran is a small magical creature, never a human (K41, K44) | Wired to `men_male_1`; `GFX_zin_portrait_zin_golbran` (`lore/zin_golbran.dds`) exists and is unused | look | rewire |
| same file: `zin_varner` | Varner is an old man and a wizard (K40, K43) | Wired to `men_male_1`, a middle-aged man; `lore/zin_varner.dds` is unused | look | rewire |
| `gfx/leaders/zin/lore/zin_aurevan.dds` | Aurevan A: a radiant white-and-gold god-king (K43, K40) | Black hair, black and crimson collar, ember-red eyes, a crack on the temple (the old prompt forbade a white robe) | look | canon question (no A reference file), then redraw |
| `gfx/leaders/zin/lore/zin_bastian.dds` | An older man dressed as a wizard (K17, K43 v2 B) | Bald man in a collar with chain and a brass instrument; no wizard dress (the prompt forbade it) | detail *(unsure)* | redraw if v2 B wears a robe |
| `gfx/leaders/zin/lore/zin_varner.dds` | `varner_a`: wizard robe and staff | Tight face crop loses the staff and the robe | detail | re-crop |
| `gfx/leaders/zin/lore/zin_golbran.dds` | K44 v6 B: on a rock inside a pale blue sphere | About 75% rock, almost no sphere | detail | re-crop; colour is a canon question (section 9) |

These match their references: `AEN_zin_ruler` (Golden King C), `NET_zin_ruler` (King of Demons v4 A, though the crop loses the tail and most of the wings), `zin_kusven`, `zin_lorien` and `zin_luisa`.

### 4.2 Realms whose people changed (K79, K86): flags, leaders and the Chronicle

None of the five changes has been applied upstream. `tools/content/data/world/roster.json` still lists the old people, so the flags, leader portraits and Chronicle all follow the old roster. The fix starts in the roster (plan `docs/plans/owner_review_20261105/roster_rebalance.md`), then the art is redone.

| Realm | Required | Flag now | Leaders now |
| --- | --- | --- | --- |
| Goldoroth (GOL) | men under a dark king of the First Men (K79) | "Crown of Broken Blades", the orc Volcano Clans' sign | all 10 characters orcs, ruler `orcs_volcano_clans_male_1` |
| Portogalor (POT) | orcs | keel-up hull of the old men's fleet | all 7 `men_ice_clans` men |
| Orewele (ORW) | dwarf goblins | orange eight-lobed "bog-iron bloom", not the sign "Falling Fire"; reads as a cross-like flower | ruler and 6 others men, 1 dwarf |
| Kamu Lamo (KAM) | goblins | three stacked waves, neither the sign (a hand in red ochre) nor goblin | all 7 `men_southern_islanders` |
| Kea (KEA) | small folk | terraced rock, a landscape device (K65); sign is a forked water-channel | all 7 `men_southern_islanders` |

Two more realms are tied to this:
- **Chronicle `goldoroth_rises`:** horned orcs march under the "orc war-banners" of its prompt, and the Chronicle text (`tools/content/data/chronicle/entries/fourth_age.json`) still says orc warlords united Goldoroth. Canon question: confirm K79 applies to the Chronicle.
- **Zol's realm (ZOL), now Umbravel (K85):** the flag is a snapped straight bar, not the sign (broken concentric rings open on one side), and the realm is still named "Zol's Mistake". Redraw the flag and rename the realm.

### 4.3 Flags whose device is not the realm's sign (K68)

**Root cause:** the K68 flags were generated from the `heraldry.json` `countries[].blazon`, not from the `sign` in `tools/content/data/world/history/*.json`. The AEN prompt in provenance quotes the blazon. For the realms below, the blazon device is neither the sign nor anything in the roots. Regenerate the blazons from the signs before redrawing.

All rows are wrong details to redraw:

| Tag | Sign | Flag shows |
| --- | --- | --- |
| SFT | black ship's hull, keel up | sturgeon |
| HER | great iron key | upright sword |
| NOL | ditching spade | hare |
| BRR | shuttered lantern | crown of bent iron |
| KER | double crown of two circlets | open gold torc |
| MUS | pedlar's pack-frame with salt-bag | magpie |
| KRA | broken tally-stick | crossbow |
| BRU | iron fire-pot | badger |
| SAO | book weighted with an ingot | carp |
| VRN | black lantern with white light | hawk |
| KRS | sealed water jar | trout |
| AZA | split tally-stick halves | tortoise |
| YON | cane fish-trap | spider |
| ORA | signal horn | gull |
| LEN | glass-blower's pipe | gannet |
| ANE | Court-Boat of Enliras | swan |
| PLO | black glass ploughshare | salamander |
| OST | cedar lantern | conifer |
| PLL | three keys on a ring | hound |
| DUN | the Turned Sail | crown of bone charms |
| NET | the King's seal, a five-pointed figure in a ring of fire (K26 allows it) | smoke plume over a cone |
| CRG | rolled letter under an unbroken seal | plain gold lozenge |
| MOO | crooked path-stake in marsh, on dark green | straight bar on red |
| ERC | diadem turned upside down | upright crown |
| ORH | white steering-oar | seated woman with a sunburst, a shaded scene (K65) |
| BLO | raven (roots) | spread eagle (the prompt banned eagles) |
| OLE | sea-kestrel hovering | eagle-like bird *(unsure)* |
| YAV | shed dragon scale over three spurs | beech leaf, nearly DNL's |
| RHA | (K53: nothing like a real flag) | red band between white bands, like Austria *(unsure)* |

Canon questions:
- **CUR:** the sign is a cord tied in one black knot, but the flag drops the knot to obey a knot ban.
- **SRR:** the sign text says scales, its `adapted` note forbids weighing scales, and the flag shows justice scales.

**Confusable pairs:**
- KUN and DUN: cream five-point crown on dark brown.
- HOO and HAP: grey cairn on green.
- DRN and SAE: white antlers on dark green.
- HER and SNT: gold sword on dark.
- PAZ and EEK: blue sword on white.

### 4.4 Menu and loading screens

| Picture | Canon line | What contradicts it | Severity | Route |
| --- | --- | --- | --- | --- |
| `gfx/loadingscreens/zin_menu_wall.dds` (main menu) | Great Wall of Aenor is a natural mountain range, no built wall (K2) | A massive built stone wall with a gate tower; the prompt asked for one | detail | redraw: the Gigantic Mountains with a guarded pass |
| `gfx/loadingscreens/load_8.dds` | K2 | A crenellated curtain wall with towers runs over the hills to the horizon; the prompt asked for "a massive grey stone wall" | detail | redraw, as above |
| `gfx/loadingscreens/load_6.dds` | Giants are primeval: craggy stone-like hide and moss, over 10 m, scale shown (K54, K57) | Hairy, fur-clad big men about two to three times a shepherd's height | look | redraw |
| `gfx/loadingscreens/load_19.dds` | Elves never dark-skinned (K54); Sunhot elves over 3 m | Brown-bronze skin (the prompt asked for bronze); only about 1.4 times human height | detail | canon question (Sunhot skin), redraw for scale |
| `gfx/loadingscreens/load_21.dds` | K79: Goldoroth is no longer an orc realm | An orc and goblin smith city on a volcano | detail *(unsure)* | canon question: where do the Volcano Clans live now? |

## 5. Tier 2: super events (full screen, shown on the age's great moments)

| Picture | Canon line | What contradicts it | Severity | Route |
| --- | --- | --- | --- | --- |
| `zin_se_the_cliff` | Afrit's true form: the owner's winged demon with a big nose, hands together (K44, `afrit_true_v3_c`), a scrawny figure | A tall muscular horned devil with a tail, generic King-of-Demons type | look | redraw |
| `zin_se_afrit_dead` | same | A huge prone dragon-like beast with a beak-snout | detail *(unsure)* | redraw |
| `zin_se_ending_ashen_throne` | same; Aurevan's public form | The shadow is a full horned red demon with no big nose | detail | redraw |
| `zin_se_deliverer_crowned`, `zin_se_king_of_the_east`, `zin_se_name_of_the_deliverer` (mural), `zin_se_ending_ashen_throne` | Aurevan A, radiant white and gold (K43); nothing that reads as real-world religious iconography (K38) | Aurevan reads as a long-haired bearded Christ figure, with censers and a radiance behind the head that reads as a halo | detail | canon question, then redraw or accept |
| `zin_se_lorien_falls` | Lorien withered, with extremely bright yellow glowing eyes (K43, K44 v3 B) | Middle-aged smooth face, eyes not clearly glowing (`zin_se_heir_of_aen` draws him right) | detail | redraw the face |
| `zin_se_hall_of_horos` | Glo is a green crystal; Einar's armour is light blue | Einar holds a white-blue crystal and wears dark blue-grey armour; the hall is bright, not dark | detail | redraw |
| `zin_se_ending_lost_cause` | Einar in light-blue armour (K39) | Plain silver-grey steel with a dark blue cloak | detail | redraw or recolour |
| `zin_se_western_crossing` and `zin_news_western_crossing` | The event: a host crossing a wide river to a lake city | The super event shows longships at sea, the news picture an age-of-sail galleon fleet; neither matches the event or each other | detail | redraw (the news picture at least) |

These are fine:
- Kusven in `zin_se_kusven_forth`.
- Varner in `zin_se_varner_falls`.
- Lorien and Einar in `zin_se_heir_of_aen`.
- Zol's dead as armoured skeletons in `zin_se_black_north_marches` and `zin_se_mirolon_falls`.
- No Zol is shown in any war picture.

## 6. Tier 3: story events and news (the Einar and Afrit chains)

| Picture | Canon line | What contradicts it | Severity | Route |
| --- | --- | --- | --- | --- |
| `zin_evt_glo_given` | Horos: enormous, thorn-branching helm, glowing blue eyes, blue sword (vault Horos.md; `horos_v3_c`) | A human-sized plain plate knight in a closed great-helm, no thorns, eyes or sword (the dust and green light are right) | look | redraw |
| `zin_evt_beat_lorien_gift`, `_b` (events `zin_einar.52`, `.54`, `.160`, `.161`) | Lorien is the ancient king of the Gala elves, withered, with glowing yellow eyes and a golden-white robe | A young long-haired woman in grey-green at a mirror pool, a close echo of the Galadriel mirror scene, against the no-LOTR rule | look | redraw |
| `zin_evt_beat_golbran`, `_b` (events `.123` to `.127`) | Golbran, a small creature (K41, K44) | An old bearded wizard (Varner) beside Einar; there is no Golbran, and Varner is dead by `.97` | look | redraw |
| `zin_evt_beat_forest_bearer_b` (`.87` "Varner and Golbran") | Golbran present; Glo green | Only Varner and Einar; the lantern glows blue-white | detail | redraw |
| `zin_evt_beat_glo_bearer` (`.73`, `.163`) | Glo is green | Einar holds an amber-yellow crystal | detail | redraw |
| `zin_evt_beat_war_king_terms`, `_b` (`.33`, `.157`) | The blue sword is Horos's, given at Yeldenne (`.73`) | A glowing blue sword at the Grey Ford peace, long before Yeldenne | detail | redraw |
| `zin_evt_beat_landfall`, `_b` (`.70`, sword wrapped in sealskin) | same; Lorien's armour given at `.54` | Bare glowing blue sword before Yeldenne; no helmet or armour | detail | redraw |
| `zin_evt_beat_battles`, `_b` (`.100`, the blue sword through Velkhar) and `zin_news_beat_battles` | Einar in light-blue armour with the blue sword | A ragged man in fur with a plain blood-streaked steel sword | detail *(unsure for `.96`, `.98`)* | redraw |
| `zin_evt_beat_king_returns` (`.113` "he has one arm") | Einar loses an arm after the cliff | Both arms clearly visible | detail | redraw |
| `zin_evt_beat_impostor`, `_b` (`.82`, `.83`) | No borrowed emblems; Aurevan's radiant public form | Banners with a pale tree on a mountain (the Gondor white tree); the throned figure reads as Aen | detail | redraw |
| `zin_evt_beat_gala_stranger`, `_b` | The Gala court is classical white stone (`zin_evt_gala_court`) | Rivendell-style tracery arches, spires and waterfalls, which contradicts `gala_court` | detail | redraw |
| `zin_evt_beat_man_ice`, `_b` | One man found in the ice | One is a young long-haired man, the other an old heavily bearded man | detail | redraw to match |
| `zin_evt_beat_selen_shore`, `_b` | Luisa design D (K43); `.80` a man with a green light at his breast | Luisa blonde in one, dark-haired in the other; no green light | detail | redraw to match |
| `zin_evt_beat_crowns_zol` | Zol's dead are armoured skeletons (K57) | Ordinary living-looking men "stand again" | detail *(unsure)* | redraw |
| `zin_evt_beat_crown_laid_down` | No crosses (K53) | The crown hangs on a post with a crossbar that reads as a cross | detail | redraw (a table or stake) |
| `zin_evt_beat_seals`, `_b` (`.120` to `.122`, the palace of Parim) | Parim on its lake bluff | A colossal carved door in a snowy mountain gorge | detail *(unsure)* | redraw or reassign |
| `zin_evt_beat_impostor_chains_b` (`.166` "An Empty Cell") | the event text | The prisoner is still chained in the cell | detail | redraw or reassign |
| `zin_evt_beat_impostor_hunt` (`.84`) | Parim hunts the stranger | Einar rides at the head of the hunt | detail | redraw |
| `zin_evt_beat_lorien_north`, `_b` (`.61`, `.162`) | The captain is a tall man; the ship is iced to the masts | A young female elf at the stern; a clean ship | detail | redraw |
| `zin_evt_beat_veil_false_god` (`.78`) | Afrit cornered | Robed men with a chalice and censer; no Afrit | detail | redraw or reassign |

Owner questions on this tier, with an unsure severity:
- **Einar in fur and leather instead of the light-blue armour:** `zin_evt_beat_dragon_wings` and `zin_news_beat_dragon_wings` (the event also says three riders, one shown), `zin_evt_beat_raise_host`, and `zin_evt_beat_heir_struck` and `zin_evt_beat_parim_crown` (dark steel).
- **Both arms intact at the cliff:** `zin_evt_beat_cliff` and `_b`.
- **Lorien's look:** whether the youthful elf in `zin_evt_beat_crowns_shadow` is meant to be him.
- **Aurevan's look:** `zin_evt_beat_veil_unmasking` shows a red-and-gold man, not the radiant one.
- **Christian-looking chapels:** `zin_evt_beat_crowns_hermitage` and `zin_evt_hermitage`.
- **Wall-like fortifications:** palisades between the Mirolon towers in `zin_evt_beat_crowns_passes`.
- **Eastern dress:** East Asian dress in `zin_evt_beat_veil_houses`.

## 7. Tier 4: icons, Chronicle plates and pool portraits

### 7.1 Icons

| Picture | Canon line | What contradicts it | Severity | Route |
| --- | --- | --- | --- | --- |
| `gfx/interface/goals/zin/mine_cart.dds` | No trains, rails or railways (K100) | Ore cart on rails | detail | redraw |
| `gfx/achievements/zin_ach_sea_is_the_seal.dds`, `_grey`, `_not_eligible` | No crosses (K53) | Equal-armed four-lobed quatrefoil that reads as a cross | detail | redraw |
| `goals/zin/people_men.dds` | No real-world heraldry | Crown with a fleur-de-lis | detail (low) | redraw |
| `goals/zin/generic.dds` | same | Shield with a triquetra | detail (low) | redraw |

Canon question (K38: nothing that reads as real-world religious iconography):
- `goals/zin/confessional`: a confessional booth.
- `censer`: a thurible.
- `reliquary`: a gothic casket with saint niches.
- `hymn_choir`: a candlelit prayer book.
- `temple_parim`: a Pantheon dome.
- `gala_sun`: an Orthodox-looking monastery.

None of the icons draws a named figure, a human-shaped god or a built Great Wall.

### 7.2 Chronicle plates

| Picture | Canon line | What contradicts it | Severity | Route |
| --- | --- | --- | --- | --- |
| `gfx/interface/zin/chronicle/plates/great_wall.dds` | K2 (and its own entry, "no wall built by hands") | A crenellated wall with towers on a ridge; prompt `pictogram-gen-great_wall` asked for one | look | redraw |
| `.../golden_king.dds` | Golden King C: clean-shaven, dark curly hair, rounded face (`golden_king_c`) | A long grey beard; only the crown is right | look | redraw |
| `.../worshipdom.dds` | No Christian patterns (K53); the Worshipdom is a sun cult | A Romanesque church with a square bell tower | detail | redraw |
| `.../varners_unbinding.dds` | No crosses (K53) | Celtic ring-cross headstones | detail | redraw with plain stones |
| `.../stirring_of_zol.dds` | No crosses (K53) | A tall Celtic ring-cross on the headland | detail | redraw with a plain stone |
| `.../goldoroth_rises.dds` | K79 | Orcs march under orc war-banners (see 4.2) | detail | canon question |

These plates are low or unsure: `open_gates` (a sword-like cross emblem on the demon banners, K26), `cat_relics` (a cross-shaped hollow), `angels_demons` (the Netherborn read as small human soldiers), `dead_of_mistake` (no skulls visible), `aen` (the red lining of the cloak is barely visible) and `edran` (a spiked crown instead of design D's circlet).

### 7.3 Pool and addition portraits

**K103 (being redrawn elsewhere; counts only):** portraits that read as a man with another skin.

| People | Reads as men |
| --- | --- |
| Orcs | about 21 of 44 (all 7 `orcs_sea_orcs_*`, `orcs_male_1`, `orcs_female_1`, `orcs_volcano_clans_male_1`, `ruler_bau`) |
| Small folk | 7 of 7 (`small_folk_hearth_folk_*`) |
| Ulvkarn | about 5 of 10 (`pool_ulvkarn_2`, `_3`, `ruler_ulv`, `ruler_wul`) |
| Goblins | about 5 of 29, borderline (`goblins_goblin_warrens_male_3`, `goblins_grave_hosts_male_1`) |
| Dwarves | about 4 of 27 (`dwarves_wall_delvers_male_5`, `dwarves_west_delvers_male_1`) |
| Nyelith | 2 of 4 |
| Yeti | 1 of 21 (`yeti_female_2`) |
| Demons | 0 clear, 4 borderline (`demons_veshazel_court_male_*`) |

**Individual contradictions:**

| Picture | Canon line | What contradicts it | Severity | Route |
| --- | --- | --- | --- | --- |
| `gfx/leaders/zin/pools/yeti_yeti_clans_male_1`, `_3`, `_4`, `_5`, `_6` (and `_2`) | anatomy yeti: pale ash-white fur, not a black beast with red eyes | Dark fur, red (or amber) glowing eyes; only `_7` is white | look | redraw |
| `pool_rudthel_1`, `_2` (and `ruler_kau`, borderline) | anatomy rudthel: not a smooth Greys-style alien | Smooth pale bald alien heads | look | redraw |
| `additions/pool_nyelith_1`, `_2` (`_2` worn by `zin_filion_aenaer`) | anatomy nyelith: a blurred plain face, no clear sex | Clear living faces | look | redraw |
| `additions/ruler_brz`, `ruler_zaa` | anatomy kaar: a crude slab, not a knight | Visored helm, crown and plate armour; a gold mask in a helm | look | redraw |
| `pools/giants_cairn_giants_male_5`, `giants_ice_giants_male_2` | giants' scale shown in every picture (K54, K57) | No scale cue (the other 21 giant portraits have one) | detail *(unsure)* | redraw or add a cue |
| `pools/unknown_western_guilds_male_1` (`zin_corogon_gwilid`) | anatomy "unknown": no human face | A bearded human man | detail | canon question: which people? |
| `pool_chorwyn_2`, `pool_gwyrrith_1`, `pool_iselwen_3`, `pool_nuurlen_3`, `pool_rokas_people_2`, `mycids_mycid_rings_none_1` | no canon dress rule (gunpowder only, K19) | Modern suit and necktie on creature portraits | detail (low) | canon question |

**Women (K54, Q-104: about one character in a hundred, only canon women):**
- **Counts:** 49 of 976 portraits show women.
  - 20 of the 40 people portraits are women (two per people).
  - 11 pool portraits.
  - 18 addition portraits.
- **Ulazek, ushkaal and tzorrin:** `portrait_anatomy.json` defines these peoples as women, against the one-in-a-hundred rule.
- **Who wears them:** the seven canon women rulers are present. Eight other characters wear female portraits: Alerhan the Pilot, Bordash Lamp-Bearer, Ranger Boaroan Vothsen, Elang, Hele, Selda Varrow, Forge-Mistress Ulgra and The Grave-Warden.

No elf with dark skin was found, and no mycid or God Forest Keeper with a human face. Every one of the dead is skeletal, and no crosses or halos appear.

## 8. Pictures that contradict each other

- **Afrit's true form, three ways, none of them the reference:**
  - `zin_se_the_cliff`: a muscular devil.
  - `zin_se_afrit_dead`: a dragon-beast.
  - `zin_se_ending_ashen_throne`: a horned red demon.
- **Einar's armour:**
  - `zin_se_heir_returns`: blue steel.
  - `zin_se_ending_lost_cause`: silver.
  - `zin_se_hall_of_horos`: dark blue-grey.
  - `zin_evt_beat_heir_struck` and `zin_evt_beat_parim_crown`: dark steel.
  - About 15 story beats after `.54`: fur and leather.
  - None is the pale light blue of v4 D.
- **The blue sword:**
  - It appears before Yeldenne (`war_king_terms`, `landfall`).
  - It is missing where the event needs it (`battles`).
- **Glo:**
  - `glo_given`: green.
  - `glo_bearer`: amber.
  - `hall_of_horos`: white-blue.
  - `forest_bearer_b`: blue-white.
- **Lorien:**
  - `zin_se_heir_of_aen`: withered, with glowing eyes.
  - `zin_se_lorien_falls`: smooth-faced.
  - `beat_lorien_gift`: a young woman.
- **The Gala court:**
  - `gala_court`: classical white stone.
  - `beat_gala_stranger`, `lorien_gift`, `lorien_north`: Rivendell tracery.
- **Luisa:**
  - `selen_shore`: blonde.
  - `selen_shore_b`: dark-haired.
- **The man in the ice:**
  - `beat_man_ice`: a young man.
  - `beat_man_ice_b`: an old bearded man.
- **Golbran:**
  - He appears in no story picture.
  - Varner stands in his two slots.
  - His character wears a human portrait.
- **The western crossing:** the super event shows longships and the news picture shows galleons, for the same event.
- **Crosses:**
  - Three Chronicle plates, one event picture and an achievement break K53, while the rest of the set keeps it.
  - Aurevan reads as a Christ figure in four super events.
- **Other recurring subjects:**
  - Parim is drawn four ways.
  - The dragons are grey-silver, navy and bronze.
  - Both looks are only proposed, so neither is a contradiction.

## 9. Canon questions for the owner

1. **Golbran's colour:** the vault says "small purple" (Golbran.md, Names and Retcons, Elzon.md, The Fourth Age, and the game text `zin_elves_wizard_desc`). The owner's K44 pick, `golbran_v6_b`, is slate-grey. Which is canon?
2. **Aurevan's public face:** should it be white and gold and radiant (K43 A, no reference file kept), or the dark ember-eyed shipped portrait? Should the super events' Christ-like Aurevan stay?
3. **Einar's look between waking and the coronation:** is the fur-and-leather wanderer intended until Lorien's armour, or should he wear the light-blue armour and helmet in every picture after `.54`? Which arm does he lose, and from which event on is it missing?
4. **Velkhar's manifested body:** may it ever be drawn as a giant armoured knight (`zin_evt_velkhar_broken`, `zin_news_velkhar_broken`), or is it always the smoke cloak?
5. **Sunhot elves:** may they be bronze-skinned (`load_19`), given K54's "elves never have dark skin"?
6. **Goldoroth and the Volcano Clans (K79):** where are the orc clans now (`load_21`, Chronicle `goldoroth_rises` and its text)?
7. **Real-world religious objects:** do confessionals, censers, reliquaries, chapels and bell towers break K38 and K53? This covers the icons, `worshipdom`, the hermitages and the Aurevan coronation.
8. **Women-only peoples:** may ulazek, ushkaal and tzorrin be women-only against the one-in-a-hundred rule? May the eight non-canon characters wear female portraits?
9. **Two flags:** the CUR knot ban against its knotted-cord sign, and the SRR scales against the `adapted` note.
10. **Dress:** may creature portraits wear modern suits and neckties?

## 10. Root causes worth fixing once

- **Flags:** the flags were drawn from the `heraldry.json` blazon, not the K68 `sign`. Regenerate the blazons from the signs, then redraw the realms in 4.3.
- **K79 and K86:** these were never applied to `roster.json`. Every downstream surface (flags, leaders, Chronicle text and plates) still shows the old peoples.
- **Prompts that contradict canon:** some prompts asked for the wrong thing: a built wall (`load_8`, `zin_menu_wall`, `pictogram-gen-great_wall`), bronze elves (`load_19`) and orc banners (`goldoroth_rises`). A prompt check against the canon sheet before generation would catch these.
- **Undrawn named figures:** Einar has no portrait, and the drawn Golbran and Varner portraits are unwired.
- **Provenance gap:** most event beat pictures have no prompt recorded in `art/source/provenance.jsonl`.
