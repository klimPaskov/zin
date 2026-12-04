# Olen: the tier B tree rework (plan)

**Status:** approved by the lead on 28 November 2026 under answer 286 (for the builder lanes); its lore stays proposed. Written 28 November 2026 by the lore lane, from the seed `docs/plans/realm_tree_seeds/ember_lands.md` (Olen) and the realm file `docs/world/realms/ember_lands.md`, in the form of `docs/plans/major_rework/brief.md` sized for tier B. It is plan-only. By owner answer 286 the lead approves design plans against the owner's answers. Every new lore element is marked *proposed*.

**Rules applied:** owner answers 273 to 275, 284, 286 and 287; answer 246 (Olen on the bay isle off Mirolon's north-east); answer 272 (Mirolon's side keeps ordinary men); K68 (the lamp-keepers keep the lights for every ship and ask no one's side); the approved Mirolon plan (the Long Fire and its Belief); the Fifth Age beat F09 (the Ember Hunt).

**Base material:** the realm file (Olen, Mirolon, Gialven, Luminor); the conflict `ember_the_watch`; the current tree `common/national_focus/zin_regional_olen.txt`; the peoples' spec `men.md`.

**MCP baseline:** `node tools/content/checks/focus_substance.mjs --tree zin_regional_olen`: 32 focuses in six routes (the holy breeze 14%, cliff terraces 0%, the southern storm 57%, the healers 25%, the guard 0%, the breeze turns 0%): about 19% by focus count. `hoi4.focus_inspect` and `hoi4.focus_render` are to be taken by the builder before the rewrite.

**Corrections to the current tree.** It plays Olen as a shrine of a holy breeze with healers and cliff terraces. The realm file makes it the lamp-keepers of the lamp-cliffs, whose whole law is that every ship is lit home; the neutrality, the ledger and the choice of 1755 are what the tree plays.

---

## 1. What the tree is for

**The problem on 1 Thaw 4A 1748.** Olen is the lamp-keepers of the lamp-cliffs on the bay isle off Mirolon's north-east: seat Mahparia, 2 states, free. The Lamp-Keeper Olbren keeps the isle's lights burning for every ship and asks no one's side.

- Mirolon's war party wants the lights for the Watch; Nazerun will want its galleys lit home.
- History: every fleet in the war uses its lights; in the Fifth Age Olen's neutrality becomes the treaty-ground of the south.

**The first real choice:** whether to light a fleet of Nazerun's galleys home in 1755. The neutral oath says yes; the Watch says never.

## 2. Lore basis

| Element | Status |
| --- | --- |
| The lamp-keepers keep the lights for every ship and ask no one's side | chapter canon (K68) |
| Olen on the bay isle off Mirolon's north-east | answer 246 |
| The neutrality as a mechanic, the Lamp's Ledger, the treaty-ground, every focus and number | **proposed** |

## 3. Olen's own mechanics

### 3.1 Every Ship Lit Home (unique, proposed)

- **The lights' neutrality:** every fleet in Olen's sea zones has free passage and night movement; a realm that attacks a ship under the lights loses every sailor's trust (opinion −30 with every coastal realm of the south; its convoys' losses +).
- **The oath kept** raises Olen's standing (`zin_olen_standing`); a light refused to a fleet lowers it and gives the refused realm a cause.

### 3.2 The Lamp's Ledger (unique, proposed)

Every ship lit is written down with its flag. *Read the Ledger* (decision) gives a realm in Olen's favour intelligence on a fleet that passed (its size and course) for a price; a realm that buys the ledger against a neighbour is seen by the keepers (standing −5).

## 4. Route families

| Route | Premise | Exclusive choices | Payoff |
| --- | --- | --- | --- |
| R1 Every Ship Lit Home (block N) | The lights for every ship | Light the galleys, or refuse them | The south's treaty-ground |
| R2 The Watch's Lamp (block W) | The lights as a link of the Long Fire | — | Mirolon's beacon-reach to the sea |
| R3 The Lamp of the Sea Roads (block S) | The lights' trade | — | The strait's purse; the ledger's price |
| R4 The Treaty-Ground (block F, Fifth Age) | The Hunt's south | — | The Lamp-Isle Treaty |

## 5. Every way Olen grows

| Way | Where | Focus or decision |
| --- | --- | --- |
| A purse by treaty | the northern strait's light-dues by treaty with Mirolon (income, not a province) | *The Strait's Lights* |
| Settlement | the isle's lesser rocks (wild or empty rock states) | *Lights on the Rocks* |
| Guarantees | small neighbours "under the lights" (guarantees by every realm that signs the lights' oath) | *Under the Lights* |
| Identity | the Lamp-Isle Treaty (the isle recognised as the south's treaty-ground) | *The Lamp-Isle Treaty* |

## 6. Conflicts short of war

`ember_the_watch` (Mirolon's war party's pressure to take sides); Nazerun's demand to light its fleet; the ledger sold.

## 7. Hooks

| Mechanic | The tree drives it by |
| --- | --- |
| Mirolon's plan | the Long Fire's beacon line: the Watch's Lamp adds a sea link (Belief +5 once when relayed) |
| Volgan's plan | the march's fleet in 1755 |
| The Ember Hunt (F09) | the treaty-ground; the Hunt's ships lit |
| Peoples: men, Courts and Fealty | `zin_pp_men_add_fealty` (the keepers' fealty). |

## 8. The Fifth Age (proposed; a branch behind `allow_branch` on `zin_pp_fifth_age`)

- **The treaty-ground of the south:** during the Hunt, realms at war meet on the isle to treat.
- **The lights for both sides:** the lights burn for the Hunt's ships and the enemy's, or for the Hunt's only.

## 9. AI

- **Historical:** the lights for every ship, Nazerun's galleys included in 1755; the ledger kept close; the treaty-ground in the Fifth Age.
- **Never under HISTORICAL:** the lights refused to a fleet before 1760.
- **Factors:** standing; Mirolon's pressure; the war's fleets.
- **Scenarios:** S1 historical start; S2 the galleys of 1755; S3 Fifth Age, a treaty hosted.

## 10. The tree, focus by focus

### N. Every Ship Lit Home

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_holy_breeze | Every Ship Lit Home (renamed) | — | 35 | Opens *Every Ship Lit Home* (3.1). | mechanic |
| the_galleys_of_1755 | The Galleys of 1755 | the_holy_breeze; available: `zin_volgan_marches` | 14 | Opens the dividing choice. | event |
| light_them_home | Light Them Home | the_galleys_of_1755; excl refuse_the_galleys | 35 | Historical. The oath kept: standing +20; Mirolon's opinion −30. | identity |
| refuse_the_galleys | Refuse the Galleys | the_galleys_of_1755; excl light_them_home | 35 | The lights dark for Nazerun: Mirolon's opinion +40; Nazerun's cause against Olen. | identity |
| under_the_lights | Under the Lights | the_holy_breeze | 35 | The lights' oath offered to the south's coasts: realms that sign guarantee Olen and each other's ships under the lights. | diplomacy |

### W. The Watch's Lamp

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_southern_storm | The Watch's Lamp (renamed) | the_holy_breeze | 35 | Olen's cliffs joined to the Long Fire as its sea link: Mirolon's beacon-reach over the bay. | diplomacy |
| the_bay_seen | The Bay Seen | the_southern_storm | 35 | A fleet crossing the bay is seen by Mirolon at once (intelligence shared). | mechanic |

### S. The Lamp of the Sea Roads

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_lamps_ledger | The Lamp's Ledger | the_holy_breeze | 35 | Opens *Read the Ledger* (3.2). | unlock |
| the_straits_lights | The Strait's Lights | the_lamps_ledger | 35 | A light-dues treaty with Mirolon for the northern strait (income). | diplomacy |
| lights_on_the_rocks | Lights on the Rocks | the_straits_lights | 35 | Unlocks *Light a Rock* on the isle's lesser rocks (the settlement mechanic). | map |

### F. The Treaty-Ground (Fifth Age; allow_branch: `zin_pp_fifth_age`)

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_treaty_ground | The Treaty-Ground | — | 35 | Unlocks *Host a Treaty* (two realms at war treat on the isle: a white peace's acceptance +; Olen's standing +10). | unlock |
| lights_for_both | Lights for Both | the_treaty_ground; excl lights_for_the_hunt | 35 | The lights burn for the Hunt and its enemy: the treaty-ground kept. | identity |
| lights_for_the_hunt | Lights for the Hunt | the_treaty_ground; excl lights_for_both | 35 | The lights for the Hunt's ships only: the Hunt's fleet +; the treaty-ground lost. | diplomacy |
| the_lamp_isle_treaty | The Lamp-Isle Treaty | lights_for_both | 70 | The identity *The Lamp-Isle Treaty* (the isle recognised as the south's treaty-ground; no realm may attack it). | identity |

**Total:** 5 (N) + 2 (W) + 3 (S) + 4 (F) = **14** focuses against 32. Olen is two states with one law; the plan proposes 14 (answer 273).

## 11. Decisions and missions

| Decision | Unlocked by | Conditions | Cost | Effect | Cooldown | AI |
| --- | --- | --- | --- | --- | --- | --- |
| *Read the Ledger* | the_lamps_ledger | a buyer in Olen's favour | income | 3.2 | 180 d | rarely |
| *Light a Rock* | lights_on_the_rocks | a lesser rock state | 25 PP | the settlement mechanic | — | one at a time |
| *Host a Treaty* | the_treaty_ground | two realms at war | none | 3.1 and section 10 F | 365 d | always |

**Missions:** *Every Ship Lit Home* (the lights for both sides through the march of 1755).

## 12. Counts per route

| Route | Focuses | Strict share | Claims | Cores | War goals | Subjects | Identity | Decisions |
| --- | ---: | ---: | --- | --- | --- | --- | --- | --- |
| N | 5 | 100% | 0 | 0 | 0 | 0 | 2 | 0 |
| W | 2 | 100% | 0 | 0 | 0 | 0 | 0 | 0 |
| S | 3 | 100% | 0 | lit rocks | 0 | 0 | 0 | 2 |
| F | 4 | 100% | 0 | 0 | 0 | 0 | 2 | 1 |

## 13. Layout intent

N at columns 0 to 4, W at 6 to 7, S at 9 to 10; F in its own band under N. About 11 columns by 6 rows; the K189 method.

## 14. Cut, merged and kept

Cut: the holy breeze's healers and guard, the cliff terraces (buildings), the breeze turns. Kept by key: `the_holy_breeze` and `the_southern_storm`, renamed to the lights.

## 15. Achievement hooks

*Every Ship Lit Home*: keep the lights for both sides through the march of 1755 (hard). *The Treaty on the Isle*: host a treaty between two realms at war (hard).

## 16. Open questions for the owner (lead decisions, 28 November 2026)

None new.

## 17. Asset needs

Focus badges paused. Decision icons: Read the Ledger, Light a Rock, Host a Treaty. Event pictures: The Lamp-Cliffs; The Galleys of 1755; The Treaty on the Isle.

## 18. Promotion

On the lead's approval the plan becomes Olen's section of `docs/specs/05_focus_trees/regional/ember_lands.md` and a short mechanic spec; the Fifth Age branch stays proposed until the owner approves its batch. **Disposition:** approved by the lead (28 November 2026); queued for the builder lanes the lead opens. Promotion to the specs above follows the build.
