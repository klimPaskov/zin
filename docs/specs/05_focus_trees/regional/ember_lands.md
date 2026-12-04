# Regional Trees: The Ember Lands

**Status:** Ready. Reviewed 19 October 2026 against CONVENTIONS "Status"; integrated 19 October 2026. **Priority:** 6. **Phase:** 6 (tier B).

## Purpose

This spec gives the five tier B countries of the Ember Lands their own focus trees: the three demon realms of Volgan's Southern Dominion, **Nezer**, **Demon** and **Dolon**, and the two free human realms **Olen** and **Nan** ([../01_tiers_and_coverage.md](../01_tiers_and_coverage.md)). Volgan ([../major/volgan.md](../major/volgan.md)) and Mirolon ([../major/mirolon.md](../major/mirolon.md)) have major trees; the six small freeholds share [../shared/shared_ember_lands.md](../shared/shared_ember_lands.md).

The trees play [Volgan and the Southern Dominion](../../04_mechanics/volgan_southern_dominion.md) from below:

- **The sworn realms** hold to Nafeher through `zin_dominion_oath`, feed Volgan's strength, deal with the Nether's court, march when Volgan marches, may seek their own road when the oath weakens, and answer the silence after Volgan's body breaks.
- **The free realms** live in Nafeher's shadow: they keep the old quiet with tribute, stand with Mirolon's wardens, or wall themselves in, and they watch the storms.
- **The Nether** (section "The Nether", proposed design of 25 October 2026, registered by the lead after the roster merge) plays the King of Demons' court: the houses of the Halls, the pacts, the portal rings, the bargain with Nafeher and a choice when Volgan's body breaks.

| Tree id | Country | Focuses | Grid | Events | Spirits |
| --- | --- | ---: | --- | --- | --- |
| `regional_nezer` | Nezer | 32 | x 0–18, y 0–6 | `zin_regional_nezer` | `zin_regional_nezer_<key>` |
| `regional_demon` | Demon | 30 | x 0–18, y 0–6 | `zin_regional_demon` | `zin_regional_demon_<key>` |
| `regional_dolon` | Dolon | 30 | x 0–14, y 0–7 | `zin_regional_dolon` | `zin_regional_dolon_<key>` |
| `regional_olen` | Olen | 32 | x 0–20, y 0–6 | `zin_regional_olen` | `zin_regional_olen_<key>` |
| `regional_nan` | Nan | 30 | x 0–20, y 0–6 | `zin_regional_nan` | `zin_regional_nan_<key>` |
| `regional_oxur` | Oxur | 33 | x 0–16, y 0–8 | `zin_regional_oxur` | `zin_regional_oxur_<key>` |

## Lore basis

**Established** (vault): the Ember Lands lie south of the Middle Lands and are Volgan's principal dominion; they include Mirolon, Nan, Demon, Dolon, Nezer and the Nether (*Volgans Ember Lands*). They were hard to reach because of fierce storms at sea and oppressive heat farther south. Volgan's realm includes grave hosts, Netherborn demons, orcs, ogres, monster clans and necromantic orders; his authority does not extend automatically to independent factions. The Nether, in the south of the Ember Lands, is the seat of the King of Demons, whose name, powers and relation to Volgan are open; demons need not all serve Volgan. The Abyss lies in the Ember Lands and is tied to Roka and the Necklace of the Abyss; Roka's fate and his people's name are open; the Void, the Nether and the Abyss are distinct. Volgan retakes Mirolon and marches north in the Fourth Age; his manifested body is destroyed; whether his spirit survives is open. Seat Nafeher; the Southern Dominion of Demon, Dolon and Nezer; rival Mirolon (working table). The start: the Golden King reigns, Einar has not appeared, Afrit is unrevealed, Aoaz seems at peace.

**Proposed elsewhere and used here:** Volgan's strength returns and Demon, Dolon and Nezer swear to him about 4A 1650 (vault chronology); the Burning Gate of Nezer, a portal fought over in the Second Age (vault, *The Second Age of Aoaz*, proposed episode); the rulers Hazarel the Horned, Morvath of the Dead Sea, Queen Nazara of Nezerun, Warlord Dumar of Nimlol and Olena of the Holy Breeze ([../../02_lore/02_characters.md](../../02_lore/02_characters.md)); every mechanic of the Volgan spec (strength, the veil, oaths, the Nether pact, the Black Compact, the Steward, client crowns, Mirolon's proof and passes, the Heron Watch); the Abyss-folk as a descriptive name.

**Proposed here:** every focus, spirit, event, advisor and number; the Ember Coast of Nezer; Dolon's salt "Dead Sea"; Olen's Holy Breeze; Nan's storm pilots and the Stair; all character names below.

**Kept open (no text closes them):** what remains of Volgan after his body breaks; the King of Demons' name, rank and obligations; who owns the Nether; Roka's fate and his people's name; where Dardan lies; how Zol's dead relate to Volgan's. Texts call the Abyss's people "the Abyss-folk" and the thief only "a stranger from the north". No text names Afrit.

## Design

### Rules for every tree in this spec

- **Peaceful start.** Nothing available on 1 Thaw 4A 1748 declares war, creates a war goal or a claim. The sworn realms go to war only as Volgan's subjects when Volgan does (his war needs `zin_volgan_war_open`); their war branches need `at_war`. The free realms' war branches need `at_war`.
- **No Houses in the Dominion.** The demon realms' footholds cap is 0 (Afrit spec); no focus touches `zin_footholds` there.
- **Volgan's numbers stay hidden.** Sworn realms add to `zin_dominion_strength` and the Nether pact through Volgan's effects; their focus text never states the size of his hosts.
- **Volgan's fate is open.** After `zin_volgan_body_destroyed`, texts say only that "the throne in Nafeher does not answer" and "what remains, no one living can say".
- **Prerequisites.** A focus with no "←" in its entry has no prerequisite: every row-0 focus and every branch head in rows 6 and below. A branch head's gate is its `available` (and `allow_branch` where stated). Prerequisites and exclusives name exact focus keys of the same tree; `a + b` means both, `a / b` either; "excl" pairs are written on both focuses.
- **Key-focus tables** summarise; the branch lists are the definition.
- **Spirit keys** never repeat a focus key of the same tree (focus and idea localisation keys would collide); where a spirit shares its focus's name the key ends in `_spirit`.
- **Icons.** The backticked key after each focus's position is its catalog icon ([../02_icon_catalog.md](../02_icon_catalog.md), sprite `GFX_focus_zin_<key>`); a spirit takes the icon of the focus that adds it.
- **Days** 35 unless marked 70; war focuses marked 21. **AI** "AI n" is `ai.base`; "hist ×f" and "free ×f" are `ai` modifiers with factor f under `check zin_rules_is_historical` and `check zin_rules_is_free`; "AI 0; n when available" compiles to `ai.base` n: the AI can only pick a focus once its `available` holds.

### Notation

| Shorthand | Effect |
| --- | --- |
| oath ±n | `for_country Volgan: call zin_volgan_add_oath(target = ROOT, value = n)` |
| oath ≥ n | check `zin_regional_<tree>_oath_at_least` (arg `value`): ROOT's `zin_dominion_oath` ≥ n |
| strength ±n | `for_country Volgan: call zin_volgan_add_dominion_strength(value = n)` |
| nether pact ±n | `for_country Volgan: call zin_volgan_add_nether_pact(value = n)` |
| proof ±n | `for_country Mirolon: call zin_mirolon_add_proof(value = n)` |
| autonomy +r | `call zin_regional_<tree>_gain_autonomy(value = r)` (`add_autonomy_ratio`) |
| own road | country flag `zin_dominion_own_road` (proposed: set by the "seek its own road" option of the Volgan spec's `zin_dominion.22`) |
| regard ±n | `call zin_einar_add_regard(value = n)` |
| renown ±n | `call zin_einar_add_renown(value = n)` |
| footholds ±n | `call zin_afrit_add_footholds(value = n)` on ROOT (Afrit spec; respects caps) |
| opinion X ±n (k) | `call zin_regional_<tree>_opinion(who = X, modifier = k)`: the tree opinion modifier `zin_regional_<tree>_<k>` both ways |
| Volgan's subject | condition `subject_of: Volgan`; "not a subject" is `not [ is_subject ]` |
| oath < n | `not [ check zin_regional_<tree>_oath_at_least(value = n) ]` |
| own road head | `available`: `or [ oath < 40, flag zin_dominion_own_road ]` |
| stage | the global contract variable `zin_einar_stage` (`variable global.zin_einar_stage above n`) |

---

## Nezer

### Situation in 4A 1748

Nezer is the southern confederacy of the Dominion: two lands of one demon family, Nezer and Nezerun, on a coast of black glass and smoking vents that Nezer's demons call the Ember Coast (proposed). Queen Nazara of Nezerun rules both from a court of ember-lit halls. Nezer swore to Nafeher a century ago, when Volgan's strength returned; its oath is the weakest of the three, and its houses remember older things. In the Second Age a gate of fire was opened in one of its border strongholds and fought over by men, elves and dark soldiers together (vault, proposed episode); Nezer's demons still argue about who opened it, and do not say.

### Role

- **Historical path (proposed):** Nezer answers Volgan's summons, sends its war-bands, keeps its oath above 50 through the peace, and joins the war on Mirolon and the march north (4A 1755). When Volgan's body breaks (4A 1757) its oath falls by 30; on the historical path the queen then goes her own way (the Volgan spec's `zin_dominion.18`), as Nezer's oath ends the war below 40. That outcome is a proposal, not lore.
- **Alternatives:** a Nezer that keeps the gate sealed and seeks its own road early; a Nezer that opens the gate for Nafeher and stays with the Steward.

### Ruler and court (proposed)

| Id | Name | Role | Traits |
| --- | --- | --- | --- |
| `<Nezer>_zin_ruler` | Queen Nazara of Nezerun | Country leader, `zin_shadow_dread` | — |
| `zin_regional_nezer_vharos` | Vharos Ember-Tongue | Political advisor | `zin_adv_whisper_master` |
| `zin_regional_nezer_kezra` | Kezra of the Gate | Political advisor | `zin_adv_war_speaker` |
| `zin_regional_nezer_ummath` | Ummath the Tallykeeper | Political advisor | `zin_adv_treasurer` |
| `zin_regional_nezer_zarrek` | Zarrek of the War-Bands | Corps commander, skill 3 | `trait_reckless` |

### Tree `regional_nezer` (32 focuses)

**A. The Two Crowns of Nezer** (x 15–18, rows 0–4). Exclusive: *The Queen's Hand* / *The Houses Rule*.
- `two_crowns_of_nezer` The Two Crowns of Nezer (17,0; 70) `demon_horn`: political_power 50; event `two_crowns`. AI 40.
- `nazaras_court` Nazara's Court (16,1; ← two_crowns_of_nezer) `throne_gold`: political_power 25; stability 0.03. AI 20.
- `the_nezerun_houses` The Nezerun Houses (18,1; ← two_crowns_of_nezer) `council_table`: stability 0.05. AI 20.
- `one_family` One Family (16,2; ← nazaras_court + the_nezerun_houses) `handshake_oath`: add_spirit `one_family_spirit`. AI 15.
- `the_queens_hand` The Queen's Hand (15,3; ← one_family; excl the_houses_rule) `sceptre`: swap_spirit `one_family_spirit` → `queens_hand`. AI 15; hist ×2.
- `the_houses_rule` The Houses Rule (17,3; ← one_family; excl the_queens_hand) `council_table`: swap_spirit `one_family_spirit` → `houses_rule`. AI 10.
- `the_ember_coast` The Ember Coast (15,4; ← the_queens_hand / the_houses_rule; 70) `ember_desert`: political_power 75; stability 0.03. AI 15.

**B. Bound to Nafeher** (x 4–6, rows 0–2). The oath.
- `answer_the_summons` Answer the Summons (5,0) `banner_black`: oath +5; political_power 25. AI 30; hist ×2.
- `war_bands_for_the_dominion` War-Bands for the Dominion (4,1; ← answer_the_summons) `demon_horn`: army_experience 10; strength +1. AI 20.
- `tribute_of_nezer` The Tribute of Nezer (6,1; ← answer_the_summons) `tribute_chest`: oath +5; political_power −25. AI 15.
- `the_dominions_vanguard` The Dominion's Vanguard (4,2; ← war_bands_for_the_dominion + tribute_of_nezer; 70) `war_drums`: Avail: oath ≥ 50. add_spirit `dominion_vanguard`; oath +10. AI 20.

**C. The Burning Gate** (x 8–10, rows 0–2). Exclusive: *Keep the Gate Sealed* / *Open the Gate for Nafeher*.
- `the_burning_gate_remembered` The Burning Gate Remembered (9,0) `nether_gate`: event `burning_gate`. AI 25.
- `wardens_of_the_gate` Wardens of the Gate (8,1; ← the_burning_gate_remembered) `fort_wall`: building bunker 1 @capital. AI 15.
- `old_portal_lore` Old Portal Lore (10,1; ← the_burning_gate_remembered) `nether_gate`: research [zin_cat_dark_rites] 50% ×1. AI 15.
- `keep_the_gate_sealed` Keep the Gate Sealed (8,2; ← wardens_of_the_gate / old_portal_lore; excl open_the_gate_for_nafeher) `fort_wall`: add_spirit `sealed_gate`; oath −5. AI 10; hist ×0.5.
- `open_the_gate_for_nafeher` Open the Gate for Nafeher (10,2; ← wardens_of_the_gate / old_portal_lore; excl keep_the_gate_sealed) `nether_gate`: nether pact +5; oath +5. AI 15; hist ×2.

**D. Our Own Road** (x 12–14, rows 0–2). Head `available`: variable `zin_dominion_oath` below 40, or flag own road.
- `the_oath_weighs_heavy` The Oath Weighs Heavy (13,0) `chain_broken`: autonomy +0.10. AI 0; 20 when available.
- `quiet_councils` Quiet Councils (12,1; ← the_oath_weighs_heavy) `council_table`: political_power 50. AI 15.
- `ember_trade` Ember Trade (14,1; ← the_oath_weighs_heavy) `caravan`: add_spirit `ember_trade_spirit`. AI 15.
- `a_crown_not_a_chain` A Crown, Not a Chain (12,2; ← quiet_councils + ember_trade; 70) `crown_broken`: autonomy +0.15; oath −10. AI 10; hist ×0.2 before `zin_volgan_body_destroyed`.

**E. Ember Forges** (x 0–2, rows 0–2).
- `ember_forges` Ember Forges (1,0; 70) `foundry_fire`: building arms_factory 1 @capital. AI 30.
- `obsidian_quarries` Obsidian Quarries (0,1; ← ember_forges) `quarry_stone`: building industrial_complex 1 @random_owned. AI 15.
- `the_hot_roads` The Hot Roads (2,1; ← ember_forges) `roads_paved`: building infrastructure 1 @capital. AI 15.
- `nezers_furnaces` Nezer's Furnaces (0,2; ← obsidian_quarries + the_hot_roads) `forge_anvil`: add_spirit `nezers_furnaces_spirit`. AI 15.

**F. The War-Bands Ride** (x 6–8, rows 4–6). Head `available`: `at_war`.
- `the_war_bands_ride` The War-Bands Ride (7,4; 21) `demon_horn`: war_support 0.10; manpower 2000. AI 0; 300 when available.
- `nezer_marches_north` Nezer Marches North (6,5; ← the_war_bands_ride; 21) `banner_black`: Avail: global_flag `zin_volgan_marches`. army_experience 15. AI 100.
- `burning_vanguard` The Burning Vanguard (8,5; ← the_war_bands_ride; 21) `nether_gate`: timed_spirit `burning_vanguard_spirit` 180. AI 100.
- `the_ember_host` The Ember Host (6,6; ← nezer_marches_north / burning_vanguard) `war_drums`: army_experience 10; oath +5. AI 100.

**G. When the Throne Is Silent** (x 10–12, rows 4–6). Head `available`: global_flag `zin_volgan_body_destroyed`. Exclusive: *Stand with the Steward* / *The Queen's Own Crown*.
- `a_name_that_does_not_answer` A Name That Does Not Answer (11,4) `silent_throne`: stability 0.05; event `silent_south`. AI 0; 300 when available.
- `stand_with_the_steward` Stand with the Steward (10,5; ← a_name_that_does_not_answer; excl the_queens_own_crown) `banner_black`: Avail: ROOT is Volgan's subject. oath +20; stability 0.05. AI 20; ×3 if oath ≥ 40.
- `the_queens_own_crown` The Queen's Own Crown (12,5; ← a_name_that_does_not_answer; excl stand_with_the_steward) `crown_iron`: call `zin_regional_nezer_crown_free` (if still Volgan's subject: autonomy +0.5; if free: add_spirit `own_crown`). AI 20; ×3 if oath < 40.
- `the_ember_coast_endures` The Ember Coast Endures (10,6; ← stand_with_the_steward / the_queens_own_crown) `ember_desert`: political_power 50; stability 0.05. AI 100.

### Key focuses

| Key | Name | Prerequisites | Effects summary |
| --- | --- | --- | --- |
| `answer_the_summons` | Answer the Summons | — | Oath +5 |
| `war_bands_for_the_dominion` | War-Bands for the Dominion | answer_the_summons | Strength +1 to Volgan; army experience |
| `the_dominions_vanguard` | The Dominion's Vanguard | war_bands + tribute; oath ≥ 50 | Attack spirit; oath +10 |
| `open_the_gate_for_nafeher` | Open the Gate for Nafeher | wardens / lore | Nether pact +5 (toward Netherborn companies and the gate pact); oath +5. Text never says what the King of Demons owes anyone |
| `keep_the_gate_sealed` | Keep the Gate Sealed | wardens / lore | Defensive spirit; oath −5: Nezer's first step toward its own road |
| `the_oath_weighs_heavy` | The Oath Weighs Heavy | — (oath < 40 or own road) | Autonomy +10% |
| `a_name_that_does_not_answer` | A Name That Does Not Answer | — (`zin_volgan_body_destroyed`) | Opens the aftermath choice; the text keeps Volgan's fate open |

### Spirits

| Key | Name | Modifiers | Added / removed |
| --- | --- | --- | --- |
| `one_family_spirit` | One Family | `stability_factor` 0.05 | `one_family`; replaced by the next two |
| `queens_hand` | The Queen's Hand | `political_power_gain` 0.10, `stability_factor` 0.03 | `the_queens_hand` |
| `houses_rule` | The Houses Rule | `stability_factor` 0.08, `political_power_factor` −0.05 | `the_houses_rule` |
| `dominion_vanguard` | The Dominion's Vanguard | `army_attack_factor` 0.05, `war_support_factor` 0.05 | `the_dominions_vanguard`; removed when Nezer leaves Volgan |
| `sealed_gate` | The Gate Kept Sealed | `army_core_defence_factor` 0.10, `drift_defence_factor` 0.10 | `keep_the_gate_sealed` |
| `ember_trade_spirit` | Ember Trade | `trade_opinion_factor` 0.10 | `ember_trade` |
| `nezers_furnaces_spirit` | Nezer's Furnaces | `production_speed_arms_factory_factor` 0.05, `production_speed_buildings_factor` 0.05 | `nezers_furnaces` |
| `burning_vanguard_spirit` | The Burning Vanguard | `army_attack_factor` 0.10, `breakthrough_factor` 0.05 | timed, 180 days |
| `own_crown` | The Queen's Own Crown | `stability_factor` 0.10, `drift_defence_factor` 0.15 | `the_queens_own_crown` (free Nezer) |

### Events (namespace `zin_regional_nezer`)

| # | Key | Title | To | Trigger | Picture | Options |
| ---: | --- | --- | --- | --- | --- | --- |
| 1 | `two_crowns` | Two Crowns, One Family | Nezer | The Two Crowns of Nezer | `generic_court` | "Nezerun leads." (political_power 25) / "Nezer and Nezerun as equals." (stability 0.03) |
| 2 | `burning_gate` | The Burning Gate | Nezer | The Burning Gate Remembered | `ember_lands_storm` | One option. Text: in an older age a gate of fire stood open in one of Nezer's strongholds; men, elves and dark soldiers closed it together and forgot it together. Nobody in Nezer says who opened it |
| 3 | `silent_south` | The Silence from Nafeher | Nezer | A Name That Does Not Answer | `grave_muster` | One option. Text: the summons have stopped; the Steward speaks in a name that does not answer; what remains of the master of Nafeher, no one living can say |

### Historical AI route

1748–1750: two_crowns_of_nezer, answer_the_summons, ember_forges, nazaras_court, the_nezerun_houses, war_bands_for_the_dominion, tribute_of_nezer. 1750–1754: one_family, the_queens_hand, the_dominions_vanguard, the_burning_gate_remembered, wardens_of_the_gate, old_portal_lore, open_the_gate_for_nafeher, obsidian_quarries, the_hot_roads, nezers_furnaces, the_ember_coast. 1755–1757: war branch. After the body breaks: a_name_that_does_not_answer, then the option the oath favours.

---

## Demon

### Situation in 4A 1748

Demon is the horned court of the Dominion: one land of cinder plains and vents on the northern edge of the heat that leads toward the Nether (proposed), ruled by Hazarel the Horned. Its houses raise the Netherborn levies that Volgan calls on, and its envoys are the ones who go south into the heat to speak with the Nether's court. What the King of Demons is to Demon's lords, or to Volgan, is a question Demon's own texts do not answer. Demon's oath to Nafeher is the strongest of the three.

### Role

- **Historical path (proposed):** Demon is first of the sworn: it keeps its oath high, sends levies, speaks with the Nether for Nafeher, and fights in the war on Mirolon and the march north. When the body breaks, its oath (still 40 or more) keeps it with the Steward.
- **Alternatives:** a horned crown that seeks its own road; a Demon that frees itself after the silence.

### Ruler and court (proposed)

| Id | Name | Role | Traits |
| --- | --- | --- | --- |
| `<Demon>_zin_ruler` | Hazarel the Horned | Country leader, `zin_shadow_dread` | — |
| `zin_regional_demon_azuth` | Azuth Cinder-Voice | Political advisor | `zin_adv_envoy` |
| `zin_regional_demon_merakh` | Merakh the Horned Steward | Political advisor | `zin_adv_treasurer` |
| `zin_regional_demon_vrael` | Vrael of the Levies | Political advisor | `zin_adv_muster_master` |

### Tree `regional_demon` (30 focuses)

**A. The Horned Court** (x 0–2, rows 0–3). Exclusive: *The Horned Throne* / *The House Council*.
- `the_horned_court` The Horned Court (1,0; 70) `demon_horn`: political_power 50; event `horned_court`. AI 40.
- `hazarels_word` Hazarel's Word (0,1; ← the_horned_court) `seal_royal`: political_power 25. AI 20.
- `the_netherborn_houses` The Netherborn Houses (2,1; ← the_horned_court) `council_table`: stability 0.05. AI 20.
- `the_horned_throne` The Horned Throne (2,2; ← hazarels_word / the_netherborn_houses; excl the_house_council) `crown_iron`: add_spirit `horned_throne`. AI 15; hist ×2.
- `the_house_council` The House Council (0,2; ← hazarels_word / the_netherborn_houses; excl the_horned_throne) `council_table`: add_spirit `house_council`. AI 10.
- `court_of_cinders` The Court of Cinders (2,3; ← the_horned_throne / the_house_council; 70) `ember_desert`: political_power 75. AI 15.

**B. First of the Sworn** (x 4–6, rows 0–2).
- `first_of_the_sworn` First of the Sworn (5,0) `banner_black`: oath +10. AI 30; hist ×2.
- `netherborn_levies_for_nafeher` Netherborn Levies for Nafeher (4,1; ← first_of_the_sworn) `demon_horn`: manpower 2000; strength +1. AI 20.
- `the_dominions_due` The Dominion's Due (6,1; ← first_of_the_sworn) `tribute_chest`: oath +5; political_power 25. AI 15.
- `first_into_the_storm` First into the Storm (4,2; ← netherborn_levies_for_nafeher + the_dominions_due; 70) `war_drums`: Avail: oath ≥ 50. add_spirit `first_into_the_storm_spirit`. AI 20.

**C. The Nether's Edge** (x 8–10, rows 0–2).
- `the_nethers_edge` The Nether's Edge (9,0) `nether_gate`: event `southern_heat`. AI 25.
- `envoys_below` Envoys Below (8,1; ← the_nethers_edge) `envoy`: nether pact +3; political_power −25. AI 15; hist ×2.
- `old_portal_sites` Old Portal Sites (10,1; ← the_nethers_edge) `nether_gate`: research [zin_cat_dark_rites] 50% ×1. AI 15.
- `the_bargain_of_this_reign` The Bargain of This Reign (8,2; ← envoys_below + old_portal_sites; 70) `scroll_sealed`: Avail: check `zin_regional_demon_volgan_bargained` (Volgan has country flag `zin_volgan_nether_bargain` or `zin_volgan_nether_bent`). nether pact +5; oath +5. AI 20.

**D. Our Own Road** (x 12–14, rows 0–2). Head `available`: variable `zin_dominion_oath` below 40, or flag own road.
- `the_horned_crown_alone` The Horned Crown Alone (13,0) `chain_broken`: autonomy +0.10. AI 0; 20 when available.
- `counsel_of_cinders` Counsel of Cinders (12,1; ← the_horned_crown_alone) `council_table`: political_power 50. AI 15.
- `trade_with_the_free` Trade with the Free (14,1; ← the_horned_crown_alone) `caravan`: add_spirit `cinder_trade`. AI 15.
- `a_court_of_our_own` A Court of Our Own (12,2; ← counsel_of_cinders + trade_with_the_free; 70) `crown_broken`: autonomy +0.15; oath −10. AI 10; hist ×0.2 before the body breaks.

**E. Cinder Forges** (x 16–18, rows 0–2).
- `cinder_forges` Cinder Forges (17,0; 70) `foundry_fire`: building arms_factory 1 @capital. AI 30.
- `vent_mines` Vent Mines (16,1; ← cinder_forges) `mine_cart`: building industrial_complex 1 @capital. AI 15.
- `the_burning_roads` The Burning Roads (18,1; ← cinder_forges) `roads_paved`: building infrastructure 1 @capital. AI 15.
- `furnaces_of_demon` Furnaces of Demon (16,2; ← vent_mines + the_burning_roads) `forge_anvil`: add_spirit `furnaces_of_demon_spirit`. AI 15.

**F. The Horned Host** (x 6–8, rows 4–6). Head `available`: `at_war`.
- `the_horned_host` The Horned Host (7,4; 21) `demon_horn`: war_support 0.10; manpower 2000. AI 0; 300 when available.
- `netherborn_vanguard` The Netherborn Vanguard (6,5; ← the_horned_host; 21) `banner_black`: Avail: global_flag `zin_volgan_marches`. army_experience 15. AI 100.
- `fire_at_the_gate` Fire at the Gate (8,5; ← the_horned_host; 21) `nether_gate`: Avail: check `zin_regional_demon_volgan_gate_pact` (Volgan has country flag `zin_volgan_gate_pact`). nether pact +5. AI 100.
- `the_host_returns` The Host Returns (6,6; ← netherborn_vanguard / fire_at_the_gate) `war_drums`: Avail: not at_war. stability 0.05; oath +5. AI 100.

**G. A Silent Throne in the South** (x 10–12, rows 4–6). Head `available`: global_flag `zin_volgan_body_destroyed`. Exclusive: *Stand with the Steward* / *The Horned Crown Free*.
- `silence_from_nafeher` Silence from Nafeher (11,4) `silent_throne`: stability 0.05; event `silence_from_nafeher`. AI 0; 300 when available.
- `stand_with_the_steward` Stand with the Steward (10,5; ← silence_from_nafeher; excl the_horned_crown_free) `banner_black`: Avail: ROOT is Volgan's subject. oath +20; stability 0.05. AI 20; ×3 if oath ≥ 40.
- `the_horned_crown_free` The Horned Crown Free (12,5; ← silence_from_nafeher; excl stand_with_the_steward) `crown_iron`: call `zin_regional_demon_crown_free` (as Nezer's). AI 20; ×3 if oath < 40.
- `cinders_cool` The Cinders Cool (10,6; ← stand_with_the_steward / the_horned_crown_free) `ember_desert`: political_power 50; stability 0.05. AI 100.

### Key focuses

| Key | Name | Prerequisites | Effects summary |
| --- | --- | --- | --- |
| `first_of_the_sworn` | First of the Sworn | — | Oath +10 |
| `netherborn_levies_for_nafeher` | Netherborn Levies for Nafeher | first_of_the_sworn | 2,000 manpower; strength +1 |
| `envoys_below` | Envoys Below | the_nethers_edge | Nether pact +3 for Volgan |
| `the_bargain_of_this_reign` | The Bargain of This Reign | envoys + sites; Volgan chose an approach | Nether pact +5; oath +5. Uses the Volgan spec's phrase; never names the King of Demons |
| `fire_at_the_gate` | Fire at the Gate | the_horned_host; gate pact | Nether pact +5 (more Nether Gate raids for Volgan) |
| `stand_with_the_steward` | Stand with the Steward | silence_from_nafeher | Oath +20 (stay in the Dominion through `zin_dominion.18`) |

### Spirits

| Key | Name | Modifiers | Added / removed |
| --- | --- | --- | --- |
| `horned_throne` | The Horned Throne | `political_power_gain` 0.10, `war_support_factor` 0.05 | `the_horned_throne` |
| `house_council` | The House Council | `stability_factor` 0.08 | `the_house_council` |
| `first_into_the_storm_spirit` | First into the Storm | `army_attack_factor` 0.05, `army_morale_factor` 0.05 | `first_into_the_storm`; removed when Demon leaves Volgan |
| `cinder_trade` | Trade with the Free | `trade_opinion_factor` 0.10 | `trade_with_the_free` |
| `furnaces_of_demon_spirit` | Furnaces of Demon | `production_speed_arms_factory_factor` 0.05, `production_speed_buildings_factor` 0.05 | `furnaces_of_demon` |
| `own_crown` | The Horned Crown Free | `stability_factor` 0.10, `drift_defence_factor` 0.15 | `the_horned_crown_free` (free Demon) |

### Events (namespace `zin_regional_demon`)

| # | Key | Title | To | Trigger | Picture | Options |
| ---: | --- | --- | --- | --- | --- | --- |
| 1 | `horned_court` | The Horned Court Sits | Demon | The Horned Court | `generic_court` | "Hazarel speaks." (political_power 25) / "The houses speak." (stability 0.03) |
| 2 | `southern_heat` | Into the Southern Heat | Demon | The Nether's Edge | `ember_lands_storm` | One option. Text: Demon's envoys walk south into the heat toward the Nether's court and come back with answers they keep to themselves. Nothing names the King of Demons or what he owes |
| 3 | `silence_from_nafeher` | Silence from Nafeher | Demon | Silence from Nafeher | `grave_muster` | One option. Same rule as Nezer's event 3 |

### Historical AI route

1748–1750: the_horned_court, first_of_the_sworn, cinder_forges, hazarels_word, the_netherborn_houses, netherborn_levies_for_nafeher, the_dominions_due. 1750–1754: the_horned_throne, first_into_the_storm, the_nethers_edge, envoys_below, old_portal_sites, the_bargain_of_this_reign, vent_mines, the_burning_roads, furnaces_of_demon, court_of_cinders. 1755–1757: war branch. After the body breaks: stand_with_the_steward.

---

## Dolon

### Situation in 4A 1748

Dolon is the forge of the Dominion: one land of salt flats, ash kilns and black galleys on the shore of a bitter inland water its demons call the Dead Sea (proposed), ruled by Morvath of the Dead Sea from a counting-house as much as a throne. Its forges arm Volgan's hosts; its galleys are among the few that sail the storm coasts, because the storms spare those who were born under them. Morvath keeps the Dominion's ledgers and keeps a few of his own.

### Role

- **Historical path (proposed):** Dolon forges for Nafeher, sends arms north, and keeps its galleys in harbour; it fights in 4A 1755 as a subject. After the body breaks, its fate follows its oath (proposed: it stays with the Steward if its oath is 40 or more).
- **Alternatives:** a Dolon that trades beyond the storms and buys its own road.

### Ruler and court (proposed)

| Id | Name | Role | Traits |
| --- | --- | --- | --- |
| `<Dolon>_zin_ruler` | Morvath of the Dead Sea | Country leader, `zin_shadow_dread` | — |
| `zin_regional_dolon_krevan` | Salt-Lord Krevan | Political advisor | `zin_adv_merchant_prince` |
| `zin_regional_dolon_ossira` | Ossira Forge-Mother | Political advisor | `zin_adv_road_warden` |
| `zin_regional_dolon_vorusk` | Thane Vorusk | Political advisor | `zin_adv_war_speaker` |
| `zin_regional_dolon_thuul` | Thuul of the Black Galleys | Navy leader, skill 2 | — |

### Tree `regional_dolon` (30 focuses)

**A. The Court of the Dead Sea** (x 0–2, rows 0–3). Exclusive: *The Iron Steward* / *The Salt Council*.
- `court_of_the_dead_sea` The Court of the Dead Sea (1,0; 70) `storm_sea`: political_power 50; event `dead_sea_court`. AI 40.
- `morvaths_ledger` Morvath's Ledger (0,1; ← court_of_the_dead_sea) `ledger_coins`: political_power 25. AI 20.
- `the_salt_lords` The Salt-Lords (2,1; ← court_of_the_dead_sea) `granary`: stability 0.05. AI 20.
- `the_iron_steward` The Iron Steward (2,2; ← morvaths_ledger / the_salt_lords; excl the_salt_council) `seal_royal`: add_spirit `iron_steward`. AI 15; hist ×2.
- `the_salt_council` The Salt Council (0,2; ← morvaths_ledger / the_salt_lords; excl the_iron_steward) `council_table`: add_spirit `salt_council`. AI 10.
- `dolon_endures` Dolon Endures (2,3; ← the_iron_steward / the_salt_council; 70) `ember_desert`: political_power 75. AI 15.

**B. The Forges of Dolon** (x 4–6, rows 0–3).
- `forges_of_dolon` The Forges of Dolon (5,0; 70) `forge_anvil`: building arms_factory 1 @capital; oath +5. AI 30.
- `salt_of_the_dead_sea` Salt of the Dead Sea (4,1; ← forges_of_dolon) `granary`: add_spirit `dead_sea_salt`. AI 15.
- `ash_kilns` Ash Kilns (6,1; ← forges_of_dolon) `foundry_fire`: building arms_factory 1 @capital. AI 15.
- `deep_salt_pans` Deep Salt-Pans (4,2; ← salt_of_the_dead_sea) `quarry_stone`: building industrial_complex 1 @capital. AI 10.
- `arms_for_nafeher` Arms for Nafeher (6,2; ← ash_kilns) `tribute_chest`: Avail: ROOT is Volgan's subject. call `zin_regional_dolon_send_arms` (`send_equipment` 500 `zin_arms_equipment` to Volgan); strength +1; oath +5. AI 20; hist ×2.
- `arms_of_dolon` The Arms of Dolon (4,3; ← deep_salt_pans / arms_for_nafeher; 70) `forge_anvil`: add_spirit `arms_of_dolon_spirit`. AI 15.

**C. Black Galleys of the Storm Coast** (x 12–14, rows 0–3). `allow_branch` and `available` on the head: check `zin_regional_dolon_is_coastal`.
- `black_galleys` Black Galleys (13,0) `galley_oars`: building dockyard 1 @random_coastal. AI 20.
- `storm_pilots_of_dolon` Storm Pilots of Dolon (12,1; ← black_galleys) `storm_sea`: navy_experience 10; research [zin_cat_galleys] 50% ×1. AI 15.
- `salt_harbour` The Salt Harbour (14,1; ← black_galleys) `harbour_lake`: building naval_base 1 @random_coastal. AI 15.
- `galleys_for_the_dominion` Galleys for the Dominion (12,2; ← storm_pilots_of_dolon + salt_harbour) `corsair_raider`: navy_experience 10; oath +3. AI 15.
- `storm_harbour_chain` The Storm-Harbour Chain (12,3; ← galleys_for_the_dominion) `strait_chain`: building coastal_bunker 1 @random_coastal. AI 10.

**D. Our Own Road** (x 8–10, rows 0–3). Head `available`: variable `zin_dominion_oath` below 40, or flag own road.
- `a_ledger_of_our_own` A Ledger of Our Own (9,0) `ledger_coins`: autonomy +0.10. AI 0; 20 when available.
- `trade_beyond_the_storms` Trade Beyond the Storms (8,1; ← a_ledger_of_our_own) `ship_voyage`: add_spirit `beyond_the_storms`. AI 15.
- `quiet_from_nafeher` Quiet from Nafeher (10,1; ← a_ledger_of_our_own) `seal_wax`: political_power 50. AI 15.
- `a_steward_of_salt` A Steward of Salt (8,2; ← trade_beyond_the_storms + quiet_from_nafeher; 70) `crown_broken`: autonomy +0.15; oath −10. AI 10; hist ×0.2 before the body breaks.
- `dolon_for_dolon` Dolon for Dolon (8,3; ← a_steward_of_salt) `banner_plain`: Avail: ROOT is not a subject. stability 0.10; add_spirit `own_crown`. AI 100 when available.

**E. Dolon Marches** (x 2–4, rows 5–7). Head `available`: `at_war`.
- `dolon_marches` Dolon Marches (3,5; 21) `banner_black`: war_support 0.10; manpower 1500. AI 0; 300 when available.
- `forges_never_rest` The Forges Never Rest (2,6; ← dolon_marches; 21) `foundry_fire`: timed_spirit `forges_never_rest_spirit` 365. AI 100.
- `shields_of_dolon` Shields of Dolon (4,6; ← dolon_marches; 21) `sword_shield`: Avail: global_flag `zin_volgan_marches`. army_experience 15. AI 100.
- `dolon_at_peace` Dolon at Peace (2,7; ← forges_never_rest / shields_of_dolon) `olive_branch`: Avail: not at_war. stability 0.05. AI 100.

**F. The Throne That Does Not Answer** (x 10–12, rows 5–7). Head `available`: global_flag `zin_volgan_body_destroyed`. Exclusive: *Stand with the Steward* / *Free Dolon*.
- `a_throne_that_does_not_answer` A Throne That Does Not Answer (11,5) `silent_throne`: stability 0.05; event `silence_on_the_dead_sea`. AI 0; 300 when available.
- `stand_with_the_steward` Stand with the Steward (10,6; ← a_throne_that_does_not_answer; excl free_dolon) `banner_black`: Avail: ROOT is Volgan's subject. oath +20. AI 20; ×3 if oath ≥ 40.
- `free_dolon` Free Dolon (12,6; ← a_throne_that_does_not_answer; excl stand_with_the_steward) `chain_broken`: call `zin_regional_dolon_crown_free` (as Nezer's). AI 20; ×3 if oath < 40.
- `salt_and_iron_endure` Salt and Iron Endure (10,7; ← stand_with_the_steward / free_dolon) `forge_anvil`: political_power 50; stability 0.05. AI 100.

### Key focuses

| Key | Name | Prerequisites | Effects summary |
| --- | --- | --- | --- |
| `forges_of_dolon` | The Forges of Dolon | — | An armoury; oath +5 (pairs with Volgan's own *The Forges of Dolon*) |
| `arms_for_nafeher` | Arms for Nafeher | ash_kilns; Volgan's subject | 500 arms sent to Volgan; strength +1; oath +5 |
| `galleys_for_the_dominion` | Galleys for the Dominion | pilots + harbour | Navy experience; oath +3. Ember Lands fleets are spared the storm pulse (magic spec) |
| `a_ledger_of_our_own` | A Ledger of Our Own | — (oath < 40 or own road) | Autonomy +10% |
| `free_dolon` | Free Dolon | a_throne_that_does_not_answer | Autonomy +50% or a free realm's spirit |

### Spirits

| Key | Name | Modifiers | Added / removed |
| --- | --- | --- | --- |
| `iron_steward` | The Iron Steward | `political_power_gain` 0.10, `production_factory_efficiency_gain_factor` 0.03 | `the_iron_steward` |
| `salt_council` | The Salt Council | `stability_factor` 0.05, `trade_opinion_factor` 0.10 | `the_salt_council` |
| `dead_sea_salt` | Salt of the Dead Sea | `consumer_goods_factor` −0.03 | `salt_of_the_dead_sea` |
| `arms_of_dolon_spirit` | The Arms of Dolon | `production_speed_arms_factory_factor` 0.10 | `arms_of_dolon` |
| `beyond_the_storms` | Trade Beyond the Storms | `trade_opinion_factor` 0.10, `political_power_gain` 0.05 | `trade_beyond_the_storms` |
| `own_crown` | Dolon for Dolon | `stability_factor` 0.10, `drift_defence_factor` 0.15 | `dolon_for_dolon` or `free_dolon` (free Dolon) |
| `forges_never_rest_spirit` | The Forges Never Rest | `production_speed_arms_factory_factor` 0.10, `industrial_capacity_factory` 0.05 | timed, 365 days |

### Events (namespace `zin_regional_dolon`)

| # | Key | Title | To | Trigger | Picture | Options |
| ---: | --- | --- | --- | --- | --- | --- |
| 1 | `dead_sea_court` | The Court of the Dead Sea | Dolon | The Court of the Dead Sea | `generic_court` | "Count the ledgers." (political_power 25) / "Feast the salt-lords." (stability 0.03) |
| 2 | `silence_on_the_dead_sea` | Silence on the Dead Sea | Dolon | A Throne That Does Not Answer | `grave_muster` | One option. Same rule as Nezer's event 3 |

### Historical AI route

1748–1750: court_of_the_dead_sea, forges_of_dolon, black_galleys (if coastal), morvaths_ledger, the_salt_lords, ash_kilns, salt_of_the_dead_sea. 1750–1754: the_iron_steward, arms_for_nafeher, deep_salt_pans, arms_of_dolon, storm_pilots_of_dolon, salt_harbour, galleys_for_the_dominion, dolon_endures. 1755–1757: war branch. After the body breaks: the option the oath favours.

---

## Olen

### Situation in 4A 1748

Olen is a free realm of men on the cliffs of the Ember Lands' coast: three provinces of terraces, cisterns and windmills where a cool wind comes off the sea in the evenings, the only cool air for a hundred leagues. Its people call that wind the Holy Breeze and keep shrines to it on the cliff-tops (proposed). Olena of the Holy Breeze, keeper of the chief shrine, rules with the freeholders. Olen trades salt and dried fish with the storm-born galleys of the Dominion and with Mirolon's lake towns, and keeps the old quiet with Nafeher: it does not ask what drills behind the storms, and Nafeher does not ask anything of Olen. Pilgrims of the Deliverer have begun to come south with healers and bread, and the shrine-keepers are divided about them.

### Role

- **Historical path (proposed):** Olen stands with Mirolon's wardens when Mirolon invites the free realms, joins the Heron Watch if Mirolon forms it, and fights in 4A 1755 when Volgan's war comes; how it fares is left to play. Its shrines shelter refugees from the march north. Olen welcomes the Houses' healers (footholds 2) without knowing whose they are.
- **Alternatives:** keep the old quiet with tribute to Nafeher (Volgan's AI leaves tribute-payers alone before the march); wall in behind the cliffs; keep the shrines free of the Houses.

### Ruler and court (proposed)

| Id | Name | Role | Traits |
| --- | --- | --- | --- |
| `<Olen>_zin_ruler` | Olena of the Holy Breeze | Country leader, `zin_wild_freeholds` | — |
| `zin_regional_olen_cael` | Brother Cael of the Cliffs | Political advisor | `zin_adv_high_priest` (a priest of the Breeze) |
| `zin_regional_olen_marra` | Marra Cisternwright | Political advisor | `zin_adv_road_warden` |
| `zin_regional_olen_joss` | Captain Joss Ardel | Political advisor | `zin_adv_muster_master` |

### Tree `regional_olen` (32 focuses)

**A. The Holy Breeze** (x 14–16, rows 0–4). Exclusive: *The Breeze and the Lamp* / *The Breeze Alone*.
- `the_holy_breeze` The Holy Breeze (15,0; 70) `lighthouse`: political_power 50; event `breeze_rises`. AI 40.
- `olenas_counsel` Olena's Counsel (14,1; ← the_holy_breeze) `book_lore`: political_power 25; stability 0.02. AI 20.
- `breeze_shrines` The Breeze Shrines (16,1; ← the_holy_breeze) `rune_stone`: stability 0.05. AI 20.
- `the_breeze_keepers` The Breeze-Keepers (15,2; ← olenas_counsel + breeze_shrines) `hymn_choir`: add_spirit `breeze_keepers`. AI 15.
- `the_breeze_and_the_lamp` The Breeze and the Lamp (14,3; ← the_breeze_keepers; excl the_breeze_alone) `house_first_light`: footholds +1; stability 0.05; add_spirit `breeze_and_lamp`. Text: healers of the Houses of the First Light are welcomed beside the shrines. AI 20; hist ×1.5.
- `the_breeze_alone` The Breeze Alone (16,3; ← the_breeze_keepers; excl the_breeze_and_the_lamp) `banner_plain`: footholds −1; add_spirit `breeze_alone`. Text: Olen keeps its own shrines and its own healers. AI 15.
- `olen_at_peace` Olen at Peace (15,4; ← the_breeze_and_the_lamp / the_breeze_alone; 70) `olive_branch`: political_power 75; stability 0.03. AI 15.

**B. Cool Wind, Hot Land** (x 18–20, rows 0–3).
- `cliff_terraces` Cliff Terraces (19,0; 70) `farm_sowing`: add_spirit `cliff_terraces_spirit`. AI 30.
- `windmills_of_the_cliffs` Windmills of the Cliffs (18,1; ← cliff_terraces) `workshop_tools`: building industrial_complex 1 @random_owned. AI 15.
- `cistern_roads` Cistern Roads (20,1; ← cliff_terraces) `roads_paved`: building infrastructure 1 @random_owned. AI 15.
- `the_cool_harbour` The Cool Harbour (18,2; ← windmills_of_the_cliffs) `harbour_lake`: Avail: check `zin_regional_olen_is_coastal`. building dockyard 1 @random_coastal. AI 15.
- `breeze_markets` Breeze Markets (20,2; ← cistern_roads) `market_stalls`: add_spirit `breeze_markets_spirit`. AI 15.
- `olen_prospers` Olen Prospers (19,3; ← the_cool_harbour / breeze_markets; 70) `coin_chest`: building industrial_complex 1 @random_owned; political_power 50. AI 15.

**C. Nafeher's Shadow** (x 8–12, rows 0–2). Three-way exclusive at row 1.
- `the_southern_storm` The Southern Storm (10,0) `storm_veil`: event `rumours_from_nafeher`. AI 30.
- `keep_the_old_quiet` Keep the Old Quiet (8,1; ← the_southern_storm; excl stand_with_the_wardens, behind_our_cliffs) `tribute_chest`: Avail: exists Volgan. event_for Volgan `olen_offers_tribute`. AI 20; hist ×0.5.
- `stand_with_the_wardens` Stand with the Wardens (10,1; ← the_southern_storm; excl keep_the_old_quiet, behind_our_cliffs) `warden_crown`: Avail: exists Mirolon. event_for Mirolon `olen_offers_friendship`; proof +2. AI 20; hist ×2.
- `behind_our_cliffs` Behind Our Cliffs (12,1; ← the_southern_storm; excl keep_the_old_quiet, stand_with_the_wardens) `fort_wall`: building bunker 2 @capital; building coastal_bunker 1 @random_coastal. AI 15.
- `the_quiet_kept` The Quiet Kept (8,2; ← keep_the_old_quiet) `olive_branch`: Avail: flag `zin_dominion_tributary_friend`. stability 0.05; political_power 50. AI 20.
- `the_warden_league` The Heron Watch (10,2; ← stand_with_the_wardens) `banner_league`: Avail: flag `zin_mirolon_league_friend`; check `zin_regional_olen_mirolon_leads_faction`. `join_faction_of` Mirolon. AI 30; hist ×2.
- `the_cliffs_hold` The Cliffs Hold (12,2; ← behind_our_cliffs) `pass_fort`: add_spirit `cliffs_hold`. AI 15.

**D. The Breeze Healers** (x 0–2, rows 0–2).
- `breeze_healers` The Breeze Healers (1,0) `healer_herbs`: add_spirit `breeze_healers_spirit`. AI 20.
- `healers_to_mirolon` Healers to Mirolon (0,1; ← breeze_healers) `lake_town`: Avail: exists Mirolon. opinion Mirolon +15 (`healers_sent`); proof +2. AI 15.
- `healers_to_the_north` Healers to the North (2,1; ← breeze_healers) `envoy`: Avail: exists Aenor. opinion Aenor +10 (`healers_sent`). AI 10.
- `the_breeze_carries_word` The Breeze Carries Word (0,2; ← healers_to_mirolon / healers_to_the_north) `scout_lantern`: Avail: global_flag `zin_einar_named`; stage above 7. regard +15; renown +2. Description uses `[zin_loc_einar]`. AI 0; 50 when available.

**E. The Breeze Guard** (x 4–6, rows 0–2).
- `breeze_guard` The Breeze Guard (5,0; 70) `spear_levy`: army_experience 10; research [zin_cat_arms] 50% ×1. AI 25.
- `cliff_archers` Cliff Archers (4,1; ← breeze_guard) `bow_archers`: research [zin_cat_bows] 50% ×1. AI 15.
- `sea_watch` The Sea Watch (6,1; ← breeze_guard) `lighthouse`: add_spirit `sea_watch_spirit`. AI 15.
- `guard_of_the_breeze` Guard of the Breeze (4,2; ← cliff_archers + sea_watch; 70) `sword_shield`: add_spirit `guard_of_the_breeze_spirit`. AI 15.

**F. The Breeze Turns** (x 9–11, rows 4–6). Head `available`: `at_war`.
- `the_breeze_turns` The Breeze Turns (10,4; 21) `storm_sea`: war_support 0.10; manpower 1500. AI 0; 300 when available.
- `hold_the_cliffs` Hold the Cliffs (9,5; ← the_breeze_turns; 21) `fort_wall`: building bunker 1 @capital; timed_spirit `hold_the_cliffs_spirit` 180. AI 100.
- `the_shrines_shelter` The Shrines Shelter (11,5; ← the_breeze_turns; 21) `healer_herbs`: Avail: global_flag `zin_volgan_marches`. manpower 2000; stability 0.05. Text: refugees from the north climb to the shrines. AI 100.
- `the_breeze_returns` The Breeze Returns (10,6; ← hold_the_cliffs / the_shrines_shelter) `olive_branch`: Avail: not at_war. stability 0.10. AI 100.

### Key focuses

| Key | Name | Prerequisites | Effects summary |
| --- | --- | --- | --- |
| `keep_the_old_quiet` | Keep the Old Quiet | the_southern_storm | Event to Volgan: accept Olen's tribute (non-aggression; Olen gets `zin_dominion_tributary_friend`, so Volgan's AI does not target it before the march) |
| `stand_with_the_wardens` | Stand with the Wardens | the_southern_storm | Event to Mirolon: friendship (`zin_mirolon_league_friend`; opinion); Mirolon's proof +2 |
| `the_warden_league` | The Heron Watch | stand_with_the_wardens; Mirolon leads a faction | Joins Mirolon's faction |
| `the_breeze_and_the_lamp` | The Breeze and the Lamp | the_breeze_keepers | Footholds +1 (cap 3): the Houses' healers come to Olen |
| `the_breeze_alone` | The Breeze Alone | the_breeze_keepers | Footholds −1; drift defence |
| `the_shrines_shelter` | The Shrines Shelter | the_breeze_turns; `zin_volgan_marches` | Manpower and stability from refugees |

### Spirits

| Key | Name | Modifiers | Added / removed |
| --- | --- | --- | --- |
| `breeze_keepers` | The Breeze-Keepers | `stability_factor` 0.05, `drift_defence_factor` 0.05 | `the_breeze_keepers` |
| `breeze_and_lamp` | The Breeze and the Lamp | `monthly_population` 0.05, `stability_factor` 0.02 | `the_breeze_and_the_lamp` |
| `breeze_alone` | The Breeze Alone | `drift_defence_factor` 0.15 | `the_breeze_alone` |
| `cliff_terraces_spirit` | Cliff Terraces | `monthly_population` 0.05, `consumer_goods_factor` −0.02 | `cliff_terraces` |
| `breeze_markets_spirit` | Breeze Markets | `trade_opinion_factor` 0.10 | `breeze_markets` |
| `cliffs_hold` | The Cliffs Hold | `army_core_defence_factor` 0.10, `amphibious_invasion_defence` 0.20 | `the_cliffs_hold` |
| `breeze_healers_spirit` | The Breeze Healers | `army_org_factor` 0.03, `stability_factor` 0.02 | `breeze_healers` |
| `sea_watch_spirit` | The Sea Watch | `naval_detection` 0.10 | `sea_watch` |
| `guard_of_the_breeze_spirit` | Guard of the Breeze | `army_defence_factor` 0.05, `army_morale_factor` 0.05 | `guard_of_the_breeze` |
| `hold_the_cliffs_spirit` | Hold the Cliffs | `army_defence_factor` 0.10 | timed, 180 days |

### Events (namespace `zin_regional_olen`)

| # | Key | Title | To | Trigger | Picture | Options |
| ---: | --- | --- | --- | --- | --- | --- |
| 1 | `breeze_rises` | The Evening Breeze | Olen | The Holy Breeze | `generic_peace` | "Light the shrines." (stability 0.03) / "Open the cisterns." (political_power 25) |
| 2 | `rumours_from_nafeher` | Rumours from Nafeher | Olen | The Southern Storm | `ember_lands_storm` | One option. Text: the galleys of Dolon buy more salt than a peaceful land eats; the storms over Nafeher have not lifted in a year |
| 3 | `olen_offers_tribute` | Tribute from Olen | Volgan | Keep the Old Quiet | `generic_court` | "The quiet holds." (non_aggression with Olen; Volgan political_power 25; for_country Olen: political_power −50 and flag `zin_dominion_tributary_friend`; event_for Olen `an_answer_on_the_wind`; AI 80) / "Nafeher takes no gifts from the north." (event_for Olen `the_wind_falls_still`; AI 20) |
| 4 | `olen_offers_friendship` | Friendship from Olen | Mirolon | Stand with the Wardens | `mirolon_passes` | "Stand together." (for_country Olen: flag `zin_mirolon_league_friend`; opinion Olen +15 (`healers_sent`); event_for Olen `an_answer_on_the_wind`; AI 80) / "We keep our own counsel." (event_for Olen `the_wind_falls_still`; AI 20) |
| 5 | `an_answer_on_the_wind` | An Answer on the Wind | Olen | Accepting options of 3 and 4 | `generic_peace` | One option, "So the wind carries it." Text: the answer has come back on the evening wind, and it is yes |
| 6 | `the_wind_falls_still` | The Wind Falls Still | Olen | Refusing options of 3 and 4 | `ember_lands_storm` | One option, "We keep our cliffs." (stability 0.02). Text: the envoys came back with nothing |

### Historical AI route

1748–1750: the_holy_breeze, cliff_terraces, the_southern_storm, olenas_counsel, breeze_shrines, stand_with_the_wardens, breeze_healers, breeze_guard. 1750–1754: the_breeze_keepers, the_breeze_and_the_lamp, the_warden_league (when it exists), windmills_of_the_cliffs, cistern_roads, breeze_markets, healers_to_mirolon, cliff_archers, sea_watch. 1755 onward: war branch; the_shrines_shelter on the march; the rest.

---

## Nan

### Situation in 4A 1748

Nan is a warlord's realm of islands and peninsulas: Nan and Nimlol, held together by Warlord Dumar of Nimlol and his captains (roster; names proposed). Its sailors are storm pilots who know the reefs and the storm belt of the Ember Lands' coast, where foreign fleets founder; no other men sail those waters for a living. Inland, beyond Nimlol's hills, the elders say there is a stair that goes down into the dark, and that long ago a stranger from the north went down it and came back up (proposed telling of an established theft; no more is said). Nan answers to no one and sells to anyone.

### Role

- **Historical path (proposed):** Nan keeps its storm for itself: it sells pilots to no power, fortifies its isles, and stays out of the war unless the war comes to it. It listens to Mirolon's invitation and keeps its own counsel.
- **Alternatives:** pilots for Nafeher (Volgan's fleet and landings gain from Nan's skill; Nan gets coin and is left alone before the march); pilots for the wardens (Nan ferries Mirolon's exiles north when the passes fall).

### Ruler and court (proposed)

| Id | Name | Role | Traits |
| --- | --- | --- | --- |
| `<Nan>_zin_ruler` | Warlord Dumar of Nimlol | Country leader, `zin_dom_warlord` | — |
| `zin_regional_nan_seska` | Pilot-Master Seska | Political advisor | `zin_adv_envoy` |
| `zin_regional_nan_rook` | Rook Saltjaw | Political advisor | `zin_adv_war_speaker` |
| `zin_regional_nan_vennick` | Old Vennick of the Rim | Political advisor | `zin_adv_whisper_master` |
| `zin_regional_nan_isra` | Captain Isra Vane | Navy leader, skill 3 | — |

### Tree `regional_nan` (30 focuses)

**A. The Warlord of Nimlol** (x 0–2, rows 0–3). Exclusive: *One Warlord* / *The Captains' Moot*.
- `warlord_of_nimlol` The Warlord of Nimlol (1,0; 70) `crown_iron`: political_power 50; event `warlord_speaks`. AI 40.
- `dumars_captains` Dumar's Captains (0,1; ← warlord_of_nimlol) `war_council_map`: army_experience 5; political_power 25. AI 20.
- `the_island_lords` The Island Lords (2,1; ← warlord_of_nimlol) `anchor_rope`: stability 0.05. AI 20.
- `one_warlord` One Warlord (2,2; ← dumars_captains / the_island_lords; excl the_captains_moot) `sword_shield`: add_spirit `one_warlord_spirit`. AI 15; hist ×2.
- `the_captains_moot` The Captains' Moot (0,2; ← dumars_captains / the_island_lords; excl one_warlord) `council_table`: add_spirit `captains_moot`. AI 10.
- `nan_and_nimlol` Nan and Nimlol (2,3; ← one_warlord / the_captains_moot; 70) `alliance_rings`: add_spirit `nan_and_nimlol_spirit`; political_power 50. AI 15.

**B. The Storm Pilots** (x 4–6, rows 0–3).
- `storm_pilots` The Storm Pilots (5,0; 70) `storm_sea`: add_spirit `storm_pilots_spirit`; navy_experience 10. AI 35.
- `black_reefs_charted` The Black Reefs Charted (4,1; ← storm_pilots) `sea_charts`: research [zin_cat_galleys] 50% ×1; building dockyard 1 @random_coastal. AI 15.
- `harbour_of_nan` The Harbour of Nan (6,1; ← storm_pilots) `harbour_lake`: building naval_base 1 @capital. AI 15.
- `the_storm_is_our_wall` The Storm Is Our Wall (4,2; ← black_reefs_charted + harbour_of_nan; 70) `storm_sea`: building coastal_bunker 2 @capital; add_spirit `storm_wall`. AI 20.
- `pilots_for_hire` Pilots for Hire (4,3; ← the_storm_is_our_wall) `coin_chest`: political_power 50. AI 15.

**C. The Stair Below** (x 8–10, rows 0–2).
- `tales_of_the_stair` Tales of the Stair (9,0) `abyss_stair`: event `tales_of_the_stair`. AI 20.
- `watchers_on_the_rim` Watchers on the Rim (8,1; ← tales_of_the_stair) `eye_watchful`: add_spirit `rim_watch`. AI 15.
- `leave_the_deep_alone` Leave the Deep Alone (10,1; ← tales_of_the_stair) `olive_branch`: stability 0.05. AI 15.
- `what_the_deep_keeps` What the Deep Keeps (8,2; ← watchers_on_the_rim / leave_the_deep_alone) `book_lore`: political_power 25; research [zin_cat_dark_rites] 25% ×1. Text: the elders say the Abyss-folk keep to their dark, and Nan keeps to its sea. AI 10.

**D. Between Storm and Sea** (x 12–16, rows 0–2). Three-way exclusive at row 1.
- `between_storm_and_sea` Between Storm and Sea (14,0) `scroll_treaty`: political_power 25. AI 30.
- `pilots_for_nafeher` Pilots for Nafeher (12,1; ← between_storm_and_sea; excl pilots_for_the_wardens, pilots_for_no_one) `banner_black`: Avail: exists Volgan. event_for Volgan `nan_offers_pilots`. AI 10; hist ×0.3; free ×2.
- `pilots_for_the_wardens` Pilots for the Wardens (14,1; ← between_storm_and_sea; excl pilots_for_nafeher, pilots_for_no_one) `warden_crown`: Avail: exists Mirolon. event_for Mirolon `nan_pilots_for_the_wardens`. AI 10; hist ×0.5.
- `pilots_for_no_one` Pilots for No One (16,1; ← between_storm_and_sea; excl pilots_for_nafeher, pilots_for_the_wardens) `storm_sea`: add_spirit `own_storms`. AI 15; hist ×3.
- `dark_coin` Dark Coin (12,2; ← pilots_for_nafeher) `coin_chest`: political_power 50; equipment zin_arms_equipment 300. AI 20.
- `the_exiles_road` The Exiles' Road (14,2; ← pilots_for_the_wardens) `ship_voyage`: Avail: check `zin_regional_nan_exiles_road_open` (global flag `zin_mirolon_fallen`, or Mirolon at war with Volgan). event_for Mirolon `ships_for_the_exiles`. AI 100 when available.
- `the_warlords_neutrality` The Warlord's Neutrality (16,2; ← pilots_for_no_one) `banner_plain`: stability 0.05; political_power 25. AI 20.

**E. Island Warbands** (x 18–20, rows 0–2).
- `island_warbands` Island Warbands (19,0; 70) `sword_shield`: army_experience 10; research [zin_cat_arms] 50% ×1. AI 25.
- `reef_raiders` Reef Raiders (18,1; ← island_warbands) `corsair_raider`: army_experience 5; navy_experience 5. AI 15.
- `peninsula_forts` Peninsula Forts (20,1; ← island_warbands) `fort_wall`: building bunker 1 @capital. AI 15.
- `the_warlords_host` The Warlord's Host (18,2; ← reef_raiders + peninsula_forts; 70) `war_drums`: add_spirit `warlords_host`. AI 15.

**F. The Isles at War** (x 10–12, rows 4–6). Head `available`: `at_war`.
- `the_isles_at_war` The Isles at War (11,4; 21) `storm_sea`: war_support 0.10; manpower 1000. AI 0; 300 when available.
- `the_storm_shelters_us` The Storm Shelters Us (10,5; ← the_isles_at_war; 21) `storm_sea`: timed_spirit `storm_shelter` 365. AI 100.
- `raiders_of_the_reefs` Raiders of the Reefs (12,5; ← the_isles_at_war; 21) `corsair_raider`: navy_experience 15. AI 100.
- `the_isles_endure` The Isles Endure (10,6; ← the_storm_shelters_us / raiders_of_the_reefs) `anchor_rope`: Avail: not at_war. stability 0.10. AI 100.

### Key focuses

| Key | Name | Prerequisites | Effects summary |
| --- | --- | --- | --- |
| `storm_pilots` | The Storm Pilots | — | Spirit: Nan's fleets move and fight well in the storm belt |
| `pilots_for_nafeher` | Pilots for Nafeher | between_storm_and_sea | Event to Volgan: take the pilots (Volgan gets timed idea `zin_regional_nan_pilots_of_nafeher`; Nan gets coin, non-aggression and `zin_dominion_tributary_friend`) |
| `pilots_for_the_wardens` | Pilots for the Wardens | between_storm_and_sea | Event to Mirolon: friendship (`zin_mirolon_league_friend`) and Nan's promise to carry the exiles |
| `the_exiles_road` | The Exiles' Road | pilots_for_the_wardens; Mirolon at war with Volgan or fallen | Event to Mirolon: Nan's ships carry 3,000 of Mirolon's people north (Mirolon manpower +3,000; opinion) |
| `pilots_for_no_one` | Pilots for No One | between_storm_and_sea | The historical road: Nan keeps its storm for itself |
| `tales_of_the_stair` | Tales of the Stair | — | Flavour; nothing names Roka's fate, the thief or his master |

### Spirits

| Key | Name | Modifiers | Added / removed |
| --- | --- | --- | --- |
| `one_warlord_spirit` | One Warlord | `political_power_gain` 0.10, `war_support_factor` 0.05 | `one_warlord` |
| `captains_moot` | The Captains' Moot | `stability_factor` 0.05, `naval_detection` 0.05 | `the_captains_moot` |
| `nan_and_nimlol_spirit` | Nan and Nimlol | `stability_factor` 0.05, `political_power_gain` 0.05 | `nan_and_nimlol` |
| `storm_pilots_spirit` | The Storm Pilots | `naval_speed_factor` 0.05, `navy_org_factor` 0.05, `naval_detection` 0.10 | `storm_pilots` |
| `storm_wall` | The Storm Is Our Wall | `amphibious_invasion_defence` 0.25, `coastal_bunker_effectiveness_factor` 0.10 | `the_storm_is_our_wall` |
| `rim_watch` | Watchers on the Rim | `army_intel_factor` 0.05, `enemy_operative_detection_chance_factor` 0.10 | `watchers_on_the_rim` |
| `own_storms` | Pilots for No One | `drift_defence_factor` 0.10, `trade_opinion_factor` 0.05 | `pilots_for_no_one` |
| `warlords_host` | The Warlord's Host | `army_attack_factor` 0.05, `army_org_factor` 0.03 | `the_warlords_host` |
| `storm_shelter` | The Storm Shelters Us | `amphibious_invasion_defence` 0.25, `army_defence_factor` 0.05 | timed, 365 days |
| `pilots_of_nafeher` (given to Volgan, idea `zin_regional_nan_pilots_of_nafeher`) | Pilots of Nan | `naval_speed_factor` 0.05, `naval_invasion_prep_speed` 0.20 | Volgan, timed 730 days (event 3) |

### Events (namespace `zin_regional_nan`)

| # | Key | Title | To | Trigger | Picture | Options |
| ---: | --- | --- | --- | --- | --- | --- |
| 1 | `warlord_speaks` | The Warlord Speaks | Nan | The Warlord of Nimlol | `generic_court` | "The captains obey." (political_power 25) / "The isles are heard." (stability 0.03) |
| 2 | `tales_of_the_stair` | Tales of the Stair | Nan | Tales of the Stair | `ember_lands_storm` | One option. Text: inland of Nimlol a stair goes down into the dark; long ago a stranger from the north went down it and came back up; the elders do not say what he carried, and no one in Nan has gone to look |
| 3 | `nan_offers_pilots` | Pilots from Nan | Volgan | Pilots for Nafeher | `generic_sea` | "Take the pilots." (timed_spirit `pilots_of_nafeher` 730 days on Volgan; non_aggression with Nan; for_country Nan: political_power 50 and flag `zin_dominion_tributary_friend`; event_for Nan `an_answer_from_the_isles`; AI 70) / "Nafeher needs no ships." (event_for Nan `the_offer_refused`; AI 30) |
| 4 | `ships_for_the_exiles` | Ships for the Exiles | Mirolon | The Exiles' Road | `generic_sea` | One option, "Carry our people north." (manpower 3000; opinion Nan +20 (`exiles_carried`); AI 100) |
| 5 | `an_answer_from_the_isles` | An Answer from the Isles | Nan | Accepting options of 3 and 6 | `generic_sea` | One option, "The isles are paid." Text: the offer was taken |
| 6 | `nan_pilots_for_the_wardens` | Pilots for the Wardens | Mirolon | Pilots for the Wardens | `mirolon_passes` | "Take their hands." (for_country Nan: flag `zin_mirolon_league_friend`; opinion Nan +15 (`pilots_friend`); event_for Nan `an_answer_from_the_isles`; AI 70) / "Nan sells to anyone." (event_for Nan `the_offer_refused`; AI 30) |
| 7 | `the_offer_refused` | The Offer Refused | Nan | Refusing options of 3 and 6 | `generic_sea` | One option, "Then we keep our storm." (stability 0.02). Text: the envoys came back with nothing |

### Historical AI route

1748–1750: warlord_of_nimlol, storm_pilots, island_warbands, dumars_captains, the_island_lords, black_reefs_charted, harbour_of_nan, tales_of_the_stair. 1750–1754: one_warlord, the_storm_is_our_wall, between_storm_and_sea, pilots_for_no_one, the_warlords_neutrality, watchers_on_the_rim, reef_raiders, peninsula_forts, nan_and_nimlol. 1755 onward: war branch only if attacked; the rest.

---

## The Nether

**Status of this section:** proposed design of 25 October 2026, written autonomously while the owner is away (handoff [../../../plans/focus_new_trees/burrikkrit_nether_handoff.md](../../../plans/focus_new_trees/burrikkrit_nether_handoff.md)). Every focus, spirit, event, number and route below is **proposed**; the lore it rests on is listed under "Lore basis for this tree". The design data is [docs/design/focus/regional_nether.json](../../../design/focus/regional_nether.json); it compiles with the builder's focus compiler against the new world roster. The roster makes the Nether a country of its own (tag NET), so the Volgan spec's note that the King of Demons' court "is not a country" is superseded for this tree by the [Nether dossier](../../../lore/regions/nether.md) section 11; the Nether pact itself stays on Puvulan (Volgan's realm) and is moved only through `zin_volgan_add_nether_pact`.

| Item | Value |
| --- | --- |
| Tree id | `regional_nether` |
| Country | Nether (tag NET; Ember Lands, the Nether island and the Halls beneath it; 1 to 2 states; demons 0.17 with men, orcs and goblins as thralls; culture `nether_houses`; faith the Pact-Rite; Shadow, `zin_shadow_dread`; independent, not sworn to Nafeher) |
| Focuses | 46; columns 0–22, rows 0–9 |
| Events | `zin_regional_nether` (7) |
| Spirits | 13 |
| Former labels | The Hell, Netherbus Island (drawn) |

### Lore basis for this tree

**Established or owner-decided:** the Nether, in the south of the Ember Lands, is the seat of the King of Demons; demons need not all serve Volgan; demons raided Aenor and other lands through portals in the Second Age, Agon among them (vault *Nether*, *Agon*); the king has an original name that no text gives, his pacts bind the living, and the dead remain Zol's (K15); devils are bound to their bodies, can be killed, and return only through the lava rite with their skull (K15); the Nether, the Void and the Abyss are distinct; Volgan's manifested body is destroyed and his spiritual fate stays open (B34).

**Proposed elsewhere and used here:** the Burning Shore, the Halls and Zarath-Nazur; the houses of the Halls with their pact-names; the house of Agon as one of the oldest and least obedient; the bargain with Nafeher renewed each reign and never sworn; the Nether Maw as a border disputed with Puvulan; the fire-galleys of the Sea of Lava; thralls; the dossier events "A Summoner at the Rim", "Agon Raids Alone", "The Gate of Nezer Smoulders" and "The King Will Not Take the Dead" ([Nether dossier](../../../lore/regions/nether.md) sections 2 to 12); the court of Khorvael, Zhorara, Zarek, Vorathael and Thazira (`tools/content/data/world/characters/ember_lands.json`); the Burning Gate of Nezer; the Nether pact mechanic ([Volgan](../../04_mechanics/volgan_southern_dominion.md) section 5).

**Proposed here:** every focus, spirit, event and number; the houses' settlement (the King's Favour or the Houses' Due) and Agon's two fates; the gates for Nafeher or for the houses; the three answers to the envoys; the Nether keeping the lava-rite pits (owner question NET-3); the three answers to the silence in Nafeher.

**Kept open (no text closes them):** the king's name (never written; the dossier's proposed Kherazel is not used), his kind, rank and relation to Volgan; Agon's own fate (the tree names only his house and its lord Khorvael); which Old God the devils served (no text says); what remains of Volgan ("the throne in Nafeher does not answer", "what remains of the master of Nafeher, no one living can say"). A demon's text never says that every demon is the king's subject.

### Situation in 4A 1748

Under Mount Nether, in the obsidian Halls where the heat is greatest, the King of Demons holds court at Zarath-Nazur over some 6,000 demons of the houses, a handful of devils on the Burning Shore and about 30,000 thralls. The houses compete for his favour and for the right to open the portal rings, which have stood closed since the houses quarrelled with the Necromancer's order. Envoys of Nafeher come once in every reign to buy Netherborn companies; the king names a price, never swears and never kneels. Those who know the old rites can still call on him, and what he gives is real; he takes his price from the living, and the heir of a dead bargainer goes free.

**Starting problem:** the houses contend (`houses_contend`, a calm and authority penalty), and every route forward is a bargain with a cost: with the houses, with Nafeher, with mortal summoners or with the devils.

### Role in the story

- **Historical path (proposed):** the king favours the houses he chooses and humbles the house of Agon; he renews the bargain, opens the rings for Nafeher's wars and sells companies to the march north; when Volgan's body breaks he holds the Steward to the bargain. This is a proposal, not lore (owner question NET-1).
- **Divergences offered:** the king refuses Nafeher (the dossier's `nether_refuses_volgan`: the pact falls by 20 and the Maw is fortified); the rings open for the houses alone; mortal pacts that raise the Gathering Dark (`nether_mortal_pact`); after the break, the king calls the freed demon realms of the island home, or seals the Halls.
- **Peaceful start:** nothing available on 1 Lumae 4A 1748 declares war, creates a war goal or a claim. The war branch (G) and `fire_from_the_rings` need the Nether to be at war; the AI never invades the surface.

### Ruler and court

All are records of `tools/content/data/world/characters/ember_lands.json`; the tree recruits the advisors and the navy leader with a guarded `recruit_character`.

| Id | Name | Role | Recruited by |
| --- | --- | --- | --- |
| `NET_zin_ruler` | The King of Demons (no name shown) | Country leader (`zin_trait_king_of_demons`, `zin_trait_secluded_eldest`) | country history |
| `zin_nether_khorvael` | Khorvael of the House of Agon | Political advisor (`zin_adv_pact_broker`) | `the_house_of_agon` |
| `zin_nether_hazek` | Zhorara, Keeper of the Portal Rings | Theorist (`zin_adv_pact_broker`) | `the_portal_rings` |
| `zin_nether_zarek` | Zarek, Master of the Galleries | Army chief (`zin_adv_muster_master`) | `the_obsidian_galleries` |
| `zin_nether_hazath` | Thazira of the Sea of Lava | Navy leader | `fire_galleys` |
| `zin_nether_vorathael` | Vorathael of the Burning Shore | Field marshal (named in `companies_through_the_rings`) | not recruited by the tree |

### Branches

| Br. | Branch | Columns | Opens | Focuses | Payoff |
| --- | --- | --- | --- | ---: | --- |
| A | The Houses of the Halls | 16–19, rows 0–5 | start | 9 | Exclusive: the King's Favour (humble Agon's house) or the Houses' Due (give Agon's house the Maw); `the_halls_answer` |
| B | The Pacts | 12–15, rows 0–4 | start | 7 | Pact-heralds, a summoner's bargain, thralls, the rule that the king does not take the dead; `every_bargain_kept` (spirit upgrade, flag `zin_nether_pacts_deep`) |
| C | The Gates | 8–11, rows 0–4 | start | 7 | The rings cleared and relit (with Nezer's broken ring); exclusive gates for Nafeher or for the houses; `fire_from_the_rings` in war |
| D | The Bargain with Nafeher | 3–7, rows 0–3 | Puvulan exists | 7 | Exclusive three-way: renew, raise the price, or refuse; companies for hire or the Maw disputed; `a_bargain_never_an_oath` |
| E | The Burning Shore | 0–3, rows 0–4 | start | 8 | Galleries, fire-galleys, fire-glass, outer forts, `the_shore_holds`; the devils of the shore and the lava rite |
| G | The Houses at War | 2–4, rows 7–8 | at war | 3 | Levies, the shore held, companies through the relit rings |
| F | Silence in Nafeher (the Volgan beat) | 6–10, rows 7–9 | `zin_volgan_body_destroyed` | 5 | Exclusive three-way choice; `the_long_counsel` |

Mutual exclusions: A `the_kings_favour` / `the_houses_due`; C `gates_for_nafeher` / `gates_for_the_houses`; D `renew_the_bargain` / `raise_the_price` / `refuse_nafeher`; F `hold_the_steward_to_the_bargain` / `call_the_kin_home` / `seal_the_halls`.

**The choice when Volgan's body breaks (F).** `silence_in_nafeher` is available only after `zin_volgan_body_destroyed` (a refreshed flag of E4, used here in `available` only). Then:

- **Hold the Steward to the Bargain:** the pact with Puvulan rises by 10 and the opinion holds; the Nether stays Nafeher's paid supplier under the Steward. Needs Puvulan and no earlier refusal.
- **Call the Kin Home:** for each of Nezer, Khorvrath and Dolon that exists and is no longer a subject (the Volgan spec's `zin_dominion.18` frees members whose oath falls below 40), the event `the_king_calls_the_kin` offers friendship; a kin court that answers is guaranteed by the Nether. Available only when at least one of them stands free (`zin_regional_nether_kin_unsworn`).
- **Seal the Halls:** the rings go dark and the pact falls by 10; a strong defensive spirit.

Cross-branch links: the gates branch's `zin_nether_rings_lit` opens `companies_through_the_rings` in war; a refusal in D closes `gates_for_nafeher`, `companies_for_hire` and `hold_the_steward_to_the_bargain`; giving Agon's house the Maw (A) sours Puvulan's opinion, which the bargain (D) must then buy back; the pacts (B) raise the Gathering Dark through events, the gates (C) through `the_rings_relit`, the devils (E) through their bargain.

### Focuses

Notation as in this file; "Puvulan: call …" is `for_country Puvulan`; "recruit" is a guarded `raw` `recruit_character`.

| Br. | Key | Name | Icon | Prerequisites | Excl. | x,y | Days | Available | Effects | AI |
| --- | --- | --- | --- | --- | --- | --- | ---: | --- | --- | --- |
| A | `the_throne_of_embers` | The Throne of Embers | `throne_ashen` | — | — | 21,0 | 35 | — | pp 50; spirit `houses_contend` | AI 30 |
| A | `the_kings_hall` | The King's Hall | `crown_iron` | the_throne_of_embers | — | 20,1 | 35 | — | pp 25; stab 0.02 | AI 20 |
| A | `the_house_of_agon` | The House of Agon | `demon_horn` | the_throne_of_embers | — | 22,1 | 35 | — | event `agon_raids_alone`; recruit `zin_nether_khorvael` | AI 20 |
| A | `the_pact_names_counted` | The Pact-Names Counted | `scroll_sealed` | the_kings_hall + the_house_of_agon | — | 21,2 | 35 | — | pp 50 | AI 20 |
| A | `the_kings_favour` | The King's Favour | `seal_royal` | the_pact_names_counted | the_houses_due | 20,3 | 70 | — | swap `houses_contend`→`kings_favour_spirit` | AI 15; ×2 if `zin_rules_is_historical` |
| A | `the_houses_due` | The Houses' Due | `council_table` | the_pact_names_counted | the_kings_favour | 22,3 | 70 | — | swap `houses_contend`→`houses_due_spirit`; mp 1000 | AI 10 |
| A | `humble_the_house_of_agon` | Humble the House of Agon | `chain_broken` | the_kings_favour | — | 20,4 | 35 | — | stab 0.05; pp 25; flag `zin_nether_agon_humbled` | AI 15 |
| A | `give_agon_the_maw` | Give Agon's House the Maw | `nether_gate` | the_houses_due | — | 22,4 | 35 | — | army_xp 15; bld bunker 1 @capital; flag `zin_nether_agon_holds_maw`; if exists Puvulan: opinion Puvulan `maw_disputed` both ways | AI 15 |
| A | `the_halls_answer` | The Halls Answer to One Throne | `throne_ashen` | humble_the_house_of_agon / give_agon_the_maw | — | 21,5 | 70 | — | pp 75; stab 0.05 | AI 15 |
| B | `the_old_rites` | The Old Rites | `rune_stone` | — | — | 17,0 | 35 | — | flag `zin_nether_pacts_open`; pp 25 | AI 30 |
| B | `the_pact_heralds` | The Pact-Heralds | `envoy` | the_old_rites | — | 16,1 | 35 | — | spirit `pact_heralds_spirit` | AI 20 |
| B | `a_summoner_at_the_rim` | A Summoner at the Rim | `censer` | the_old_rites | — | 18,1 | 35 | — | event `a_summoner_at_the_rim` | AI 20 |
| B | `to_the_letter` | To the Letter | `seal_wax` | the_pact_heralds + a_summoner_at_the_rim | — | 17,2 | 70 | — | spirit `kept_to_the_letter` | AI 20 |
| B | `thralls_of_the_burning_shore` | Thralls of the Burning Shore | `levy_muster` | to_the_letter | — | 16,3 | 35 | — | mp 2000; stab -0.02 | AI 15 |
| B | `the_king_does_not_take_the_dead` | The King Does Not Take the Dead | `grave_field` | to_the_letter | — | 18,3 | 35 | — | event `the_dead_are_not_his` | AI 15 |
| B | `every_bargain_kept` | Every Bargain Kept | `handshake_oath` | thralls_of_the_burning_shore + the_king_does_not_take_the_dead | — | 17,4 | 70 | — | swap `kept_to_the_letter`→`every_bargain_kept_spirit`; flag `zin_nether_pacts_deep` | AI 15 |
| C | `the_portal_rings` | The Portal Rings | `ring_doors` | — | — | 13,0 | 35 | — | res [zin_cat_dark_rites] 0.5 ×1; recruit `zin_nether_hazek` | AI 25 |
| C | `clear_the_old_rings` | Clear the Old Rings | `quarry_stone` | the_portal_rings | — | 12,1 | 70 | — | bld infrastructure 1 @capital; pp 25 | AI 20 |
| C | `the_gate_of_nezer_smoulders` | The Gate of Nezer Smoulders | `nether_gate` | the_portal_rings | — | 14,1 | 35 | exists Nezer | event_for Nezer `the_broken_ring` | AI 20 |
| C | `the_rings_relit` | The Rings Relit | `ring_doors` | clear_the_old_rings + the_gate_of_nezer_smoulders | — | 13,2 | 70 | — | flag `zin_nether_rings_lit`; res [zin_cat_dark_rites] 0.5 ×1; call `zin_world_add_gathering_dark`(value 1) | AI 20 |
| C | `gates_for_nafeher` | Gates for Nafeher | `banner_black` | the_rings_relit | gates_for_the_houses | 12,3 | 35 | exists Puvulan; not_flag zin_nether_refused_nafeher | Puvulan: call `zin_volgan_add_nether_pact`(value 10); opinion Puvulan `bargain_kept` both ways | AI 15; ×3 if `zin_rules_is_historical` |
| C | `gates_for_the_houses` | Gates for the Houses | `demon_horn` | the_rings_relit | gates_for_nafeher | 14,3 | 35 | — | spirit `houses_gates`; if exists Puvulan: Puvulan: call `zin_volgan_add_nether_pact`(value -5) | AI 10 |
| C | `fire_from_the_rings` | Fire from the Rings | `nether_gate` | gates_for_nafeher / gates_for_the_houses | — | 13,4 | 35 | at_war | timed `fire_from_the_rings_spirit` 180; ws 0.05 | AI 100 |
| D | `envoys_of_nafeher` | Envoys of Nafeher | `envoy` | — | — | 8,0 | 35 | exists Puvulan | pp 25 | AI 30 |
| D | `renew_the_bargain` | Renew the Bargain | `handshake_oath` | envoys_of_nafeher | raise_the_price, refuse_nafeher | 6,1 | 35 | — | Puvulan: call `zin_volgan_add_nether_pact`(value 10); pp 50; opinion Puvulan `bargain_kept` both ways | AI 20; ×3 if `zin_rules_is_historical` |
| D | `raise_the_price` | Raise the Price | `tribute_chest` | envoys_of_nafeher | renew_the_bargain, refuse_nafeher | 8,1 | 35 | — | Puvulan: call `zin_volgan_add_nether_pact`(value 5); pp -50; pp 100; opinion Puvulan `price_raised` both ways | AI 15 |
| D | `refuse_nafeher` | Refuse Nafeher | `chain_broken` | envoys_of_nafeher | renew_the_bargain, raise_the_price | 10,1 | 35 | — | Puvulan: call `zin_volgan_add_nether_pact`(value -20); opinion Puvulan `refused_nafeher` both ways; spirit `kings_own_counsel`; flag `zin_nether_refused_nafeher` | AI 5; ×0 if `zin_rules_is_historical` |
| D | `companies_for_hire` | Companies for Hire | `levy_muster` | renew_the_bargain / raise_the_price | — | 7,2 | 70 | exists Puvulan; not_flag zin_nether_refused_nafeher | Puvulan: mp 3000; call `zin_volgan_add_dominion_strength`(value 2); pp 50 | AI 20 |
| D | `the_maw_disputed` | The Maw Disputed | `fort_wall` | refuse_nafeher | — | 10,2 | 70 | — | bld bunker 2 @capital; army_xp 10; ws 0.05 | AI 20 |
| D | `a_bargain_never_an_oath` | A Bargain, Never an Oath | `scroll_treaty` | companies_for_hire / the_maw_disputed | — | 9,3 | 70 | — | pp 100; stab 0.05 | AI 15 |
| E | `the_burning_shore` | The Burning Shore | `ember_desert` | — | — | 2,0 | 70 | — | bld industrial_complex 1 @capital | AI 25 |
| E | `the_obsidian_galleries` | The Obsidian Galleries | `mine_cart` | the_burning_shore | — | 0,1 | 70 | — | bld industrial_complex 1 @capital; recruit `zin_nether_zarek` | AI 20 |
| E | `fire_galleys` | Fire-Galleys on the Sea of Lava | `galley_oars` | the_burning_shore | — | 3,1 | 70 | — | bld dockyard 1 @capital; navy_xp 10; res [zin_cat_galleys] 0.5 ×1; recruit `zin_nether_hazath` | AI 15 |
| E | `fire_glass_and_sulphur` | Fire-Glass and Sulphur | `foundry_fire` | the_obsidian_galleries | — | 0,2 | 70 | — | bld arms_factory 1 @capital; eq zin_nether_arms_equipment 200 | AI 15 |
| E | `the_outer_forts` | The Outer Forts of the Shore | `fort_wall` | fire_galleys | — | 2,2 | 70 | — | bld coastal_bunker 1 @capital; bld naval_base 1 @capital | AI 15 |
| E | `devils_of_the_burning_shore` | Devils of the Burning Shore | `ashen_waste` | fire_galleys | — | 4,2 | 35 | — | event `the_devils_on_the_shore` | AI 15 |
| E | `the_shore_holds` | The Shore Holds | `ember_desert` | fire_glass_and_sulphur + the_outer_forts | — | 1,3 | 70 | — | spirit `shore_holds_spirit` | AI 15 |
| E | `the_lava_rite` | The Lava Rite | `bones_risen` | devils_of_the_burning_shore | — | 4,3 | 70 | — | spirit `lava_rite_spirit`; flag `zin_nether_keeps_lava_rite` | AI 15 |
| G | `the_houses_take_the_field` | The Houses Take the Field | `war_drums` | — | — | 2,5 | 35 | at_war | ws 0.1; mp 2000 | AI 100 |
| G | `hold_the_burning_shore` | Hold the Burning Shore | `beacon` | the_houses_take_the_field | — | 1,6 | 35 | — | bld coastal_bunker 1 @capital; timed `shore_defended` 180 | AI 100 |
| G | `companies_through_the_rings` | Companies through the Rings | `nether_gate` | the_houses_take_the_field | — | 3,6 | 35 | flag zin_nether_rings_lit | army_xp 15; eq zin_nether_arms_equipment 300 | AI 100 |
| F | `silence_in_nafeher` | Silence in Nafeher | `silent_throne` | — | — | 8,5 | 35 | global_flag zin_volgan_body_destroyed | stab 0.05; event `silence_in_nafeher` | AI 100 |
| F | `hold_the_steward_to_the_bargain` | Hold the Steward to the Bargain | `scroll_treaty` | silence_in_nafeher | call_the_kin_home, seal_the_halls | 6,6 | 35 | exists Puvulan; not_flag zin_nether_refused_nafeher | Puvulan: call `zin_volgan_add_nether_pact`(value 10); pp 50; opinion Puvulan `bargain_kept` both ways | AI 20; ×3 if `zin_rules_is_historical` |
| F | `call_the_kin_home` | Call the Kin Home | `banner_league` | silence_in_nafeher | hold_the_steward_to_the_bargain, seal_the_halls | 8,6 | 35 | `zin_regional_nether_kin_unsworn` | call `zin_regional_nether_call_kin`; stab 0.03 | AI 15; ×0.5 if `zin_rules_is_historical` |
| F | `seal_the_halls` | Seal the Halls | `ward_circle` | silence_in_nafeher | hold_the_steward_to_the_bargain, call_the_kin_home | 10,6 | 35 | — | spirit `halls_sealed`; if exists Puvulan: Puvulan: call `zin_volgan_add_nether_pact`(value -10) | AI 10 |
| F | `the_long_counsel` | The Long Counsel of the Halls | `throne_ashen` | hold_the_steward_to_the_bargain / call_the_kin_home / seal_the_halls | — | 8,7 | 70 | — | pp 100; stab 0.05 | AI 100 |

### Spirits

| Key | Name | Modifiers |
| --- | --- | --- |
| `houses_contend` | The Houses Contend | `stability_factor` -0.03, `political_power_factor` -0.05 |
| `kings_favour_spirit` | The King's Favour | `political_power_gain` 0.1, `stability_factor` 0.05, `drift_defence_factor` 0.1 |
| `houses_due_spirit` | The Houses' Due | `army_attack_factor` 0.05, `war_support_factor` 0.05, `stability_factor` -0.02 |
| `pact_heralds_spirit` | The Pact-Heralds | `opinion_gain_monthly_factor` 0.1, `improve_relations_maintain_cost_factor` -0.1 |
| `kept_to_the_letter` | To the Letter | `political_power_gain` 0.1, `trade_opinion_factor` 0.05 |
| `every_bargain_kept_spirit` | Every Bargain Kept | `political_power_gain` 0.15, `trade_opinion_factor` 0.1, `recruitable_population_factor` 0.05 |
| `houses_gates` | Gates for the Houses | `army_attack_factor` 0.05, `breakthrough_factor` 0.05 |
| `fire_from_the_rings_spirit` | Fire from the Rings | `army_attack_factor` 0.1, `breakthrough_factor` 0.1 |
| `kings_own_counsel` | The King's Own Counsel | `drift_defence_factor` 0.15, `stability_factor` 0.03 |
| `shore_holds_spirit` | The Shore Holds | `army_core_defence_factor` 0.1, `heat_attrition_factor` -0.25, `production_speed_buildings_factor` 0.05 |
| `lava_rite_spirit` | The Lava Rite | `army_morale_factor` 0.05, `experience_gain_army_factor` 0.1 |
| `halls_sealed` | The Halls Sealed | `drift_defence_factor` 0.2, `army_core_defence_factor` 0.15, `stability_factor` 0.05 |
| `shore_defended` | The Shore Defended | `army_core_defence_factor` 0.15 |

Spirit lifecycles: `houses_contend` → `kings_favour_spirit` or `houses_due_spirit`; `kept_to_the_letter` → `every_bargain_kept_spirit`; `fire_from_the_rings_spirit` and `shore_defended` are timed (180 days).

### Events (namespace `zin_regional_nether`)

The non-committal option is listed first (E2). `silence_in_nafeher` uses the gated picture `volgan_broken`; it fires only from a focus whose `available` requires `zin_volgan_body_destroyed`.

| # | Key | Title | Picture | Options |
| ---: | --- | --- | --- | --- |
| 1 | `agon_raids_alone` | Agon Raids Alone | `ember_lands_storm` | "Let them keep their sport." (army_xp 10; stab -0.02) AI 50 / "Call the house to the Halls." (pp -25; stab 0.03) AI 50; ×1.5 if `zin_rules_is_historical` |
| 2 | `a_summoner_at_the_rim` | A Summoner at the Rim | `ember_lands_storm` | "Send him home unanswered." AI 20 / "Hear his price." (pp 50; mp 500; call `zin_world_add_gathering_dark`(value 1)) AI 80 |
| 3 | `the_dead_are_not_his` | The King Will Not Take the Dead | `grave_muster` | "The heir owes nothing." (stab 0.05) AI 50 / "Offer the heir a pact of his own." (pp 25; call `zin_world_add_gathering_dark`(value 1)) AI 50 |
| 4 | `the_broken_ring` | The Broken Ring | `ember_lands_storm` | "The ring stays broken, and it stays ours." AI 50 / "Let the keepers look, under guard." (pp 25; opinion FROM `kin_courtesy` both ways; FROM: res [zin_cat_dark_rites] 0.5 ×1) AI 50 |
| 5 | `the_devils_on_the_shore` | Devils on the Burning Shore | `ember_lands_storm` | "Leave them to their lairs." AI 30 / "Strike a bargain with the devils." (army_xp 15; ws 0.03; call `zin_world_add_gathering_dark`(value 1)) AI 70 |
| 6 | `silence_in_nafeher` | Silence in Nafeher | `volgan_broken` | "The Halls will choose in their own time." (stab 0.03) |
| 7 | `the_king_calls_the_kin` | The King Calls the Kin | `ember_lands_storm` | "Our road is our own." AI 40 / "Answer the Halls." (stab 0.03; opinion FROM `kin_courtesy` both ways; FROM: guarantee "ROOT") AI 60 |

### Tree scripts and opinion modifiers

| Name | Kind | Does |
| --- | --- | --- |
| `zin_regional_nether_kin_unsworn` | scripted trigger | Nezer, Khorvrath or Dolon exists and is not a subject (`raw`, tags `NEZ`, `KHO`, `DLN` of the new roster) |
| `zin_regional_nether_call_kin` | scripted effect | Sends `the_king_calls_the_kin` to each of them that exists and is not a subject |
| `zin_regional_nether_bargain_kept` | opinion modifier | +15, decay 0.5 |
| `zin_regional_nether_price_raised` | opinion modifier | −10, decay 0.5 |
| `zin_regional_nether_refused_nafeher` | opinion modifier | −25, decay 0.25 |
| `zin_regional_nether_maw_disputed` | opinion modifier | −15, decay 0.25 |
| `zin_regional_nether_kin_courtesy` | opinion modifier | +20, decay 0.5 |

Flags for other owners (proposed hooks): `zin_nether_pacts_open` and `zin_nether_pacts_deep` (the dossier's decision family "Call on the King of Demons" may open and deepen with them), `zin_nether_keeps_lava_rite` (the bestiary's decision "The Lava Rite"), `zin_nether_rings_lit`, `zin_nether_refused_nafeher`, `zin_nether_agon_humbled`, `zin_nether_agon_holds_maw` (a later Agon rebellion may read them).

Mechanic calls: `zin_volgan_add_nether_pact` and `zin_volgan_add_dominion_strength` in Puvulan's scope (Volgan spec sections 1 and 5), `zin_world_add_gathering_dark`.

### AI

| Situation | Behaviour |
| --- | --- |
| Opening, historical rule | A, B, D and E first; `the_kings_favour` (×2), `renew_the_bargain` (×3), `gates_for_nafeher` (×3); `refuse_nafeher` ×0 |
| After the break, historical rule | `hold_the_steward_to_the_bargain` (×3), `call_the_kin_home` ×0.5 |
| War | G and `fire_from_the_rings` weight 100 once at war; no AI strategy toward conquest: the Nether defends its island and sells companies |
| AI strategies | befriend Puvulan 30 unless `zin_nether_refused_nafeher`; antagonize Puvulan 25 after a refusal; befriend Nezer, Khorvrath and Dolon 15 each after `zin_volgan_body_destroyed` |

### Owner questions (proposed elements)

| # | Question | Proposed answer used |
| --- | --- | --- |
| NET-1 | On the historical path, does the king renew the bargain and hold the Steward to it after the body breaks? | Yes (renew ×3, hold ×3) |
| NET-2 | May the king call the freed demon realms of the island (Nezer, Khorvrath, Dolon) to the Halls as friends after the break? | Yes, as a divergence, by guarantee and opinion only |
| NET-3 | Who performs the lava rite (bestiary 1.22, open)? May the Nether's houses keep the pits on the Burning Shore? | The tree lets the Nether keep them (`zin_nether_keeps_lava_rite`) |
| NET-4 | Does the house of Agon stay a house of the Halls (Nether dossier question 3)? | Yes; the tree names only its lord Khorvael and never Agon's own fate |
| NET-5 | The stance `zin_shadow_dread` for a realm not sworn to Volgan (characters file, "Owner to confirm") | The tree assumes Shadow |

### Registration (for the lead)

The tree is written for the merged world roster (the Nether, Puvulan, Khorvrath) and passes the builder's analysis with every other tree. The lead adds `regional_nether` to the Ember Lands tier B list of [../01_tiers_and_coverage.md](../01_tiers_and_coverage.md); the five court characters above must be written by the characters module; the Nether pact helpers already exist in `common/scripted_effects/zin_dominion.txt`.

---

## Oxur

**Status of this section:** proposed design of 9 November 2026 for owner decision K107 ([../../INTEGRATION_DECISIONS.md](../../INTEGRATION_DECISIONS.md); design [../../../plans/k107_red_necromancers/design.md](../../../plans/k107_red_necromancers/design.md); handoff [../../../plans/k107_red_necromancers/focus_tree_handoff.md](../../../plans/k107_red_necromancers/focus_tree_handoff.md)). The design data is [docs/design/focus/regional_oxur.json](../../../design/focus/regional_oxur.json). Every focus, spirit, event, number and route below is **proposed** until the owner accepts it; the lore it rests on is listed under "Lore basis for this tree".

### Lore basis for this tree

- **Established (owner, K107):** red necromancers are sorcerers of any people who took up the red robe, and some are Lesser Spirits; they follow Volgan and Elzon; a small order of them, the Red Wake, holds the realm of Oxur (tag `OXU`) in Elzon's empty tower at Nazerun in the Nezer hills and is sworn to Volgan; no red necromancer serves Zol. Necromantic magic is green, purple or red by the magic used; red is the weakest and the most used, so most red necromancers work red and few learn the other two. Red necromancers are mostly named, powerful individuals, not rank-and-file troops (the owner's correction, carried by the perils spec part 5, section 4.4).
- **Established (vault):** Elzon is a Great Spirit, the Great Necromancer and Volgan's servant, and his death in 3A 1260 is permanent; the crowns of Nezer took his hills in 4A 3 and kept nothing of him.
- **Proposed elsewhere and used here:** the four rites (the Robing, the Wake, the Lending, the Refusal), the binding-names in the Rite-Tongue, the Empty Seat, the court (Vaelux, Ilqax, Duravix, Noravex, Telmax, Gorvax), the history's divergences `oxur_heresy` and `oxur_holds_the_host` (`tools/content/data/world/history/ember_lands.json`, `tools/content/data/world/characters/ember_lands.json`), and every mechanic of the Volgan spec the tree calls.
- **Proposed here:** every focus, spirit, event and number; the heresy of the circle at the chair; the Few Who Go Further.
- **Kept open:** which of green and purple is the stronger (the two late focuses are equal in weight and differ only in kind); what remains of Volgan after his body breaks (the aftermath text says only that the throne in Nafeher does not answer).

### Situation in 4A 1748

Oxur is one state of about 9,000 people: Elzon's empty tower at Nazerun and its grave-fields, held by leave of the crowns of Nezer and sworn to the Gate of Nafeher as a subject of Puvulan (subject type "sworn realm"). Vaelux, a Lesser Spirit, is Master of the Wake; some two hundred red necromancers of many peoples keep the tower with a few thousand thralls and grave-wardens of the hills.

### Role

- **Historical path (proposed):** Oxur keeps the Wake, swears again to the Gate, raises and counts its Grave Host, sends red necromancers to the sworn courts, answers the heresy by unrobing the heretics, marches with Volgan, and keeps the host standing when his body breaks.
- **Alternatives:** hand the heretics to the Gate instead of unrobing them at home; teach a few the purple magic rather than the green; lay the dead down and return to the tower after the body breaks.
- **Not in the oath list.** Oxur is not one of the Volgan mechanic's sworn members (`realms.members`: Khorvrath, Dolon, Nezer), so the tree never reads `zin_dominion_oath`, never calls `zin_volgan_add_oath` and has no own-road branch. It feeds Volgan through `zin_volgan_add_dominion_strength` and `zin_volgan_add_veil`, which act on Puvulan alone.

### Ruler and court (proposed, written by the characters module)

| Id | Name | Role | Traits |
| --- | --- | --- | --- |
| `OXU_zin_ruler` | Vaelux, Master of the Wake | Country leader, `zin_shadow_dread` | `zin_trait_master_of_the_wake`, `zin_trait_pact_lord` |
| `zin_regional_oxur_ilqax` | Ilqax, First of the Robed | Heir | `zin_trait_war_party` |
| `zin_regional_oxur_duravix` | Duravix, Keeper of the Empty Seat | Political advisor | `zin_adv_pact_broker` |
| `zin_regional_oxur_noravex` | Noravex, Reader of the Ring | Theorist | `zin_adv_red_necromancer` |
| `zin_regional_oxur_telmax` | Telmax of the Grave-Fields | High command | `zin_adv_warden_of_beacons` |
| `zin_regional_oxur_gorvax` | Gorvax, Raiser of the Host | Field marshal | `inflexible_strategist` |

The tree recruits no character: the court is recruited at the start, and the focus texts name its members.

### Tree `regional_oxur` (33 focuses)

**A. The Grave-Fields** (x 0–2, rows 0–3). The Grave Host and the Lending.
- `the_grave_fields` The Grave-Fields (1,0; 70) `grave_field`: flag `zin_oxur_grave_fields`; army_experience 10; manpower 1000. AI 30.
- `the_lending` The Lending (0,1; ← the_grave_fields) `seal_royal`: add_spirit `lending_spirit`; strength +1. AI 20; hist ×2.
- `mend_the_fallen` Mend the Fallen (2,1; ← the_grave_fields) `book_lore`: research [zin_cat_dark_rites] 50% ×1. AI 20.
- `the_grave_host_of_oxur` The Grave Host of Oxur (0,2; ← the_lending; 70) `grave_host`: equipment zin_grave_arms_equipment 500; army_experience 10; veil −1 (the red light over the hills is seen). AI 15.
- `the_watch_on_the_hills` The Watch on the Hills (2,2; ← mend_the_fallen) `fort_wall`: building bunker 1 @capital; army_experience 5. AI 15.
- `counted_at_the_musters` Counted at the Musters (1,3; ← the_grave_host_of_oxur + the_watch_on_the_hills) `birth_rolls`: strength +2; political_power 50. AI 15; hist ×2.

**B. Sworn to the Gate** (x 4–6, rows 0–2). Service to Puvulan and the sworn courts, and the leave of the crowns of Nezer.
- `sworn_to_the_gate` Sworn to the Gate (5,0) `banner_black`: political_power 25; strength +1. AI 30; hist ×2.
- `red_robes_for_nafeher` Red Robes for Nafeher (4,1; ← sworn_to_the_gate) `envoy`: Puvulan timed_spirit `robes_lent` 365; opinion Puvulan +15 both ways (`robes_at_court`); political_power −25. AI 20.
- `by_leave_of_the_crowns` By Leave of the Crowns (6,1; ← sworn_to_the_gate) `two_crowns`: if Nezer exists, opinion Nezer +20 both ways (`leave_of_the_crowns`); stability 0.05. AI 20.
- `robes_for_the_sworn_courts` Robes for the Sworn Courts (5,2; ← red_robes_for_nafeher + by_leave_of_the_crowns; 70) `handshake_oath`: for each of Khorvrath, Dolon and Nezer that exists, timed_spirit `robes_lent` 365 and opinion +15 both ways; flag `zin_oxur_robes_abroad`; political_power −25. AI 15; hist ×2.

**C. The Robing and the Three Lights** (x 9–11, rows 0–4). Exclusive: *The Green Light* / *The Purple Light*.
- `the_robing` The Robing (10,0) `censer`: flag `zin_oxur_robing_opened`; political_power 50. AI 25.
- `robes_for_every_people` Robes for Every People (9,1; ← the_robing) `courier_pilgrim`: political_power 25; stability 0.05. AI 20.
- `the_ring_of_names` The Ring of Names (11,1; ← the_robing) `rune_stone`: political_power 50. AI 20.
- `the_red_art` The Red Art (9,2; ← robes_for_every_people) `staff_arcane`: add_spirit `red_art_spirit`. AI 20.
- `the_refusal` The Refusal (11,2; ← the_ring_of_names) `glyph_fading`: stability 0.05; political_power 25. AI 20.
- `the_few_who_go_further` The Few Who Go Further (10,3; ← the_red_art + the_refusal; 70) `scroll_sealed`: Avail: after 1752.1.1 (story date). flag `zin_oxur_green_purple`; research [zin_cat_dark_rites] 50% ×1; political_power −50. AI 10.
- `the_green_light` The Green Light (9,4; ← the_few_who_go_further; excl the_purple_light; 70) `ward_circle`: swap_spirit `red_art_spirit` → `green_art`; political_power −50. AI 10.
- `the_purple_light` The Purple Light (11,4; ← the_few_who_go_further; excl the_green_light; 70) `potent_blade`: swap_spirit `red_art_spirit` → `purple_art`; political_power −50. AI 10.

**D. The Wake** (x 14–16, rows 0–4). Elzon's memory and the heresy. Exclusive: *Unrobe the Heretics* / *Give Them to the Gate*. Both answers unrobe the heretics; no focus, option or text raises Elzon or says that he can rise.
- `the_empty_seat` The Empty Seat (15,0; 70) `wizard_tower`: political_power 50; event `the_first_wake`. AI 40.
- `the_formula_of_the_wake` The Formula of the Wake (14,1; ← the_empty_seat) `hymn_choir`: add_spirit `wake_kept`. AI 20.
- `keeper_of_the_empty_seat` Keeper of the Empty Seat (16,1; ← the_empty_seat) `seal_wax`: political_power 25; veil +2 (the Keeper closes the tower to visitors). AI 20.
- `search_out_the_whisperers` Search Out the Whisperers (15,2; ← the_formula_of_the_wake + keeper_of_the_empty_seat) `eye_watchful`: flag `zin_oxur_heresy_hunt`; swap_spirit `wake_kept` → `wake_divided`; event `circle_at_the_chair`. AI 15.
- `unrobe_the_heretics` Unrobe the Heretics (14,3; ← search_out_the_whisperers; excl give_them_to_the_gate) `banner_laid_down`: remove_spirit `wake_divided`; stability 0.05; political_power −25. AI 20; hist ×2.
- `give_them_to_the_gate` Give Them to the Gate (16,3; ← search_out_the_whisperers; excl unrobe_the_heretics) `black_compact`: remove_spirit `wake_divided`; strength +1; war_support 0.05. AI 15.
- `he_will_not_rise` He Will Not Rise (15,4; ← unrobe_the_heretics / give_them_to_the_gate; 70) `empty_throne`: add_spirit `unbroken_wake`; political_power 50. AI 20.

**E. The Wake Goes to War** (x 4–6, rows 4–6). Head `available`: `at_war`.
- `the_wake_goes_to_war` The Wake Goes to War (5,4; 21) `war_drums`: war_support 0.10; manpower 1000. AI 0; 300 when available.
- `raise_the_slain` Raise the Slain (4,5; ← the_wake_goes_to_war; 21) `bones_risen`: manpower 2000. AI 100.
- `march_with_the_gate` March with the Gate (6,5; ← the_wake_goes_to_war; 21) `levy_muster`: Avail: global_flag `zin_volgan_marches`. army_experience 15; strength +1. AI 100.
- `the_red_host` The Red Host (5,6; ← raise_the_slain / march_with_the_gate) `dead_ranks_far`: army_experience 10; equipment zin_grave_arms_equipment 500. AI 100.

**F. When the Dead Still Stand** (x 10–12, rows 6–8). Head `available`: global_flag `zin_volgan_body_destroyed`. Exclusive: *Keep the Host Standing* / *Return to the Empty Seat*. The Lending ends with the body (the spirit's `cancel`), so this branch decides what holds the dead up afterwards.
- `the_dead_still_stand` The Dead Still Stand (11,6) `silent_throne`: stability 0.05; event `the_dead_still_stand`. AI 0; 300 when available.
- `keep_the_host_standing` Keep the Host Standing (10,7; ← the_dead_still_stand; excl return_to_the_empty_seat) `dead_crown`: Avail: Oxur is Volgan's subject. remove_spirit `lending_spirit`; add_spirit `host_kept`. AI 20; hist ×3.
- `return_to_the_empty_seat` Return to the Empty Seat (12,7; ← the_dead_still_stand; excl keep_the_host_standing) `throne_ashen`: stability 0.10; war_support −0.10; political_power 50. AI 10.
- `the_wake_endures` The Wake Endures (11,8; ← keep_the_host_standing / return_to_the_empty_seat) `confessional`: political_power 50; stability 0.05. AI 100.

### Key focuses

| Key | Name | Prerequisites | Effects summary |
| --- | --- | --- | --- |
| `the_lending` | The Lending | the_grave_fields | Manpower spirit while Volgan lends; strength +1 |
| `robes_for_the_sworn_courts` | Robes for the Sworn Courts | robes for Nafeher + leave of the crowns | One red necromancer to each sworn court for a year; opinion; `zin_oxur_robes_abroad` |
| `search_out_the_whisperers` | Search Out the Whisperers | formula + keeper | Opens the heresy: the Wake is divided until it is answered; `zin_oxur_heresy_hunt` |
| `he_will_not_rise` | He Will Not Rise | unrobe / give to the Gate | The branch payoff: the Unbroken Wake |
| `the_few_who_go_further` | The Few Who Go Further | red art + Refusal; after 4A 1752 | The late, costly route to the green or the purple light; `zin_oxur_green_purple` |
| `keep_the_host_standing` | Keep the Host Standing | the_dead_still_stand; Volgan's subject | The history's divergence `oxur_holds_the_host` |

### Spirits

At most three of the tree's spirits stand on Oxur at once (one Wake spirit, one art, one Lending or host spirit); `robes_lent` goes to other realms.

| Key | Name | Modifiers | Added / removed |
| --- | --- | --- | --- |
| `wake_kept` | The Wake Kept | `stability_factor` 0.05, `drift_defence_factor` 0.10 | `the_formula_of_the_wake`; swapped for `wake_divided` |
| `wake_divided` | The Wake Divided | `stability_factor` −0.10, `political_power_gain` −0.10 | `search_out_the_whisperers`; removed by either answer |
| `unbroken_wake` | The Unbroken Wake | `stability_factor` 0.10, `drift_defence_factor` 0.15, `political_power_gain` 0.10 | `he_will_not_rise` |
| `red_art_spirit` | The Red Art | `army_org_factor` 0.05, `experience_gain_army_factor` 0.05 | `the_red_art`; swapped for one of the next two |
| `green_art` | The Green Light | `army_org_factor` 0.10, `army_defence_factor` 0.05, `experience_gain_army_factor` 0.05 | `the_green_light` |
| `purple_art` | The Purple Light | `army_org_factor` 0.10, `army_attack_factor` 0.05, `experience_gain_army_factor` 0.05 | `the_purple_light` |
| `lending_spirit` | The Lending | `recruitable_population_factor` 0.10, `training_time_army_factor` −0.10 | `the_lending`; cancelled when Oxur is not Puvulan's subject or after `zin_volgan_body_destroyed`; removed by `keep_the_host_standing` |
| `robes_lent` | Red Robes of Oxur | `army_org_factor` 0.05, `army_morale_factor` 0.05 | timed 365 days on Puvulan, Khorvrath, Dolon and Nezer |
| `host_kept` | The Host Kept Standing | `army_org_factor` 0.10, `army_morale_factor` 0.10, `recruitable_population_factor` 0.05 | `keep_the_host_standing` |

### Events (namespace `zin_regional_oxur`)

| # | Key | Title | To | Trigger | Picture | Options |
| ---: | --- | --- | --- | --- | --- | --- |
| 1 | `the_first_wake` | The Wake at the Empty Chair | Oxur | The Empty Seat | `grave_muster` | "He will not rise." (political_power 25) / "Keep the vigil until dawn." (stability 0.03) |
| 2 | `circle_at_the_chair` | A Circle at the Chair | Oxur | Search Out the Whisperers | `generic_court` | One option, "Hold them in the tower until the Wake decides."; the answer is the focus pair that follows |
| 3 | `the_dead_still_stand` | The Dead Still Stand | Oxur | The Dead Still Stand (behind `zin_volgan_body_destroyed`) | `volgan_broken` | One option. Text: the throne in Nafeher does not answer, and what remains of its master, no one living can say |

### Flags other systems read

The focuses set these country flags for the Red Wake mechanic (`tools/content/modules/mech_red_wake.mjs`) and the perils build ([../../perils_of_aoaz/perils_of_aoaz_spec_part_5_red_necromancers.md](../../perils_of_aoaz/perils_of_aoaz_spec_part_5_red_necromancers.md), sections 5 and 8). No focus requirement reads them, so none needs a requirement tooltip.

| Flag | Set by | Read by |
| --- | --- | --- |
| `zin_oxur_robing_opened` | `the_robing` | the visibility of the decision Hold a Robing (`zin_red_wake_hold_a_robing`) |
| `zin_oxur_robes_abroad` | `robes_for_the_sworn_courts` | the perils build's Send a Robe Abroad |
| `zin_oxur_grave_fields` | `the_grave_fields` | the Red Wake grave-fields |
| `zin_oxur_heresy_hunt` | `search_out_the_whisperers` | the hunt for the Unrobed |
| `zin_oxur_green_purple` | `the_few_who_go_further` | the robing of greater sorcerers |

The tree neither grants nor researches the Red Necromancers company (`zin_dead_necromancers`) and does not rely on `necromantic_orders` to unlock it; the perils spec part 5, section 4.4 grants it per named red necromancer.

### AI

AI strategies (tree data `ai_strategies`): `befriend` Puvulan 50 and Nezer 25. Historical route: in 1748–1750 the_empty_seat, sworn_to_the_gate, the_grave_fields, the_robing, the_lending, the_formula_of_the_wake, keeper_of_the_empty_seat, red_robes_for_nafeher and by_leave_of_the_crowns. In 1750–1754 the Grave-Fields and Robing branches, robes_for_the_sworn_courts, search_out_the_whisperers, unrobe_the_heretics (hist ×2) and he_will_not_rise, then from 4A 1752 the_few_who_go_further and either light (equal weight). In 1755–1757 the war branch, the month the Gate goes to war. After the body breaks: the_dead_still_stand, keep_the_host_standing (hist ×3) and the_wake_endures. Oxur never seeks independence and has no route toward the Dead Lands.

---


## Implementation

### Builder and files (per tree)

The content builder's focus compiler, `tools/content/modules/focus_compiler.mjs` ([00_format_and_compiler.md](../00_format_and_compiler.md)), reads each tree's data file and writes these files in the builder's one transaction through the shared rewrite engine (`tools/content/apply.mts`). Names: `nezer`, `demon`, `dolon`, `olen`, `nan`. The builder resolves country names (Volgan, Mirolon, Aenor and the five owners) to tags at build time.

| Path | Content |
| --- | --- |
| `docs/design/focus/regional_<name>.json` | Tree data, `"tier": "regional"`, `"countries": ["<Country>"]` |
| `common/national_focus/zin_regional_<name>.txt` | Compiled tree; its `country` block selects the owner, so the interim Long Peace tree no longer applies to it |
| `common/ideas/zin_focus_regional_<name>.txt` | Spirits (Nan's file also holds `zin_regional_nan_pilots_of_nafeher`, given to Volgan) |
| `events/zin_regional_<name>.txt` | Events (effect-triggered only) |
| `common/scripted_effects/zin_regional_<name>.txt`, `common/scripted_triggers/zin_regional_<name>.txt` | The scripts below |
| `common/opinion_modifiers/zin_regional_<name>.txt` | Olen: `healers_sent` (+15, decay 0.25). Nan: `pilots_friend` (+15, decay 0.25), `exiles_carried` (+20, decay 0.25). From the tree data's `opinion_modifiers` block |
| `common/ai_strategy/zin_regional_<name>.txt` | The strategies under AI, from the tree data's `ai_strategies` block |
| `localisation/english/zin_focus_regional_<name>_l_english.yml` | Text |

**Characters.** The rulers are the characters spec's `<TAG>_zin_ruler`. The advisors and leaders in each "Ruler and court" table are entries in `tools/content/data/characters.json` ([characters](../../02_lore/02_characters.md)), built by `tools/content/modules/characters.mjs` into `common/characters/zin_lore_characters.txt` and recruited by their country at the start (the characters spec's "Start" rule); no focus recruits them.

### Tree-declared scripted triggers and effects

| Name | Kind | Tree | Does / true when |
| --- | --- | --- | --- |
| `zin_regional_<tree>_oath_at_least` (`value`) | trigger | Nezer, Demon, Dolon | `check_variable = { zin_dominion_oath >= $value$ }` |
| `zin_regional_<tree>_gain_autonomy` (`value`) | effect | Nezer, Demon, Dolon | `if = { limit = { is_subject = yes } add_autonomy_ratio = { value = $value$ localization = zin_regional_<tree>_autonomy } }` |
| `zin_regional_<tree>_crown_free` | effect | Nezer, Demon, Dolon | If ROOT is Volgan's subject: `add_autonomy_ratio` 0.5. If free: `add_ideas = zin_regional_<tree>_own_crown`. The stance stays `zin_shadow_dread` |
| `zin_regional_dolon_send_arms` | effect | Dolon | `send_equipment = { target = <Volgan tag> type = zin_arms_equipment amount = 500 }` |
| `zin_regional_dolon_is_coastal`, `zin_regional_olen_is_coastal` | trigger | Dolon, Olen | `any_owned_state = { is_coastal = yes }` |
| `zin_regional_demon_volgan_bargained` | trigger | Demon | `<Volgan tag> = { OR = { has_country_flag = zin_volgan_nether_bargain has_country_flag = zin_volgan_nether_bent } }` |
| `zin_regional_demon_volgan_gate_pact` | trigger | Demon | `<Volgan tag> = { has_country_flag = zin_volgan_gate_pact }` |
| `zin_regional_olen_mirolon_leads_faction` | trigger | Olen | `<Mirolon tag> = { is_faction_leader = yes }` |
| `zin_regional_nan_exiles_road_open` | trigger | Nan | `OR = { has_global_flag = zin_mirolon_fallen <Mirolon tag> = { has_war_with = <Volgan tag> } }` |
| `zin_regional_<tree>_opinion` (`who`, `modifier`) | effect | Olen, Nan | `add_opinion_modifier = { target = $who$ modifier = zin_regional_<tree>_$modifier$ }` and `$who$ = { add_opinion_modifier = { target = ROOT modifier = zin_regional_<tree>_$modifier$ } }` |

### Names other systems read or this spec needs

| Name | Kind | Owner | Use |
| --- | --- | --- | --- |
| `zin_volgan_add_oath` (`target`, `value`), `zin_volgan_add_dominion_strength` (`value`), `zin_volgan_add_nether_pact` (`value`), `zin_mirolon_add_proof` (`value`) | scripted effects | [Volgan spec](../../04_mechanics/volgan_southern_dominion.md) | The shorthands |
| `zin_dominion_oath` | variable, member country | Volgan spec | Sworn realms' branches |
| `zin_volgan_nether_bargain`, `zin_volgan_nether_bent`, `zin_volgan_gate_pact` | Volgan country flags | Volgan spec | Demon's branch C and F |
| `zin_volgan_marches`, `zin_volgan_body_destroyed`, `zin_mirolon_fallen`, `zin_einar_named`, `zin_einar_stage` | global flags and variable | contract, Volgan spec | Gates |
| `zin_dominion_own_road` | country flag (contract additions) | set by the Volgan spec's `zin_dominion.22` option "seek its own road" | Opens the sworn realms' branch D before oath falls below 40 |
| `zin_dominion_tributary_friend` | country flag (contract additions) | set by Olen's and Nan's events to Volgan, and by the shared Ember Lands tree | Volgan's AI does not plan war on this realm before `zin_volgan_marches`; after the march it offers client-crown terms rather than conquest (dependency on the Volgan spec's AI) |
| `zin_mirolon_league_friend` | country flag (Mirolon tree, contract additions) | set here by Mirolon's answers | Mirolon's *The Heron Watch* invites the realm |
| `zin_afrit_add_footholds` | scripted effect | [Afrit](../../04_mechanics/afrit_hidden_council.md) | Olen's footholds (the demon realms' cap is 0 and they never call it) |
| `zin_einar_add_regard`, `zin_einar_add_renown` | scripted effects | [Einar's journey](../../04_mechanics/einar_journey.md) | Olen's *The Breeze Carries Word* |
| `zin_shadow_dread`, `zin_wild_freeholds`, `zin_dom_warlord`, `zin_adv_*` | stances and advisor traits | [ideologies and politics](../../00_foundation/02_ideologies_and_politics.md) | Rulers and courts |
| `zin_rules_is_historical`, `zin_rules_is_free` | scripted triggers | [defines and rules](../../00_foundation/05_defines_and_rules.md) | AI factors |

### Raw blocks

None in the trees; `check_variable`, `add_autonomy_ratio`, `send_equipment` and the cross-country checks live in tree-declared scripts.

### Icons

Catalog keys only; none new. Each event's picture is in its table: `ember_lands_storm`, `generic_court`, `generic_peace`, `grave_muster` (no figure), `mirolon_passes`, `generic_sea`.

### Current game state

Today Nezer, Demon and Dolon are Volgan's subjects (roster) but carry the roster's Wild ideology; the politics spec makes them Shadow (`zin_shadow_dread`) before these trees ship. All five run the interim Long Peace tree, their rulers carry generated names until the characters spec ships, and the game still starts in 1936 until the calendar spec ships. The trees call the Volgan, Mirolon, Afrit and journey systems, so they are built in phase 6 after those mechanics (phase 3).

## AI

- Historical routes above apply under `check zin_rules_is_historical`; PLAUSIBLE uses the "hist" factors moved halfway toward 1; FREE uses base weights.
- **Sworn realms** keep their oath: each takes its oath focuses in 4A 1748–1750, and the "own road" head stays unavailable until oath falls below 40 or the realm seeks its own road. They take the war head the month Volgan's war begins. After the body breaks the aftermath choice follows the oath (×3 toward the side the oath favours), which agrees with the Volgan spec's `zin_dominion.18`.
- **Olen** takes *Stand with the Wardens* (hist ×2) and joins the Heron Watch if Mirolon forms it; **Nan** takes *Pilots for No One* (hist ×3).
- **AI strategies** (tree data `ai_strategies`): sworn realms `befriend` Volgan 50; Olen `befriend` Mirolon 30; Nan none.

## Acceptance

1. The compiler builds the five trees with 32, 30, 30, 32 and 30 focuses, unique positions, every focus below its prerequisites, every exclusive pair written on both focuses, days multiples of 7 and every icon in the catalog; the HOI4 Agent Tools focus inspector and script validator pass on the staged files.
2. Scan: no focus of the five trees has `wargoal`, `claims_on`, `cores_on` or a war declaration; no Nezer, Demon or Dolon focus calls `zin_afrit_add_footholds`.
3. No localisation key is shared by a focus and an idea of the same tree; every spirit modifier exists in the 1.19.3 modifier documentation; every called effect and trigger exists in the staged files.
4. Localisation scan: no `zin_regional_nezer`, `_demon`, `_dolon`, `_olen` or `_nan` text names Afrit or the King of Demons, states Roka's fate, places Dardan, or says that Volgan's spirit died, survived or lives on ("is dead", "destroyed forever", "survives", "lives on").
5. *Open the Gate for Nafeher*, *Envoys Below*, *The Bargain of This Reign* and *Fire at the Gate* change `zin_nether_pact` only through `zin_volgan_add_nether_pact` (scan).
6. Scripted tests with forced flags and variables: each sworn realm's own-road head is available only with oath below 40 or `zin_dominion_own_road`; each aftermath head only after `zin_volgan_body_destroyed`; Olen's event 3 accept option sets `zin_dominion_tributary_friend` on Olen; Nan's event 3 accept option gives Volgan `zin_regional_nan_pilots_of_nafeher` for 730 days.
7. One in-game year in the isolated Linux run from 1 Thaw 4A 1748 (historical rule): no Ember Lands war starts, the five trees load without errors in the log, Nezer, Demon and Dolon take *Answer the Summons*, *First of the Sworn* and *The Forges of Dolon* in the first year, and their oaths stay at 50 or more.

## Open questions

Owner questions are listed in [OPEN_QUESTIONS.md](../../OPEN_QUESTIONS.md) (regions: dark, magical, dead, 9 to 13); the work proceeds on the proposal given.

1. **Who owns the Nether?** (owner) Works on: the Nether is a court beyond Demon's border, not a country (Volgan spec); Demon's branch C speaks of "the Nether's edge". If the owner gives the Nether to a separate demon realm, branch C becomes diplomacy with that country.
2. **Nimlol and the Abyss.** (owner) Works on: the roster, Nan holds Nan and Nimlol; Nan's branch C speaks of a stair inland of Nimlol without placing the Abyss.
3. **The sworn realms after the body breaks.** (owner) Works on: the oath decides; on the historical path Demon stays with the Steward and Nezer goes its own way.
4. **Olen's Holy Breeze and the tribute.** (owner) Works on: Olen keeps a faith of the sea wind (proposed) and the Houses' healers may work beside it; free realms may buy Volgan's quiet with tribute before the march.
5. **Dolon's Dead Sea.** (owner) Works on: a salt inland water (proposed).
6. **Nan's storm pilots.** Settled: Nan's men may sail the storm belt, as the magic spec spares the Ember Lands realms; *The Storm Pilots* gives naval modifiers only and changes no storm rule.
