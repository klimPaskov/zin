# ZIN music station: plan and proposed track list (27 Nov 2026, music lane)

## How a 1.20 station works (read from vanilla and the Fallout mod 2265420196, which adds eight stations)

- `music/*.ogg` plus a `music/<any>.asset` with `music = { name file volume }` per song. `name` is the song id and the localisation key of its title (63 chars max).
- `music/<any>.txt` starts with `music_station = "<id>"` and then `music = { song = "<name>" chance = { base / factor / add / modifier = { factor = N <country-scope triggers> } } }` per song. `chance` is evaluated in the player's country scope. Used in vanilla: has_war, has_government, original_tag, any_enemy_country, has_completed_focus, NOT/OR. The Fallout mod also uses country flags (`disable_ambient_music`) and its own scripted triggers.
- `interface/music_station_<id>.gui` defines two windows: `<id>_faceplate` (player bar) and `<id>_stations_entry` holding one `checkBoxType select_station_button` whose sprite is the album art. The sprite is a 2-frame DDS (unselected, selected) in a `.gfx` (`noOfFrames = 2`, vanilla size 162 x 130 per entry).
- Localisation: `<id>_TITLE` in a `*_l_english.yml`; song titles under the song names.
- Script: `play_song` / `scoped_play_song` need a defined song name (an undefined one only logs).
- Main menu plays the song `maintheme`; `music.asset` defines it, so ZIN defines its own `maintheme`.
- The vanilla music folders (`music`, `music/hoi2`, `music/hoi3`) are already on the dispositions list as `replace_path`, stage 4 (spec 08/04 route 1). The stage is not raised yet: today nothing of ZIN's own exists except the 34 super-event cues (`music/zin_super_events.asset`, CC0/CC BY/PD recordings, credits in `docs/plans/super_events/CREDITS_music.md`).

## Station plan

- ONE station. Engine id stays `base_music` (default selection, `maintheme` and saved player settings keep working), title `Songs of Aoaz` through `base_music_TITLE`, ZIN's own faceplate and album art in `interface/music_station_base.gui` (same-name override). Vanilla/DLC/classic songs go with `replace_path` music, music/hoi2, music/hoi3 so the player lists only ZIN.
- Open engine question to settle on the Linux run: does an empty station (the `classic` window from `music_station_classic.gui`, the DLC radio stations) still list in the player when it has no songs? If yes, the files get overridden by name with the same header and no songs, or ZIN's `base_music` is the only one selectable by fallback. I will not start the game; I need the lead's slot for a short player-screen capture, after the tracks exist.
- Album art: one 2-frame DDS 162 x 130 (frame 1 unselected, frame 2 selected), sprite `GFX_zin_album_art`, `gfx/interface/topbar/musicplayer/zin_album_art.dds`. Picture request to the assets lead after the owner confirms the station name.
- Weights (country scope, all numbers in `tools/content/data/music/station.json`, one place to tune):
  - peace: `has_war = no` x1
  - war: `has_war = yes` x1
  - losing: `surrender_progress > 0.15` x3 (`has_capitulated` x0 for the occupied)
  - winning: `any_enemy_country = { has_capitulated = yes }` x2 (hopeful/triumph tracks)
  - tension: `global.zin_gathering_dark > 39` x2 for the tension group, x0.4 for the peace group
  - region: `has_country_flag = zin_region_<key>` x3 for that region's colour tracks (Cold, North, East, West, Dark/Ember, Magical, Middle)
  - story: `scoped_play_song` from events (Einar named, Afrit revealed, War of the Last Crowns); story tracks have `factor = 0` in the rotation
  - `has_country_flag = zin_se_music_off`-style opt-out is not needed here; the existing super-event cues keep their own `zin_se_*` songs and are not in the rotation.
- ~36 tracks: 1 main theme, 8 peace, 6 hopeful/winning, 6 tension, 8 war, 5 losing/mournful, 6 region-and-story flavour.

## Proposed tracks (all downloadable legally; licence confirmed on the page named; the owner picks)

Credit lines go in the mod README and Steam description (CC BY needs attribution). Scott Buckley: `"<Title>" by Scott Buckley - released under CC-BY 4.0. www.scottbuckley.com.au`. Nakarada: CC BY 4.0, credit "Alexander Nakarada (serpentsoundstudios.com)", licensor named on Bandcamp page. Musopen/Commons PD needs no credit.

### Main theme (menu)
1. Shoulders of Giants - Scott Buckley (CC BY 4.0) - slow, majestic, heroic crescendo - https://www.scottbuckley.com.au/library/shoulders-of-giants/ (alt: Rise of Kingdoms, Nakarada 3:23)

### Peace (Middle Lands, the Golden Court, the long peace)
2. Echoes of Home - Scott Buckley - warm, nostalgic orchestral - /library/echoes-of-home/
3. Clear Skies - Scott Buckley - /library/clear-skies/
4. Medieval Chateau - Alexander Nakarada, 2:53 - https://alexandernakarada.bandcamp.com/track/medieval-chateau
5. Chivalry Fair - Nakarada, 3:58 - /track/chivalry-fair
6. Enchanted Forest - Nakarada, 6:10 - /track/enchanted-forest (Magical Lands colour)
7. Memories of Stone - Scott Buckley - Hardanger fiddle, bittersweet - /library/memories-of-stone/
8. Morning Mood (Peer Gynt) - Grieg, Musopen Symphony, 3:49, public domain - https://commons.wikimedia.org/wiki/File:Grieg_-_Peer_Gynt_Suite_No._1,_Op._46_-_I._Morning_Mood_(Musopen_Symphony).flac
9. Hebrides Overture (Fingal's Cave) - Mendelssohn, Musopen Symphony, 11:23, public domain - https://commons.wikimedia.org/wiki/File:Mendelssohn_-_Hebrides_Overture,_Op._26_(Musopen_Symphony).flac (North Lands / Triton's Islands)

### Hopeful and winning
10. Rise Above - Scott Buckley - /library/rise-above/
11. Born of the Sky - Scott Buckley - /library/born-of-the-sky/
12. Together We Stand - Nakarada, 3:36 - /track/together-we-stand
13. The Wandering King - Nakarada, 4:54 - /track/the-wandering-king-2
14. Hyperion - Scott Buckley - brass fanfare, ethereal voices - /library/hyperion/
15. Victor Lux - Scott Buckley - full brass and choir - /library/victor-lux/

### Tension (the Gathering Dark, unease, Umbravel)
16. Anabasis I - Scott Buckley, strings, suspense - /library/anabasis-i/
17. Katabasis I - Scott Buckley, low strings - /library/katabasis-i/
18. Incantation - Scott Buckley, dark ritual - /library/incantation/
19. Balefire - Scott Buckley, brooding gothic folk - /library/balefire/
20. Dark Hollows - Nakarada, 6:20 - /track/dark-hollows
21. Before the Fall - Nakarada, 2:02 - /track/before-the-fall

### War
22. Song of the Forge - Scott Buckley, epic dwarven war march (licence line read on page) - /library/song-of-the-forge/
23. Prepare for War - Nakarada, 4:36 - /track/prepare-for-war
24. Now We Ride - Nakarada, 5:05 - /track/now-we-ride
25. The Great Battle - Nakarada, 3:17 - /track/the-great-battle
26. Enemy at the Gates - Nakarada, 3:07 - /track/enemy-at-the-gates
27. Vanguard - Scott Buckley, driving epic - /library/vanguard/
28. Uprising - Scott Buckley, dark slow-burn to heroic - /library/uprising/
29. In the Hall of the Mountain King - Grieg, Musopen Symphony, 2:34, public domain - https://commons.wikimedia.org/wiki/File:Musopen_-_In_the_Hall_Of_The_Mountain_King.ogg
30. Night on Bald Mountain - Mussorgsky, Musopen, 12:13, public domain - https://commons.wikimedia.org/wiki/File:Modest_Mussorgsky_-_night_on_bald_mountain.ogg (Dark Lands / Ember Lands war)

### Losing and mournful
31. Sorrow - Nakarada, 3:04 - /track/sorrow
32. Loss - Nakarada, 2:34 - /track/loss-2
33. Kingsfall - Nakarada, 3:13 - /track/kingsfall
34. Valse triste - Sibelius, Judith Bokor (cello) 1925 record, 4:22, public domain in the US - https://commons.wikimedia.org/wiki/File:Judith_Bokor_plays_Valse_triste_by_Sibelius.flac
35. Nimrod (Enigma Variations) - Elgar, Barbirolli / Halle 1947, 2:54, PD-EU-audio - https://commons.wikimedia.org/wiki/File:Elgar;_Enigma_variations,_Theme_IX._Nimrod.ogg

### Region and story flavour
36. Cold Journey - Nakarada, 4:50 - Cold Lands
37. Winter Waltz - Scott Buckley - Cold Lands / court feast
38. In the Steppes of Central Asia - Borodin, Musopen Symphony, 7:38, public domain - East Lands - https://commons.wikimedia.org/wiki/File:Borodin_-_In_the_Steppes_of_Central_Asia_(Musopen_Symphony).flac
39. Estampie "Chominciamento de Gioia" - Ririkuku, 6:07, CC BY-SA 4.0 (share-alike on that file only) - West Lands market - https://commons.wikimedia.org/wiki/File:Chominciamento_de_Gioia1.ogg
40. Honour Among Thieves / Three Sheets to the Wind - Scott Buckley folk - tavern/West Lands

Unchecked per-track licence lines (site-wide CC BY 4.0 statement only): the Buckley rows other than Song of the Forge, the Nakarada rows (album page only). I read each track page again before downloading and record the exact line in the manifest. Buckley "A Dragon's Lullaby (2023)" and "Phoenix (2026)" are left out until verified.
Kevin MacLeod's catalogue (already used for super events) could not be read by the fetcher; add tracks from it only after a page check.

### Copyrighted option (owner supplies the file, never ripped)
Only one file is on the owner's machine: The Alan Parsons Project - The Ace of Swords (reserved for the trailer; can also sit in the war group if he says so). Fitting copyrighted pieces he could name and supply: Howard Shore, *The Lord of the Rings* (Concerning Hobbits, The Bridge of Khazad-Dum, The Breaking of the Fellowship, The Riders of Rohan, Isengard Unleashed, Minas Tirith); Hans Zimmer, *Gladiator* (The Battle, Now We Are Free); Jeremy Soule, *Skyrim* (Dragonborn, Sovngarde); Two Steps from Hell (Heart of Courage, Protectors of the Earth, Victory); Hans Zimmer / Lorne Balfe style. Each stays "owner-supplied, copyrighted" in the manifest with checksum.

## Where things go
- `tools/content/data/music/station.json` (songs, groups, weights, titles, sources) and `tools/content/modules/music_station.mjs` (writes `music/zin_songs.txt`, `music/zin_music.asset`, `interface/music_station_base.gui`, the album-art sprite in `interface/zin_music.gfx`, localisation, and the credits).
- `audio/source/music/` holds the downloaded originals and `audio/source/music/manifest.json` (source URL, licence, credit, SHA-256 of original and ogg). Converted `music/zin_<id>.ogg` through ffmpeg (Vorbis, 44.1 kHz, quality 5), loudness to -16 LUFS, a short fade where a work is cut.
- Docs page: `docs/music_station.md`.
