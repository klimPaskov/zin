# Brief for a realms-and-lore lane (lead, 15 November 2026)

Status: a brief waiting for a session. The lead could not start a new session while the owner worked over Remote Control; piece 1 is handed to an existing lane for now, pieces 2 and 3 wait for a session of their own or for that lane.

Why: on 15 November 2026 the owner gave the map lane three decisions (K178, K179, K180 in `docs/specs/INTEGRATION_DECISIONS.md`): Lerendor is the largest realm of the south and does not own the north, whose coast becomes its own realm; Lerendor absorbs Dolpar, Mustnom, Isdun, Hrakbrund and Dransel, which stay releasable; Aenor's small realms are releasables at the start; and Aenor's collapse is gradual. In his words: "aenor's collapse shouldn't be sudden, it should be that it loses its cores gradually, resistance builds up, etc. And not all realms can start with core territory, some territory might start occupied etc. So think of rich history ,etc. Some terriotry might be demilitarized, etc. So come up with rich lore and history yourself autonomously".

What stands already: `plan.md` (the fall; tranches T1 to T6 built in source), `k162_many_crowns_addendum.md` (59 small realms of seven kinds, working names, audited tags, none created), `k162_tranche_plan.md`, the map's data `tools/content/data/world/aenor_fall_realms.json` and `tools/content/data/world/landless_at_start.json`. The map itself is written only by the map lane; this lane gives it tags, names, seats and the table of who cores what, through a note `REALMS-to-map.md` in the lead's notes folder.

## Piece 1: Lerendor's North (K178), first, because it unblocks a map write

- Propose the northern realm's name from the owner's own drawn labels of that land, "Lerenwaith" and "Sensai", and say why.
- Audit the candidate tag against the installed game, the current mod, sibling local mods and installed Workshop mods before any asset or wiring (the method is in `k162_many_crowns_addendum.md`).
- Add the realm to the roster with its culture, faith, seat and ruler through the generator's own data, as the existing realms and the K128 additions are defined. No flag is drawn now: tell the lead what the build needs, and invent no placeholder.
- Make Dolpar, Mustnom, Isdun, Hrakbrund and Dransel valid landless releasable countries, the way Leimon, Arcedor, Infous and Eronola were made landless (commit fa9132c59).
- Write the history as proposed lore in the vault: why the northern crown stands apart from Lerendor in 4A 1748 (the vault joins two crowns by a wedding in 4A 411: decide whether and when that union broke and what each side still claims), and how Lerendor came to hold the five small realms.
- Run the roster, cultures and additions tests one file at a time; report the commits and what the next build needs.

## Piece 2: the start of the game with history in it (K179, K180)

A design note `k180_gradual_fall.md`, written with the `hoi4-feature-planning` skill, no code yet:

- For each of the 59 small realms and the four old crowns: which states it cores at the start, which Aenor cores, which land is occupied (by whom, since when) and which states are demilitarized (by what treaty), each with two or three sentences of history that make the place worth playing. This is the table the map lane writes.
- The mechanics of a gradual collapse: how Aenor loses cores step by step (resistance, compliance, the engine's occupation systems where they fit, read from the offline wiki and the installed documentation first), what Aenor's player can do to hold a region, what a small realm's player does before it is free, how the Golden King's death in 1755 and the ring-by-ring release fit, and exactly what changes in T1 to T6.
- The note goes to the lead before any implementation.

## Piece 3: the implementation plan by tranche

After the lead's word on the note; it replaces `k162_tranche_plan.md` where the two differ.

## Rules that bind this lane

No image requests. Proposed lore is marked proposed and never presented as established. Men do not know of categories of spirits; no text calls Aurevan a god or names Afrit before the reveal. Names follow the owner's taste (memorable, no echo of our world or other games; a share of plain compounds in the realms of men is his decision K102). Generated game files are never edited by hand. Commits take only this lane's own paths and hunks; during a lead's hold nothing under the paths of `.zin-content.json` is committed.
