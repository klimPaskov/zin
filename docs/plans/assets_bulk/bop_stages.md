# Balance-of-power stages: how the game changes a side's picture

Written by assets lane h5 on 29 November 2026 for the owner's ruling (answer 377): balance-of-power icons are not static. They should crack or brighten with the value. This note reads the installed game and vanilla, so the design can be decided before any picture is drawn. Nothing here is drawn, installed or scaled.

Sources: the installed game's `common/bop/*.txt` (DEN, FIN, CZE and others), `interface/powerbalanceview.gfx` and `interface/powerbalanceview.gui`, `gfx/interface/bop/`, and the offline wiki page `hoi4_wiki/balance_of_power_modding.md` (cited below by section). The installed `documentation/` folder has no balance-of-power section; the wiki page is the only written reference, and its statements are marked there as vanilla-confirmed or game-tested.

## 1. The value and the two halves

- A balance of power holds one value from -1 to 1 (`initial_value` in the file).
- The `left_side` owns [-1, 0) and the `right_side` owns [0, 1]. The side shown on each half is set when the balance is created (`set_power_balance`), not in the file.
- A side has no power of its own. It changes the icon and the text used in scripted localisation, and its range modifiers apply while the value sits in that range (wiki, Balance of power, "a side having power only has a cosmetic impact").

## 2. The ranges are value bands, and each side has several

Each side's `range` blocks are bands of the value (`min`, `max`), and each band carries a `modifier` block and optional `on_activate` and `on_deactivate` effect blocks. Examples from the ZIN files:

| ZIN balance | Side | Range | Band |
| --- | --- | --- | --- |
| `zin_crown_hand` | `zin_hand_gold_side` | `zin_hand_gilded` | -1 to -0.6 |
| `zin_crown_hand` | `zin_hand_gold_side` | `zin_hand_golden` | -0.6 to -0.2 |
| `zin_crown_hand` | `zin_hand_iron_side` | `zin_hand_iron` | 0.2 to 0.6 |
| `zin_crown_hand` | `zin_hand_iron_side` | `zin_hand_ironbound` | 0.6 to 1 |

The ZIN balances have no `on_activate` or `on_deactivate` block at all (`grep set_power_balance_gfx common/bop/zin_*.txt` returns zero), so the picture never changes: each side shows its one `icon` in every band.

## 3. The stage switch is an effect, not a value

The picture changes only through the `set_power_balance_gfx` effect, called from a range's `on_activate` (when the value enters the band) and reversed in its `on_deactivate` (when it leaves):

```text
set_power_balance_gfx = {
    id = <balance id>
    side = <side id>
    gfx = <sprite name>
}
```

Vanilla uses it in 38 of the 218 range blocks (wiki, Balance of power, "on_activate and on_deactivate"). Three vanilla examples:

- **Denmark, welfare side** (`common/bop/DEN.txt`, the `DEN_welfare_max_range` band from -1 to -0.9): `on_activate` sets `GFX_bop_DEN_welfare_improved_side`, and `on_deactivate` restores `GFX_bop_DEN_welfare_side`. So the improved picture is shown only in the extreme band, and the standard picture elsewhere.
- **Czechoslovakia, army readiness** (`common/bop/CZE.txt`, around lines 135 to 150 and 270 to 300): one range sets the right side to `GFX_bop_CZE_army_readiness_good_improved_side` and the left side to `GFX_bop_CZE_army_readiness_bad_side`; another sets the left side to `..._bad_improved_side` and the right to `..._good_side`. So the same balance shows a different pair of pictures in different bands.
- **Finland, bad side** (`common/bop/FIN.txt`, the low-trust band from -0.6 to -0.1 at line 100 onward): `on_activate` sets the bad side to `GFX_bop_FIN_[GetLeaderBopIcon]_bad_improved_side` and the good side to its standard picture. A later band (around line 180) sets the bad side to `GFX_bop_FIN_bad_rubble_side`. Finland also shows the picture named by the country's leader, through a dynamic sprite name.

So the answer to "which value switches standard to improved, and normal to bad" is: no single value does it in the engine. Each balance decides, band by band, which picture each side shows, in its own script. A band can switch a side to any sprite name, including a name that depends on a leader or a country.

## 4. The picture set vanilla uses

Vanilla declares, for one side, the standard sprite and any of these variants, each as a separate `spriteType` in `interface/powerbalanceview.gfx` pointing at `gfx/interface/bop/<name>.dds`:

- `GFX_bop_<side>_side` (standard, the picture in the balance's default band)
- `GFX_bop_<side>_improved_side` (strengthened, used in a high band)
- `GFX_bop_<side>_bad_side` (weakened, used when the side is losing)
- `GFX_bop_<side>_bad_improved_side` (weakened side in its strengthened band, as in CZE and FIN)
- `GFX_bop_<leader>_<side>_..._side` (a leader-specific set, FIN) and `..._rubble_side` (a ruined side, FIN)

The 86 `_side` sprites in `gfx/interface/bop/` are the full vanilla set. The four-state pattern in the owner's wording (standard, improved, bad, bad_improved) is the one vanilla uses per side. The choice of which band uses which picture is design, not engine: vanilla does not give cracks or brightness any special meaning beyond the sprite's own art.

## 5. How many stages are possible

- The engine places no limit on the number of ranges per side or on the number of sprite names. DEN's welfare side has four ranges for two pictures, so the number of bands and the number of pictures are independent.
- A side's sprite must be declared once in an interface `.gfx` file (`spriteType` with `name` and `texturefile`), or the picture does not load (wiki, the `icon` key: an undefined spriteType gives no icon). ZIN's current side sprites are declared in `interface/zin_own_sprites.gfx`; every new stage needs its own declaration there.
- The window (`interface/powerbalanceview.gui`) draws the left side at x 20, y 84 and the right side at x 458, y 84 (`left_power_icon`, `right_power_icon`), with its own bar, needle and bulb sprites. The side pictures are the only thing a balance swaps.
- The game also provides frame-animated sprites for the window itself (`GFX_bop_glow_effect` with 2 frames, `GFX_bop_bulb` and `GFX_bop_bulb_L` with 3 frames). A side picture can animate only as a `frameAnimatedSpriteType` with real frames. A transform-only animation of one still is not allowed (the frame-animation skill). This is possible in the engine, but no vanilla side uses it, so it is not part of the first design.

## 6. What this means for ZIN

1. The current ZIN sides have one picture each. Staging needs `set_power_balance_gfx` blocks in the ranges of `zin_crown_hand`, `zin_frost_hall` and `zin_warden_council`, with each side's standard picture restored in `on_deactivate`. Those are gameplay-file edits, and they need the decision owner's approval and a balance review (the wiki's rule for effects that change a balance). They are not part of the picture work.
2. Each stage picture is a separate sprite: `GFX_bop_<side id>_side` for standard, `GFX_bop_<side id>_improved_side`, `GFX_bop_<side id>_bad_side` and `GFX_bop_<side id>_bad_improved_side` (for ZIN's `zin_hand_gold_side`, the names are `GFX_bop_zin_hand_gold_side_side`, `GFX_bop_zin_hand_gold_side_improved_side`, and so on). Each must be declared in `interface/zin_own_sprites.gfx`.
3. The four-picture set matches vanilla, so the window needs no change. More stages (for example a cracked picture at three bands) are possible with more ranges and sprite names. The owner should decide the count after seeing one pair.
4. The owner's wording maps naturally onto bands: a side is brighter (improved) toward its own far end of the value, and cracked (bad) when the value is pulled away from it. For the gold side, the far end is the gilded band (-1 to -0.6). The inner band of a weak side is the candidate for the bad picture. The exact bands are a design decision for the concept pair.

## 7. Open points before any scale-up

- Whether each stage is a separate sprite, or a single sprite with a frame animation driven by `frameAnimatedSpriteType`. Vanilla uses separate sprites, so the first pair follows that.
- Whether the owner wants more than four pictures per side. Nothing in the engine stops it.
- Whether the BOP's text (scripted localisation of the side) changes with the stage. The wiki says the side's text changes with the side; a stage text is not shown in vanilla.
- The concept pair: one balance's two sides, all four stages each. The next step, drawn only after this note is read.

## 8. Limits of this reading

- Read from files and the wiki only. The game was not launched, as the project rules require. The claims about the window's layout come from the gui and gfx files and are not checked on screen.
- The wiki's game-tested statements (the `has_rule` and `GetActiveRangeRuleDesc` checks) come from a 1.19.4.1 Live Tools run on 2 November 2026; the BOP stage mechanism above is vanilla-confirmed and was not re-tested on ZIN.
