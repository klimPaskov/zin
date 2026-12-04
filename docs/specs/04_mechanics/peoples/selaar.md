# Ossaruun (Selaar): the Rut and the Herd-Peace

**Status:** proposed, 27 November 2026; built in the generator (tranche 2, `tools/content/modules/peoples/selaar.mjs`), not yet applied or run; what the build leaves out is listed in [peoples_systems.md](../../../peoples_systems.md) under Simplifications. Frame: [00_framework.md](00_framework.md). The shared tree `shared_selaar` (the Moot and the Shed) keeps the moot; this system is the herds' range and the rut's wars.
**Realms:** 4: Dransel (North Lands), Saenntarv (Cold Lands), Mishaleth (Magical Lands), Tathai (Tritons Islands).

## The system in a sentence

For most of the year the bone-thickets keep the **herd-peace** and their deer graze far into the neighbours' woods; in the **rut** their bone grows edged, they fight each other for the widest crown and anyone in their forests, and the land changes hands.

## What the realm manages

- **Herd range** (state value `zin_pp_selaar_range`, 0 to 100) on forest states beside the realm: the herds graze there.
- **Crown** (`zin_pp_selaar_crown`, 0 to 100): the ruler's shed crown, the standing at the moot.

## How it acts

Category **Rut and Peace** (`zin_pp_selaar`), on a yearly clock: the rut is the autumn quarter (a global flag the module sets by the month), the herd-peace the rest. In the herd-peace: **Graze Outward** (state target: range +20); **Keep the Herd-Peace** (target: a neighbour: a peace for the year, trade); **Claim the Grazing** (range 80 for two years: `zin_pp_cede_offer`). In the rut: **Rut-Duel** (target: another Ossaruun realm: the crowns fight; the winner's crown +20, the loser becomes its herd (a subject) or pays a state); **The Rut Runs Wild** (state target: a neighbour's state in range: `start_border_war` with the rut's attack bonus; only in the rut); every realm's divisions in Ossaruun forests in the rut suffer attacks (attrition).

Missions: **The Crown Is Shed** (the ruler's crown falls below 30 at the rut's end: 60 days to win a duel or yield the moot).

**Grows by** grazing claims ceded, rut border wars, rut-duels making herds of rivals. **Quarrels by** the rut, duels, peace kept or broken. **The age:** yearly; the Last Crowns: armies in the forests in the rut regret it; Fifth Age (proposed) **the Great Herd**, one crown over every herd. **AI:** grazes in peace, duels when its crown is higher, runs wild only against weak neighbours. **Hooks:** `zin_pp_selaar_range_state`, `zin_pp_selaar_add_crown`, `zin_pp_selaar_rut_open`. **Interface:** the season, the crown, the range. Sigil: a shed antler-crown of bone (asset request). **Features:** a seasonal clock, seasonal border wars, duels making subjects, foreign state values.

**Numbers (proposed):** rut 90 days a year; graze +20; claim after two years at 80; rut attack +20%.
