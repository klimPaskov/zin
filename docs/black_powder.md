# Black powder: a late discovery

**Status:** the owner's ruling (answer 24 of 21 November 2026, K222, superseding K19): nobody possesses guns at the start, and black powder is a late, rare discovery, a costly turning point at the end of a long game and never a common weapon.
The gate described here is the lead's design of 21 November 2026, proposed; the design table is `docs/specs/03_gameplay/01_warfare.md` section 11.8.
Nothing here has been seen in a running game: it is checked on generator output only.

## What it does

No realm begins the game with black powder.
Bombards and hand-guns, the only powder weapons of the ruleset, appear only in the last quarter-century of the sandbox and only for a few realms that discover powder or buy its secret.

## How it works, step by step

1. **At the start.** No country history sets the flag `zin_gunpowder` or grants a powder technology (`modules/countries.mjs` writes no flag; the roster has no `gunpowder` field; `data/technologies_packages.json` has no powder list).
   The starting templates (`data/forces_templates.json`) keep their powder options first, but the builder uses the first option whose sub-units the realm has unlocked, so at the start every realm takes its next option: two archer battalions in a Line Host, trebuchets or catapults in a Siege Park or Siege Band.
   Army sizes do not change (1,203 divisions before and after); the stockpiles follow the templates (Aenor, for example, holds more bows and catapults and no hand-guns or bombards).
2. **The discovery.** The technology Black Powder (`zin_tech_black_powder`, Engines and Walls) is the gate.
   - Who sees it: the four dwarf holds Kunhrim, Hrakbrund, Brundahrim and Gromkerm and the two great crowns of the East, Noris and Stabilo (group `powder_finders` in `data/technologies_warfare.json`), and any realm of men that already holds the flag.
   - When: `allow = { date > 1776.1.1 }`, and its start year 1776 adds the engine's ahead-of-time cost on top.
   - What first: a hard dependency on Great Engines.
   - Cost: 6, twice the late cost rule.
   - On research: `set_country_flag = zin_gunpowder` and a redrawn technology tree.
3. **The line behind it.** The other eleven powder technologies are visible only under the flag (group `powder` = `men+flag:zin_gunpowder`) and cost 4 each; their years run from 4A 1780 to 1799 in the five late rows added to the tree (`data/technologies.json` bands 30 to 38), and the equipment variant years follow them (`data/warfare_equipment.json`).
   Equipment production stays gated by the flag (`can_be_produced`).
4. **Spread.** A dwarf hold that has researched Black Powder can take The Powder Secret in the shared delving holds tree (now available only with the technology) and then sell the secret; the event `zin_shared_delving_holds.2` (*Pay their price*) sets the flag on the buyer, so it can research Black Powder itself. Every focus that offers the sale requires Sell the Powder, which follows The Powder Secret; Brundahrim's Fire for the Crossing still grants its unity without it, but offers Gunwyn the powder only once the hold sells it.
   The event grants no equipment.
5. **AI.** No weight was changed. The date, the finders-only visibility and the doubled cost keep the AI from reaching powder early; once a realm has the flag, the powder AI templates and the production strategy `zin_default_production_powder` apply as before.

## The build check

`tools/content/checks/start_powder.mjs`, run by `build.mjs` among the late gates, fails the build when a country history sets `zin_gunpowder` or grants a powder technology, when a starting division template fields a powder sub-unit, or when a starting stockpile or production line holds powder equipment. It also fails when a focus, decision, event, scripted effect or on_action can hand out powder (the flag, a powder technology, powder equipment or a powder sub-unit) before `zin_gunpowder` is set. A hand-out must sit under a powder guard: `has_tech` of a powder technology, `has_country_flag = zin_gunpowder` or `has_completed_focus` of a guarded focus, at the top level of the focus's `available`, the decision's `visible`, `available` or `allowed`, the event's or option's `trigger`, or the `limit` of an enclosing `if` (a test under `OR` or `NOT` guards nothing). A focus is also guarded when every alternative of one of its prerequisite groups is, and an event when its trigger is or when every place that fires it is guarded. Scripted effects and on_actions may hold no hand-out at all.
It finds the powder set from the staged files: an equipment archetype is powder when its `can_be_produced` tests `zin_gunpowder`; its variants, the sub-units that need it and the technologies that unlock either (or show only under the flag) follow.
Tests: `tools/content/start_powder.test.mjs`.
On the tree as it stood before this change the check reports 130 problems (16 flags, 64 technology grants, 35 templates, 15 stockpile lines); on a partial scratch build of the countries, technologies, warfare and forces modules it reports none.

## Interactions

- Delving holds tree (`docs/design/focus/shared_delving_holds.json`): branch D and the five buyer focuses wait for the discovery; the texts that dated powder to 4A 1561 and 1612 were rewritten.
- Burrikkrit's Fire-Pots focus describes pitch and quicklime, not powder.
- Institutions: neither powder archetype can be licensed or lent.
- The dwarves' system (behind `ZIN_PEOPLES`, `docs/peoples_systems.md`): a hold with `zin_gunpowder` may Sell the Powder to a realm without it, at most twice (`zin_pp_dwarves.12` sets the flag on a buyer that pays; guarded by the decision's `visible`, as the build check asks).

## Icons

No new icon. The powder technologies, equipment and sub-units keep their sprites: `GFX_zin_tech_<key>_medium` in `interface/zin_technologies.gfx` (textures `gfx/interface/technologies/zin/zin_tech_<key>.dds`), the equipment sprites in `interface/zin_equipment.gfx` and the unit sprites in `interface/zin_units.gfx`.

## Not done here

- The lore text of the world data was corrected on 21 November 2026 (worker 6): `world/characters/*.json`, `world/history/*.json`, `world/cultures.json` and `cultures_new.json`, `world/heirs.json`, `world/character_traits.json` and one banner meaning in `world/heraldry.json` place no powder at the start.
  Where a chapter says what a realm does instead, the text follows it: Burnikit sells lamp-oil, sulphur and traps; Dolon's forges make lava-hardened iron and obsidian blades; the Road-Fire lights Brundahrim's forges and tempers its steel; Daskund hires out sappers and engine-builders; Kradlon is ruled by the shore guilds; Burrikkrit's fire-pots are pitch and quicklime.
  Elsewhere bombards became siege engines, trebuchets or springalds, powder-men became crossbowmen or axe-men, Drak's Furnace Year is the first Furnace steel, and Noris's oath is the Engine Refusal. These replacements are the lead's working assumptions of 22 November 2026, not owner canon: no chapter settles them. [N; lead's ruling]
  The advisor trait `zin_adv_powder_master` keeps its key and is named Master of Engines; the history option keys `noris_takes_powder`, `drak_sells_powder_widely`, `dolon_sells_powder` and the character key `zin_burnikit_powder` keep their keys.
  `data/late_character_homes.json` names powder only in its owner note.
- Still describing powder at the start, outside the world data: the heraldry charges and devices of `world/heraldry.json` and `world/heraldry_additions.json` (Drak's powder cask, Burnikit's powder pouch, Dolon's salt-and-sulphur charges, the dwarf holds' powder horn, powder keg and bombards, the tincture "powder black", Brekund's powder-keg banner), which describe drawn flags and belong to the flag lane.
- The shared delving holds tree (`docs/design/focus/shared_delving_holds.json`) dates no powder to the start: branch D and the buyer focuses wait for the discovery, and The Fire-Hold Endures, which a hold can reach without it, speaks of the Road-Fire's forge (22 November 2026). The staged localisation shows the older texts (*Bombards for Sonargur*, the fire-hold's 4A 1561) until the next build.
- The tree's look in the game (the five new rows of Engines and Walls and Arms and Armour) was checked by the layout tests and the technology lint on scratch output, not rendered.

## Future plans

- A news event when the first realm finds powder, so the turning point is seen by the whole world.
- A rumour chain that lets a crown of men steal the secret by intrigue instead of buying it.
- Fortress technologies that answer the bombard (the star forts of the walls line could need the powder age).
