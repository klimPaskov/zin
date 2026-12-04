# Arcanists of the Zhen Hills: Wards for Sale

**Status:** proposed, 27 November 2026; built in the generator (tranche 2, `tools/content/modules/peoples/arcanists.mjs`), not yet applied or run; what the build leaves out is listed in [peoples_systems.md](../../../peoples_systems.md) under Simplifications. Frame: [00_framework.md](00_framework.md). The shared tree `shared_arcanists` (the Kiln and the Gate: craft, standing, Clay Wardens, wards sold) keeps the school; this system is the wards' hold on the realms that buy them. What the arcanists are stays open: no text says it.
**Realms:** 1: Zhen, at the north foot of the Lozo Heights in the Magical Lands.

## The system in a sentence

The arcanists **sell wards against magic** to the realms around them: a warded realm is safe from the world's magic as long as the wards are renewed, and a realm that stops paying finds its wards **unsealed** at the worst time.

## What the realm manages

- **Wards** (a tie `zin_pp_arcanists_ward` on warded realms, 0 to 100, falling each month unless renewed).
- **Clay Wardens** (from the tree, the realm's garrison).

## How it acts

Category **The Wards** (`zin_pp_arcanists`): **Sell a Ward** (target: a realm near magic: the world magic layer's hostile effects on it are lessened (`zin_has_potent_magic` interventions, storms, curses of other systems: the demons' pacts, the covens' cut cords, the moon curse spread there all slowed); ward +40); **Renew** (a warded realm pays again each year); **Unseal** (a ward of a realm that stopped paying: its protection ends at once and the realm learns why); **Lend a Warden** (target: a warded realm at war: a Clay Warden company serves it); **Ward the Hills** (own states: enemy magic and attrition).

Missions: **A Ward Broken** (potent magic breaks a sold ward: 90 days to repair it or lose the buyer's trust).

**Grows by** warded realms that become dependents (a ward of ten years may be paid in land: a hill state ceded), hill states settled. **Quarrels by** unsealed wards. **The age:** quiet; the Last Crowns raise the world's magic; Fifth Age (proposed) **the Warded League**. **AI:** sells to every realm under a magic threat. **Hooks:** `zin_pp_arcanists_ward_open`, `zin_pp_arcanists_warden_open`. **Interface:** wards sold and their strength. Sigil: a clay hand sealed with a word (asset request). **Features:** ties that weaken other systems' effects, units lent, cession by long dependence, special projects in tranche 2.

**Numbers (proposed):** ward +40, -3 a month; a ward halves the spread of other peoples' state values on the warded realm's land.
