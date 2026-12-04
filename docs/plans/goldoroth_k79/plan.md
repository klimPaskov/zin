# Goldoroth after K79 and K136: the package rewrite plan

**Status:** plan (13 to 14 November 2026), lead request; each step is committed on its own with its tests.

## What Goldoroth is now

- **A realm of men under its dark king** (K79, established): the Dark Lands were once ruled by men; dark magic took their king, one of the First Men, and he has been king of Goldoroth ever since. His name is never spoken (K79; event `zin_einar_watch.215` "The King Whose Name Is Not Spoken").
- **He does not look human** (K136): large and menacing, sealed in a dark knight's armour; the Taken Crown sits on his helm. He does not age and does not die; Goldoroth has no law of succession.
- **The orc clans of the Fire-Mountain serve under him** (lead under K126, proposed; roots established by K136): the Volcano Clans, the Iron Clans, the War-Clans and the Goblin Warrens keep their moot and their ring, acclaim their own **Warking** as war-leader of the clans, and pay the Iron Yoke to Cocanoor. The Warking leads the clans; he never rules Goldoroth.
- **Einar** (K134 itinerary rows 12 and 13, Einar lane's events `.215` and after): the King summons the First Man to Cocanoor in 1754, keeps him a winter and lets him go in spring, or sells his road south. These texts must agree: the King is the one who summons and decides, the clans and the Warking are his host, and nothing here names him.

## The rule for every surface

Keep what still fits. The clans, their favour, the temper, the moot, sway and the Iron Yoke all still describe Goldoroth: they are the King's orc host and its politics. Change only what makes the Warking the ruler, what makes the realm an orc kingdom, and what contradicts K136.

## Surfaces

| Step | Surface | Keeps | Becomes |
| --- | --- | --- | --- |
| 2 | Mechanic `mech_dark` (`mech_dark.mjs`, `mech_dark_content.mjs`, `data/mech_regions_dark.json`, spec section 4) | Temper, the four blocs and their favour, boons and sulks, the moot decisions, sway, the Iron Yoke, unity, the Horde window | **The challenge at the moot** (`zin_dark.44`) decides **who is Warking of the clans**, never the King: the winner's bloc holds the Warking-ship (flag `zin_goldoroth_warking_<bloc>`); a lost challenge costs favour and stability but kills no one and never changes the country leader. `zin_goldoroth_crown_heir` (which kills the ruler) becomes `zin_goldoroth_new_warking`. `zin_goldoroth.2` names the bloc whose chief is next Warking. Texts: "the Warking says no" becomes the King's refusal; "the Warking rules" becomes "the King rules, the Warking leads the clans". **Forge-Mistress Ulgra** becomes **Forge-Master Bord**, a man (K54; orcs are not a women-allowed people, K126), with trait Forge-Master. `zin_goldoroth_warking_takes_field` becomes the King taking the field (the dark knight himself) and keeps its effect. |
| 3 | Focus tree `goldoroth` (spec `05_focus_trees/major/goldoroth.md`, registries) | Ten of eleven branches as play: forges, the Fire-Mountain, the holds, the armed peace, the southern question, the sea, the war, the dead, one kingdom | **Branch 1** "The Warking's Moot" becomes "The King's Moot": the King hears the clans; "One Warking, One Law" becomes "One King, One Law"; "Heirs of the Uniting" names the clans' next Warking; "Master of the Clans" is the King's. **A short new branch, the Court of Men** (the lords of the arm, the King's hall, his levies of men), so the realm of men has play of its own. Names and texts that make the Warking the ruler or the realm an orc kingdom are rewritten; route coverage and AI are rechecked with the MCP focus tools. |
| 4 | Start forces (`data/forces_templates.json`) | 14 divisions and the galleys | Men's hosts in proportion to the peoples (78% men, 18% orcs, 4% goblins): about 10 men's and 4 orc divisions, with the orc siege and raiders kept as the clans' contribution. |
| 5 | Lore events and data lines | Everything that does not name the ruler | The lore events (`events_world_lore_1/2.json`) and data lines (`institutions.json`, `economy.json`, `start_variety.json`, `diplomacy_text_subjects.json`, `ui/zin_headers.json`) that call the Warking Goldoroth's ruler or the realm an orc kingdom. |

## Step 6: Goldoroth's people is men (lead request, 14 November 2026)

`docs/design/countries.csv` overrode the roster with `orcs`. Every reader of that field for GOL, and what it becomes:

| Reader | Before | After |
| --- | --- | --- |
| People flag and minor peoples (`modules/peoples.mjs`) | `zin_people_orcs`; minors trolls, goblins | `zin_people_men`; minors orcs, trolls, goblins (the clans stay visible to `zin_people_includes_orcs`) |
| Technology package (`technologies_packages.json`) | `orcs`, 20 technologies, development `customary` | `great_crowns` as Dondor and the other great powers of men (warfare spec 13.2), plus the clans' warband iron, raider mounts, forge-pits and ogre pacts: 70 technologies, development `learned` |
| Orc technologies and recruit rights (`technologies_warfare.json` groups `warband` and `kin`, the techs blackened iron, raider mounts, ogre pacts and goblin swarms; `warfare_units.json` people of warriors, goblins, raiders and ogre brutes) | open to orcs | also `country:Goldoroth`, as the sworn realms (K112), so the clans' line keeps developing and recruiting |
| Army profile (`forces_templates.json`, `forces_ai.json`) | people profile `orcs` | realm profile `goldoroth_host` (K112's pattern): men's line host, levy garrison and siege train beside the clans' warband, raiders and brute host |
| AI role ratios | infantry 70, mobile 15, armor 10, siege 5, garrison 0 | infantry 60, mobile 10, armor 10, siege 10, garrison 10 |
| AI templates | orc warband, goblin watch, raiders, brute host, siege band | infantry: men's line host (upgrade 2) and the clans' warband (upgrade 1); garrison: men's levy; mobile: the clans' raiders; armor: the brute host; siege: men's siege train, then the bombard park |
| Production (military to civilian; variants) | 150; arms 100, bows 30, mounts 20, ogre gear 30, catapults 10, camp 40 | 100; arms 100, bows 35, armour 15, mounts 25, ogre gear 20, catapults 15, camp 45 |
| Research plan | arms 1.5, kin 1.4, siege 1.2, mounts 1.2, dark rites 1.0 | arms 1.5, bows 1.1, armour 1.1, mounts 1.2, kin 1.2, siege 1.2, camp 1.1, galleys 1.0 |
| Ship designs | the Dominion's group | the men's group |
| Afrit's start footholds (`mech_afrit.json`) | 0 (orc realms of the Dark Lands) | 0 by name: the King keeps the Houses out; the cap stays 3 |
| Portraits of unnamed characters, institutions' chairs and skills | orc pools and skills | men's pools and skills (culture `dondor_brutes`) |

`hoi4.probability_inspect` finds no weighted surface in the land strategies, the AI templates or the research plans (fixed ratios, upgrade priorities and multipliers), so the comparison above is from the forces model before and after.

## Not in this lane

The Einar lane's files (`.215` to `.219`, the watch window); the King's named portrait (portraits lane); the Goldoroth Chronicle plate (zin-canon-world-art). Open owner questions stay open: the source of the dark magic, what the King gave for it, and his tie to Volgan.
