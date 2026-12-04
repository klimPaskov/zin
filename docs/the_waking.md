# The Waking

The source design is `docs/specs/04_mechanics/the_waking.md`; this page says how the mechanic works in the mod, how it ties into the other systems, the icons it uses and what could be built next.

## What it does

Umbravel starts with a great host of the dead, the First Eshbein, and almost no living manpower.
The host is bound in the dead north: Umbravel cannot declare war, so it cannot leave its own land.
Every month Umbravel counts the dead of the world's wars; when the count passes a threshold, a stage of the Waking comes and unbinds more.
The dead also go into a hoard that refills the hosts and pays for new ones, so Umbravel grows only when the living kill each other.

## How it works, step by step

1. **Start.** `on_startup` runs `zin_waking_startup`: the count, the stage and the thresholds are set from the script constants, and every country's mark `zin_dead_seen_k` is set to what it has already lost.
2. **The month.** Umbravel's own `on_monthly_<ZOL>` hook runs `zin_zol_monthly`, which calls `zin_waking_monthly` first:
   1. `zin_waking_count_dead` passes once over every country, adds the rise of its `casualties_k` since its mark, weighted (a dark war 1.5, a dishonoured war 2, burned dead half, quarter given three quarters), and moves the mark;
   2. `zin_waking_add_dead` adds the month to the count `global.zin_waking_dead` and to Umbravel's hoard `zin_waking_hoard`;
   3. `zin_waking_update_stage` reaches each stage whose threshold the count has passed and sets the next threshold for the category text;
   4. the month's dead raise the Presence a little (`zin_zol_add_mistake_power`);
   5. from the Long Stillness, land Umbravel holds outside its own takes the Land Made Waste;
   6. at the Last Stirring, holding enough states sets the Silent World.
   Then `zin_war_feed_deathless` moves a quarter of the hoard into manpower and bonds.
3. **Deeds.** `on_declare_war` (an oath broken), `on_capitulation` (a sack), `on_annex` and `on_civil_war_end` add lumps of dead; an oath-breaker is dishonoured for two years and every death in its wars counts double.
4. **Stages.** The Waking opens the rising of the Presence (`zin_zol_can_rise`), the Servant's Hour lets Kusven come forth (`zin_kusven_can_come_forth`), the Long Stillness silences held land, the Last Stirring opens the Silent World. Each stage adds to the Gathering Dark.
5. **Decisions.** Umbravel: A Guest at the Court, The Old Grudge, A Boat That Does Not Come Home, and Raise a Host (paid from the hoard). The living at war: Pyres for the Fallen and Give Quarter, whose effect on the count is hidden.
6. **The beasts.** On the Bloody Forest's own monthly hook, once the realm is Zol's beasts (`zin_beasts_of_zol`), from the first day and rarely, the beasts take a village in a neighbour's border state at night (`zin_waking.20`: people and a little of the state's worth lost, dread in the neighbours, then night watches, a burned forest edge or abandoned hamlets, each with a cost). The nights come more often at each stage and are rested so they never pile up. Open invasions begin only after the Waking and only once the realm is Zol's beasts (`zin_beasts_of_zol`, set by the roster when its people change).

## How it ties into existing systems

- **Umbravel (`zols_mistake.md`).** The Presence, the bonds of the three orders, the islands, the rising, Kusven and the return of Zol's own fallen all stay; the rising and Kusven's coming forth now wait for the Waking's stages, and the historical catch-ups raise the count as well as the power.
- **The Gathering Dark (`world_tension.mjs`).** Each stage adds to it through `zin_world_add_gathering_dark`; the Presence the dead raise drives its northern source; the world tick's own pass over every country for `global.zin_world_dead_k` is replaced by the Waking's count, which keeps that tally.
- **The warfare slice.** The empty stand-in `zin_war_feed_deathless` is now the hoard's feed; the deathless bonds stay `is_buildable = no`, and the forces module stocks no granted equipment.
- **The forces module.** Umbravel's start is a named row of `data/forces_templates.json`: 24 Deathless Hosts and 6 Umbravel Watch.
- **The first-day wars (`docs/first_day_wars.md`).** They are the first feed of the count.

## Files

| File | Written by |
| --- | --- |
| `common/script_constants/zin_waking.txt` | `modules/mech_waking.mjs` from `data/mech_waking.json` |
| `common/scripted_effects/zin_waking.txt`, `common/scripted_triggers/zin_waking.txt`, `common/scripted_localisation/zin_waking.txt` | the same |
| `common/on_actions/zin_waking.txt` | the same |
| `common/decisions/categories/zin_waking.txt`, `common/decisions/zin_waking.txt` | the same |
| `common/ideas/zin_waking.txt`, `common/dynamic_modifiers/zin_waking.txt`, `common/opinion_modifiers/zin_waking.txt` | the same |
| `events/zin_waking.txt`, `localisation/english/zin_waking_l_english.yml`, `interface/zz_zin_waking.gfx` | the same |
| the rising and Kusven's gates, the month, the start, the host count | `lib/mech_zol_script.mjs` |
| Raise a Host's price | `modules/mech_zol.mjs` |
| the build check | `checks/waking.mjs`, run by `build.mjs` |

## Icons

Every sprite is defined in `interface/zz_zin_waking.gfx` and points at an existing icon of the catalog (`gfx/interface/ideas/zin/<art>.dds`); no new art was made.

| Sprite name (code) | Catalog art | Used by |
| --- | --- | --- |
| `GFX_decision_category_zin_waking_dead` | `zol_sigil` | category The Dead Below |
| `GFX_decision_cat_picture_zin_waking_dead` | `black_isles` | its picture |
| `GFX_decision_category_zin_waking_living` | `beacon` | category The Fallen of This War |
| `GFX_decision_zin_waking_vast_shadow` | `zol_sigil` | A Guest at the Court |
| `GFX_decision_zin_waking_banner_black` | `banner_black` | The Old Grudge |
| `GFX_decision_zin_waking_black_isles` | `black_isles` | A Boat That Does Not Come Home |
| `GFX_decision_zin_waking_beacon` | `beacon` | Pyres for the Fallen |
| `GFX_decision_zin_waking_potent_blade` | `potent_blade` | Give Quarter |
| `GFX_modifiers_zin_waking_beasts_night` | `ashen_waste` | Beasts in the Night |
| `GFX_idea_zin_beacon` (existing) | `beacon` | the idea Quarter Given |

Event pictures are existing ones: `GFX_zin_evt_zol_rising`, `GFX_zin_evt_black_isles_lights`, `GFX_zin_evt_grave_muster`, `GFX_zin_evt_southern_warning`, `GFX_zin_evt_generic_war`, `GFX_zin_news_zol_rising`.
Own art wanted later: a pyre for Pyres for the Fallen and a stilled field for Give Quarter, at the same sprite names, so no code changes when it comes.

## Future plans and suggestions

- More cruel deeds calling `zin_waking_add_dead` (the holds' dead, the burned villages and halls of realm life, the Dark Lands' answer in kind and Volgan's sworn realms already count): a poisoned well in the War of the Seven Wells, Volgan's sacks, the plunder raids of the kinds if their owners judge them killing.
- The Silent World is ending 9 of the world tick (news `zin_world.108`, the Chronicle's heading); still wanted: its super-event package (sourced quote and audio) and an aftermath for the realms that still live.
- Give the Hushed Cape (when the map has it) a muster site of its own after the Waking, so the dead can land in the East.
- A scripted window for the Dead Below, with the count as a meter and the five stages drawn on it, once the interface lane's kit allows it.
- Rumours that grow with the stages for the living: scholars of the Twelve who guess the rule and are laughed at, fishers who refuse to sail.
- Let Glo's cleansing or a burned battlefield return dead from the hoard, so the living have an answer beyond pyres.
