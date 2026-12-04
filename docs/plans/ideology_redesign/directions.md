# The forms of rule of Aoaz: four directions for the owner (answer 372)

**Status:** proposal of the ideology design lane, 4 December 2026, for the owner's pick. Nothing here is decided; the set in `docs/specs/00_foundation/02_ideologies_and_politics.md` was a lane's proposal, never his decision.

## What the engine allows (from the installed 1.19 files and the offline wiki)

- Any number of ideology groups with our own keys works (large mods run ten). Each group gets its own map colour, politics-pie slice, party, `<key>_drift` and `<key>_acceptance` modifiers, icon `GFX_ideology_<key>_group` and flag file `TAG_<key>.tga`.
- The one hard limit: the AI knows exactly four temperaments (`ai_democratic`, `ai_fascist`, `ai_communist`, `ai_neutral`; any other key fails at load). Every form borrows one. How temperaments befriend, ally and antagonise each other is a table in the defines that ZIN can retune, and ZIN's AI strategies do the rest.
- Civil wars split a realm by ideology, so the number of forms caps how many sides a civil war can have. With four, Aenor's four succession camps (Golden Court, Free Dominions, Afrit's supporters, Einar's host) cannot all stand as sides; with six or more they can.
- Nothing needs to stay vanilla-keyed: the four old keys can be removed entirely once every script, define, AI file, localisation and flag file moves to the new keys.

**Flag arithmetic.** The roster v2 has about 590 tags that need flags (about 442 realms on the map, 129 releasables, 15 formables). About 1,080 flags are drawn today (312 base flags and about 770 ideology flags on the old keys). The newcomers of the roster v2 need flags under every direction, so the real difference between directions is the forms added beyond four. Drawn flags carry over where their meaning still holds (Dominion to Crown, Light to Council, Wild to Moot, Shadow to Shadow), so none is redrawn without cause.

## A. The four, made Aoaz's own

| Form (key) | Who rules | AI | Rules in play |
| --- | --- | --- | --- |
| Crown (`crown`) | kings and their lords; courts, warlords, conquerors | fascist | may take subjects (the Oath), quick to grow |
| Council (`council`) | elected councils, chartered leagues, elder houses, sanctuaries, wardens | democratic | elections; never takes subjects; no war on another Council; hosts exiles |
| Moot (`moot`) | clans, jarls, chiefs, freeholds, tribes, secluded folk | neutral | no volunteers; weak drift defence |
| Shadow (`shadow`) | the open dark powers: Volgan, demons, Zol's dead; Afrit's cult after the reveal | communist | wars on its own kind; collaboration governments |

- **Lore:** today's set with honest names and keys. Afrit hides inside Council's Sanctuary until the reveal. Zol and Volgan share one form, so the engine treats them as kin (same faction names, friendly AI), though the vault leaves their relationship open.
- **Look:** Crown flags crowned, Council flags chartered, Moot flags in the old clan manner, Shadow flags in the dark rule's own iconography (answer 139: a skull, not broken arms).
- **Flags:** 4 per tag, about 2,360 in all, about 1,280 still to draw, no more than the roster v2 needs anyway.
- **Cost and limit:** cheapest; answers "own keys" but not "more than four"; Aenor's civil war keeps at most three sides.

## B. Six forms of rule, by who holds power

| Form (key) | Who rules | AI | Rules in play |
| --- | --- | --- | --- |
| Crown (`crown`) | a hereditary king and his lords: Aenor's court, Lerendor, Coldor, Noris, Stabilo | fascist | subjects; strong political power; succession crises |
| Council (`council`) | free towns, sea leagues, chart houses, the Magical Forest's elected houses | democratic | elections; no subjects; trade and opinion |
| Temple (`temple`) | rule in a god's name: lands of the Twelve, the Temple Wardens, the Sunhot sanctuaries, the Worshipdom's public face | democratic | stability, drift defence; crusade instead of conquest |
| Moot (`moot`) | jarls, chiefs, tribes, well clans, island peoples, secluded folk | neutral | manpower, little political power; no volunteers |
| Warhost (`warhost`) | the strongest captain: Goldoroth's dark king, orc war-hosts, sellsword lordships | fascist | quick war goals, war support; low stability, coups |
| Shadow (`shadow`) | Volgan, demons, the red necromancers, Zol's dead; Afrit's cult after the reveal | communist | wars on its own kind; terror and collaboration |

- **Lore:** Temple gives the Twelve, the Auric and the Deliverer's public face a home, so Afrit hides in plain sight as a god's rule, not as a council. Aenor's four camps each get a form (Golden Court Crown, Free Dominions Moot, Afrit's supporters Temple, Einar's host Council), so the succession war can split four ways.
- **Look:** two new flag manners: Temple flags carry the realm's god (one of the Twelve, or the Auric star in Deliverer realms); Warhost flags are war banners and trophies.
- **Flags:** 6 per tag, about 3,540 in all, about 2,460 to draw (about 1,180 more than A).

## C. Eight forms: every power its own rule

B, with the dark split into its three rival powers, which the lore keeps apart and the three endings set against each other:

| Added form (key) | Who rules | AI |
| --- | --- | --- |
| Shadow becomes **Dread** (`dread`) | Volgan, demons, the red necromancers, the Dark Knights | communist |
| **Grave** (`grave`) | the dead: Zol under Kusven, the barrow-king, frost-wights, the drowned dead, the lich | communist (retuned to stay apart from Dread) |
| **Ashen** (`ashen`) | Afrit's revealed rule, the Ashen Throne; nobody holds it and it shows nowhere before the reveal | communist |

- **Lore:** most faithful to the canon: the vault leaves Zol's relationship to Volgan open and forbids inventing one, which one shared form would do; and the Children of Volgan and the Ashen Throne are rival endings, not one side.
- **Gameplay:** three dark powers with their own drift, factions and wars on each other; the reveal turns Temple realms Ashen.
- **Flags:** 8 per tag, about 4,720 in all, about 3,640 to draw (about 2,360 more than A). The heaviest by far.

## D. Five common forms and three that only some peoples can reach (recommended)

Every realm can take the five common forms: Crown, Council, Temple, Wild and Shadow (B's five, with Moot named Wild by answer 386). Three more belong to peoples whose nature makes them possible, as the brief asks ("cultures should influence … political structures"):

| Bound form (key) | Who can reach it | AI | What it does |
| --- | --- | --- | --- |
| Kinship (`kinship`) | the deathless peoples: elves, Sunhot, angels, ents, dryads (about 50 tags) | neutral | rule by the eldest; great drift defence, slow change, research |
| Warhost (`warhost`) | peoples of the war-band: orcs, goblins, ogres, trolls, giants, the sellsword and dark-knight lordships (about 55 tags) | fascist | quick war goals, raids, coups |
| Grave (`grave`) | the dead: Zol under Kusven, the barrow-king, frost-wights, the drowned dead, the lich (about 8 tags) | communist | the dead rule the dead; never at peace with the living |

- **Lore:** elves can never become a war-host and orcs never an elder kinship; Zol stands apart from Volgan's Shadow. Afrit hides in Temple and turns Shadow at the reveal.
- **Gameplay:** eight forms in the world, but each realm sees five or six, so peoples play differently without a crowded politics view. Aenor's camps split four ways as in B.
- **Flags:** a flag for every form a realm can reach: about 3,060 in all, about 1,980 to draw (about 700 more than A, fewer than B).
- **Needs his word:** answer 31 says every realm has a flag for every ideology. D reads that as every form the realm can reach. A form a people cannot reach stays at zero support and no event or coup can raise it.

## The owner's pick

- **Answer 385:** direction D.
- **Answer 386:** the common form for clans, chiefs, tribes, freeholds, secluded folk and realms with no real government is Wild (key `wild`), not Moot. Beast realms and wild creature lands belong to it too. Council and Temple stay two forms.
- **The five common forms:** Crown, Council, Temple, Wild and Shadow.
- **The three bound forms:** Kinship, Warhost and Grave.

## What happens next

After his pick: an implementation plan (old keys removed from every script, define, AI file, localisation and flag file; the 16 stances regrouped; carried-over flags renamed; the 56 government flags mapped), then the build in the content builder with tests. No flag is drawn until he approves the set.
