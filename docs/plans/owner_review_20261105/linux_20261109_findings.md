# Linux window of 9 November 2026 (lead): findings

Build of c9e5787b in a clean worktree, applied and committed as 7f95816c (plan: 170 written, 0 deleted). Captures stay in the lead's scratchpad.

## What works

- The Golden Court of Parim renders beside Parim: the long gilded hall and the golden-domed House of the First Light, seated in the town without visible overhang. The three landmark error lines of the previous window (two one-sample idle clips, the spawn point without an entity) are gone.
- The Castle of Yeldenne was not found by camera (panning is not precise enough); it shares the palace's module, entity pattern and position rows, and logs no error.
- The technology folders open on their first technologies beside the age column (Arms and Armour: Hedge-Fighting, Iron-Shod Spears, Hunting Bows), and small items show their names (3c87cab8). Long names are cut off ("Touch-Hole Hand-G...").
- The political screen shows the ruler's painted portrait (the Golden King).

## Errors: 257 lines in `error.log`

1. **The kind trees name the tags of the roster additions** (SMP, MLM, DNR, SEB, KHB, ILA, VNG, ATS, ASH, DRN, MUD, BUD, GHU, ZAA, SHH, SRR, ISM, LMK, HOT, NUH, MGG, HLL, VST and more): `original_tag = KHB` in a tree's binding and AI, `country_exists = LMK` with `target = LMK` in scripted effects. Binding a shared tree to its realms by tag is the vanilla pattern, and the kind modules bind the additions on purpose so that nothing changes when a realm moves in (`focus_kinds_b.mjs` header). The tags are not declared until their realms move from `additions` to `realms`, so every use is "Malformed token" or "Unknown effect-type" until then. Disposition: no change to the trees; the errors end with the move of the additions, which the lead does with the M11 write (all 139 have flags, accepted portraits, trees and the W5 content).
2. **`is_at_war` is not a trigger** (use `has_war`), and one "Not a valid compare token in trigger '='", both in `common/decisions/zin_kinds_b.txt`. Fixed in the sources: Ulazek's two AI modifiers read `has_war = yes`, and Zhavesh's *Offer at the Cold Hearth* asks `has_manpower > 1999` (vanilla compares `has_manpower` only with `<` and `>`). The set B test, missing from the suite, is registered in `tools/package.json`.
3. **23 lines "<token> - is not in the tag list"** with no file named (`role`, `upgrade_prio`, `infantry`, braces), with "AI template database entry 'zin_ai_the_dead_infantry' (and `_garrison`) is missing a specified role". The dead's realms (Kuthar, Nyelith, Zhavesh) all wait in `additions`, so their AI template entries had an empty `available_for`, and the engine read the entries' next tokens as tags. Fixed in `modules/forces.mjs`: a people with no realm in the country table gets no entry until one moves in; the forces test checks that no list is empty.
4. The exempt `ai_decryption_scorer` FRA and POL lines (3).

## Distinct messages by file

### common/scorers/country/ai_decryption_scorer.txt (3)
- 1x Invalid trigger 'FRA' in common/scorers/country/ai_decryption_scorer.txt line N
- 1x Invalid trigger 'POL' in common/scorers/country/ai_decryption_scorer.txt line N
- 1x Error: "Unknown trigger-type: FRA, line N / Unknown trigger-type: POL, line N" in file: "common/scorers/country/ai_decryption_scorer.txt" line N
### common/decisions/zin_kinds_a.txt (8)
- 2x Error: "Malformed token: SMP, line N" in file: "common/decisions/zin_kinds_a.txt" line N
- 2x Invalid effect 'SMP' in common/decisions/zin_kinds_a.txt line N
- 2x Error: "Unknown effect-type: SMP, line N" in file: "common/decisions/zin_kinds_a.txt" line N
- 1x Invalid effect 'MLM' in common/decisions/zin_kinds_a.txt line N
- 1x Error: "Unknown effect-type: MLM, line N" in file: "common/decisions/zin_kinds_a.txt" line N
### common/decisions/zin_kinds_b.txt (7)
- 2x Error: "Malformed token: DNR, line N" in file: "common/decisions/zin_kinds_b.txt" line N
- 2x Invalid trigger 'is_at_war' in common/decisions/zin_kinds_b.txt line N
- 2x Error: "Unknown trigger-type: is_at_war, line N" in file: "common/decisions/zin_kinds_b.txt" line N
- 1x Not a valid compare token in trigger '=' from common/decisions/zin_kinds_b.txt line N
### common/national_focus/zin_shared_arcanists.txt (3)
- 3x Error: "Malformed token: ILA, line N" in file: "common/national_focus/zin_shared_arcanists.txt" line N
### common/national_focus/zin_shared_baazir.txt (16)
- 2x Invalid effect 'SEB' in common/national_focus/zin_shared_baazir.txt line N
- 2x Error: "Unknown effect-type: SEB, line N" in file: "common/national_focus/zin_shared_baazir.txt" line N
- 2x Invalid effect 'KHB' in common/national_focus/zin_shared_baazir.txt line N
- 2x Error: "Unknown effect-type: KHB, line N" in file: "common/national_focus/zin_shared_baazir.txt" line N
- 4x Error: "Malformed token: SEB, line N" in file: "common/national_focus/zin_shared_baazir.txt" line N
- 4x Error: "Malformed token: KHB, line N" in file: "common/national_focus/zin_shared_baazir.txt" line N
### common/national_focus/zin_shared_chalgwyn.txt (3)
- 1x Invalid effect 'SMP' in common/national_focus/zin_shared_chalgwyn.txt line N
- 1x Error: "Unknown effect-type: SMP, line N / Malformed token: SMP, line N" in file: "common/national_focus/zin_shared_chalgwyn.txt" line N
- 1x Error: "Malformed token: SMP, line N" in file: "common/national_focus/zin_shared_chalgwyn.txt" line N
### common/national_focus/zin_shared_hoolshiin.txt (6)
- 1x Invalid effect 'VNG' in common/national_focus/zin_shared_hoolshiin.txt line N
- 1x Error: "Unknown effect-type: VNG, line N" in file: "common/national_focus/zin_shared_hoolshiin.txt" line N
- 1x Invalid effect 'ATS' in common/national_focus/zin_shared_hoolshiin.txt line N
- 1x Error: "Unknown effect-type: ATS, line N" in file: "common/national_focus/zin_shared_hoolshiin.txt" line N
- 1x Invalid effect 'ASH' in common/national_focus/zin_shared_hoolshiin.txt line N
- 1x Error: "Unknown effect-type: ASH, line N" in file: "common/national_focus/zin_shared_hoolshiin.txt" line N
### common/national_focus/zin_shared_iselwen.txt (8)
- 2x Invalid effect 'DRN' in common/national_focus/zin_shared_iselwen.txt line N
- 2x Error: "Unknown effect-type: DRN, line N" in file: "common/national_focus/zin_shared_iselwen.txt" line N
- 2x Invalid effect 'MUD' in common/national_focus/zin_shared_iselwen.txt line N
- 2x Error: "Unknown effect-type: MUD, line N" in file: "common/national_focus/zin_shared_iselwen.txt" line N
### common/national_focus/zin_shared_nurioth.txt (56)
- 2x Error: "Malformed token: DNR, line N" in file: "common/national_focus/zin_shared_nurioth.txt" line N
- 3x Invalid effect 'BUD' in common/national_focus/zin_shared_nurioth.txt line N
- 3x Error: "Unknown effect-type: BUD, line N" in file: "common/national_focus/zin_shared_nurioth.txt" line N
- 3x Invalid effect 'GHU' in common/national_focus/zin_shared_nurioth.txt line N
- 3x Error: "Unknown effect-type: GHU, line N" in file: "common/national_focus/zin_shared_nurioth.txt" line N
- 3x Invalid effect 'ZAA' in common/national_focus/zin_shared_nurioth.txt line N
### common/national_focus/zin_shared_taxum.txt (2)
- 1x Invalid effect 'SRR' in common/national_focus/zin_shared_taxum.txt line N
- 1x Error: "Unknown effect-type: SRR, line N" in file: "common/national_focus/zin_shared_taxum.txt" line N
### common/national_focus/zin_shared_venkir.txt (7)
- 1x Invalid effect 'ISM' in common/national_focus/zin_shared_venkir.txt line N
- 1x Error: "Unknown effect-type: ISM, line N" in file: "common/national_focus/zin_shared_venkir.txt" line N
- 5x Error: "Malformed token: ISM, line N" in file: "common/national_focus/zin_shared_venkir.txt" line N
### common/national_focus/zin_shared_warrens.txt (3)
- 3x Error: "Malformed token: MLM, line N" in file: "common/national_focus/zin_shared_warrens.txt" line N
### common/ai_strategy/zin_shared_baazir.txt (5)
- 3x Error: "Malformed token: SEB, line N" in file: "common/ai_strategy/zin_shared_baazir.txt" line N
- 2x Error: "Malformed token: KHB, line N" in file: "common/ai_strategy/zin_shared_baazir.txt" line N
### common/ai_strategy/zin_shared_hoolshiin.txt (6)
- 2x Error: "Malformed token: VNG, line N" in file: "common/ai_strategy/zin_shared_hoolshiin.txt" line N
- 2x Error: "Malformed token: ATS, line N" in file: "common/ai_strategy/zin_shared_hoolshiin.txt" line N
- 2x Error: "Malformed token: ASH, line N" in file: "common/ai_strategy/zin_shared_hoolshiin.txt" line N
### common/ai_strategy/zin_shared_iselwen.txt (1)
- 1x Error: "Malformed token: MUD, line N" in file: "common/ai_strategy/zin_shared_iselwen.txt" line N
### common/ai_strategy/zin_shared_nurioth.txt (3)
- 1x Error: "Malformed token: SHH, line N" in file: "common/ai_strategy/zin_shared_nurioth.txt" line N
- 1x Error: "Malformed token: GHU, line N" in file: "common/ai_strategy/zin_shared_nurioth.txt" line N
- 1x Error: "Malformed token: ZAA, line N" in file: "common/ai_strategy/zin_shared_nurioth.txt" line N
### common/ai_strategy/zin_shared_nuurlen.txt (2)
- 1x Error: "Malformed token: NGI, line N" in file: "common/ai_strategy/zin_shared_nuurlen.txt" line N
- 1x Error: "Malformed token: NUR, line N" in file: "common/ai_strategy/zin_shared_nuurlen.txt" line N
### common/ai_strategy/zin_shared_warrens.txt (1)
- 1x Error: "Malformed token: MLM, line N" in file: "common/ai_strategy/zin_shared_warrens.txt" line N
### (no file named) (23)
- 2x } - is not in the tag list
- 2x role - is not in the tag list
- 6x = - is not in the tag list
- 1x infantry - is not in the tag list
- 2x upgrade_prio - is not in the tag list
- 2x { - is not in the tag list
### common/ai_templates/zin_ai_templates.txt:1040 (1)
- 1x common/ai_templates/zin_ai_templates.txt:1040 AI template database entry 'zin_ai_the_dead_infantry' is missing a specified role.
### common/ai_templates/zin_ai_templates.txt:1064 (1)
- 1x common/ai_templates/zin_ai_templates.txt:1064 AI template database entry 'zin_ai_the_dead_garrison' is missing a specified role.
### common/scripted_effects/zin_shared_troll_lands.txt (60)
- 12x Error: "Malformed token: LMK, line N" in file: "common/scripted_effects/zin_shared_troll_lands.txt" line N
- 12x Error: "Malformed token: HOT, line N" in file: "common/scripted_effects/zin_shared_troll_lands.txt" line N
- 12x Error: "Malformed token: NUH, line N" in file: "common/scripted_effects/zin_shared_troll_lands.txt" line N
- 4x Error: "Malformed token: MGG, line N" in file: "common/scripted_effects/zin_shared_troll_lands.txt" line N
- 4x Error: "Malformed token: HLL, line N" in file: "common/scripted_effects/zin_shared_troll_lands.txt" line N
- 4x Error: "Malformed token: VST, line N" in file: "common/scripted_effects/zin_shared_troll_lands.txt" line N
### events/zin_shared_baazir.txt (20)
- 10x Error: "Malformed token: SEB, line N" in file: "events/zin_shared_baazir.txt" line N
- 10x Error: "Malformed token: KHB, line N" in file: "events/zin_shared_baazir.txt" line N
### events/zin_shared_chalgwyn.txt (6)
- 6x Error: "Malformed token: SMP, line N" in file: "events/zin_shared_chalgwyn.txt" line N
### events/zin_shared_nurioth.txt (4)
- 4x Error: "Malformed token: DNR, line N" in file: "events/zin_shared_nurioth.txt" line N
