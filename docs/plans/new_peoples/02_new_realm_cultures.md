# Cultures and signs of the new realms (proposal for K120 and K122)

**Status: proposed, 13 November 2026.** Nothing here enters the roster, `cultures.json` or `cultures_game.json` until the owner approves the redrawn map (K120, K122) and these designs. The realm list is the map lane's revision 2 of 13 November (`borders_rev2_rings_and_crests.md` and `borders_eastern_magical_lands.md` in the shared notes), with its revision 3 (`borders_rev3_rivers_culture_history.md`): Irevaith is dropped, its tag IRV is now used for Naitalor in the map lane's proposal (which writes it as NAI elsewhere; the tag is settled when the roster row is written), and the dark elves' Nurlaeth (UNS) is placed.

Every new culture row below follows the fields of `tools/content/data/cultures_game.json` (icon, flag motif, building, music, unit group, spirit, three to five modifiers inside `bounds`) and of `world/cultures.json` (people, language and dialect, faith, tier, palette, heraldry and look). Ids continue from 120 (121 if the dark elves take 120). Each flag sign follows K68: an emblem from the realm's roots, and a relic only when it is the realm's direct identity.

## Summary

| Realm | People | Culture | New or reuse |
|---|---|---|---|
| Snaritik (SNR), Rikskrit (RIK) | mountain goblins | **Crag Warrens** | new |
| Kvitloch (KVT) | men | **White-Loch Folk** | new |
| Naitalor (NAI) | men | Teste Valley-Folk | reuse (recommended) or new Upper-Andos Folk |
| Lebsahia (LBH) | men | Quay-Folk | reuse |
| Faenveniel (FNV), Aellaethadorn (AET), Nerivaellora (NRV) | elves | **the Stayed Houses** | new (recommended) or reuse Kingdom Forest Company |
| Umbalaeth (UBL) | elves | Council Elves | reuse, with a name question |
| Vardorn (VDN) | elves | **Ashgrove Houses** | new |
| Skurmoroth (SKO) | orcs | Wild Holds | reuse |
| Zarghoroth (ZRG) | orcs | Iron Clans | reuse |
| Skribik (SKB) | goblins | Goblin Warrens | reuse |
| Glitritik (GLT) | goblins | Goblin Warrens | reuse (Spring Warrens is the Cold Lands' culture) |

## 1. Mountain goblins: the Crag Warrens (new)

**Who they are (proposed).** Goblins who left the tunnels for the cliffs. They live on ledges and in cracks above the snowline, string rope-ways between the crags, rob eyries and passes, and start rockfalls on whoever climbs without paying. The tunnel goblins think them mad; they think the tunnel goblins are blind. Snaritik holds Selen's coast mountains in the Middle Lands, and Rikskrit the southern foothills of the Great Wall by Greenland in the Magical Lands; the two warrens have never met and keep the same rope-craft, which both say they invented.

| Field | Proposal |
|---|---|
| id | `crag_warrens` |
| name | Crag Warrens |
| adjective | Crag-Warren |
| people | goblins |
| language / dialect | `goblin` / `crag` (more words for rope, ledge and fall: *twik* rope, *krit* mountain, *krick* wall) |
| faith | `warren_luck` (shared with the other warrens) |
| tier | 3, minor people |
| magic | `neutral` |
| palette | crag grey `#6a6a62`, lichen yellow `#b8a848`, rope brown `#6a4a2a` |
| icon | `rope_lamp` (a lamp hung on a rope) |
| spirit | **The Rope Pays**: "Every rope-way has a goblin at the top, and every traveller pays at the bottom. Whoever climbs without paying meets a falling stone." |
| modifier | `enemy_attrition` 0.10, `recon_factor` 0.08, `dig_in_speed_factor` 0.06, `army_attack_factor` -0.05 |
| flag | motif `rope_lamp`, alt `ledge` |
| building | `ledge_warren`: holes and lean-tos along a cliff, joined by rope-ways |
| music | `iron_drums` (clatter), or `wind_shrieks` for the high wind |
| unit_group | `goblin_warren` |
| look | small, wiry, long-armed goblins in grimy felt and rope harness; K118 and K121 goblin look (grim, pale or sickly, never cute or green) |

**Signs.**
- **Snaritik: the Cut Rope**, a rope cut through above a falling stone, bone white on crag grey. The warren's tale is of the day an Aenoran column climbed the coast mountains and the goblins cut the rope-way above it.
- **Rikskrit: the Rope-Lamp**, a lamp hanging from a rope-way strung between two crags, lichen yellow on dusk grey (lead, 13 November 2026; it replaces the ledge under a high wall of rock, which tripped the wall-motif rule: the Great Wall is a natural range, nobody's built wall). Rikskrit's lamps on the Wall's face are the only lights the Greenland shepherds see at night.

## 2. Northern men of Kvitloch: the White-Loch Folk (new)

**Who they are (proposed).** Kvitloch is Coldic for "white lake": a glacial lake in the northern valley under the Great Wall, beside Teste and Medek. Its people are Coldic-speaking men from the Cold Lands. In the Second Age's long winters (the famines of the long grief) ice-clans followed the seal herds over the frozen northern sea and came ashore in the Magical Lands; the lake elves sheltered them one night and sent them on at dawn, and they climbed to the one lake no elf wanted, under the Wall, where the ice lies half the year. They kept the sledge they came on and still fish through the ice. Their neighbours in Teste, also refugees, are their closest friends; the Gloaming beyond the fens is the neighbour they do not name.

| Field | Proposal |
|---|---|
| id | `white_loch_folk` |
| name | White-Loch Folk |
| adjective | White-Loch |
| people | men |
| language / dialect | `coldic` / `loch` (kept old Coldic forms, borrowed Sylvan words for trees and boats) |
| faith | `winter_hearth`, secondary `kindred_song` (learned from the elves) |
| tier | 3 |
| magic | `wary` |
| palette | ice white `#dfe6ea`, loch blue `#3f6a80`, seal brown `#5a4838` |
| icon | `ice_sledge` |
| spirit | **The Sledge Kept Ready**: "The clans came over the ice with nothing but their sledges, and every hall still keeps one ready by the door. They fish through the ice, hunt the Wall's slopes and leave in winter when they must." |
| modifier | `winter_attrition_factor` -0.15, `acclimatization_cold_climate_gain_factor` 0.15, `recon_factor` 0.06, `production_speed_buildings_factor` -0.04 |
| flag | motif `sledge`, alt `fish` |
| building | `ice_lake_hall`: turf and stone halls on the loch shore with fishing huts out on the ice |
| music | `northern_throat` |
| unit_group | `winter_crown` |
| look | fur-hooded, windburnt, braided men; the Cold Lands' look with elven-made bows |

**Sign: the Crossing Sledge**, an empty sledge, ice white on loch blue. It is the sledge of the crossing, kept in the hall at Jokulhalv.

## 3. Naitalor's men: reuse Teste Valley-Folk (recommended)

**Who they are (proposed).** Naitalor is Aenoran, "the new stone" (*nai* new + *tal* stone). It holds the upper Andos valley inside the Great Wall. In 3A 150 the families that fled Elzon's Order over the Kingson Pass split at the lake: most followed Halvar and the swallows down to the Teste Vale (adopted root), and the rest went upriver to where the Andos comes out of the Wall, and built in stone because the elves would not let them fell the trees. They are the same people as Teste, with the same Aenoran speech and elven manners, but they quarry and build rather than farm.

- **Recommended: reuse `teste_valley_folk`** as the primary culture, with Naitalor added to its countries. The two realms are kin, which K122's "a people's land stays together" allows across two realms.
- **Alternative: a new `upper_andos_folk`** (Aenoran, dialect `old_ranger`, faith `lamp_furrow`, icon `squared_stone`, building `quarry_stone_hall`, music `woodland`, unit_group `aenoran_blue`, spirit "The Stone the Elves Allowed", modifiers `production_speed_buildings_factor` 0.06, `dig_in_speed_factor` 0.06, `land_reinforce_rate` 0.04).

**Sign: the First Stone**, a squared building-stone with a chisel mark, pale grey on vale green: the first stone set at Litemur.

## 4. Lebsahia (Rift coast men): reuse Quay-Folk

The map lane's choice stands: `quay_folk` (Alerhic), as at Luv-zhise. **Sign: the Mooring-Post**, a mooring-post with a rope coiled round it, quay silver on rift teal. A new Rift-coast men culture is possible if the owner wants Lebsahia to stand apart from Luv-zhise.

## 5. The elven realms

### The Middle Lands three: the Stayed Houses (new, recommended)

**Who they are (proposed).** Elves lived in the forests of the Middle Lands before Aen's union. Most houses withdrew east as the crown's farms spread; the Kingdom Forest Company is one lost house that never went east. Three more stayed in forests the crown never cleared: the north-coast forest (Faenveniel), the Ulgus forest on Selen's west (Aellaethadorn) and the Noloreh coast forest (Nerivaellora). They keep the old western speech and treat with Aenor as neighbours, never as subjects.

| Field | Proposal |
|---|---|
| id | `stayed_houses` |
| name | the Stayed Houses |
| adjective | Stayed-House |
| people | elves |
| language / dialect | `sylvan` / `old_west` (as the Kingdom Forest Company) |
| faith | `kindred_song` |
| tier | 3 |
| magic | `natural` |
| palette | old-forest green `#3a5a3a`, bark grey `#8a8270`, silver `#d8dcd8` |
| icon | `rooted_door` (a hall door between two trunks) |
| spirit | **The Houses That Stayed**: "When the other houses went east, these stayed in the old forests of the Middle Lands. Aenor has never cleared their woods, and they have never asked its leave." |
| modifier | `recon_factor` 0.08, `army_defence_factor` 0.06, `experience_gain_army_factor` 0.05, `conscription_factor` -0.05 |
| flag | motif `tree`, alt `door` |
| building | `forest_hall_west`: long timber halls among old trees, roofs grown over with moss |
| music | `elven_voices` |
| unit_group | `elven` |

**Alternative:** reuse `kingdom_forest_elves` for all three, which makes the four western houses one people.

**Signs.**
- **Faenveniel ("coast valley"): the Salt Oak**, an oak with its roots in the waves, silver on sea green. The house's oldest tree stands on the shore and drinks the sea.
- **Aellaethadorn ("land of the holy wood"): the Unloosed Arrow**, an arrow pointing down across an oak leaf, silver on deep green. The house swore in Aen's time never to loose an arrow at the crown's men, and taught Selen's rangers the bow instead.
- **Nerivaellora: the Wind-Bent Pine**, a pine leaning hard to one side, green on pale sky. Its forest faces the open sea wind and the Noloreh plains, where the horse-folk ride.

### Umbalaeth: Council Elves (reuse), and a name question

`forest_council_elves` fits a house of the Magical Forest's council living under the Great Wall. **Name question:** in Sylvan *Umbalaeth* is "grave-wood" (*umb-* grave + *laeth* forest), odd for the Living Forest; the dark elves could take that name for their own realm, and Umbalaeth could take another generated name. **Sign: the Living Bough**, a cut bough still putting out leaves, green on silver.

### Vardorn: the Ashgrove Houses (new)

**Who they are (proposed).** The Fallen Forest between Lccimio and the Magical Forest is the forest that burned in the Third Age, when the elves of the Magical Lands held their own lands against Elzon's armies (established: they resisted Elzon to defend their territories). The houses that held it lost every tree and stayed. They are replanting it a tree at a time, and their oldest saplings are now four hundred years old.

| Field | Proposal |
|---|---|
| id | `ashgrove_houses` |
| name | Ashgrove Houses |
| adjective | Ashgrove |
| people | elves |
| language / dialect | `sylvan` / `high` |
| faith | `kindred_song` |
| tier | 3 |
| magic | `natural` |
| palette | ash grey `#7a7670`, new-leaf green `#7aa04a`, char black `#2a2826` |
| icon | `seedling_stump` |
| spirit | **The Replanting**: "Every elf of the Ashgrove plants a tree in the burned land and tends it for life. They remember the fire and the hand that lit it." |
| modifier | `production_speed_buildings_factor` 0.06, `army_defence_factor` 0.06, `stability_factor` 0.04, `army_attack_factor` -0.04 |
| flag | motif `seedling`, alt `tree` |
| building | `ash_grove_hall`: halls built from the burned trunks, among young trees |
| music | `elven_voices` |
| unit_group | `elven` |

**Sign: the Seedling in the Stump**, a green seedling growing from a black stump, green and black on ash grey.

## 6. The orc realms

### Skurmoroth (Middle Lands): Wild Holds (reuse)

**Roots (proposed).** Elzon's long occupation of Aenor in the Third Age used changing armies; among them were orc bands brought from the Dark Lands to hold the southern passes. When the Order fell they were left behind, took the high summer pastures of the southern Gigantic range, and have held them since against Aenor and Kingson. A border there shows an old dispute: Aenor claims the pastures as crown land the Order stole, and Skurmoroth holds them as the wage it was never paid.

**Sign: the Horned Cairn**, a cairn of stones topped with a goat's horns, bone on brown: every summer pasture of the holds is marked with one.

### Zarghoroth (Magical Lands): Iron Clans (reuse)

**Roots (proposed).** In the Third Age Elzon sent an iron-clan war-band east through the Kingson Gate against the elves of the Magical Lands, who were holding their own forests against him (established). The elves let it through, then shut the gate's east forts behind it. Cut off from home, the war-band dug in in the Great Wall's eastern foothills along a river, *zargh* in Orcish. It is still there and it still forges. Zarghoroth claims the Kingson Gate's east forts as its road home, and whoever holds them has kept them shut ever since. The map lane's revision 3 uses those forts for this dispute: the Nolorim passes lie far to the south, so the first draft's Nolorim tie is dropped.

**Sign: the Shut Pass**, an anvil standing in a mountain notch, iron grey on ember red: the war-band that could not go home and forged a hold where it stopped.

## 7. The goblin realms

### Skribik (Middle Lands): Goblin Warrens (reuse)

**Roots (proposed).** Skribik lies on the outer slope of the range between Kingson and Burrikkrit, the hobgoblin king's realm (`king_warrens`). It is the warren that would not take the king's crown, and is therefore `goblin_warrens`, not `king_warrens`. Burrikkrit claims it; Skribik pays nobody.

**Sign: the Lamp in the Fist**, a goblin's fist holding a lamp up, hoard gold on cave black. No crown over the lamp, as the king's warrens have.

### Glitritik (Magical Lands): Goblin Warrens (reuse)

`spring_warrens` is the warm-spring goblins of the southern Cold Lands, so Glitritik's deep-forest river valley between the Magical Forest and the Mushroom Forest takes the plain `goblin_warrens` (the map lane adopted it in revision 3); the goblins trade with the mycids for glowing caps.

**Sign: the Glow-Cap Lamp**, a lamp whose flame is a glowing mushroom cap, pale green on river brown.

## 8. Open points for the map and content lanes

- The roster rows, tags, country files and the K116 population are written only after the owner approves; the culture rows above are then added through the content builder, never by hand.
- New modifier values are proposals inside `cultures_game.json`'s `bounds`; the culture check (`max_pair_similarity` 0.6) must pass for each new row against its nearest neighbour.
- Flags: one set per realm through `hoi4_imagegen` on gpt-6-luna, each from its sign above (flag lane).
