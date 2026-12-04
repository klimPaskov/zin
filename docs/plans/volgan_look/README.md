# Volgan's look in the shipped art

**Disposition (23 November 2026):** implemented: the shipped art follows Volgan's canon look (K104), as the outcome below records.

Volgan's look is owner canon (decision K104, `docs/lore/vault/03 - Figures/Volgan.md`, Appearance, as of 7ce0827a): a wizard with no human features, a cloak of purple smoke with nothing inside its hood but darkness and glowing green eyes, green energy coiling around the cloak, a crown on top of his head, and a wizard's staff of black bone with one red gem through which he channels his power (not a wand). The crown's form is proposed until the owner accepts a drawing: blackened iron with seven points.

## Outcome (9 November 2026)

The owner kept the original pictures and asked for them to be changed only a little. His words, relayed by the lead: "so the volgan pictures don't need to be changed. they can be kept as they were made initially, refuse the ones created by the new one", then "so okay, you can change a little the old ones, to match the wand etc. But the new ones that were created looked to cartoony".

Every redraw of this lane is rejected: the K81 set (ash-black smoke, molten-orange eyes, a wand), the first K104 set (the same with a crown and staff) and the purple-and-green set. Their candidates carry a rejected review in the hoi4-imagegen ledger (`.hoi4-imagegen/ledger.jsonl`, reviewer "owner (relayed by the lead)"), and none of them ships or has a provenance line.

What ships instead are light edits of the originals as first shipped (the owner accepted the three super-event edits: "the super event images are fine i suppose"), made with `hoi4.image_edit` on the original imported unchanged (family `super_event` as the editing route, `conform` at its own size):

| Picture | Original | Light edit |
| --- | --- | --- |
| `art/source/portraits/v5/named/zin_volgan.png` (leader portrait) | K81 portrait: ash-black smoke, orange eyes and cinders, a bone wand | drawn anew (the owner found the light edit too generic: "just recreate it from scratch") in the K103 portrait style by `hoi4_portrait_creator`: a purple smoke hood with darkness and green eyes, green energy, the crown floating above the hood, a black-bone staff with one red gem. The owner picked candidate C as drawn, its crown resting on the top of the hood (vault: the crown sits above the hood, floating or resting on its top, never under it). Frame: headroom 0.052, face share 0.383, eye line 0.387. Provenance `volgan-portrait-k103`; its K103 style anchors are untracked and listed under `styleAnchorsUntracked` |
| `art/source/events/super/zin_se_volgan_marches.png` (super event 8) | purple cloak, green eyes and magic, a floating crown | a bone hand holds the black-bone staff with one red gem; the crown keeps floating on the dark shadow as painted |
| `art/source/events/super/zin_se_volgan_broken.png` (super event 14) | the empty crown and torn purple cloak in the ash | his fallen staff, its red gem cracked and dim, added beside them |
| `art/source/events/super/zin_se_ending_children_of_volgan.png` (super event 19) | purple cloak above Parim, a floating crown | replaced by a new picture made for grandeur (see the final set) |
| event and news picture `volgan_broken` (zin_dominion.17 and .26, the dark-mechanic event 82, the deep past 108, the Chronicle) | `volgan_broken`: a vast suit of armour shattering | dropped (owner: "there is already volgan destroyed image, so there is no reason to keep it"); the picture row's `source` is now the super-event picture `super/zin_se_volgan_broken`, from which the builder cuts the 210 x 176 event and 397 x 153 news crops (both show the torn cloak, the fallen crown and the staff). Its light edit was not kept, and `raw` stays the catalogue name `volgan_broken`; the armour picture's tracked source is no longer read, so the next apply removes it |

Kept unchanged: The Fall of Nafeher (a purple storm with a green glint), the five Chronicle plates (a storm or shadow, no figure), The Black Compact (Volgan not shown), the ending news picture, the Volgan tree's catalogue icons, the equipment archetype and type pictures and both counters (a crown over a mantle on shared sheets: a staff cannot be added to one cell without editing the whole sheet), and the 3D presence entity (a generic revenant mesh).

The provenance lines `volgan-light-*` (the three super events) hold each edit chain: the original generation, the import and every edit with its instruction and hashes. The scene briefs of record (`tools/content/data/super_events.json`, `docs/plans/super_events/art_briefs.json`) keep their wording, with the crown set on his hood and the staff added.

The owner then ruled that the crown floats on the dark shadow where his head would be and never rests on the robe (vault Appearance, K104). A first round of these retouches had seated the crown on the hood; Marches North and Children of Volgan were retouched again from the originals with only the staff added (provenance `volgan-light-float-*`).

## Final set (9 November 2026)

The owner's picks, all on `zin/integration-r3`:

| Picture | Commit | What ships |
| --- | --- | --- |
| Volgan's portrait, `art/source/portraits/v5/named/zin_volgan.png` | 6e75ab35 | drawn anew in the K103 portrait style (candidate C): purple smoke hood, darkness and green eyes, green energy, the crown resting on the top of the hood, the black-bone staff with one red gem; provenance `volgan-portrait-k103` |
| Volgan Marches North, `art/source/events/super/zin_se_volgan_marches.png` | 1e104d4a | the original, lightly edited: the staff with its red gem added, the original floating crown kept; provenance `volgan-light-float-zin_se_volgan_marches` |
| The Body of Volgan Is Broken, `art/source/events/super/zin_se_volgan_broken.png` | 78ee41be | the original, lightly edited: his fallen staff, its gem cracked and dim, beside the crown in the ash; provenance `volgan-light-zin_se_volgan_broken`. The event and news picture `volgan_broken` is cut from it (18d41edd) |
| Children of Volgan, `art/source/events/super/zin_se_ending_children_of_volgan.png` | this commit | made new for grandeur (candidate 1 of the grand set): the realms of men kneeling to the horizon on Parim's processional way, Volgan walking the cleared path with a column of green light above him, two ancient demon lords at the head of the stairs, thin demons over the men, his host of orcs, goblins and trolls; one edit removed a cross from a banner and a cloak (K26); provenance `volgan-children-grand` |

Kept unchanged: The Fall of Nafeher, the five Chronicle plates, The Black Compact, the ending news picture, the Volgan tree's catalogue icons, the equipment pictures and unit counters (a crown over a mantle on shared sheets), and the 3D presence entity. Every rejected redraw carries a rejected review in the hoi4-imagegen ledger.

## Open points for the owner

- The crown's form is a proposal; in the super events it is the original floating crown.
- The host of Volgan keeps its purple and ember war-gear and green grave-light (owner: "Keep purple and green").
- The equipment pictures and counters still show a crown over a mantle without the staff.
