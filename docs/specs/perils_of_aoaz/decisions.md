# Perils of Aoaz and magic by land: consultation decisions

These answers are fixed inputs for every file of the pack. They come from the owner's decisions K107 to K110 of 9 November 2026 (`docs/specs/INTEGRATION_DECISIONS.md`) and the consultation the lead held with the owner on the same day. Origin `user` means the owner said it. Origin `kept default` means the lead proposed it as an agent default and the owner kept it.

## The owner's words (9 November 2026)

- "there must be also some generic necromancers in zin, like red necromancers, who are followers of volgan", "and elzon", "some are also lesser spirits".
- "but they are ususally not like generic, they are more like minibosses.", "there should be many miniboss like things in the mod", "lets plan that."
- "okay, but there should be more generic creatures, like swamp beasts, golems, witches, etc."
- "there must be plauges and diseases in the mod that make sense, like plagues that were created by dark powers, or just like disease outbreak in cities, etc. these things can occasionally happen. And also like biblical like plagues sometimes, god punishments, also like various ancient curses, etc."
- "magic in aenor and some other realms of men is weak. So there should also be like a mechanic where magic power channeling is strong. Like in magical lands, so the gigantic wall (the wall of aenor) also serves as like a barrier between the magic world and the world of men. Men still can do magic there and wizards too, but there are less means to do so."
- "the wall of aenor is not a literal wall, it is fortified in places, but its just a natural defense mountain range"

## Decisions

| Id | Decision | Origin |
| --- | --- | --- |
| D-01 | **Miniboss families: all of them.** The owner's carded creatures. Dark servants (red necromancers of any people and lesser spirits, followers of Volgan and Elzon). Fallen mortals (outlaw warlords, renegade mages, cursed knights, pirate kings). Dragons and great beasts. | kept default |
| D-02 | **Encounters: all of them.** Lairs in states marked on the map. Roaming raids. Arrivals at court by event. And the strongest leading a unique division with their own commander. | kept default |
| D-03 | **Rewards: all of them.** Relics as strong national spirits or unique items. A slayer's trait for the commander. Binding or recruiting by alignment. The land healed. | kept default |
| D-04 | **Count: about 60 named minibosses across Aoaz, 4 to 6 per region.** Unique ones stay dead. Common kinds rise again as new named individuals. | kept default |
| D-05 | **Common creatures:** swamp beasts, golems, witches and more, as lairing and roaming perils. | user |
| D-06 | **No world-wide pulse.** The owner answered "No, keep it local". Only realms and states already touched by a peril tick. New outbreaks and creatures come from events, neighbours, sources such as dark powers, wars, famine and cursed sites, and the owning realms' own on_actions. No on_monthly or on_weekly runs for every country, and no step iterates every state. Spread moves through neighbours and named sources. | user |
| D-07 | **Plagues and curses (K110):** dark-power plagues, city outbreaks, rare divine punishments in the manner of the old scriptures, and ancient curses, each with sensible causes, spread, containment, cures and costs. | user |
| D-08 | **Magic by land (K108):** channelling strength is a property of each land. It is strong in the Magical Lands and weak in Aenor and some realms of men. The Wall of Aenor, the natural mountain range, is the barrier. The design sets the values, the realms that count as weak, and the effects on wizards, magic units, technologies, spells, minibosses and curses. | user |

## The owner's answers to the pack's questions (9 November 2026, relayed by the lead)

| Id | Decision | Origin |
| --- | --- | --- |
| D-09 | **Swamp beasts** are called swamp beasts. Native names may appear in text where a people names them. Owner: "just swamp beasts is fine, and they can have native names or other names in texts or whatever". | user |
| D-10 | **The North Lands realms of men are Thin**, milder than Aenor. The Cold, West and East Lands realms of men are Common. | user |
| D-11 | **Elves are immune to every disease**, ordinary fevers and dark plagues alike. They neither sicken nor carry. | user |
| D-12 | **The rogue dragon** (working name Esseryn) exists. It never serves anyone, and only an elven realm can bring it back to the roosts. | user |
| D-13 | **The Unrobed** tries to raise Elzon, always fails and is consumed. Elzon stays dead. | user |
| D-14 | **Spirit anchors.** Cutting a spirit necromancer's name from the ring at Nafeher ends it for good. Until then it returns after banishment. | user |
| D-15 | **Divine scourges** can strike any realm. Each reads it through its own gods, and the game never settles whether a god sent it. | user |
| D-16 | **Super-events:** the Spotted Death and Cut the Names are both super-events. Cut the Names is rare and deliberate. Owner: "isn't the cut the names kind of rare? for that you'd have to invade the ember lands, right, and also pursue to destroy the ring, so not just random realm taking the realm would trigger it, as it has to be destroyed via a decision or something when controlled." A realm must take and hold the Gate of Nafeher, then destroy the ring through a demanding chain: find it, hold the state against the Dominion's counter-attack, and pay real costs. Taking the state never triggers it, and the AI does it only when truly able. | user |
| D-17 | **Dragons do not cross the Wall.** Owner: "dragons are rare in aenor, as they don't cross the gigantic mountains." Dragons are rare in Aenor and the lands of men, and the rogue dragon and every dragon peril stay on the magic side of the Great Wall of Aenor. | user |

## Decisions already fixed elsewhere that this pack obeys

| Source | What it fixes for this pack |
| --- | --- |
| K107 and `docs/plans/k107_red_necromancers/design.md` (owner choices) | The order is **the Red Wake**. Its realm is **Oxur** (`OXU`), seated in Elzon's empty tower at Nazerun in the Nezer hills. Red magic is the weakest and the most used. Green and purple magic belong to fewer, greater sorcerers. Zol's realm has no red necromancers. |
| K108, vault Canon Policy | The Great Wall of Aenor is a natural range, fortified in places, crossed by armies only at the Kingson Pass, the South Pass and the Organ Coast Road (K89). |
| K103, K104, K106 | Peoples drawn as themselves. Volgan's final look. No animals in human form. The owner chose the four new beings on 9 November 2026 (`docs/plans/k106_original_beings/canon_sheet.md`): the Iselwen are the Orveil, the Selaar the Ossaruun, the Meqqar the Sulvaith and the Ushkaal the Kaathrel. They are peoples with realms of their own and not perils of this pack, and their word lists hold (no spider, owl, antler or crab words). |
| K105 and the bestiary cards | Carded creatures are drawn from the owner's cards, given as references. Cards 54 and 55 are the Beasts of Umbravel. |
| K91, K94 | No real-world creature name or near echo appears in player text. Golems are the Kaar. |
| K34 | The realm-life pass may visit every country. This pack does not add to it, because D-06 keeps perils local. |
| The six rules of magic (`docs/specs/03_gameplay/04_magic_and_world_systems.md`) | No relic, rite, unit or decision of this pack is potent magic, and none explains the Fading or what feeding Zol means. |
