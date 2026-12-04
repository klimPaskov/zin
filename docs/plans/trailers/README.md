# ZIN trailers: the plan

**On hold (owner, 23 November 2026):** "we can't even build a trailer right now though, ui is still bad and nothing yet has been tested or made final." The trailers wait for the final, tested game: no capture, re-timing, storyboard or narration work until the lead resumes this lane.

**Status:** plan, 23 November 2026. The owner has chosen the storylines, the music, the voice and the title mark (answer 165, section 8). Nothing is produced, published or uploaded. Production starts when the lead says the content is final; the game footage waits for the playtest runs.

**Owner's words (answer 145):** "one launch cinematic trailer and one tutorial one as well (which shows off the zin mod and that our agentic hoi4 modding tools can do, you know that right?)". Both are due before his livestreamed playtest.

**Sheets:** [`storyboard_launch.jpg`](storyboard_launch.jpg) and [`storyboard_tutorial.jpg`](storyboard_tutorial.jpg), composed from ZIN's own committed art and captures (section 6). Frames marked **CAPTURE** show the nearest existing capture or plate in the slot of footage that the playtest runs still have to film (section 4).

**The owner's decisions** (answer 165) and the lead's working defaults for the rest are in section 8.

## 0. Rules both trailers keep

1. **Real things only.** Every game shot is ZIN running (the isolated Linux game or the owner's own Windows recording); every interface shot is the real interface; every tool shot is a real tool call or a committed sheet from `docs/plans/`. No mock-up stands in for the game or a tool. A slot still waiting for its footage stays a labelled placeholder until it is filmed.
2. **Own look.** ZIN's generated art, ZIN's fonts (display Cormorant 600, text Alegreya, both OFL, `art/source/fonts/`), ZIN's palette. No vanilla Hearts of Iron IV art, logo or music, no art or names from other mods or games. The owner's private drawings (`docs/reference/originals/`, `docs/lore/vault/Maps/`) never appear.
3. **Canon.** Every lore line on screen follows the vault (`docs/lore/vault/`) and is checked by the lead before it is locked; lines marked *(lore check)* below need that check. Nothing from the endings (`zin_se_ending_*`, the coronation, Afrit's fall) is shown: the launch trailer sells the beginning and the stakes.
4. **Numbers from the final build.** Counts on screen (realms, focus trees, pictures) are read from the build that ships, on the day of the render, and written in `docs/plans/trailers/numbers.md` with the command that produced them. Brackets such as `[N realms]` mark them until then.
5. **Sound.** The launch trailer is cut to the track the owner chose and owns a copy of (section 1.4); he accepts that it is copyrighted (answer 165). The tutorial is narrated through his own Google speech-model key (section 2.5); that is his decision and the only generated audio in either trailer. Everything else is a sourced recording under CC0 or CC BY (section 5). The music file and the key never enter the repository.
6. **Honest tool claims.** The tutorial shows what each tool did on ZIN, with the commit or sheet it came from, and says plainly where a tool failed and something else did the work (section 2, "Honesty notes").
7. **Nothing is published.** Renders stay local. The owner uploads them himself.

## 1. Launch trailer: "The Fourth Age" (117.21 s, cut to The Ace of Swords)

### 1.1 Storyline: A, the Chronicle opens (owner, answer 165)

**A. The Chronicle opens (chosen: it joins the painted world and the playable game in one move).** Device: the in-game Chronicle, ZIN's history book. Form: object to object; each painted plate dissolves into the live map of the same land, so the viewer learns that the paintings are places you play. First two seconds: the Chronicle's own plate (`aoaz.png`, a scroll by a candle) with the candle flame moving; the camera is already pushing in. Beats: the book opens, the world, its peoples, the cracking crowns, the dark powers, war, the man in the ice, the title. Look: oil-paint plates and the inked map, warm candle gold against ash grey; Cormorant titles, no glow. Sound: The Ace of Swords, edited to 117.21 s, with every cut on its beats and accents (section 1.4).

**B. The stranger's road.** Device: one traveller; the man from the ice crosses the map from the Cold Lands south, and each stop on his road reveals a land and a power (the stops of the Einar watch window). Form: a flight across one map. First two seconds: a figure on a snow ridge from behind (`einar.png`), wind. It is the most personal, but it spends the trailer on one character and needs the Stranger's Road window and his route filmed in the game.

**C. The count of the dead (the bold one).** Device: a number lands; the Waking counts the dead of every war, and a counter in the corner of each battle shot climbs as the wars spread, until the north stirs. Form: hard cuts on the drum beat. First two seconds: a battle already raging and the number ticking. It sells a real mechanic (`docs/the_waking.md`) but opens on war, not on the world, and needs a long war filmed with the count visible.

The owner chose **A**; the script keeps B's traveller as its last act. B and C stay here as the alternatives he passed over.

### 1.2 Spec

- **Output:** HyperFrames, 1920 × 1080, 30 fps, 117.21 s (3,516 frames), stereo 48 kHz; the music's beat is 0.418 s (12.5 frames), a bar 1.672 s (50.2 frames). A 2.39:1 letterbox (bars 140 px top and bottom) for every painted plate; game shots run full frame, so the move from plate to game opens the frame.
- **Look:** ground is the plate or the game, never an empty colour field. Titles: Cormorant 600, 72 px, tracking +4%, warm parchment `#E9DFC7` on the picture with a 0.35 black shadow 2 px down, blur 6; one line on screen at a time, at most six words. Accent gold `#C9A253` only on the title and the date card. Film grain 3% and a 6% vignette through `npx hyperframes media-treatment`, never CSS filters.
- **Motion:** plates move by a slow push (2% scale over the shot, ease `power1.inOut`); match dissolves from plate to map over 18 frames; game shots keep the game's own camera move as filmed; every cut on a beat or a measured accent of the edited track (1.3 and 1.4), never between beats; titles are revealed by a left-to-right ink wipe over 12 frames and held still (no drift).
- **Banned:** glow, lens flares, particles, purple or blue gradients, text that moves while read, three cards in a row, the logo in a corner, vanilla interface or art, any ending picture.

### 1.3 Shot list

Times are seconds of the trailer, every cut on a beat or a measured accent of the edited track (1.4). Sources: `plate:` is `art/source/chronicle/plates/<name>.png`; `se:` is `art/source/events/super/zin_se_<name>.png`; `load:` is `art/source/loadingscreens/`; `C-xx` is a capture from section 4. The music column names the track's section (by loudness, 1.4) and the accent the cut lands on.

| Shot | Time | Picture | On screen | Music |
| --- | --- | --- | --- | --- |
| L01 | 0.00–4.46 | plate:`aoaz` (scroll, candle), push in toward the scroll | none | opening, from the first note; cut on the 4.46 accent |
| L02 | 4.46–9.59 | plate:`making_of_the_world` (dark sea, first light), match dissolve into C-01 (the whole continent, zoomed out) | "Aoaz" then "The Fourth Age" | opening |
| L03 | 9.59–14.68 | C-02: a flight over the Middle Lands to the Great Wall | "Aen's realm has stood an age" *(lore check)* | opening |
| L04 | 14.68–18.51 | five plates, one cut every two beats: `men`, `forest_elves`, `orcs_goblins`, `giants`, `sunhot_elves` | "Many peoples" | opening |
| L05 | 18.51–21.87 | C-03: the country selection with the great realms' flags and portraits | "[N] realms. Each its own." | opening ends at 21.9 |
| L06 | 21.87–28.24 | plate:`last_crowns` (torn banners), dissolve into C-04 (Aenor and its old kingdoms on the political map) | "Now its old crowns crack" *(lore check)* | the build starts (+7 dB) |
| L07 | 28.24–33.39 | plate:`volgan` (red Ember Lands) | "In the Ember Lands, Volgan stirs" | build; section turn at 28.2 |
| L08 | 33.39–36.46 | C-05: Volgan's dominion, armies massing on the march border | none | build |
| L09 | 36.46–40.31 | plate:`the_dead` (barrow under grey sky), then C-06: Umbravel's host and the Waking's count in its decision category | "In the north, the dead are counted" | build crests at 39.2 |
| L10 | 40.31–44.54 | plate:`afrit` (the golden mask in the ruins) | "Behind a golden mask, a god" *(lore check)* | breakdown: the track sinks to −30 dB, the held breath |
| L11 | 44.54–49.23 | se:`kusven_forth` (the dark spirit over the host) | none | re-entry on the 44.54 hit, rising |
| L12 | 49.23–53.08 | C-07: a war declared; the super-event window as it appears in the game | none (the game's own text) | hit 49.23, then full level from 50.53 |
| L13 | 53.08–57.96 | C-08: a battle close up, ZIN's 3D units fighting at a river crossing | none | loud; cut on 57.96 |
| L14 | 57.96–61.60 | se:`mirolon_falls` | none | loud; cut on 61.60 |
| L15 | 61.60–66.48 | C-09: the front lines across the continent, the camera pulls back | none | loud; accents 64.97, 66.48 |
| L16 | 66.48–71.15 | C-10: a focus tree in the game (Aenor), the camera runs along a route; then a decision category | none | loud; cut on 71.15 |
| L17 | 71.15–77.83 | four cuts, one per bar (71.15, 72.82, 74.49, 76.16): se:`western_crossing`, se:`volgan_marches`, plate:`host_from_east`, se:`varner_falls` | none | loud; accent 73.28 |
| L18 | 77.83–85.80 | C-11: a capital falls; the occupation colour spreads, sped up; the fall lands on 84.13 | none | loud to the splice; hard cut at 85.80 |
| L19 | 85.80–89.63 | plate:`man_from_ice` (a figure before a wall of blue ice); the push jolts on 86.22 and 87.28 | "Far in the ice, a man wakes" | the break (track 147.10): the war is cut off |
| L20 | 89.63–95.97 | plate:`storm_voyage` (a ship in a storm on a rocky coast: his sea road) | none *(lore check)* | the coda begins |
| L21 | 95.97–102.77 | plate:`einar` (a cloaked figure on a snow ridge, from behind) | "No one knows his name" | coda; accents 95.97, 102.77 |
| L22 | 102.77–106.19 | C-12: the Stranger's Road window, his road drawn across the map | "Yet." | coda |
| L23 | 106.19–109.16 | four plates in three seconds: `grand_alliance`, `four_camps`, `concord_council`, `open_gates` | "Every crown will choose" *(lore check)* | the coda swells |
| L24 | 109.16–111.69 | Title: the owner's ZIN logo carved in on dark stone on the hits 109.16 and 110.43, the wordmark on 111.69 | "ZIN" | the track's three closing hits |
| L25 | 111.69–117.21 | the title holds over `load:load_1` (a city at sunset), darkened 30% | "A Hearts of Iron IV total conversion", then the date and the stream channel | the tail fades out by 115.5; picture to black at 117.21 |

**Act lengths:** world 21.9 s, dark 27.4 s (with the breakdown), war 36.6 s, the stranger 23.4 s, title 8.1 s. Against the first plan, the war ends 6 s earlier (85.8 against 92) and the stranger's act grew from 14 to 23 s, because the track's break and coda come there; two shots were added for it (L20 his sea road, L23 the crowns), so the list runs L01 to L25.

**Cut-downs (after the main cut is approved), each on its own piece of the track so it ends on the closing hits:** a 31.4 s version on track 147.10–178.51 (L19, L13, L12, L18, L21, L22, L24, L25) and a 15 s version from the beat nearest track 163.5 to the end (L13, L19, L24, L25).

### 1.4 The music: The Ace of Swords

**The track.** "The Ace of Swords", The Alan Parsons Project, from the compilation *The Instrumental Works* (1988, per the file's tags), the owner's own copy: `C:\Users\klimp\Music\The Alan Parsons Project - The Instrumental Works - 10 - The Ace of Swords.flac`, FLAC 44.1 kHz stereo, 178.51 s, SHA-256 `6ae7c7be98d7c9c1cafe59f9a58378725f2d16aacd42da8201d325121387071c`. It is copyrighted; the owner chose it knowing that (answer 165). The file is never copied into the repository, which is public; only its path and hash are recorded here.

**How it was measured.** `python -B docs/plans/trailers/analyse_track.py "<path>"` (librosa 0.11.0, deterministic) wrote `track_analysis.json` (beats, loudness per half second, the 30 strongest onsets, segment boundaries). Nothing was listened to: every section below is named from loudness and segmentation, and the edit must be heard before it is locked.

**Tempo.** 143.5 bpm, steady over the whole track (the median beat 0.418 s in each 40 s stretch, spread 0.013 s); first beat at 0.12 s; a bar of four beats is 1.672 s.

**Sections of the full track** (segment boundaries at 28.17, 39.20, 44.49, 48.76, 85.66, 111.83, 145.94, 173.08 s):

| Track time | Level | Section | Use |
| --- | --- | --- | --- |
| 0.0–21.9 | about −20 dB | opening, quiet | the world (L01–L05) |
| 21.9–40.3 | about −13 dB | build, a turn at 28.2, crest at 39.2 | the dark (L06–L09) |
| 40.3–44.5 | down to −30 dB | breakdown | the mask (L10) |
| 44.5–50.5 | −19 rising to −10 | re-entry, hits 44.54 and 49.23 | Kusven, war declared (L11, L12) |
| 50.5–85.7 | about −8 dB | loud section | war (L12–L18) |
| 85.7–100 | about −10 dB | a slightly softer stretch | cut |
| 100–144 | about −8 dB | loud again, a turn at 111.8 | cut |
| 144–149.6 | falls to −26 dB at 148 | break, hits 147.52 and 148.58 | the man in the ice (L19) |
| 149.6–170 | about −14 dB | coda | the stranger (L20–L23) |
| 170.46, 171.73, 172.99 | peaks | three closing hits | the title (L24) |
| 173–178.5 | fades to silence by 176.5 | tail | the last line (L25) |

**The edit (178.51 s to 117.21 s).** Keep track 0.000–85.798, then jump on the beat to 147.098 and play to the end. The cut removes exactly 144 beats (36 bars), so the beat grid runs on unbroken; both ends sit at measured segment boundaries (85.66 and 145.94). The war stops at full level and the trailer drops straight into the break, which is the turn to the man in the ice. A 2-frame crossfade hides the join. If the join sounds wrong when heard, the fallback is the same jump four bars earlier (out 79.11, in 140.41): the track then falls into the break by itself at 144, and the grid holds.

**The strongest accents in trailer time** (the cuts above use them): 0.12, 4.46, 44.54, 49.23, 50.53, 52.01, 57.96, 61.60, 64.97, 66.48, 71.15, 73.28, 84.13, 86.22, 87.28, 89.63, 95.97, 102.77, 109.16, 110.43, 111.69.

**Platform risk.** A commercial recording will very likely be matched by YouTube's Content ID (a claim, muting or a block in some countries) and can draw a DMCA notice on Twitch, including in the stream's VOD. The owner accepted the copyright; the lead tells him this consequence before upload, and the 31.4 s and 15 s cut-downs carry the same risk.

## 2. Tutorial trailer: a showcase of the tools (to be rewritten, answer 166)

**Answer 166 (owner, 23 November 2026) withdraws storyline A below:** "no, don't make the tutorial the development process trailer of the zin mod, but rather generically that the zin mod has been built using the tools. Don't like specifically mention how I developed the mod. The trailer should show the magic of my tools and stuff and how it makes everything easy and possible to create total conversion etc." When the lane resumes, sections 2.1 to 2.5 and `storyboard_tutorial.jpg` are rewritten as a showcase of the tools, with ZIN shown generically as the total conversion built with them: focus trees laid out and rendered, map writes, flags and portraits through the image tool, the interface rendered, events and weighted logic inspected, the checks catching a fault, the game running. No account of how the owner developed ZIN and no owner answers quoted (decision 6 is void). Rule 0 still holds: every tool shot is a real call or result. Narration stays his Google speech-model voice. The text below is the withdrawn version, kept for its evidence list and honesty notes.

### 2.1 Storyline: A, the owner's word to the game (owner, answer 165)

**A. The owner's word to the game (chosen: one real request at a time, and the viewer sees what the tools did with it).** Device: the worked example; each chapter opens on one real line the owner wrote (from `docs/specs/owner_answers_20261121.md` or the earlier answers), follows it through the tools, and ends in the game. Form: a chain, where each chapter's result is the next chapter's starting picture. First two seconds: ZIN running (C-02's flight), with "One modder. A team of coding agents." Beats: the game, the kit, focus trees, the map, flags, portraits, the interface, a gate that catches a fault, the game runs, end card.

**B. One realm, start to finish.** Device: Aenor only, from its lore page to its focus tree, map, crown flags and capital in the game. Clean, but Aenor has no portrait or gate story of its own, so two of the strongest proofs (the face crop and the boot crash) would fall out.

**C. Before and after.** Device: split screen to one; every chapter is a before and an after, collapsing into the after. Striking, but it loses the why: the viewer sees results, not the tools.

The owner chose **A**; B and C stay here as the alternatives he passed over.

### 2.2 Spec

- **Output:** HyperFrames, 1920 × 1080, 30 fps, about 260 s (the narration's real length decides), stereo. Narrated (section 2.5); the music bed B1 sits at about 0.14 and is carved under the voice (`/hyperframes-audio`). The voice is the clock: each picture lands on the word that names it.
- **Look:** the "workshop" is ZIN's own dark walnut and parchment (the interface kit), with real screens shown at 1.6 to 2 times their size where one control matters. Chapter cards: Cormorant 600, 64 px; captions and labels Alegreya 400, at least 30 px. The owner's quoted words are set in Alegreya italic in parchment `#E9DFC7` with his answer number beneath, never retyped differently from the file.
- **Motion:** pushes onto the part that matters (0.5 s, `power2.inOut`), a held read of at least 0.5 s plus 0.3 s a word, then a pull back to the whole sheet or window. Terminal output is typed at its recorded speed, not faked.
- **Banned:** a typing-into-a-prompt opener, invented dashboards, bullet slides, three cards in a row, any tool result not traced to a commit or a recorded call, any claim the "Honesty notes" contradict.

### 2.3 Shot list

The **Evidence** column names the real source each shot is built from. `D-xx` is a desktop recording from section 4.2; commit hashes are on `zin/integration-r3`.

| Shot | Time | Chapter and picture | On screen (the narration is in 2.5) | Evidence |
| --- | --- | --- | --- | --- |
| T01 | 0:00–0:12 | **Hook.** C-02 flight over the Middle Lands, then C-03 country selection | "One modder. A team of coding agents." / "This is how ZIN was made." | Linux game captures |
| T02 | 0:12–0:30 | **The kit.** HOI4 Mod Setup preparing a mod (D-01), then the project folder: `CLAUDE.md`, `.claude/skills/`, `.claude/agents/`, `hoi4_wiki/` | "HOI4 Mod Setup gives the agent the rules, an offline wiki, [34] skills and [23] specialists" | D-01; counts from `ls .claude/skills .claude/agents` on the day |
| T03 | 0:30–0:50 | **A sentence becomes a plan.** One owner answer on screen, then the spec and the plan sheet it became | the owner's line (answer 145); "Every answer becomes a spec, a plan and a test" | `docs/specs/owner_answers_20261121.md`, the matching `docs/plans/<feature>/` |
| T04 | 0:50–1:20 | **Focus trees.** The inspector's verdict on the old layouts, ZIN's layouter, the render, the game capture | "The trees were cramped." / "52 blocked. 5 to revise." / "Re-laid, then judged again: 70 pass, 29 to review, none blocked." | commit `6c4c9c270`; `docs/plans/ui_overhaul/renders/focus_tree_aenor_focus_render.png`; `docs/plans/owner_review_20261105/screens/focus_aenor_east.webp` (commit `5070f5179`) |
| T05 | 1:20–1:50 | **The map.** Relief before and after on the Wall and Kingson; the state rebuild pilot; the game look | "The relief, redrawn from heightmap to shadow" / "States rebuilt, written on a scratch copy, then checked" | `docs/plans/map_relief/pictures/A_03_middle_lands_wall_kingson_before_after.jpg`, `docs/plans/map_rebuild/pilot/wall_kingson.jpg`, `docs/plans/map_relief/game_look_E.jpg`; map write commit `897443cb4` |
| T06 | 1:50–2:15 | **Flags.** The heraldry rules, the family sheet for Aenor's old crowns (treatments A and B), the owner's pick, the flags at game size | "Each family planned from its culture, then drawn" / owner: "A, arms with one charge" (answer 112) | `tools/content/data/world/heraldry_v2.json`, `docs/plans/flags_v2/family_01_aenor_crowns.jpg`, `docs/plans/flags_v2/sheet_01.jpg` |
| T07 | 2:15–2:45 | **Portraits.** The owner's critique, the face crop step, old crop against new, the redrawn sheet | owner's critique (answers 103 and 110) / "A face crop that finds the face, protects the hair and fits the game's frame" | commits `5ff3bf2eb` and `f6fe7fb13`; `docs/plans/portraits_sun_elves/crop_01_old_against_new.jpg`, `sheet_01_sunhot_rulers.jpg` |
| T08 | 2:45–3:10 | **The interface.** A concept, the GUI render, the game capture of the same bar | "Every window rendered before it reaches the game" | `docs/plans/interface_r3/topbar_b13_render.jpg`, `captures/offline/topbar_before.png` and `topbar_after.png`; a `hoi4.gui_render` call recorded as D-05 |
| T09 | 3:10–3:35 | **A gate catches a fault.** A state file with a byte-order mark crashed the boot; the check that now refuses it, failing then passing (D-06) | "One invisible byte crashed the game." / "Now the build refuses it." | commits `c62ef177a`, `36d3a7b05`, `73b08c110`; D-06 replays the check on a scratch copy |
| T10 | 3:35–3:55 | **Pictures from the imagegen MCP.** A plan, the variants, the review, the install, and the provenance line | "Every picture planned, checked, reviewed and recorded" | a recorded `hoi4_image_*` run (D-07); `art/source/provenance.jsonl` line count on the day |
| T11 | 3:55–4:10 | **The game runs.** The acceptance sweep grid; the whole-game historical run's result (who won); Live Tools in the playtest if they were used | "Then the game is played, start to end" | the playtest's captures and report (section 4) |
| T12 | 4:10–4:20 | **End card.** The six tool names, each with its GitHub address, over a ZIN frame | "Agentic HOI4 Modding · HOI4 Agent Tools · HOI4 Imagegen · HOI4 Live Tools · HOI4 Mod Setup" and the stream line | repository URLs from each README |

### 2.4 Honesty notes (what the tutorial must not overstate)

- **Focus layout.** In commit `6c4c9c270` the placing was done by ZIN's own layouter (`tools/focus_layout`), scored by the HOI4 Agent Tools quality report, because `focus_rewrite` failed on every ZIN tree with an internal schema error at the time. T04 says "the inspector judged it", not "the tool laid it out". If a later Agent Tools version lays out a ZIN tree itself, that run can be filmed instead.
- **ZIN's content builder** (`tools/content/`) is ZIN's own and not part of the published kit; the tutorial names it as "ZIN's builder" when it appears.
- **HOI4 Live Tools** launches the game, fires events and reads `error.log` with the Python package on Windows; the native Linux and macOS builds play campaigns experimentally and do not load mods (its README, "What works where"). ZIN's Linux footage comes from ZIN's own isolated acceptance harness (`tools/acceptance/`), not from Live Tools, and T11 says so. Live Tools appears only if the playtest used it, with its own recorded calls.
- **HOI4 Factory** is a hosted workspace still in development (its README: stages S01 to S03). The tutorial leaves it out unless the owner wants a "coming next" line (section 8).
- **Counts** (skills, specialists, provenance lines, commits, realms) are read on the render day, never rounded up.
- **Agents' mistakes stay in.** The portrait and focus chapters show the rejected result before the fix; that is the point of the tools checking each other.

### 2.5 Narration (owner, answer 165)

**Voice.** The owner's own Google speech-model key, stored at `C:\Users\klimp\.config\zin\google_speech_api_key` (found 23 November 2026; one 53-character token). The Cloud Text-to-Speech API refuses it ("API keys are not supported by this API"); the Gemini API accepts it, and its model list includes `gemini-2.5-flash-preview-tts`, `gemini-2.5-pro-preview-tts`, `gemini-3.1-flash-tts-preview`, `gemini-3.8-flash-tts` and `gemini-3.8-flash-lite-tts`. Production uses the best of these that the owner approves after hearing two voices read T01. The key is read from its file only at call time and is never printed, logged, copied or committed. No narration has been generated yet.

**Tone.** One calm, unhurried storyteller's voice, the same for every chapter, a little slower than conversation (about 140 words a minute). The lines below are about 380 words, close to three minutes of speech in a four-minute film, so every chapter has room for its pictures.

**Script.** The screen never repeats a spoken sentence word for word: the on-screen lines of 2.3 are labels and numbers, the narration tells the story. Counts in brackets are read on the render day.

| Shot | Narration |
| --- | --- |
| T01 | "This is ZIN, a new world for Hearts of Iron Four. One modder made it, together with a team of coding agents. This is how." |
| T02 | "It begins with HOI4 Mod Setup. It gives the agent the project's rules, an offline copy of the modding wiki, [34] skills and [23] specialist agents, each with its own job." |
| T03 | "Every piece of work starts as one line from the modder. The agent turns it into a written spec, a plan, and a check that proves it is done." |
| T04 | "The focus trees were cramped. The inspector in HOI4 Agent Tools judged them: fifty-two blocked. ZIN's own layouter placed every tree again, and the inspector judged again. None blocked. Then the trees were opened in the real game." |
| T05 | "The map's relief was redrawn from its heightmap. States were rebuilt on a scratch copy, inspected, and only then written back into the mod." |
| T06 | "Every flag family is planned from its people's history and culture, drawn with HOI4 Imagegen, and chosen by the modder. Here, Aenor's six old crowns." |
| T07 | "When the modder said the elves looked like influencers with make-up, the portraits were drawn again. And a face crop was built that finds the face, keeps the hair, and fits the game's frame every time." |
| T08 | "Every window is rendered by the agent tools before it ever reaches the game, so the layout is seen, judged and fixed first." |
| T09 | "Mistakes still happen. One invisible byte at the start of a state file crashed the game on boot. Now the build checks every state file, and refuses that byte." |
| T10 | "Every picture in ZIN is planned, generated, checked against the game's rules, reviewed, and recorded with its prompt and model. [N] records so far." |
| T11 | "Then the game itself is played, from the first day to the last, once as history wrote it, and once as it might have gone." |
| T12 | "These are the tools. They are free and open source. And ZIN goes live on [the stream]." |

The licences behind "free and open source": Agentic HOI4 Modding, HOI4 Agent Tools, HOI4 Live Tools and HOI4 Mod Setup are Apache 2.0, HOI4 Imagegen is MIT (each repository's `LICENSE`).

## 3. Storyboard sheets

`storyboard_launch.jpg` has one frame per launch shot (L01 to L25) and, under the frames, the edited track's loudness over the trailer's 117.21 s with its sections, the splice and every shot's cut; `storyboard_tutorial.jpg` has one frame per tutorial shot (T01 to T12) with the evidence picture it is built from. Each frame shows the planned on-screen line in the trailer's own type (Cormorant over the picture) and, under it, the shot number, time and sound. Frames for footage that still has to be filmed carry a **CAPTURE C-xx** tag and show the nearest existing capture or plate in that slot. The sheets were composed from committed art with the script `docs/plans/trailers/compose_storyboards.py` (deterministic; Pillow only; no generated pixels), so no new provenance lines were needed.

## 4. Capture list for the playtest runs

### 4.1 Game footage

**How:** the isolated Linux game through `tools/acceptance/drive.sh`, whose `rec NAME SECONDS X Y W H` line records a region at 30 fps (H.264, scaled to 1920 wide), under the shared game lock and a heavy slot. The harness runs at 1600 × 900 with shadows and multisampling off (`zin-live.sh`), so a first test clip (C-00) decides whether its motion is smooth enough; the owner decides after C-00 whether the hero shots stay on the harness or he records them on Windows (section 8). Stills for the storyboard can come from `zin-live.sh capture`.

**Every clip:** the interface hidden where the shot says "no interface" (the way to hide it is checked in C-00, on an overlay if needed); game speed as given; the camera move done by `xdotool` in one steady motion (no stops); 2 s of handle before and after the move; the file named after its C number in the run's exchange folder; the run noted in `docs/plans/trailers/captures.md` (date, commit, harness command, any error-budget result).

| C | For | Place | When | Camera and zoom | Interface | Length |
| --- | --- | --- | --- | --- | --- | --- |
| C-00 | test | anywhere on the map | start | a pan and a zoom, as fast as the hero shots | shown, then hidden | 20 s |
| C-01 | L02 | the whole continent | start date | fully zoomed out, still, then a slow 3 s push | none | 10 s |
| C-02 | L03, T01 | the Middle Lands west coast to the Great Wall and Kingson | start date | terrain zoom (the inked map with relief), a steady pan east | none | 15 s |
| C-03 | L05, T01 | country selection | frontend | the great realms row, then each region tab | frontend shown | 15 s |
| C-04 | L06 | Aenor and its old kingdoms | start date | political map mode, mid zoom, a slow drift | none | 10 s |
| C-05 | L08 | Volgan's dominion and the march border (Mirolon side) | before the Ember war, armies gathered | mid zoom on unit models | none | 10 s |
| C-06 | L09 | Umbravel; then its decision category with the Waking's count | after the first wars, when the count has moved | map at mid zoom, then the decisions window opened | decisions window only | 12 s |
| C-07 | L12 | the super-event window for a war (Volgan marches or the first war of the Last Crowns) | when it fires in the run | full frame on the window, its art and title | the event window | 8 s |
| C-08 | L13 | a river crossing battle with ZIN's 3D units | any large battle | closest zoom on the models, slow orbit along the line | none | 15 s |
| C-09 | L15 | the whole continent at war | mid game | a pull back from one front to the continent | front lines shown | 12 s |
| C-10 | L16, T04 | Aenor's focus tree, then one decision category | start date | the focus window scrolled along one route | focus window | 12 s |
| C-11 | L18 | a capital falling (Mirolon or Parim, whichever falls in the historical run) | the week it falls, at top speed | mid zoom, fixed camera | none | 15 s |
| C-12 | L22 | the Stranger's Road window with his road drawn | after his road has several stops | the window full frame | that window | 8 s |
| C-13 | T11 | the acceptance sweep's screens | any sweep | `sweep.sh` stills, not a clip | as the sweep | stills |
| C-14 | T11 | the end of the whole-game historical run: the final map and the winner | the run's end | fully zoomed out, still | none | 8 s |

The non-historical run films C-09 and C-14 again for comparison; T11 can show both side by side.

### 4.2 Desktop recordings for the tutorial

Recorded on the desktop, never of the Windows game. Each shows a real call and its real output; the call and its result file are kept beside the recording.

| D | For | What is recorded |
| --- | --- | --- |
| D-01 | T02 | HOI4 Mod Setup preparing a fresh copy of a mod (not ZIN itself) |
| D-02 | T03 | the coding client turning one owner answer into a spec entry (a replay on a scratch branch) |
| D-03 | T04 | `hoi4.focus_inspect` on a ZIN tree and its verdict; `hoi4.focus_render` of the same tree |
| D-04 | T05 | `hoi4.map_inspect` on the Wall and Kingson region; a `hoi4.map_rewrite` on a scratch modRoot |
| D-05 | T08 | `hoi4.gui_render` of the top bar and the picture it returns |
| D-06 | T09 | the state-file check failing on a scratch copy with a BOM added, then passing without it |
| D-07 | T10 | one `hoi4_image_*` run from plan to install on a scratch family (one paid image call, `chatgpt_login`, gpt-6-luna) |

## 5. Music and sound

**Launch trailer:** The Ace of Swords, the owner's choice (section 1.4). The Kevin MacLeod cues M1 to M5 of the first plan are dropped for the launch trailer; they stay in [`music_shortlist.md`](music_shortlist.md) as the fallback if a platform blocks the track.

**Tutorial bed:** B1, "Teller of the Tales", Kevin MacLeod (incompetech.com), CC BY 4.0, already a ZIN super-event cue (`docs/plans/super_events/CREDITS_music.md`); second choice "Village Consort", same licence. The full track is downloaded again from incompetech at production time (the repository keeps only a 50 s cue edit). Not auditioned yet.

**Rules for everything else:** public-domain recordings of public-domain works, CC0, or CC BY with its credit line; CC BY-SA, NC and ND are out because the trailers are cut and stay all rights reserved; CC0 and CC BY sound effects only (the lead's default; the Sonniss bundle is not used).

**Sound effects (open):** page turn, wind, ice cracking (L19), battle din and one deep impact are still unsourced; the search found no verified CC0 or CC BY file yet (two unverified leads: an OpenGameArt drum loop listed as CC0, and a Freesound impact). With the owner's track carrying the launch trailer, effects are few and sit under it: each needs a cause on screen and is found and verified before the cut.

**Content ID:** for the launch trailer, see 1.4 (a commercial recording: expect a claim). For B1, incompetech documents Content ID claims on its tracks and asks for the credit in the description; the risk is moderate.

**Credit block for the descriptions:**

```text
Launch trailer
Music: "The Ace of Swords" by The Alan Parsons Project.

Tutorial trailer
Music: "Teller of the Tales" Kevin MacLeod (incompetech.com)
Licensed under Creative Commons: By Attribution 4.0 License
http://creativecommons.org/licenses/by/4.0/
Narration voiced with Google's Gemini speech model.
```

The credit for The Ace of Swords is a courtesy line; it grants no rights.

## 6. Production plan (HyperFrames)

Read before building: `/hyperframes` (contract and work loop), `references/types/launch.md` and `references/types/explainer.md`, `story.md`, `spec.md`, `sound.md`; `/general-video` for the multi-scene build; `/hyperframes-studio` for the timeline layout (every scene a sub-composition, one element kind per track, one caption track); `/media-use` for placing local media with ledger records.

1. **Projects outside the mod folder.** Two HyperFrames projects, `zin-launch` and `zin-tutorial`, in a folder outside `mod/zin` (proposed `C:/Users/klimp/Documents/Projects/zin-trailers/`), so no video files ship with the mod or reach the Workshop upload. Each gets `BRIEF.md`, `STORYLINES.md` (section 1.1 or 2.1), `SPEC.md` (1.2 or 2.2) and `STORYBOARD.md` (one `## Frame N` block per shot of 1.3 or 2.3).
2. **Media in.** Plates, super-event art, loading screens and portraits are copied from `art/source/` and ingested with `npx hyperframes media-use resolve --from <file>` so each has a ledger record; captures and desktop recordings likewise. The only generated media is the tutorial's narration (2.5). No HeyGen catalog, voice or generated pictures. Grain, vignette and grades go through `npx hyperframes media-treatment`.
3. **Plate resolution.** The committed Chronicle plates are 864 × 324; the provenance records show they were generated at 3,072 × 1,184 (`../raw/chronicle/plates/`), which is not in this checkout. Production finds those raw files, or regenerates the fourteen plates the launch uses from their recorded prompts through `hoi4_imagegen` (`chatgpt_login`, gpt-6-luna) and appends the new provenance lines; an 864-wide plate upscaled to 1920 is too soft for a hero shot. Super-event pictures (768 × 512) are used inside the letterbox at no more than 1.5 times their size, or regenerated the same way.
4. **Music as the clock.** Launch: two `<audio>` clips of the owner's FLAC, read from its own path or a copy in the project's ignored `assets/private/` (never in the mod repository): track 0.000–85.798 at trailer 0, and track 147.098–178.511 at trailer 85.798, joined with a 2-frame crossfade; `npx hyperframes beats` on the edit confirms the grid of 1.4 before the cuts are locked. Tutorial: narration clips plus bed B1 carved under them. Levels about −14 LUFS, true peak −1 dBTP, measured with `npx hyperframes audio <video> --json` and reported as measured, not heard.
5. **Narration.** `docs/plans/trailers/narrate.py` (written at production) sends each line of 2.5 to the Gemini speech model with the key read from `~/.config/zin/google_speech_api_key` at call time (never printed, logged, copied or committed), writes one WAV per line into the tutorial project, and records model, voice, text and SHA-256 of each file in the project's `narration.json`. The owner hears two voices on the T01 line before the rest is made.
6. **Build, check, review.** One sub-composition per act (launch) or chapter (tutorial). `npx hyperframes check --json` until clean; `npx hyperframes snapshot --review` and a `REVIEW.md` per project; the frames beside the storyboard; the owner sees the Studio preview before any render.
7. **Render and hand over.** 1080p30 H.264 masters, plus the 30 s and 15 s cut-downs of the launch trailer. Files stay local; the owner uploads.

## 7. Order of work

1. Done: the owner chose storylines, music, voice and mark (answer 165). Open: the lead checks the *(lore check)* lines; the owner sees this re-timed sheet.
2. The playtest runs film C-00 first, then C-01 to C-14 as their moments arrive; the lane records each in `captures.md`.
3. Desktop recordings D-01 to D-07 once the tools' versions for the stream are fixed.
4. The lead says the content is final; numbers are read from that build (`numbers.md`).
5. Production as in section 6; the owner reviews the Studio preview, then the renders.

## 8. Decisions

**The owner's (answer 165, recorded in commit 3199c8cbf):**

1. **Launch storyline:** "A: Chronicle opens".
2. **Tutorial storyline:** "A: Your word to game".
3. **Title mark:** "ZIN logo", his logo as on the map frame (answer 113). The storyboard uses the committed silver matte `art/source/branding/owner_emblem_matte.png`; the render takes his full-size logo from his own files (`C:/Users/klimp/Documents/ZIN/Themed/Logos/`, read only, never copied into the repository).
4. **Narration:** his Google speech-model key (section 2.5), in place of the plan's text-only default.
5. **Music:** The Ace of Swords for the launch trailer, copyrighted and accepted as such (section 1.4).
6a. **Tutorial direction (answer 166):** a generic showcase of the tools, with ZIN as the total conversion built with them; storyline A is withdrawn (section 2).
6b. **On hold (owner, 23 November 2026):** the trailers wait for the final, tested game.

**The lead's working defaults for the rest (answer 165):**

6. **His words on screen:** void (answer 166: no owner answers are quoted).
7. **Hero footage:** decided after the C-00 test clip: the Linux harness, or his own Windows recording at full settings.
8. **The last line:** the date and the stream channel, both.
9. **Sound effects:** CC0 and CC BY only.
10. **HOI4 Factory:** left out.

## 9. Not done in this plan

- The Ace of Swords was analysed by signal (tempo, loudness, onsets, segmentation), not heard; the section names in 1.4 are by loudness, and the splice at 85.80 to 147.10 must be heard before it is locked.
- No narration has been generated; the key was only checked against the voice-model list.
- Sound effects are not sourced yet.
- No game footage exists yet for C-00 to C-14; the storyboard shows stand-ins in those slots.
- The *(lore check)* lines and every count in brackets are open until the lead's check and the final build.
- The raw 3,072-wide Chronicle plates are not in this checkout.
