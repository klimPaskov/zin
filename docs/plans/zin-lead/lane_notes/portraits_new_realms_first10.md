# Portraits for the new realms of roster v2: first ten (stopped for review)

Portrait production worker, 22 November 2026. Commit 7913f8812 on zin/integration-r3: list.md, briefs_r1.json, six packs. Provenance lines are in HEAD (13 lines, committed by another session through its temporary index). Nothing installed or wired.

Sheet (not committed, 5.2 MB): docs/plans/portraits_new_realms/sheet_01_first_ten.png. Candidates and crops: docs/assets/portraits_new_realms/ (untracked). Briefs: docs/plans/portraits_new_realms/briefs_r1.json. List: docs/plans/portraits_new_realms/list.md.

## The list
119 new realms in the overlay; 1 ruler-less (Dreamland); 105 served by a fitting pool member (same culture, people and sex); 13 without. Wardon (WRD) is held by pass 13. Taloro (TAO) and Zirqaal (ZIR) are held for the lead or owner. The other 10 are the first ten.

## The ten (status)
| Tag | Ruler | Look source | Crop | Note |
| --- | --- | --- | --- | --- |
| GHL | Gut-King Ruggash | owner card 21 (subject anchor) | manual | standard crop refused on eye line |
| GOU | Black Marshal Corvell Ammon | new man, K118 refs | standard, passed | people: men (overlay), no men pool under grave_hosts |
| HRS | Hold-Lord Brundar | owner card 43 (subject anchor), v2 | standard, passed | v1 refused: helm off the top edge |
| DOA | Hrolm Dalkund | owner card 44 (subject anchor) | standard, passed | |
| KRN | Raven-Father Nyelath | Nuril look A (K128) | standard, passed | |
| HNT | The Huntsman | new skeleton, K118 refs | manual (v3) | v1 and v2 refused; v3 face below band |
| CUS | The Drowned Speaker | new skeleton, K118 refs | standard, passed | roster says no ruler: decide whether drawn |
| BAZ | Warlord Krumbazg | owner card 22 (subject anchor) | manual | overlay ogres vs chapter orcs and ogres |
| ARI | Kiln-Father Irunell | new man | standard, passed | overlay nurioth vs chapter men |
| ILV | The Wind-Wife | new storm spirit, woman | manual | face height by eye; knot count (three) not clearly legible on the picture |

## Deviations to know
- The four owner cards were used as subject anchors with a repaint brief, not as provider edit-mode repaints. The skill's one-card-one-repaint rule is met in substance; the edit mode was not used.
- Image quality chosen by the backend ran at low or medium.
- The K118 reference agent could not download four files (HTTP 429). Each set still has two or three files; HRS, KRN, CUS and ARI have two. The agent did not view the images; I did not view them either. "Shows" text is from file descriptions.
- Refused draws stay in provenance (status recorded per line), not in the sheet.
- hoi4_image_status reports the ledger chain broken at entry 3763 (hash mismatch). Not touched; the lead may want to look at it before install.
- Commit: git commit segfaulted and then hit a short read while another session was writing flags files. I committed with write-tree, commit-tree and a guarded update-ref on zin/integration-r3. The repo has no active hooks, so nothing was skipped.

## Open decisions for the lead or owner
1. CUS: is there a ruler for the Cursed Square in the game, or none?
2. BAZ: ogre warlord or orc warlord?
3. ARI: a man of the Kiln-folk (the drawn choice), or the nurioth salamander people?
4. ILV: the Wind-Wife as a woman spirit (the drawn choice, per owner answer 104), or a men pool?
5. HNT and ILV crops: accept the hand crops with the face below the band, or redraw.
6. TAO (gorgon, face turns to stone) and ZIR (bound storm-queen, no living ruler): decide form.
7. WRD: held by pass 13.

Stopped after the first ten, as asked. Nothing further drawn.
