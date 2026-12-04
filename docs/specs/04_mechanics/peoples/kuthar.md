# Kuthar (Barrow-Kings): the Barrow-Fields and the Oath-Sworn

**Status:** proposed, 27 November 2026; built in the generator (tranche 2, `tools/content/modules/peoples/kuthar.mjs`), not yet applied or run; what the build leaves out is listed in [peoples_systems.md](../../../peoples_systems.md) under Simplifications. Frame: [00_framework.md](00_framework.md). The shared tree `shared_kuthar` (the Barrow-Court: the Hold of the mound, oaths, kings woken) keeps the court; this system is the barrow-lands' reach. Nothing here says what the dead are to Zol.
**Realms:** 5: Rhavoth (Middle Lands), Knorskar (North Lands), Vorheul (Cold Lands), Naghkrum (Dark Lands), Sterrotumai (Tritons Islands).

## The system in a sentence

A barrow-king is held only inside his **barrow-lands**, so he grows by **raising barrows** where the dead lie thick, and by holding the living descendants of his old realm to **the oaths** their fathers swore.

## What the realm manages

- **Barrow-land** (state value `zin_pp_kuthar_barrow`, 0 to 100): the mounds of a state; the realm's hosts fight at full strength only where it is 50+, faint beyond (a malus outside).
- **The Oath-sworn** (a tie `zin_pp_kuthar_oath` on living realms of men whose land was the king's realm in life).

## How it acts

Category **The Barrow-Fields** (`zin_pp_kuthar`): **Raise a Barrow** (state target: own or a neighbouring state where a great battle was fought or a realm fell: barrow +30); **Claim the Field of the Dead** (a foreign state at barrow 70+: the dead claim their field: `zin_pp_cede_offer` (living owners rarely hold a barrow-field gladly) or a border war in which the king's host fights at full strength); **Call the Oath** (target: an oath-sworn realm: send men or silver (a tie paid), or break the oath (a cause, and its states nearest the barrows feel the barrows' chill: resistance)); **Bind an Heir** (target: a living realm of the king's old blood in a succession crisis: the dead king's oath binds the heir: a subject of the barrow-court).

Missions: **The Mound Opened** (a living realm digs a barrow for its grave-goods: 90 days to answer or lose its barrow-land).

**Grows by** barrows raised on old battlefields and their fields claimed, oaths that bind living crowns, heirs bound in crisis. **Quarrels by** oaths called and broken, grave-robbing, the barrows' chill. **The age:** slow; the Last Crowns raise barrows on every great field near the realms; Fifth Age (proposed) **the Old Realm Restored**: a barrow-king whose oath-sworn hold all of his old land may sit once more as king of it (a formable over the living). **AI:** raises barrows on fields beside its land, calls the oath when at war. **Hooks:** `zin_pp_kuthar_barrow_state`, `zin_pp_kuthar_oath_add`, `zin_pp_kuthar_field_open`. **Interface:** barrow-lands and the oath-sworn. Sigil: a grave-mound under an old crown (asset request). **Features:** a combat strength bound to state values, oath ties, subjects through succession crises (realm life), border wars, a formable.

**Numbers (proposed):** barrow +30 a raising; full strength at 50; claim at 70; outside barrow-land -25% attack and defence.
