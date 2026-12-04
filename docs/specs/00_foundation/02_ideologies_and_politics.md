# Ideologies and politics

**Status:** Ready. Reviewed 19 October 2026 against CONVENTIONS "Status"; integrated 19 October 2026; the forms of rule (owner answers 385 and 386) integrated 4 December 2026. **Priority:** 3. **Phase:** 3.

## Purpose

Define how Aoaz is governed in play: the eight forms of rule, their stances, the parties every country shows, elections, rulers and advisors, how popularity moves, and how the story changes governments. Every other system reads politics through the names in this file and in the [shared contract](../04_mechanics/00_shared_contract.md).

## Lore basis

**Established (vault):**

- Aenor is ruled by the Golden King, an exceptionally bad monarch who sells offices. He is effectively a puppet of the Hidden Council of the Deliverer, who is secretly Afrit. Ordinary people revere the Deliverer as a New God and do not know the name Afrit (*Fourth Age Canon Register*, *Golden King*).
- The Golden King founded the Golden Cause, a league against the powers of the dark that is partly royal vanity (*The Golden Cause*).
- After his murder four camps contend: the Golden Court, the Free Dominions, Afrit's supporters and Einar's popular host. The victor is a possible ending, not history (*Kingdoms Factions and Conflicts*).
- Volgan is the principal dark lord; his Southern Dominion includes Demon, Dolon and Nezer. Zol has no body and no named administrator (*Great Powers and Relations*, *Zol*).
- The Magical Forest elves are "friendly, democratic and very old" (working table). The elves were never conquered.
- Not every orc, troll or demon serves Volgan. Dark Lands peoples have their own rulers.
- The three endings: the Golden Cause, Children of Volgan, the Ashen Throne.

**Owner-fixed start (18 October 2026):** the Golden King reigns, Einar has not appeared, Afrit is unrevealed, Aoaz seems at peace.

**Decided (INTEGRATION_DECISIONS):** D1 (the Worshipdom starts Light, Sanctuary, party "The Faithful of the Deliverer", ruler shown as Aurevan the Deliverer), D5 (Aenor 0% Shadow), D6 (Dominion and Shadow `generate_wargoal_tension = 0.25`), S4 (Zol's emblem leader "The Will of Zol"), N7 (trait ids), S11 (game text writes Šodolôro), N14 (the Deliverer's Faithful are Light, `zin_light_sanctuary`, until `zin_afrit_revealed` and Shadow after; the crowned Aenor of the Faithful is never `zin_dom_divine` before the reveal).

**Decided (owner answers 385 and 386, 4 December 2026; 386 names the clan and no-government form Wild, not Moot, and keeps Council and Temple apart):** the eight forms of rule of section 1 (five common, three bound) with ZIN keys, and a flag for every form a realm can reach; they replace the four re-themed vanilla ideologies Light, Dominion, Shadow and Wild.

**Proposed (this spec):** the four ideologies as a game structure, their stances, party names, stance spirits, advisor traits, drift rules, election rules, the Light colour, and every number. The stance `zin_dom_divine` (Divine Crown) proposed in the first draft is withdrawn: under N14 no realm ever uses it. The public name Aurevan and the name Merovan are proposed in the vault and stay proposed here.

## Design

### 1. The forms of rule

Aoaz has eight forms of rule (owner answer 385, direction D of `docs/plans/ideology_redesign/directions.md`; the plan is `docs/plans/ideology_redesign/plan.md`): five common forms every realm can reach and three bound forms only some peoples can reach. They are the engine's ideology groups with ZIN keys; the four vanilla groups are retired. Each form sits on one of the engine's four AI temperaments, the only AI keys the engine has.

| Key | Name | Means in Aoaz | Realms at start (`countries.csv`, 4 December 2026) | Map colour | AI temperament |
| --- | --- | --- | ---: | --- | --- |
| `crown` | Crown | Rule of one ruler or house: crowns, courts, warlords, conquerors | 22 | (178, 132, 46) bronze | `ai_fascist` |
| `council` | Council | Rule by an elected council or by sworn wardens | 45 | (196, 214, 236) pale sky | `ai_democratic` |
| `temple` | Temple | Rule in a god's name: sanctuaries and temple-lands | 10 (with the Worshipdom) | (232, 220, 178) | `ai_democratic` |
| `wild` | Wild | Clans, chiefs, tribes, freeholds, secluded folk, realms with no real government, beast realms and wild creature lands | 204 | (112, 128, 104) | `ai_neutral` |
| `shadow` | Shadow | Rule by the open dark powers; after the reveal, Afrit's cult | 12 | (92, 40, 96) | `ai_communist` |
| `kinship` | Kinship (bound) | Rule of the eldest of a deathless kin or of the grove | 10 | (120, 176, 168) | `ai_neutral` |
| `warhost` | Warhost (bound) | Rule of a war-chief and the host | 0 | (156, 62, 40) | `ai_fascist` |
| `grave` | Grave (bound) | Rule of the dead | 9 | (58, 70, 64) | `ai_communist` |

Forms are ways of rule, not moral labels, with one exception: Shadow and Grave are the side of the dark powers.

**Reach.** Every realm can reach the five common forms. Kinship is for elves, sun elves and ents; Warhost for orcs, trolls and giants; Grave for the dead; a realm that starts in a bound form also reaches it. The builder sets the country flag `zin_reach_<form>` for each bound form a realm reaches (trigger `zin_can_reach_<form>`), gives a form the realm cannot reach no support at the start, and writes the table to `docs/design/form_reach.csv`. Reach goes by the realm's game people (the kit it borrows, `GAME_PEOPLE` in `tools/content/lib/roster.mjs`), so goblins, dwarf goblins and ogres on the orc kit reach Warhost, as direction D names them. Every reachable form has its own flag (`TAG_<form>.tga`; briefs in `docs/plans/ideology_redesign/flag_briefs.md`).

**Flags not drawn yet (decided, owner answer 402, 4 December 2026, in the manner of answer 237).** Every form stays reachable whether or not its flag is drawn. A realm ruled by a form whose `TAG_<form>.tga` is missing flies its start flag `TAG.tga`, which the game shows when the form's file is missing (the base game's plain `TAG.tga` fallback; `hoi4_wiki/country_creation.md`, kit block "country-flag-facts"). The stand-in is declared, never silent: every build writes each one to `docs/design/form_flags_pending.csv` (`modules/form_flags.mjs`, one row per realm and form, status `pending`, Temple first, the flag lanes' drawing order) and logs the counts, and the row leaves the table when its flag lands.

**Kinds of rule.** Scripts that only need to know how a realm is ruled test a kind, not one form: `zin_rules_by_consent` (council, temple, kinship), `zin_rules_by_might` (crown, warhost), `zin_rules_by_dark` (shadow, grave); the Wild is tested alone with `has_government = wild`. All are in `common/scripted_triggers/zin_forms.txt`.

**Older names.** Earlier sections and specs name four ideologies; read them as follows. Light is the rule by consent (Council, Temple, Kinship; one party: Council), Dominion is Crown (with Warhost for its peoples), Shadow is Shadow (with Grave for the dead), and Wild keeps its name. The old stance keys (and the `zin_wild_*` keys of answer 385) are aliases the builder reads through `normStance`.

**Engine rules.** Current values are in `tools/content/modules/ideologies.mjs` (`RULES`). Crown, Council, Wild and Shadow keep the rules of Dominion, Light, Wild and Shadow; the bound forms and the Temple have their own.

| Form | Key rules | War tension | Faction tension | Ideology modifiers |
| --- | --- | ---: | ---: | --- |
| Crown | can puppet; can force government; collaboration governments | 0.75 | 0.6 | `justify_war_goal_when_in_major_war_time -0.5`, **`generate_wargoal_tension 0.25` (D6, not yet built)** |
| Council | cannot puppet; cannot declare war on its own form; can force government; justifies war only on threatening countries; can guarantee other forms; hosts exiles | 0.25 | 0.1 | `generate_wargoal_tension 1`, `join_faction_tension 0.6`, `guarantee_tension 0.25` |
| Temple | as Council, but may justify war on any country | 0.4 | 0.2 | `generate_wargoal_tension 0.75`, `join_faction_tension 0.5`, `guarantee_tension 0.25`, `drift_defence_factor 0.25` |
| Wild | can puppet; no volunteers | 0.25 | 0.1 | `generate_wargoal_tension 0.5`, `join_faction_tension 0.4`, `guarantee_tension 0.4`, `drift_defence_factor -0.3` |
| Shadow | can puppet; can declare war on Shadow; collaboration governments | 1.0 | 1.0 | `justify_war_goal_when_in_major_war_time -0.8`, **`generate_wargoal_tension 0.25` (D6, not yet built)** |
| Kinship | cannot puppet; cannot force government; no volunteers; justifies war only on threatening countries; can guarantee other forms; hosts exiles | 0.1 | 0.05 | `generate_wargoal_tension 1`, `join_faction_tension 0.8`, `drift_defence_factor 0.5` |
| Warhost | can puppet; can force government; can declare war on Warhost; collaboration governments | 0.75 | 0.6 | `justify_war_goal_when_in_major_war_time -0.5` |
| Grave | can puppet; can force government; no volunteers; can declare war on Grave; collaboration governments | 1.0 | 1.0 | `justify_war_goal_when_in_major_war_time -0.8`, `drift_defence_factor 0.5` |

`generate_wargoal_tension` is the world-tension limit for justifying a war goal ("Generate war goal tension limit" in the engine's text). Engine tension is 0 at the start ([05_defines_and_rules.md](05_defines_and_rules.md)), so with D6 no realm can justify a war goal until tension reaches 25%. The engine generates `<form>_drift` and `<form>_acceptance` modifiers for every group, but only the vanilla four are documented, so ZIN does not use them until a live run confirms them. The defines' AI attitude table between temperaments is unchanged; tuning it needs the probability audit (queued in the plan).

**Start support.** `START_SUPPORT` in `ideologies.mjs` gives each starting form a row that sums to 100 (for example a Crown realm: Crown 55, Wild 20, Temple 15, Council 10; a Grave realm: Grave 100). Support for a form the realm cannot reach goes to the ruling form. No realm outside Shadow and Grave starts with dark support (section 2).

**Emblems.** `GFX_ideology_<form>_group` in `interface/zin_ideologies.gfx`, written by `tools/content/modules/form_emblems.mjs`: Crown, Temple, Wild and Shadow use the reskin's drawn emblems (the crown on a sword, the oil lamp, the antler and oak, the dark ring); Council, Kinship, Warhost and Grave take their own from accepted sources at `art/source/ui/forms/<form>.png`, built to `gfx/interface/zin/forms/<form>_group.dds` (66 x 68). An emblem not drawn yet is declared pending art (in the gfx file, `art/source/form_emblems_manifest.json` and the build log) and the game shows its unknown emblem until it lands; a source without an accepting review stops the build.

### 2. The secret and Shadow

Shadow at the start means only the dark powers everyone already fears. Afrit's power is never shown as Shadow until the reveal.

| Rule | Detail | In game (19 October 2026) |
| --- | --- | --- |
| Shadow rulers at start | Volgan, Zol, Demon, Dolon, Nezer. Nobody else. | holds |
| Worshipdom at start | **Light**, stance `zin_light_sanctuary` (D1; public face: a hermitage of pilgrims, hospitals and couriers) | holds (fixed 19 October) |
| Shadow popularity at start | 0 everywhere except the dark realms (60 to 100) and Dark Lands holds that Volgan's agents court (up to 10; established that his agents court them) | Aenor fixed to 0 (D5); the Dark Lands values are not yet written |
| Afrit's influence before the reveal | Lives only in hidden mechanic variables (`zin_footholds`, `zin_council_influence`). It never adds Shadow popularity. | — |
| After `zin_afrit_revealed` | Footholds turn into Shadow popularity (section 8). The Worshipdom switches to `zin_shadow_worship`. | — |

### 3. Stances

Stances are the engine's sub-ideologies (leader ideologies); each is named for its form (`zin_<form>_<stance>`). Counts are from `docs/design/countries.csv` (4 December 2026). The old keys (`zin_light_*`, `zin_dom_*`, `zin_wild_*`, `zin_shadow_grave`) are read as the new ones through `STANCE_RENAME` in `ideologies.mjs`.

| Stance | Name | Form | At start | Who it suits |
| --- | --- | --- | ---: | --- |
| `zin_crown_high` | High Crown | Crown | 11 | Coldor, Lerendor, Noris, Stabilo and other crowns of men |
| `zin_crown_court` | Golden Court | Crown | 5 | Aenor and courts like it |
| `zin_crown_warlord` | Warlordship | Crown | 5 | Dondor, Melkgard, Molot, Nan |
| `zin_crown_conquest` | Conquering Host | Crown | 1 | Goldoroth |
| `zin_council_free` | Free Council | Council | 29 | Trading towns and island leagues with elected councils |
| `zin_council_wardens` | Warden Host | Council | 16 | Selen, Kilinti, Hirolon, Mirolon, Yeldenne |
| `zin_temple_sanctuary` | Sanctuary | Temple | 10 (with the Worshipdom) | Sunhot realms; the Worshipdom's public face; Aenor under the crowned Aurevan until the reveal (N14) |
| `zin_temple_twelve` | Temple of the Twelve | Temple | 0 | Realms whose priests of the twelve gods take the rule |
| `zin_wild_clans` | Clan Moot | Wild | 53 | Cold Lands and island clans, giants, yeti |
| `zin_wild_seclusion` | Seclusion | Wild | 27 | Cursed Lands and hidden folk |
| `zin_wild_freeholds` | Freeholds | Wild | 80 | Independent lords and towns; most Oath dominions |
| `zin_wild_tribes` | Tribal Chieftaincy | Wild | 44 | Orc holds, trolls, Bloody Forest |
| `zin_shadow_dread` | Dread Lordship | Shadow | 10 | Volgan, Demon, Dolon, Nezer |
| `zin_shadow_worship` | Worship-Cult | Shadow | 2 | Afrit's realms after the reveal; the King of the East |
| `zin_shadow_horde` | Devouring Horde | Shadow | 0 | Monster hosts Volgan raises in war |
| `zin_kinship_elder` | Elder Kinship | Kinship | 10 | Elven realms (Magical Forest, Gala Elves) |
| `zin_kinship_grove` | Grove Kinship | Kinship | 0 | Ents and the groves |
| `zin_warhost_chief` | War-Chief's Host | Warhost | 0 | Orc, troll and giant hosts that take power by war |
| `zin_warhost_raiders` | Raider Host | Warhost | 0 | Hosts that live by the raid |
| `zin_warhost_sellswords` | Sellsword Lordship | Warhost | 0 | Companies of hired swords that seize a land |
| `zin_grave_dominion` | Grave Dominion | Grave | 9 | Zol and the realms of the dead |
| `zin_grave_barrow` | Barrow Lordship | Grave | 0 | A dead lord over hills and the living who serve him |

**Stance spirits (proposed, not built).** Each country carries one permanent spirit `zin_stance_<stance>` matching its ruler's stance, so stances matter in play. The id keeps the stance key whole (for example `zin_stance_zin_council_free`). A major mechanic spec may replace a spirit and must say so. All modifiers exist in the 1.19.3 modifier documentation. Spirits for the stances added with the forms (`zin_temple_twelve`, `zin_kinship_grove`, the Warhost stances, `zin_grave_barrow`) are still to be designed.

| Spirit | Modifiers |
| --- | --- |
| `zin_stance_zin_council_free` | `stability_factor 0.05`, `political_power_factor -0.05`, `opinion_gain_monthly_factor 0.1` |
| `zin_stance_zin_kinship_elder` | `research_speed_factor 0.05`, `drift_defence_factor 0.3`, `political_power_factor -0.05` |
| `zin_stance_zin_council_wardens` | `army_core_defence_factor 0.1`, `war_support_factor 0.05` |
| `zin_stance_zin_temple_sanctuary` | `stability_factor 0.1`, `justify_war_goal_time 0.5`, `ai_focus_peaceful_factor 0.5` |
| `zin_stance_zin_crown_high` | `political_power_factor 0.1`, `conscription_factor 0.05` |
| `zin_stance_zin_crown_court` | `political_power_factor 0.15`, `stability_factor -0.05`, `consumer_goods_factor 0.05` |
| `zin_stance_zin_crown_warlord` | `war_support_factor 0.1`, `army_attack_factor 0.05`, `stability_factor -0.05` |
| `zin_stance_zin_crown_conquest` | `justify_war_goal_time -0.25`, `war_support_factor 0.1`, `stability_factor -0.05` |
| `zin_stance_zin_shadow_dread` | `war_support_factor 0.15`, `stability_factor 0.1`, `resistance_target -0.1` |
| `zin_stance_zin_shadow_worship` | `political_power_factor 0.1`, `drift_defence_factor 0.3`, `operative_slot 1` |
| `zin_stance_zin_grave_dominion` | `war_support_factor 0.2`, `research_speed_factor -0.1` |
| `zin_stance_zin_shadow_horde` | `army_attack_factor 0.1`, `stability_factor -0.1`, `consumer_goods_factor -0.05` |
| `zin_stance_zin_wild_clans` | `army_morale_factor 0.05`, `political_power_factor -0.1` |
| `zin_stance_zin_wild_seclusion` | `drift_defence_factor 0.5`, `army_core_defence_factor 0.15`, `trade_opinion_factor -0.25` |
| `zin_stance_zin_wild_freeholds` | `stability_factor 0.05`, `production_speed_buildings_factor 0.05`, `political_power_factor -0.05` |
| `zin_stance_zin_wild_tribes` | `army_attack_factor 0.05`, `research_speed_factor -0.1`, `stability_factor -0.05` |

When a ruler's stance changes (a new ruler, a civil war, a story event), the scripted effect `zin_politics_set_stance = { STANCE = <stance> }` removes every `zin_stance_*` spirit, adds `zin_stance_<STANCE>`, calls `set_country_leader_ideology = <STANCE>` and resets `zin_drift_resistance` (section 7). A change of form to a bound form checks `zin_can_reach_<form>` first.

### 4. Parties per country type

Every country has a party for each form (one per ideology group). The table below gives the four columns of the older ideologies: Light is the Council party, Dominion the Crown, Shadow the Shadow, Wild its own; the Temple, Kinship, Warhost and Grave party names are still to be written. Today no party names exist, so the game shows the bare ideology name. The builder writes `<TAG>_<ideology>_party` and `<TAG>_<ideology>_party_long` for every country from the templates below (all *proposed*). `[Adj]` is the country's adjective, resolved at build time. The type comes from the country's stance, people and role: the rows are checked from the top and the first match wins.

| Country type (first match) | Light | Dominion | Shadow | Wild |
| --- | --- | --- | --- | --- |
| Aenor | The Golden Cause | The Golden Court | Night Cults | The Free Dominions |
| Temple-state (Worshipdom) | **The Faithful of the Deliverer** (D1) | Temple Wardens | Night Cults | Pilgrims' Road |
| Zol | none shown (0 popularity) | none | The Silent Dominion | none |
| Dark realms (Volgan, Demon, Dolon, Nezer) | Captives' Hope | Iron Captains | The Dread Court | Monster Clans |
| Oath dominions (Aenor's subjects) | Charter Loyalists | The Governor's Men | Night Cults | Free Dominion Party |
| Elven realms (people `elves`) | Council of Houses | Lords of the High Seat | The Fallen | The Secluded |
| Sunhot realms (people `sun_elves`) | Keepers of Peace | Sun Lords | The Fallen | The Wandering Kin |
| Clans and tribes (orcs, trolls, giants, yeti, ents; stances `zin_wild_clans`, `zin_wild_tribes`) | Hearth Speakers | The Warchief's Host | Volgan's Heralds | The Clan Moot |
| Council realms (`zin_light_council`) | The [Adj] Council | Crown Party | Night Cults | Free Towns |
| Crowns of men (every other country) | Wardens of the Realm | The [Adj] Crown | Night Cults | The Old Lords |

"None shown" means the key is written with the ideology's own name and popularity stays 0. "Night Cults" are worshippers of Volgan and old dark spirits (safe before the reveal). No party name may name Afrit or call the Deliverer a demon before `zin_afrit_revealed`. The Aenor spec may rename Aenor's parties during the succession with `set_party_name` (for example a Light party renamed "Einar's Host" after `zin_einar_named`).

### 5. Elections

| Rule | Value |
| --- | --- |
| Countries with elections | Stance `zin_light_council` (12 today), and the Magical Forest (elected council of houses, proposed constitution; [OPEN_QUESTIONS](../OPEN_QUESTIONS.md) foundation 4 proceeds on "yes") |
| Frequency | 48 months (council realms); 60 months (Magical Forest) |
| `last_election` | Start date minus 36 months for 48-month realms, minus 48 months for the Magical Forest, so the first elections fall a year after the start. With the calendar ([01_start_and_calendar.md](01_start_and_calendar.md)) this is `1745.3.1` and `1744.3.1`. Today the politics step writes `"1932.1.1"` for every country. |
| Everyone else | `elections_allowed = no` |
| Election event | `on_new_term_election` fires `zin_politics.1` "The Council Sits": flavour, a small stability or political power choice; the AI keeps the ruling party |
| Safety | Shadow popularity is 0 in election realms at start, so no peaceful election can raise a dark government. After `zin_afrit_revealed`, an election won by Shadow fires `zin_politics.2` (the council splits; ruling party changes with a stability penalty) |

The game rule `zin_rule_elections` ([05_defines_and_rules.md](05_defines_and_rules.md)) can disable elections: under `NONE` the startup effect calls `set_politics = { elections_allowed = no }` for every country.

### 6. Rulers and advisors

**Rulers.** Every country recruits one ruler at start. Ids follow the contract and its additions: rulers keep `<TAG>_zin_ruler`, except Volgan, Lerion, Horos and the Deliverer, who use the contract ids, and Zol, whose leader is Kusven, `zin_kusven` (K114; formerly the emblem `zin_zol_will`).

| Country | Character id | Shown name | In game (19 October 2026) |
| --- | --- | --- | --- |
| Aenor | `<Aenor tag>_zin_ruler` | The Golden King | matches. His personal name is not established; never invent it. |
| Worshipdom | `zin_aurevan` | Aurevan the Deliverer (D1) | Name fixed 19 October; the id is still the generated `<TAG>_zin_ruler`. Switch to `zin_aurevan`. `set_character_name` renames it after the reveal. |
| Volgan | `zin_volgan` | Volgan | still `<TAG>_zin_ruler`; switch to the contract id |
| Yeldenne | `zin_horos` | Horos | still `<TAG>_zin_ruler`, people portrait; switch to the contract id with a unique portrait |
| Gala Elves | `zin_lorien` | High Lord Lerion | still `<TAG>_zin_ruler`, people portrait; switch to the contract id with a unique portrait |
| Zol | `zin_kusven` | Kusven (owner decision K114, 9 November 2026, replacing the emblem "The Will of Zol" of S4) | Defined by the court of `data/world/characters/zols_mistake.json` with his named portrait; the text never says who administers Furviatlon under him. |
| Every other country | `<TAG>_zin_ruler` | Generated regional name, or the name the characters spec gives | matches |

Ruler `country_leader` blocks use the country's stance as `ideology` and keep today's `expire = "2000.1.1.1"`, past the game's end date, so no ruler expires during play. Tier A countries also get one named leader for each ideology the story can give them (for example Aenor: the Golden King, Aurevan, a Golden Court regent, a Free Dominions leader); [02_characters.md](../02_lore/02_characters.md) names them. Other countries rely on generated leaders, whose portraits already come from their people's pool (`portraits/zin_portraits.txt`).

**Leader traits.** All ZIN country leader and advisor traits live in one file, `common/country_leader/00_zin_leader_traits.txt`. It exists today (written by `modules/vanilla_removal.mjs`, table `TRAITS`, every modifier checked against the documentation) and already holds every trait below plus the named-character traits of the characters spec. It ships beside the vanilla trait files until stage 2 replaces `common/country_leader` ([06_vanilla_removal_and_zero_errors.md](06_vanilla_removal_and_zero_errors.md)). Which named character carries which trait is the characters spec's call; this spec defines the generic traits and their default holders.

| Trait | Default holder | Modifiers |
| --- | --- | --- |
| `zin_trait_gilded_fool` | The Golden King (with the characters spec's traits) | `political_power_factor -0.15`, `consumer_goods_factor 0.05`, `stability_factor -0.05` |
| `zin_trait_beloved_god` | Aurevan (Aenor, Worshipdom) | `stability_factor 0.15`, `drift_defence_factor 0.3` |
| `zin_trait_dread_lord` | dread lords (Demon, Dolon, Nezer) | `war_support_factor 0.2`, `army_attack_factor 0.1` |
| `zin_trait_memory_of_dardan` | Lerion (N7) | `stability_factor 0.1`, `army_defence_factor 0.1`, `research_speed_factor 0.05` |
| `zin_trait_ancient_king` | other ancient rulers (N7) | `research_speed_factor 0.1`, `stability_factor 0.1` |
| `zin_trait_guardian_spirit` | Horos | `army_core_defence_factor 0.3` |
| `zin_trait_elected_speaker` | generated council leaders | `stability_factor 0.03` |
| `zin_trait_warband_chief` | generated tribal leaders | `army_attack_factor 0.03` |

**Political advisors.** Three political advisor slots, as in the engine.

| Tier | Advisors | Source |
| --- | --- | --- |
| A | Six or more named advisors (Aenor: Chancellor Merovan `zin_merovan`, proposed; court favourites; a Golden Cause captain) | [02_characters.md](../02_lore/02_characters.md) (`characters.json`), recruited by the country's history with `recruit_character` |
| B | Three named advisors | the regional specs through the characters spec |
| C | Three generated councillors per country, named from the country's own name pool | `history/general/zin_general.txt` (`generate_character`, slot `political_advisor`) |

**Today** every country has the same three generated councillors (`zin_adv_treasurer`, `zin_adv_road_warden`, `zin_adv_envoy`). **Target:** tier C councillors are the treasurer plus the two other types below that fit the country's stance, first match in table order; tier A and B countries leave the generated list when their named advisors land.

Advisor traits (*proposed*, all in `00_zin_leader_traits.txt` today):

| Trait | Name | Modifiers | Fits |
| --- | --- | --- | --- |
| `zin_adv_treasurer` | Keeper of the Treasury | `consumer_goods_factor -0.05` | any |
| `zin_adv_court_favourite` | Court Favourite | `political_power_factor 0.1`, `stability_factor -0.03` | Dominion |
| `zin_adv_sage` | Sage of the Archive | `research_speed_factor 0.05` | Light, elves |
| `zin_adv_road_warden` | Warden of Roads | `production_speed_buildings_factor 0.1` | any |
| `zin_adv_whisper_master` | Whisper-Master | `operative_slot 1`, `civilian_intel_factor 0.1` | Dominion, Shadow |
| `zin_adv_high_priest` | High Priest | `stability_factor 0.05`, `drift_defence_factor 0.15` | any; in Aenor a priest of the Deliverer (public worship only) |
| `zin_adv_envoy` | Envoy of Crowns | `improve_relations_maintain_cost_factor -0.2`, `opinion_gain_monthly_factor 0.1` | any |
| `zin_adv_merchant_prince` | Merchant Prince | `trade_opinion_factor 0.2`, `production_factory_efficiency_gain_factor 0.05` | council, freeholds |
| `zin_adv_muster_master` | Muster-Master | `recruitable_population_factor 0.05`, `training_time_army_factor -0.05` | Dominion, Wild |
| `zin_adv_elder` | Elder of the Kin | `drift_defence_factor 0.2`, `political_power_gain 0.05` | kinship, clans |
| `zin_adv_war_speaker` | War-Speaker | `war_support_factor 0.1`, `stability_factor -0.02` | tribes, warlords |
| `zin_adv_grave_binder` | Grave-Binder | `training_time_army_factor -0.1`, `stability_factor -0.03` | Shadow only |

Cost 150 political power (engine default). Military advisors (army and navy chiefs, theorists) belong to [01_warfare.md](../03_gameplay/01_warfare.md).

### 7. Popularity drift

The engine's per-ideology drift modifiers are generated per ideology and are not in the modifier documentation, so ZIN does not use them. ZIN moves popularity with `add_popularity` through one monthly drift engine:

1. Any system calls `zin_politics_add_drift = { IDEOLOGY = <form> VALUE = <points> }` (percentage points this month). It adds `VALUE` to the country variable `zin_drift_<IDEOLOGY>` (`zin_drift_crown`, `zin_drift_council` and so on for each form). A focus tree cannot pass parameters (E1), so it sets `zin_arg_ideology` to the form's code and `zin_arg_value` before `zin_politics_add_drift = yes`; the `ideology` codes follow the order of section 1: crown 1, council 2, temple 3, wild 4, shadow 5, kinship 6, warhost 7, grave 8.
2. Once a month, on the engine's `on_monthly` for that country, `zin_politics_apply_drift` multiplies each queued value by `(1 - zin_drift_resistance)`, applies it as `add_popularity = { ideology = <engine key> popularity = <value / 100> }` (one fixed block per form, the key of section 1; drift queued for Light goes to Council, Dominion to Crown, Wild to Wild, Shadow to Shadow), then clears the queue.
3. `zin_drift_resistance` is set from the stance at startup and by `zin_politics_set_stance`: 0 for council, freeholds, clans, tribes, crowns and warlords; 0.3 for kinship, wardens, sanctuary, court and divine; 0.5 for seclusion and every Shadow stance.
4. Drift never pushes an ideology above 80% or a ruling party below 20%: before applying, the effect cuts the value to the room left (`check_variable` on the dynamic variable `party_popularity@<engine key>`). The engine handles the rest.

**Drift sources** (design targets, per month):

| Source | Condition | Drift |
| --- | --- | --- |
| Peace | Before `zin_golden_king_dead`, no country at war | none: politics is stable at start |
| Volgan's agents | Dark Lands countries (`zin_region_dark_lands` flag, economy spec); `zin_gathering_dark` ≥ 50 or `zin_volgan_marches` | Shadow +0.2 |
| Afrit's footholds | After `zin_afrit_revealed`; per level of `zin_footholds` | Shadow +0.3 per level |
| Rally against the dark | At war with a Shadow country | Light +0.3, Shadow -0.3 |
| Occupation by Shadow | Controller is Shadow and owns 50%+ of the core states | Shadow +0.5 |
| Golden Cause membership | A member of the Golden Cause (Aenor spec; an institution at the start, S3) after `zin_einar_named` | Light +0.2 |
| Mechanic-specific | Named in each mechanic spec | via `zin_politics_add_drift` only |

Party boosting through operatives and diplomacy stays the engine's; `drift_defence_factor` affects only that.

### 8. How politics follows the story

| Moment | Political change | Owner spec |
| --- | --- | --- |
| Start, 4A 1748 | As above. No Shadow outside the dark realms. Everyone at peace. | this spec |
| `zin_golden_king_dead` | Aenor's ruling party loses 20 popularity; the four camps contend through the Aenor mechanic. Engine civil wars need distinct ideologies, so at most three camps can be civil-war sides; the Aenor spec maps the camps and runs the fourth through its court mechanic. | Aenor |
| `zin_aurevan_crowned` | Aenor: ruler `zin_aurevan` shown as "Aurevan"; government Light, stance `zin_light_sanctuary` (N14), so the crowned Aenor of the Faithful shows the same public face as the Worshipdom; the Light party carries the Faithful's name ("The Deliverer's Faithful", the Aenor spec's two-face party names, `set_party_name`). No Shadow popularity is added. | Aenor, Afrit |
| `zin_afrit_revealed` | If Afrit still rules Aenor: Shadow, stance `zin_shadow_worship`; the Faithful's popularity moves from Light to Shadow and the party names switch as the Aenor spec sets them (Shadow takes the Faithful's name, Light the Host's). `set_character_name` renames `zin_aurevan` to "Afrit" for everyone. The Worshipdom turns Shadow, `zin_shadow_worship` (D1, N14). Every country with `zin_footholds` ≥ 3 gains Shadow popularity 5 × footholds at once. | Afrit, Aenor |
| `zin_afrit_king_of_east` | Afrit's eastern seat (the Worshipdom under "the Dominion of the East", S1) is Shadow `zin_shadow_worship` | Afrit, eastern kings |
| `zin_einar_named` | A Light camp gains a leader; the Golden Cause may become Einar's army | Aenor, Einar |
| `zin_volgan_marches` | Conquered states drift Shadow (occupation row) | Volgan |
| `zin_einar_crowned` | Aenor: Light, stance `zin_light_wardens`, ruler `zin_einar` | Aenor |
| Endings | Golden Cause: Light leads; Children of Volgan: Shadow `zin_shadow_dread` leads; Ashen Throne: Shadow `zin_shadow_worship` leads | [05_world_tension_and_endings.md](../03_gameplay/05_world_tension_and_endings.md) |

## Implementation

**Files.** Game files come from the ZIN content builder (`tools/content/build.mjs`) and the politics step (HOI4 Agent Tools, `.tmp/zin-politics-v4.mts`, outside this repository), written through the shared atomic rewrite engine (`tools/content/apply.mts`).

| File | Content | Written by |
| --- | --- | --- |
| `common/ideologies/00_ideologies.txt` | The eight forms, their stances and rules | `tools/content/modules/ideologies.mjs` (exists). Add the D6 modifiers. |
| `localisation/replace/zin_ideologies_l_english.yml` | Ideology and stance names; `communism_desc` "Rule of the Shadow" | `ideologies.mjs` |
| `common/ideas/zin_stances.txt` | The 16 stance spirits `zin_stance_<stance>` (`allowed = { always = no }`, `removal_cost = -1`) | `tools/content/modules/politics.mjs` (new) |
| `common/country_leader/00_zin_leader_traits.txt` | Leader and advisor traits | today `vanilla_removal.mjs` (`TRAITS`); moves to `politics.mjs`, same file name |
| `history/general/zin_general.txt` | Tier C generated councillors by stance fit | today `vanilla_removal.mjs` (`COUNCILLORS`); moves to `politics.mjs` |
| `common/characters/zin_rulers.txt`, `localisation/english/zin_rulers_l_english.yml` | Rulers with the ids of section 6 | `tools/content/modules/characters.mjs`: its `NAMED` map becomes `{ name, id, portrait }`; `zin_aurevan`, `zin_volgan`, `zin_horos`, `zin_lorien` and `zin_zol_will` replace the generated ids; the politics step's `recruit_character` lines follow the same ids |
| `localisation/english/zin_parties_l_english.yml` | `<TAG>_<ideology>_party`, `_party_long` for 305 countries | `politics.mjs` from the type table |
| `common/scripted_effects/zin_politics.txt` | `zin_politics_add_drift`, `zin_politics_apply_drift`, `zin_politics_set_stance` | `politics.mjs` |
| `common/scripted_triggers/zin_politics.txt` | `zin_rules_by_consent`, `zin_rules_by_might`, `zin_rules_by_dark` and `zin_can_reach_<form>` (in `common/scripted_triggers/zin_forms.txt`, written by `ideologies.mjs`), `zin_politics_is_dark_realm` (ruler stance is a Shadow or Grave stance), `zin_politics_has_elections` (`has_elections = yes`) | `politics.mjs` |
| `common/on_actions/zin_politics.txt` | `on_startup` (stance spirit per country, `zin_drift_resistance`, `zin_rule_elections`), `on_monthly` (`zin_politics_apply_drift`), `on_new_term_election` (`zin_politics.1`, and `zin_politics.2` when Shadow wins after the reveal) | `politics.mjs` |
| `events/zin_politics.txt` | Namespace `zin_politics` | `politics.mjs` |
| `history/countries/*` | `set_politics` (ruling party, `last_election`, frequency, `elections_allowed`), `set_popularities`, `recruit_character` | politics step, reading `docs/design/countries.csv` |

**Data.** `politics.mjs` reads `docs/design/countries.csv` (stance per country), the roster `tools/content/data/countries.json` (names, regions, adjectives) and the subject list of the politics output (for the Oath dominion row). The stance and ideology come from `countries.csv` only. The roster's own `ideology` field is stale for 76 countries (19 October 2026), among them Demon, Dolon and Nezer (Wild in the roster; Shadow, `zin_shadow_dread`, in `countries.csv` and in game), Coldor (Wild; Dominion, `zin_dom_crown`), Hirolon (Shadow; Light, `zin_light_wardens`), Volgan (Dominion; Shadow) and the Worshipdom (Shadow; Light). Phase 1 data fix ([04_countries_and_states.md](04_countries_and_states.md) section 8): `modules/countries.mjs` writes the roster field from `countries.csv`, and a data check fails when the two disagree.

**Events** (namespace `zin_politics`):

| Id | Purpose |
| --- | --- |
| `zin_politics.1` | The council sits (election flavour) |
| `zin_politics.2` | Shadow wins an election after the reveal: the council splits |
| `zin_politics.3` | A stance changes: hidden; calls `zin_politics_set_stance` |

**Popularities at start** (replace the uniform mixes of the politics step):

| Ruling | Light | Dominion | Shadow | Wild | Today |
| --- | ---: | ---: | ---: | ---: | --- |
| Light realms | 65 | 10 | 0 | 25 | 60 / 15 / 0 / 25 |
| Dominion realms | 15 | 60 | 0 | 25 | 15 / 60 / 0 / 25 |
| Wild realms | 15 | 15 | 0 (Dark Lands: up to 10) | 70 | uniform mix |
| Volgan, demon realms | 0 | 10 | 85 | 5 | uniform mix |
| Zol | 0 | 0 | 100 | 0 | uniform mix |
| Aenor | 20 (Golden Cause) | 60 (Golden Court) | 0 (D5) | 20 (Free Dominions) | 15 / 60 / 0 / 25 |
| Worshipdom | 75 | 15 | 0 | 10 | 60 / 15 / 0 / 25 |

**Build checks** (in `tools/content/build.test.mjs`, G1 of [01_acceptance.md](../09_validation/01_acceptance.md)):

- Every stance in `countries.csv` exists; ideology matches stance.
- No Shadow ruling party except the five dark realms at start; Shadow popularity is 0 in every other country outside the Dark Lands.
- No localisation key shown before the reveal contains "Afrit" (party names, ruler names, bookmark descriptions `ZIN_FOURTH_AGE_DESC_<key>` and, until the new bookmark replaces them, `*_WORLD_DESC`). The Worshipdom's description is already public (fixed 19 October); the check keeps it so.
- Every country has four party names; every party key resolves its `[Adj]`.
- Every modifier in the stance spirits and traits exists in the installed `modifiers_documentation.md` (the builder's `assertModifiers`).

## AI

- Ideology AI flags as in section 1.
- The peaceful start rests on D6 and the engine's tension (section 1), and on the start AI strategy of [04_countries_and_states.md](04_countries_and_states.md).
- Stance spirits steer the AI: `ai_focus_peaceful_factor` for sanctuaries.
- AI election options always keep the ruling party.
- AI picks advisors by trait fit: `ai_will_do` 2 for the advisor matching its stance, 1 otherwise.

## Acceptance

1. **Build:** the checks above pass, each with a negative test (an unknown stance, a Shadow ruler outside the five, a party text naming Afrit, a missing party key, an unknown modifier).
2. **Build:** `zin_rulers.txt` defines `zin_aurevan`, `zin_volgan`, `zin_horos`, `zin_lorien` and `zin_zol_will` and no generated ruler for those five countries; `zin_zol_will` has no traits and an emblem portrait.
3. **Offline:** a `hoi4.mechanic_test` suite (`tests/mechanics/politics.json`) shows that `zin_politics_add_drift` then `zin_politics_apply_drift` moves popularity by value × (1 − resistance), respects the 80% and 20% caps, and clears the queue; and that `zin_politics_set_stance` leaves exactly one stance spirit.
4. **Linux run (start case of the Worshipdom):** the politics view shows Light, Sanctuary, the party "The Faithful of the Deliverer" and the leader "Aurevan the Deliverer"; no screen opened names Afrit.
5. **Linux run:** the ideology map mode at the start shows Shadow only on Volgan, Zol, Demon, Dolon and Nezer; every country's politics view shows four named parties (sample: the eight start cases).
6. **Linux observer run (phase 3, L5 of the acceptance spec):** elections happen only in council realms and the Magical Forest, no election changes a ruling ideology, and no country changes ideology before `zin_golden_king_dead`.
7. **Offline scenario test** (`hoi4.scenario_test`): with `zin_aurevan_crowned` set and `zin_afrit_revealed` not set, Aenor is Light with stance `zin_light_sanctuary` and 0 Shadow popularity (N14); with `zin_afrit_revealed` set by the Afrit spec's reveal, the Worshipdom turns Shadow, `zin_aurevan` is renamed, and countries with footholds ≥ 3 gain Shadow popularity.

## Open questions

All proceed on their proposals; the owner's copies are in [OPEN_QUESTIONS.md](../OPEN_QUESTIONS.md), foundation 1–5.

1. The Worshipdom's public stance: decided by D1 (Light, Sanctuary).
2. Party names and the pale-sky Light colour: proceed as proposed (foundation 2). The stance `zin_dom_divine` that the same owner question names is withdrawn by N14.
3. "Dominion" names an ideology and Volgan's Southern Dominion: both stay (foundation 3).
4. Magical Forest elections: yes, every 60 months (foundation 4).
5. Zol's leader: Kusven (K114, superseding the emblem "The Will of Zol" of S4).
