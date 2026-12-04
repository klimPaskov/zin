# ZIN lore lane: state (28 November 2026)

- Realm lore per land: `docs/world/realms/<land>.md`, all thirteen lands committed (last 176d3eaf4); open questions in `docs/world/realms/questions.md` (34615b5f7).
- Fifth Age: `docs/specs/02_lore/fifth_age_proposal.md`, F01 to F20, checkpoints CP 28 to 46, all pending. Batch 1 (F01 to F05) sent to the lead for the owner; batches 2 to 4 follow.
- Conflicts: `docs/world/conflicts.md` in the world-activity ledger's fields; all thirteen lands, 362 rivalries (176d3eaf4).
- Decisions taken here, for other lanes: Ember Lands realms of men are corrupted men (answer 272); Mirolon's side keeps ordinary men; the Thunder Salt (first black powder, 1790s) is Brekund's dwarves in captured Dolon forges, with Noris finding it on its own (the lead's powder proposal); Noquis is the Quiet School's mother-house sworn to Nafeher, and Talsel its daughter-house in Aenor.
- K180 C1 (Aenor's fall realms): migration `tools/migrations/aenor_fall_c1.mjs` (after roster_v2.mjs), content `tools/content/data/world/aenor_fall_c1.json`, courts `aenor_fall_courts.json`, all tested, not applied (d6a8cce40, 02ecb9b8d). No characters migration reads courts yet: roster v2's T3 is unwritten, and the world lane has asked the lead to have T3 read `aenor_fall_courts.json` and build the fall rulers and heirs from `aenor_fall_c1.json`. Waiting for the world lane's `place_points_round6.json` (after tonight's playtest build) to write the 22 sites.json rows and fill `aenor_places.json`, and for the tag-ceiling proof after 06:15.
- Tree seeds: all 12 lands in `docs/plans/realm_tree_seeds/` (b53bc8f08, bea5e7253).
- Settled: the Golden King dies in 4A 1755 (K143); the big island south of Mirolon is Mirolon's side (the owner to confirm); Leimon, Arcedor and Eronola stay inside Aenor until the fall. Everything still open is in `docs/world/realms/questions.md`.
- T3 (roster v2 characters, `tools/migrations/roster_v2_characters.mjs`) is written and tested; it reads the fall's content and courts, and since 6267405bc rebuilds the 51 returners whose people the owner's rules replaced (and Bazgor) from `roster_v2_courts`. Not applied: the joint apply waits for the owner's map look and the tag-ceiling proof.
- Major rework plans approved by the lead under answer 286 and queued for the focus lane in this order: Aenor, Mirolon, Coldor, Noris, Magical Forest, Gala, Zol, Stabilo, Volgan (each `docs/plans/<id>_rework/plan.md`).
- Lerendor, Gunwyn, Goldoroth and the Worshipdom approved too (75fa525de) and queued with the focus lane after Volgan in that order: all thirteen majors planned.
- Pending, held until zin-build says "applied" (the lead's rule: only docs/plans commits meanwhile): Goldoroth's court in `characters/dark_lands.json` through T3 (add a Hall-Warden and an Ash-Reeve, men, proposed; move Bredo, Sungor and Britag to Brakurg). Also held, uncommitted in the tree: the hoi4-focus-trees skill rule (section 1, read a tree's spec to the end and keep user-adopted branches) in `.claude/skills/hoi4-focus-trees/SKILL.md` and its projection `.agents/skills/hoi4-focus-trees/SKILL.md`; commit both together once applied. Also held: the fall portraits' fixed sources (`portraitSource` in `aenor_fall_c1.json` and `aenor_fall_courts.json`, carried by T3 `roster_v2_characters.mjs`, with a new test in `roster_v2_characters.test.mjs`; 262 match the assets lead's `aenor_fall_queue.json`). The list of T3's rulers that owe portraits is `t3_rulers_owed_portraits.json` in this folder (sent to the assets lead).
- Tier B: Middle Lands' eleven plans approved by the lead (579f16177, 4cbf26514) for builder lanes he opens; the Bloody Forest's small tree (5b72b250c, K64 Red Cords kept) sent; North Lands sent in batch 4 (8c87c5f8b: Eilaar, Eekedor, R'en, Tolvael) and batch 5 (c84214ddb: Mina, Silgour, the Pine Crowns shared tree). Ember Lands sent in batch 6 (1bd109f8b: Nezer, the Houses shared tree, Olen, Gialven, the Nether) and batch 7 (7894c94ea: Halia, Fornoro, the Sworn of Dumoro shared tree, Mirolon's March shared tree). Next: the Cold Lands. Rule kept: regional trees carry the owner's K64 deep past branches (`deep_past.md`; the regional specs' 'Deep past branch (K64)' sections); keep them unchanged.
- Corrections these four carry for other lanes: Lerendor's union of two crowns gives way to the Sundering's free North (the Two Sceptres); Gunwyn's first day is a border war with a Harvest Truce in 1749 (the Western Crossing §2 start state changes) and the tree id may become `gunwyn`; Goldoroth opens on the War of the Hearth-Iron, gets a Freed half on `zin_goldoroth_freed`, and loses the kneeling-to-Volgan route; the Worshipdom reads `zin_kingdom_of_light` in place of the retired `zin_aurevan_crowned` and times the Seals to the 1755 clock.

## 28 Nov: Cold Lands batch 9 sent
Commit 333ec2cde: ghaumbhu (15, North Yeti Lands GHH as branch; GHH leaves zin_shared_cold_lands), vindael (21), titanos (18, K64 the_snows_long_breath kept), kvittumm (15, new tree; KVI leaves zin_shared_cold_lands). Flag check 0 unnamed. Next: batch 10 Mp'E, Wonderland, Belor, Portogalor. Approvals for batches 4 to 9 still to mark when they come.

## 28 Nov (later): held items landed; batch 10 sent
- 32e9f04dc fall portrait sources (C1, T3, test); 3074cb602 focus-trees skill rule; cdf4bf5c6 Goldoroth court (Hall-Warden zin_goldoroth_hall_warden, Ash-Reeve zin_goldoroth_ash_reeve; the bloc chiefs move to Brakurg with the King's Moot in the rework, since mech_dark defines them).
- 169a0d34b build reader of portraitSource (modules/portraits.mjs mergeSourcePortraits; test tools/content/portrait_sources.test.mjs); T3 gives every owed non-fall ruler art/source/portraits/v5/roster_v2/ruler_<tag>.png (141 new, 61 2a, 52 replaced). T3 has not run on the tree yet (joint apply).
- Tier B approvals marked for Bloody Forest and batches 4-9; Eilaar answer-268 note (Kelvarn, Neelskar stay realms).
- 9a1f0f4c8 majors' Flags other systems read sections (13 plans, subagent-drafted, reviewed by diff). Focus lane briefed, gate requested (flags without setters; has_completed_focus of missing focus ids).
- bc82b60ca batch 10: mp_e (needs roster rows for Mp'E and Mp'Eadomar), wonderland (one rename point), belor, zhagrask.
- Pre-existing failures seen, not mine: portrait_wiring.test.mjs Council of Captains chief count; roster.test.mjs overlords and state assignment.

## 28 Nov (night): remaining regions begun
- Lead order: tier B for West, East, Dark, South, Sun, Islands, Maelwen's Isles, Magical Lands, Umbravel; batches of 3-4; start with majors' neighbours (Mirolon, Coldor, Noris, Magical Forest). Umbravel: leave its AI template weights to zin-longrun's L8 fix.
- Neighbours by map (scratchpad realm_neighbours.py on current_world): Noris -> kethria, naamis, fosoco (+shared branches, strange realms); lyralora -> zarghoroth, vardorn, glitritik, rikskrit, naelmora, ruthiana, kaeraleth; mirolon -> nolorim (+done).
- 3060e33be batch 11 (kethria 28, naamis 21, fosoco 23). 87f4bb714 Mp'E/Mp'Eadomar courts (+T3 test count 207).
- Next: batch 12 Magical Lands: zarghoroth, vardorn, nolorim, rolls_of_the_camps (shared).
- Batch 11 approved and marked; mp_e.md has the one-Warden build requirement.
- 5d1e636a7 batch 12: nolorim 19, zarghoroth 20, vardorn 19, rolls_of_the_camps (shared, trunk 6 + 10 branches; section numbers differ from the template, so mark it by hand). Perloja and Geelon need roster rows.
- Batch 12 approved and marked (Glitritik's glow-caps made distinct). f4c190bd8 Aenor camp generals (zin_aenor_hadrel, Faithful). 8176339a7 + ee39b9870 + 1c4d003b4 small courts (Mp'E, Mp'Eadomar with zin_mpeadomar_ ids, Perloja renamed, Geelon).
- 438fc5bee batch 13 West (girdon, lambin, werlendor, thenon); approved; 2757e46ec Werlendor Grey Ford note + Lost Cause tooltip notes in 7 plans. Characters skill naming rule (grep, no echoes, distinct endings).
- Next: batch 14 Dark (belonton, mukogh, dun, dondor), then batch 15 East (hesmar, mora, drak, ostoroth), then Brogmar, Lands of Light, Goodin, Herrodon; then the rest.

## PAUSED 28 Nov (weekly limit 91%)
Last commit 1fe74bccf (Werlendor surrender course). Batch 14 (Dark: belonton, mukogh, dun, dondor) not started. Resume only when the lead or owner lifts the pause.

## 28 Nov (resumed lane): batch 14 sent
44394d023 batch 14 Dark: dondor (49->29, tree id zin_dondor, Hearth Count shared with Goldoroth's bars, achievement zin_ach_the_strait_watch + DND bookmark rewired to new ids), belonton 18, dun 17, mukogh 16 (all three leave zin_shared_dark_lands). Flag check 0 unnamed; no K64 branches here. Lead calls in dondor §16: "Brutes" retired for Dondric, Ardun the seat (stray Notbuton texts: zin_chr_1001_p2, Goldoroth achievement). Findings: stands_with_living unread; DAK tag text still "The Darks". Next on approval: batch 15 East (hesmar, mora, drak, ostoroth).

## 28 Nov: answers 289 to 300 fitted in (lead's 8-point list)
- Moot names (293): 7 + 7 candidates sent to the lead (Peace of Orsevel, Oakwrit, Arrow Peace, Unkneeling, Silent Accord, Weald Accord, Accord of Bound Arrows / Withybound, Quiet League, Evenhold, Concord of Crowns, League of the Weald, League of Living Crowns, Arrowbond); F20 and the Moot of Crowns follow the pick; the Moot Tree itself is owner lore (asked).
- 3255465c1 Fifth Age batches 1-2 marked approved; vault K143 edit (Fourth Age of Aoaz III/VII/VIII, chronology 1754/1755, change log).
- 572239a17 realm files: Kelvarn, Gildur, Morodor, no realm at Cream/Tritons Purasula, Naamis grain AI decision, Gialven/Vengaron confirmed; strange peoples one realm each (Mohelin, Melmeq, Nuurkhaar, Nurathis, Rakhool, Sheekhadar, Hailasang, Ilamola -> men; Nurolena 18 men + Bloodsap Wood 2 moth-folk); yeti four distinct. Roster list: lore_answers_289_300_for_world.md (sent to world build session).
- e79255baf Tiruun look brief (docs/plans/people_looks/tiruun_look_brief.md), sent to the assets lead [9c380e].
- a96f1f593 spec corrections 1-12; questions.md marked.
- Findings: tools/content/checks/retired_names.mjs still retires Wonderland (answer 294 keeps it); Heaven left (two senses); Corlen also names Vaemur's Isle-Reeve (Middle Lands) - a duplicate to rename; the zols_mistake mechanics still say "manifestation" (carry Kusven via zin_zol_send_kusven).
- Next: batch 15 on the lead's word after batch 14 approval.
- Assets lead confirmed: giants_ice.json no longer names the Tiruun; the Tiruun study round is queued after the crop, ice orc and devil work (about ten to the owner first).

## 28 Nov (later): lead change; answer 307; batch 15 sent
- The lead role passed to "ZIN lead (fresh, 28 Nov): coordinate all ZIN lanes" (local_2a7f7ac2-e94d-4f17-817e-903439928bd9); send batches there.
- a8e8faf6c answer 307: Moot Tree -> Oath-Oak everywhere (90 files incl. vault, novel, content sources), Peace of Orsevel, Withybound, F20 Rebinding of 1799, Seat of the Withybound; owner's verbatim notes kept. Batch 14 marked approved.
- de6fcd5b6 Dondor source fixes: Ardun as seat (chronicle 1001 p2, Goldoroth entry, achievement, mech_regions_dark), Dondor Brutes -> Dondric in culture/heraldry/language names, Muster the Hearths; key dondor_brutes kept. Goldoroth plan block Z reads stands_with_living. DAK -> Mukogh already in roster_v2_overlay (waits for apply).
- 252ad3616 batch 15: ostoroth 23, mora 18, drak 15, hesmar 21 (new, needs HSM applied). Eastern flags zin_east_pledged/_route_resist/_court_audit kept.
- Next: Brogmar, Lands of Light, Goodin, Herrodon (unless the lead orders otherwise).
- c7d6622e3 roster v2 courts (answer 299): mohelin, melmeq, nuurkhaar, nurathis, rakhool, sheekhadar, nurolena, hailasang, ilamola (men) + the_bloodsap_wood (old Nurolena moth court, new ids). T3 test passes. Six mismatches (gull kingdom, darkhere, ilathel, mishaleth, thylumi, finingrenros return "as today" with strange kits) reported to the world lane; courts on their word.
- 2240f91c0 F15 written; batch 3 (F11-F15) sent to the new lead for the owner. Lerendor/Coldor plan key the_peace_of_orsevel.
- Freeze (new lead): no commits to files the build writes until zin-build says applied; asked whether tools/content/data counts.
- 34e183e04 six more courts (gull_kingdom, darkhere, ilathel, mishaleth, thylumi, finingrenros) after the world lane switched their peoples; T3 test passes, --chain clean.
- Answer 310: six names for Braenndor's isle realm sent to the new lead (Braenndor, Skeirn, Kaldrith, Hulmvarr, Eyrnhald, Svarnhol); on the pick: rename in cold_lands.md, questions.md item 6, tell the world lane.
- HELD until the freeze lifts (questions.md Settled list): 311 near-twins keep their names; 312 the six Margic names stand; lead rulings: Ihuj stands (not Hol), Angsutz a Middle Lands realm, Mushroom Forest and Lunifaen replace the Heart Ring and the Pale Ring (zin-world fixes realms.json/roster); Stabilo's name stays open.
- Forces lane's 50 lore findings dispositioned (lore_population_dispositions.md). HELD after the freeze: realm files groups C+D to the game's numbers; Rongayaso entry (lead to say men or dropped); owner question on Hirolon's men subjects via the lead.

## 28 Nov (late): answer 315 holds batch 15; idle
- Answer 315: trees grow (Aenor 300+, majors more, regional bigger); no tree may shrink. Batch 15 plans marked held; new batches wait for the lead's size targets. (Earlier batches 4-14 were sized under the old rule; the lead will say whether they are resized.)
- d320a1e38: Wonderland out of retired_names.mjs (+test); Heaven -> Yeni Alang (Lao once) in specs; Vaemur's Isle-Reeve Bennick; specs follow Kusven (zin_kusven_forth/_withdrawn, zin_zol_send_kusven, zin_kusven_can_come_forth, zin_kusven_is_forth); Zol spec §9 read-as-Kusven note.
- Waiting: lead's targets; owner picks (Vindklev names, F11-F15); Rongayaso and Hirolon questions. Held for after the freeze: questions.md Settled moves; realm-file populations (groups C, D).
- Forces lane passed group B (populations down) to zin-world-2; its builder re-sizes armies from the roster's population, nothing for the lore lane.

## 28 Nov (night): answer 317 sizes; batch 15 resized
- The original lead (local_53707d90) is lead again; report there.
- Answers 315-317: regional 60-100, shared 50+, majors 180-250, Aenor 300+; 316: restructure, not pad. Method + lanes plan: docs/plans/tier_b/RESIZE.md (6c4e3003c), sent to the lead (four helper lanes or two; his call).
- bde0522d6 batch 15 resized: ostoroth 84, mora 70, drak 64, hesmar 82; sent for approval.
- Lesson for later plans: write blocks as one design; never an interim "Total" with lines appended after it (answer 316).
- Next: Dark and West group at full size (dondor, belonton, dun, mukogh, girdon, lambin, werlendor, thenon) unless the lead splits the work.
- Lead is local_2a7f7ac2 ONLY (the old lead retired; don't copy it). Answer 324: fewer lanes; lore lane PAUSED after batch 15 until the lead calls back. Helper lanes held (answer 321 pacing).
- cbff61796 Skeirn (answer 318) in realm files; court key vindklev unchanged. Castrova declined (answer 253 newer; Stabilo stays open), told the world lane.
- Answer 322: Fifth Age batch 3 approved as written (mark in fifth_age_proposal.md when resumed; it's docs, allowed).
- Held after the freeze: questions.md Settled moves (310-312, 318, 322, lead rulings), realm-file populations C/D, Rongayaso entry.
- 988e26840: batch 15 approved; lead's rule: the Fourth Age alone meets the target (60 tier B, 50 shared), the Fifth Age on top (RESIZE.md §3). Mora 60+11, Drak 60+10. PAUSED until the lead calls back.
- Freeze lifted (07cd1de1e). f019a70dc: questions.md settled (310-312, 318, rulings), F11-F15 approved marks. No heavy slot needed. Still held: populations C/D, Rongayaso (lead to answer). PAUSED.
- 6d90110bc: populations C+D (26 realms) to the game's table. Rongayaso = Lua (one cyclops isle, already written) - told the lead the men-smiths ruling rested on my mistaken note. PAUSED.
- 4322ee398: answers 338-346 in realm files (Lua's Moru = forge giants; Zhen men; Cursed Square drowned dead only; Zaahduum men wardens of Tholmis's golems; Korasuna men). World lane told (KOA, ZAA people None; courts may be needed).

## HANDOVER (lore lane archived by the lead, 28 Nov)
- Lead: local_2a7f7ac2 only.
- Tier B resize: docs/plans/tier_b/RESIZE.md (approved). Rule: the Fourth Age alone meets the target (60 tier B, 50 shared), Fifth Age on top. Batch 15 (ostoroth, mora, drak, hesmar) approved at full size. Batches 1-14 (55 plans) wait their turn behind the majors' builds (answer 324); order in RESIZE.md §6. Helper lanes held (answer 321).
- Never write an interim "Total" with lines added after it (answer 316): write blocks as one design.
- Open: Stabilo's name (answer 253). Remaining tier B regions after the resize: West, East, Dark, South Lands' rest, Sun, Islands, Maelwen's Isles, Magical Lands' rest, Umbravel.
- Forces lane group B populations (strange peoples, giants, Lua/Rongayaso) are the world lane's to lower.
