# Manpower and starting forces

Status: **accepted design, built** (steps 1 to 5; step 4 waits for its apply). The runtime checks of sections 7.3 and 7.4 wait for a Linux run.
Owner answer 289 approved way 5 (`docs/plans/world_build/manpower/README.md`) as the base. He asked that every figure rest on research and that realms start in many different situations.
Acceptance:
- The plan `docs/plans/forces_manpower/plan.md` (a4fae645f) was approved by the lead on 28 November 2026, under the owner's rule that the lead approves design plans (answer 286).
- The owner chose the researched 3% default levy, with the 5%, 10%, 15% and 20% ladder (answer 313).
- He ruled that peaceful realms keep their counts and are trimmed only where their chapter calls for it (answer 314).
- The lead's rulings: the Magical Forest takes the garrison line on the Great Levy, with 2 warden divisions. Aenor's host upkeep is drawn from the Golden Court's treasury, agreed with the Aenor rework's owner. The graded levy shows only for realms with no standing army.
The full research, with every source and confidence label, is `docs/plans/forces_manpower/research_manpower.md`. This spec keeps the figures and says how each game number follows from them.

## 1. What a law's share means

In the game, a mobilisation law's share of the population is the pool a realm draws its army and its replacements from, not the number of men under arms at once.
A pre-industrial population has about one man of fighting age in four:

- England's share aged 15 to 59 was 61.6% in 1671 and 53.9% in 1826. Its dependency ratios were 624 and 857 per 1,000 (Wrigley and Schofield, via R. Smith, CAMPOP, 2024; verified).
- Half of that is men, so men aged 15 to 59 were 27 to 31% of all people.

| Share of all people | Share of men aged 15 to 59 |
| --- | --- |
| 1% | 3.2 to 3.7% |
| 1.5% | 4.9 to 5.6% |
| 3% | 9.7 to 11.1% |
| 5% | 16.2 to 18.6% |
| 10% | 32.5 to 37.2% |
| 15% | 48.7 to 55.7% |
| 20% | 64.9 to 74.3% |

## 2. The law ladder

| Law (key) | Share | Why |
| --- | --- | --- |
| Unarmed Realm (`disarmed_nation`) | 1% | Peacetime standing armies: France under Louis XIV about 0.7% (Slantchev after Lynn), Britain 0.3% in 1689 (Brewer). |
| Sworn Volunteers (`volunteer_only`) | 1.5% | Eighteenth-century leaders thought 1 to 1.5% adequate in peace (Amersfoort 2013, abstract); Austria 1.4% in 1786 (Hochedlinger). |
| Lord's Levy (`limited_conscription`, the default) | 3% | A realm at peace drew about 2.5 to 3%. Sweden took 0.4 to 0.8% of its people as recruits every year for a century (Glete 2006, verified), so a 3% pool covers a peacetime army of about 1% and some years of losses. |
| Great Levy (`extensive_conscription`) | 5% | The wartime pool. Great powers had 1.5 to 2% under arms in war (France 1.7 to 2.1% in the 1690s, Lynn), and lost a quarter a year (section 4), so an army of 2% exhausts a 5% pool in about six years, the length of the long wars. Jerusalem's service list (5,700 owed, about 5%; Ibelin via Ellenblum, secondhand) and Tyrol's whole force of 1511 (5 to 7% on an assumed population) are frontier wartime calls of the same size. |
| Writ of Service (`service_by_requirement`) | 10% | Met only by steppe peoples (Mongols 1206: 95,000 from about 665,000 to 950,000 people, 10 to 14%; May 2007, secondhand) and by Sweden's whole losses of 1700 to 1721 (200,000 of 2 million, 10%; Glete, verified). |
| Every Hand to Arms (`all_adults_serve`) | 15% | About half of all men aged 15 to 59: the most a pre-industrial society could name on paper. This is the researcher's judgement and is not sourced. It loses about 5% stability a year. |
| The Last Levy (`scraping_the_barrel`) | 20% | Two-thirds to three-quarters of all men of fighting age, held only for days: Tyrol's bell call of every able man (Landlibell 1511, edition after Schennach 2004, verified). It loses about 15% stability a year. |

Way 5 proposed 5% as the default. The research supports 5% only for a realm at war, so the default is 3% and realms at war or under arms on the first day start on the Great Levy.

## 3. The company of 200

- Land sub-units carry 20% of their former manpower: 200 men in place of 1,000.
- Eighteenth-century battalions were 500 to 800 on paper and 300 to 600 in the field (Austria 1757: 798 men in six companies, weak source; Oxford "Counting Soldiers" 2020: campaign losses cut strength by up to two-thirds, verified).
- So the game's unit is read as a company:
  - a medieval banner or retinue (a French ordonnance company of 1445 was 100 lances of six, about 600 men; Contamine, secondhand);
  - an average Army of Flanders garrison of 1639, about 170 men (Parker, secondhand);
  - or a worn battalion.
- A division of five or six is 1,000 to 1,300 men, the size of a medieval "battle".
- Ships keep their crews: galley 150, warship 500, great warship 900, raider 100. This is close to real crews, though the research did not cover ships.

## 4. A year of replacement

- In peace: 10%. Prussian desertion ran 3.2% a year in 1713-40 and French 4.4% in 1716-49 (Fann 1978, secondhand). Discharges were under 1% (Lehmann via Fann). Glete's working rate of turnover is 5 to 10%.
- In war: 25%. Austria lost about 22% a year and Prussia about 24% in the Seven Years' War. That is the researcher's arithmetic on Duffy's desertion shares, secondhand, with army sizes unverified.
- A realm keeps its starting army if its pool covers the army plus 10% (at peace) or 25% (at war on the first day).

## 5. No standing division under 20,000 people

At 1 to 1.5% in peace, 20,000 people keep 200 to 300 soldiers, at most one company.
A standing division of 1,000 men would need 67,000 to 100,000 people, so the floor of 20,000 is the cautious end.
Small lands raised graded levies instead: Tyrol's Landlibell of 1511 set calls of 1,000, 5,000, 10,000, 15,000 and 20,000 men, then the bell call of every able man (verified).
The graded levy of the small realms follows it (section 6).

## 6. The cases

Every realm has one levy basis and any number of overlays, assigned from its chapter in `docs/world/realms/`.
The assignments are listed in `docs/plans/forces_manpower/realm_cases.md`, with the deciding line for each.

### 6.1 Levy bases

| Basis | Starting law | Evidence |
| --- | --- | --- |
| Lord's Levy | 3% | section 2 |
| War footing | Great Levy (Writ for a conqueror's press or a realm where every man is sworn) | wartime armies, section 2 |
| Martial frontier | Great Levy (Writ where every man or every second son serves) | Jerusalem 1183-86; Tyrol 1511 |
| Steppe host | Writ of Service | Mongols 1206 |
| Clan militia | Great Levy, militia templates | Colonial New England enrolled nearly every free man of 16 to 60 (US National Park Service, secondhand), and campaigned with a fraction. |
| Peace-bound | Sworn Volunteers, divisions are wardens | peacetime 0.7 to 1.5% |
| Levy only | Lord's Levy, no standing division, the graded levy | Tyrol 1511 |
| Own mechanic | as set by the realm's mechanic | the dead raise the dead |

### 6.2 Overlays

| Overlay | Evidence |
| --- | --- |
| A host beyond its means | Prussia gave up to three-quarters of its spending to the army against 20 to 30% elsewhere (Showalter, abstract, secondhand). The Army of Flanders mutinied at least 45 times in 1572-1607 over pay (Parker, p. 157, via Kattenberg 2016, verified). The Hamont mutiny of 1599-1601 was settled for 518,000 escudos and a pardon (Kattenberg, verified). Sweden owed 64 million daler at Charles XII's death (Glete, verified). The New Model Army was owed 18 to 43 weeks of pay in 1647 (Gentles; secondhand). War fed war: in 1703 at least 43% of a French field army's cost came from contributions on occupied land (Lynn via Sonnino 1998, verified). |
| Hired companies | Foreigners were a third to more than half of 18th-century armies (Prussia 1786: 110,000 of 195,000, secondhand; Wilson 2009 via Slantchev: 38 to 50%). German contingents in America deserted at 11.5 to 11.7% against 4 to 8% for the British (Krebs, Frey, Steppler; secondhand). |
| Sellswords | Hesse-Kassel had about 24,000 of 350,000 people in uniform, about 7%. Its subsidies equalled about 13 years of taxes (Ingrao; secondhand). |
| Sworn order | The Templars and Hospitallers each had about 300 brother-knights in the East (secondhand), leading forces ten to a hundred times larger. The Hospitallers hired most of the knights for the Egyptian campaign of 1168 and went 100,000 gold pieces into debt (Murray 2015, verified). |
| Garrison line | The Army of Flanders had just under half of its 77,000 men in 208 garrisons in December 1639 (Parker, secondhand). |
| Contingent | Feudal service owed by vassals: the Kingdom of Jerusalem's list of knights and sergeants (Ibelin). |
| Navy first | Crews draw manpower at their real size (section 3). |

## 7. Mechanics

The mechanics of each case are in `docs/plans/forces_manpower/plan.md` section 3, approved as written with the rulings above.
They move here, section by section, as each build step lands.

### 7.1 Step 1: the ladder, the company and the starting armies (built)

Every value is in `tools/content/data/forces_situations.json`. `tools/content/lib/manpower.mjs` is the one place that reads it.

- **The ladder.** `modules/vanilla_removal.mjs` writes the seven mobilisation laws with the data's shares, and adds the weekly stability cost of Every Hand to Arms and The Last Levy.
- **The starting law.** `modules/countries.mjs` writes each realm's law from its basis (`startingLaw`). A realm not listed in the data is on the Lord's Levy.
- **The company.** `modules/warfare.mjs` writes every land sub-unit's manpower times `world.battalionScale`. Great units (one being each), ships and air keep theirs.
- **Soldiers or people.** A number in any script that stands for companies is written through `soldiers(n)`, or through `withSoldiers(constants, test)` where a module loads its constants. That covers a grant of men, a cost paid in men, a battle's losses, the `has_manpower` gate of such a cost, and an AI reserve. The rest stays plain:
  - numbers that stand for people moving (refugees, settlers, the Given of the Long Ice, captives fed or eaten);
  - a state-scope `add_manpower`, which adds population;
  - a measure of a realm's size, such as a faction leader's pool.
  Player text that names such a number names the scaled one.
- **The starting armies** (`modules/forces.mjs`, `planCountry`): the division count of the forces formula or the named table is the starting point. Then, in order:
  1. A realm under `world.floorPeople` keeps no division. Its order of battle holds a Levy Band template, `world.levyBand` companies of the first unit of its people's garrison, and its stock holds the arms for its first call's bands (`world.levyStockLaw`). Realms on their own mechanic (the dead) are exempt.
  2. A peace-bound realm, or a realm marked `wardens`, fields every division as its people's garrison template.
  3. A realm in `trims` is cut to the number given there; each trim carries its evidence or ruling.
  4. A realm with hired companies gives its overlay's share of divisions to the company, under the company's name (a template of its own, `hired.template` if set). The order of battle keeps the company's template; its divisions are created on the first day with ids of their own (section 7.3), and take no men from the pool, because the company brings its own.
  5. A realm's own divisions are trimmed, one at a time, until its pool covers their men plus a year of replacement. A host beyond its means keeps its army. A realm keeps at least one division. The pool is population times the law's share times the people's recruitable factor. The year of replacement is `world.reinforce.war` for a side of the opening wars and `peace` for every other realm. Each trim takes from the template with the most divisions, garrisons first on a tie.
  6. A sworn order turns one field division into its order's division, under the order's name, at `orderXp` more experience.
  - Generic realms take the basis's garrison share and experience shift. Named realms keep their table's mixes.
  - No division starts above `world.maxStartXp`.
- **The roster check** (`tools/content/forces.test.mjs`): every realm's pool covers its own divisions plus a year of replacement, or it is a declared crisis, levy-only or own-mechanic realm. The four opening wars keep their division counts.

### 7.2 Step 2: the graded levy (built)

A realm with no standing division raises its levy in steps when its land is threatened, after Tyrol's Landlibell of 1511 (`docs/plans/forces_manpower/research_manpower.md` section 11). `tools/content/modules/graded_levy.mjs` builds it from the data's `levy` section and from the realms `buildForces` leaves with a Levy Band. Acceptance: the plan's section 3.7, approved by the lead on 28 November 2026; the words and numbers below are this build's tuning.

- **The realms.** On the first day every such realm gets the flag `zin_levy_realm` and the variable `zin_levy_band_men`, the men of one band (two companies of its people's garrison unit). The decision category shows only to them.
- **Threatened** (`zin_levy_threatened`): the realm is at war, a neighbour holds a war goal against it, or a neighbour at war borders it.
- **The calls** (decisions, political power):
  1. The first call (10): the Great Levy (5%) and up to 2 bands.
  2. The whole force (20, after the first): the Writ (10%) and up to 3 more bands.
  3. The alarm bell (25, at war, after the whole force): Every Hand to Arms (15%) for 90 days, then back to the Writ; stability -5%, and up to 4 bands. When the pool cannot fill one band, it raises one understrength band (three-quarters, half or a quarter) from what is left. It can be rung again a year after it ends.
  4. Send the levy home (at peace): every Levy Band disbands, its men and arms return, and the law falls to the Lord's Levy (3%).
  A call raises the law only upward.
- **A band** is drawn whole from the men in the pool: each takes `zin_levy_band_men` men and its arms from the stockpile (the stock forces gives the realm for its first call's bands). It starts at 0.1 experience. If the stockpile lacks the arms, the band brings its own, as a levy did.
- **The words** are each people's (`levy.words`): men light the beacons and ring the alarm bell, elves sound the horns of the eaves, the dead open the barrows, the yeti begin the Hum, orcs beat the war-drums, and so on. They reach the decisions, the event and the category through the scripted localisation `GetLevy*`.
- **The beacons** (event `zin_levy.1`): a levy realm a war is declared on (`on_declare_war`, the target), and a levy realm already at war on the first day (Dountumm and Portogalor), choose the first call, the whole force, or neither.
- **AI** (`levy.ai`, willingness weights): the first call at war (100) and a little when only threatened (25); the whole force at war (40, doubled when losing); the bell when losing badly (60) or with its seat taken (40); the levy home at peace (50, a tenth while still threatened). The event's options weigh 60, 30 and 10; the whole force doubles against a declarer with more than four divisions. The probability cycle of step 5 (4 December 2026) kept these weights; the small first call while only threatened is a reading of the plan's "nil at peace" (`docs/plans/forces_manpower/probability/README.md`).
- **Icons**: catalog pictures (`interface/zz_zin_levy.gfx`): the category `levy_muster`, the calls `beacon`, `spear_levy`, `war_drums`, the levy home `farm_sowing`; the event picture `GFX_zin_evt_beat_raise_host`.
- **Tests**: `tools/content/graded_levy.test.mjs`.

### 7.3 Step 3: a host beyond its means and the hired companies (built)

`tools/content/modules/host_crisis.mjs` builds both from the data's `host` and `companies` sections and from what `buildForces` measures and places. Acceptance: the plan's sections 3.5 and 3.6, approved by the lead on 28 November 2026, with Aenor's upkeep from the Golden Court's treasury (the lead's ruling 4); the words and numbers below are this build's tuning.

**A host beyond its means** (Aenor, Goldoroth, Stabilo, the Klungori Guard):

- **The means.** Forces trims the host's own divisions, as it would at peace, against the pool under the Lord's Levy's law plus a year of peace replacement; what that trim would take is the excess, and every other division is the means (`zin_host_means`). At the start only Goldoroth is larger than its means (14 against 10). Aenor (36), Stabilo (12) and the Klungori Guard (5) are within it: their crisis is the pay, not the men.
- **The upkeep** (dynamic modifier "A Host Beyond Its Means", recomputed monthly): -0.04 political power a day and +1% consumer goods for each division above the means. Aenor pays no political power: each month half a gold for every division leaves the Golden Court's treasury through `zin_economy_add_gold`, when the treasury holds it.
- **The arrears** (`zin_host_arrears`, months) grow on the realm's own `on_monthly_<TAG>` by its crisis: Aenor's parade army when the treasury could not pay the month; Goldoroth's war host while it is larger than its means; the Klungori Guard every month (it starts ten months unpaid); Stabilo's League debt while the League is at war. No month adds arrears while the realm controls a state of a country it is at war with.
- **The Reckoning** (events `zin_host.1` to `.3`, each once until the arrears fall below six months again):
  1. At 6 months, the Captains' Petition: pay 50 political power (3 months cleared), promise (stability -5%), or send two divisions home.
  2. At 12, Mutiny in a state of the realm: pay double (100, 6 months), hang the ringleaders (war support -5%, army experience -10), or let two divisions go.
  3. At 18, the Reckoning: a third of the host goes home, or the host takes its pay from the land (stability -10%, one level of infrastructure damaged in every owned state it controls, compliance -10 in occupied states); either way the arrears are settled.
  Stabilo's texts speak of the League's war debt, Aenor's of the Golden Court's coffers, the Klungori Guard's of the farms below the pass.
- **Decisions:** Pay the Host (50, 3 months cleared, every 60 days); Settle the Veterans (25: two divisions go home, "Veterans on the Land" for a year, +0.1 monthly population and +5% stability, every 180 days); Disband the Host to Its Means (25, shown while the host is above its means: the excess leaves and the crisis ends); the Klungori Guard's Sell the Company (a neighbour at war and not its enemy buys the whole company for 50 of its political power: every division of the Guard passes to it, the Guard gains 100, and the crisis ends; the buyer hears of it in `zin_host.4`).
- **Divisions leaving** are drawn at random from the realm's divisions and destroyed with their men and arms (`random_country_division`, `destroy_unit`); no division of a realm is a known template to a trigger, so the engine cannot choose which. At least one division always stays.

**Hired companies** (Blackton, Luthuus, Ostoroth, Saopon, Stabilo):

- **The companies** are created on the first day, each in the state and province forces gave it and with its experience, under the company's own template and an id of its own (`create_unit id`; ids 7700 up, 100 to a realm). The order of battle keeps the template and none of the divisions, and gives back no manpower: a company created by an effect never takes it. Desertion, the turncoat and the dismissal delete a company by its id, because no trigger tells a division's template.
- **The contract** runs 12 months. While it runs, "Free Companies in Our Pay" costs 0.03 political power a day for each company and gives a hundredth of the companies' men as weekly manpower (they find their own recruits). When it lapses the modifier costs nothing and gives nothing.
- **Loyalty** (`zin_hire_loyalty`, 0 to 100, starting at 60) falls by 5 each month the contract has lapsed, and by 5 more while the realm's surrender progress is above 10%. Below 40: The Companies Demand Their Wages (`zin_host.11`: pay 50 and sign again, or refuse, -5). Below 25: Desertion (`.12`: the last company hired leaves; the rest gain 10). Below 10 and at war: The Turncoat (`.13`: the last company hired goes over to the enemy with the most divisions, which gets the template if it lacks it and the division at its capital, and hears of it in `.14`).
- **Decisions:** Renew the Contracts (50, once the contract has lapsed: a new term and +20 loyalty); Hire a Free Company (75, while the contract runs: one more company at the capital, at most two beyond the starting ones; Luthuus's seller Selbaaz and Saopon's seller Buldor gain 25 political power and +20 opinion of the buyer); Dismiss the Companies (every company leaves and the modifier goes).

- **AI** (`host.ai`, `companies.ai`, willingness weights): pay the host 20 from four months of arrears, 40 from six and 60 from twelve, halved while the political power in hand is under twice the cost; settle veterans at peace (25); cut the host to its means only at peace and from twelve months of arrears (60); the Klungori Guard sells the company when it can (30). Renew lapsed contracts (10, 50 more at war, 40 more below 50 loyalty), hire at war (15) and when losing (25 more), dismiss disloyal companies at peace (30). The events weigh their options as the data says. The weights went through the probability cycle of step 5 on 4 December 2026 (`docs/plans/forces_manpower/probability/README.md`).
- **Icons**: catalog pictures (`interface/zz_zin_host.gfx`): the categories `coin_chest` and `sword_shield`; the host's decisions `ledger_coins`, `farm_sowing`, `banner_laid_down`, `tribute_chest`; the companies' `scroll_sealed`, `handshake_oath`, `lone_sword`; the modifiers `war_drums`, `sword_shield`, `farm_sowing`. Event pictures: `beat_crowns_levies`, `beat_notbuton_garrison`, `beat_battles`, `beat_highest_bidder`, `beat_crowns_field`, `beat_knife_night`.
- **Tests**: `tools/content/host_crisis.test.mjs`; the build's flag-setter, event-guard, event-option, engine-form and iterator checks pass over the module's files.
- **Runtime checks for the next Linux run** (they cannot be settled from source): the companies exist on the second day with their ids (a save shows the divisions under each company template); `destroy_unit` inside `random_country_division` removes as many divisions as asked when called twice in one effect; `transfer_units_fraction` with `army_ratio = 1` passes the Klungori Guard's divisions whole.

### 7.4 Step 4: the spirits, the orders, the oath and the contingents (built)

`tools/content/modules/forces_spirits.mjs` builds them from the data's `spirits` section and from each realm's basis, overlays and order that `buildForces` exports (`realms`). Acceptance: the plan's sections 3.4 and 3.8, approved by the lead on 28 November 2026; the words and numbers below are this build's tuning.

- **The spirits** are given on the first day to every realm whose levy basis or overlay names one (106 realms; a realm with two, such as Goodin, a martial frontier with a sworn order, gets both):
  - "The Watch Never Sleeps" (martial frontier): defence in core land +10%, war support +5%, consumer goods +5%.
  - "The Ride" (steppe host): army speed +5%, supply consumption -10%; "The Ride: Restless at Home", stability -5%, holds while the realm is at peace.
  - "The Free Muster" (clan militia): defence in core land +15%, attack in core land +5%, training time -20%; "Far From Home", stability -20%, holds while the realm fights an offensive war.
  - "Oath of Peace" (peace-bound): stability +10%, war support -20%; "The Oath Defended", stability +30%, holds in a defensive war.
  - "Wardens of the Line" (garrison line): fort building speed +25% (`production_speed_bunker_factor`, generated by the engine for the building type), defence +5%.
  - "The Sworn Brethren" (sworn order): 10 men a week (fifty novices and pilgrims before the battalion scale), army experience gain +10%.
  - "The Book of Contracts" (sellswords): army experience gain +10%. A seller that keeps the Book (Selbaaz, Buldor) gains 15 political power whenever its company's contract is renewed, besides the 25 of a new hire (`zin_hire_renew`, `companies.renew.sellerGain`).
  - The conditional parts are dynamic modifiers whose `enable` is the condition and whose `remove_trigger` is the spirit's absence. The pictures are catalog pictures until the idea art lane draws each spirit's own.
- **The order's refusal** (`zin_forces.1`, from `on_declare_war` of the declarer): a sworn-order realm whose order has divisions at the start hears it when it declares a war, unless a refusal is already running. It pays 50 political power, or marches without the order: the order's divisions lose 25% of their organisation at once and every ten days after (six times in all, sixty days; the hidden `zin_forces.2`). The divisions are found by the order's template name (`damage_units template`), the only handle the engine gives: a division moved to another template, or a renamed template, escapes it. Six orders have divisions at the start: Dondor's Hearth-Bar Sworn, Erco's Fort-Captains, Melkgard's Oath-Companies, Noris's Gourd-Bearers, the Ronbo Watch and the Worshipdom's Pilgrims' Shield. The other nine sworn-order realms (Eldafaen, Goodin, Knorskar, the Lens, Naghkrum, Selbaaz, Sterrotumai, Talsel, Yavieth) have no field division to give the order, so they keep the Sworn Brethren but hear no refusal. The Gourd-Bearers' text is their own (`east_lands.md:293`).
- **The Oath of Peace and the laws:** Writ of Service, Every Hand to Arms and The Last Levy (`spirits.oath.laws`, the three highest of the ladder) are unavailable while a realm keeps the oath, unless it fights a defensive war (`modules/vanilla_removal.mjs` adds the clause to their `available`). **Break the Oath** (25): the spirit and its defended part end, stability -20%, and every neighbour takes "Broke Its Oath of Peace" (-30 opinion, decaying by 1 a month).
- **Summon the Contingent** (50, an overlord, aimed at a subject among Aenoro, Brakurg, Corogon, Dark Gate, Dolon, Drak, Khorvrath, Mostok, Nan and Nezer, while it is that overlord's subject): the subject gets "The Contingent Summoned" (conscription +1%, mobilisation speed +25%) for 180 days and 10% autonomy, and hears it (`zin_forces.3`). It cannot be summoned again while the spirit lasts.
- **AI** (`spirits.*.ai`, willingness weights): the order is paid 60 to 40; the oath is broken only in a defensive war with surrender progress above 20% (50); the contingent is summoned at war (40) and when losing (40 more). The probability tools confirmed these on the staged files (`docs/plans/forces_manpower/probability/README.md`, step 4 baseline).
- **Icons**: the category `banner_plain`; the decisions `chain_broken` and `war_drums`; the conditional modifiers the spirits' own pictures (`horse_cavalry`, `levy_muster`, `olive_branch`). Idea pictures: `beacon`, `horse_cavalry`, `levy_muster`, `olive_branch`, `fort_wall`, `order_great`, `ledger_coins`, `banner_league`. Event pictures: `beat_crowns_eastern_banners`, `beat_raise_host`.
- **Tests**: `tools/content/forces_spirits.test.mjs`; the build's flag-setter, event-guard, event-option, engine-form, iterator and decision-condition checks pass over the module's files.
- **Runtime checks for the next Linux run**: `damage_units` with a template and no location reaches the order's divisions wherever they stand (if it needs a location, the drain must loop the states the realm's divisions stand in); the conditional modifiers show only while their condition holds.

## 8. Limits of the evidence

- Many figures are secondhand: from reviews, chapters and summaries that cite Lynn, Parker, Duffy, Wilson, Brewer, Ingrao and May, whose books were not read in this round.
- No academic source states a universal "1% in peace" rule; the nearest is Amersfoort's 1 to 1.5%.
- The 15% ceiling of Every Hand to Arms is a judgement, not a sourced figure.
- There are no verified figures for France in the Hundred Years' War, the Holy Roman Empire, the English trained bands, Cossack hosts, the arrière-ban, the French garrison share or Tyrol's population about 1500.
- The world's peoples differ from men. Each people's recruitable factor (`modules/peoples.mjs`) scales its pool: elves -35%, giants -50%, orcs +25%. These are the peoples lane's design, not historical figures.
