# K178: Lerendor's texts after the Sundering (court lane, 15 November 2026)

**Status: done in source, proposed lore.**
- The owner made the north a realm of its own (K178). The lead accepted **Eilaar** as its proposed name, with **ELR**, **Eilpeel**, **Arnulf II** and the **Sundering of 4A 1698** as proposed lore.
- This note lists every text that still said "one crown of Lerendor and Lerendor's North" and what it says now. Each was changed in its generator data, and no generated file was edited.
- The lore is in `docs/lore/vault/07 - History/The Sundering of the Leren Crowns (proposed).md`.

## The idea that holds the rewrite together

Lerendor's union mechanic (`zin_leren_union_cohesion`, the dynamic modifier, the North Question events) and its focus branch need a northern party inside Lerendor. That party is now **the Loyal North**:
- the northern lords of the Heskdal blood who kept faith with Sonargur in 4A 1698;
- they lost their lands in the snow country for it, and hold the western marches of the Leren shore;
- Sonargur gives them the North's seats in the Speakers' Hall, which Eilaar claims.

The king of Lerendor still bears both crowns' titles, the northern one as a claim. **No variable, effect, trigger or key changed**: only the words the player reads.

## What changed

| Source | Text | Now |
| --- | --- | --- |
| `tools/content/data/mech_powers_lerendor_text.json` | dynamic modifier "The Union of the Two Crowns" | "The Broken Union" |
| same | event zin_leren.80, "The Lerendor's North Question", the inland lords of Lerendor's North | "The Question of the North": the lords of the Loyal North, who kept faith in the Sundering and lost their northern lands |
| same | event zin_leren.81: "the two crowns have not sat so easily on one head since the wedding" | "the Hall has not sat so easily since before the Sundering" |
| `tools/content/data/events_world_lore_1.json` | the Year 1748 opening for Lerendor: "The two crowns ... are one kingdom" | Lerendor guards the strait and its king still calls himself king of both crowns, though a White King has ruled from Eilpeel since 4A 1698 |
| same | the festival of the union: both royal houses carry their sceptres; option "One kingdom." | the festival is still kept; a bareheaded herald with empty hands walks the younger sceptre's place, which the White Kings took north; option "One day, again." |
| `tools/content/data/loading_tips.json` | tip 64 attributed to "King Ferlin III of Lerendor and Lerendor's North" | "King Ferlin III of Lerendor" (basis updated) |
| same | tip 100: the good match of the two crowns | the same saying, then "When the North left in 4A 1698 they said she had taken her snow home." (208 characters, under the limit) |
| `tools/content/data/world/history/north_lands.json` | region overview: the crowns joined in 4A 411; the High Crown "has been" the strongest power; the small crowns "look to Sonargur or to Parim" | joined in 411 and parted in the Sundering; the strongest power "from that wedding until the Sundering"; the lake league, the High Gate and the dwarf goblins answer to Sonargur under its writs, while the hill council and the White King choose their side |
| same | Lerendor's founding, house rows and event "the two crowns became the High Crown of Lerendor and Lerendor's North" | the High Crown of Lerendor and the North, until the Sundering; the Sonarvik bear the northern title as a claim; House Heskdal's senior line reigns at Eilpeel while the Loyal North keeps its names |
| same | Lerendor's `today` (the bookmark description, `ZIN_FOURTH_AGE_DESC_LERENDOR`): rules "Lerendor's North" | rules the Leren shore, the river valley, the Low-ness Islands and Ferlinon's pine hills, holds Dolpar's lake by writ, and still claims the North (the description is under its 600-character limit) |
| `docs/design/focus/lerendor.json` (zin_focus_lerendor) | the summary, three spirits, six events and fourteen focuses that put Lerendor's North inside the realm (the Two Crowns, the estates and charters of Lerendor's North, the Union Reforms, the Hall of Two Crowns, the muster rolls) | the claim of the two crowns, the estates and towns of the Loyal North, the Charter of the Hall, the Timber of the Western Marches (masts now bought from Eilaar at the price of the Peace), and the Hall of Two Crowns built with the northern throne standing empty for the day the crowns are one again; option and focus names follow (38 strings) |
| `docs/lore/vault/07 - History/The Sundering of the Leren Crowns (proposed).md` | the Speakers' Hall keeps the North's seats empty | Sonargur gives them to the Loyal North, whom the White Kings do not count as the North |

**Kept on purpose:**
- **King Ferlin's portrait:** the double circlet stays (lead), and it fits a king who still claims both crowns.
- **Former names:** the `formerName` notes in `characters/north_lands.json` stay, because they record history.
- **Not text of this realm:** the map's region name `ice_lerenwaith` and the yeti tree's line "Nuhihal in the snows of Lerendor's North" (`docs/design/focus/shared_yeti_clans.json`). The land's name follows the map lane's write, and that yeti line is the yeti lane's to reword.

**Tests run, one file each:** focus_major_b 36/36, mech_powers 30/30, presentation 26/26, events_world 43/43, frontend 8/8, alternate_history 22/22, roster 11/11, additions_courts 3/3.

## What Lerendor flies now (proposal, no request yet)

The installed K154 banner (v3, 615fc6315) is the union:
- per pale;
- House Sonarvik's strait crown at the hoist, House Heskdal's ice-crown at the fly;
- one gold ring joining them;
- the pearl band at the base.

Two proposals, with the first preferred:

1. **The ring broken.**
   - **Same:** the field per pale, Sonarvik's strait crown at the hoist, the pearl band.
   - **Changed:** the fly half of Leren silver carries no crown. The gold ring hangs from the strait crown's band, broken open, its free end reaching across the division into the empty half.
   - **Story:** the claim on the North (the half kept and left empty) and the Sundering (the open ring). Both are history, not land.
   - **Rule checks:** the ring is attached to the crown, so it does not float as a halo. At 41 by 26 it reads as a halved field with one pale crown and a gold hook.
2. **One crown and an empty place.**
   - **Same:** the strait crown and the pearl band.
   - **Changed:** the silver fly half is plain except for a small gold outline of where the ice-crown stood.
   - **Weaker:** an outline is thin at small size, and it says the claim less boldly.

Eilaar's banner, for comparison (its own request, already queued):
- House Heskdal's ice-crown alone, in strait blue on snow white;
- the younger sceptre of the union in bend behind it;
- a slate border of notched tally-marks.

Seen side by side, the two flags tell the Sundering: Lerendor's empty half, and Eilaar's crown standing alone.
