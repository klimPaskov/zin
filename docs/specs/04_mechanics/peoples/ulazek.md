# Ulazek (Bog Covens): the Cords of the Neighbourhood

**Status:** proposed, 27 November 2026; built in the generator (tranche 2, `tools/content/modules/peoples/ulazek.mjs`), not yet applied or run; what the build leaves out is listed in [peoples_systems.md](../../../peoples_systems.md) under Simplifications. Frame: [00_framework.md](00_framework.md). The shared tree `shared_ulazek` (the Cord-Reckoning: cords owed and the bog's hunger) keeps the home covens' count; this system ties the covens to the realms around them.
**Realms:** 4: Etzurrin (Middle Lands), Morwelc (West Lands), Mosgul (Dark Lands), Austoklevo (Tritons Islands).

## The system in a sentence

The covens knot a **cord** for every household they serve, in every realm that buys their cures; a realm full of cords owes the covens more than it says, a **cut cord** is a curse, and when the covens **meet** the whole fen-country moves as one.

## What the realm manages

- **Cords** (a tie `zin_pp_ulazek_cords` on neighbouring realms, 0 to 100): the covens' hold on that realm's households.
- **The Meeting** (a people-wide flag and count): when the bog demands, the four covens meet.

## How it acts

Category **The Cords** (`zin_pp_ulazek`): **Knot a Cord** (target: a neighbour: a cure, a birth, a harvest charm sold: cords +10, the target's stability up a little for a year); **Ask What Is Owed** (cords 50+: the realm pays in silver, men or a fen state, or refuses); **Cut a Cord** (target: a realm that refused or wronged a coven: a curse, a timed idea of misfortune (stability, war support and a plague of the herds), cords -30); **Bind by the Cords** (cords 90: the realm's households are the covens' in all but name: a tributary, and its ruler's successor needs the covens' blessing); **Call the Meeting** (once a decade, or when a coven is attacked: the four coven realms form a league for five years).

Missions: **A Cord Burned** (a realm burns the covens' cords, a witch-hunt: 90 days to answer with curses or a border war, or lose the cords there).

**Grows by** cords that become tributes and fen states, the Meeting's league. **Quarrels by** cut cords and curses, witch-hunts. **The age:** cords; the Last Crowns: cures are wanted, curses feared; Fifth Age (proposed) **the Mothers' Charter**: realms bound by the cords for a generation may swear to the covens openly. **AI:** knots cords with its weakest neighbours, cuts them on refusal. **Hooks:** `zin_pp_ulazek_cords_add`, `zin_pp_ulazek_meeting_open`. **Interface:** cords by realm. Sigil: a knotted cord over a black pool (asset request). **Features:** curse ideas, tie-based tributaries, succession blessing (realm life), a league.

**Numbers (proposed):** cord +10 a knot; ask at 50; bind at 90; curse 365 days.
