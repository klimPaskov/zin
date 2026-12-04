# Starting forces and manpower: plan (approved)

**Approved by the lead on 28 November 2026; being built.** Step 1 is 41c9b66dc; step 2, the graded levy, is built (spec section 7.2); step 3, a host beyond its means and the hired companies, is built (spec section 7.3); step 4, the spirits, the orders, the oath and the contingents, is built (spec section 7.4); step 5, the AI probability cycle, is done (6f66b9be5, `probability/README.md`). The rulings on section 7:

1. The researched 3% default (owner answer 313).
2. The Magical Forest takes the garrison line on the Great Levy: 2 warden divisions.
3. Counts stay; a realm is trimmed toward the lore only where its chapter clearly calls for a small host or none (owner answer 314: Liotus keeps its army). The trim list goes to the lead before it enters the data.
4. Aenor's upkeep from `zin_aenor_gold` is approved in principle, with the one upkeep line agreed with zin-focus-2.
5. The graded levy is as proposed, settled with zin-peoples-sys-2.

Section 8's findings went to their owners as `findings_world.md` (zin-world-2) and `findings_lore.md` (zin-lore-2).

Owner answer 289 approved way 5 as the base and asked for three things.
First, every figure rests on research, and where research does not support a way-5 number the plan says so and proposes the researched one.
Second, there are many varied starting situations, each accounted for.
Third, a plan comes before building.
This is that plan. Nothing is built yet.
The spec it will become is `docs/specs/04_mechanics/manpower_and_forces.md` (draft, written with this plan).

Working files in this folder:

- `research_manpower.md`: the historical research, one section per question, with sources and a confidence label on every figure.
- `realm_cases.md`: every realm's levy basis, overlays, divisions before and after, and the line of its lore chapter that decides it.
- `lore_all.json`: the lore scan of `docs/world/realms/*.md` (312 realms, quotes checked against their lines).
- `sim.py`, with its inputs `w5table.json` and `gamepeople.txt`: the measure behind every number below; its output is `sim_out.json`.

## 1. What the research says about way 5

| Way-5 number | Research | Proposal |
| --- | --- | --- |
| 5% recruitable at the default law | 5% of the people is about one fighting-age man in five. It fits as the pool a realm draws on through a long war: an army of 2% losing a quarter a year uses up a 5% pool in six years. A realm at peace draws about 2.5 to 3%. Peacetime armies were 0.7 to 1.5% of the population (France, Britain, Austria; Amersfoort's 1 to 1.5% "adequate in peace"). Great-power wartime armies were 1.5 to 2%. | **Lord's Levy (the default) 3%; Great Levy 5%** for realms at war or under arms on the first day. |
| Higher laws 10%, 20%, 25% | 10% is met only by steppe peoples (Mongols in 1206: 10 to 14%) and by Sweden's losses over a whole war. 20% is two-thirds to three-quarters of all men aged 15 to 59, held only for days (Tyrol's bell call of 1511). 25% is more than all men aged 16 to 50. | **Writ of Service 10%, Every Hand to Arms 15%, The Last Levy 20%.** The last two lose stability every week, so they last weeks, not years. |
| Lower laws 1%, 1.5% | Supported: these are peacetime standing armies. | Unchanged. |
| 200-man battalion (x0.2) | An 18th-century battalion was 500 to 800 on paper and 300 to 600 in the field. 200 is a company, a medieval banner or retinue, an average Army of Flanders garrison (about 170 in 1639), or a battalion worn down by a campaign. | **Keep x0.2** for land units, read as a company. A division of five or six is 1,000 to 1,300 men, a medieval "battle". Ship crews keep their numbers (galley 150, great warship 900), close to real crews. |
| No standing division under 20,000 people | Supported. At a peacetime 1 to 1.5%, 20,000 people keep 200 to 300 soldiers. The evidence would even allow a higher floor. | **Keep 20,000.** |
| A year of reinforcement = a quarter | 20 to 25% a year fits wartime only (Austria and Prussia in the Seven Years' War). Peacetime losses were 5 to 10% a year (desertion 3 to 4.5%, discharges under 1%, deaths). | **10% for a realm at peace, 25% for a realm at war on the first day.** The roster check uses the same. |

The one change from what the owner approved is the default law: 3% instead of 5%.
It costs more trims: 31 realms lose 51 divisions under the researched ladder, against 9 realms and 25 divisions with a 5% default.
Most lose one division of two or three; the large cuts are the Magical Forest (12 to 1, see section 7) and the three demon houses (4 to 1 each).
**For the lead (and the owner, if the lead wants his word):** the researched 3%, or keep 5% as approved. The plan is written for 3%; switching is one number in the data.

## 2. The cases

Each realm has one **levy basis**, which sets its starting law and how its army is drawn, and any number of **overlays**: a crisis, hired swords, an order, walls, a contingent owed, or a fleet.
Every assignment comes from the realm's chapter in `docs/world/realms/`, and `realm_cases.md` lists the line for each.
Where a chapter says nothing military, the realm is on the plain Lord's Levy.

### Levy bases

| Basis | Law at start | Realms | Mechanic | Research |
| --- | --- | ---: | --- | --- |
| Lord's Levy | Lord's Levy 3% | 163 | none (the default) | §1, §2, §10 |
| War footing | Great Levy 5% (Writ 10% for Goldoroth and Melkgard) | 20 | the law; the four opening wars | §2 (wartime 1.5 to 2% in arms, 5% pool), §8 |
| Martial frontier | Great Levy 5% (Writ 10% for Mirolon and Herez) | 14 | spirit "The Watch Never Sleeps" | Jerusalem's service list of 1183-86 (about 5%), Tyrol's whole force (5 to 7%) |
| Steppe host | Writ of Service 10% | 5 | spirit "The Ride" | Mongols 1206: one man per family, 10 to 14% (§4) |
| Clan militia | Great Levy 5%, militia templates | 27 | spirit "The Free Muster" | New England and Swiss militias: all men enrolled, a fraction campaign (§4) |
| Peace-bound | Sworn Volunteers 1.5%, divisions are wardens | 11 | spirit "Oath of Peace", law cap, a decision to break it | peacetime 0.7 to 1.5% (§2) |
| Levy only | Lord's Levy 3%, no standing division | 68 | the graded levy: decisions and a war event | Tyrol's Landlibell of 1511 (§11) |
| Own mechanic | as their mechanics set them | 4 | none new | Umbravel, Puvulan, Vorheul and Oxur raise the dead |

War footing (20): the sides of the four opening wars. Hearth-Iron: Goldoroth, Dark Gate, Brakurg against Dondor, Belonton, Blackton. Grey Ford: Gunwyn, Thenon, Pellkith against Girdon, Saopon, Werlendor. Seven Wells: Stabilo, Drak against Noris, Mostok, Rhumarae. Runaways: Coldor, Horidor against Melkgard. Dountumm and Portogalor are under 20,000 people and are levy-only.
Goldoroth is on the Writ because "his riders take every man of fighting age from the steadings they burn" (`dark_lands.md:25`). Melkgard is on the Writ because "every runaway is a spear" (`cold_lands.md:304`).

Martial frontier (14): Konori, Eilaar, Kradlon, Goodin, Tumm-Melk, Herrodon, Vardorn, Enhis Is Rond, Darkhere, Omar, Cursed Lands and Tarwe-Ligh on the Great Levy. Mirolon is on the Writ ("every free man and woman serves a year on the beacons", `ember_lands.md:202`), and so is Herez ("the Pass Guard is every second son", `middle_lands.md:207`).

Steppe host (5): Hunhun, Noloreh, Yailanga, Rakhool, Atssuun. Noris's riders are at war and on war footing.

Clan militia (27): Wahatud, Rhachia, Woqood, Burndrik, Sidea, Selen, Noleksun, Ngiruwa, the Lunts, Welce-Gwit, Esiurth, Dulundur, Skribik, the Darks, Korrazek, Bethu-Lun, the Wild Lands, Fearno, the Seite Islands, Dreson, Glimkit, Halia, Nurolena, Sheekhadar, Ulw-Moruk, Murth-Doun and Aenoro.

Peace-bound (11): Wennarith ("the wardens may never raise an army", `west_lands.md:452`), Freshon, Pazoma (no weapons by charter), Naamis (the harbour-mothers' vote), the Lens, the Lands of Light, Elvana, Ihuj, Olen, Kea and Mora.
They keep their division counts where their people can keep them, but every division is a warden (the people's garrison template). Freshon, the Lens and the Lands of Light lose one to three divisions to the Sworn Volunteers law.

### Overlays

| Overlay | Realms | Mechanic | Research |
| --- | --- | --- | --- |
| Host beyond its means | Aenor, Goldoroth, Stabilo, Klungori Guard | upkeep spirit, months of arrears, the Reckoning chain (three events), three decisions | Prussia gave three-quarters of its spending to the army; the Army of Flanders mutinied 45 times in 1572-1607 over pay (the Hamont mutiny cost 518,000 escudos to settle); the New Model Army's arrears in 1647; Sweden's 64 million daler of debt in 1718 (§9) |
| Hired companies | Ostoroth (half its divisions), Saopon, Stabilo, Blackton, Luthuus, Corogon (a third each) | company templates, contract upkeep, company loyalty, replacements while paid, desertion and turncoat events, three decisions, the seller paid when one exists | foreigners were a third to over half of 18th-century armies; German contingents in America deserted at 11.5% against Britain's 4 to 8% (§3) |
| Sellswords | Buldor, Daskund, Selbaaz, Khaarbaaz, Burnikit, Skurmoroth, Rakhool, Atssuun, Dolon, Raerby, Santon, Ghurgorak, Klungori Guard | spirit "The Book of Contracts"; income when an employer's contract names them; Buldor's existing "Hire Out the Companies" stays and is not duplicated | Hesse-Kassel: 7% of its people in uniform, subsidies worth 13 years of taxes (§3) |
| Sworn order | Noris (the Gourd-Bearers), Melkgard, Erco, Goodin, the Worshipdom, Talsel, Ronbo, Naghkrum, Dondor, Yavieth, Eldafaen, Knorskar, Sterrotumai, Selbaaz, the Lens | an elite order template, novices from abroad as weekly manpower, the order may refuse an offensive war | the Templars and Hospitallers fielded about 300 brother-knights each, leading forces ten to a hundred times larger; the Hospitallers' 100,000-gold debt of 1168 (§5) |
| Garrison line | Erco, Miaed, Kingson, Perlona, Herez, Dondor, Bruunar, Klungori Guard, Worlond, R'en, Kunhrim, Tumo, Bordon, Xison, Brekund, Horrost, Gromkerm, Girdon, Coldor, Melkgard, Luthuus, Noleksun, Yaalkhoor, Mirolon | half the starting divisions are garrisons; spirit "Wardens of the Line" | Army of Flanders 1639: just under half in 208 garrisons (§6) |
| Contingent | Dark Gate, Brakurg, Corogon, Aenoro, Drak, Mostok, Nezer, Khorvrath, Dolon, Nan | an overlord decision "Summon the Contingent" | feudal service owed by vassals (§1); Jerusalem's list of 1183-86 |
| Navy first | Lerendor, Naamis, Belonton, Raerby, Ghurgorak, Benan, Santon, Nondondor, Dun, Soyano, Tamoyyan, Varnondor, Shindor, the Windy Lands | no new mechanic: crews draw manpower; AI weights only | crews unscaled (§1 table) |

Kingson's pay already belongs to the Aenor rework (`zin_aenor_kingson_watch_paid`); it gets the garrison overlay only and no second pay mechanic.

## 3. Mechanics

All values live in `tools/content/data/forces_situations.json` (new, owned by this lane) and are written to `common/script_constants/zin_forces.txt`. No literal manpower, cost or threshold appears in a script.

### 3.1 The law ladder and the starting law

- The mobilisation laws keep their keys, names and modifiers. Their shares become 1, 1.5, 3, 5, 10, 15 and 20%, read from the data file by `vanilla_removal.mjs`. That is a narrow hunk: the shares move to data, nothing else changes.
- Every Hand to Arms gets `stability_weekly = -0.001` and The Last Levy `-0.003`, about -5% and -15% a year, so the bell levy lasts weeks, as at Tyrol.
- Each realm's starting law comes from its basis: `countries.mjs` takes it from the data file in place of the fixed `limited_conscription`.

### 3.2 The battalion and the sweep

- `warfare.mjs` writes every land sub-unit's manpower times `battalionScale` (0.2). Ships, air and great units are unchanged.
- The builder has 77 `add_manpower` calls in 33 files and 33 manpower thresholds, written for 1,000-man battalions. Each is reviewed and routed through one helper that applies the scale where the number means soldiers (a company, a levy, a host). Numbers that mean people (refugees, settlers) are left alone. Player text that names a number of men ("six thousand men for its war") is corrected in the same change.

### 3.3 The starting armies (`forces.mjs`)

- A division count is kept where the realm's people at its starting law cover the army plus a year of replacement (10% at peace, 25% at war). Otherwise it is trimmed to what they can keep, never below one. A realm with a host beyond its means keeps its army and carries the crisis instead.
- Under 20,000 people: no standing division (68 realms).
- Hired companies: the employer's share of divisions uses a company template named for its seller (for example "The Grey Company" when Buldor exists). The company brings its own men: as built (spec 7.3), its divisions are created on the first day with ids of their own and take none from the pool.
- Garrison line: the garrison share is 0.5.
- Sworn order: one or two divisions use the order template (the people's best line template at +0.25 experience), named after the order (the Gourd-Bearers, the Oath-Companies).
- Peace-bound: every division uses the people's garrison template.
- Clan militia: garrison share 0.4 and experience -0.05.
- Martial frontier: experience +0.05.

### 3.4 Spirits

National spirits, pictures from the accepted catalog, all values constants:

- "The Watch Never Sleeps" (martial frontier): defence in core land +10%, war support +5%, consumer goods +5%.
- "The Ride" (steppe host): army speed +5%, supply consumption -10%, stability -5% while at peace (raiders want a war).
- "The Free Muster" (clan militia): defence in core land +15%, attack in core land +5%, training time -20%, stability -20% in offensive wars (the levy will not march abroad).
- "Oath of Peace" (peace-bound): stability +10%, war support -20%, stability +30% in defensive wars. The three higher laws are unavailable while it stands, unless the realm is defending.
- "Wardens of the Line" (garrison line): fort building speed +25%, defence +5%.
- "The Sworn Brethren" (sworn order): weekly manpower from novices and pilgrims abroad, army experience gain +10%.
- "The Book of Contracts" (sellswords): army experience gain +10%, political power from contracts paid.
- "A Host Beyond Its Means" and "Free Companies in Our Pay" are dynamic modifiers whose values follow the crisis and the contracts (3.5, 3.6).

### 3.5 A host beyond its means (Aenor, Goldoroth, Stabilo, the Klungori Guard)

- The dynamic modifier costs political power and consumer goods in proportion to the army's size above what its people keep at peace.
- A variable counts the months of arrears. It rises each month on the realm's own `on_monthly_<TAG>`, so there is no world-wide pulse. It does not rise in a month when the realm occupies enemy states, because war feeds war: in 1703 contributions paid at least 43% of a French field army (Lynn, via Sonnino).
- The Reckoning chain:
  1. at 6 months, "The Captains' Petition": pay (political power), promise (stability falls, arrears keep growing) or disband two divisions;
  2. at 12 months, "Mutiny in [state]": pay double; hang the ringleaders (war support and experience fall); or let them go (two divisions disband, their equipment is lost);
  3. at 18 months, "The Reckoning": the host disbands a third of itself, or takes its pay from the land (the realm's states lose compliance and infrastructure, and the arrears are cleared).
- Decisions: "Pay the Host" (three months of arrears cleared), "Settle the Veterans" (two divisions become farmers: stability up, monthly population up for a year), and "Disband the Host to Its Means" (cut to the sustainable size, which ends the crisis).
- Start: Klungori begins at 10 months (unpaid since the crown stopped; `middle_lands.md:536`), and its extra decision "Sell the Company" hires it out whole. Goldoroth begins at 0, at war. Stabilo's variant is the League's war debt, with its own event texts. Aenor's upkeep is drawn from the Golden Court's treasury `zin_aenor_gold` instead of political power, through a line in the economy lane's upkeep. That needs the Aenor court owner's agreement (section 8).

### 3.6 Hired companies

- The dynamic modifier "Free Companies in Our Pay" costs political power for each company and gives weekly manpower (the company recruits its own replacements) while the contract is paid.
- Company loyalty (0 to 100, starting at 60) falls each month the pay is late, and faster when the realm is losing (surrender progress). It rises when the pay is renewed.
- Events: "The Companies Demand Their Wages" (below 40), "Desertion" (below 25: one company disbands) and "The Turncoat" (below 10 and at war: one company goes over to the strongest enemy, which gets the template and the division).
- Decisions: "Renew the Contracts", "Hire a Free Company" (a new company; the seller realm, if it exists, gains political power and opinion), and "Dismiss the Companies".

### 3.7 The graded levy (68 realms under 20,000 people)

- Category "The Levy of [realm]", with the people's own words for the call (the data file has a row per people: beacons for men, horns for the clans, the Hum for the yeti, the barrow-wardens for the kuthar, the bells for the temples).
- After Tyrol's Landlibell of 1511:
  - "First Call": Great Levy; bands are raised up to the pool.
  - "The Whole Force": the Writ; more bands.
  - "Ring the Bell": Every Hand for 90 days, then back to the Writ, with a stability cost.
- A band is one or two companies of the people's levy unit, created by `create_unit`, so it draws on the pool. A realm of 1,000 people raises one understrength band at the bell, as it should.
- Available when the realm is at war, a neighbour holds a war goal against it, or a neighbour at war borders it.
- Event "The Beacons Are Lit": fired by the war-declaration on_action for the defender only, offering the first call or the whole force.
- "Send the Levy Home" at peace disbands the bands, returns the law to the Lord's Levy and gives the men back.
- This answers the owner's caveat that levy-only realms would otherwise be free conquest.

### 3.8 Orders, oaths and contingents

- The order's refusal: when a sworn-order realm declares an offensive war, an event lets the order refuse. The order template divisions lose organisation for 60 days unless the realm pays political power. The Gourd-Bearers "may refuse to fill the gourd for a war they think unjust" (`east_lands.md:293`).
- "Break the Oath" (peace-bound): the oath ends, stability -20%, and every neighbour's opinion falls. The higher laws open.
- "Summon the Contingent" (overlord, aimed at a subject with the contingent overlay): the subject gets a timed spirit (conscription +1%, mobilisation speed +25%) for 180 days. The overlord pays political power, and the subject's autonomy grows.

### 3.9 AI

- Every decision gets an `ai_will_do`:
  - levy calls are high at war and nil at peace;
  - "Send the Levy Home" is high at peace;
  - "Pay the Host" follows the arrears and the political power in hand;
  - "Disband the Host" only above 12 months of arrears and at peace;
  - contracts are renewed at war and below 50 loyalty;
  - "Break the Oath" only when a defensive war is being lost.
- The event options carry `ai_chance`.
- They go through the probability cycle of CLAUDE.md. `hoi4_ai_probability_auditor` sets named baseline scenarios (at peace, at war winning, at war losing, with arrears at 0, 6, 12 and 18 months, loyalty at 60, 30 and 10). Pre-edit copies are hashed, the patch is applied, and `hoi4.probability_compare` runs on the same scenarios. The HOI4 MCP server failed to list its tools in this session; if it is still down at audit time, that is recorded as a blocker, not replaced by reading the source.
- Umbravel (the L8 note): its garrison and marines templates stay at upgrade weight 0. Umbravel's host is given by the dead (the Waking), not recruited, and the infantry entry's weight 1 already keeps the engine's role pick valid.

## 4. The four opening wars, before and after

Divisions and men on each side (men after = divisions times their companies at 200).

| War | Divisions today | Divisions after | Men today | Men after |
| --- | --- | --- | --- | --- |
| Hearth-Iron (Goldoroth against Dondor) | 19 against 23 | 19 against 23 | 110,900 against 143,200 | 22,180 against 28,640 |
| Grey Ford (Gunwyn against Girdon) | 15 against 19 | 15 against 19 | 95,100 against 103,100 | 19,020 against 20,620 |
| Seven Wells (Stabilo against Noris) | 15 against 19 | 15 against 19 | 89,000 against 112,200 | 17,800 against 22,440 |
| Runaways (Coldor against Melkgard) | 23 against 11 | 22 against 10, plus each side's levy | 144,000 against 70,100 | 28,000 against 13,220 |

- Every side keeps its divisions.
- Under way 5 alone, Goldoroth and Dondor lost one division each, Coldor two, and Melkgard four. Now Goldoroth and Melkgard are on the Writ, Coldor and Dondor are on the Great Levy, and all of them keep their armies.
- Melkgard's side is no longer cut from 11 to 6.
- Dountumm (1,200 people) and Portogalor (19,000) lose their one standing division each, but "The Beacons Are Lit" fires for them on the first day and their first call raises bands.
- The tightest realm is Coldor, at exactly 1.00. A long war drains it unless it moves to the Writ, which matches its chapter: "a crown whose strength rests on bread".
- Goldoroth carries the host-beyond-its-means crisis from the first day.
- The Seven Wells realms have millions of people and could raise far more men than they field. Their industry, not their people, limits their armies.

## 5. Tests (in `tools/content/forces.test.mjs`)

- **The roster check** (zin-world's, with the researched rates): every realm's recruitable manpower covers its starting divisions plus a year of replacement, or it is declared a crisis, levy-only or own-mechanic realm.
  - Recruitable manpower = state population times the law share, times the people's recruitable factor, less the hired companies.
  - The year of replacement is 10% at peace and 25% at war on the first day.
- Every realm of the roster has exactly one basis. Every overlay is known. Every assignment names a chapter line.
- Levy-only realms are exactly the realms under the floor.
- Every law in the ladder is used by its share.
- The four opening wars keep their division counts (a snapshot of section 4).
- Land sub-unit manpower is scaled and ship crews are not.
- No literal manpower number appears in the generated scripts; they use the constants file.
- The decisions and events of 3.5 to 3.8 are localised and have AI weights.

## 6. Build order (after approval; nothing in tools/content before zin-build's "applied")

1. The data file and constants, the law ladder, the starting laws, the battalion scale, the sweep of the 77 manpower grants, the starting armies and the roster check. This is the fix for F12, buildable and testable alone.
2. The graded levy for the 68 small realms, with its war event.
3. A host beyond its means and the hired companies, with their events and decisions.
4. The spirits, orders, oath and contingents.
5. AI weights and the probability cycle; localisation and decision-icon checks; the spec promoted from draft; skills updated with what was learned.

Each step is a commit of this lane's own hunks, with heavy builds taken through `heavy-slot.sh`.

## 7. Decisions for the lead

1. **The default law:** the researched 3% (recommended; 31 realms lose 51 divisions) or 5% as approved (9 realms lose 25 divisions).
2. **The Magical Forest:**
   - At 3% its 70,600 elves keep 1 of 12 divisions; at 5%, 2.
   - The chapter supports a small host ("a ring of thin, old, warded elven realms", `magical_lands.md:21`; "they sent healers, not armies", `magical_lands.md:57`), and the Kindred of the Woods raises more in 1755 by its own mechanic.
   - Recommended: the garrison-line overlay on the Great Levy, which keeps 2 divisions as wardens of the Sung Ground.
3. **The peace-bound realms:**
   - They keep their counts as wardens: Naamis 23, Olen 23 on two states, Wennarith 12, Freshon 11.
   - The other choice is to cut them further to the lore's "no army". Recommended: wardens, since the counts are not this lane's to remove without the owner.
4. **Aenor's host upkeep from the Golden Court's treasury:** needs the Aenor court owner's agreement. Otherwise Aenor pays political power like the others.
5. **The levy-only decisions next to the peoples' own calls:**
   - The peoples' own calls are the men's "Call the Banners", the small folk's Rising and the Kaar's Order to Wake.
   - The graded levy shows only for realms with no standing army, and its words come from the people's row.
   - Peoples decisions that raise recruits are left alone. To be agreed with zin-peoples-sys-2.

## 8. Found on the way (for other lanes; nothing changed)

- The lore scan found tags under older names (Delbiz is Fosoco, Alerhia is Kethria, Luthuus is Ombarat, Perlona is Tezmona, Kunhrim is Dovhrim, The Lens is Lyktovordai, and about 25 more, all listed in `lore_all.json`).
- It also found realms the chapters remove but the roster keeps (Krittik, Vengaron, Mohelin, Modhi Rodirik, Hornan's Kos, Ukhazorr, Barzoth), and overlords that disagree with the chapters (Rhumarae, Skragdurg, Britadon, Dountumm, Living Forest).
- Many populations differ widely from the chapters (Wahatud 9.0 million against 1.8 million; Zarghoroth 9,500 against 160,000; Rongayaso 422,000 against a few hundred smiths). The populations are the owner's reviewed numbers (K116) and stay; the list is for zin-world and zin-lore.
- Large starting armies against peaceful lore: Plutondo 23, Liotus 18, Varnondor 18, Howan 12. These stay on the Lord's Levy unless the lead wants them reviewed.
