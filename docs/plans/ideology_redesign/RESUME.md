# Ideology redesign lane: resume note

**Task:** answer 372 (redesign the ideology set for Aoaz, ZIN keys everywhere, a flag per ideology per realm) and 376 (start after the reset). Lane started 4 December 2026 from the ZIN lead's card; reports to the lead `local_2a7f7ac2-e94d-4f17-817e-903439928bd9`, who puts proposals to the owner.

## State (4 December 2026)

- Step 1 done: `directions.md` holds four directions (A the four rekeyed, B six forms, C eight forms with the dark split three ways, D five common plus three people-bound forms, recommended) with engine limits and flag counts. Sent to the lead.
- The owner picked D (answer 385, relayed by the lead) and amended it with answer 386 (Wild, not Moot). `plan.md` is the plan; its tranches 1 to 6 are the work, each its own commit.
- Lead's conditions: small commits, this note current after each; tell the build lane `local_c6b3aaf5-1399-4edd-9a8e-8214b680b56d` before the key change lands; send the assets lead `local_87bd5843-bd6b-42d6-b517-dfbdfd4688a0` the flag briefs as soon as keys and briefs exist.
- Done:
  - tranche 0: the plan;
  - tranche 1 (core): forms, stances, reach, start support, countries.csv and the stance rename;
  - tranches 2 and 3 (925874ad3): modules and data rekeyed, the four vanilla leftovers rekeyed, `forms.test.mjs`;
  - flag briefs (`flag_briefs.md`, `flag_needs.csv`), sent to the assets lead;
  - the spec `02_ideologies_and_politics.md` rewritten on answer 385.
- Tranche 4 (486d7c64c): the older suites follow the forms. It updates the suites' old-key expectations and declares the kinds-of-rule triggers as dependencies of diplomacy, mech_dark, mech_east, mech_long_ice and mech_aenor. Crown events `gov:` now takes a form or a kind (`gov:consent`, `gov:might`). Long Ice's `communism >` popularity test is now `shadow >`, and the forms test catches that shape.
  - The focus design files (`docs/design/focus`) used the old names too. A lone condition now names a kind (`consent`, `might`, `dark`) or a form, and an effect names a form (`tools/migrations/forms/rekey_focus_trees.mjs`). `GOVERNMENT_TESTS` is in `lib/focus_schema.mjs`.
  - The stance keys in `docs/design` were renamed (`rename_stances.mjs --root docs/design`), and three raw lines were fixed by hand (Coldor, Magical Forest, Buldor).
  - The forms test now also scans `docs/design` JSON.
  - The kinds-of-rule and reach names are in the contract register.
  - Not mine: `events_world.test` still fails on `zin_coldor_far_wardens` (Coldor tree, 28 November).
- The build lane was told on 4 December to take 486d7c64c or later.
- **Answer 386 (4 December):** the common form for clans, chiefs, tribes, freeholds, secluded folk, realms with no real government, beast realms and wild creature lands is **Wild**, key `wild`, not Moot. Council and Temple stay two forms. It is folded into `directions.md` and `plan.md`.
- **Tranche 6 (efaec0d55): the Wild rename landed.** The builder, data, focus designs, tests, flag needs, briefs and spec use the form `wild` and the stances `zin_wild_*`; `zin_moot_*` are aliases. The flag pipeline had already renamed the 85 flags to `TAG_wild` (4e4e0099a). Every touched suite passes. Two failures belong to other lanes: `events_world.test` (`zin_coldor_far_wardens`) and `focus_badges` (the focus lane's `regional_drak`, in its working tree).
- No beast or creature realm of `countries.csv` starts outside Wild. The roster v2 strange realms carry no stance, so `defaultStance` gives them a Wild stance unless their people has one (`BY_PEOPLE`).
- The lane's builder work for set D is done. The commit id went to the build lane, the focus lane, the tier B lane, the assets lead and the world lane. Any next step is one of the open items below.
- **The lead's list before the next build (4 December): done in this commit.**
  - The forms stay out of tonight's apply (the build lane's pin reverses them); they go into the next build.
  - Wild text: no player-facing "Moot" names the form; the Moots left are in-world moots and the separate `politicalForm` realm-type word.
  - Emblems for all eight (`modules/form_emblems.mjs`, `form_emblems.test.mjs`): the reskin's four, and Council, Kinship, Warhost and Grave from accepted sources at `art/source/ui/forms/<form>.png`, built to `gfx/interface/zin/forms/<form>_group.dds`. An undrawn one is declared pending art and the game shows its unknown emblem; the lead allowed "in place or briefed". The brief (0ac1b0152) is with the assets lead, who expects the four about 21:00 on 4 December. After they land, the repository test sees them as drawn; nothing else changes.
  - Flags not drawn yet (owner answer 402: "Start flag, marked pending"): every form stays reachable; the realm flies its start flag `TAG.tga`, and each build lists each stand-in in `docs/design/form_flags_pending.csv` (`modules/form_flags.mjs`, `form_flags.test.mjs`), Temple first. Written into the spec section 1, `flag_briefs.md` and `pending_from_integration.md`.
  - The 604 flags in drawing order: `form_flags_to_draw.csv`, sent to the assets lead.
  - Reach follows the game people (the kit): BRR and MUS (goblins on the orc kit) reach Warhost, OLO (gnomes on the men's kit) no bound form, GOF (the Keepers, elves) Kinship. Answered to the assets lead.
- Open, outside this lane:
  - the four new emblems' art (assets lead; wired, pending until drawn);
  - the 604 per-form flags (assets lead; pending stand-ins until drawn);
  - the politics view fitting eight parties and `pol_factions_strip` (UI lane);
  - the AI temperament table in the defines (probability audit);
  - party names for Temple, Kinship, Warhost and Grave;
  - stance spirits;
  - the D6 `generate_wargoal_tension` modifiers;
  - a live Linux run to confirm the eight groups load and the old four are gone.

## Facts gathered (so they need no second search)

- Builder: `tools/content/modules/ideologies.mjs` (IDEOLOGIES, VANILLA_STANCES, RULES, faction names) writes `common/ideologies/00_ideologies.txt` and `localisation/replace/zin_ideologies_l_english.yml`.
- The old keys appear in about 52 builder files (`tools/content`, .mjs/.mts/.json) and 399+ game files (common, events, history/countries, localisation, interface; count cut short, OneDrive is slow). Measure again in step 2 with a narrower search.
- `gfx/flags`: 312 base flags, 207 `_democratic`, 238 `_fascism`, 241 `_communism`, 85 `_neutrality`, 5 Aenor cosmetic flags; medium and small mirror them (1,099 each).
- Roster v2 (`docs/world/roster/roster_v2.json`, 607 entries): 412 ordinary, 25 strange and 5 wild realms on the map, 129 releasables, 15 formables, so about 590 tags need flags.
- Engine: any number of groups; AI temperaments only `ai_democratic`, `ai_fascist`, `ai_communist`, `ai_neutral` (wiki kit block `hoi4_wiki/ideology_modding.md`, line 110); the temperament attitude matrix is in `00_defines.lua` NAI (FASCISTS_BEFRIEND_* etc., around line 2712), retunable in `common/defines/zin_defines.lua`. Icons `GFX_ideology_<key>_group`. ZIN politics GUI: `interface/zin_politics_realm.gui`, `interface/countrypoliticsview.gui` (must fit 5 to 8 parties).

## Step 2 (after the pick)

Implementation plan in `docs/plans/ideology_redesign/plan.md`, then the builder change with tests (`tools/content`), the spec rewritten in `docs/specs/00_foundation/02_ideologies_and_politics.md` with the owner's answer as its basis. Check the new keys for collisions with existing localisation keys and tokens before fixing them.
