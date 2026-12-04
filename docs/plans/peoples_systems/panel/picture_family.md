# The People's Ways: the picture of the people (a new art family)

**Disposition:** partly implemented: the 15 pictures passed so far are wired into the panel (4 December 2026, see "Wired" at the end); the rest stay queued with the assets lead. The owner chose a picture of the people at the panel's foot (answer 305, 28 November 2026). It is a new art family, so its first ten go to the owner before the rest (first ten before scale). Until a people's picture is installed, its "Ways Open to Us" plate runs to the foot (round 15).

Panel: `zin_pp_panel_window` (`tools/content/modules/peoples_panel.mjs`; design in [../panel_design.md](../panel_design.md)). Sheets of the panel as it stands: `full_set_r13_1.jpg` to `_3.jpg` in this folder (round 13, before the Ways list ran to the foot).

## What to draw

One picture per people: the people itself at its ways, matching the panel's title. Examples: the horse-folk's herds and spears on the open grass, the roc riders on their eyries, the forge giants at a commission. It is a scene of the people, not a portrait, an icon or a map.

- **Style:** the mod's event art standard: painterly, weathered and moody, as in `art/source/events` and the approved first ten (answers 204, 221, 222). Never glossy, costume-drama, cartoon, modern or WoW-like.
- **The people's look:** the people's approved look in `tools/content/data/event_figures.json` (and `tools/content/data/world/portrait_anatomy.json`) is the subject anchor. A people without an approved look needs its look page first (the rule of answers 223 to 255).
- **Nothing in the picture but the scene:** no text, no frame, no border, no vignette. The panel draws the kit's frame around it.
- **Composition:** wide strips. The shortest is 464 by 120, so the subject must read in a band about a quarter as tall as it is wide. Keep the main figures inside the middle 80 per cent of the width, since the frame overlaps 4 px on each side.

## Size and place

- **Width:** 464 px, the panel's plates (x 16 to 480 inside the 496 px panel).
- **Height:** per people, in the table below. It is the ground left under the people's ways at its fullest (the land list at three rows, the ties at two, every way listed), less an 8 px gap, rounded down to 8 px. A realm with fewer rows shows more of the Ways plate above the picture, never bare ground.
- **Place:** the picture's foot sits 8 px above the age band (panel y 894 at the decisions window's 970 px height). The Ways plate runs down to 8 px above the picture's top.
- **Files:** `gfx/interface/zin_pp/picture_<people>.dds`, sprite `GFX_zin_pp_picture_<people>`. The panel will pick it by scripted localisation, as it does the sigil (`zin_pp_panel_sigil_s`).

| People (key) | System | Height (px) | Approved look |
| --- | --- | ---: | --- |
| Esiroth, horse-folk (esiroth) | Pasture and Spears | 432 | no |
| Shemaar, lion-guardians (shemaar) | The Watches | 408 | no |
| Baazir, roc riders (baazir) | The Eyries | 400 | no |
| Rudthel, blood houses (rudthel) | Masks and Loans | 296 | no |
| Dunorar, forge giants (dunorar) | The Commissions | 296 | no |
| Koldrok, ice trolls (koldrok) | Rime and Thaw | 288 | yes (Ice trolls) |
| Tiruun, frost giants (tiruun) | The High Roads | 264 | no |
| Arcanists (arcanists) | The Wards | 264 | no |
| Ulvkarn, moon-cursed (ulvkarn) | The Bite | 264 | no |
| Kaathrel (ushkaal) | The Web | 264 | no |
| Mycids (mycids) | The Web | 264 | yes |
| Dwarf goblins (dgob) | Slag and Salvage | 256 | yes (Dwarf-goblins) |
| Lumwen, the lantern hive (lumwen) | The Lights | 232 | no |
| Nurioth, salamanders (nurioth) | The Vents | 232 | no |
| Tzurkan, maze-folk (tzurkan) | The Mazes | 232 | no |
| Chorwyn, revellers (chorwyn) | The Revel | 232 | no |
| Zhavesh, ash wraiths (zhavesh) | The Smoke | 232 | no |
| Stone-gaze mothers (tzorrin) | The Garden | 232 | no |
| Nyelith, the ghosts (nyelith) | The Stillness | 232 | no |
| Suunaq, scorpion nomads (suunaq) | The Dune Roads | 208 | no |
| Yeti (yeti) | The Winter Range | 200 | in progress (answer 288: a proper nose, no cone) |
| Rundhrem, deep-moles (rundhrem) | The Under-Roads | 200 | no |
| Ulazek, bog covens (ulazek) | The Cords | 176 | no |
| The Kaar (kaar) | The Last Order | 176 | no |
| Orveil (orveil) | Counsel at Dusk | 152 | no |
| Trolls (trolls) | The Crossings | 144 | yes |
| Small folk (small) | Hearth and Hedge | 144 | in progress (answer 288: too goofy) |
| Sunhot elves (sun) | Sanctuary | 120 | yes (Sun elves) |
| Sulvaith (meqqar) | The Moulting Grounds | 120 | no |
| Groonar, stone giants (groonar) | Stone and Sleep | 120 | no (the giants' look must differ per giant people) |

That is 30 pictures.

**No picture (under 120 px of room), where the Ways plate keeps running to the foot:** Ossaruun (selaar, 112), Roka's people (roka, 112), Taxum (96), giants (88), the dead (88), dwarves (80), Venkir (64), Glass-born (hoolshiin, 64), Nuurlen (64), Baelim (64), Streimai, Chalgwyn, Gwyrrith (32), the Nuril (16). Men, elves, orcs, goblins, demons, Kuthar, ents, the devil of Ergos and gnomes fill the panel already.

The heights come from `panelLayout` in `peoples_panel.mjs` at its fullest (round 15 text, 28 November 2026). If a people's ways, lines or ties change, its height changes: the integration step reads them again before installing.

## The first ten (proposal)

There are only five peoples with an approved look and a picture slot: Koldrok, mycids, dwarf goblins, trolls and Sunhot elves. They can go first without a looks round. The other five of a first ten would be the largest rooms: Esiroth, Shemaar, Baazir, Rudthel and Dunorar. Each of those needs its look approved first, or a scene where its people stand far enough off that the look is not yet decided. That choice is the assets lead's and the owner's.

## After the pictures land (the panel lane, done for the first 15)

The panel lane will make three changes when the pictures are installed:

1. The panel gains `zin_pp_panel_picture` (an iconType at the foot, x 16, its sprite by scripted localisation).
2. Each people with a picture gets its own Ways plate height, running to the picture's top.
3. The fill sets `zin_pp_panel_has_picture`.

One check render of the first ten at game size goes to the lead.

## Wired (4 December 2026, playtest-readiness lane)

The 15 passed pictures of `tools/content/data/pp_pictures.json` ship with the panel: Esiroth 432, Shemaar 408, Baazir 400, Rudthel 296, Koldrok 288, Kaathrel (system `ushkaal`), mycids and Tiruun 264, dwarf-goblins 256, Chorwyn and Nurioth 232, yeti 200, small folk and trolls 144, Sunhot elves 120. Each one's height still equals its people's room at the fullest (checked again before wiring).

- `modules/peoples_panel.mjs`: `panelPictures` reads the table (the system key through `PICTURE_KEYS`, the Kaathrel's being `ushkaal`) and stops the build on a changed source, a picture that is not 464 wide on the 8 px grid, one taller than its room, or one of a people not built. `pictureFiles` writes each as uncompressed A8R8G8B8 DDS (`gfx/interface/zin_pp/picture_<people>.dds`) and the sprites in `interface/zz_zin_pp_pictures.gfx`.
- One group per height (`zin_pp_panel_picture_<h>`, 11 heights): a kit well 464 by h at x 16, its foot 8 px above the age band (`LOWER_LEFT`, y -(76 + h)), the picture clipped inside the well's 4 px rim; the icon's sprite comes from the scripted localisation `zin_pp_panel_picture_s`, and its tooltip names the system.
- The Ways plate and list come in one copy per height (`zin_pp_panel_way_plate_<h>`, `zin_pp_panel_ways_<h>_grid`, the same array), ending 8 px above the picture; the full-height pair shows when the realm's people has no picture. A container's size cannot be set by a property, so the copies stand in for a variable height.
- The fill sets `zin_pp_panel_has_picture` and `zin_pp_panel_pic_<h>`; the scripted GUI gates each element of a height by its flag.
- Tests: `peoples_systems.test.mjs` (every picture staged as its DDS at its size, its sprite, its scripted localisation, its fill flag, its group and its plate).
- MCP render (round 16): `hoi4.gui_render` on the scratch root `C:/zr3/pp_panel` (copies of the interface `.gfx`, `zin_kit.gui`, the fonts, the kit and bar textures and the module's staged files; the panel at the decisions window's 970 px), each picture people and two without a picture; see `../panel_design.md`, round 16.

The nine retired peoples of answers 338 and 346 (Lumwen, Tzurkan, Zhavesh, Rundhrem, Ulazek, the Kaar, the Orveil, the Sulvaith Meqqar, the Groonar) leave the table above: no picture is drawn for them.
