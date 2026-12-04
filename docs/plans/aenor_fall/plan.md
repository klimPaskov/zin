# Aenor's fall and the two uniters (plan, proposed)

**Status:** proposed, 14 November 2026, for `docs/plans/aenor_fall/plan.md`. It follows K138 to K141. Nothing here is canon until the owner answers section J, and the lead records those answers as K rows. **Disposition:** queued for the owner's answers. Tranche T1 can be built before then, because it works on today's start map.

**Verdict:** expansion is needed.
- Aenor's mechanic today is about a death in 1750 and a four-camp succession (`docs/specs/04_mechanics/aenor_court_and_succession.md` §5 to §7). The new canon is a slow, many-sided fall that Aurevan steers, then a race between two uniters.
- **Reused:** Oath loyalty, the camps, the civil-war rules, the Lost Cause, footholds and the veil, Regard, the Following, the hunt, the Host of Einar, and the faith spirits.
- **Added:** one Aenor value (the Gilt), one allegiance per realm of men, one Worshipdom cosmetic realm (the Kingdom of Light), and one moot chain.
- **Not added:**
  - no new scripted GUI;
  - no new world or monthly pulse;
  - no per-state fall mechanic;
  - no second hunt system (the hunt is built: `docs/plans/einar_watch/k138_hunters.md`);
  - no new watch breadth (the K133 addendum, line 18, says the next watch pass is a closure);
  - no grudge wars between peoples other than men;
  - no text that treats "spirits" as a kind of being men know of (K119, K141).

## Evidence (canon, data, MCP)

- **Canon:**
  - K138 to K141 in `docs/specs/INTEGRATION_DECISIONS.md`, lines 316 to 319.
  - The owner's words in `docs/lore/vault/Sources/Owner lore 2026-11-14 - The fall and uniting of Aenor.md`, lines 15, 19, 23, 30 to 32 and 51 to 55.
  - Union of realms of men: K123 (line 301). Puppets and Aenoro: K120 (line 298), K122 (line 300), K128 (line 306).
- **Start as committed:**
  - `history/countries/AEN - Aenor.txt` lines 132 to 219 make 22 countries chartered dominions (`zin_autonomy_chartered_dominion`): SEL, KIN, KON, HNH, KLU, HER, NOL, KIL, SFT, FRE, PAZ, ORH, KUN, CRG, BEK, TLS, SUL, ARO, LEI, IFO, ERO, PRL. Lines 220 to 242 put them in `zin_faction_concord`.
  - AEN owns 87 states, 321 provinces (K128 commit b6f1b1537).
  - `mech_aenor.json` lines 15 to 30 list only 14 of the 22 dominions.
- **Faiths:**
  - Each realm's faith is a national spirit `zin_faith_<id>` (`common/ideas/zin_cultures.txt`; `zin_faith_deliverer` at line 678, `zin_faith_pass_vigil` at line 722).
  - Roster faiths: `deliverer` for AEN, WOR, SFT, FRE, PAZ, ARO, LEI, ERO; the Twelve with a favoured god for Pass Vigil (KIN, KLU, IFO), Lamp and Furrow (HER, NOL, PRL), Isle Tide (ORH), Strait Litany (FOT, LER), Hearth-Iron (DND); faiths outside the Twelve for Green Lords (SEL), Horse-Oath (KON, HNH), Old Knots (CUR, BLO), the Cairn faith (HIR).
- **Realm histories** (`tools/content/data/world/history/middle_lands.json`, by country and divergence id):
  - Noleksun: `the_eight_towns_secede`.
  - Konori and Hunhun: the remount contract of 4A 1663.
  - Freshon and Pazoma: the Golden Charter tolls.
  - Klungori Guard and Noleksun: the pilgrim fee.
  - Selen: the Roll Quarrel, and the Moot Tree oak at Hifeco.
  - Kunhrim: `iron_withheld`. Kingson: `the_gate_closed`.
  - Cursed Lands: `the_veiled_and_the_heir` and `the_veiled_and_the_south`.
- **MCP (read-only, this pass):**
  - `hoi4.focus_inspect zin_aenor` (revision f15206cad7c86e24): 140 focuses, nothing blocking. Layout verdict "review" because of S9, merged connector bars at 5.03 per 100 links.
  - `hoi4.focus_inspect zin_worshipdom`: 116 focuses, verdict "pass", 16 focuses with no icon.
  - `hoi4.event_inspect` trace downstream from `zin_aenor.200`: 23 events, one design warning (option a has no visible effect; `events/zin_aenor_story.txt` line 637).
  - `hoi4.map_inspect` lookup: map revision 3673945d778a8945.
  - Not run: focus renders and probability baselines. Every weighted surface below is new and goes to `hoi4_ai_probability_auditor` with the scenarios in H.
- **Engine:**
  - `start_civil_war` [docs]: effects documentation lines 8030 to 8062.
  - `release_puppet` uses only states the releaser owns [docs]: lines 5791 to 5799.
  - `transfer_units_fraction` [docs]: lines 8348 to 8382.
  - Release, autonomy and faction notes: `.claude/skills/hoi4-diplomacy-war/SKILL.md` lines 104 to 107, 190 to 193 and 316. `on_join_faction` does not fire on `add_to_faction`.
  - `original_tag` includes dynamic countries: `hoi4_wiki/triggers.md` line 807.
  - 75 dynamic tags: `common/country_tags/zz_zin_dynamic_countries.txt`.

## A. The fall, as a playable sequence

### The start map: what "whole" means

The owner chose "Whole, and it breaks in play" (Sources, line 30). The lead's K138 note reads this as overriding K128's puppets. The recommended reading has three rings. Ring B needs a map preview, because it reverses K122's "Keep as puppets" for three realms.

| Ring | Realms (tag, states today) | Start (recommended) | Released in play |
| --- | --- | --- | --- |
| A, crown lands | AEN's own 87 states and their member cultures | Aenor | Breaks only through the two claimant risings (B) |
| B, member realms | Leimon LEI 6, Arcedor ARO 8, Infous IFO 4, Eronola ERO 18, Perlona PRL 5 (roster rows with no government note or story role) | **Inside Aenor**: owner and controller AEN; member core and AEN core; member culture | `release_puppet` ("Crowns for Calm"), then free at a crack; Arcedor is freed at once by the Pretender |
| C, Oath dominions | Men: SEL, KIN, KON, HNH, KLU, HER, NOL, SFT, FRE, PAZ. Other peoples: KIL, KUN, BEK, TLS, SUL. Crown land: ORH (K120). West: CRG (K101) | Chartered dominions, as today | Free at a crack (`zin_aenor_secede_dominion`); Aenoro follows whoever holds Parim |
| Outside | Hirolon, Fotan, Cursed Lands, Bloody Forest, Olodor, Dunelaeth, the Stayed Houses | Sovereign | Stakes (G) |

Map lane changes, made only after the owner sees a preview (`hoi4.map_inspect` owner and cores layers, then a declarative `hoi4.map_rewrite`):
- ring B states: `owner = AEN`, controller AEN, member core kept, AEN core added;
- remove the five `set_autonomy` blocks and the matching `add_to_faction` lines from AEN's history;
- merge the five members' orders of battle into AEN's, recording each division's home state;
- update the roster's `overlord` rows;
- re-run the population spread.

The member tags' history still runs at start, so their characters and politics survive until they are released.

### The Gilt and the cracks

**The Gilt** (working label; `zin_fall_gilt`, Aenor, 0 to 100, starts at 80) is the illusion: gold, feasts and the priests making a hollow union look whole. A **crack** is the opportunity at which held realms may leave.

- **Hold rule:** a realm of men in ring B or C is held while `zin_concord_loyalty` + Gilt × `hold_ratio` (0.5) ≥ `hold_line` (50). At Gilt 80, only loyalty below 10 breaks; at 40, below 30; at 0, below 50.
- **A crack resolves at once, in the event that caused it.** At most `breaks_per_crack` (2) realms leave, lowest loyalty first, and neighbours of the cracking realm count double. A human member chooses in an event that lists the non-committal option first (E2).
- **Cracks and their Gilt cost:**
  - tribute or a levy refused (`zin_aenor.103`): −5;
  - the crown declines to defend a member in a grudge: −10;
  - a member breaks: −5 each;
  - Aenor loses a state or a war: −10;
  - a Lamp rising: −10;
  - Einar's warning heeded inside the Oath: −5;
  - the War of the Last Crowns opens: −25, and every held realm checks;
  - the Return: −15.
- **What raises the Gilt:**
  - Golden Court spending (costs gold and raises corruption);
  - Temple Favour above 60: +0.5 a month;
  - "Crowns for Calm": +10 for each crown granted.
- **What lowers it:** Gilded Rot, −1 a month.
- **Where it ticks:** inside the existing pulse `zin_aenor.2`, for the original Aenor only.

### Stages and the historical schedule

All dates are proposed, at standard pace, and scaled by `zin_story_pace`. Each break is a beat with a target date and a latest date, on the `docs/design/alternate_history.json` pattern; under the HISTORICAL rule the latest date forces it.

| Stage (working) | Target | What happens and why | Map |
| --- | --- | --- | --- |
| I, The Gilded Year | 1748.3.1 to 1749.3 | Peace (beat B01). The priests' counsel (`zin_aenor.20`, given fall options) raises tribute and sells charters. No break before 1749.3.1 | Whole |
| II, The Hollow Oath | 1749.9 | Noleksun's tax-farmers: the eight towns withdraw their three seats | NOL free; the Free Dominions faction is founded |
| III, Crowns for Calm | 1750.3 to 1751.6 | On the counsel of the Houses, the King grants crowns to Leimon, Infous, Perlona, then Eronola, thinking they stay his. Aurevan wants many small crowns, each easier to bring to the Lamp | Four puppets held by the Gilt |
| IV, The Breaking | 1751.4 to 1752.9 | Konori, paid in titles, breaks and raids Hunhun's downs; the feasting King will not defend Hunhun, so Hunhun leaves (1751.5). The Roll Quarrel frees Selen (1751.10). The pilgrim-fee war: the Klungori Guard, undefended, keeps the South Pass for itself (1752.3). Pazoma's presses break free, and the crown fights the lake-road toll war for its debtor Freshon (1752.9) | Six realms free |
| V, Every Lord His Own | 1752.8 to 1754.3 | **The Pretender:** Prince Eronel of Arcedor (spec lore table, line 36) claims Parim, and Arcedor is released free with a war goal on Parim. **The Marcher Captains**, unpaid, take the march states (1753.3). The Houses feed the temple towns; Leimon pledges to the Lamp (1753.9) | AEN holds about 55% of its start land |
| Einar's landfall | 1754.4.3 (K134 itinerary, row 14) | "Much has scattered, most are puppets held by illusion" | 6 to 7 held, 7 free, 3 wars |
| VI, The Great Crack | 1755.4.1 (beat B18) | The War of the Last Crowns opens. Herez breaks unless it was heard; Kingson closes the gate | Most of the rest go |
| The Harvest | 1755.5 (Q1, option A) | Aurevan's turn (C) | — |

### The Golden King (Aenor's player)

| Way (working) | Tools | Cost | Why Aenor stays weak |
| --- | --- | --- | --- |
| **Hold by Gold**: the illusion | Feasts, triumphs and Golden Charters raise the Gilt | Corruption, `zin_aenor_gold`, Temple Favour rises | The Gilt shatters at the Great Crack, and the priests make the court kneel at the Harvest |
| **Hold by Law**: reform | Free Charters, Honest Ledgers and the Oath Moot raise real loyalty | Political power, tribute; the Court camp sulks; needs `zin_aenor_council_faltering` | Realms that have broken never return to this King, only to the Heir or the Lamp |
| **Hold by Iron**: force | `zin_aenor_restore_charter` wars, garrisons, the Golden Guard | Manpower; every loss is a crack; Gathering Dark rises with each war ("every death feeds him", Sources line 29) | Each war spreads grudges |

While he lives, the spirit *A Vain King* (working; K139) doubles the cost of reform and halves the cost of spectacle. Reform therefore needs the plot exposed (the King Endures). The union bonus of section C belongs only to the uniters.

**AI:**
- Historical: Hold by Gold, granting crowns on the schedule; never the King's Health decisions (spec §5).
- Otherwise: Hold by Law when the Lost Cause is 40 or more and Temple Favour is 50 or less; Hold by Iron only against a claimant holding Aenor-cored states.
- At most one force war at a time.

### Engine means and limits

- **Releases:** `release_puppet` [docs], then `set_autonomy` with `end_wars` and `end_civil_wars` written out explicitly. The released realm's sons go home with `transfer_units_fraction` [docs], with `army_ratio` set to its share of AEN's population. A realm with occupied states waits for the next crack.
- **Dynamic countries:** at most two from AEN, the Marcher Captains and the Gilded Remnant (`start_civil_war`, existing rules in spec §7). The existing limit of three breakaways stays. Each carries `zin_fall_claimant`, so original-tag scripts skip it.
- **War and country caps:** at most `max_grudge_wars` (2) at a time; a grudge war ends in white peace after `grudge_war_days` (365) unless someone capitulates; at most `max_new_per_year` (4) new countries a year.

## B. The many-sided civil war

Every realm of men in the Middle Lands has one allegiance, shown as one national spirit (working labels). The decision category *The Scattered Crowns* (working) shows the count on each side and the realm's moves. It is the one place a player of any realm reads the war.

| Allegiance | Who | How a realm enters | How it leaves |
| --- | --- | --- | --- |
| **Crown** | Held members and Aenor | At start; *Letters to the Free Dominions* (`zin_aenor.110`); restored by force | A crack under the hold rule |
| **Unsworn** | Breakaways and grudge realms | A break; joins `zin_faction_free_dominions` | To the Lamp, the Heir, or restored by force |
| **Claimant** | The Pretender (Arcedor and Eronel) and the Marcher Captains | Their rising, with a war goal on Parim | Win Parim and become the Aenor realm (`zin_aenor.230`), capitulate, or swear at the moot |
| **Lamp** | The Deliverer's faithful | *Offer the Lamp* accepted (C); only pledged before the Harvest, a subject after it | The veil falls and Einar's Regard reaches 50 or more: "the lamps go out" (Lamp to Heir) |
| **Heir** | Einar's cause | *Promise Him Spears* (K133 addendum B, line 112); heeded warnings; the moot | Einar lost: the Banner Without a King (watch spec, line 252), or the Lamp |

**The temples as a reason to choose (K141).** The Twelve really answer prayer: small, real answers to each god's need. They answer weakly in this age, prayers for strength most of all, because Glernaen's might lies in Glo. The Deliverer's powers are just as real: bread, cures and the Necklace's graces. His creed calls the Twelve false. That makes the choice of side a matter of faith as well as loyalty:

- **Temple realms of the Twelve:** Pass Vigil (Kingson, Klungori, Infous), Lamp and Furrow (Herez, Noleksun, Perlona), Isle Tide (Aenoro) and the Strait Litany (Fotan).
  - Kneeling would close temples whose gods still answer, so the Lamp weighs −20 for them.
  - Their priests lean to whoever keeps the temples open.
- **The lake realms of the Deliverer** (Freshon, Pazoma, Safeton, Arcedor, Leimon, Eronola and Aenor's own temple towns): the Houses have half-won already, so the Lamp weighs +15.
- **Realms whose prayers went weakly answered:** a realm at war or starving is where the Houses' real bread wins converts, +10 while that holds.
- **Faiths outside the Twelve** (Selen's Green Lords, the Horse-Oath riders, the Old Knots, Hirolon's cairns): the creed condemns them too, so the Lamp weighs −10. They defend their own law.

**Grudge wars** are fought only between two realms of men that are both outside the Crown.
- **Stakes:** the realm rivalries and the fourteen disputed states of K128 (commit b6f1b1537).
- **Historical:** Konori against Hunhun; Noleksun against the Klungori Guard; Pazoma against Freshon and the crown.
- **Possible:** Safeton against Freshon; Selen against the Bloody Forest. The second does not start if the dead have come (`the_redbark_and_the_rangers`).

**The Lost Cause and the old line.** When the Captains rise, one event lets the Lost Cause choose:
- stay with the crown (strength −10);
- ride with the Captains;
- hold its forts for Aen's line (`zin_lost_cause_old_line`, which opens *Proof of Blood*). At the Return it goes straight to Einar as band 8 (K133 addendum B, line 110).

## C. Two uniters

### Einar: trust, the sword, and one moot

The journey spec (lines 364 to 369) asks for exactly this.

- **Trust, realm by realm (1754 to 1757).** Realms that heeded him, promised spears or hosted him while their Regard was good join the Heir side; `.94` already reads the sworn realms and the envoys. His deeds in the Middle Lands raise Regard where he walks.
- **The sword.** The Host gets the war goal *By the Sword* (working) against three kinds of realm:
  - a Claimant that refuses the moot;
  - a Lamp realm holding Aenor-cored states;
  - a grudge winner that took a sworn crown's land.
  
  A won war makes the beaten realm a member under a Free Charter (puppet, `zin_autonomy_chartered_dominion`), never an annexation. Each sword war costs −10 Regard with the target's neighbours and raises Gathering Dark.
- **The great moot** (working: *The Oak Oath*), 60 days after `zin_einar_returned` (historical 1757.5.1), at the Moot Tree oak at Hifeco (Q3).
  - **Invited:** every realm of men in the Middle Lands not at war with the Host and not a Kingdom of Light subject. The Cursed Lands and the Bloody Forest are invited for the first time since Aen (`the_veiled_and_the_heir`). Hirolon, Lerendor and the elves come as witnesses.
  - **Sworn:**
    - each crown keeps its crown, its law and its temples (temples the Lamp closed reopen);
    - one host against the dead and Volgan;
    - one king, crowned at Parim when Parim is free;
    - no realm is made a subject against its will (Possible Endings, line 13).
  - **Swearing** joins `zin_faction_lost_cause`, sets `zin_oak_oath_sworn`, and at the coronation (`zin_aenor.402`) the realm rejoins with a Free Charter.
  - **Sending witnesses** joins the faction only.
  - **Refusing** keeps the realm free and costs it Regard. It becomes a sword target only if it attacks a sworn crown or kneels to the Lamp.
  - **The union's strength:** the spirit *The Crowns Together* (working) gives +3% army defence and +2% attack for each sworn crown, up to 12 crowns. The auditor tunes these numbers.
- **Restored Aenor** is the crowning realm of spec §8 (lines 390 to 405), with the sworn crowns as its chartered members.

### Aurevan: the Kingdom of Light

**The creed (K139 to K141).** There is one god, who works through Aurevan, the chosen one. The Twelve are false. His religion promises the glory of the First Men, and order and plenty. Public text never calls him a god and never names Afrit before the reveal (Afrit spec, lines 249 to 258).

**The promises.** These are Hidden Council decisions. Their aim is secret; their public face is real help. Each raises `zin_footholds`:
- **Bread of the Houses** (Plenty): relief for a realm at war or in famine. The realm's loyalty to its overlord falls by 5.
- **The Peace of the Lamp** (Order): an imposed white peace in a grudge war. Both sides gain +1 footholds; the veil drops by 3.
- **Blood of the First Men** (Glory): the priests tell a realm that the First Men's glory returns to those who kneel. The realm gains war support. This works best on realms proud of Aen's banners, such as Hunhun, the claimants and the lake crowns.

**Miracles and pacts** reuse *Draw on the Necklace* and the hunter kinds.

**Kneeling.** *Offer the Lamp* is open where footholds are 4 or more (3 or more after a kept promise).
- **Chance:** 20 × footholds − 40, then the temple weights of section B, +10 for a hollow Crown, −20 for a Wild government, −0.5 × Einar's Regard; clamped to 5 to 95, and audited.
- **On acceptance, *The Temples Turned* (working):** the realm's `zin_faith_<id>` spirit is swapped for the Deliverer's. Stability falls more where the old faith was of the Twelve. A later turn to the Heir swaps it back.
- **Historical kneelers:** Leimon, Eronola, Freshon and the temple towns.
- **Never kneel on the historical path:** Selen, Kingson, Hirolon and the Orran realms.

**The Harvest** (historical 1755.5, Q1 option A) needs fall stage V or later, plus either the War or Einar's warnings heeded in three or more Middle Lands realms.
1. The Golden King dies at the feast, reusing the existing death text and effect.
2. The Worshipdom takes the cosmetic tag `zin_kingdom_of_light`.
3. If Aenor's Temple Favour is 50 or more, the court kneels:
   - any camp with 30 or more support rises first as the Gilded Remnant;
   - Aenor is annexed (`annex_country`, `transfer_troops = yes`);
   - the capital moves to Parim and the old temples of Parim are turned.
4. Otherwise the Kingdom is proclaimed from Lenlakron, and Aenor stands as the rump.
5. Every pledged realm becomes a subject (`zin_autonomy_sworn_realm`).

**Identity** (working labels):
- the name is canon; the adjective is "Lightsworn";
- the ideology is Light (`zin_light_sanctuary`) until the reveal, then Shadow (`zin_shadow_worship`);
- Aurevan's title is the Chosen of the One God;
- it gets a new flag sign (Q6) and its own party name.

**The East and the return.** At the flight (beat B25, 1756.3), the Kingdom releases Aenor from its Middle Lands states under the Captains' Regency (`zin_aenor.300`). The eastern kings kneel to the Kingdom of Light (Q4). At the return in 1758 it claims all Aoaz, K140's aim of one realm over the world.

### What each union is worth against Volgan and the dead

- **Scattered realms** meet Volgan's march (beat B23) and Zol's dead (beat B24) one at a time and fall, and every death feeds Zol.
- **Both unions** stack levies on one front under one command.
- **The Kingdom of Light** brings its sworn realms' manpower and the Necklace's graces (×1.5 in Parim). It can beat Volgan's mortal hosts. But it has no Glo (Afrit spec rule O3), only holds the dead, and closes the temples of gods who still answer.
- **Einar's union** brings The Crowns Together, the Following's divisions and the wave of Glo. The Twelve's rare great miracle, given when the world itself is at stake (K141), restores the bearer of Glo (built, `.98`). Only his union ends the dead. That is why united free men win.

## D. The flexible campaign

| Outcome | How it is reached | Map around 1758 | Ending |
| --- | --- | --- | --- |
| **Einar unites all (historical)** | Fall 1749.9 to 1754; Harvest 1755.5; flight 1756.3; moot 1757.5 with two thirds sworn; Volgan's body destroyed 1757.8; palace 1759 | Restored Aenor with chartered crowns; the Kingdom of Light pushed back to the Zilin valleys and the East | The Lost Cause, coronation 1760.3.1 (beat B42) |
| **Aurevan unites all** | Harvest succeeds and two thirds kneel; Einar dead or lost, or the moot gets fewer than 3 crowns | The Kingdom of Light over the Middle Lands and the East; old temples closed | The Ashen Throne (kneelers count toward its "12 deep footholds") |
| **Each unites a part** | The Kingdom of Light holds 3 or more realms of men and the moot holds 3 or more crowns | Two blocs: the Lamp War | Decided by war and the palace; neither by 1762 means The Age Unfinished |
| **The Golden King holds a rump** | The King Endures, or the Harvest fails at Parim | Aenor rump among free realms | The Golden Court Endures if Parim is held in 1762; otherwise usually Children of Volgan or the Western Crown |
| **Nobody unites** | The Worshipdom is destroyed or the Harvest never ripens, and Einar is lost | Scattered realms | Children of Volgan, the Western Crown or The Age Unfinished |

## E. Focus trees and mechanic

**Aenor tree** (`docs/design/focus/aenor.json`, branches A to N, `docs/specs/05_focus_trees/major/aenor.md`):

| Route | Built today | Change | Lock and payoff | AI |
| --- | --- | --- | --- | --- |
| **Hold by Gold** | A | Rewards raise the Gilt; *Golden Jubilee* becomes a surge of the Gilt | Excludes Hold by Law | Historical |
| **Hold by Law** | C, J | C keeps the charters; J becomes the league route | Needs Temple Favour 50 or less; held realms never break | Off the historical path |
| **Hold by Iron** | F | Restore by Force moves here | Every war is a crack | Defensive only |
| **The King Endures** | G | Stays; the only way the King lives past the Harvest | Plot exposed; the Harvest fails at Parim | Dynamic rule only |
| **The Lost Cause** | D | Adds the old-line choice; *Proof of Blood* leads to the Heir | Feeds band 8 | Historical: the frontier branch |
| **Kneel to the Deliverer** | E, I | E leads into *One Faith, One Realm* and the turning of Parim's temples. **I is removed** and moves to the Worshipdom | Ends Aenor as the Kingdom's land | Historical through the Harvest |
| **Join Einar** | K, L | K becomes *Call the Heir* (the rump or the Captains' Regency swears at the moot); L stays | Becomes a crowning-realm candidate | When Regard is 50 or more |
| **Claimants** | H | The claimant branch for dynamic breakaways that use the Aenor tree by original tag | War on Parim | As breakaways |
| **War and end** | M, N | Unchanged | — | — |

The Thirty Days camp decisions and the Faithful rising as an Aenor civil war (spec §6 and §7) are removed. The four camp variables stay as the support of each side in the crown lands.

**Worshipdom tree:**
- Branches A to F stay. Branch D gains counsel levers. Branch C gains *Wake an Old Quarrel*. Branch B gains *Bread of the Houses*.
- Branch G (the Crowned Deliverer) becomes **The Kingdom of Light**: the Harvest, the promises, *Offer the Lamp*, *The Temples Turned*, Parim.
- Branch H becomes *The Light in the East*, inside G.
- Branch K becomes **The Golden Puppet**: the King kneels and lives on as the Kingdom's viceroy.
- Branches U and I stay.
- The 16 missing icons are filled.

**Member trees:**
- `shared_concord_dominions` takes LEI, IFO, ERO and PRL as data rows.
- That tree and the regional trees (Selen, Kingson, Konori, Hunhun, Herez, Noleksun, Asgard, Corogon) get one block, *The Gilt Wears Thin* (working), opened at stage II. It has four mutually exclusive anchors: Stay Sworn, Break the Oath, Under the Lamp and For the Heir. Each anchor's reward follows the realm's faith: temple realms that keep the Twelve gain stability; a realm that turns pays for the closed temples.
- Arcedor gets the Pretender block (Eronel).
- Trees of other peoples get no block; those peoples act through the decision category.

## F. Afrit's side

- **Levers unseen:**
  - the Seat of Seals counsels the King through the Chancellor (`zin_aenor.20`, with fall options: tribute, a Golden Charter, a triumph, Crowns for Calm);
  - the Houses replace the crown's bread;
  - the Seat of Whispers wakes old quarrels (*Wake an Old Quarrel*: grudge heat +1, veil −2, exposure if it fails).
- **The Worshipdom player** times the Harvest. Too early and the Gilt still holds. Too late and the moot has gathered. They also choose where to offer the Lamp and which temples to turn, and they fund the hunt.
- **The demons know (K139); proposed as *Two Names* (Q7).** Afrit holds Ulgoch's pact-name and the Nether holds his, so both stay silent.
  - Sending pact creatures adds to `zin_afrit_pact_debt` with the Nether (NET).
  - Above `pact_debt_line`, the Nether demands a price: an artifact's attunement or political power. Refusing costs the veil 20.
  - Speaking Ulgoch's name once halts one demon host, but frees the Nether to speak: the veil falls to 0 within 90 days.
- **The hunt** (built) keeps its rules. After the Harvest, its "faithful" and "bought lords" encounters name realms of the Lamp and the Crown on his road. After the Return, the Lamp War takes its place.

## G. What each realm sees and can do

| Realm | Sees | Can do |
| --- | --- | --- |
| A small member (for example Perlona) | Its loyalty, the Gilt, its allegiance, the side counts, its temples | Stay, ask for a crown, break at a crack, press a grudge, kneel (its Lamp and Furrow temples close), promise spears, swear or refuse at the moot |
| Kingson | Its gate's tolls, which every side wants; Pass Vigil temples | Hold the gate for the crown, or close it at the Great Crack; witness or swear |
| Hirolon | Free giants beside a falling union | Shelter refugees, take a disputed state, witness; never kneels |
| Selen | Taxes, Luisa, the stranger; the Green Lords | Break in 1751, host Einar and the moot, lead the Heir side |
| Lerendor | The strait treaty weakening (beat B19); Strait Litany temples | Take Fotan's strait; ally of the Lost Cause, not a member |
| Dondor | The Lamp's "order" offered against Goldoroth; Hearth-Iron temples | Accept or refuse the Lamp's aid (footholds 2); witness the moot |
| The elves (Magical Forest, Dunelaeth, the Stayed Houses) | Raiders and refugees at their edges; a creed that calls every god but its own false | Close the Wall roads, raise Einar's Regard, close the Houses |
| Volgan's side and Zol | Opportunity; deaths that feed Zol | Volgan funds claimants, buys lords, opens the Cursed downs (`the_veiled_and_the_south`); every grudge war raises Gathering Dark |

## H. State and engine plan

- **Variables:**
  - `zin_fall_gilt` (Aenor);
  - `zin_fall_stage` (global, 0 to 6);
  - `zin_fall_side` (each realm of men: 1 Crown, 2 Unsworn, 3 Claimant, 4 Lamp, 5 Heir);
  - `zin_fall_grudge_heat_<pair>` (only the pairs in the data);
  - `global.zin_light_kneelers`, `global.zin_oak_sworn`;
  - `zin_afrit_pact_debt`.
- **Flags:** `zin_fall_begun`, `zin_fall_claimant`, `zin_lamp_pledged`, `zin_temples_turned` (with the old faith id kept in `zin_fall_old_faith`), `zin_kingdom_of_light`, `zin_fall_harvest_done`, `zin_oak_oath_sworn`, `zin_oak_oath_refused`, `zin_lost_cause_old_line`.
- **Hooks** (no new pulse and no iteration over every country):
  - the Gilt and the stage tick in `zin_aenor.2`;
  - cracks run in the events that cause them;
  - kneel offers and the Harvest check run in the Worshipdom's existing council month;
  - the moot starts from the journey's `.90`;
  - all releases go through one effect, `zin_fall_release_member`, which also sets allegiance and faction.
  - The existing `on_monthly` with a limit (`common/on_actions/zin_aenor_court.txt` lines 9 to 16) is already checked for every country by the engine. Do not add more.
- **Constants:** `common/script_constants/zin_aenor_fall.txt`. **Events:** new namespace `zin_fall`, owned by `mech_aenor.mjs`.
- **Weighted logic for `hoi4_ai_probability_auditor`:** baseline, then patch, then `analysis: "compare"`.
  - **Surfaces:** the way-to-hold weights; members' side choices at a crack; the kneel chance with its temple terms; grudge-war declarations; the moot answer; the Worshipdom's timing of promises and the Harvest.
  - **S1, historical observer:** the schedule in A within ±90 days; no break before 1749.3.1.
  - **S2, reforming King:** 4 or more fewer breaks by 1754.
  - **S3, aggressive human Worshipdom:** 6 or more kneelers by 1756; Selen, Kingson and Hirolon never kneel.
  - **S4, Einar lost in 1756:** at most half the crowns of S1 at the moot.
  - **Ordering checks:** the kneel chance rises with footholds and falls with Twelve-temple faith; the moot answer rises with Regard.

## I. Tranches and acceptance

All acceptance runs are isolated Linux runs, owned by the parent.

1. **T1, the fall on today's map, historical path first.**
   - Files: `tools/content/data/mech_aenor.json` (fall block, plus the 8 missing dominion rows), `tools/content/modules/mech_aenor.mjs`, `lib/mech_aenor_story.mjs`, the constants file, ideas, decisions, localisation, alternate-history beats.
   - Accept: the S1 observer at 1754.4.3 has 5 or more realms free and 4 or more held puppets, never more than 3 wars at once, and no break before 1749.3.1.
   - Accept: Hold by Gold keeps the Gilt at 60 or more in 1752 and keeps every Restless member until the next crack.
   - Accept: allegiances survive save and reload.
2. **T2, the map fold (after Q2 and a preview).**
   - Files: states, the AEN and member histories, orders of battle, roster.
   - Accept: the five tags do not exist at start but have their cores; each release gives contiguous land and its levy; the `hoi4.map_inspect` cores layer is clean.
3. **T3, the many-sided war.**
   - Files: same module; grudge-pair rows.
   - Accept: grudge wars end within 365 days.
   - Accept: the Pretender and the Captains rise, with 2 or fewer dynamic breakaways from Aenor.
   - Accept: the old-line choice feeds band 8.
4. **T4, the Harvest and the Kingdom of Light.**
   - Files: `mech_afrit.mjs`, `docs/design/focus/worshipdom.json`, the Afrit spec, the cosmetic tag, the flag, the faith swap.
   - Accept: at 1755.5 the Kingdom of Light exists with capital Parim, 3 or more kneelers and their temples turned, and no text before the reveal names Afrit.
   - Accept: the flight releases Aenor under the Captains' Regency.
   - Accept: with the plot exposed, the Kingdom is proclaimed from Lenlakron and the Aenor rump stands.
5. **T5, Einar's uniting.**
   - Files: `mech_einar.mjs` (the moot after `.90`), `zin_aenor.402`, the faction rule.
   - Accept: the moot at 1757.5 has two thirds or more sworn, and turned temples reopen in the sworn realms.
   - Accept: the coronation seats the sworn crowns.
   - Accept: with 3 or more forced kneelers, the Lamp War starts.
6. **T6, the trees.**
   - Files: `aenor.json`, `worshipdom.json`, `shared_concord_dominions.json`, eight regional jsons.
   - Accept: `hoi4.focus_inspect`, render and compare show nothing blocking and a pass or review verdict.
   - Accept: `completedFocusIds` scenarios reach every route's payoff.
7. **T7, endings, documents, vault fixes (lore lane), art and achievements.**
   - Art:
     - the Kingdom of Light's flag, in three sizes;
     - five allegiance icons;
     - category art;
     - event pictures: the Gilt cracking, Crowns for Calm, the Pretender, the Captains, the Temples Turned, the Lamp War;
     - two super-event candidates, the Harvest and the Oak Oath, under `hoi4-super-events`;
     - about 20 focus icons.
   - Achievements (working labels, 64×64 icons):
     - *The Gilt Holds*: every ring B member kept until 1756 without the Lamp.
     - *One Oak, Many Crowns*: 12 crowns sworn, none of them by the sword.
     - *Lamp Over the Lake*: the Kingdom of Light holds every realm of men in the Middle Lands by 1758.
     - *Remount Paid*: Konori wins its grudge war, then swears.
     - *The Prince Who Waited*: Arcedor takes Parim and refuses the Lamp.

**Writing direction:**
- tell the fall through empty seats at feasts, unpaid riders, bells, printing presses and shuttered temples;
- never label something a "warning";
- public text never calls Aurevan a god;
- no text speaks of spirits as a kind of being men know of (K119, K141).

## J. Open questions for the owner

1. **The Golden King's death and Aurevan's crown.**
   - A (recommended): he reigns through the fall; Aurevan has him killed at the Harvest (1755.5) and founds the Kingdom of Light without taking Aenor's crown.
   - B: the 1750 death stays, and the Kingdom of Light is proclaimed then.
   - C: no murder on the historical path; he kneels and lives as the Kingdom's viceroy.
2. **The start map.**
   - A (recommended): fold the five member realms into Aenor. This reverses K122 for three of them.
   - B: option A plus Freshon, Pazoma and Safeton.
   - C: keep the K128 start, where "whole" means no realm has broken yet.
3. **The great moot.**
   - A (recommended): the Moot Tree oak at Hifeco.
   - B: Hunhun's downs at the Gathering.
   - C: the field before Parim.
   - D: Parim, once retaken.
4. **The Kingdom of Light and the King of the East.**
   - A (recommended): one realm; the eastern kings kneel to it.
   - B: keep the "Dominion of the East" separate.
5. **Peoples other than men in Einar's union** (Kilinti, Kunhrim, Brekund, Talsel, Sulbael).
   - A (recommended): allies in the Lost Cause.
   - B: chartered members like the realms of men.
6. **The Kingdom of Light's flag sign.**
   - A (recommended): the Unshaded Lamp, one white flame in a gold ring on white.
   - B: a sun-disc over a bowed crown.
   - C: a single eye of light.
7. **The demons' knowledge in play.**
   - A (recommended): Two Names, mutual silence.
   - B: the Nether sells the name to Volgan.
   - C: lore only.

**Conflicts found:**
1. **Aurevan called a god.** Vault `Afrit.md` lines 9 and 34, `Aurevan the Deliverer.md` line 11, `Canon Policy.md` line 36, `Middle Lands and Aenor.md` line 51, and the `zin_afrit.21` text (Afrit spec, line 332) all call him a New God or "New God of Men". This is against K140.
2. **The 1750 murder and crowning.** `Golden King.md` line 11, the Canon Register line 14 and the Chronology line 99 have him murdered in 1750 and Aurevan crowned King of Aenor (Q1). `Einar.md` line 17 and the K134 itinerary line 132 say "public god-king of Aenor".
3. **The Deliverer's faith.** The roster rows of faith `deliverer` (AEN at lines 58 to 61, and WOR, SFT, FRE, PAZ, ARO, LEI, ERO) and `zin_faith_deliverer` (`common/ideas/zin_cultures.txt` line 678) say the faith follows "the twelve New Gods, with the Deliverer above them". K141 says the creed calls the Twelve false. The faith text and the lake realms' start faith need rewriting: the Twelve's temples at the start, with the Houses spreading among them.
4. **The feast in the calendar.** The Chronology (line 15) gives Afrit's cult a feast in the Twelve's calendar. Under K141, his creed's feast cannot honour gods it calls false.
5. **The struck promise.** The Sources page line 37 and the K139 row (line 317) still list "freedom from the spirits". K141 strikes it; the lore lane should mark it struck.
6. **Stale dominion data.** The Aenor spec's table of 26 dominions (lines 136 to 165) and `mech_aenor.json` (14 rows) both trail the 22 subjects in history.
7. **The brief's start map.** It calls Kingson and Selen neighbours; the history file makes them dominions. No committed file defines K128's "seven member lands".
8. **Old faction wording.** Vault `Open Questions.md` line 42 ("the Golden King's faction") and `The Lost Cause.md` line 11 ("clients of the god-king").
9. **Beats to re-date.** Beats B07 to B10 and B25 to B26 need re-dating or reframing under Q1.

**Promotion.** The plan stays in `docs/plans/aenor_fall/` until the owner answers. Then:
- A, B and H fold into `docs/specs/04_mechanics/aenor_court_and_succession.md` as "The Fall";
- C folds into the Afrit and journey specs;
- E folds into the three focus-tree specs;
- each tranche gets a disposition.

**Prior addenda still unresolved:** `docs/plans/einar_watch/k133_addendum.md` and `k134_itinerary.md` are accepted and being built. `k138_hunters.md` is built and waiting for the owner. This plan adds nothing to the watch except the moot chain that the journey spec asks for.

## Lead's notes (14 November 2026)

**Source.** This plan was written by `hoi4_improvement_loop_planner` on the lead's brief after K138 to K141 and saved by the lead unchanged above this section.

**Disposition.** Queued for the owner's answers to section J. Nothing in it is canon and nothing on the map changes before the owner sees a preview of the fold (question 2).

**What the lead accepts for building now.** Tranche T1 (the fall on today's map, historical path first) rests only on K138 and K139, which are the owner's words, so it may be built before section J is answered. The Gilt, the hold rule, the cracks and the stage dates are working values and labels, not canon.

**What waits.** T2 waits for question 2 and a map preview. T4 waits for question 1 (the Golden King's death) and question 6 (the flag). T5 waits for question 3 (the moot's place). T6 and T7 follow the mechanic.

**Bearing of K142, which the planner had not seen.**

- Volgan wants revenge on Aenor, dominion over the living, godhood, and the living spent against Zol. Section G's row for Volgan's side stands, and his funding of claimants and bought lords in the fall is in keeping with it.
- Orcs and goblins are mostly bound to a dark lord. None of them takes a side in the fall as a free realm unless it is one of the exceptions.
- The East is old empires and river kingdoms for whom Aenor's wars are a far western quarrel until Aurevan comes. Question 4 (the eastern kings kneeling to the Kingdom of Light) is read against that: they kneel to the Kingdom when it comes east, not before.
- Gektor sells what he bottles to the highest bidder. The Houses are one of his buyers, which gives the hunt's pact creatures a second source besides the Nether (section F).

**Conflicts the planner found, and who clears them.**

- Conflict 5 is cleared: the K139 row was amended by K141, and the source note keeps the owner's chosen option and the strike on purpose.
- Conflicts 1, 2, 3, 4 and 8 (the vault and the faith text still calling Aurevan a New God, the 1750 murder, the Deliverer's faith following the twelve) are lore-lane work after question 1 is answered.
- Conflicts 6 and 7 (the 22 chartered subjects against the 14 rows in `mech_aenor.json` and the spec's 26) are cleared inside T1, which adds the missing rows.
- Conflict 9 (beats to re-date) follows question 1.

**MCP evidence still owed.** Focus renders and compares for the three trees (T6) and the probability baselines for every weighted surface in section H, through `hoi4_ai_probability_auditor`, before any of those weights is written.

**The owner's answers (K143, 14 November 2026).**

- Question 1: the King's death is not fixed; on the historical path he dies in 1755 (option A as the historical beat, with the other paths open).
- Question 2: option A, the five member realms fold into Aenor, after a map preview.
- Question 3: option A, the Moot Tree in Selen.
- Question 4: option A, one Kingdom of Light, west and east.
- Question 5: neither option. The peoples who are not men are not subjects at all: from the start they are free members of the faction Aenor leads. Ring C loses KIL, KUN, BEK, TLS and SUL; their chartered-dominion start is removed with the fold, and they take no allegiance in the fall.
- Question 6: none of the three. The sign is a simple six-pointed star in a circle, a little like a pentagram, ZIN's own drawing and never blue; the faithful call it the Auric.
- Question 7: option A, mutual silence.
- Beyond the plan: Aurevan has corrupted some elves, most quietly back Einar, and he seeks every realm of Aoaz, with men as his main force. After his unmasking the faith collapses for most, outlives him as a smaller faith of the one god, and leaves zealots who fight on.

T2, T4 and T5 are unblocked by these answers; T2 still waits for the owner to see the map preview.

**The first fold preview refused (K150, 14 November 2026).** The owner refused `k143_fold_preview.png`: the borders are ugly, the realms that scatter are too big, Kilinti snakes across the way to the capital, and existing realms should gain land at Aenor's cost when the fall begins (Kilinti starts smaller and grows then). No exclave may be added. Perlona is a free faction member, not ring B. T2 waits for a second preview; ring B is redrawn smaller and section A's table of rings is superseded by that preview once the owner accepts it.
