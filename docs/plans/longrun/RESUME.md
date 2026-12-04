# Playtest-readiness lane: resume note

The lane (started 4 December 2026 by the ZIN lead, answers 236, 286 and 400) owns gameplay systems and their faults for the owner's full playtest: the long-run AI check, forces step 2, the peoples' systems, and the gameplay faults of the playtest captures. Art and interface layout belong to other lanes.

## Where it stands

| Step | State |
| --- | --- |
| 1. Long-run AI check | Harness repaired 4 December in 2b5fa8dd5 (see below). `hist-2` holds only its day-1 chunk on 35acf79aa (report in `hist-2/report.md`: the four first-day wars on with full sides, Pertolor's passage granted, every side keeps land). The full run starts as `hist-3` on the build applied tonight, after the build lane's collect-all and apply (about 20:15 to 22:30) and the trailer footage. |
| 2. Forces step 2 | Built in 1999c2bd8: the graded levy of the 75 realms with no standing division (`tools/content/modules/graded_levy.mjs`, data `levy` in `data/forces_situations.json`, tests `graded_levy.test.mjs`; spec `docs/specs/04_mechanics/manpower_and_forces.md` 7.2). Waits for the build lane's apply; its AI weights still need the audit-patch-compare cycle of forces step 5. |
| 2b. Forces step 3 | Built in 6abde2f87, handed to the build lane (the no-slot work of the lead's full-pace message): a host beyond its means (Aenor, Goldoroth, Stabilo, the Klungori Guard) and the hired companies (Blackton, Luthuus, Ostoroth, Saopon, Stabilo), in `tools/content/modules/host_crisis.mjs` (data `host` and `companies`, tests `host_crisis.test.mjs`; spec 7.3). The companies now leave the order of battle's units and are created on the first day with ids of their own. Three runtime checks wait for the next Linux run (spec 7.3, last point). Waits for the build lane's apply. |
| 2c. Forces step 4 | Built in 0949054f4, handed to the build lane for the next build: the seven spirits of the levy bases and overlays (106 realms), the sworn orders' refusal on a declared war (six orders have divisions), the Oath of Peace closing the three highest laws and Break the Oath, Summon the Contingent, and the Book of Contracts paying a seller for renewals, in `tools/content/modules/forces_spirits.mjs` (data `spirits`, tests `forces_spirits.test.mjs`; spec 7.4). Two runtime checks wait for the next Linux run (spec 7.4, last point). Not in the build applied as 6eb06749b (pin 9535d9793 was cut before it; the crossing company's picture, 708b40153, is in): it waits for the next build. Step 5, the AI probability cycle, done in 6f66b9be5 (`docs/plans/forces_manpower/probability/README.md`): pay, disband and renew patched to plan 3.9 and confirmed by the compare; step 4's staged weights read and hold. Handed to the build lane. The forces plan is built; what is left is the runtime checks of spec 7.3 and 7.4 in the next Linux run. |
| 3. Peoples' systems | Nine peoples retired in 14b3ab06e (answers 338, 346; the Ulvkarn kept as werewolves). The 15 passed panel pictures wired in ca3e1d696 (render round 16; the scratch root is rebuilt by `sh C:/zr3/pp_panel/mk_root.sh <module output>` and rendered by `render.mjs` there). What turning `ZIN_PEOPLES` on needs: `docs/plans/peoples_systems/STATUS.md`, 4 December. The switch stays off. |
| 4. Capture faults | `docs/plans/interface_r3/04_capture_review.md` read: no gameplay fault in it; its layout faults are zin-ui's. |

## The harness repair (4 December)

- The report never ran after hist-2's day-1 chunk: `chain.sh` called `python -I`, whose isolated mode drops the user site-packages where the Windows Python 3.9 keeps numpy and PIL. It was not WSL. `chain.sh` now calls `python -E`.
- The chain then ended the run as finished after the day-1 chunk: `longrun.sh` refused every later call once `result.txt` read STOP-DATE-REACHED, whatever the new stop date, and `chain.sh` read the stale result as the final one. `longrun.sh` now refuses only at the end date or when the last stop date is at or past the new one, and `chain.sh` treats an unchanged `result.txt` as no new result (a failed chunk).

## Next

1. After tonight's apply and the trailer footage, with a free slot: `MEM_HIGH=4500M sh tools/longrun/chain.sh hist-3 1 1748.3.2` in the background (the lane runs under ZIN_MEM_HIGH=4500M; `longrun.sh` falls to 4500M anyway when the pool waits).
2. Read each chunk's report; rank faults (crashes, stuck AI, day-one wars, absurd outcomes) into `faults.md`; fix the gameplay ones in `tools/content` and hand the commits to the build lane (local_c6b3aaf5).
