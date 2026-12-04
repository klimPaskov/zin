# Asset gate, 28 November 2026: the new errors of the build at pin 4988f517e

The listing build of 4988f517e (HEAD 9ab85a655 with the three F14 panel commits and the Aenor rework pieces 0236bc034 and 974e87b58 reverted in C:/zp only) wrote 14471 new asset errors (ZIN_ASSETS_FRESH_OUT). Nothing was applied. A source is the art/source picture an error names; its commit is the newest commit touching that source (or the shipped path when no source is named), read from one git log pass.

## Summary and owners

1. **Focus and idea art from the cut pieces: 12,454 errors (6,227 sources × PROV_NO_GENERATION and PROV_UNREVIEWED).** All of them come from 20c24f872 (27 Nov 17:16, "Focus and idea art ship from the reviewed cut pieces"), which came after the playtest pin 64737bceb. There are 4,627 sources under art/source/focus/pieces/ and 1,600 under art/source/idea/. Each cut piece is a new source picture with no generation line and no review line for its exact bytes (lib/asset_sources.mjs linkSource). The sheets they were cut from have both. Fix route: the pieces need derived provenance lines or a source rule tying a piece to its reviewed sheet. Owner: the bulk-assets lane, or the assets lead.
2. **Bulk event pictures: 463 PROV_NO_GENERATION.** These come from the event-picture installs of 27 and 28 November, b185 to b206: 5d976e6ac, eec88b302, 3ab56a934, 02a6874ee, 0f93a766e, 9ea2f3d5c and smaller ones. The installed sources have no generation line. Owner: the assets lead.
3. **Flags v3: 870 errors (435 flags × ORPHAN_ASSET and PROV_NO_MANIFEST_LINE).** 282 come from dd590d6e6 and 153 from 4dafeffd7. The ideology flags (TAG_<ideology>.tga) and their medium and small copies are not on the bound list. data/assets/bound.json binds only TAG.tga. They also have no module manifest line. Owner: worker 7 (flags v3), with a bound.json and manifest rule.
4. **Shared focus trees: 500 errors (250 icons × SPRITE_UNDEFINED and IMPLICIT_SHINE_MISSING).** zin_shared_chorwyn, dunorar, esiroth, kaar, lumwen and rundhrem each name 41 or 42 focus icons that no gfx defines, so none of them has a _shine sprite either. Owner: the focus lane, or the bulk assets lane for their badges.
5. **Smaller groups.**
   - 100 ORPHAN_ASSET decision seals from 43a21cfb4, plus 11 from f88ab6c6e. These are older seals that nothing references now.
   - 50 achievement errors from 9c1ee97d6.
   - 12 UNIQ_EVENT_PICTURE_CAP.
   - 10 SPRITE_DUPLICATE.
   - 1 PROV_NO_MANIFEST_LINE.

Every other late gate passed on this pin: story wiring, script shape, event options, flag setters, focus references, decision tooltips, retired names and the waking check.

## By error kind

| Count | Group |
|---:|---|
| 6720 | PROV_NO_GENERATION |
| 6247 | PROV_UNREVIEWED |
| 546 | ORPHAN_ASSET |
| 436 | PROV_NO_MANIFEST_LINE |
| 250 | IMPLICIT_SHINE_MISSING |
| 250 | SPRITE_UNDEFINED |
| 12 | UNIQ_EVENT_PICTURE_CAP |
| 10 | SPRITE_DUPLICATE |


## By error kind and folder

| Count | Group |
|---:|---|
| 4627 | PROV_NO_GENERATION art/source/focus |
| 4627 | PROV_UNREVIEWED art/source/focus |
| 1600 | PROV_NO_GENERATION art/source/idea |
| 1600 | PROV_UNREVIEWED art/source/idea |
| 463 | PROV_NO_GENERATION art/source/events |
| 250 | IMPLICIT_SHINE_MISSING common/national_focus |
| 250 | SPRITE_UNDEFINED common/national_focus |
| 145 | ORPHAN_ASSET gfx/flags |
| 145 | ORPHAN_ASSET gfx/flags/medium |
| 145 | ORPHAN_ASSET gfx/flags/small |
| 145 | PROV_NO_MANIFEST_LINE gfx/flags |
| 145 | PROV_NO_MANIFEST_LINE gfx/flags/medium |
| 145 | PROV_NO_MANIFEST_LINE gfx/flags/small |
| 111 | ORPHAN_ASSET gfx/interface/decisions |
| 30 | PROV_NO_GENERATION art/source/achievement |
| 20 | PROV_UNREVIEWED art/source/achievement |
| 12 | UNIQ_EVENT_PICTURE_CAP events |
| 10 | SPRITE_DUPLICATE interface |
| 1 | PROV_NO_MANIFEST_LINE gfx/interface/doctrines |


## By commit (newest touch of the source)

| Count | Group |
|---:|---|
| 12454 | 20c24f872 11-27 17:16 Focus and idea art ship from the reviewed cut pieces (the lead's order, 27 November 2026): 448 fo |
| 564 | dd590d6e6 11-28 04:46 Flags v3: 26 realms' families and 16 cosmetic flags installed |
| 513 | (not in history: generated or untracked) |
| 306 | 4dafeffd7 11-27 21:08 Flags v3: g3 east-lands elves, ember and south, 17 realms' families installed |
| 100 | 43a21cfb4 11-02 11:50 Decision seals: every decision its own 32 x 32 Chancery seal (lane I11) |
| 77 | 5d976e6ac 11-28 03:07 Event pictures b191 and b193 installed: seventy-seven Afrit, Cold Lands and Deep events (Aurevan  |
| 74 | eec88b302 11-28 03:59 Event pictures b194 and b196 installed: forty Deep and seventy-four... Deep, East Lands and Einar |
| 50 | 9c1ee97d6 11-27 19:15 Achievements: the owner-passed first ten installed (answer 262), colour, grey and not-eligible, 6 |
| 45 | 3ab56a934 11-28 04:43 Event pictures b195, b193 deep-20 and b197's first five installed: Deep, diplomacy, Dominion, Eas |
| 40 | 02a6874ee 11-28 02:39 Event pictures b192 installed: forty Cold Lands, Dark Lands and Deep events still on generic art, |
| 40 | 0f93a766e 11-27 23:08 Event pictures: b185 installed, 40 story events on the passed peoples (answer 286); the hobgoblin |
| 40 | 9ea2f3d5c 11-28 00:17 Event pictures: b187 installed, 40 story events on the passed peoples (answer 286) |
| 39 | 864cf19c3 11-27 22:39 Event pictures: b186 installed, 39 story events on the peoples the owner passed (answer 286) |
| 34 | a6d39c96b 11-27 23:32 Event pictures: b188 installed, 36 story events (answer 286); four held for peoples the owner has |
| 19 | 6076767f4 11-28 02:55 Event pictures b202 and b206 installed: ten of Einar's events (the Man in the Ice to Golbran's la |
| 11 | f88ab6c6e 11-02 16:12 Apply: decision seals, achievement icons, scripted localisation and place-name fixes |
| 11 | 8d7413352 11-28 00:19 Event pictures: b189 installed, eleven story events; world-40 redraws as Varner on his portrait ( |
| 10 | 8147dd338 11-28 02:35 Event pictures b198 installed: ten of Aenor's story and court events (the Golden Court rises, the |
| 10 | 6aed4a63b 10-18 11:54 Rebuild Erdae as an overhaul foundation |
| 9 | 8230012ed 11-27 20:50 Event pictures of the bulk redraw reach the game: accept_events.mjs takes a reviewed event1 round |
| 9 | b0dfd4fd9 11-28 03:04 Event pictures b204: nine of Einar's events installed (Lerion's warning, the whalers, Aldovan's r |
| 6 | c4669c5f6 11-28 02:42 Event pictures b200: six kept Aenor tree events installed (the honour, the triumph, the rangers'  |
| 3 | 7dfb04d09 11-28 02:44 Event pictures b200: Aenor 501, 502 and 503 installed (the focus lane: the reworked text keeps th |
| 2 | 86e26a288 11-28 00:53 Event pictures: Oxur 2 and 3 redrawn as corrupted men and reinstalled (answer 272); the orc first |
| 1 | bb6105f19 11-28 04:00 Event pictures b196: east-24 (the Road-Oath) installed; its status line, lost to a parallel write |
| 1 | e4533e469 11-28 03:08 Event pictures b204: einar-160 redrawn with Einar as a man beside Lerion, installed |
| 1 | 0e3d4ff1d 11-27 21:51 Bulk assets: the answer-272 demon redraws and the b180/b183 anatomy redraws pass; magical-forest- |
| 1 | f2f78b0a9 11-27 23:33 Event pictures: mirolon-7 installed (a cairn, not a grave-marker); the men's-pool queue split bet |
| 1 | 1374fcf9e 11-28 00:31 Event pictures: the orc first ten (b190) with the b188 orc and ice-troll redraws on its owner pag |


## By error kind and commit

| Count | Group |
|---:|---|
| 6227 | PROV_NO_GENERATION @ 20c24f872 11-27 17:16 Focus and idea art ship from the reviewed cut pieces (the lead's order, 27 November 2026): 448 fo |
| 6227 | PROV_UNREVIEWED @ 20c24f872 11-27 17:16 Focus and idea art ship from the reviewed cut pieces (the lead's order, 27 November 2026): 448 fo |
| 282 | ORPHAN_ASSET @ dd590d6e6 11-28 04:46 Flags v3: 26 realms' families and 16 cosmetic flags installed |
| 282 | PROV_NO_MANIFEST_LINE @ dd590d6e6 11-28 04:46 Flags v3: 26 realms' families and 16 cosmetic flags installed |
| 250 | IMPLICIT_SHINE_MISSING @ (not in history: generated or untracked) |
| 250 | SPRITE_UNDEFINED @ (not in history: generated or untracked) |
| 153 | ORPHAN_ASSET @ 4dafeffd7 11-27 21:08 Flags v3: g3 east-lands elves, ember and south, 17 realms' families installed |
| 153 | PROV_NO_MANIFEST_LINE @ 4dafeffd7 11-27 21:08 Flags v3: g3 east-lands elves, ember and south, 17 realms' families installed |
| 100 | ORPHAN_ASSET @ 43a21cfb4 11-02 11:50 Decision seals: every decision its own 32 x 32 Chancery seal (lane I11) |
| 77 | PROV_NO_GENERATION @ 5d976e6ac 11-28 03:07 Event pictures b191 and b193 installed: seventy-seven Afrit, Cold Lands and Deep events (Aurevan  |
| 74 | PROV_NO_GENERATION @ eec88b302 11-28 03:59 Event pictures b194 and b196 installed: forty Deep and seventy-four... Deep, East Lands and Einar |
| 45 | PROV_NO_GENERATION @ 3ab56a934 11-28 04:43 Event pictures b195, b193 deep-20 and b197's first five installed: Deep, diplomacy, Dominion, Eas |
| 40 | PROV_NO_GENERATION @ 02a6874ee 11-28 02:39 Event pictures b192 installed: forty Cold Lands, Dark Lands and Deep events still on generic art, |
| 40 | PROV_NO_GENERATION @ 0f93a766e 11-27 23:08 Event pictures: b185 installed, 40 story events on the passed peoples (answer 286); the hobgoblin |
| 40 | PROV_NO_GENERATION @ 9ea2f3d5c 11-28 00:17 Event pictures: b187 installed, 40 story events on the passed peoples (answer 286) |
| 39 | PROV_NO_GENERATION @ 864cf19c3 11-27 22:39 Event pictures: b186 installed, 39 story events on the peoples the owner passed (answer 286) |
| 34 | PROV_NO_GENERATION @ a6d39c96b 11-27 23:32 Event pictures: b188 installed, 36 story events (answer 286); four held for peoples the owner has |
| 30 | PROV_NO_GENERATION @ 9c1ee97d6 11-27 19:15 Achievements: the owner-passed first ten installed (answer 262), colour, grey and not-eligible, 6 |
| 20 | PROV_UNREVIEWED @ 9c1ee97d6 11-27 19:15 Achievements: the owner-passed first ten installed (answer 262), colour, grey and not-eligible, 6 |
| 19 | PROV_NO_GENERATION @ 6076767f4 11-28 02:55 Event pictures b202 and b206 installed: ten of Einar's events (the Man in the Ice to Golbran's la |
| 12 | UNIQ_EVENT_PICTURE_CAP @ (not in history: generated or untracked) |
| 11 | ORPHAN_ASSET @ f88ab6c6e 11-02 16:12 Apply: decision seals, achievement icons, scripted localisation and place-name fixes |
| 11 | PROV_NO_GENERATION @ 8d7413352 11-28 00:19 Event pictures: b189 installed, eleven story events; world-40 redraws as Varner on his portrait ( |
| 10 | PROV_NO_GENERATION @ 8147dd338 11-28 02:35 Event pictures b198 installed: ten of Aenor's story and court events (the Golden Court rises, the |
| 10 | SPRITE_DUPLICATE @ 6aed4a63b 10-18 11:54 Rebuild Erdae as an overhaul foundation |
| 9 | PROV_NO_GENERATION @ 8230012ed 11-27 20:50 Event pictures of the bulk redraw reach the game: accept_events.mjs takes a reviewed event1 round |
| 9 | PROV_NO_GENERATION @ b0dfd4fd9 11-28 03:04 Event pictures b204: nine of Einar's events installed (Lerion's warning, the whalers, Aldovan's r |
| 6 | PROV_NO_GENERATION @ c4669c5f6 11-28 02:42 Event pictures b200: six kept Aenor tree events installed (the honour, the triumph, the rangers'  |
| 3 | PROV_NO_GENERATION @ 7dfb04d09 11-28 02:44 Event pictures b200: Aenor 501, 502 and 503 installed (the focus lane: the reworked text keeps th |
| 2 | PROV_NO_GENERATION @ 86e26a288 11-28 00:53 Event pictures: Oxur 2 and 3 redrawn as corrupted men and reinstalled (answer 272); the orc first |
| 1 | PROV_NO_GENERATION @ bb6105f19 11-28 04:00 Event pictures b196: east-24 (the Road-Oath) installed; its status line, lost to a parallel write |
| 1 | PROV_NO_GENERATION @ e4533e469 11-28 03:08 Event pictures b204: einar-160 redrawn with Einar as a man beside Lerion, installed |
| 1 | PROV_NO_GENERATION @ 0e3d4ff1d 11-27 21:51 Bulk assets: the answer-272 demon redraws and the b180/b183 anatomy redraws pass; magical-forest- |
| 1 | PROV_NO_GENERATION @ f2f78b0a9 11-27 23:33 Event pictures: mirolon-7 installed (a cairn, not a grave-marker); the men's-pool queue split bet |
| 1 | PROV_NO_GENERATION @ 1374fcf9e 11-28 00:31 Event pictures: the orc first ten (b190) with the b188 orc and ice-troll redraws on its owner pag |
| 1 | PROV_NO_MANIFEST_LINE @ (not in history: generated or untracked) |


## Samples, three per error kind

- IMPLICIT_SHINE_MISSING common/national_focus/zin_shared_chorwyn.txt: Focus icon GFX_focus_zin_shared_chorwyn__a_song_that_stopped_a_war (line 599) has no GFX_focus_zin_shared_chorwyn__a_song_that_stopped_a_war_shine sprite; the focus view needs the shine sprite.
- IMPLICIT_SHINE_MISSING common/national_focus/zin_shared_chorwyn.txt: Focus icon GFX_focus_zin_shared_chorwyn__a_stranger_at_the_revel (line 140) has no GFX_focus_zin_shared_chorwyn__a_stranger_at_the_revel_shine sprite; the focus view needs the shine sprite.
- IMPLICIT_SHINE_MISSING common/national_focus/zin_shared_chorwyn.txt: Focus icon GFX_focus_zin_shared_chorwyn__groves_for_the_folk (line 736) has no GFX_focus_zin_shared_chorwyn__groves_for_the_folk_shine sprite; the focus view needs the shine sprite.
- ORPHAN_ASSET gfx/flags/AEN_communism.tga: gfx/flags/AEN_communism.tga is shipped but no sprite, entity, font, map file or other reference reaches it, and it is not on the bound list.
- ORPHAN_ASSET gfx/flags/AEN_democratic.tga: gfx/flags/AEN_democratic.tga is shipped but no sprite, entity, font, map file or other reference reaches it, and it is not on the bound list.
- ORPHAN_ASSET gfx/flags/AEN_neutrality.tga: gfx/flags/AEN_neutrality.tga is shipped but no sprite, entity, font, map file or other reference reaches it, and it is not on the bound list.
- PROV_NO_GENERATION art/source/achievement/imagegen/zin_ach_ash_over_parim.png: no generation record for art/source/achievement/imagegen/zin_ach_ash_over_parim.png (affects 1 shipped file, for example gfx/achievements/zin_ach_ash_over_parim.dds).
- PROV_NO_GENERATION art/source/achievement/imagegen/zin_ach_ash_over_parim_grey.png: no generation record for art/source/achievement/imagegen/zin_ach_ash_over_parim_grey.png (affects 1 shipped file, for example gfx/achievements/zin_ach_ash_over_parim_grey.dds).
- PROV_NO_GENERATION art/source/achievement/imagegen/zin_ach_ash_over_parim_not_eligible.png: no generation record for art/source/achievement/imagegen/zin_ach_ash_over_parim_not_eligible.png (affects 1 shipped file, for example gfx/achievements/zin_ach_ash_over_parim_not_eligible.dds).
- PROV_NO_MANIFEST_LINE gfx/flags/AEN_communism.tga: no module manifest line and no source rule for gfx/flags/AEN_communism.tga.
- PROV_NO_MANIFEST_LINE gfx/flags/AEN_democratic.tga: no module manifest line and no source rule for gfx/flags/AEN_democratic.tga.
- PROV_NO_MANIFEST_LINE gfx/flags/AEN_neutrality.tga: no module manifest line and no source rule for gfx/flags/AEN_neutrality.tga.
- PROV_UNREVIEWED art/source/achievement/imagegen/zin_ach_ash_over_parim_grey.png: no review line for the exact bytes of art/source/achievement/imagegen/zin_ach_ash_over_parim_grey.png (affects 1 shipped file, for example gfx/achievements/zin_ach_ash_over_parim_grey.dds).
- PROV_UNREVIEWED art/source/achievement/imagegen/zin_ach_ash_over_parim_not_eligible.png: no review line for the exact bytes of art/source/achievement/imagegen/zin_ach_ash_over_parim_not_eligible.png (affects 1 shipped file, for example gfx/achievements/zin_ach_ash_over_parim_not_eligible.dds).
- PROV_UNREVIEWED art/source/achievement/imagegen/zin_ach_every_bar_at_its_hearth_grey.png: no review line for the exact bytes of art/source/achievement/imagegen/zin_ach_every_bar_at_its_hearth_grey.png (affects 1 shipped file, for example gfx/achievements/zin_ach_every_bar_at_its_hearth_grey.dds).
- SPRITE_DUPLICATE interface/zin_peoples.gfx: Sprite GFX_idea_zin_people_demons is defined 2 times in the shipped files (interface/interface/zin_idea_art.gfx:1955, interface/zin_peoples.gfx:38).
- SPRITE_DUPLICATE interface/zin_peoples.gfx: Sprite GFX_idea_zin_people_elves is defined 2 times in the shipped files (interface/interface/zin_idea_art.gfx:1959, interface/zin_peoples.gfx:6).
- SPRITE_DUPLICATE interface/zin_peoples.gfx: Sprite GFX_idea_zin_people_ents is defined 2 times in the shipped files (interface/interface/zin_idea_art.gfx:1963, interface/zin_peoples.gfx:18).
- SPRITE_UNDEFINED common/national_focus/zin_shared_chorwyn.txt: icon at line 601 names GFX_focus_zin_shared_chorwyn__a_song_that_stopped_a_war, which no shipped or kept vanilla .gfx file defines.
- SPRITE_UNDEFINED common/national_focus/zin_shared_chorwyn.txt: icon at line 142 names GFX_focus_zin_shared_chorwyn__a_stranger_at_the_revel, which no shipped or kept vanilla .gfx file defines.
- SPRITE_UNDEFINED common/national_focus/zin_shared_chorwyn.txt: icon at line 738 names GFX_focus_zin_shared_chorwyn__groves_for_the_folk, which no shipped or kept vanilla .gfx file defines.
- UNIQ_EVENT_PICTURE_CAP events/zin_aenor_mechanic.txt: Picture GFX_zin_evt_lost_cause_triumph is used by 10 events; the cap is 8.
- UNIQ_EVENT_PICTURE_CAP events/zin_aenor_story.txt: Picture GFX_zin_evt_black_ships_tale is used by 11 events; the cap is 8.
- UNIQ_EVENT_PICTURE_CAP events/zin_cold.txt: Picture GFX_zin_evt_generic_wilds is used by 115 events; the cap is 8.
