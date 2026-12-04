# World activity: rivalries, regional wars, world events and the Fifth Age frame

**Status:** Draft, proposed.

**Owner:** the long-run lane (design). Implementation waits for the lead's word and for the fix of fault L8.

**Settled by the owner:**

- **Answer 281:** the default intensity is LIVELY, and a regional war may end in every kind of outcome its lore and region justify (vassalage, union, tribute, full conquest or land).
- **Answer 282:** wars do not all end alike. Some last hundreds of years without borders changing, and some end in days; nothing is "war for the sake of war". The lead adds that war lengths, truces and tribute all come from the cause and the parties, never from fixed numbers.
- **Answer 284:** "not all wars should be wars". Rivalries play out mostly short of declared war, through custom mechanics, events, crises, border wars and every HOI4 feature that fits.

Everything else here (every mechanism, rate, name and date) is *proposed*. That includes the seeming-peace limits and the over-mighty line, which the lead keeps on their proposals for now.

**Basis:** owner answers 273 to 275 (`docs/specs/owner_answers_20261121.md`): "nothing should stay idle with no goals or anything ... in any corner of the world there should be action somewhat, where justified". The years 1760 to 1800 are carried by Fifth Age trees, decisions and missions, world events and regional wars together. The lanes propose the Fifth Age, and he approves it in batches.

## Purpose

Today the world outside the story is still. In the hist-1 observer run (`docs/plans/longrun/hist-1/report.md`, HOI4 1.20.0.0), 300 realms held land from 1 Thaw to 1 Goldfield 4A 1748. In those five months no war began except the four wars of the first day, and no state changed hands except through them. The story's moments are timed for the great powers. The roughly 290 other realms have rulers who age and die, and raiders who ride (realm life). Nothing makes them quarrel with a neighbour, scheme against a rival court, or live through a bad year.

This spec gives every land of Aoaz its own life beside the story:

- **Rivalries.** Each is grounded in written lore. They play out mostly short of war:
  - cold standoffs, toll fights, intrigue and sabotage;
  - marriage and succession schemes, faith and magic crises;
  - refugees pushed over a border, raids, border wars.

  Only some reach declared war.
- **Regional wars** with a real cause and aim. Their length comes from that cause and from the parties, from days to generations.
- **World events** that keep each land moving: crises, intrigue, migrations, plagues, magic and dynastic turns.
- **A director per land** that notices when a corner has gone quiet. It never starts a war.
- **The Fifth Age frame:** its own checkpoints from 1760 to 1800.
- **Measures** the long runs use to prove that no corner is idle and that the map does not collapse into a few blobs.

It does not change any story moment. The checkpoints of [06_historical_path_and_ai.md](06_historical_path_and_ai.md) keep their owners, dates and rules. Regional activity never resolves a checkpoint and never waits for one.

## Lore basis

**Established:**

- At the start the world seems at peace (CONVENTIONS, the start situation).
- The four wars of the first day are part of the start (`docs/first_day_wars.md`).
- The West, North, East and other independent regions keep their claims and grievances through the war and after it (*Fifth Age Seeds*, established consequences).
- The Middle Lands are devastated by the end of the Fourth Age.
- Aenor breaks in play into many small realms (FRAME section 4, owner).
- The Ember Lands are lands of hell and suffering, where no ordinary men live (answer 272).

**Proposed (the vault's own words):** the six directions of *Fifth Age Seeds*:

1. the postwar settlement;
2. the temples and the agents of the council;
3. Roka's necklace;
4. the remnant of Volgan's order;
5. the Gala elves after Lerion;
6. a theology around Einar.

None of them is a settled outcome. This spec only gives them slots.

**From the lore lane:** `docs/world/conflicts.md`, which the zin-lore lane writes and marks proposed. It holds:

- each land's rivalries;
- their reasons;
- the forms each one takes;
- the Fifth Age story.

This spec defines what the builder needs from that file (see "The rivalry ledger"). It invents no rivalry of its own beyond the opportunity classes below, which need no new lore.

**Must stay open:**

- what Roka's necklace does in the long run;
- whether Volgan's spirit survives;
- who governs Umbravel for Zol.

Fifth Age events may offer outcomes for these, but never state them as history.

## Design

### The shape of the years

Activity rises and falls with the age. Each era sets:

- how often each kind of beat comes;
- how far a rivalry may go;
- how many regional wars may run at once.

Every date below is at the standard pace and is shifted through `paceDate()` like every other story date (V4).

| Era | Span (standard pace) | Feel | Rivalries | World events |
| --- | --- | --- | --- | --- |
| E1 The seeming peace | 1748.3.1 to CP 03 (target 1750.4.1) | Quiet at the centre, restless at the edges | Every form short of war. Border wars anywhere. Declared wars only in the remote lands: Cold, Dark, East, South, the Islands of the South, Maelwen's Isles | Every land, low rate |
| E2 The gathering | CP 03 to CP 11 (target 1755.4.1) | Old quarrels wake as the Gathering Dark rises | Every form. Declared wars in every land with ordinary realms; their likelihood follows the meter's tiers | Every land, rising |
| E3 The Last Crowns | CP 11 to CP 26 resolved (target 1760.3.1) | The great war, and opportunists everywhere it is not | The opportunity classes are strongest here: a realm whose rival is drawn into the great war strikes | Every land, high. Refugees and plagues follow the fronts |
| E4 The settlement | CP 26 resolved to five years on | The postwar settlement, Aenor's successor crowns, claims kept from the war | Successor and restoration quarrels in the broken lands | Every land, high |
| E5 The Fifth Age | to 1800.1.1 | The Fifth Age's own arcs (the lore lane) | Each land's rivalries in their own rhythms. Settled ones go quiet, standing feuds smoulder, new ones wake | Every land, steady |

The great powers' wars stay the story's. The no-early-great-war rule (acceptance 4 of the historical path spec) binds this system under every rule: before `zin_war_of_last_crowns`, no regional war may put a major on each side.

### The lands and their classes

The director's units are the thirteen lands of FRAME section 2. Each has a class that sets its targets.

- **Busy:** many ordinary realms. These are:
  - the West;
  - the Dark Lands;
  - the Middle Lands, after Aenor breaks;
  - the East;
  - the Cold Lands;
  - the North;
  - the Islands of the South.
- **Narrow:** few realms, or realms bound by one power:
  - Maelwen's Isles;
  - the South Lands;
  - the Magical Lands: behind the Wall. Elzon's leftover orc and goblin realms are its busiest corner.
  - the Ember Lands: Volgan's dominion and its march kingdoms. Scenes show corrupted men, never ordinary men.
- **Still:** lands whose canon keeps them out of ordinary quarrels:
  - the Lands of the Sun: blessed and timeless.
  - Umbravel: a ruined country. Before CP 16 its activity is only at its edges: expeditions, robbed graves, things that do not stay buried. From CP 16 the Zol spec owns it.

A still land is never pushed into a quarrel to meet a number. "Where justified" (answer 273) is the rule, so its targets count only crises and magic events.

### The rivalry ledger

Every rivalry comes from a written reason or a visible one.

**1. Rivalries from `docs/world/conflicts.md`.** Each is a pair, or a small group, of realms with a lore reason. Its kinds are:

- border dispute;
- old claim;
- crown dispute;
- faith;
- trade road;
- raid feud;
- a people's old grudge;
- a Fifth Age arc.

The builder reads one data file transcribed from the lore lane's tables. A builder test keeps the two in step: every id and side in the data must appear in `conflicts.md`. For each rivalry the data records:

| Field | Meaning |
| --- | --- |
| id | Stable key, `<land>_<short>` |
| sides | Realm names (resolved to tags at build time, CONVENTIONS) |
| reason | The section of `conflicts.md` that justifies it |
| disputed | The named states the quarrel is about; what a "land" outcome may take |
| kind | One of the kinds above; sets the base pressure |
| forms | The forms this quarrel takes short of war (see "How a rivalry plays out"), one or more, in the lore's own words. A toll road quarrels by tolls and intrigue; a crown dispute by marriages, pretenders and plots; a faith quarrel by pilgrims, shrines and heresies; a raid feud by raids and border wars |
| outcomes | The outcomes its lore and region justify if it reaches war, one or more of: border war, land (the disputed states), tribute, vassalage, union, full conquest (answer 281). The lore lane picks them per rivalry and says why. For example: a steppe horde takes tribute, a crown dispute ends in union, an orc hold conquers a hold it has always hated. A rivalry may list no war outcome at all: some quarrels never come to war |
| tempo | How the quarrel lives in time: swift, campaign, long, or standing (see "War length") |
| window | Eras or dates in which it can move, for example "E2 to E5", "only after CP 11", "only after Aenor's fall" |
| historical | A dated beat that happens under HISTORICAL inside its window (optional) |
| ends | What quiets it for good, if anything: a marriage, a story moment, one side's fall (optional) |

**2. Opportunity classes.** These need no new lore, because the reason is visible in the game:

- **A crown in crisis:** a neighbour in a succession crisis (realm life G3) or a usurpation (G4).
- **A land in revolt:** a neighbour with a rising, or an occupied land rising (G5).
- **Raids answered:** a realm raided in the past year (G8). It already holds the raiders' cause.
- **The ally's war:** a neighbour whose overlord or main ally is fighting a war elsewhere; the great war above all.
- **Lost land:** a realm that lost a core state in an earlier war, or that came back from exile (G9).
- **Heirless crown, married house:** a ruler dies without an heir while a married-in house sits next door (G7). This opens a claim and a union offer.

An opportunity raises pressure on a rivalry that already exists. Where the two realms have no rivalry, it opens a temporary one. It lives as long as its cause does: until the crisis settles, the rising ends, the raid is paid back or the land is recovered.

A temporary rivalry may take only these forms:

- a standoff;
- intrigue;
- a scheme;
- raids;
- a border war;
- the "land" outcome. Its disputed states are the border states that hold the other side's cores or claims.

Two realms with no border, no sea between them inside the same land and no written rivalry never quarrel by this system.

### How a rivalry plays out

A rivalry lives in forms, not in a countdown to war. Each live rivalry carries two values, both script constants of one file so tuning happens in one place:

- **Pressure** (0 to 100): how hot the quarrel is.
- **Standing** (−100 to 100): who has the better of it. Standing is won and lost in every form: a toll war won, a plot exposed, a raid repaid, a border war's battle, a judge's ruling.

**What raises pressure:**

- the era;
- the Gathering Dark tier;
- the rulers' tempers (realm life temper traits: bold and grasping raise it, cautious lowers it);
- the strength ratio;
- the opportunity classes;
- claims or cores on the disputed states;
- the last move by the other side.

**What lowers it:**

- marriages and alliances between the houses (G7);
- a shared faction;
- a common enemy at the border;
- a great power's guarantee;
- a judge's ruling;
- exhaustion;
- a ruler's death, which sometimes lowers it and sometimes raises it.

Each month, in the realm-life visit, a rivalry may make one **move**. The move is chosen by:

- the pressure;
- the rivalry's forms;
- the two realms' means: an intelligence agency, a fleet, horsemen, coin, a temple, a pretender;
- the rulers' tempers.

The forms below are the vocabulary. A rivalry uses only the ones its lore lists. Pressure decides how sharp a move may be. Moves go down as well as up: a toll war can end in a toll treaty, and a standoff can thaw.

| Form | What it is in play | HOI4 features and ZIN mechanics it uses |
| --- | --- | --- |
| **Cold standoff** | Envoys recalled, insults at court, a border closed, troops massed and forts raised facing each other, a rival's merchants expelled | Opinion modifiers and closed access (diplomacy); the AI massing on the border without war (`add_ai_strategy` with `front_unit_request` and `garrison` on the border states) `[docs]`; border forts through the AI's building weights; ZIN's own **face** mechanic: a standoff held without blinking wins standing, backing down loses it |
| **Toll and trade fight** | Tolls raised on a road, river, ford or strait; caravans turned back; a rival road opened; markets closed to the other's goods | ZIN dynamic modifiers on both realms and on the road's states (trade, supply, consumer goods, factory output) `[docs]`; the economy spec's caravan quarrels ([02_economy.md](02_economy.md)) and high roads; decisions to raise tolls, bribe the toll-keepers, open another road, or smuggle |
| **Intrigue and sabotage** | Spies at court, a councillor bought, a granary burned, a smith's secrets stolen, a plot to turn a captain, a coup against the rival's ruler | HOI4's intelligence agencies and operations where the realm has an agency: ZIN's own operations in `common/operations/zin_operations.txt` (infiltrate a court, steal a smith's secrets, burn the granaries, a coup) `[vanilla-confirmed 1.20.1]`, aimed at live rivals through the operation scorers `[unverified]`. For realms without an agency, ZIN's own **plot** mechanic: an event chain with a thread value (hire, place, strike), a discovery risk read from the target's watchfulness, and outcomes that move standing |
| **Marriage and succession schemes** | A match offered to bind or to claim, a hostage heir raised at the rival's court, a pretender sheltered, a usurper backed | Realm life's marriages (G7), exile courts (G9) and usurpation (G4); a pretender's support grows as a variable, and at its height `start_civil_war` splits the rival's realm `[docs]`; a claim through marriage becomes an "heirless crown, married house" opportunity when the ruler dies |
| **Faith and magic crises** | A shrine on the border, a pilgrim road closed, a heresy preached across the line, a cursed well, wards that weaken on one side | State modifiers and stability; decisions to protect or seize the shrine; magic crises only as the magic spec allows ([04_magic_and_world_systems.md](04_magic_and_world_systems.md), its six rules and what stays hidden at the start) |
| **Refugees and migration pressure** | A people driven over the border, refugees pushed onto the rival, settlers sent onto the disputed land | ZIN's own **settlement** mechanic: settlers on a disputed state raise a claim, and a claim held with settlers for years becomes a core; the receiving realm's manpower and unrest; decisions to receive, resettle or turn them back |
| **Raids** | Riders or ships strike the rival's border states and come home with captives, coin or fire | ZIN's night raids (`common/raids/zin_raids.txt`: ransom a captain, burn a depot, fire a granary) `[vanilla-confirmed 1.20.1]` for players and for the AI where the engine lets the AI raid `[unverified]`; otherwise realm life's raid events (G8), aimed at the rival |
| **Border war** | Skirmishes over one stretch of border; most decide nothing, some decide one state | `start_border_war` `[docs]`, as ZIN already does in `zin_cold.txt` and `zin_dark.txt`: `change_state_after_war = no` for a skirmish that wins only standing, `yes` for a fight over one state |
| **Declared war** | A war for one of the rivalry's outcomes | `create_wargoal` and the declaration `[docs]`; see "When a rivalry becomes war" |

**The court's balance.** For realms whose rivalry is the central question of their court, HOI4's balance of power (`common/bop`, `set_power_balance`, `add_power_balance_value`) `[docs]` holds the realm's war party and peace party. ZIN's interim `zin_court_balance` is unused today.

- Each move pushes the balance.
- At the war party's end the realm presses harder and pays in stability.
- At the peace party's end it seeks judges and marriages and loses face.
- The ranges give their own modifiers.

A country has one balance at a time, so only realms with no other balance get it. The lore lane names them in `conflicts.md`.

**The player's view.** A scripted GUI, the quarrels panel (working label), shows each of the player's live rivalries:

- its forms;
- its pressure and standing;
- the last moves on both sides;
- the actions open now.

It follows `hoi4-scripted-gui`, with a concept picture of the whole window first. The decisions below are the actions behind its buttons.

### When a rivalry becomes war

A rivalry reaches declared war only when all of these hold:

1. **Hot enough.** Its pressure is at the top.
2. **Has a war outcome.** It lists at least one war outcome.
3. **Has a real aim.** The aim is one of those outcomes, and the era and the two realms' sizes allow it.
4. **Free to fight.** The attacker is at peace or in no larger war.
5. **Within the bounds.** The limits of "Keeping it bounded" allow it.

Most rivalries spend most of their years in the forms above.

The attacker's court then meets the quarrel. A human sees an event; the AI resolves it by weights. The choices:

- **Press it.** Open a war for one of the allowed outcomes. The AI weighs each outcome by the strength ratio and its temper.
  - **Land:** a `take_state_focus` war goal on each disputed state.
  - **Tribute:** a war whose terms leave the loser paying tribute instead of ceding land. The loser becomes the winner's tributary, as a subject of the diplomacy spec's tributary kind if that spec defines one. Otherwise it is a pair of dynamic modifiers that move part of the loser's output and recruits to the winner `[unverified]`. Its length comes from the parties (see "War length").
  - **Vassalage:** `puppet_wargoal_focus`, only when the target holds no more than a third of the attacker's states.
  - **Union:** only from a crown dispute, or from an heirless crown with a married house. The war decides whose house rules both. The winner annexes the other realm or holds it in personal union as a subject, as its lore says.
  - **Full conquest:** `annex_everything`, only where the rivalry's lore is a war of absorption or extinction, and only against a realm no larger than half the attacker. It is always subject to the overreach line (limit 4).
- **Demand it.** A demand goes to the target: cede, pay, or refuse. The AI yields when the strength ratio is well against it and no ally will stand by it. A refusal costs the demander standing unless it acts.
- **Step back.** The rivalry falls back to a form short of war. A grasping ruler pays in stability; a cautious one gains a little.

The war carries the flag of its rivalry, so its peace, its counters and its truce know where it came from. For the diplomacy spec's peace-breaker penalty it counts as a story war, but only for the meter: the stability penalty still applies, and the meter's +2 does not. A storm of small wars must not move the story clock. The meter's own `wars` source already counts only wars with a major.

### War length: from the cause and the parties

No regional war ends on a shared clock (answer 282).

**The four tempos.** The rivalry's tempo sets the frame of a war:

- **Swift** (days to weeks): a raid answered, a succession seized, a fort stormed, a pretender put on a throne. It ends when the aim is met or plainly fails: the capital or the state is held, or the stroke is beaten off.
- **Campaign** (months to a few years): a war for land or tribute between realms of a size.
- **Long** (years to decades): crown wars between equals, faith wars, wars of absorption.
- **Standing** (generations): the hostility never formally ends and the borders hardly move.
  - It lives in the forms short of war. Flare-ups come as border wars, raids and swift wars, and truces break and are sworn again.
  - Where the lore says two realms have been at war in name for generations, a declared war may stay open on a frozen front: both sides hold their lines and neither presses. At most a handful exist in the world, because every open war costs AI work `[unverified]` (see "Performance").

**What moves a war's length inside its tempo:**

- **The strength ratio:** a lopsided war ends fast, an even one drags.
- **The border:** terrain and forts.
- **Allies:** whether they come.
- **Tempers:** bold rulers press, cautious ones seek terms.
- **Endurance:** war support and manpower.
- **Interruptions:** a ruler's death, or a bigger war drawing one side away.

**How a war ends.** It ends when one of these happens:

- the aim is met: the disputed states, or the capital for vassalage, union or conquest, held long enough to dictate terms (realm life G6);
- one side's will fails;
- the parties' situation changes.

The terms follow who holds what, within the war's outcome. A conquest war that ends without the capital gives only what is held of the disputed states.

**Truces come from the war, too:**

- A swift war's truce lasts until the next provocation.
- A long war leaves both sides exhausted for a generation.
- A standing feud's truces break and are sworn again. Each lasts as long as:
  - the tempers of the rulers who swore it;
  - an oath, a marriage or a hostage heir that binds it;
  - a judge who stands behind it.

**Tribute lasts as long as the parties make it last:**

- until the tributary grows strong enough to refuse;
- until a new ruler refuses;
- until a horde that took it moves on;
- for the life of the ruler who swore it.

Exhaustion follows a war in proportion to what it cost each side, as a war-weariness idea scaled by casualties and length.

### Keeping it bounded: no blobs

The owner wants action, not a map that collapses into a few empires. These limits hold under every rule:

1. **Only what the war was for.** A regional war's peace gives only the outcome it was fought for:
   - land: the disputed states;
   - vassalage, tribute or union: the subject;
   - full conquest: the whole realm.

   The ZIN peace file adds a strong negative AI desire for any peace action beyond the war's outcome, in any peace of a war flagged as regional. The file is `zin_peace.txt`, through the engine's `peace_ai_desires` `[vanilla-confirmed 1.20.1]` (`common/peace_conference/ai_peace/00_misc.txt`). A human winner keeps the engine's free hand but pays the overreach cost of limit 4.
2. **Wars end by their cause.** This is the rule of "War length": no regional war outlives its aim or its parties' will, and none ends on a clock.
3. **Truce and exhaustion** follow each war by its cost, as above. A rivalry's pressure falls after a war by what the war cost both sides.
4. **Overreach draws a coalition.** The line is crossed by a realm that is not a story power and either holds more than 30% of its land's states or has grown by half since 1748. While it stays over the line:
   - it can open no new regional war;
   - it wakes the land against it: its neighbours in the land guarantee one another;
   - they gain the cause `zin_cb_overmighty` against it.
5. **Caps on how many at once.** These count declared regional wars and border wars; quiet standing feuds do not count.
   - Each land holds at most two declared regional wars at once, three in a busy land from E3.
   - The world holds at most twelve declared wars and border wars together in E1 and E2, and twenty from E3.

   This also bounds the AI's front work (see "Performance").
6. **Realms come back.** Lost realms return through exile (G9) and risings (G5). A realm that returns starts a lost-land rivalry with whoever holds its old states. So a land that loses realms in one decade tends to regain some in the next.

Story powers are not bound by limit 4. Their growth is the story's, and it is measured separately.

### The director: no idle corner

Each land keeps a calm counter: the months since its last notable beat. A notable beat is any of:

- a rivalry move;
- a war or border war begun with a realm of the land as attacker or defender;
- a state changing owner;
- a world event of the land;
- a realm-life crown event: a ruler's death, a usurpation, a rising or a return.

When the counter passes the land's idle limit, the director picks the land's next beat within two months. The limit is 12 months in E1, 9 in E2 and 6 from E3, doubled for narrow lands.

The director never starts, forces or hastens a war (answer 282). A war needs a real cause and aim, and only a rivalry's own pressure brings one. It picks from beats that need no war, in this order:

1. the next move of the hottest rivalry in the land, short of war: a standoff, a toll fight, a plot, a scheme, a raid, a refugee push;
2. else a world event of the land's families that has not fired there in the last three years;
3. else a migration from the nearest land at war.

Every candidate already has its reason, so the pick needs no extra lore.

A build check makes sure every land has enough candidates:

- **world events:** at least six beats in every era, for every land;
- **rivalries:** in busy and narrow lands, at least two usable in each era, with at least one form short of war each.

### World events

Each land draws from shared families, and each event is written for that land: its peoples, its climate, its history. A family's chance per land per year rises with the era and with its conditions. After it fires in a land, the chance falls there for a year.

| Family | What happens | Shaped by | Reaches |
| --- | --- | --- | --- |
| Crises | Hard years: a harvest fails, a road closes, a mine floods, a city burns, the wells run low, an ice year, a storm year at sea | The land's climate and economy (each land has its own list); war in the land doubles the chance | One realm or a few neighbours: stability, factories or supply for a season. Choices to spend stockpiles, call kin or ride it out |
| Intrigue | Plots that belong to no rivalry: a councillor's treason, a guild's conspiracy, a forged charter, a spy caught with letters from an unknown hand | Court corruption, a weak or young ruler, foreign envoys at court | One court: stability, political standing, a councillor lost or won. It can open a temporary rivalry when the hand behind it is found |
| Migrations | Peoples moving: refugees from the fronts, clans driven south by a hard winter, orc warbands wandering, horse peoples on the grasslands, island fleets looking for a new shore | War in a neighbouring land (refugees follow the fronts in E3), hard years, the people's own ways | The land they reach: manpower and unrest. Choices to settle, hire, turn away or drive off. Turning them away can open a raid rivalry |
| Plagues | A sickness starts in one state and spreads along neighbouring states month by month | Wars, sieges, migrations and great cities raise the chance | Up to twelve states at once: manpower losses, a state modifier and lower supply. Quarantine and healer choices for each realm it reaches. It burns out as it runs short of new states |
| Magic events | Wards flicker near the Great Wall, a dragon is seen, an old grove wakes, a holy place shines, the dead stir at Umbravel's edges | The magic spec's six rules and its "what stays hidden at start"; the Gathering Dark | The magic spec's effects (zin_world 30 to 69). This spec only schedules the land's share; the magic spec decides what may happen |
| Dynastic turns | Realm life owns the crown events (G1 to G4, G7). This spec adds the cross-realm turns: an heirless crown with a married house next door (a union offer or a claim), a disputed regency claimed by a neighbour | Realm life's own conditions | The two crowns. It feeds the opportunity classes above |

**Text direction:**

- **Voice.** These are the ordinary griefs, schemes and chances of a land, seen by the people in it: merchants, reeves, clan elders, temple keepers, sailors, spies. They are never a summary of a changed map.
- **Intrigue and magic.** These show what witnesses saw, overheard and fear. They never name what is hidden.
- **Story limits.** Before the reveal no text hints at Afrit, and none shows Einar before CP 02.
- **Options.** They range from plain practical answers to a ruler's proud, sly or bitter reply, in the voice of the realm's people and its ruler's temper.
- **Wording.** Final wording belongs to implementation.

### Under the three rules

`zin_rule_historical_path` keeps its meaning. Under every option this system never acts on a human player's country: a human sees events and decisions and chooses.

- **HISTORICAL:**
  - Rivalries with a historical beat play it inside its window, as the path's AI takes historical choices.
  - Rivalries without one move by pressure through their forms. Their declared wars reach only land or tribute; vassalage, union and full conquest come under HISTORICAL only through designed beats.
  - Realms that own a checkpoint (the historical path's owner column) neither attack nor are attacked in a declared regional war before their checkpoints have fired. Forms short of war and border wars are allowed where they fit their own story.
  - This keeps the chronicle intact while every corner still moves.
- **PLAUSIBLE:**
  - Historical beats weigh three times the other choices, down to one and a half once `zin_path_divergence` reaches 50.
  - Rivalries may reach every outcome they list.
  - The checkpoint owners are protected only until CP 11.
- **FREE:**
  - Every rivalry moves by its pressure alone.
  - Only the no-early-great-war rule and the start situation bind.

Each designed regional beat records its own state in the checkpoints' manner, with a latest date: 0 pending, 1 historical, 2 diverged, 3 skipped. It never adds to `zin_path_divergence` and never stalls the path. The long runs report the beats beside the checkpoints.

A second game rule, `zin_rule_world_activity`, sets the intensity: CALM, LIVELY (the default, answer 281) or WILD. It scales the pressure drift, the event chances and the caps. It also makes the A/B performance run possible (see "Performance").

### The Fifth Age checkpoints

The path does not end at the coronation. From CP 26 the historical path runs a second age of checkpoints on the same machinery:

- the same four states;
- a latest date for each;
- the watchdog;
- predecessors resolved, not historical.

The rules:

- **Numbering.** The Fifth Age checkpoints follow the last Fourth Age checkpoint in `path_checkpoints.json` (today CP 27, the fall of Aenor) and carry `age: 5`.
- **Dates.** Windows count from the day CP 26 resolves, not from fixed dates, so a late or diverged coronation moves them with it.
- **Branches.** Each Fifth Age checkpoint names the Fourth Age outcomes it belongs to:
  - the Golden Cause;
  - Children of Volgan;
  - the Ashen Throne;
  - each proposed outcome of the endings spec.

  Every outcome has its own set, so a world that ends the Fourth Age another way still has a Fifth Age to live.
- **Divergence.** The Fifth Age keeps its own measure, `zin_path_divergence_5`, so the Fourth Age's measure stays the record of the Fourth Age.
- **Approval gate.** A Fifth Age checkpoint is forced under HISTORICAL only once the owner has approved it (answer 275: "Lanes propose, I approve"). The data carries the approval row of `owner_answers_20261121.md`. An unapproved checkpoint is built as a PLAUSIBLE-style lean: weighted, never forced.

Proposed slots for the lore lane to fill, each from a *Fifth Age Seeds* direction or the frame:

1. **The settlement:** the postwar peace among the kingdoms that fought together.
2. **Aenor's successor crowns:** the broken union's realms, restoration claims and the realm of Parim.
3. **The temples question:** the former temples, their believers, the council's surviving agents. After CP 17 this is safe to name.
4. **The necklace:** a dispute over Roka's necklace that offers outcomes and never states its effects.
5. **The Ember hunt:** the remnant of Volgan's order.
6. **The Gala after Lerion.**
7. **A new theology.**
8. **Each land's own arc** from `conflicts.md`.

Each slot has two to four checkpoints, spread from E4 to 1800 so that every five years has at least one. Each pairs with world events, rivalries, focus branches, and decisions or missions of the owning realms (answer 274).

### Decisions and missions for players

A player's realm sees its live rivalries in the quarrels panel and in a decision category behind it (working label: the old quarrels). The actions follow the rivalry's forms; a rivalry offers only the ones it lists.

**Standoff:**

- **Mass on the border.** Needs divisions in the border states for a time. It wins standing if the rival does not answer in kind.
- **Recall the envoys.** Costs relations and trade.

**Tolls:**

- **Raise the tolls.** Income and supply against the rival's trade, at the price of the road's own merchants.
- **Open another road.** Construction and a treaty with a third realm.
- **Smuggle past.** Coin, with a discovery risk.

**Intrigue:**

- **Send agents.** Operations through the agency, or a plot for realms without one. Costs coin and operatives, risks discovery and standing.
- **Root out their spies.** Stability and watchfulness.

**Schemes:**

- **Offer a match.** Binds or claims, through realm life's marriages.
- **Shelter a pretender.** Their support grows; the rival's pressure rises.
- **Back the usurper.** Equipment and coin to the rival's ambitious captain.

**Faith and settlers:**

- **Protect the shrine** or **close the pilgrim road**.
- **Send settlers** onto the disputed land. Manpower and years toward a claim, then a core.
- **Receive or turn back** the refugees pushed over the border.

**Raids:** the night raids where the realm can raid.

**War:**

- **Press the claim.** Needs divisions beside the disputed states. It opens a war for one of the rivalry's outcomes, which the player chooses. Costs army experience and war support. The cost rises against a stronger rival; a held claim or core lowers it.
- **Demand it.** Costs political power and relations with the target's friends. It fails at once if the target has a great power's guarantee.

**Ending it:**

- **Seek a judge.** A third realm of the land, or a great power, arbitrates. Pressure falls, and the judge gains standing. The judge may rule against you and keep a disputed state in its own hands while its ruling stands.
- **Bury the quarrel.** Needs a marriage, a shared faction or a common enemy. The quarrel sleeps until the other side's ruler changes. Costs stability and political power, more under a grasping ruler.

**Missions:**

- **Hold the march.** After a war that took a disputed state, keep it and the states beside it garrisoned for half a year. The state becomes a core. Failure gives the rival a lost-land rivalry at once.
- **Outlast the standoff.** Keep the border manned without war until the rival blinks. Standing is won or lost.
- **The toll war.** Keep the road closed against the rival's caravans until its merchants press their ruler for terms.

Crisis decisions follow the families:

- quarantine, paid in supply, factories and stability against the spread;
- receive or turn away migrants;
- answer an intrigue: purge, pardon or use it;
- answer a magic event in the way the magic spec allows.

The AI takes the same actions by the same pressure, standing, means and temper factors as the moves.

### Achievements

Working keys and difficulty. Each needs a 64x64 icon in ZIN's icon style.

| Key | Condition | Difficulty |
| --- | --- | --- |
| `zin_ach_wa_small_unbowed` | As a realm of three states or fewer in 1748, survive three rivalries with larger realms through 1790, holding every state you started with | Hard |
| `zin_ach_wa_judge_of_the_land` | Arbitrate five quarrels of your land as judge between 1760 and 1800 without fighting a regional war yourself | Hard |
| `zin_ach_wa_cold_hundred` | Keep a standing feud alive for thirty years without one declared war, and end with the better standing | Very hard |
| `zin_ach_wa_crown_by_cradle` | Win a union through a marriage and a sheltered pretender, without declaring the war yourself | Very hard |
| `zin_ach_wa_plague_wall` | Stop a plague that reached your realm at three states or fewer, with no ally's help | Medium |
| `zin_ach_wa_overmighty_broken` | Lead a land's coalition that takes back every state from an over-mighty realm (limit 4) | Hard |

## Performance

The owner allowed whole-world visits only for realm life's monthly pulse in four weekly batches (K34). This system adds no new world loop.

- **Per realm.** In its realm-life visit, each realm updates only its own rivalries: at most four per realm, stored on the country. It makes at most one move per rivalry, and adds its land's running totals. That is one extra call in realm life's batch, a few checks per realm per month spread over four weeks.
- **Per land.** The director runs once a month inside the world tick, as a loop over the thirteen lands' global counters. Its war checks run only for rivalries at the top of their pressure.
- **Event hooks.** `on_declare_war`, `on_peaceconference_ended` and `on_annex` (all `[vanilla-confirmed 1.20.1]`, `common/on_actions`) update the counters, the calm clocks and land membership. `on_state_control_changed` is not used: it fires constantly in war.
- **Plagues.** The spread visits only infected states and their neighbours: at most twelve infected states per plague, and one plague per land.
- **Engine cost of wars.** The caps of limit 5 bound the number of fronts the AI manages, and so do the forms short of war, which cost the AI nothing. Every open war adds AI theatre work, and HOI4 1.20's theatre AI is where fault L8 crashed (`docs/plans/longrun/faults.md`). Frozen standing wars are capped for the same reason. This system ships only after the L8 fix and a long run without that crash.
- **Budget:**
  - In the Linux observer, the same seed with `zin_rule_world_activity` CALM against LIVELY is no more than 5% slower in in-game days per real minute.
  - Peak resident memory stays within the run's 6000M ceiling.
  - No new error line repeats more than once a month.

## How the long runs measure it

The long-run harness (`tools/longrun/`) already writes decade maps and per-chunk reports. For this system the scripts add cumulative global counters per land, and the saves carry them:

- `zin_wa_n_<land>_move_<form>`: one per form, from the standoff to the border war;
- `zin_wa_n_<land>_war`;
- `zin_wa_n_<land>_crisis`;
- `zin_wa_n_<land>_intrigue`;
- `zin_wa_n_<land>_migration`;
- `zin_wa_n_<land>_plague`;
- `zin_wa_n_<land>_magic`.

`analyze.py` gains a table per land and per decade:

| Measure | Source |
| --- | --- |
| Rivalry moves, by form | the counters |
| Declared wars and border wars begun, and how each ended | the counters, cross-checked against new wars in the monthly saves |
| How long each war lasted | the war's first and last save; reported as a spread, swift to standing |
| States that changed owner | owner differences between consecutive monthly saves |
| Crises, intrigues, migrations, plagues, magic events | the counters |
| Realms with land | the saves |
| Largest non-story realm's share of the land | the saves |
| Idle windows | five-year windows with no rivalry move, war, owner change or world event |
| Designed regional beats | their states, as for the checkpoints |

Targets per land per decade (proposed, at LIVELY). War counts are a check on the causes, not a quota: nothing forces a war to meet them.

| Class | Rivalry moves | Of them short of war | Owner changes | World events | Realms with land | Largest non-story share |
| --- | ---: | ---: | ---: | ---: | --- | --- |
| Busy | at least 12 | most | at least 1 | at least 4 | at least 70% of 1748's, counting returns | at most 30% |
| Narrow | at least 5 | most | none required | at least 3 | at least 70% | at most 35% (Volgan's dominion excluded) |
| Still | 0 | n/a | 0 | at least 2 | unchanged | n/a |

E1 is held below these: in its first two years a busy land needs only half the moves. That keeps the seeming peace.

Each of these is a fault row in `faults.md`, sent to the lead with the chunk's table:

- an idle window in any land;
- a busy land with no declared war or border war in a decade, which points to missing causes, not to a missing war;
- wars that all last alike: the spread of war lengths in a decade collapses into one tempo;
- more than three regional wars ending in the same month, other than through a story peace;
- a share above the cap;
- a historical checkpoint that resolved historical without the system but not with it, on the same seed.

## Implementation

Proposed. Nothing is built until the owner or the lead accepts the design.

**Builder module:** `tools/content/modules/world_activity.mjs` (new), run after realm life, diplomacy, institutions and the historical path.

**Data:**

- `tools/content/data/world_activity.json`: eras, land classes, forms, drifts, chances, caps and the event families' per-land lists.
- `tools/content/data/world/rivalries.json`: the ledger, transcribed from `docs/world/conflicts.md`.
- The Fifth Age rows go into `tools/content/data/path_checkpoints.json`.

**Writes (generated):**

- `common/scripted_effects/zin_world_activity.txt`:
  - `zin_wa_realm_visit`, `zin_wa_move`, `zin_wa_tick`;
  - `zin_wa_open_war`, `zin_wa_close_war`;
  - `zin_wa_plot_step`, `zin_wa_settle_step`, `zin_wa_plague_month`.
- `common/scripted_triggers/zin_world_activity.txt`.
- `common/script_constants/zin_world_activity.txt`.
- `common/dynamic_modifiers/zin_wa.txt`: tolls, plague, war-weariness, migrants, settlers.
- `events/zin_wa.txt` (namespace `zin_wa`).
- `common/decisions/zin_wa.txt` and its category.
- The quarrels panel: `interface/zin_wa_quarrels.gui`, `interface/zin_wa_quarrels.gfx` and `common/scripted_guis/zin_wa_quarrels.txt`.
- `localisation/english/zin_wa_l_english.yml`, with the other languages through the language-copies module.

**Hooks into existing modules:**

- **Realm life:** one call in the visit, plus the plot, scheme and raid events it already owns, aimed at rivals.
- **World tension:** a step in the tick after the story runner.
- **Diplomacy:**
  - the causes, through `zin_diplo_grant_cb`;
  - the peace AI block in `zin_peace.txt`;
  - the peace-breaker exemption;
  - the court balances in `zin_bop.txt`;
  - the tributary subject kind;
  - the operation scorers aimed at rivals.
- **Institutions:** the night raids' targets.
- **Economy:** the toll fights on its roads.
- **Rules:** `zin_rule_world_activity`.
- **Historical path:** the Fifth Age rows and the regional beat records.

**Dependency:** `zin_diplo_grant_cb` is still the empty stub in `common/scripted_effects/zz_zin_pending_effects.txt`. The diplomacy causes must exist first.

**Engine checks.** `[docs]` means the installed `documentation/effects_documentation.md`.

- `[docs]`:
  - `start_border_war`;
  - `create_wargoal`;
  - `add_ai_strategy`;
  - `start_civil_war`;
  - `set_power_balance`;
  - `add_power_balance_value`;
  - `white_peace`.
- `[vanilla-confirmed 1.20.1]`:
  - the peace AI file;
  - `common/operations`;
  - `common/raids`;
  - `common/bop`.

**Not yet confirmed.** These go into the first Linux test, before the design leans on them:

- `[unverified]` whether a border war's on-win effect fires for border wars between AI realms under 1.20.1;
- `[unverified]` whether a strongly negative AI desire keeps the AI from taking more than the war's outcome;
- `[unverified]` whether the AI launches the night raids;
- `[unverified]` whether the operation scorers can aim AI agencies at live rivals;
- `[unverified]` the AI's behaviour and cost in a declared war left open on a frozen front.

For each, the fallback is ZIN's own event-driven form: realm life's raids, the plot chain, and a standing feud kept in forms short of war.

**Weights:** every AI weight in this system goes through the audit-patch-compare cycle (`hoi4_ai_probability_auditor`, named scenarios) before it ships.

## Acceptance

1. **Observer run.** HISTORICAL, LIVELY, 1748.3.1 to 1800.1.1:
   - no idle window in any busy or narrow land after E1;
   - every land within its targets for each decade;
   - most rivalry moves short of war;
   - checkpoints 02, 05, 06, 08, 09, 11, 16, 17, 19, 25 and 26 historical, as without the system;
   - `zin_path_stalled` never set.
2. **No early great war:** under every rule, no regional war has a major on each side before `zin_war_of_last_crowns`.
3. **No blobs:** in the same run, no non-story realm holds more than its class's share in any decade save, and in a busy land realms with land never fall below 70% of 1748's.
4. **Bounded peace:** in every regional war's peace, nothing beyond the war's outcome changes hands unless a human won it. Every outcome of answer 281 (border war, land, tribute, vassalage, union, full conquest) occurs at least once in the 1748 to 1800 run, each in a rivalry whose outcomes list it.
5. **Lengths from causes:** war lengths span the four tempos, and every tempo occurs:
   - at least one swift war ends within a month;
   - at least one standing feud lives through the whole run without its border moving;
   - no month ends more than three regional wars, other than through a story peace.
6. **Every form in use:** every form of "How a rivalry plays out" occurs in the run, in a rivalry that lists it. The director starts no war.
7. **Performance:** CALM against LIVELY on one seed is no more than 5% slower in days per real minute, with no new repeating error line and no crash.
8. **Story protection:** under HISTORICAL, no checkpoint owner attacks or is attacked in a declared regional war before its checkpoints fire.
9. **Fifth Age:**
   - every Fifth Age checkpoint resolves by its latest date + 30 days in HISTORICAL and FREE runs;
   - an unapproved one is never forced;
   - a world that ends the Fourth Age on another ending reaches its own Fifth Age checkpoints.
10. **Builder tests:**
    - every rivalry cites a section of `conflicts.md` and lists at least one form;
    - every disputed state exists;
    - every land meets the director's candidate minimum;
    - every rivalry's window lies inside the game's span.

## Open questions

All proceed on the proposal; the owner's answers go to `owner_answers_20261121.md`.

1. How much war in the seeming peace? **Proposal, in use (the lead, answer 281):** every form short of war and border wars anywhere; declared wars only in the remote lands, until the Grey Ford truce breaks.
2. The over-mighty line. **Proposal, in use (the lead, answer 281):** 30% of the land's states, or growth by half, for any realm that is not a story power.

Settled by the owner:

- **Answer 281:** the default intensity is LIVELY, and regional wars may end in every kind of outcome their lore and region justify.
- **Answer 282:** war lengths, truces and tribute come from the cause and the parties, and the director starts no war.
- **Answer 284:** rivalries play out mostly short of war, through HOI4's features and ZIN's own mechanics.
