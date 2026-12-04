# The Waking: Umbravel's bound host and the count of the world's dead

**Status:** built in the generator (`tools/content/modules/mech_waking.mjs`, data `tools/content/data/mech_waking.json`), 21 November 2026; not yet seen in a game run.
**Owner sources:** brief of 21 November 2026 section 12 ("Umbravel should have a large starting army but limited conventional manpower. Its manpower should regenerate gradually through a mechanic representing dead souls. The more deaths occur throughout the world, the stronger Umbravel should become."); answers of 21 November: 25 ("Bound until it wakes"), 49 ("yes, cruelty and dishonor feeds zol more, however people usually don't really know anything about it or how it works for a fact"), 50 (deaths in the East count; Zol holds land in the East's far north), 10 (the Bloody Forest is a wild realm of Zol's beasts that invade the south more as the dark gathers); and the owner's ruling relayed by the lead on 21 November: "bloody forest is not directly at war with anybody at the start of the game, its just the beast are feared there, and when they come at night, they eat everyone in a village".
**World bible:** `docs/world/regions/umbravel.md` sections 5 and 6 (the thresholds in the world's story, what the peoples believe).
**Extends:** `docs/specs/04_mechanics/zols_mistake.md` (the Presence, the bonds, the islands, the rising, Kusven's coming forth). Where the two differ, this spec rules for the gate of the rising and of Kusven's coming forth.

Every number below is the lane's proposal and lives in `common/script_constants/zin_waking.txt` (category `zin_waking`), generated from the data file.

## 1. What the player sees

- **Umbravel** starts with the First Eshbein: 24 Deathless Hosts and 6 Umbravel Watch, standing in its own states, and almost no living manpower (20,000 people under limited conscription).
- The host cannot leave the dead north. Umbravel cannot declare war and has no diplomacy, so it cannot reach any land but its own until the world's wars have buried enough dead.
- The decision category **The Dead Below** shows the count of the world's dead since the first day, the stage, the next threshold and the dead held in the black ground (the hoard).
- Before the Waking the player stirs the living: a guest at a court at peace, an old grudge reminded in a war, a fishing boat that does not come home.
- After the Waking the existing rising of `zols_mistake.md` opens, and the later stages unlock the servant, silence held land, and finally the Silent World.
- **The living** at war see **The Fallen of This War**: pyres for the fallen and quarter given. The text says what is done and what people believe, never what it does.

## 2. The count

**Unit.** Thousands of dead, as the engine's `casualties_k` counts them.

**The monthly pass.** Umbravel's own `on_monthly_<ZOL>` hook runs `zin_zol_monthly`, which calls `zin_waking_monthly` first.
It makes one pass over every country (not Umbravel itself): the rise of `casualties_k` since the country's mark `zin_dead_seen_k`, then the mark moves.
A fall of the value (an engine reset, a released country) only moves the mark, so nothing is counted twice and nothing is subtracted.
The dead a realm had before the first day are not counted (`zin_waking_startup` sets every mark).
Deaths in the East count like any other (answer 50); nothing filters by region.

**Weights (the hidden truth of answer 49).**

| Case | Weight | Constant |
| --- | --- | --- |
| A death in an ordinary war | 1 | `weight_base` |
| A war against or beside Volgan's hosts, or of a realm sworn to him by pact (`zin_volgan_pact` 2 or more) | 1.5 | `weight_dark` |
| A war in which either side is dishonoured | 2 | `weight_dishonour` |
| The country burns its dead (Pyres for the Fallen) | × 0.5 | `share_burned` |
| The country gives quarter | × 0.75 | `share_quarter` |

A country is **dishonoured** for 730 days when it declares war on a realm it holds a non-aggression pact with, guarantees, or shares a faction with (`on_declare_war`).
Every death in that country's wars, on both sides, then weighs double.

**Lumps (deaths the casualty counter never sees: the townsfolk of a sack, a crown's end).**

| Deed | Hook | Dead (k) | Constant |
| --- | --- | --- | --- |
| A broken oath opens a war | `on_declare_war` | 25 | `lump_oath` |
| A realm capitulates (its towns are sacked; double if the winner is dishonoured) | `on_capitulation` | 20 | `lump_sack` |
| A realm is annexed | `on_annex` | 10 | `lump_annex` |
| A civil war ends (kin killed kin) | `on_civil_war_end` | 15 | `lump_kinwar` |
| A boat that does not come home (Umbravel's decision) | decision | 2 | `lump_ship` |
| A village taken by the beasts | `zin_waking.20` | 0.5 | `lump_raid` |

These hooks fire only on the deed, not on a timer, so they are not world-iterating pulses.

**What the engine cannot observe.** A declaration without a justified war goal cannot be told from a justified one inside `on_declare_war` (the goal is not reliably visible there), so it is not weighed.
Razing and scorched earth have no engine hook; the mod has no razing decisions today.
**The mod's own cruel deeds that feed the count** (wired by the Waking lane, 21 November):

| Deed | Where | Dead (k) |
| --- | --- | --- |
| The Given who died in Coldor's holds in the year (worked to death, broken risings, the shafts) | `zin_holds_year_reset` (`mech_long_ice.mjs`), at the Thaw report | the year's dead × 2 (cruelty) × 0.5 (the fire-keepers burn them) |
| Hanging the ringleaders and burning their villages in occupied land | realm life, the rising in occupied lands (`data/realm_life.json`) | 3 (`lump_reprisal`) |
| Riding out to burn the raiders' halls | realm life, the raid answered (`data/realm_life.json`) | 3 |
| A hold of the Dark Lands answering a raid in kind | `zin_dark_answer_raid` option c (`mech_dark_content.mjs`) | 3 |
| A realm sworn to Volgan by pact | its wars weigh 1.5, as Volgan's own | |

Not wired, and why: the raids of the orc warbands, the warrens and the Venkir (`data/decisions_kinds_*`) are the kinds lanes' raids of plunder, not of killing, and their owners may add a lump; no poisoned well exists yet in the eastern war; the mod has no razing or massacre decision.

**Variables.** `global.zin_waking_dead` (the count, never spent), `global.zin_waking_month` (this month's weighted dead), `global.zin_waking_stage` (0 to 4), `global.zin_waking_next` (the next threshold, for the panel), `global.zin_waking_need_1` to `_4` (the thresholds), `global.zin_waking_hasten_need`, `global.zin_waking_host_dead`, `zin_waking_hoard` on Umbravel, `zin_dead_seen_k` on every country, and `global.zin_world_dead_k`, the unweighted tally the world tick used to sum in its own pass (`world_tension.mjs` step 1 no longer makes a second pass).

**Cost.** One pass over about 305 countries a month, a variable read and two writes each, plus two enemy checks for a country whose dead rose.
It replaces the world tick's own monthly pass over every country for `zin_world_dead_k`, so the month costs no more than before.
It runs on Umbravel's own monthly hook, which `CLAUDE.md` section 1 rule 8 allows; if Umbravel no longer exists, the count stops, which is the story's answer too.

## 3. The stages

| Stage | Threshold (k) | Flag | What it opens | Gathering Dark |
| --- | --- | --- | --- | --- |
| 0 The Binding | 0 | | the host stands; no war, no march | |
| 1 The Waking | 1,000 | `zin_waking_1` | the rising (`zin_zol_can_rise`), two free hosts, a still sea for the northern coasts; the beasts' open invasions may begin | +5 |
| 2 The Servant's Hour | 3,000 | `zin_waking_2` | Kusven may come forth (`zin_kusven_can_come_forth`); the patient route rises | +8 |
| 3 The Long Stillness | 7,000 | `zin_waking_3` | land Umbravel holds outside its own takes the Land Made Waste (`zin_zol_deathfield`) every month | +10 |
| 4 The Last Stirring | 15,000 | `zin_waking_4` | the Silent World can come | +15 |

A month that passes two thresholds reaches both.
Each stage gives Umbravel its event (`zin_waking.1`, `.3`, `.4`, `.6`) and adds to the Gathering Dark through `zin_world_add_gathering_dark`, so the top bar's meter rises with the dead.
The month's weighted dead also raise the Presence (`zin_mistake_power`, 0.01 per thousand, at most 2 a month), and the Presence drives the Gathering Dark's northern source, so a world at war darkens the bar twice.

**What "bound" means in engine terms.** Umbravel starts with `set_rule = { can_not_declare_war = yes }` and cannot make factions, guarantee, send volunteers or puppet (zols_mistake.md section 1).
With no war and no military access its divisions cannot enter any land but its own.
The rising lifts the rule (`set_rule = { can_not_declare_war = no }`), and the rising now needs the Waking:

- the appointed route rises at the Waking;
- the hastened route rises at three quarters of it (`hasten_share`);
- the Unending Patience rises at the Servant's Hour, with its greater host.

The old gates (power 55, four stirring islands, the appointed dates) no longer open the rising; the islands still feed the muster sites and the rumours.
A realm that attacks Umbravel first still unbinds it at once, as before.
The engine has no rule that holds units inside their own borders while at war, so the binding holds only as long as Umbravel is at peace; the AI strategies of the rising are gated on the rising flag.

**History keeps its dates.** An AI Umbravel under the historical or aggressive rule is caught up as before (the forced rising on 4A 1755.7.1 or 1754.7.1, Kusven's coming forth by 1758.1.1); the catch-up now also raises the count to the stage the course needs (`zin_waking_keep_history`), so the Waking and the Servant's Hour are never later than the historical course.

## 4. The host and the hoard

**The First Eshbein.** `data/forces_templates.json` names Umbravel's start: 30 divisions, 24 Deathless Hosts (ten Eshbein battalions) and 6 Umbravel Watch (three), experience 0.1, placed by the forces module in Umbravel's own states. The divisions come equipped; the forces module stocks no granted equipment, so Umbravel holds no reserve of bonds beyond what the dead give.
The bonds (`zin_deathless_equipment`) are `is_buildable = no`: no factory makes them.
An Eshbein battalion needs 20 manpower and 100 bonds, so a host is 200 manpower and 1,000 bonds.

**The hoard.** Every month's weighted dead also go into `zin_waking_hoard` on Umbravel.
`zin_war_feed_deathless` (the empty stand-in of the warfare slice, now real) moves a quarter of the hoard a month into the hosts: 2 manpower and 10 bonds per thousand dead.
It runs each month from `zin_zol_monthly` and once more from two focuses of the tree.
**Raise a Host** costs 100 thousand dead from the hoard (the same rate: 200 manpower, 1,000 bonds), with the Presence and political power it cost before.
The return of Zol's own fallen (`zin_zol_return_the_fallen`, after the rising) stays as it was.

## 5. What Umbravel does before the Waking

| Decision | Target | Cost | Effect |
| --- | --- | --- | --- |
| A Guest at the Court | a realm at peace with a neighbour outside its faction | 50 political power, every 120 days | the realm and one neighbour take Old Wrongs Remembered (−30 opinion, fading a point a month) both ways; the realm's AI antagonises that neighbour (40); +3% war support; a rumour event |
| The Old Grudge | a realm at war, not with Umbravel | 35, every 90 days | +5% war support for it, +3% for each of its enemies; an event |
| A Boat That Does Not Come Home | a realm of the northern coasts | 25, every 60 days | 2 thousand dead; the realm hears the fishers' tale (`zin_mistake.2`) |

With the existing decisions of the Presence (tend it, call upon the orders, wake an island) the bound years are a game of setting the living against each other.
Umbravel's political power comes from the Presence, so the whispers compete with the tending.

**AI.** Umbravel's AI takes the whispers when it has political power to spare (weights 6, 4 and 3; none below 100, 70 and 50 power).
After the rising the existing strategies of `zols_mistake.md` (Aenor first) take over.

## 6. Balance on the historical course

The starting wars engage about 95 divisions of men of about 10,000 each (Goldoroth's 19 against Dondor's 23, the West's 15 against 19, the East's 16 against 15, the North's 22 against 11).
A small vanilla war of that size loses one to two per cent of its engaged men a month while its fronts move, so the four wars give about 10,000 to 15,000 dead a month in their first year and fewer as they stall or end.
Two years of the four wars give about 250,000 to 350,000; with the sacks of a few small realms (20,000 each) about 300,000 to 400,000 by 4A 1750.
Aenor's breaking (the succession war and the risings from about 1752, some 36 divisions on both sides, civil-war ends at 15,000 each) adds some 400,000 to 600,000 by 1755.
So the count reaches the Waking (1,000,000) between 1754 and 1756 on the historical course, as the last war begins; the catch-up on 1755.7.1 guarantees it for an AI that keeps history.
The War of the Last Crowns, with Volgan's wars at 1.5, gives some 40,000 to 60,000 a month; the Servant's Hour (3,000,000) falls about 1758 to 1759, near the catch-up of 1758.1.1.
The Long Stillness (7,000,000) and the Last Stirring (15,000,000) need a world at total war for a decade or more; they are meant to be rare.
**A peaceful world** (the four wars ended by 1750, Aenor holding) adds almost nothing after the first years: the player's Umbravel then stays bound until it stirs wars or is attacked, and an AI Umbravel under the free rule never wakes (answer 25: a peaceful world starves Zol).
**The hoard.** A world at 15,000 dead a month fills the hoard to about 45,000 in a steady state, so a host every few months; at 50,000 a month, a host every month or two besides the 375 manpower and 1,875 bonds a month of the feed.

Only a game run can show the real casualty rates of these armies, whether `casualties_k` counts attrition and whether it resets when a war ends; the delta method holds either way, and every rate is a constant to tune.

## 7. The living's answers

| Decision | Who | Cost | Visible effect | Hidden weight |
| --- | --- | --- | --- | --- |
| Pyres for the Fallen | any realm at war | 25 political power | −2% war support; the dead are burned for half a year | its deaths count half (`share_burned`) |
| Give Quarter | any realm at war | 25 | Quarter Given for 180 days (−5% attack, −5% war support factor) | its deaths count three quarters (`share_quarter`) |

Peace is the third answer: the count only grows while the living kill each other.
**AI.** Both weights start at 0; pyres gain 4 after the Waking, 6 for the Cold Lands (the fire-keepers' custom) and 3 once the Gathering Dark is at 25; quarter gains 2 after the Waking and 2 at a Gathering Dark of 50.
These are new weights; their baselines (`hoi4.probability_inspect` on a scratch build) are in `docs/plans/the_waking/probability_baselines.md`: the Cold Lands burn their dead at weight 13 after the Waking, quarter stays at 2, and the realm that loses a village chooses watches 40%, hamlets 35%, burning 25%. The audit-patch-compare cycle starts from those baselines.

## 8. The beasts of the Bloody Forest

**The owner's ruling.** On the first day the Bloody Forest is at war with nobody; its beasts are a fear, and when they come out at night a whole village is eaten.
Open invasions of the south come only later, as Zol gains power and the dark gathers (answer 10).

**The nights.** On the Bloody Forest's own monthly hook (`on_monthly_<BLO>`), from the day the realm is Zol's beasts (from the first day once the roster sets the flag in its history):

- a chance a month that the beasts take a village: 3 per cent at the Binding, then 6, 10, 16 and 25 per cent at each later stage (`raid_chance_0` to `_4`);
- after a night the forest rests 120 days (`zin_beasts_gap`), so even at the Last Stirring it is at most about three nights a year;
- the village is in a neighbour's state that borders the forest and is not under night watches or a burned edge; a realm that lost a village rests 540 days before it can lose another (`zin_waking.20` in `data/event_rest.json`).

**The village by the forest** (`zin_waking.20`, to the realm that lost it).
Before it chooses, the state loses 1,500 people and takes Beasts in the Night for 120 days (−25% local manpower, −50% local supplies, −25% building speed), every other neighbour of the forest loses 1% stability to the dread, and the count gains half a thousand dead.
Then it chooses:

| Choice | Cost | What it does |
| --- | --- | --- |
| Set night watches on the forest road | 25 political power | the state cannot lose a village for a year |
| Burn back the forest's edge | 2% stability | no state of the realm along the forest can lose a village for a year |
| Bring the hamlets in from the forest's edge | 1,000 more people and a level of infrastructure | the dread leaves the state at once |

The AI takes them 40, 25 and 35 in a hundred.

**The invasions.** Only from the Waking on, and only once the Bloody Forest is Zol's beasts (`zin_waking_beasts_roam`, the country flag `zin_beasts_of_zol`), a chance a month of open war (`annex_everything`) on a neighbour it is not at war with: 3, 6, 10 and 15 per cent at stages 1 to 4 (`invasion_chance_1` to `_4`).

**What waits.** The Bloody Forest (BLO) is still a realm of men in the roster.
Both the nights and the invasions wait for the roster to give the realm its people and set `zin_beasts_of_zol` in its history (the lead's instruction of 21 November); until then the hook runs and does nothing.
No war of the first day involves it.

## 9. Not built, and why

- **Cruel deeds of other mechanics.** Four are wired (section 2); the plunder raids of the kinds lanes and a poisoned well of the eastern war are left to their owners.
- **Razing and scorched earth.** No such decision exists in the mod, and the engine reports neither.
- **Wars without a justified goal.** Not observable in `on_declare_war` (section 2).
- **The Silent World** is ending 9 of the world (`data/world_tension.json`, canon): `zin_waking_silent_world` and the world's own check of the endings both call `zin_world_reach_ending` with 9 when `zin_waking_silent_world_ready` holds; the news is `zin_world.108` (`data/events_crown_world.json`), the Chronicle opens with its heading (`data/events_crown_chronicle.json`), and it has no aftermath events. It is not registered as a super event (sourced quote and audio wanted, `hoi4-super-events`).
- **The Hushed Cape.** The four eastern states come with the map; nothing here names a state.
- **A window.** The counter is shown in the decision category's text, not in a scripted window, so no GUI changed.

## 10. Validation

- `node --test tools/content/mech_waking.test.mjs` (8 tests), `mech_court.test.mjs`, `forces.test.mjs`, `pending_names.test.mjs`.
- The build check `tools/content/checks/waking.mjs` (run by `build.mjs` among the last gates): the thresholds rise; the rising waits for the Waking; Umbravel's start forbids war; its order of battle has at least 24 divisions of the dead only; the bonds cannot be built; the feed gives manpower and bonds and the Zol month runs the count; no text says what the dead are to Zol.
- `hoi4.script_validate` on the count, the stages and the feed: every command and scope resolved against the installed documentation.
- `hoi4.probability_inspect` on a scratch mod root through an own stdio client: the baselines are in `docs/plans/the_waking/probability_baselines.md`.
- What only a game run can show: the casualty rates and whether `casualties_k` resets, the AI's use of the whispers and pyres, and whether the custom cost of Raise a Host shows the hoard.
