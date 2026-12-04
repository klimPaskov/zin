# Men: Courts and Fealty

**Status:** proposed, 27 November 2026; built in the generator (tranche 1, `tools/content/modules/peoples/men.mjs`), not yet applied or run; what the build leaves out is listed in [peoples_systems.md](../../../peoples_systems.md) under Simplifications. Frame: [00_framework.md](00_framework.md).
**Realms:** 110, in every land except the Ember Lands' heart: the Aenoran crowns of the lake, the vale and march folk, the free crowns of the north, the sea kings of Lerendor, the winter crown of Coldor, the western guilds and clans, the caravan princes and river kings of the East, the steppe riders, the chart islanders and corsairs, the island peoples of the south, and the freeholds at the Ember Lands' edge.

## Lore basis

- **Established:** men are mortal Common Folk, many and short-lived; men had many tongues before Aen and kept many cultures (Peoples of Aoaz, FRAME rule 7). The Middle Kingdom peoples, Dondor Brutes, Noris camel warriors, Gunwyn clans, Girdon wardens, Buldor companies, Aenor Isle houses and Goodin Sunfolk are named. Aenor's Oath of Parim binds its chartered dominions (the Aenor court mechanic). No ordinary men live in the Ember Lands; only corrupted men and men who are no longer men (answer 272).
- **Proposed:** everything below.

## The system in a sentence

A realm of men is a crown and the lords who hold its land for it: the crown keeps their **fealty**, swears or takes **homage** between crowns, marries for claims, sends march lords to nibble at a weak border, and when fealty breaks the lords take their land and go.

## What the realm manages

- **Fealty** (`zin_pp_men_fealty`, 0 to 100, start 60, 40 for a realm in disorder): how well the lords of the realm keep faith with the crown. It rises with stability, a won war, a crowned heir, feasts and grants; it falls with a lost war, debt, a regency, a disputed crown (realm life), heavy conscription and states given to march lords. Above 70 the lords answer every call (more manpower and faster mobilisation); below 30 they hold back; below 15 the **Lords' Revolt** mission begins.
- **Lordships** (state flag `zin_pp_men_lordship`): states the crown has granted to a named lord. A lordship pays (more factories' output, less resistance) and raises fealty, but its lord may take it with him when fealty breaks.

## How it acts

Category **The Crown and the Lords** (`zin_pp_men`):

- **Grant a Lordship** (state target, own core): the state becomes a lordship; a lord is named (a general with the trait `zin_pp_lord_of_<culture>`); fealty +8.
- **Call the Banners** (fealty 50+): 20 fealty for a timed spirit of mobilisation and manpower.
- **Hold a Great Court** (cost: political power; once a year): fealty +15, a chance of a match offered by a neighbouring house (realm life's Seek a Match, from their side).
- **Swear Homage** (target: a stronger realm of men that shares a border or a faith): the realm becomes its tributary (`zin_pp_men_homage` tie) and keeps its crown; the liege guarantees it and owes it aid. A tributary of long standing (five years) may be offered the **Crown's Protection**: a subject of the diplomacy spec's chartered type.
- **Demand Homage** (target: a weaker neighbour of men, the realm's opinion and strength ratio high): an event at the target: swear (tributary), refuse (a cause for the demander), or seek a protector (a guarantee request to the target's strongest friend).
- **Send a March Lord** (target: a border state of a weaker realm the crown claims): `start_border_war` over that one state by the march lord's men; the crown does not go to war. On a win the state is taken and becomes a lordship of the march lord; on a loss fealty -10.
- **Press a Claim of Blood** (open when a match of realm life has lasted five years and the kin's crown is in crisis or without an heir): a claim on the kin's capital state, or the kin's crown itself through realm life's way 3.
- **Pay the Lords** (in debt or fealty low): silver (political power and factories' output for a time) for fealty.

Missions:

- **The Lords' Revolt** (fealty below 15; 120 days): win back 25 fealty by grants, courts or pay, or the richest lordship and one of its neighbours rise (`start_civil_war` of the realm's own stance with that land, or the lordship's release as a free realm where the S12 tag budget allows), and fealty is reset to 40.
- **A Lord Too Mighty** (a lordship's lord has won a border war; 180 days): bind him with a match (fealty +10) or strip him (the lordship ends, fealty -15, a chance of the revolt).

Events (`zin_pp_men`): the lord's petition, the feud of two lords (pick one: fealty from one, the other's land poorer), a bastard's claim, the tournament, the debt of the crown, the harvest dues, the homage sworn, the homage refused, the march lord's victory, the march lord's defeat.

## How it grows

1. **March lords** take one border state at a time by border war, without the crown's war.
2. **Homage** binds weaker crowns as tributaries, then as protected subjects.
3. **Claims of blood** from realm life's matches, pressed when a kin crown falls into crisis.
4. **Settling wild land** (decision **Charter a Settlement** on a wild state beside the realm): a lordship of settlers, slow and cheap.
5. **The Lords' Revolt** works the other way: a realm that neglects its lords loses land to them, so the map of men breaks and mends.

## How it quarrels

Feuds of lords, homage refused, march lords' border wars, the blood-price after a march war (the loser may pay silver to end it), claims of blood, revolts.

## Culture variants

The core above is the **crowns** (the Aenoran, vale and march folk, the north's free crowns, the western guilds, Coldor, the East's princes and river kings, the island crowns). Four cultures play it their own way; their decisions replace the march lord and the Great Court:

- **Clans** (Gunwyn's clans, the ice clans, the reindeer clans, the redbark tribes, the Dondor Brutes): fealty is **kin-strength**; lordships are **clan holds**; the Great Court is the **clan moot**, which may elect another chief (realm life's elective custom); the march lord becomes the **blood-feud**: a feud with a neighbouring clan realm that ends in a blood-price (silver or a hostage) or in a border war.
- **Riders** (Konori, Hunhun, Noris): the march lord becomes **the Ride**: a raid by land (`zin_pp_raid_state`) for herds and silver, and **Tribute of the Saddle**: a settled neighbour that pays is not raided (a tie that grows into tributary status).
- **Sea houses** (the chart islanders, the corsair lords, the Vindael seafarers, the southern islanders, the quay folk): the march lord becomes **Letters of Marque**: a raid by sea on a coastal state, and **the Prize Court**: captured ships and cargo make silver; homage between sea houses is a **sea-league** (a faction of the house's own).
- **The Branded** (the freeholds at the Ember Lands' edge): fealty is **the Brand**, the hold of a pact on the realm's men: it gives strength and costs men's nature; past 70 the realm's people may change (an event: men who are no longer men, a cosmetic tag), past 90 a demon realm may claim it as a thrall (the demons' pacts).
- **Companies** (Buldor): fealty is **the Book of Contracts**; the realm hires out its companies (expeditionary forces sent for silver) instead of sending march lords.

## The age

- **Seeming peace:** fealty, lordships, homage and matches; march lords' border wars between minor crowns.
- **The Last Crowns:** fealty strains (every month at war -1, more when losing); a crown that wins grants more lordships; homage is called: a liege at war may call its tributaries, and a tributary that refuses breaks the tie.
- **Fifth Age:** the broken crowns of the Middle Lands (FRAME: Aenor breaks into many realms) fight **the Crown's Inheritance**: a decision to claim the old crown lands of a fallen realm of men by blood, by charter or by the sword; and the **Charter of Free Towns**, where a realm whose lordships are all loyal for ten years may turn its lords into a council (a government change and a cosmetic tag). Both proposed to the zin-lore lane.

## AI and the historical path

- AI grants lordships in core states it cannot defend, holds a Great Court when fealty is below 50, swears homage when threatened and alone, demands homage under the R and X codes only, and sends march lords only under the free course or between tier C realms.
- On the historical path the revolt mission still fires, but its outcome is the civil war of the same stance only for tier C realms; tier A and B lose fealty and stability instead.

## Realm trees: hooks

`zin_pp_men_add_fealty`, `zin_pp_men_grant_lordship` (state), `zin_pp_men_march_open`, `zin_pp_men_homage_open`, `zin_pp_men_settle_open`, `zin_pp_men_marque_open`, `zin_pp_men_ride_open`, the culture variant flags `zin_pp_men_variant_<clans|riders|sea|branded|companies>`.

## Interface

The panel shows fealty with its tiers, the lordships and their lords, the tributaries and the liege, the claims of blood. Sigil: a crown over a bent knee (asset request).

## HOI4 features

Decisions and missions, state targets, `start_border_war`, subjects and guarantees, generals with traits as lords, `start_civil_war` and `release`, realm life's matches and crises, raids (riders, sea houses), a faction (sea-league), a cosmetic tag (the Branded, the free towns), dynamic modifiers.

## Numbers (proposed)

Start fealty 60; tiers 15, 30, 70; a lordship +8 fealty and -15% resistance there; Call the Banners -20 fealty, +10% recruitable population for 180 days; the Great Court 75 political power once a year; march lord's border war 4 provinces, modifier 0.1; homage: tributary pays 5% of its factories' output (a timed idea on each side).

## Open questions

1. Do the Oath dominions of Aenor play homage, or does the Oath replace it? Proceeds on: the Oath replaces it for Aenor's dominions; homage is for every other crown.
2. Are the Ember Lands' freeholds men at all after answer 272? Proceeds on: they are the Branded, men becoming something else.
