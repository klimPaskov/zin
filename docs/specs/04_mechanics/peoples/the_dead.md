# The Dead: the Grey Blight

**Status:** proposed, 27 November 2026; built in the generator (tranche 1, `tools/content/modules/peoples/the_dead.mjs`), not yet applied or run; what the build leaves out is listed in [peoples_systems.md](../../../peoples_systems.md) under Simplifications. Frame: [00_framework.md](00_framework.md). Extends, never replaces, the Waking ([../the_waking.md](../the_waking.md)), Umbravel ([../zols_mistake.md](../zols_mistake.md)) and Volgan's Dominion ([../volgan_southern_dominion.md](../volgan_southern_dominion.md)).
**Realms:** 3: Umbravel (Zol's dead in the black north), Nazerun (Volgan's main realm, answer 251; the roster still carries it as Puvulan until the world build's re-cut lands) and Oxur in the Ember Lands.

## Lore basis

- **Established:** Zol's dead are sustained by his magic and only potent magic such as Glo's ends them; Elzon's dead faded and cost magic to renew; the peoples do not know what the dead are to Zol (answer 49); Umbravel is bound until it wakes (answer 25).
- **Proposed:** the blight, the barrow-tithe and every number. No text says what the dead feed on or what the count is.

## The system in a sentence

Where the dead hold the land a grey **blight** spreads: crops fail, the living thin out and the land falls quiet, until a blighted state is easier to give up than to keep; and the fields of every war **rise** for the realm that waits nearest them.

## What the realm manages

- **Blight** (state value `zin_pp_dead_blight`, 0 to 100) on the dead's states and spreading outward: at 30 the state's population falls and its owner's recruitment there halves; at 60 the living's divisions there lose organisation each day; at 90 the state **falls silent**: its owner of another people loses compliance and any garrison wavers, and a silent state can pass to the dead by the owner's flight (cession) or by its own emptiness (the state's resistance hands it over).
- **The Risen** (`zin_pp_dead_risen`, a store of the fallen): a share of every battle's dead in states within three states of the realm's border, which pays for hosts (the Waking's hoard for Umbravel, a store of its own for Nazerun and Oxur).

## How it acts

Category **The Grey Blight** (`zin_pp_dead`):

- **Breathe on the Land** (state target: a neighbouring state): blight +15; a living owner learns of it as a "grey season" event (no word of the dead's purpose).
- **Raise the Field** (the Risen store 50+): a host of the dead (the warfare spec's deathless template) in a border state; for Umbravel only after the Waking's stage allows the host to march.
- **Take the Silent Land** (state target: a silent foreign state): `zin_pp_cede_offer` (the living may simply leave: an evacuation event) or, if refused, `zin_pp_border_war` against a garrison that fights at a heavy malus.
- **Send the Grey Herald** (target: a living realm beside a blighted state): a demand to abandon the land for a year's sparing; accepting cedes it, refusing raises blight there.

The living answer in their own category (visible to realms with blight 30+ on their land): **Burn the Grey Fields** (blight -25, the state's farms lose a level), **Call for the Lights** (a realm with potent magic or the temples may cleanse: blight -50, a long cooldown), **Hold the Vigil** (manpower kept in the state; slows the blight to nothing for a season).

Missions:

- **The Light Comes** (a realm with potent magic cleanses blight the dead hold; 120 days): drive it off or lose that state's blight to zero.

## How it grows

The spreading blight and the silent land (cession or a border war against a broken garrison), the risen fields (hosts from others' wars), the herald's demand (cession for sparing).

## How it quarrels

Grey seasons, the herald's demands, the living's burned fields and vigils, the risen raised in someone else's war. The three realms do not quarrel with one another through this system; Volgan's and Zol's own mechanics own their relation.

## The age

- **Seeming peace:** the blight creeps slowly (Umbravel's not at all before the Waking); heralds speak only to tier C realms.
- **The Last Crowns:** the fields rise wherever the great war is fought; blight spreads twice as fast into states that were fought over.
- **Fifth Age (proposed):** **the Grey Tide or the Long Healing**: if the dead still hold the black north and the Ember Lands' heart, blight runs along the war's old fronts; if potent magic has ended Zol's rising, the living may heal the grey land state by state (a reclamation decision for the living, the land coming back slowly). Proposed to the zin-lore lane.

## AI and the historical path

The story realms keep their story: on the historical path Nazerun's and Umbravel's blight grows, the herald and the silent land are closed, and only the living's answers run. Oxur plays the whole system under the free course.

## Realm trees: hooks

`zin_pp_dead_blight_state` (state), `zin_pp_dead_add_risen`, `zin_pp_dead_herald_open`, `zin_pp_dead_silent_open`, and for the living `zin_pp_dead_cleanse_open`.

## Interface

The panel: the blighted states and their stages, the Risen store, and for the living a warning line on their own blighted land. Sigil: a grey hand over a field of withered stalks (asset request).

## HOI4 features

Spreading state modifiers, state population and compliance, units created from a store, cession events, `start_border_war`, a living-side decision category, missions, story gates.

## Numbers (proposed)

Blight +2 a month on dead states, spread +1 a month into neighbours above 40; silent at 90; the Risen: 10% of casualties within range (`casualties_k` delta, as the Waking reads it); a host costs 50.
