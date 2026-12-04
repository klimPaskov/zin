# T5 handoff: Einar's uniting, the Oak Oath

Built by the Einar lane on 15 November 2026, in commit e30d65bb9 (code, data, events and tests). The docs and this handoff are in the commit after it. Status: **proposed** (working labels). Design: `t5_design.md`. Player description: `docs/aenor_fall.md`, section "Einar's uniting: the Oak Oath (T5)".

## What is built

- **Code:** `tools/content/modules/mech_einar_moot.mjs`, called from `build.mjs` after the hunt.
- **Data:** `tools/content/data/mech_oak_oath.json`: constants, keeper, allies, witnesses, the Lamp's hub, loc.
- **Generated files:** `common/script_constants/zin_oak.txt`, `common/scripted_effects/zin_oak.txt`, `common/scripted_triggers/zin_oak.txt`, `common/decisions/zin_oak.txt` (*By the Sword*, category `zin_einar_host`), `common/dynamic_modifiers/zin_oak.txt` (*The Crowns Together*), `common/on_actions/zin_oak.txt` (`on_capitulation`) and `localisation/english/zin_oak_l_english.yml`.
- **Events:** `zin_einar.242` to `.246` in `tools/content/data/events_world_einar_3.json`. The event range 230 to 249 belongs to the Einar lane.
- **Hooks in other files:**
  - `zin_einar_enter_9` calls `zin_oak_schedule` (`mech_einar_scripts.mjs`; the dependency is declared).
  - `zin_aenor_crown_einar` sends `zin_aenor.402` to every `zin_oak_oath_sworn` realm (`lib/mech_aenor_script.mjs`, one line).
  - The allegiance side 5 *For the Heir* gains its modifiers in `mech_aenor.json` `fall.sides` (stability +3%, war support +5%). The fall builder therefore writes `zin_fall_side_heir`.

## The plan's acceptance and where it stands

- **"The moot at 1757.5 has two thirds or more sworn".** Partly evidenced: under the plausible rule, a realm with Regard 30 or more swears with 0.75, and 0.79 if it promised spears; under Historical, swearing is certain at Regard 25 or more. Whether two thirds of the realms of men reach that Regard is the journey's business and needs a run.
- **"Turned temples reopen in the sworn realms".** Done: `zin_oak_reopen_temples` restores the faith from `zin_fall_old_faith` (flag, spirit, `zin_faith_id`) and clears the Deliverer's.
- **"The coronation seats the sworn crowns".** Done: `.402` reaches them, and its charter logic seats them.
- **"With 3 or more forced kneelers, the Lamp War starts".** Offered, not forced:
  - `.246` comes to the Host when `global.zin_fall_count_4` is 3 or more and 3 or more crowns are sworn.
  - "Ride against the Lamp" is the historical choice, chosen with 0.75 under the plausible rule.
  - The war is the Host's against the Worshipdom's tag, with a puppet war goal.

## Weights: the auditor's baseline (no patch needed)

The snapshots and their hashes are in `fixtures/t5/`. Every run declares `scope.has_game_rule: false`, which resolves to the plausible rule, not diverged. This is the known tool gap, so the Historical case is a reading of the source.

| Scenario | Result | Analysis |
| --- | --- | --- |
| S20, `.243` at Regard 10 | swear 0.20, witnesses 0.20, refuse 0.60 | `probability-40d608d57b9d49ab1187d53d` |
| S20, `.243` at Regard 30 and 60 | swear 0.75, witnesses 0.125, refuse 0.125 | `probability-20de81ed559f47bf125d93f2` |
| S20, `.243` at Regard 30, sworn spears | swear 0.79 | same |
| S21, `.244` at Regard 10 and 60 | stand beside 0.75 and 0.857 | `probability-afa47b284516e61ff2eb050d` |
| S22, `.246` | ride against the Lamp 0.75 | `probability-ccbf158569642c70f9e714dd` |
| S23, *By the Sword* | unresolved: the tool cannot bind FROM; static reading 5, or 15 against a Lamp realm | `probability-120c99cdaf722730a9b0b5cf` |

## Open, simplified or left to later tranches

- **Not built:** the Oak-Sworn as an order (units, characters, events), the *One Oak, Many Crowns* achievement, the Oak Oath super-event, and the event pictures. The interim pictures are `generic_peace`, `concord_council`, `grey_ford_truce`, `houses` and `generic_war`. The decision icon `GFX_decision_generic_military` is vanilla and pending.
- **Charter:** a sword target becomes a chartered member at capitulation (white peace, puppet, autonomy). A peace conference that ends the war first is left to the engine; the on_action covers only capitulation.
- **The Lamp War's target** is the Worshipdom's tag, because the Lamp's hub is saved only within T4's own event chain. If the Kingdom of Light is proclaimed by another tag, the war needs that tag.
- **The tool gaps** for the tools owner: the game rule reads as one boolean, and FROM cannot be bound for targeted decisions.
- **Not checked in game:** none of T5 has been seen in a run yet.
- **Outside T5:** one events-mechanics test (SL-18) fails on `docs/design/focus/aenor.json`, which is T6's focus file.
