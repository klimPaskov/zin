# Aenor's fall: what T4 leaves for T5, the great moot (handoff to the Einar lane)

**From:** the Aenor's-fall lane, 14 November 2026, on the lead's request. T5 (plan section C, *Einar: trust, the sword, and one moot*; the moot at the Moot Tree in Selen, K143) belongs to the Einar lane, which owns `mech_einar.mjs`. This note lists what T1 to T4 built that the moot reads or undoes. Nothing here is a design decision for T5. Mechanic doc: `docs/aenor_fall.md`.

## Allegiances

- **Where they live:** `zin_fall_side` on each realm of men of the Oath and on Aenor, kept by `zin_fall_set_side` (scripted effect, argument `zin_arg_side`). The effect keeps the counts `global.zin_fall_count_<n>` and the allegiance spirit in step.
- **The five sides:**
  - 1 Crown (*Sworn to Parim*);
  - 2 Unsworn;
  - 3 Claimant (the Pretender of Arcedor and the Marcher Captains);
  - 4 Lamp (*Under the Lamp*);
  - 5 Heir, reserved. Its row in `tools/content/data/mech_aenor.json` `fall.sides` still says `"later": "T5"` and has no spirit; give it `mods` there and the spirit appears.
- **Lamp to Heir** ("the lamps go out", plan section B): once the veil has fallen and Einar's Regard with a Lamp realm is 50 or more, call `zin_fall_set_side` with `zin_arg_side = 5` on it. The Lamp's pledge is the country flag `zin_lamp_pledged`; clear it when the realm leaves the Lamp.

## The temples to reopen

- **The turning:** `zin_light_turn_temples` (`lib/mech_afrit_light.mjs`) gives a kneeling realm the Deliverer's faith and does three things:
  - keeps the old faith's number in the country variable `zin_fall_old_faith` (the `id` of `tools/content/data/cultures_game.json` `faiths`);
  - sets the country flag `zin_temples_turned`;
  - costs 5% stability, or 10% from a faith of the Twelve.
- **At Parim:** when the court knelt, Parim's state carries the state flag `zin_temples_turned`.
- **The reopening is not built.** A turn-back would mirror `zin_light_turn_temples`:
  - clear `zin_faith_deliverer` (its flag and spirit);
  - for the faith whose id equals `zin_fall_old_faith`, set its flag `zin_faith_<key>`, its spirit (when the faith has one) and `zin_faith_id`;
  - clear `zin_temples_turned` and `zin_fall_old_faith`.

  Generate it from `cultures_game.json` the same way, one `if` per faith; no country loop is needed.

## The Kingdom of Light and its Sworn Realms

- **The proclamation:** global flag `zin_kingdom_of_light`, set by `zin_light_proclaim`. The hub (the Worshipdom) wears the cosmetic `zin_kingdom_of_light`.
  - `zin_light_from_parim` is set when the court knelt and the hub annexed Aenor.
  - Otherwise the Kingdom rules from Lenlakron and the Aenor rump stands.
- **Sworn Realms:** every pledged realm of men becomes a subject of the hub under `zin_autonomy_sworn_realm` (`tools/content/data/diplomacy_subjects.json`), at the proclamation or at once if it kneels later. The plan's moot invites no Kingdom subject, so a Sworn Realm must first be freed: the veil falling, the Kingdom losing, or the sword.

## The regency and Aenor after the flight

- **The release:** at the flight east (`zin_afrit_flee_east`, beat B25), `zin_light_release_aenor` releases Aenor from the hub when the court had knelt. It sets ruling camp 5 (the Captains' Regency, leader `zin_aenor_captains_regency`) and the country flag `zin_light_released`, and fires `zin_afrit.64` *The Captains Hold Parim*.
- **Calling the Heir:** the regency swearing at the moot is the plan's *Call the Heir* (T6 builds the focus in the Aenor tree; the swearing itself is the moot's).

## Other state the moot may read

- **Claimants:** country flag `zin_fall_claimant` (the Pretender, the Marcher Captains). The Captains' country is the global event target `zin_fall_captains`; global counter `global.zin_fall_breakaways`.
- **Old grudges:** `global.zin_fall_grudge_wars`, `global.zin_fall_grudge_heat_<pair>`, and the flags `zin_fall_grudge_active_<pair>` / `zin_fall_grudge_war_<pair>`. A grudge winner that took a sworn crown's land is one of the plan's sword targets.
- **The old line:** `zin_lost_cause_old_line`. At `zin_einar_returned`, the fall's tick adds band 8, the Turned Cloaks, once (`zin_fall_old_line_joined`).
- **The mutual silence:** `global.zin_afrit_pact_debt`, `zin_light_name_spoken` (the Nether speaks 90 days later; the veil falls to 0).
- **Event ids in use:** `zin_fall` 2 to 7, 10 to 13 and 20 to 25; `zin_afrit` 63 to 66.
