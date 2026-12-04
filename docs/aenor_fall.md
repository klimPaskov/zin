# The Fall of Aenor (tranches T1, T3 and T4)

**Status:** built from `docs/plans/aenor_fall/plan.md` tranche T1, 14 November 2026, on the lead's request, and brought in line with the owner's answers K143 the same day. It rests on the owner's K138, K139 and K143: Aenor starts whole and breaks in play, the historical path is scattered realms by Aurevan's design, and the Golden King is his vain, weak puppet who can hold on but never into a strong Aenor. Every label (the Gilt, the stage names, the allegiance names) and every number is a working value, not canon. K143 answered the plan's section J: the King's death is not fixed but falls in 1755 on the historical path, the five member lands start inside Aenor (the map fold, T2, after a preview), the peoples who are not men are free members of Aenor's faction and not its subjects, the moot meets at the Moot Tree in Selen (T5), and the faith's sign is the Auric (T4, T7).

Source: `tools/content/lib/mech_aenor_fall.mjs`, called by `tools/content/modules/mech_aenor.mjs`. Data: `tools/content/data/mech_aenor.json`, block `fall`. The builder writes the game files; nothing here is edited by hand.

## What it does

Aenor holds 16 chartered dominions at the start. Fifteen of them are realms of men (roster people `men`, Aenoro excepted as the crown's own isle): Selen, Kingson, Konori, Hunhun, the Klungori Guard, Herez, Noleksun, Safeton, Freshon, Pazoma, Corogon, Arcedor, Leimon, Infous and Eronola. Kunhrim, Kilinti, Brekund, Talsel, Sulbael (K143) and Perlona (K150) are not Aenor's subjects: they are free realms in the faction Aenor leads from the start (`diplomacy.json`, the Oath's `alsoMembers`), hold no charter-seat (the Oath's seats belong to its subjects: 22, `mech_aenor.json` `oathSeats`, a working rule of the lead) and take no allegiance in the fall. Over the first six years they leave the Oath one quarrel at a time, unless the crown's splendour or real loyalty holds them.

### The Gilt

`zin_fall_gilt` on Aenor, 0 to 100, starts at 80: gold, feasts and the priests making a hollow union look whole.

- It falls by 1 a month (Gilded Rot) and rises by 0.5 a month while Temple Favour (`zin_council_influence`) is above 60.
- Feasts and triumphs raise it (below), and each crown granted raises it by 10.
- A realm leaving costs it 5, and each crack costs it its own amount.

### The hold rule and cracks

A held realm of men stays while its `zin_concord_loyalty` + Gilt × 0.5 reaches 50. At Gilt 80 only loyalty below 10 breaks; at 40, below 30; at 0, below 50.

A **crack** is the moment held realms may leave (`zin_fall_crack`, Aenor scope, arguments `zin_arg_cost` and `zin_arg_breaks`):

1. The Gilt pays the crack's cost.
2. If the date is on or after 1 Lumae 4A 1749 (paced, `zin_fall_date_breaks_allowed`), up to `breaks_per_crack` (2) realms that fail the hold rule leave, the weakest first. Neighbours of the cracking realm (event target `zin_fall_cause`) count their shortfall twice.
3. An AI realm leaves at once through `zin_fall_release_member`. A human realm is asked in `zin_fall.10` *The Gilt Wears Thin*: keeping the Oath (listed first) gives +10 loyalty; leaving releases it.

Cracks in T1:

| Crack | Where it runs | Gilt cost | Who may leave |
| --- | --- | ---: | ---: |
| The levy refused (`zin_aenor.103`) | that event's option | 5 | 2 |
| A scheduled quarrel (`zin_fall.2` to `.7`) | that event's immediate; the realm's loyalty first falls by 30 | 5 or 10 | 2 |
| The War of the Last Crowns opens (`zin_fall.11`, *The Gilt Cracks*) | first tick after `zin_war_of_last_crowns` | 25 | all (30) |

### Leaving the Oath

`zin_fall_release_member` (scope: the leaving realm) runs the Oath's own secession `zin_aenor_secede_dominion` (end of the puppet, the Free Dominion spirit, the existing `zin_aenor.220` notices), sets the allegiance to Unsworn, costs Aenor 5 Gilt, and calls `zin_aenor_gather_free_dominions` (the Free Dominions faction). A free realm of men can go back through *Return to the Oath* while Aenor's Gilt is 60 or more.

### Stages and the historical schedule

`global.zin_fall_stage` advances on paced dates: I The Gilded Year (start), II The Hollow Oath (1749.9.1), III Crowns for Calm (1750.3.1), IV The Breaking (1751.4.1), V Every Lord His Own (1752.8.1). The stage gates *A Crown for …* (stage III on).

Six scheduled quarrels fire on their target date, if the realm is still held (each once, global flag `zin_fall_<key>`):

| Event | Realm | Target | Latest | Cost |
| --- | --- | --- | --- | --- |
| `zin_fall.2` Empty Seats at Parim | Noleksun | 1749.9.1 | 1750.3.1 | levy (5) |
| `zin_fall.3` Titles for Konori | Konori | 1751.4.1 | 1751.10.1 | levy (5) |
| `zin_fall.4` The Downs Undefended | Hunhun | 1751.5.1 | 1751.11.1 | undefended (10) |
| `zin_fall.5` The Roll Quarrel | Selen | 1751.10.1 | 1752.4.1 | levy (5) |
| `zin_fall.6` The Pilgrim Fee | Klungori Guard | 1752.3.1 | 1752.9.1 | undefended (10) |
| `zin_fall.7` The Presses of Pazoma | Pazoma | 1752.9.1 | 1753.3.1 | levy (5) |

Under `zin_rule_historical_path` = HISTORICAL, an AI realm leaves at its own quarrel (the target date); the latest date is a backstop that releases it if it is somehow still held. A human realm is never forced. Off the historical path the hold rule alone decides, so a crown that keeps the Gilt high (Hold by Gold) keeps its realms through every quarrel.

### The seizures

When the falling apart begins, existing neighbours gain land at Aenor's cost (K150; Kilinti grows then). `fall.seizures` in `mech_aenor.json` lists `{ realm, states }`; the map lane draws which states, and the list stays empty until then. At the first crack after breaks are allowed, `zin_fall_seize` gives each listed state Aenor still owns to its realm (`transfer_state`, once, global flag `zin_fall_seizure_done`) and, if any state moved, tells Aenor in `zin_fall.13` *The Borderlands Change Hands*. The builder checks that every listed state is Aenor's at the start.

### The allegiances

`zin_fall_side` on every realm of men of the Oath and on Aenor: 1 Crown, 2 Unsworn, 3 Claimant (the Pretender and the Marcher Captains, T3); 4 Lamp and 5 Heir are reserved for T4 and T5. `zin_fall_set_side` keeps `global.zin_fall_count_<n>` and the allegiance spirit in step:

| Spirit | Name (working) | Modifiers |
| --- | --- | --- |
| `zin_fall_side_crown` | Sworn to Parim | stability +2% |
| `zin_fall_side_unsworn` | Unsworn | war support +5%, stability −3% |

### The many-sided war (T3)

Built on 14 November 2026 from plan section B, on today's map (no state or history changes). Data: `fall.grudges`, `fall.pretender`, `fall.captains` and `fall.lostCause` in `mech_aenor.json`; code: `fallT3` in `tools/content/lib/mech_aenor_fall.mjs`. Everything runs in the fall's tick inside `zin_aenor.2` or in the events it fires.

**Grudge wars** are fought only by a realm of men outside the Crown. Five pairs (working values):

| Pair | Attacker | Defender | Path | Heats from |
| --- | --- | --- | --- | --- |
| `konori_hunhun` | Konori | Hunhun | historical | 1751.6.1 |
| `noleksun_klungori` | Noleksun | the Klungori Guard | historical | 1752.4.1 |
| `pazoma_freshon` | Pazoma | Freshon | historical | 1752.10.1 |
| `safeton_freshon` | Safeton | Freshon | off the historical path only | 1752.1.1 |
| `selen_bloody_forest` | Selen | the Bloody Forest | off the historical path only, never after `zin_zol_rising` | 1751.1.1 |

- Each month a pair whose attacker is free of the Oath and at peace with its defender gains heat (`global.zin_fall_grudge_heat_<pair>`, +10 a month, `constant:zin_aenor_fall.grudge_heat_rate`).
- At 60 heat:
  - **The defender is still held:** Parim is asked to defend it in `zin_fall.21` *A Plea from [realm]*. Sending the Golden Guard costs 5,000 manpower and gives the defender +15 loyalty. *The King has other cares* is a crack that costs 10 Gilt (`cost_undefended`) and may free up to two realms, the defender's neighbours first.
  - **Both are free, and fewer than two grudge wars run:** the attacker chooses in `zin_fall.20` *An Old Quarrel*.
- *Ride on [realm]* (`zin_fall_grudge_declare`) declares war for one state.
  - **The state:** a listed stake the defender still owns (`stakes`, for the K128 disputed pieces; empty until the map lane lists them), or else a defender state on the attacker's border. With no border, there is no war.
  - **Before the war:** the attacker leaves a faction it shares with the defender.
  - **The war:** `take_state_focus` through `meta_effect`, with a one-year timer (`zin_fall_grudge_war_<pair>`, 365 days). Gathering Dark rises by 3.
- **The end of a grudge war:** the tick ends it in white peace when the year is out, unless a side is gone or the war already ended. Both sides then see `zin_fall.22` *The Quarrel Rests*.

**The Pretender.** From 1752.8.1 (paced), Arcedor, if still held, rises:

- An AI Arcedor rises at once on the historical path; off it, only while it fails the hold rule.
- A human Arcedor chooses in `zin_fall.23` *The Prince of Arcedor*.
- `zin_fall_pretender_rise` does four things:
  - Arcedor leaves the Oath (the usual release);
  - it takes the Claimant side and the flag `zin_fall_claimant`;
  - it leaves Aenor's faction and declares war for Parim (`take_state_focus` on `global.zin_site_parim`);
  - Aenor sees `zin_fall.24` *A Pretender in Arcedor* and takes a 10-Gilt crack (`cost_claimant`).

**The Marcher Captains.** From 1753.3.1 (paced):

- **When they rise:**
  - Aenor still owns a march-leaning state other than Parim;
  - fewer than two fall breakaways exist (`global.zin_fall_breakaways`);
  - on the historical path at once; off it only while the Gilt is under 40.
- **The rising** (`zin_fall_captains_rise`) is `start_civil_war`:
  - **Rebels:** `neutrality`, while the government keeps its own party.
  - **Size:** 0.3.
  - **States:** the march-leaning states (`zin_aenor_lean_march`), never Parim.
  - **Leaders:** the King stays (`keep_political_leader`). Generals stay unless they are of the host camp, as in the existing risings.
- **The new country** (`zin_fall_captains_setup`):
  - is the cosmetic *The Marcher Captains* (`zin_cosmetic_aenor_captains`);
  - takes the Claimant side and the flags `zin_fall_claimant` and `zin_aenor_breakaway`, so later breakaways treat it as a rival;
  - counts toward the existing limit of three breakaways.
- Aenor then takes a 10-Gilt crack. The Golden Cause chooses in `zin_fall.25` *The Captains of the March*:
  - stay with the crown (Golden Cause −10);
  - ride with the Captains (its strength goes to them);
  - hold its forts for the old line of Aen (`zin_lost_cause_old_line`). When `zin_einar_returned` is set, the tick adds band 8, the Turned Cloaks, to Einar's Following once (`zin_following_add_turned_cloaks`, flag `zin_fall_old_line_joined`).

| Spirit | Name (working) | Modifiers |
| --- | --- | --- |
| `zin_fall_side_claimant` | Claimant to Parim | war support +10%, stability −5% |

**AI (T3).** Weighted-logic evidence: `hoi4.probability_inspect` and `hoi4.probability_analyze` compare, `event_option_ai_chance`. Baseline: the committed `events/zin_fall.txt`, SHA-256 `a4669aa1…`. Results on the historical path and off it:

| Event | Historical path | Off it | Off it, short of manpower |
| --- | --- | --- | --- |
| `zin_fall.20` the attacker | always rides (60 against 0) | rides 60, lets it lie 40 | same |
| `zin_fall.21` the plea | the vain crown always declines (0 against 60) | defends 40, declines 60 | the Guard is not offered |
| `zin_fall.23` the Pretender's choice | human only: 50 against 50 | same | same |
| `zin_fall.25` the Golden Cause | always holds for the old line | stays 30, rides with the Captains 20, holds for the old line 50 | same |

`zin_fall.10` is unchanged (delta 0).

### The Kingdom of Light (T4)

Built on 14 November 2026 from plan section C, on the owner's K143. Data: `light` in `tools/content/data/mech_afrit.json`. Code: `tools/content/lib/mech_afrit_light.mjs`, wired in `modules/mech_afrit.mjs`. Handoff: `docs/plans/aenor_fall/t4_handoff.md`.

**The crowning has left the canon.** Aurevan crowned King of Aenor in 1750 is gone: `zin_afrit_crown_aurevan` and the flag `zin_aurevan_crowned` are retired. On the historical path the Council's plot kills the Golden King on Aenor's 1755 floor. Where the hub would have taken his crown, it proclaims the Kingdom of Light (`zin_light_proclaim`, flag `zin_kingdom_of_light`). The proclamation comes three ways:

- the hub's answer to the Faithful's seals, `zin_afrit.20` *The Seals Pass to the Temples* (the historical answer);
- the hub's month, for an AI hub, when another camp rules a dead King's Aenor and the fall is ripe (stage V or later, and the War of the Last Crowns or Einar's warning heeded in 3 realms of men). The historical and ambitious branches always proclaim, the free branch 60 times in 100, the patient branch never;
- the Council's decision *Proclaim the Kingdom of Light*, for a player (the King, if alive, dies at the feast).

**The proclamation** (scope: the hub; once):

1. The hub takes the cosmetic tag *The Kingdom of Light* (adjective Auric, a working label).
2. If the Aenor realm that holds Parim is ruled by the Faithful or its Temple Favour is 50 or more, the court kneels:
   - the King dies, if he still lives;
   - a Golden Court camp of 30 or more rises first as the Gilded Remnant;
   - the hub annexes the realm with its army and moves its capital to Parim, whose state is marked `zin_temples_turned`;
   - `zin_afrit.22` *Dissenters at Court* follows in 30 days.
3. Otherwise the Kingdom rules from Lenlakron and the Aenor rump stands; the King, if alive, dies (`zin_aenor.200`), and the Thirty Days run as before.
4. Every realm of men of the Middle Lands that pledged to the Lamp (`zin_lamp_pledged`, set in T4b) becomes a Sworn Realm (`zin_autonomy_sworn_realm`).
5. The world hears `zin_afrit.21` *The Kingdom of Light*: one realm of men under the One God, Aurevan His Chosen, the Twelve called old stories, and the Auric over every House. The West's grudge line (`zin_west.15`), the elves' customs (`zin_elves.9`) and the hymns (`.401`) answer it.

### The promises, the Lamp and the Temples Turned (T4b)

Data: `light.promises`, `light.offer` and `light.quarrel` in `mech_afrit.json`. Code: `lampAndPromises` in `lib/mech_afrit_light.mjs`. All are Hidden Council decisions of the hub on the fixed list of realms of men of the Middle Lands; their public face is real help.

| Decision | Target | Cost | Effect |
| --- | --- | --- | --- |
| *Bread of the Houses* (Plenty) | a realm at war or below 40% stability | 50 political power, every 60 days | stability +5%, footholds +1, loyalty to its overlord −5 |
| *The Peace of the Lamp* (Order) | the attacker of a grudge war | 75, every 120 days | white peace; both sides footholds +1; veil −3 |
| *Blood of the First Men* (Glory) | a realm not yet pledged | 50, every 90 days | war support +5%, footholds +1, one more for Hunhun, a claimant or a crowned realm |
| *Wake an Old Quarrel* (the Seat of Whispers) | the attacker of a quiet grudge pair | 25, every 120 days | the pair's heat +20; veil −2; one time in five the hand is seen (veil −10, the realm's opinion −20) |
| *Offer the Lamp* | a realm with 4 footholds (3 after a kept promise) | 75, every 90 days | the realm answers in `zin_afrit.63` *The Lamp Is Offered* |

Every promise marks the realm `zin_light_promise_kept` for a year.

**The answer.** The realm's AI weighs kneeling at 20 × footholds (up to 5) − 40, plus these terms:

- the Twelve's temple faiths (Pass Vigil, Lamp and Furrow, Isle Tide, Strait Litany): −20;
- the lake realms of the Deliverer (Freshon, Pazoma, Safeton, Arcedor, Leimon, Eronola): +15;
- at war: +10;
- faiths outside the Twelve (the Green Lords, the Horse-Oath, the Old Knots, the cairns): −10;
- a hollow crown (held, loyalty under 30): +10;
- a Wild government: −20;
- −10 for each 20 of Einar's Regard.

The chance is computed once when the offer arrives (`zin_light_lamp_weigh`, in the event's hidden immediate), clamped to 5 to 95, and read by the options as factors: kneel W, refuse 100 − W. On the historical path Leimon, Eronola and Freshon always kneel, and Selen, Kingson, Hirolon and Aenoro never do. The weights reach 0% (Herez with 3 footholds), 40% (Herez with 5), 55% (Leimon with 4) and 85% (Leimon with 5 at war).

**Kneeling** (`zin_light_kneel`):

- the realm is pledged (`zin_lamp_pledged`) and takes the Lamp's allegiance (side 4, *Under the Lamp*: stability +3%, monthly population +5%, war support −3%);
- its footholds rise by 1;
- its temples turn (`zin_light_turn_temples`): its faith becomes the Deliverer's, the old one is kept in `zin_fall_old_faith` for T5's turn back, and stability falls 5%, or 10% where the old faith was of the Twelve;
- once the Kingdom stands, it becomes a Sworn Realm at once.

**Refusing** costs a foothold and closes the offer for a year.

**The faith's text** (`cultures_game.json`, the Deliverer) now reads as the creed: the One God works through His Chosen, the Deliverer; its confessors call the Twelve false and promise the glory of the First Men to those who kneel.

### The mutual silence and the flight (T4c)

Data: `light.pact` in `mech_afrit.json`. Code: `pactAndFlight` in `lib/mech_afrit_light.mjs`.

**The mutual silence** (K143). Afrit holds the true name of the Nether's lord, and the Nether holds his.

- **The debt:** each pact creature the hunt sends against the stranger runs up one point (`global.zin_afrit_pact_debt`, read from the hunt's own count `global.zin_hunt_n_pact`, less what was paid).
- **The price:** at 2 points the Nether asks it of the hub, at most once every 180 days, in `zin_afrit.65` *A Price from the Deep* (private). Pay 100 political power (AI 70), or let them ask again for −20 veil (AI 30).
- **Speaking the name:** while at war with the Nether, the hub may *Speak the Name of the Nether's Lord*. It makes white peace with the Nether once. In 90 days the Nether answers in `zin_afrit.66` *The Nether Speaks*, and the veil falls to 0.

**The flight east.** When Afrit leaves Aenor (`zin_afrit_flee_east`, beat B25), the Kingdom releases Aenor from its cores if the court had knelt to it (`zin_light_release_aenor`). Aenor returns under the Captains' Regency (ruling camp 5, leader *The Captains' Regency*) and hears `zin_afrit.64` *The Captains Hold Parim*.

### The trees (T6)

The Aenor tree marks the ways to hold, prepares the court to kneel (*One Faith, One Realm*), opens *Proof of Blood* on the old line, and turns *The King Without a House* into *Call the Heir*; its crowned branch (I) is gone. The Worshipdom tree's G is the Kingdom of Light, K is the Gilded Viceroy (*The King Kneels*: the King lives on as the Kingdom's viceroy and Aenor becomes a Sworn Realm), H's root is *The Light in the East*, and B and C open *Bread of the Houses* and *Wake an Old Quarrel*. See `docs/specs/05_focus_trees/major/aenor.md` and `worshipdom.md`.

### The Seal-Keeper's counsel (T6b)

Once the Worshipdom has raised the Seat of Seals (`zin_worshipdom_seals_counsel`) and the fall has begun, the King's counsel event `zin_aenor.20` adds four answers by which the Council steers him: a tribute, a Golden Charter, a triumph and crowns for calm (`docs/specs/05_focus_trees/major/worshipdom.md`, branch D). The Thirty Days have no camp decisions any more, and *Restore the Charter* on a realm that broke in the fall is a crack of 10 Gilt (Hold by Iron).

### The Golden King's ways to hold

The Aenor tree marks the ways (T6): *The Sale of Offices* sets `zin_fall_way_gold` and the court's spectacles raise the Gilt (*The Golden Jubilee* by 20); *Audit the Royal Treasury* sets `zin_fall_way_law`, and *The Oath Stands* (Temple Favour 50 or less) sets `zin_fall_law_holds`, after which a crack still costs the Gilt but no held realm breaks. *One Faith, One Realm* sets `zin_aenor_court_kneels`, which makes the court kneel at the proclamation of the Kingdom of Light.

While the King lives, *A Vain King* (`zin_fall_vain_king`, removed when `zin_aenor_king_alive` fails) halves the cost of spectacle and doubles the cost of reform. The costs are custom costs with one shared affordability test in `available` and `custom_cost_trigger`, paid once in the effect.

| Way | Decision | Cost | Effect | Cooldown |
| --- | --- | --- | --- | ---: |
| Gold | *A Feast at Parim* | 25 PP vain, 50 otherwise | Gilt +6, court corruption +3 | 60 days |
| Gold | *A Triumph in the Gilded Street* | 35 / 70 PP | Gilt +10, army experience −5 | 180 days |
| Gold | *A Crown for [realm]* (from stage III) | 50 PP | Gilt +10; the realm +15 loyalty and the flag `zin_fall_crowned`; `zin_fall.12` *A Crown from Parim* to it | 90 days |
| Law | *Honest Ledgers* (needs the council faltering) | 100 PP vain, 50 otherwise | every held dominion +5 loyalty, corruption −5 | 180 days |
| Iron | *Send the Golden Guard to [realm]* (loyalty below 40) | 5,000 manpower | the realm +15 loyalty; Gathering Dark +1 | 120 days |

Members of men have *Renew the Oath at Parim* (25 PP, +10 loyalty, 180 days) and, once free, *Return to the Oath*.

All of them sit in the category *The Scattered Crowns* (`zin_fall_cat_crowns`), visible to every realm with an allegiance. Its text shows the count of sworn, unsworn and claimant realms and Aenor's Gilt (read from Aenor, so every realm sees the same value).

### AI

Historical: Hold by Gold. Aenor feasts (weight 10, ×3 below Gilt 70, never above 90) and holds triumphs (4, ×3 below 60, never above 90), and grants the three historical crowns, Leimon, Infous and Eronola, at weight 50 from stage III. It never takes the ledgers, the guard or a return to the Oath. Off the historical path the ledgers weigh 5 when the Golden Cause is 40 or more and Temple Favour 50 or less; the guard weighs 2 at peace; other crowns weigh 2 for realms below 40 loyalty. Members renew at 3, ×3 below loyalty 30. Weighted-logic evidence (`hoi4.probability_inspect`, `decision_ai_will_do`, on the generated file in a scratch workspace) and its limits are in `docs/plans/aenor_fall/t1_handoff.md`.

## Einar's uniting: the Oak Oath (T5)

Built on 15 November 2026 by the Einar lane from plan section C and tranche T5 (owner K138, K143, K147; working labels, proposed). Data: `tools/content/data/mech_oak_oath.json`; code: `tools/content/modules/mech_einar_moot.mjs`; design: `docs/plans/aenor_fall/t5_design.md`.

- **The moot.** Sixty days after the Return (`zin_einar_returned`), the keeper of the Moot Tree (Selen, else the Host) opens the moot at the oak of Hifeco (`zin_einar.242`).
- **Who is asked:**
  - **To swear:** every realm of men of the Oath, the Cursed Lands and the Bloody Forest (`.243`). Realms at war with the Host or pledged to the Lamp are left out.
  - **As allies:** the peoples who are not men and Perlona (`.244`).
  - **As witnesses:** Hirolon, Lerendor, the Magical Forest and the Gala elves (`.244`).
- **The three answers at `.243`:**
  - **Swearing** (`zin_oak_swear`):
    - joins the Golden Cause league;
    - sets `zin_oak_oath_sworn`;
    - takes allegiance 5, *For the Heir* (`zin_fall_side_heir`: stability +3%, war support +5%);
    - reopens temples the Lamp turned, from `zin_fall_old_faith`.

    Its knights are the Oak-Sworn. Swearing is historical at Regard 25 or more.
  - **Sending witnesses** joins the league only.
  - **Refusing** costs Regard 15 and is historical under 25.
- **The tally** (`.245`, 30 days after the moot opens) sets *The Crowns Together* (`zin_oak_crowns_together`, a dynamic modifier): +3% army defence and +2% army attack for each sworn crown, up to 12, on every sworn crown and the Host.
- **The Lamp War.** With 3 or more realms under the Lamp (`global.zin_fall_count_4`) and 3 or more sworn crowns, the Host is offered the Lamp War (`.246`), a puppet war goal on the Kingdom of Light.
- **By the Sword** (the Host's decision, 50 political power) targets three kinds of realm:
  - a claimant that refused;
  - a Lamp realm owning an Aenor-cored state;
  - a refuser at war with a sworn crown.

  It costs Regard 10 with every neighbour of the target, and the Gathering Dark rises by 3. Beaten, the target rejoins as a chartered member (`on_capitulation`: white peace, puppet, `zin_autonomy_chartered_dominion`); it is never annexed.
- **The coronation.** *A Charter of Equals* (`zin_aenor.402`) also goes to every sworn crown, so the coronation seats them.

## How it fits the existing systems

- **The tick** is a line in `zin_aenor_monthly_pulse` (event `zin_aenor.2`, Aenor's own pulse), guarded by `tag = AEN` so a breakaway that shares the original tag never ticks. No new pulse and no every-country iteration; the realms of men are a fixed list of tags.
- **Losing a state or a war** is a crack of 10 Gilt (`cost_lost`), from two event-driven hooks in `common/on_actions/zin_aenor_court.txt` whose first test is Aenor's tag: `on_state_control_changed`, when the new controller is at war with Aenor (`zin_fall_lose_state`, at most once every 30 days, flag `zin_fall_state_lost`), and `on_capitulation` (`zin_fall_lose_war`). No loop and no pulse.
- **The Oath:** uses `zin_concord_loyalty`, `zin_aenor_secede_dominion`, `zin_aenor_rejoin_dominion`, `zin_aenor_add_concord_loyalty(_all)`, `zin_aenor_gather_free_dominions` and the Free Dominions faction unchanged.
- **The succession:** the death clock now lands in the spring of 4A 1755 on the historical path (K143: `start.clockBase` 2617 days, death floor 1755.4.1, 1757.1.1 when delayed), so the whole fall plays out under the living King and *A Vain King* holds until then. The aftermath that still follows his death (the Thirty Days and the crowning) is replaced by the Kingdom of Light in T4. The Vain King leaves with the King; a successor's ways cost their plain price.
- **The historical path:** reads `zin_rules_is_historical`. The fall is checkpoint CP27 *The Gilt wears thin* of the design twin (beats B46 *The Hollow Oath*, B47 *Crowns for Calm* and B48 *The Breaking*, weight 4), resolved by `tools/content/modules/historical_path.mjs` from the fall's own flags (`zin_fall_eight_towns`, `zin_fall_roll_quarrel`, `zin_fall_broke` on Noleksun, Hunhun and Selen).

## Files

| File | Written by | Content |
| --- | --- | --- |
| `common/script_constants/zin_aenor_fall.txt` | `mech_aenor.mjs` | Every tuning value of the fall (`constant:zin_aenor_fall.<key>`) |
| `common/scripted_effects/zin_aenor_court.txt` | same | `zin_fall_startup`, `_tick`, `_crack`, `_release_member`, `_set_side`, `_add_gilt`, `_clamp_gilt`, `_seize`; T3: `_grudge_declare`, `_pretender_rise`, `_captains_rise`, `_captains_setup` |
| `common/scripted_triggers/zin_aenor_court.txt` | same | `zin_fall_is_aenor`, `_realm_of_men`, `_held` and the paced date triggers |
| `common/ideas/zin_aenor_court.txt` | same | the three allegiance spirits and A Vain King |
| `common/decisions/zin_aenor_court.txt`, `categories/zin_aenor_court.txt` | same | the category and seven decisions |
| `events/zin_fall.txt` | same | namespace `zin_fall`: `.2` to `.7`, `.10` to `.13`; T3: `.20` to `.25` |
| `localisation/english/zin_aenor_court_l_english.yml` | same | all the text |

## Icons and pictures

Everything uses existing catalog keys; T7 lists the new art.

| Use | Sprite or key | File |
| --- | --- | --- |
| Category icon | `GFX_decision_category_zin_fall_cat_crowns` from `crown_witnesses` | `interface/zz_zin_aenor_court.gfx` |
| Decisions | `feast_table`, `banner_league`, `crown_gold`, `ledger_coins`, `sword_shield`, `handshake_oath`, `charter_free` (`GFX_decision_<key>`) | same |
| Spirits | `crown_witnesses`, `chain_broken`, `throne_gold` (`zin_<key>`) | catalog |
| Event pictures | `GFX_zin_evt_concord_council`, `GFX_zin_evt_generic_court` | catalog |

Art the fall wants later (T7, through `hoi4-feature-assets`): five allegiance icons, a category picture for The Scattered Crowns, event pictures for the Gilt cracking, Crowns for Calm, the empty seats at Parim, an old quarrel, the Pretender and the Marcher Captains, and a flag for the cosmetic `zin_cosmetic_aenor_captains` (`gfx/flags/zin_cosmetic_aenor_captains.tga` and the medium and small sizes; until then the engine shows its fallback flag, as for the other Aenor breakaways).

## Future work

- **T2** folds the five member lands into Aenor after the owner's map preview; *A Crown for …* then becomes a release (`release_puppet`) instead of a grant to a held dominion.
- **After T3:**
  - The grudge stakes wait for the map lane's list of the K128 disputed pieces.
  - Prince Eronel as the Pretender's own leader waits: `zin_afrit.23` and the reign chain crown him at Parim (`zin_afrit_crown_eronel`, `events_crown_reign2.json`), and one character cannot lead both sides.
  - *Proof of Blood* opening on the old line is focus-tree work (T6).
  - The plan's cap of four new countries a year is not built; the fall makes at most two.
- **T4** adds the Lamp and the Harvest; **T5** (built, the Oak Oath above) the Heir and the moot.
- The Lamp-rising, Einar's-warning and Return cracks of the plan wait for those tranches.
- The fall's later stages (the Pretender, the Captains, the Harvest) get beats of their own with T3 and T4.
