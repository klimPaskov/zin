# K138 and K139 addendum: the hunters on the road (proposed)

Status: **proposed**. Built (`tools/content/modules/mech_einar_hunt.mjs`, `data/mech_hunt.json`, events `.230` to `.237`) and waiting for the owner to see it.

The canon, from the owner on 14 November 2026:
- **The hunt (K138).** Aurevan must unite the realms of men himself, so Einar must die. On his journey there are constant assassins and ambushes, and Aurevan keeps failing.
- **The hunters (K139)** are of four kinds:
  - the Houses of the Hidden Council and their hired knives;
  - bought lords and captains who do not know whom they serve;
  - pact creatures from the Nether;
  - the faithful of the Deliverer's cult.
- **When.** The watch's rule stands (K133): no one hunts him before the naming.

The lead's direction: recurring hunter encounters on the road's legs after Gala. There is one small chain per kind, using the journey's own events. Each chain is a real danger in which the Company's parts matter.
Everything below is proposed.

## The engine

- **When a hunt can come.**
  - The check `zin_einar_hunt_on_leg` runs at the end of every move (`zin_watch_new_leg`), once the name has been spoken (`zin_einar_named`) and before the Return (stage below 9).
  - He must have a host, he must not be a captive, and the cooldown must be over.
  - The chance per move is `hunt_chance` (40 in 100). After a hunt, none comes for `hunt_cooldown` days (90).
- **Which kind comes.** The kind is a weighted roll:
  - knives 30;
  - bought lords 30;
  - pact creatures 20;
  - the faithful 20.

  Each kind comes at most `hunt_per_kind` times (2). A kind that is used up weighs 0, and when all four are used up the hunt stops.
- **Who answers.** His host receives the kind's first event and answers it. The roll resolves 5 days later, and the host receives the outcome event.
- **The roll** (`zin_einar_hunt_resolve`) weighs three outcomes:
  - **Foiled:** `hunt_foil` (40), plus the host's guard, plus what the Company brings against this kind.
  - **Wounded:** `hunt_wound` (30). This is the watch's own wound: delay, a fall in Ward, and healing.
  - **A companion falls:** `hunt_companion` (30), only if anyone walks with him. The victim is chosen as for the watch's strikes, so Varner, Golbran, Luisa and the dragon stay safe until their stages.

  The hunters never take or kill him. Aurevan keeps failing; that is canon.
- **What the Company brings**, by kind:
  - **knives:** each blade with him adds `hunt_blade` (15);
  - **bought lords:** each guide adds `hunt_guide` (15), because guides know the side roads;
  - **pact creatures:** a wizard with him adds `hunt_wizard` (60). The craft Gektor taught him (`zin_einar_spirit_lore`, K137) adds `hunt_lore` (20);
  - **the faithful:** each band of his Following at home on this leg adds `hunt_band` (20), and each realm-sent envoy adds `hunt_envoy` (10).
- **The host's guard.**
  - "Guard him with our own" adds `hunt_guard` (30) and costs the host 25 political power.
  - The third option of each kind has its own trade.

## The chains (events `.230` to `.237`)

| Kind | First event (to the host) | Options | Outcome event |
| --- | --- | --- | --- |
| The Houses' knives | `.230` *A Knife at the Board*: a hired knife is found among the servants of the house where he sleeps | Guard him with our own (historical); Leave it to his Company; Let him be the bait (no guard, and foil −20; if foiled, the knife is taken alive: Renown +10 at `.231`) | `.231` *The Knife's Night* |
| The bought lords | `.232` *A Lord's Welcome*: a lord of the road offers him a feast and an escort, and his steward's purse is too full | Leave it to his Company (historical); Guard him with our own; Pay the lord to look away (the host pays 50 political power: foil +40) | `.233` *The Escort's Road* |
| Pact creatures | `.234` *Something Under the Road*: herders find their dogs dead in a ring and the ground cold at midsummer | Leave it to his Company (historical); Guard him with our own; Send for the hedge-wise (the host pays 25 political power: foil +25) | `.235` *What Came Out of the Ring* |
| The faithful | `.236` *The Deliverer's Faithful*: a crowd with lamps has come to the town to see the false heir | Guard him with our own (historical); Leave it to his Company; Scatter the crowd with soldiers (foil +30, but the host's stability falls by 3 for a year and Regard −10) | `.237` *The Lamps in the Square* |

- **Outcome events.** Each outcome event has three description variants (foiled, wounded, a companion fallen).
- **Outcome options.** Each kind offers two:
  - the knives: "Hang the knife at the gate" (Renown +5) or "Keep it quiet" (Regard +5);
  - the lords: "Strip the lord of his escort right" (host −10 political power, Regard +5) or "Let it pass" (Regard −5);
  - the pact creatures: "Burn the ring" (Renown +5) or "Salt it and leave" (delay −5 days);
  - the faithful: "Feed the crowd that stayed" (host −25 political power, Regard +10) or "Close the gates" (Regard −5).
- **Writing rules.**
  - The texts name only the Deliverer's cult and the Houses.
  - No text says who stands behind them, or that the Deliverer is anyone else (the reveal rule).
  - No text gives Zol a form.
- **Pictures.** All are interim catalog art, listed for C7: `court_feast` and `beat_heir_struck` (knives), `generic_court` and `beat_crowns_roads` (lords), `generic_wilds` and `grave_muster` (pact creatures), `beat_impostor_hunt` and `beat_crowns_warnings` (the faithful). Pictures one step apart differ.

## Costs and risks

- **Danger.** On average about one hunt every two moves after the naming, until each kind has come twice: at most eight hunts, and never two within 90 days. With an empty Company and no guard, a hunt wounds him or takes a companion 60 times in 100. With Varner, the pact creatures foil about 7 times in 10. All of these numbers go to the probability auditor as S19.
- **Who gets the events.** The host decides, and a hinder AI ("Leave it to his Company") takes the riskier answer more often. The AI weights use the journey's presets.
- **What the hunts touch.** A wound lengthens his road, and a fallen companion changes Ward and the Company row in the window.

## What the uniting asks of the Return

This part is for the spec only, not built. The Aenor side (the fall, the moot, the two uniters) is being planned separately.
- **The Return starts the uniting.**
  - The realms that trusted him on the road (the sworn of the Following, the senders of envoys, the hosts he left in good Regard) are the first who answer at `.94`.
  - Trust realm by realm is the Coalition of the Living.
- **The sword where he must.** A realm that will not answer must be fought. The Host of Einar needs war goals against Aenoran breakaways that refused him.
- **One great moot.** A moot event chain, after enough realms have answered, in which the realms of men name him. The moot is held at the Moot Tree in Selen (owner, K146).
- **A rival uniter.** Aurevan is uniting men too. The Return must allow an outcome where Einar unites one part and Aurevan another and they fight, and one where Aurevan wins the uniting.
