# Roster v2 pass 13: borders on answer 116 (worker 4, 22 November 2026)

Candidate: `docs/plans/roster_v2_build/compact_candidate_pass13.json`, options `docs/plans/roster_v2_build/compact_options_pass13.json` (built by `tools/migrations/roster_v2_pass13_options.mjs`).
Not folded into `ownership_v2.json`: it waits for the lead's look. The ownership patch stays out of the tree (answer 96).
Pictures: `rel_full.jpg` and one `rel_<land>.jpg` per land, with labels; working names from worker 3's list (Wonderland, Portogalor, Titanos, North Yeti Lands; Ghaumbhu stays, held for the lead).

## The new check

`tools/migrations/roster_v2_crests.py`: a realm fails when it holds land on both sides of the same stretch of mountain line for 20 px or more (Tirlan's length in pass 12).
States that lie across a line themselves go to the map rebuild, not to the realm (227 states, `docs/plans/roster_v2_build/crest_states.md`).
The shape repair now counts a realm across a line as failing.
On pass 12 it failed 54 realms, among them Hirolon (80 px), Tirlan, Konori (190) and Ostoroth.

## What answer 116 asked, and where it stands

| Ask | Pass 13 |
| --- | --- |
| No border beyond a mountain line (Hirolon, Tirlan) | Hirolon, Tirlan, Konori and Ostoroth pass; 29 realms still fail, listed below |
| Kingson inside its ring | Its five states lie between the Wall (the Dovhrim massif, Kunhrim's range) and the outer ring (Dunelaeth, Ondelor, Skribik); unchanged. Today's pocket also holds Hrodost, Gerimon, Dreniel and a wild state; worker 6's pilot shrinks the pocket to Kingson's five |
| Konori smaller, nothing beyond the Wall | 42 → 24; its 18 states east of the crest go to Zol, Gromost, Glimrik and the Mukrom Galleries |
| Safeton smaller, realms south of it | 14 → 8 (1592 to 1599); Zelona 4, Tazon 2 |
| Wall realms, outside the Wall | Gromost 5, Glimrik 4, the Mukrom Galleries 4, Kennhrim 1 (1667, east of Dragon Mountain), Zikkrit 1 (1670, above the South Gate): the last two stayed at their seat, because the small realms round them (Irukir, Nolorim, Yavieth) keep their sizes |
| Noris larger, Stabilo beside it as its rival | Noris 15 → 32 on its plain and the Rise's west; Stabilo 22 → 28, moved from the far east edge to the plain east of the Rise, bordering Noris |
| Ostoroth mostly east, no snaking | 28 → 20, east of the Hot Lake; Chaelis (9) holds the canal plain west of it |
| Hozoson mended | Its wedge (65) goes to Brenn-Dorth; it takes Worlond's 86 beside its two |
| East Lands: more, smaller realms; the large ones Noris, Stabilo, the desert realms | Eight new realms (Haltuum 6, Ushsheek 9, Chaelis 9, Semerek 8, Velmeth 5, Naambiir 4, Kalenis 6, Qadurum 3); Halqud 30 → 19, Hesmar 35 → 19, Ambareth 23 → 11, Naamis 19 → 13, Fosoco 16 → 7, Selmoth 16 → 10, Amvel 14 → 11, Rakhud 12 → 6; Tessaroth 18 → 31. Wahatud and Miaed are South Lands realms and keep their size |
| Zol more of the north, Teste less | Zol's march (worker 3's nine states); the Bloody Forest 11 → 16; Teste 5 → 2 |
| Wardon, Sevaron not enclaves | Off the map at the start; their states are Aenor's (151 → 156) |

## Still failing (for the lead)

Crest check, 29 realms:
- Unchanged chapter realms the repair cannot free within two states of their size or without splitting them: Pertolor (150 px; its hourglass is an accepted shape), Lerendor 70, Holdon 150 and Heodwa 50 (on pass 12's pins), Raggar 30 (pins), Eekedor, Kvitloch, Ren of the North Lands, Burnikit, Dobbum, Raerby, Urbolon, Hol, Puvulan, Yeni-Alang (20 to 40 each), Canako 40 (peninsula pins), Girdon, Krokkum, Hunhun (pins), Miaed 20, Aenor 20 (one state, 1133).
- Changed realms: Tessaroth 130 (the volcano realm, mostly mountain), Ambareth 50, Ushsheek 50, Halqud 30, Noris 40, Kethria 70.
- Zol (umbravel) 240: its own plateau rim, and 212/233 of the march across a ridge; Zol never moves in the allocator.
- The Mukrom Galleries 30: worker 3's four states lie across their ridge.
Shape test: Corogon (arm), Hesmar (hull 0.61), Noris (hull 0.60, an arm of 13).
Corridor check: Ambareth, Halia (one isle state), Rakhud, Semerek, Tessaroth (two states at the map's seam).
I can push the remaining ones further with pins realm by realm, or relax the size limit for crest failures; the choice of which chapter realms may change size is the lead's.
