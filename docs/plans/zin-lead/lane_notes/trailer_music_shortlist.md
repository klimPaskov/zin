# ZIN trailer music and sound shortlist

Research date: 22 November 2026. Scope: shortlist only. Nothing was downloaded, edited, converted or wired. No repo file was changed.

Important limit: nothing was auditioned by ear. Durations for the existing cues come from `docs/plans/super_events/audio_provenance.md` (they are 50 s cue edits, not full tracks). Tempo, edit points and fit are judged from catalogue descriptions only. Every candidate needs an owner audition before use.

## Licence rules applied

- Accepted: public domain recording with public domain composition, CC0, CC BY 3.0 or CC BY 4.0 with an attribution line.
- Rejected for the trailer bed: CC BY-SA, NC, ND, and unlicensed or unclear material.
- Proprietary royalty-free bundles (Sonniss GDC) are not CC0 or CC BY. They are listed separately and need an owner decision.

## Verified facts used

- Incompetech FAQ (https://incompetech.com/music/royalty-free/faq.html): the credit format is `Title Kevin MacLeod (incompetech.com)` followed by `Licensed under Creative Commons: By Attribution 4.0` and the CC BY 4.0 URL. Videos, including monetised YouTube, are permitted when credited. For YouTube, the credit goes in the video description and must not be obscured. Verified by fetch on 22 November 2026.
- Incompetech Content ID page (https://incompetech.com/music/royalty-free/youtube-contentid.html): the site documents Content ID claims on its tracks and advises adding a `"Title" by Kevin MacLeod` credit to the description before disputing. Claims are usually released within 72 hours. Contact help@incompetech.com. Verified by fetch.
- Content ID history: a 2014-era Daily Dot report (https://dailydot.com/?p=41888) says claims on MacLeod's tracks were filed through CD Baby distribution. This is old and was not checked for 2026 claims. The risk is moderate and unverified for the current catalogue.
- Sonniss GDC bundle (https://sonniss.com/gameaudiogdc and https://sonniss.com/gdc-bundle-license/): the FAQ lists trailers among permitted uses. The licence grants public performance "over any form of medium" when synchronised within the licensee's project. It does not name trailers in the licence text. Redistribution as sound effects is prohibited. AI training is prohibited. Version 2.0 is effective 27 August 2026. The licence is proprietary, not CC0 or CC BY. The site's bundle-year statements conflict (FAQ says GDC 2015 to 2024; a 2026 bundle was reported elsewhere). Status: permitted in principle for a trailer; owner decision needed because it is not CC0 or CC BY.
- Freesound: one result returned for "distant war drums" with a CC0 filter, showing "Muffled Distant Explosion" by NenadSimic. The per-file licence and duration were not shown. Unverified.
- OpenGameArt node 176112 (Horde War Drums loop, William Hector, listed as CC0, 130 BPM): returned HTTP 403 when fetched. Only the search snippet supports the licence. Unverified.

## Reuse candidates from the existing super-event set

The existing cues are 50 s edits with a 1.5 s fade-in and a 3 to 4 s fade-out baked into the file. For a trailer they would need trimming and joining. All cues are in `music/zin_se_<key>.ogg`. The repo sources are listed in `docs/plans/super_events/CREDITS_music.md` and `tools/content/data/super_event_music.json`.

| Track | Repo key | Licence | Licence page or URL | Role fit for the trailer | Status |
|---|---|---|---|---|---|
| Oppressive Gloom | black_north_marches | CC BY 4.0 | https://incompetech.com/music/royalty-free/mp3-royaltyfree/Oppressive%20Gloom.mp3 | Dark strings, bass clarinet, percussion; composer notes it loops. Fits the rising-tension section and a looped bed | Recommended, primary candidate for the arc |
| Wretched Destroyer | volgan_marches | CC BY 4.0 | https://incompetech.com/music/royalty-free/mp3-royaltyfree/Wretched%20Destroyer.mp3 | Basses, cellos, bassoons, pipe organ; dark, driving, eerie. Fits escalation | Alternate |
| Crusade | last_crowns | CC BY 4.0 | https://incompetech.com/music/royalty-free/mp3-royaltyfree/Crusade.mp3 | Horns, trombones, trumpets, percussion; epic, dark. Best full-war fit | Alternate, with a flag: the composer says it was written for a video game (title not identified). Owner must check it does not echo another game |
| Death of Kings | mirolon_falls | CC BY 4.0 | https://incompetech.com/music/royalty-free/mp3-royaltyfree/Death%20of%20Kings.mp3 | Brass, drum, chimes; remembrance. Fits a held-breath or aftermath beat | Alternate for the Einar section |
| Past the Edge | lorien_falls | CC BY 4.0 | https://incompetech.com/music/royalty-free/mp3-royaltyfree/Past%20the%20Edge.mp3 | Solo voice, cellos, violins; slow and dark. Fits the single-voice Einar beat (95 to 105 s) | Recommended for the Einar section |
| Teller of the Tales | heir_of_aen | CC BY 4.0 | https://incompetech.com/music/royalty-free/mp3-royaltyfree/Teller%20of%20the%20Tales.mp3 | Lute and guitar duet; calm, ancient-inspired. Fits the quiet opening (0 to 25 s) | Recommended for the opening |
| Plaint | nafeher_falls | CC BY 4.0 | https://incompetech.com/music/royalty-free/mp3-royaltyfree/Plaint.mp3 | Bassoon and harp; slow, dark, grieving. Fits a closing or an opening | Alternate for the opening |
| Intrepid | name_of_the_deliverer | CC BY 4.0 | https://incompetech.com/music/royalty-free/mp3-royaltyfree/Intrepid.mp3 | Strings, tuba, trombones, voice, drums; eerie, somber | Alternate; contains a vocal |
| Heroic Age | heir_returns | CC BY 4.0 | https://incompetech.com/music/royalty-free/mp3-royaltyfree/Heroic%20Age.mp3 | Epic, bright, heroic; source is 1:37 | Alternate for the final hit (105 to 115 s) |
| Crossing the Chasm | western_crossing | CC BY 4.0 | https://incompetech.com/music/royalty-free/mp3-royaltyfree/Crossing%20the%20Chasm.mp3 | Drums, low strings, singer; driving | Rejected for now: the composer's note ties it to his "Adventure, Ho!" show. Owner must check before any use |
| The Descent | black_compact | CC BY 4.0 | https://incompetech.com/music/royalty-free/mp3-royaltyfree/The%20Descent.mp3 | French horns, trombones, tuba; dark, epic | Alternate |
| Tabuk | east_crosses_the_rift | CC BY 4.0 | https://incompetech.com/music/royalty-free/mp3-royaltyfree/Tabuk.mp3 | Strings, percussion, flute; eastern epic | Alternate, eastern war host only |
| Village Consort | ending_western_crown | CC BY 4.0 | https://incompetech.com/music/royalty-free/mp3-royaltyfree/Village%20Consort.mp3 | Guitar, recorders, gemshorn, drums; rustic and bouncy | Recommended for the tutorial bed (second choice). Composer says it is not historically accurate |
| Noble Race | ending_lost_cause | CC BY 4.0 | https://incompetech.com/music/royalty-free/mp3-royaltyfree/Noble%20Race.mp3 | Full orchestra; epic, semi-heroic | Rejected for the trailer as a weak fit |
| Royal Coupling | ending_strait_master | CC BY 4.0 | https://incompetech.com/music/royalty-free/mp3-royaltyfree/Royal%20Coupling.mp3 | Bright, a bit of a march | Rejected: weak march |
| The cliff (Schumann, Nänie) | the_cliff | CC BY-SA 3.0 | https://commons.wikimedia.org/wiki/File:Schumann_Naenie_sung_by_the_dwsChorale.ogg | Choral elegy | Rejected for the trailer bed: share-alike |
| Eastern oud (Andy R. Jordan) | ending_eastern_king | CC BY-SA 3.0 | https://commons.wikimedia.org/wiki/File:Oud_music_by_Andy_R._Jordan_1V2_long.mp3 | Oud line | Rejected for the trailer bed: share-alike |
| O Lord God (Luther chorale) | ending_ashen_throne | CC BY-SA 4.0 | https://commons.wikimedia.org/wiki/File:16_O_Lord_God.flac | Sacred choral | Rejected for the trailer bed: share-alike |
| Byrd, Mass Agnus Dei | varner_falls | CC BY 3.0 | https://commons.wikimedia.org/wiki/File:Byrd_4-Part_Mass_-_Agnus_Dei.ogg | Choral, quiet | Possible quiet opening alternate; CC BY 3.0 needs a credit line |
| Palestrina, Missa Papae Marcelli (Agnus Dei, Sanctus, Kyrie) | deliverer_crowned, kusven_forth, hall_of_horos, ending_children_of_volgan | CC0 (European Archive / Musopen recording) | https://commons.wikimedia.org/wiki/File:Missa_Papae_Marcelli_-_IV._Sanctus.flac | Sacred polyphony, quiet to moderate | Possible quiet opening alternate; no attribution line required |

Other notes on the reuse set: none of the existing super-event cues is a full-length trailer track, and none was auditioned. The brief's 90 to 120 s arc needs looping or joining on any of them.

## Track candidates for A (cinematic trailer)

No new incompetech track was verified from its page during this session. The incompetech catalogue pages returned no track list (JavaScript-rendered), so no new title could be confirmed. All A candidates therefore come from the existing set above.

- Primary, carries most of the arc: Oppressive Gloom (CC BY 4.0). Dark strings with a loop point. Edit points and BPM unverified. Pairs with Wretched Destroyer and Crusade for the battle section.
- Opening and closing: Teller of the Tales (CC BY 4.0). Calm lute and guitar. Quiet fantasy opening.
- Einar section: Past the Edge (CC BY 4.0). Solo voice and strings.
- Final hit: Heroic Age (CC BY 4.0), or Death of Kings for a brass-led hit.

Content ID risk, summarised: incompetech tracks are distributed through CD Baby, with a documented history of Content ID claims (2014). The site advises the credit in the description. Risk for each track is moderate and unverified for 2026. Mitigation: place the credit in the description and be ready to dispute.

## Track candidates for B (tutorial trailer)

Calm, steady, unobtrusive, looping:

1. Teller of the Tales (CC BY 4.0). Lute and guitar, calm. Recommended.
2. Village Consort (CC BY 4.0). Recorders and drums, workshop feel. Composer says not historically accurate; acceptable for a tutorial bed.

Neither has a verified loop point or BPM.

## Sound effects for C (cinematic)

All candidates below are unverified for licence and duration. The sources could not be confirmed on their pages.

| Need | Candidate | Source | Licence | Status |
|---|---|---|---|---|
| Distant war drums | Horde War Drums loop (William Hector), 130 BPM | https://opengameart.org/node/176112 | CC0 per search snippet only; fetch returned 403 | Unverified; the best lead for the drums |
| Deep impact hit | Muffled Distant Explosion (NenadSimic) | Freesound search result (single result under a CC0 filter) | Per-file licence not shown | Unverified; needs the file page |
| Horn call | Horn #3 (BigSoundBank #3506) | https://bigsoundbank.com/horn-3-s3506.html | CC0 per search snippet; it is a vehicle horn, about 1 s | Rejected for role |
| Wind over land, fire crackle, battle din, clash of steel | none found | none | none | Blocked: no verified CC0 or CC BY candidate found in this session |

Sonniss GDC bundle: the grant plausibly covers a trailer as synchronised media, and the FAQ names trailers. It is proprietary, not CC0 or CC BY, and the year coverage conflicts across the site. Recommend an owner decision before use. If accepted, it would supply wind, fire and impact candidates that have not yet been searched.

## Recommended picks

- A, primary: Oppressive Gloom (CC BY 4.0), with Wretched Destroyer and Crusade as alternates (owner to check Crusade's game tie) and Past the Edge for the Einar section.
- A, opening: Teller of the Tales (CC BY 4.0).
- B, tutorial bed: Teller of the Tales (CC BY 4.0), with Village Consort as the second choice.
- C: blocked for most cues. Only the OpenGameArt drums and the Freesound explosion are leads, both unverified.

## Attribution block (paste into the video description)

Music:
- "Oppressive Gloom" Kevin MacLeod (incompetech.com), Licensed under Creative Commons: By Attribution 4.0 License http://creativecommons.org/licenses/by/4.0/
- "Wretched Destroyer" Kevin MacLeod (incompetech.com), Licensed under Creative Commons: By Attribution 4.0 License http://creativecommons.org/licenses/by/4.0/
- "Past the Edge" Kevin MacLeod (incompetech.com), Licensed under Creative Commons: By Attribution 4.0 License http://creativecommons.org/licenses/by/4.0/
- "Teller of the Tales" Kevin MacLeod (incompetech.com), Licensed under Creative Commons: By Attribution 4.0 License http://creativecommons.org/licenses/by/4.0/
- "Heroic Age" Kevin MacLeod (incompetech.com), Licensed under Creative Commons: By Attribution 4.0 License http://creativecommons.org/licenses/by/4.0/

Add these only if the owner selects them: "Crusade" (after the game-tie check), "Death of Kings", "Village Consort", "Plaint". Add the Byrd and Palestrina lines only if those tracks are used.

Add any sound effect or Sonniss line only after its licence is verified and the owner accepts it.

## Unverified items

- No track was auditioned; durations and tempos are from catalogue descriptions and the repo record only.
- Incompetech catalogue pages are JavaScript-rendered; no new incompetech title was confirmed from its page.
- Freesound per-file licences were not verified (one result, no licence shown).
- OpenGameArt node 176112 returned HTTP 403; its CC0 claim rests on a search snippet.
- Sonniss bundle year coverage conflicts across the site; the licence text does not name trailers.
- Content ID history is from 2014 reporting; no current claim lookup was possible.
- Edit points for every candidate are unknown.
