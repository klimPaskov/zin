# Demons: the Burning and the Pacts

**Status:** proposed, 27 November 2026; built in the generator (tranche 1, `tools/content/modules/peoples/demons.mjs`), not yet applied or run; what the build leaves out is listed in [peoples_systems.md](../../../peoples_systems.md) under Simplifications. Frame: [00_framework.md](00_framework.md). Reads Volgan's Southern Dominion ([../volgan_southern_dominion.md](../volgan_southern_dominion.md)) and keeps the secret of the Deliverer (no text links him to demons before `zin_afrit_revealed`).
**Realms:** 6: the Nether (Ulgoch's seat), Khorvrath, Dolon and Nezer in the Ember Lands; Veshazel in the Dark Lands; the Shachihata on the rim of the burning lands in the South.

## Lore basis

- **Established:** "demon" is any corrupted immortal: fallen angels, corrupted spirits, mortals made demons; the King of Demons, Ulgoch, sits in the Nether and was never an angel; every pact binds a piece of the soul, and at death a pact-bound soul is remade a demon in the Nether; mortals who live long in the Nether change; the Ember Lands are lands of hell and suffering where no ordinary men live; sigils may use the pentagram, never the cross; the Shachihata are huge, powerful and rare.
- **Proposed:** the burning of land, the precedence, the thralls and every number.

## The system in a sentence

Where demons rule the land **burns**: the burning creeps over the borders and unmakes what grows there; to mortal rulers demons offer **pacts**, each a piece of a soul, until the ruler is theirs; and every demon lord vies for **precedence** before Ulgoch.

## What the realm manages

- **Burning** (state value `zin_pp_demons_burning`, 0 to 100) on the demon realm's states and creeping into neighbours': at 30 the land is scorched (a neighbour's state there loses population growth and gets resistance against its owner); at 60 it is hell-touched (non-demon troops suffer attrition there, demon troops none); at 100 it is **burned through**: an owner of another people cannot hold it (compliance falls each month, and its resistance can hand it to the demons).
- **Precedence** (`zin_pp_demons_precedence`, 0 to 100): the lord's standing in the Nether. Won wars, thralls and burned states raise it; losses lower it. The highest precedence of the demon realms is **Ulgoch's Favour** (a global holder), which commands the summons.
- **Pacts** (a tie `zin_pp_demons_pact` on a mortal realm, 0 to 3): pieces of the ruler's soul held by the lord.

## How it acts

Category **The Burning** (`zin_pp_demons`):

- **Kindle the Border** (state target: a neighbouring state): burning +20 there.
- **Offer a Pact** (target: a mortal realm whose ruler is ambitious, losing a war, without an heir or in crisis, or simply asks): an event at the target, private to its ruler: accept (a gift the target needs: divisions of the Nether's hosts for a year, a won battle's worth of manpower, a dead rival's crown, silver; and pact +1), or refuse. At 3 pacts the realm is a **thrall**: `zin_pp_bind_subject` to the lord, its ruler gets the trait of the bound, and when he dies his successor is the lord's choice.
- **Call the Burned Through** (state target: a foreign state at burning 100): the state rises (`add_resistance` to the full) and its own people's garrison breaks; the lord takes it by border war at a huge modifier, or the owner cedes it.
- **Bid for Precedence** (spends burning or thralls): precedence +15; a challenge to the holder of Ulgoch's Favour if higher.
- **The Summons** (holder of Ulgoch's Favour, the Last Crowns begun): the demon realms are summoned to one war goal (a faction under the holder; a demon realm that ignores it loses precedence).

Missions:

- **A Rival Lord** (a demon realm has overtaken the realm's precedence; 180 days): win it back or give a state to the rival.
- **A Pact Undone** (a thrall's ruler seeks a cure: the elves' wanderers, the temples, potent magic; 120 days): bind him with a fourth piece, or lose the thrall.

## How it grows

Burning land until it cannot be held (cession, rising or border war), pacts and thralls (subjects), the Summons (a war faction), and in the Fifth Age the burning of the Ember Lands' rim.

## How it quarrels

Pacts against souls, kindled borders, precedence between lords (gifts of land between demon realms, never peace), thralls lost to cures. Volgan's Dominion holds demons too (the Netherborn); his realm is the dead's and not a demon realm, but the Burning and his blight (the dead's spec) meet in the Ember Lands without quarrel unless precedence demands.

## The age

- **Seeming peace:** kindled borders and pacts; no Summons.
- **The Last Crowns:** the Summons opens; pacts are offered to the losing.
- **Fifth Age (proposed):** **the Rim Burns**: the Shachihata's march on the Line of Sun may carry the burning north into the South Lands' deserts (burning spreads there at twice the rate), and the Nether's lord may hold a **Court of Pacts** where every thrall swears at once (all thralls one faction under the Nether). Both proposed to the zin-lore lane.

## AI and the historical path

AI kindles toward its weakest neighbour, offers pacts to realms in crisis (weights from realm life's crisis and usurpation flags), calls a burned-through state only under the free course or after the Last Crowns begin. Pacts with tier A rulers are closed under the historical path.

## Realm trees: hooks

`zin_pp_demons_kindle_state` (state), `zin_pp_demons_add_precedence`, `zin_pp_demons_pact_open`, `zin_pp_demons_summons_open`, `zin_pp_demons_rim_open`.

## Interface

The panel: the burning map list (own and foreign states with their burning), the thralls and their pieces, the precedence of every lord. Sigil: a five-pointed brand in fire (asset request).

## HOI4 features

Spreading state modifiers, resistance and compliance, pacts as private events and ties, subjects with ruler choice, country leader traits, a faction, `start_border_war`, a global favour holder.

## Numbers (proposed)

Burning: +2 a month on demon states, spread +1 a month into each neighbour state above 40; kindle +20 (40 political power); thrall at 3 pacts; precedence tiers 40, 70, 90.
