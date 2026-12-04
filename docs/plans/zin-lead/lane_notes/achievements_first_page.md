# Achievements lane: inventory and first page (27 November 2026)

## Inventory

- ZIN ships 9 achievements, all of the deep past (common/achievements/zin_deep_past.txt, unique_id zin_aoaz, icons drawn). common/achievements.txt only overrides the base game with one inert entry.
- Designed but never built: 8 in docs/specs/04_mechanics/einar_watch.md, 4+4+5 in docs/plans/aenor_fall (k162, k180, plan.md), 7 in the Perils of Aoaz spec (unbuilt system), hooks in the troll-lands and kinds_c trees.
- The awards are hidden in the interface: the main-menu achievement corner and career profile (ui_frontend.mjs) and the pause-menu button (ui_dialogs.mjs) are parked off-screen under docs/specs/07_interface/06_career_honours.md (its open question 1). Until a UI lane shows them, no achievement can be seen.

## First page (22)

Every achievement is possible only from the 4A 1748 start, for the realm named. Conditions are the exact script lines; every flag, focus, tag and site trigger was checked against the applied script.

### The Ends of the Age

**The Heir Comes Home** (hard, any realm that crowns Einar): Crown Einar King of Aenor in your own court, and let the age end with the Lost Cause.

    has_global_flag = zin_ending_lost_cause | has_country_flag = zin_aenor_einar_crowned_here

    icon: a plain iron circlet set down on an oak stump, one green leaf caught in it

**Ash Over Parim** (very hard, Puvulan): As Volgan's Puvulan, bring the age to its end as the Children of Volgan: Parim in your hand or a client's, the body unbroken, the heir uncrowned.

    has_global_flag = zin_ending_children_of_volgan

    icon: a white city's spire half buried in falling ash under a red sky

**Ashes Make a Throne** (very hard, the Worshipdom): As the Worshipdom, see the Deliverer rule Aoaz from the Ashen Throne.

    has_global_flag = zin_ending_ashen_throne

    icon: a tall throne of grey ash with a sunburst halo behind it

**Not One Bell Rings** (legendary, Umbravel): As Umbravel, let the dead hold the world until the Silent World falls on Aoaz.

    has_global_flag = zin_ending_silent_world

    icon: a cracked temple bell hanging still in black fog

**The Gilt Never Fades** (very hard, Aenor): As Aenor, keep the Golden King alive and on his throne until the age is judged for the Golden Court.

    has_global_flag = zin_ending_golden_court | NOT = { has_global_flag = zin_golden_king_dead }

    icon: a gilded crown on a velvet cushion, a little gold leaf flaking off

**Both Shores of the Strait** (hard, Lerendor): As Lerendor, turn the Treaty of the Narrow Strait into Leren supremacy and end the age as master of both shores.

    has_global_flag = zin_ending_strait_master

    icon: a whale-prowed ship between two cliff towers, a chain across the water

**A Western Hand on Parim** (hard, Gunwyn): As Gunwyn, cross the sea, rule Parim as the Western Regency, and end the age with a western crown over the lake.

    has_global_flag = zin_ending_western_crown | has_completed_focus = zin_gunwaith_the_western_regency

    icon: a western clan spear planted beside a lake city's gate

**One East, No False God** (hard, Noris or Stabilo): As Noris or Stabilo, unite the East under your own seat with the Deliverer dead or never its king.

    has_global_flag = zin_ending_eastern_king | OR = { has_completed_focus = zin_noris_one_east_under_furvior has_completed_focus = zin_stabilo_one_east_under_postondoroth }

    icon: two caravan roads meeting under one well-crown, a broken sun mask in the sand

### The Fall of Aenor

**One Oak, Many Crowns** (very hard, any realm of the fall): Swear the Oak Oath while twelve crowns stand sworn under the Moot Tree, and not one of them brought in by the sword.

    has_country_flag = zin_oak_oath_sworn | check_variable = { global.zin_oak_sworn > 11 } | NOT = { any_country = { has_country_flag = zin_oak_chartered_by_sword } }

    icon: a great oak with twelve small crowns hung from its branches

**The Lamp Over the Lake** (very hard, the Worshipdom): As the Worshipdom, proclaim the Kingdom of Light before 4A 1757 and hold Parim and Selen with eight sworn realms beneath you.

    has_cosmetic_tag = zin_kingdom_of_light | date < 1757.1.1 | any_controlled_state = { zin_is_site_parim = yes } | any_controlled_state = { zin_is_site_selen = yes } | check_variable = { num_subjects > 7 }

    icon: a hanging temple lamp shining over still lake water

**The Mask Before the Feast** (very hard, Aenor): As Aenor, tear the Deliverer's mask off before the Kingdom of Light is proclaimed, keep the Golden King alive, and still hold Parim in 4A 1756.

    has_global_flag = zin_afrit_unmasked_early | NOT = { has_global_flag = zin_golden_king_dead } | date > 1755.12.31 | any_controlled_state = { zin_is_site_parim = yes }

    icon: a golden sun mask split in two on a feast table

### The Great Realms

**Not a Step North** (very hard, Mirolon): As Mirolon, never let the Ember host take the realm, see Volgan's body broken, and stand free in 4A 1758 as the Free South.

    has_completed_focus = zin_mirolon_the_free_south | NOT = { has_global_flag = zin_mirolon_fallen } | has_global_flag = zin_volgan_body_destroyed | date > 1757.12.31

    icon: a watchtower on a pass, a red ember stopped at its foot

**Out of the Shadow** (hard, Goldoroth): As Goldoroth, be freed from Zol's shadow and make the King's Peace instead of the endless horde.

    has_global_flag = zin_goldoroth_freed | has_completed_focus = zin_goldoroth_the_kings_peace

    icon: a dark iron crown with green light breaking through its cracks

**Every Bar at Its Hearth** (hard, Dondor): As Dondor, answer the War of the Hearth-Iron by taking Cocanoor, the dark king's own seat, before 4A 1752.

    has_global_flag = zin_first_war_hearth_iron | any_controlled_state = { zin_is_site_cocanoor = yes } | date < 1752.1.1

    icon: an iron bar laid across a glowing hearth

**The Runaways Come Home** (hard, Coldor): As Coldor, raise One Banner of the Ice and bring Melkgard to heel, as a subject or gone, before 4A 1754.

    has_completed_focus = zin_coldor_one_banner_of_the_ice | OR = { NOT = { country_exists = MLK } MLK = { is_subject_of = ROOT } } | date < 1754.1.1

    icon: a white banner over a fire kept in a stone ring of snow

**Under One Bough** (hard, the Magical Forest): As the Magical Forest, raise the Kindred of the Woods, lead it, and see the woods endure with no feud between Herrodon and Andos Enda.

    has_global_flag = zin_elves_kindred_formed | has_country_flag = zin_elves_kindred_leader | has_completed_focus = zin_magical_forest_woods_endure | NOT = { has_global_flag = zin_elves_feud }

    icon: one silver bough sheltering many small elven lanterns

**Lerion Sees the Crowning** (very hard, Gala): As Gala, keep High Lord Lerion alive until Einar is crowned.

    has_global_flag = zin_einar_crowned | NOT = { has_global_flag = zin_lerion_dead } | has_completed_focus = zin_gala_what_death_cannot_end

    icon: an elven circlet resting on a rain-wet stone under a pale sun

**The Servant Stays** (very hard, Umbravel): As Umbravel, send Kusven forth and never let him be forced back, to the last day of 4A 1759.

    has_global_flag = zin_kusven_forth | NOT = { has_global_flag = zin_kusven_withdrawn } | date > 1759.12.31

    icon: a tall black-robed spirit standing in a field of grey grass, unmoving

### Peoples, Lands and Feats

**Sung Home Across the Ice** (medium, the Yeti Lands): As the Yeti Lands, sing the herds home across the Long Ice.

    has_global_flag = zin_long_ice_sung_home

    icon: a yeti's horn raised over a line of shaggy herd beasts on blue ice

**No Masters in the Hills** (hard, any orc realm): As any orc realm, sit in the Free Moot of the Dark Lands and hold eight states of your own.

    has_country_flag = zin_dark_moot_member | num_of_owned_states > 7

    icon: a ring of standing stones with a broken iron yoke in its middle

**From One Hearth** (very hard, any realm of one state): Start with a single state and rule twenty before the age ends.

    num_of_owned_states < 2 | num_of_owned_states > 19 | date < 1760.1.1

    icon: a single hearth fire with twenty sparks rising from it

**Four Seats in One Hand** (legendary, any realm): Hold Parim, Nafeher, Šodolôro and Furvior at the same time.

    any_controlled_state = { zin_is_site_parim = yes } | any_controlled_state = { zin_is_site_nafeher = yes } | any_controlled_state = { zin_is_site_sodoloro = yes } | any_controlled_state = { zin_is_site_furvior = yes }

    icon: four city seals of four lands gathered in one gauntlet
