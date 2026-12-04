# Flags v2, South, Sun and Isles: after answers 148 and 149

Worker 7's rulings on the answer-148 list: Goodin's spear is the realm's identity (`symbolic_object`); Ombarat's sunk crown is its story and does not count against the quota; the start-arms changes are approved (Wahatud's blue roundel with a white wavy bar, Shindor's white chevron, Tamoyyan's wave-bars, Sidea's red wave-line); rank-mark crowns may appear in four or five Dominions, each placed differently, with a gold chief or bend in two of them.

Answer 149 (no border, outline, hem or edge strip; Shadows not built on bones and skulls) changed the start arms of nine realms: the south's white hoist band, the Lands of the Sun's gold noon curve and Verde's lattice band are gone. Ombarat's arms are unchanged.

## Dispositions

The designs live in `tools/content/data/world/heraldry_v2.json` `realms[TAG]` (text replacement; worker 7 commits them with its own hunks). The sheets are raw candidates in `docs/assets/flags_v2_prod/source_png/`.

| Sheet | Cells | Disposition |
| --- | --- | --- |
| 719 | Wahatud (all four), Ombarat (Wild, Shadow) | for the read |
| 720 | Shindor, Tumo (all four) | for the read |
| 721 | Gala (all four), Goodin (Wild, Shadow) | for the read |
| 722 | Tor Luni (Wild, Shadow), Sidea (all four) | for the read |
| 723 | Tamoyyan, Verde (all four) | for the read |
| 724 | Tor Luni (Light, Dominion), Ombarat (Light, Dominion) | for the read; supersedes 719 (Ombarat Light, the flood-gauge) and 722 (Tor Light and Dominion, the shaded stone) |
| 725 | Goodin (Light, Dominion) | for the read; supersedes 721 (Goodin Light and Dominion, the spear drawn red) |

Superseded: 715 to 718 (drawn under answer 147 with banned objects), and the earlier redraw sheets 705 to 714 except where the table above keeps a cell.

## Objects kept and why

- Goodin: the white spear (identity, the guests' reversed spear that became the land's sword). Symbolic, counted against the quota.
- Ombarat: the drowned kings' sunk crown (its story); not counted.
- Gala: the white hind (a beast, a heraldic figure); the silver standing stone for Wild (a monument).
- Tor Luni: the standing stone (a monument).
- Crowns as rank marks: Shindor (on the chevron's point), Tor Luni (on the stone), Sidea (on the base), Gala (the antler crown on the fess). Tamoyyan, Tumo, Verde and Wahatud use a gold bend or chief instead.

## Shadows

Skulls: Ombarat only (at the waterline). Bones: Gala (the hind's antlers). Other Shadows use darkness, an inverted or eclipsed sign (Wahatud's grey roundel with a black wave, Tamoyyan's eclipsed wave-bars, Tumo's eclipsed fess, Shindor's inverted chevron, Sidea's inverted wave), the grave-mound, a monolith on a grave-mound, and Verde's broken bars.

## Checks

`lintDesign`, `lintCulture`, `lintSameCharge` and `lintDistinct` are clean for the lane. The edge-word check in the drafting script (border, bordure, hem, outline, edge, hoist band, noon curve, lattice) is clean for the lane's arms. `lintObjects` and `lintEdges` have not landed in `flags_v2.mjs` yet; run them when they do.

## Still visible

- Goodin's spear was drawn red on the earth-red field until the spear was given its own white chief and fess (sheet 725).
- Tamoyyan's Dominion bend crosses the fess and the wave-bars.
- Ombarat's Dominion bend below the fess reads as a diagonal rule.
