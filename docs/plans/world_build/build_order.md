# World build: roster v2 and the new map into the game (build order)

**Status:** the world-build lane's plan for the lead, 27 November 2026; nothing in `map/`, `history/` or `common/` is changed by it.
**Mandate:** owner answer 230 (27 November): "the map is still old ... ukhazorr that should have disappeared. And the terrain is still the old one" / "why the hell does olen own the horn of volgan?" / "Add some realms there that could control territory there" (near Hirolon); answer 93 ("Build it into the game now").
**Reads:** `docs/plans/roster_v2_build/plan.md` (Phase A, tranches T1 to T6), `docs/plans/map_rebuild/plan.md` and `pilot.md`, `docs/plans/map_relief/prototype.md`, the map-relief lane's hand-over (side notes, `map_relief_state_for_world_build.md`), `docs/world/roster/roster_v2.json`, the chapters, the vault.

## Where things stand

| Piece | State | Where |
| --- | --- | --- |
| Relief E4 (land shapes, the Wall, Kingson's basin) | accepted (answers 116, 117, 123) | `C:\zmap\relief\heightmap_candidate_E4.bmp`, rivers `rivers_E4.bmp` |
| Stronger relief V6 or V7 | owner has not picked (answer 125 asked for both looks); same heightmap E4A, only the colour map differs | `C:\zmap\relief\overlay_V6`, `overlay_V7` |
| Coasts, states and provinces regrown along the land | piloted on two boxes only (the Sun's isles, the Wall with Kingson); the map-wide pass never ran | `C:\zpilot\mods\zinpilot`, `docs/plans/map_rebuild/scripts/` |
| Ownership v2 | pass 13e accepted (answer 158) on today's 2,620 state ids, on E4 | `tools/content/data/world/ownership_v2.json` |
| Roster migration (330 rows, the 134 new tags) | written and tested, never applied | `tools/migrations/roster_v2.mjs`, `new_tags_draft.json` |
| New realms' flags and portraits | flags v2 not produced for them (answer 220 refused the family pages); portraits partly drawn | flags v2 lane, portrait lanes |
| Agent Tools | 4.20.1 installed: the baseline-fingerprint write route the pilot waited for | |

The owner's three named faults are all already settled in roster v2, which never reached the game:

- **Ukhazorr** ends; its 5 states go to Aenor (`roster_v2.json`, `middle_lands.md` §12.4).
- **The Horn of Volgan** is the long thin northern tip of Vez, Volgan's island: today's states 2007 and 2025, joined to Dolon's 2026 and 2006. Roster v2 keeps Olen on exactly those two states, so building it as written would repeat the fault. The chapter itself calls this a map error: "Nan's three states and Olen's two lie on Vez's north and north-west coasts ... not where the owner drew them, and the map lane sets them right" (`ember_lands.md` §14.5). Its §1.2 puts Olen on "the thin isle off the north-east" of Mirolon's peninsula (the owner's label "Olen", "Thin northeastern island"), and §11 calls Puvulan "Volgan's realm on Vez", which "takes Olen's foothold on Vez".
  Proposed (for the lead's yes): the horn goes to Puvulan; Olen moves to the isle of 1817 and 1818 off Mirolon's north-east (today Krittik's, Mirolon's in roster v2, two states as Olen's target), or to a thin isle the regrowth cuts there; Nan's three states move to the Nan Mountains at the peninsula's southern tip in the same pass.
  Olen's 27 mainland states stay the East's Ember Shore (Selmoth, Ilkenis, Kalenis, 6 wild; `east_lands.md` §6.4).
- **The unheld lands near Hirolon** are the 7 Hiloron foothill states (931, 932, 1349 to 1353) with no owner in `history/states` today. Roster v2 gives them to Hirolon (3), Tirlan (1), Nerivaellora (1) and Aenor (2). The owner asks for realms there as well; proposals go to the lead separately (`hirolon_realms.md`).

## The build order

Each stage ends in a check and, where the look changes, pictures for the lead before anything is written into the tree.
Every heavy step (map writes, full builds, game starts) runs under `hoi4-factory/scripts/heavy-slot.sh` with a `zin-lane:` take text; every map write runs on a scratch modRoot and the bytes are copied back by a script that snapshots the live files and proves the records.

### 1. Terrain (with the map-relief lane)

1. Heightmap E4A (the stronger relief shared by V6 and V7), `rivers_E4.bmp`, `world_normal` from E4A, and the colour map of the owner's pick (V6 or V7). The relief lane owns these files; this lane takes them as inputs and never edits them.
2. The edge band (K217) as the relief lane built it (117 unowned band states), unless the band's stripe (prototype §E, "not acceptable as it stands") is still open; if it is, today's wrap stays and the band follows.
3. Coasts reshaped map-wide (`map_rebuild/plan.md` §2): the ruled edges, the cut isles and the straight lake shores of the coast audit, every cure changing the land mask, the heightmap's sea line, terrain, trees, rivers and colour map together. Ports keep their sea (the pilot's bay rule).

### 2. States and provinces regrown

The pilot's method (`pilot_build.py`) run land by land over the whole map on E4A: a barrier image from crests, scarps and E4's rivers; every state keeps its core and the band round it is redrawn by a watershed with a compactness term; no strips, rings or thin arms; provinces regrown inside each state on the same barrier; the game's province floor (no province under 12 px, no one-pixel colour, no 2x2 block).

- **Ids:** every state and province keeps its id where it can (the pilot keeps all ids), so `ownership_v2.json`, the agreed files and every script that names a state id keep working. No id gap is left (state-id gaps crash the game), and no strategic region ends in more pieces than today (split regions crash it too).
- **Kingson** stays as the pilot built it inside its ring (answers 116, 117, ruling C).
- **Checks:** worker 4's shape, corridor, crest and split checks on the regrown map (`roster_v2_shape.mjs`, `roster_v2_corridors.py`, `roster_v2_crests.py`), the pilot's start-up checks (`pilot_overlay_check.py`: ports, coastal flags, building rows read at row H−1−z, small and one-pixel provinces), the coast scans clean of the audit's groups.

### 3. Ownership v2, cores and capitals

1. Pass 13e's holders (`ownership_v2.json`) on the regrown states, plus the realms near Hirolon once the owner names them, plus any change the regrowth forces (listed for the lead, never silent).
2. Cores on a realm's own states, claims only where a chapter names a dispute, capitals and victory points from the overlay and the chapters' city tables.
3. The 13 wild blocks (no owner) as roster v2 says.
4. No state starts with an eyrie: the 323 `air_base = 2` lines the map generator left in `history/states` are dropped in the same write (`docs/specs/03_gameplay/01_warfare.md`, the air section; the defines lane, 27 November), with a check that fails on any `air_base` in a state's start.

### 4. The map write

One scripted run per pass on a scratch root inside one hold of the heavy slot (pilot §"The real write"): the planned rasters and files into the root, a full `hoi4.map_inspect` for the baseline fingerprint, one `hoi4.map_rewrite` with `record_world_outputs`, region moves, `update_states` for owners and cores, `regenerate_map_positions` (mode `replace`) for every changed province, then `record_world_outputs` again; preview first, then the same call for real. Then `pilot_overlay_check.py` on the written root, the bytes copied back, the records proved, and `roster_state_assignment.mjs --apply`.
The strategic regions' weather blocks come from map-relief's `C:\zmap\relief\world\weather\` (climate.py, with the lead-approved Middle Lands winters of 1b23c57a6), carried by region id; once the final heightmap and regions are fixed, map-relief reruns climate.py on them. Strategic regions and weather positions, ports and their sea fields, supply and railways (never across an impassable row except at a gate), adjacencies (CRLF kept), the Wall's gates, `cities.bmp` and trees follow in the same write.

### 5. The country packages

`tools/migrations/roster_v2.mjs --apply` with the data that must move in the same change (roster T1c): the 330 roster rows, the 134 new tags (draft checked again against vanilla, today's tags and the Workshop list), the 101 ending tags removed with their fates, the renames, cultures and tongues, rulers and courts (`roster_v2_courts/`, `heirs.json`, K54), stances (`roster_v2_stances.json`, answer 147), histories, subjects, leagues, start packages, `landless_at_start.json`. Tag budget: 322 on the map + 31 real tags behind it + a dynamic pool of 85 = 438, under the 439 crash line (lead's answer 1 of 22 November).

### 6. Everything that names realms

Forces and orders of battle, flags and map colours, portraits, focus binding (shared trees first, answer 5), diplomacy and the four first wars (with answer 230's "wars already active when the game loads"), Aenor's fall (71 breakaways as dynamic countries with cosmetic tags), the other releasables and formables, localisation (names, `_DEF`, `_ADJ`, state and victory-point names), and the sweep of the 1,691 references to the ending realms.

### 7. Pictures for the owner

Before the apply: the whole map political and terrain, and close-ups of Aenor, Hirolon and the Horn of Volgan, drawn from the written scratch root (never the mod's old `map/`), to the lead first at full size.

### 8. Build, apply and boot

A full build in the scratchpad, the apply plan read by zin-build (`local_101669ef…`), the Linux boot check through ui-b or zin-longrun with `ZIN_MEM_HIGH=4500M`, then the political and terrain captures beside the pictures.

## What the lead must decide

1. **The art gate.** Roster v2 brings 134 new tags; their flags (and the ideology sets) are not drawn, and many rulers have no portrait. The ruling of 22 November was "Wait for all the art": no pending flag or portrait ships. Answer 230 asks for roster v2 in the game now. Either the owner allows pending flags and portraits for the playtest build, or stages 5 and 6 wait for the flag lane, and only stages 1 to 4 go in first (the new terrain and states with today's roster on them, which leaves Ukhazorr and Olen's mainland as they are).
2. **V6 or V7.** The owner has not picked (answer 125). The heightmap is the same; only the colour map differs, so stages 1 to 4 can run now and the colour map is swapped in at the end.
3. **The edge band** goes in with the terrain, or waits on the style lane's tone.
4. **The horn.** The horn to Puvulan; Olen to the isle of 1817 and 1818 or a new thin isle; Nan to the peninsula's tip.
5. **The Hirolon realms** (separate proposal).

## Size and disk

The relief folder is 2.4 GB and a staged build 4.7 GB; C: has 40 GB free against the 30 GB floor, so one staged copy at a time, deleted after the copy-back.
