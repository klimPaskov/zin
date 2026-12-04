# Aenor's fall, tranche T4: handoff

**Disposition:** T4a (the Kingdom of Light and the retirement of the 1750 crowning) is built in source on 14 November 2026, on the lead's request ("T4 is yours to build in source"). It rests on the owner's K143:

- the King dies in 1755 when Aurevan proclaims the Kingdom of Light;
- there is one Kingdom of Light, west and east;
- the demons' knowledge is a mutual silence;
- the faith's sign is the Auric.

T4b (the promises, *Offer the Lamp*, *The Temples Turned*, the faith text) and T4c (the pact debt and the flight east) are built too. Nothing is built or run in the game yet; the lead builds and the Linux run accepts. The mechanic is described in `docs/aenor_fall.md`, section *The Kingdom of Light (T4)*.

## T4a: what changed

- **Data:** `tools/content/data/mech_afrit.json` block `light`. It holds the cosmetic tag, the name and the adjective, the title, the kneeling line (Temple Favour 50), the Golden Court rising line (30), the ripeness (stage V and the War or 3 heeded warnings), the Sworn Realm subject and the AI.
- **Code:** `tools/content/lib/mech_afrit_light.mjs` (new). It provides:
  - the effect `zin_light_proclaim`;
  - the hub's month path (the AI, when another camp rules a dead King's Aenor);
  - the Council's decision *Proclaim the Kingdom of Light* (a player). It is wired in `modules/mech_afrit.mjs`.
- **The crowning retired (K143: Aurevan crowned King of Aenor in 1750 leaves the canon):**
  - `zin_afrit_crown_aurevan` is gone; its callers (`zin_afrit.20` and the seals' timeout in the hub's month) call `zin_light_proclaim`;
  - the global flag `zin_aurevan_crowned` is replaced by `zin_kingdom_of_light` in every code and data reader:
    - historical path CP06 and beat B09, now *The Kingdom of Light is proclaimed*;
    - world tension, the sun lands, the elves, the Western Crossing;
    - the Einar and last-war world events, the chronicle gates;
    - the focus registries and the regional focus events;
    - the super-event hook;
  - `zin_afrit.20` offers *Proclaim the Kingdom of Light* in place of *Take the crown*. *Rule from Parim in person* is dropped: the proclamation annexes the kneeling court, so the hub rules Parim itself.
  - `zin_afrit.21` is the news *The Kingdom of Light*.
  - `zin_afrit.22` (*Dissenters at Court*) follows a kneeling court 30 days later.
- **Texts rewritten because they read the flag and named a crowned king or a god:**
  - **The West's grudge line** `zin_west.15`: *A Kingdom of Light*. It still adds grudge +5 to every West Lands country.
  - **Gunwaith's focus** `a_god_on_aenors_throne`: its name is now *A Kingdom of Light*; the key is unchanged.
  - **The elves' event** `zin_elves.9`: *The Customs of the Kingdom of Light*.
  - **The hymns event** `.401`: *Hymns of the Kingdom of Light*.
  - **Super-event 3** (`deliverer_crowned`): the title, text, button and attribution, in the data, the spec and the art and audio briefs.
- **Contract documents:**
  - `00_shared_contract.md` now has the row `zin_kingdom_of_light`;
  - `00_contract_additions.md` now has the row `zin_light_proclaim`.
- **Tests:**
  - `mech_court` (effects listed with `zin_light_proclaim`; `transfer_troops` as an argument key of `annex_country`);
  - `events_mech` SL-04 (the seals event offers the Kingdom).

## T4b: what changed

- **Data** (`mech_afrit.json` `light`): `promises`, `offer` and `quarrel`. In `mech_aenor.json`, side 4 *Under the Lamp* gets its spirit.
- **Code:** `lampAndPromises` in `lib/mech_afrit_light.mjs`, wired in `modules/mech_afrit.mjs` (the faiths of `cultures_game.json`, the fall's grudge pairs). It adds:
  - the effects `zin_light_turn_temples` and `zin_light_kneel`;
  - five Council decisions: the three promises, *Wake an Old Quarrel* and *Offer the Lamp*;
  - the event `zin_afrit.63` *The Lamp Is Offered*;
  - the opinion modifier `zin_light_quarrel_seen` (−20).
- **The faith's text:** the Deliverer's entry in `cultures_game.json`. `docs/design/world/culture_mappings.json` is rewritten from the builder.
- **Weighted logic:**
  - The baseline is the committed `zin_afrit_mechanic.txt` and decisions; none of these surfaces existed there.
  - After, `hoi4.probability_inspect` on the generated files:
    - `zin_afrit.63` kneels at 0%, 40%, 55% and 85% in the four scenarios the tool returned (of seven sent; the Selen and historical ones did not come back), as the formula gives.
    - The decisions weigh as the data sets them: *Offer the Lamp* 5, and 10 at 5 footholds; the promises 2 to 4; the quarrel 2.
- **Simplifications:**
  - (The lead required the plan's clamp: the chance is now computed in `zin_light_lamp_weigh` and clamped to 5 to 95. In the compare against the pre-clamp file, the weights read 5, 40 and 95 at the floor, the middle and the ceiling, and 0 for a never-kneeler on the historical path.)
  - The offer and the promises read the Middle Lands' realms of men only. Eastern kneeling stays the existing eastern-client mechanic.
  - The Gilded Remnant is the existing Golden Court rising.

## T4c: what changed

- **Data:** `light.pact` (`mech_afrit.json`), with notes for the pact and the flight.
- **Code:** `pactAndFlight` in `lib/mech_afrit_light.mjs`. It provides:
  - the effect `zin_light_release_aenor`, called in `zin_afrit_flee_east` (`lib/mech_afrit_script.mjs`);
  - the hub's month check of the debt;
  - the decision *Speak the Name of the Nether's Lord*;
  - the events `zin_afrit.64`, `.65` and `.66`.
- **The Einar lane's files are not edited.** The debt reads the hunt's count `global.zin_hunt_n_pact` and never writes it.
- **Evidence:**
  - mech_court 44, events_mech 21;
  - event lint: design warnings only;
  - `zin_afrit.65` weights: pay 70, refuse 30; with under 100 political power, only the refusal is open;
  - `hoi4.script_validate` on the release: `release`, `recruit_character`, `promote_character` and `white_peace` match their kinds and scopes.
- **Simplifications:**
  - The Nether's price is gold or the veil. Paying with a relic's attunement (plan section F) is not built.
  - Speaking the name makes white peace with the Nether rather than halting one host by itself.
  - The Lamp War after the Return (the hunt's next stage) belongs to T5.

## Identity (working labels)

- **Name:** The Kingdom of Light (canon). **Cosmetic tag:** `zin_kingdom_of_light`, set on the hub at the proclamation.
- **Adjective** (the lead: not "Lightsworn"). The options are below; the first is in use.
  1. **Auric**, from the faithful's own name for the sign;
  2. **Lucent**;
  3. **Lamplit**.
- **Title:** Aurevan is "Chosen of the One God". The news and the decision use it; his character name is unchanged.
- **Ideology:** Light (`zin_light_sanctuary`) until the reveal, then Shadow (the existing `zin_afrit_reveal`).

## The flags: the Worshipdom's and the Kingdom of Light's (not drawn)

**K155** (owner, 14 November 2026: "and worshipdom should already start with the aurelic star"). The Auric is the Deliverer's faith's sign from the start, not new in 1755. The name stays the Auric (K143) unless the owner corrects it (K160).

**K160** (owner, 15 November 2026, choosing "Six equal points in a ring"): the Auric is a star of six equal points, drawn as one solid flat shape inside a ring, brown on cream; never two crossed triangles, never interlaced lines, never blue. The K154 test's star of three long and three short points is withdrawn.

**K158** (owner, 15 November 2026: "The flag of worshipdom and kingdom of light looks good now. use the same flag for kingdom of light as for worshipdom, i like worshipdom better"): the Kingdom of Light flies the Worshipdom's own banner. The gold banner of the test is withdrawn.

Both flags are in `tools/content/data/world/heraldry.json`:

- **The Worshipdom** (roster record `worshipdom`, from `tools/content/heraldry/k155_designs.mjs`, which the generator reads before every other design row): the Auric in bread brown on hostel white, a theocracy keeping a metal field.
- **The Kingdom of Light** (story record `zin_kingdom_of_light`, `same_as_parent`): the same banner. The heraldry checks hold a story flag that names an owner decision in `same_as_parent` to its parent's design exactly, instead of keeping it apart.

**Exemptions.** Both carry the lead's two one-flag exemptions by name (`EXEMPT_RECORDS` in `build_heraldry.mjs`):

- the K68 bar on stars;
- the canon god-device rule.

Naisa's device is a six-rayed silver star on night blue with no ring; the Auric is one solid brown star inside a closed ring on cream. With six equal points the two are closer than before; whether the echo of Naisa's star is meant is an open question to the owner, and no text says either way.

**Prompt** (hoi4_imagegen, flag family, gpt-6-luna). The test sheet's banner (14 November 2026, `docs/assets/k154_flag_test/source_png/WOR-v1.png`, not installed) is accepted in its colours and layout; the star alone is redrawn, on the owner's next flag test, at full size:

> The Worshipdom: a national flag in 3:2, drawn at full size in a clean, well-made heraldic manner: flat clear colours on a finely woven cloth field, every shape with a fine stitched edge. A plain field of warm off-white (#efe9d0). Large in the centre is the Auric, in brown (#9a6c3e): one solid star of six equal points, one pointing straight up, one flat shape with no inner lines, inside a thin closed brown ring that touches the tips of all six points. It is not two overlapping triangles, not a star drawn with interlaced lines and not a pentagram. No blue, no silver, no text, no crown, no flame.

## Event pictures: which of the fall's events need their own

The veil-houses picture stood on ten events against the cap of eight and stopped the build; the lead moved three of the Kingdom of Light's events to pictures that fit their scenes (f47a9ffa2, 14 November 2026). Every new event of the fall and the Kingdom of Light still borrows a picture. Wanted, in order, when an image turn is this lane's (report-event family, one picture each, in the event pictures' own style):

1. **The Lamp Is Offered** (`zin_afrit.63`, now `beat_veil_houses`): the Lamp held out across a temple table to a kneeling envoy of men, the hostels' lamps dark behind; the offer that starts the Kingdom of Light.
2. **The Captains Hold Parim** (`zin_afrit.64`, now `beat_parim_crown`, which is the crowning's picture): the captains of the march on Parim's walls at dawn with the Golden Charter's seals cut from the gate.
3. **A Price from the Deep** (`zin_afrit.65`, now `beat_seals`): a private bargain struck in a sea-cave by lamplight, a chest set on wet stone; nothing of who asks the price is shown.
4. **The Nether Speaks** (`zin_afrit.66`, now `beat_veil_unmasking`, which is the unmasking's own picture): a voice from below answered in an empty hall, a single lamp guttering; no figure of the speaker.
5. **The Gilt Cracks** (`zin_fall.11`, now `generic_court`): a gilded panel of the Golden Court split by a crack, courtiers turning away; the turn of the fall.
6. **A Crown from Parim** (`zin_fall.12`, now `concord_council`): a crown carried out of Parim on a cushion to a dominion's hall.
7. **The Prince of Arcedor** and **A Pretender in Arcedor** (`zin_fall.23`, `.24`, now `generic_court`): one picture for both, a young claimant in the lake dominion's hall with the plough-and-lamp banner behind him.
8. **The Captains of the March** (`zin_fall.25`, now `generic_court`): the march captains under arms on the downs, their own banner raised.

The rest keep their shared pictures, because they are notices in a series rather than scenes: the six crack notices of the schedule (`zin_fall.2` to `.7`, Empty Seats at Parim to The Presses of Pazoma), The Gilt Wears Thin (`.10`), The Borderlands Change Hands (`.13`), and the quarrel chain (An Old Quarrel, A Plea, The Quarrel Rests, `.20` to `.22`). The generic court and council pictures are not under the cap the way the beat pictures are, but the crack notices would read better with one shared picture of their own (a seal broken on a roll), which is the ninth picture if a turn allows.

## Evidence

- **Tests**, one file at a time, all passing:
  - `mech_court` 44, `events_mech` 21, `alternate_history` 22, `mech_sun` 48, `mech_journey` 51;
  - `chronicle` 8, `events_world` 43, `focus_major_b` 36, `focus_major_c` 47, `focus_regional_d` 43, `focus_shared_b` 32;
  - `super_events` 10, `text_sweep` 53, `build_heraldry` 27 (after the row was taken back out).
- **MCP**, on a scratch copy of the generated files:
  - **Event lint** of `events/zin_afrit_story.txt`: design warnings only (`EVENT_OPTION_DANGLING` on notice options).
  - **`hoi4.script_validate`** on the proclamation's commands. Every command matches its documented kind and scope. `zin_is_site_parim` is the mod's own trigger. For the argument blocks, the docs and vanilla precedent were read:
    - `annex_country = { target = … transfer_troops = yes }`, after vanilla `NZL` and `INS`;
    - `set_capital = { state = … }` and `count_triggers = { amount = … }`, in the docs;
    - `puppet` and `set_autonomy`, after the existing eastern-client pattern of `mech_afrit_script.mjs`.
- **Weighted logic:**
  - **Baseline** taken before any edit:
    - `event_option_ai_chance` on the committed `events/zin_afrit_story.txt` (`zin_afrit.20`, source hash `e0ca9acd…`, SHA-256 of the copy `9c94f1d7…`);
    - `decision_ai_will_do` on the committed `common/decisions/zin_afrit.txt` (14 candidates, source hash `1b15edee…`).
  - **`zin_afrit.20` compare** (`hoi4.probability_analyze`, from the frozen copy to the generated file, under the historical, free and patient branches):
    - the heir weighs 0, 20 and 100 by branch, unchanged;
    - the proclamation keeps the old crown option's weight block unchanged;
    - the human-only *Rule from Parim in person* is gone (it weighed 0).
  - **The new decision** `zin_light_proclaim_kingdom` weighs 0 for the AI, which proclaims through the month path or the seals.
  - **The month path** is a random list: historical and ambitious branches 100%, free 60%, patient never.
  - **Limit:** the decision compare returns `PROBABILITY_SURFACE_EMPTY`, as in T1: the adapter does not bind a decision file outside `common/decisions`. The generated file was inspected instead, with 15 candidates, the new one at 0.

## Remnants of the crowning left for their owners

These still speak of Aurevan crowned in Aenor and are not changed here:

- **Focus trees (T6):**
  - the Aenor tree's branch of Aurevan's reign (`first_of_his_name` and its route, opened by the Faithful's rule; with the court kneeling, Aenor is annexed and the branch has no realm);
  - the Worshipdom's crowned branch and its true-face texts (`focus_worshipdom_faces.json`, `mech_afrit_focus_text.json`: "Afrit sits in Parim as Aurevan, King of Aenor").
- **The crown lane:** the reign's first year (`zin_reign_on_crowning`, `zin_reign.40` to `.46`) is no longer fired, and the reign events that call him a god-king (`events_crown_reign2.json`, *The God-King's City*, and the modifier *Gifts to the God-King*).
- **The lore lane** (with plan conflicts 1 to 4): the chronicle entries of the crowning (`chronicle/entries/figures.json` and `last_crowns.json` entry 605) and the vault pages they cite.
- **T7:** super-event 3's picture (a crowning, accepted in W8) and its song brief need redoing for a proclamation.
- **Spec prose that still describes the crowning:**
  - `afrit_hidden_council.md`;
  - `aenor_court_and_succession.md`;
  - `06_events/01_golden_king_and_succession.md`;
  - `elves_wall_and_dragons.md`, `lerendor_narrow_strait.md` (`zin_leren.41` is not built), `western_crossing.md`;
  - `05_world_tension_and_endings.md`, `06_historical_path_and_ai.md`;
  - `02_ideologies_and_politics.md`, `02_characters.md`;
  - the Worshipdom and Gunwaith tree specs.

  A documentation pass should bring them to the Kingdom of Light.

## Simplifications and open points

- The Gilded Remnant is the existing Golden Court rising (`zin_aenor_raise_camp` 1, cosmetic *The Golden Court*). It has no cosmetic of its own.
- The Sworn Realm conversion reads `zin_lamp_pledged`, which T4b sets. Until then no realm is pledged.
- **The flag is not drawn:** the design row waits for the lead's ruling on the two heraldry rules, and the drawing waits for this lane's image turn.
