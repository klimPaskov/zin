# Gektor rules no country and lives in the Magical Lands (K214): what said otherwise, what changed, what waits

**Disposition (23 November 2026):** implemented in the sources and applied with the build of 5c10136d9 (8781ec09c, 19 November 2026); Gektor's later move to Braghratz follows the novel lane's choice.

Owner, 19 November 2026 (K211, K214): "gektor is not a leader of any country and resides in the magical lands, not in west lands."
Until now the roster made Gektor the ruler of Sempos, a realm of his own culture in the Corogon Highlands of the West Lands, and the lore of the West Lands placed him there.
This page lists every place that said so (the data sources and what each said), what the change of 19 November made of it, and what is left for a decision.
The build outputs (`common/`, `history/`, `localisation/`, `events/`, `interface/`, `portraits/`, `.zin-content.json`) are generated from the sources below and change with the lead's build; they are not edited by hand.

## 1. The realm of Sempos

| Source (key) | Said | Now |
| --- | --- | --- |
| `tools/content/data/world/roster.json` realm `sempos` (`people`, `kind`, `behaviour`, `roots.story`, `sign`) | people `gektor`, kind "Gektor", behaviour T; the story of a hooded stranger who bought the hill and asked where the books were; the sign a black oar-shaped staff with a gold ring | people `men`, no kind, no creature behaviour; Sempos is an olive-growers' hill-town of the Corogon Highlands under a Hill-Reeve chosen by the terrace-holders; the sign is a gold olive branch rising from a grey hill, on dull green |
| `roster.json` realm `corogon` (`storyRole`) | "Home of Gwilid, the forgetful wizard." | "Its highland inns tell tales of Gwilid, the forgetful wizard." |
| `roster.json` realm of the Cold Tarn keepers (`roots.story`) | "as Gektor's hirelings do in the west" | "as hired trappers do in the west" |
| `tools/content/data/world/additions_content.json` row `sempos`; design `tools/content/data/additions_content.json` (`byKey`, `focusTreeByKey`) | kind `lone_powers`, code T, people `gektor`, household, population 5,000, focus tree `shared_lone_powers`, "Gektor rules; his household is whoever he has hired and not yet forgotten." | kind `men`, form `commune`, population 23,000 (the roster's figure), focus tree `shared_west_lands`, government note from the culture. Only this row was edited; see the note on stale generation in section 6 |
| `tools/content/data/world/population_targets.json` `SMP` | people `gektor` | people `men` |
| `tools/content/data/world/heraldry_additions.json` `SMP` (made by `heraldry/additions_designs.mjs --write`) | the staff and ring as device, blazon and brief; design hash 587dd787 | the olive branch and grey hill; design hash 4f119202 (the shipped flag picture still shows the staff, see section 4) |
| `tools/content/data/world/cultures.json` and `tools/content/data/cultures_game.json` `gektor_household` | "Gektor's Household", people `gektor`, "Gektor rules...", spirit "Paid in Local Coin", text "The household of Gektor, sorcerer-chief of Sempos", flag motif eye and staff, icon `ringed_eye` | "Sempos Hill-Folk", people `men`, government of the Hill-Reeve, spirit "The Terrace Wage", text of the hill-folk, flag motif tree, icon `olive_terrace`; the internal id `gektor_household`, the building key `spirit_vault` and the unit-group key `hired_band` stay (internal keys, as K106 kept its ids) |
| `docs/design/world/culture_coverage.json`, `culture_mappings.json` | the same culture text | rewritten from the module (`modules/cultures.mjs`), as the culture test requires |
| `tools/content/data/world/characters/west_lands.json` `SMP` | ruler Gektor of Sempos (title Chus-Mawr), a bark-hooded spirit with a secret; heir Datid the Note-Keeper; Keeper of the Vaults, of the Sealed Jars, Master of the Hired Bands; Herid the Fetcher, Captain of the Book-Fetchers; Ruarorn of the Hill Guard (all about Gektor's notes, hirelings and wage) | ruler Hill-Reeve Taliorn Eskenow of the Upper Terrace (native title Maer-Bryn, born 6749, man of the highlands); the same six ids with offices of the town: Keeper of the Terrace Rolls, of the Granary Vaults, of the Press Jars, Master of the Hill Levies, Captain of the Carters' Guard, Captain of the Hill Guard. Stance `zin_light_council` as Corogon's |
| `tools/content/data/world/portrait_additions.json` ruler `SMP` | the Gektor picture (`additions/gektor/ruler_smp.png`) as the ruler's portrait | the entry is removed; the Hill-Reeve wears a picture of the `western_guilds.men.male` pool (`portrait_pools.json`, added to its characters) as a pending placeholder until his own picture is drawn. A re-run of `art/portrait-additions-table.mjs` would bring the entry back, so that script needs an exclusion for SMP (the file carries another lane's edits and is not touched here) |

## 2. Gektor as a figure

| Source (key) | Said | Now |
| --- | --- | --- |
| `tools/content/data/world/bestiary.json` entry `gektor` | region `west_lands`, habitat "Corogon, [?Sempos?], unplaced" | region `magical_lands`, habitat the Magical Lands (owner, 19 November 2026) |
| `characters/west_lands.json` figure `zin_corogon_gwilid` (Corogon) | the forgetful wizard of the Highlands, met in the guild-towns, one being with Gektor "when he comes down among them" | Gwilid is the name the highland tales give to Gektor; he is a wizard of tales whom no highlander has met; he resides in the Magical Lands; the rule that no player text says the two are one stays |
| `docs/design/focus/shared_lone_powers.json` `kinds` | `devils`, `rokas_people`, `gektor`, `demons` | `gektor` removed (no realm has that people); `tools/content/focus_kinds_a.test.mjs` no longer lists it |
| `docs/lore/references/bestiary.md` 1.27, tables; `magic_and_wizards.md` 3.15, 4.3, the proposals table; `docs/lore/regions/west_lands.md` (Gwilid, Sempos rows, errands, open question) | Gektor at Corogon or Sempos in the West Lands, a circle in the Corogon guild-towns | the Magical Lands; the card's reading (Corogon, "[?Sempos?]") stays quoted as the card's own text |
| vault `Canon Policy.md`, `ZIN Lore Master Compendium.md`, `Peoples of Aoaz.md`; `Names and Retcons.md` (new row); proposed pages `Roots of the New Realms` and `Peoples of the New Realms` | the Gektor line; Sempos as his household and "Gektor's Household" as a people | each Gektor line says: rules no country, resides in the Magical Lands (owner, 19 November 2026); Sempos and its culture are rewritten as above |
| `tools/content/data/chronicle/entries/order.json` | the sorcerer-chief Gektor traps lesser spirits (no place) | unchanged: it names no place |
| `portrait_kinds.json`, `portrait_anatomy.json`, `behaviour.json` (`kindAlias gektor`), `population_targets.json` design shares (`gektor` 0.04) | Gektor as a kind of being | unchanged: Gektor stays a being with a look; no realm has the kind |

## 3. What only makes sense with Gektor as Sempos's ruler (not rewritten; listed with proposals)

1. **The Einar road stop at Nyelakraniel (K137, K142): done, accepted by the lead on 19 November 2026.**
   The road leg `nyelakraniel` (`mech_journey_road.json`, host `magicalForest`, tag MAG) and the events `.222` to `.225` (`events_world_einar_3.json`) now go to the Magical Forest, with Gektor as its guest and nobody's lord; descriptions and tips are rewritten (the `.225` options read "Let him sell to ...").
   Weights are untouched: every `ai`, `hist` and `if` of the four events is identical (checked by script), and no MTTH exists in them.
   Effects changed with the host (for the lead to see, none is a weight): the Sempos-scope blocks are gone. `.222` drive him out: pp -25 and Regard -10 in all (was Sempos -25 pp, Regard -20 for the host, +10 for the forest); `.223` break the stone: pp -25 to the forest (was Sempos -25); buy the stone: the forest still pays 50 pp, the +50 to Sempos has no receiver; `.222` put him to work, `.224` and `.225` keep their numbers (+50, +50, -25, +100) now as the forest's toll or tithe.
   Left as is: the beat pictures, the deed `gektor_rite` and its tidings line (they name no host); `mech_journey_einar.json` still maps the key `sempos` (unused by this leg).
2. **The Lone Powers tree, Sempos branch.** `docs/design/focus/shared_lone_powers.json`: the focuses with `allow_branch` Sempos ( the Unpaid Letter, the Vault of Stones, Strangers Hired by the Errand, Gektor's Errand, the Slate Wiped Clean, the Wage at Last, the spirits `sempos_houses_pay` and `sempos_clean_slate`, the event `the_forgotten_commission`, the AI strategy for Sempos), `decisions_kinds_a/lone_powers.json` (the decisions with `original_tag = SMP`), the focus art subjects.
   Sempos no longer uses this tree (it uses `shared_west_lands`), so the branch is dead content for the other three powers.
   *Proposal:* remove the Sempos branch and its decisions in one pass, and give the Magical Lands a small Gektor encounter chain in its place (Gektor's Errand as an event series of the Magical Forest's neighbours), or keep the best five focuses as the errand decisions of K137.
3. **The Chalgwyn decisions.** `decisions_kinds_a/chalgwyn.json` and `docs/design/focus/shared_chalgwyn.json`: "A factor of Gektor's household still keeps a stall" (`country_exists = SMP`), the opinion modifiers between the keepers and Sempos, "Free the Stones" (claims on Sempos), "A Stone at the Stall".
   *Proposal:* the factors are Gektor's agents anywhere; replace the Sempos conditions by a global flag (`zin_gektor_factors_trade`, set by the Einar chain or the start) and the opinion target by the Magical Forest; drop the claim on Sempos.
4. **The Gektor-household pool pictures.** `portrait_pools.json` pool `gektor_household.men.male` (six pictures, `men_gektor_household_male_1` to `6`, drawn as scribes, keepers and carters of Gektor's hire): they serve the six court characters of Sempos and read as highland townsfolk; kept (K210).
5. **Gektor's own pictures.** `portrait_additions.json` ruler `ruler_smp.png` (removed from the table, file kept) and `pool_gektor_1` to `3` (unworn): kept for the Magical Lands encounters of item 1.

## 4. Art that still shows the old Sempos (art lane, needs the owner's word, K210)

- The flag of Sempos (`art/source/flags/additions/realm-flags-add-SMP.png`) shows the staff and ring; its brief and hash are now the olive branch (section 1).
- The Hill-Reeve's own portrait (placeholder: a western-guilds pool picture).
- The culture's idea icon art for `olive_terrace` (the key is new; no art for either key was found under `gfx/interface/ideas/zin/`).

## 5. Left unchanged on purpose

- Internal ids: the culture `gektor_household`, the pool and sprite names (`GFX_zin_portrait_men_gektor_household_male_n`), the division-name key `ZIN_HOSTS_GEKTOR_HOUSEHOLD` and the graphical-culture key in `warfare_ids.json`, the one-time migration scripts `tools/migrations/additions/peoples.mjs` and `roster_additions.mjs` (the roster is the source now).
  A rename of these keys is a tooling pass of its own (K106 kept its internal ids the same way).
- The earlier planning documents (`docs/plans/**`, `docs/specs/**`, the owner's cards, the Chronicle), which record what was decided then.
- Every build output (section intro).

## 6. Test state (run one file at a time)

Pass with the change: `cultures`, `behaviour`, `population_targets`, `people_names`, `focus_kinds_a`, `focus_shared_a`, `focus_shared_b`, `additions_courts`, `late_characters`, `portrait_drawings`, `ui_portraits`, `forces`, `realm_life`, `tags`, `story_ai`, `canon_prompts`, `text_sweep`, `holdings`.
Failing before and after the change, for reasons outside it:
- `roster` (state assignment file differs from the generator: state names),
- `additions_content` (the generated file is stale at HEAD: the seat of Knorskar would become Kourmur instead of Deelvas on regeneration; the row of Sempos was written by the generator and the Knorskar line restored to HEAD's value, so the file stays one line short of a clean regeneration),
- `assets` (portrait plan: Eilaar's characters unplanned),
- `warfare` (ids file lacks Eilaar),
- `mech_einar_company` (the byname ladder's loc ids).
