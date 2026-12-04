# People's Ways panel: round 13 review (all 53 at 970 px), 28 November 2026

Reviewer: the resumed peoples' systems lane. Every render in `C:/zr3/pp_panel/out/r13/<people>/zin_pp_panel_window-cropped.png` was looked at full size (three across, 1:1). Contact sheets: `docs/plans/peoples_systems/panel/full_set_r13_1.jpg` to `_3.jpg`.

## Empty height (the fault the lead named)

Only 6 of 53 fill to the foot: men, elves, orcs, goblins, demons, gnomes. The other 47 leave bare wood between the Ways open to us plate and the age band, because the generator sizes the ways plate to its rows whenever they fit (`panelLayout`, "fits its rows where they fit") instead of running it to the foot. The renders agree with `C:/zr3/pp_panel/layout_report.json` to the pixel.

Leftover in px, largest first: esiroth 442, shemaar 418, baazir 388, dunorar 360, tiruun 354, arcanists 354, nurioth 310, nyelith 310, rudthel 304, koldrok 302, suunaq 300, tzurkan 276, chorwyn 276, ulvkarn 272, ushkaal 272, mycids 272, ulazek 270, dgob 266, kaar 264, taxum 252, zhavesh 242, tzorrin 242, trolls 238, venkir 222, lumwen 220, yeti 212, rundhrem 212, meqqar 208, groonar 208, selaar 194, orveil 190, hoolshiin 188, giants 178, chalgwyn 158, small 156, nuurlen 154, devil 136, sun 128, roka 126, streimai 124, dead 96, dwarves 94, baelim 72, kuthar 52, gwyrrith 44, ents 38, nuril 24.

22 peoples leave 240 px or more (room for the 464 x 232 picture of option c); 7 leave under 100.

The three fill pieces alone cannot close it: a people with 3 to 6 ways and no value has nothing else to grow. Choices for the lead: (1) the ways plate always runs to the foot (its blue ground under the last row, no bare wood), (2) the picture family (option c) at the foot where leftover is 240 or more, plus (1) for the rest, (3) more rows of real content. Not changed in code: no render route this session (hoi4_agent_tools tools failed to load), and the choice is the lead's.

## Other faults seen

- orveil: What it brings' second line is 127 letters, three lines in a two-line room; "Whisper" is cut at the plate's foot. `linesOf` caps at two lines.
- The 63-letter line estimate is off both ways: lumwen (65), dunorar (66) and baazir (65) fit one line but get a two-line room (a blank line in the plate); ulazek (67) wraps. orcs, goblins, baelim and gnomes also show a blank line, but there the room is sized for a longer next-mark variant, which is right.
- "It runs in 1 of our 1 lands." (venkir, kuthar, nurioth, taxum, nyelith): wrong plural when the realm has one land; needs a scripted-localisation branch.
- rundhrem: "at 50, Spring a Collapse; at 50, Open the Deep Way (Fifth Age)": two clauses with the same threshold could join.
- Renderer faults, not the game's: tie-row flags drawn as the grey `GFX_flag_small` overlay; truncating way names wrapped to a second line (sun "Take the Sanctuary Under Our Guidance", orveil "Take the Court Under Our Guidance").
- The r13 renders were made from the build with the comma bug: the renderer listed `gui_element:,zin_pp_panel_*` as unresolved. The scenarios declare visibility by hand, so the pictures still show the intended states.
