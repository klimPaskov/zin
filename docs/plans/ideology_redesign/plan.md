# The forms of rule: implementation plan (answer 385, direction D)

**Basis:** the owner's answers 385 and 386 (`docs/specs/owner_answers_20261121.md`): five common forms every realm can take (Crown, Council, Temple, Wild, Shadow; 386 names the clan and no-government form Wild, not Moot, and keeps Council and Temple apart) and three bound forms only some peoples can reach (Kinship, Warhost, Grave), ZIN keys everywhere, each borrowing one of the AI's four temperaments, a flag for every form a realm can reach. Everything below that is not in that answer is the lane's proposal inside it.

## 1. Engine constraints (what must stay vanilla, what can go)

| Item | Finding | Consequence |
| --- | --- | --- |
| Number of groups | No engine limit; large mods run ten groups with their own ids. | Eight groups, keys below. |
| AI temperament | Exactly `ai_democratic`, `ai_fascist`, `ai_communist`, `ai_neutral` exist in `hoi4.exe`; an unknown key fails at load (`hoi4_wiki/ideology_modding.md`, kit block, game-tested 1.19.4.1). | The only vanilla-named items kept. Each form borrows one. |
| Temperament attitudes | `00_defines.lua` NAI `FASCISTS_BEFRIEND_*` and the rest are per temperament, not per group. | Crown and Warhost share `ai_fascist`, Shadow and Grave share `ai_communist`. Retuning the table is an AI-weight change and needs the probability audit cycle (CLAUDE.md), so it is queued, not part of this change. |
| `<group>_drift`, `_acceptance` | The engine makes them per group, but the installed modifier documentation lists only the four vanilla groups. | ZIN scripts do not use them for the new groups until a live run shows them working. |
| `can_be_boosted` | A string in `hoi4.exe`, unverified meaning. | Not used. |
| Old group ids | Kept by nothing once every file moves. Four vanilla files outside ZIN's replaced folders still name them (`common/modifiers/00_static_modifiers.txt`, `common/resistance_compliance_modifiers/compliance_modifiers.txt`, `common/scorers/country/generic_platonic_scorers.txt`, `common/unit_medals/00_default.txt`). | The builder writes rekeyed copies of those four from the installed files (old key to its mapped form), so no reference to a missing group stays. |
| Sprites | `GFX_ideology_<key>_group` picks the group icon; vanilla defines only the four in `interface/countrypoliticsview.gfx`. | ZIN defines eight in `interface/zin_ideologies.gfx`, textures `gfx/interface/ideologies/<key>_group.dds`. |
| Flags | The game shows `TAG_<ruling key>.tga`, falling back to `TAG.tga`. | Flag files move to the new keys (section 4). |

## 2. The forms

| Key | Name | AI | Stances (sub-forms) | Who starts in it (from today's stances) |
| --- | --- | --- | --- | --- |
| `crown` | Crown | fascist | `zin_crown_high` High Crown, `zin_crown_court` Golden Court, `zin_crown_warlord` Warlordship, `zin_crown_conquest` Conquering Host | the old Dominion realms |
| `council` | Council | democratic | `zin_council_free` Free Council, `zin_council_wardens` Warden Host | the old Light councils and wardens |
| `temple` | Temple | democratic | `zin_temple_sanctuary` Sanctuary, `zin_temple_twelve` Temple of the Twelve | the old Light sanctuaries (Sunhot, the Worshipdom) |
| `wild` | Wild | neutral | `zin_wild_clans` Clan Moot, `zin_wild_seclusion` Seclusion, `zin_wild_freeholds` Freeholds, `zin_wild_tribes` Tribal Chieftaincy | the old Wild realms: clans, chiefs, tribes, freeholds, secluded folk, realms with no real government, beast realms and wild creature lands (answer 386) |
| `shadow` | Shadow | communist | `zin_shadow_dread`, `zin_shadow_worship`, `zin_shadow_horde` | Volgan, the demon courts |
| `kinship` | Kinship (bound) | neutral | `zin_kinship_elder` Elder Kinship, `zin_kinship_grove` Grove Kinship | the old elven kinships |
| `warhost` | Warhost (bound) | fascist | `zin_warhost_chief`, `zin_warhost_raiders`, `zin_warhost_sellswords` | none at start; a war-chief's rise or a story turns a realm |
| `grave` | Grave (bound) | communist | `zin_grave_dominion` Grave Dominion, `zin_grave_barrow` Barrow Lordship | Zol and the realms of the dead |

Old stance keys are renamed (`zin_light_council` to `zin_council_free` and so on; the map is `STANCE_RENAME` in `tools/content/modules/ideologies.mjs`); the Afrit mechanic's own `zin_light_*` names (proclaim, lamp and the rest) are not stances and stay.
Old engine keys map by meaning, not by position: Light that meant a council is `council`, Light that meant the Deliverer's public sanctuary is `temple`, Dominion is `crown`, Shadow is `shadow` (Zol's dead `grave`), Wild is `wild`. Every module's `has_government`, `ruling_party` and `ideology =` line is reviewed for which it meant.

## 3. Reach (who can take a bound form)

Every realm reaches the five common forms. Bound forms, by the realm's game people (`lib/roster.mjs`), plus any realm that starts in the form:

- Kinship: `elves`, `sun_elves`, `ents` (with the peoples that borrow those kits: mycids, the dark elves, tree people, Chalgwyn and the like).
- Warhost: `orcs` (goblins, hobgoblins, ogres), `trolls`, `giants`.
- Grave: `the_dead`.

The builder writes the country flag `zin_reach_<form>` for each bound form a realm reaches, gives an unreachable form 0 support at the start, and its scripts that change a government (coups, civil wars, story turns) test the flag. The reach table is also written to `docs/design/form_reach.csv` for the flag lanes.

## 4. Flags

| Old file | New file |
| --- | --- |
| `TAG_fascism.tga` | `TAG_crown.tga` |
| `TAG_democratic.tga` | `TAG_temple.tga` for a realm whose start stance is a sanctuary, otherwise `TAG_council.tga` |
| `TAG_communism.tga` | `TAG_shadow.tga` (a Grave realm keeps it as `TAG_shadow.tga` too; its Grave flag is its start flag) |
| `TAG_neutrality.tga` | `TAG_wild.tga` |
| `TAG.tga` | stays: the start flag, which stands for the start form |

Still to draw for each tag: every reachable form without a file. The flag lanes get `docs/plans/ideology_redesign/flag_briefs.md` and the reach CSV; renaming the installed files and their install records is the flag pipeline's step (records `.hoi4-imagegen/records/flags_v3.*`), done in one commit with this change landing.

## 5. Tranches (each its own commit, `RESUME.md` after each)

1. Core: `modules/ideologies.mjs` (forms, stances, rules, faction names, localisation, sprites), the stance rename in the data, `modules/countries.mjs` (start support by form and reach, reach flags, `countries.csv`), the reach CSV.
2. Modules: every builder module's old keys reviewed and moved (list in `RESUME.md`).
3. Vanilla: rekeyed copies of the four vanilla files (`modules/vanilla_removal.mjs`).
4. Tests: a forms test (eight groups, AI keys, stance coverage, reach, no old key in any staged script file, start support sums to 100 and never feeds an unreachable form) and the touched suites.
5. Hand-offs: the build lane before the key change lands; the assets lead with the flag briefs and the four new emblems (`council`, `temple` reuse or new, `kinship`, `warhost`, `grave`).

6. Wild (answer 386). Tranches 1 to 4 landed with the key `moot`, so this is the next builder change, with tests:
   - In `modules/ideologies.mjs`:
     - the form `moot` becomes `wild` (name Wild, noun "the Wild", desc "Rule of the Wild");
     - the stances become `zin_wild_clans`, `zin_wild_seclusion`, `zin_wild_freeholds` and `zin_wild_tribes`;
     - drop the `zin_wild_*` entries from `STANCE_RENAME` (they are the keys again) and add `zin_moot_*` to `zin_wild_*` as aliases;
     - `OLD_GROUP_FORM.neutrality` and `OLD_GROUP_TEST.neutrality` (`has_government = wild`), `START_SUPPORT`, `RULES`, `FACTION_NAMES` and `FORM_EMBLEM` move from `moot` to `wild`.
   - Code: `moot` used as a form key goes to `wild` in builder code and data: `has_government`, `ruling_party`, `ideology =`, popularity keys, `'moot'` and `"moot"` values, and drift codes (`focus_arg_codes_shared_a.json`: `wild` 4). Do this by targeted patterns and review every hunk. A whole-word `moot` also names clan moots in prose, focus keys and stance names ("Clan Moot"), and those stay.
   - Design files: in `docs/design/focus`, every `"ideology"` or `"government"` value `moot` becomes `wild`; tranche 4 put all of them there. Run `rename_stances.mjs` over the builder and `--root docs/design` after the alias change. Regenerate `docs/design/countries.csv`.
   - Text: the glossary and tooltip tokens for `neutrality` go back to Wild.
   - Tests and fixtures: `forms.test.mjs`, `focus.test` testland, `focus_shared_a`, `mech_court`, `mech_east`, `economy`, and every suite that 486d7c64c touched.
   - Docs and briefs:
     - flag briefs and `flag_needs` go from `TAG_moot.tga` to `TAG_wild.tga`;
     - the spec gets Wild;
     - the contract register is updated.
   - Messages: tell the build lane and the assets lead the key, and send the world lane the commit id (it re-runs `roster_v2_characters.mjs --chain`).
   - Before landing: no realm with no real government, and no beast realm, may start in Crown or Council; check `countries.csv` for beast and creature realms (answer 386).

## Queued, with reasons

- The temperament attitude table in the defines (AI-weight change: needs the probability audit).
- Stance spirits and the drift engine of the old spec (never built; outside this change).
- Which realms should start in Warhost or Grave beyond today's stances (changes start flags; put to the owner with the flag pages).
