# Noris: the focus-tree rework (plan)

**Status:** approved by the lead on 28 November 2026 under answer 286 (built after Coldor); its lore stays proposed. Written 28 November 2026 by the lore lane, written to the brief `docs/plans/major_rework/brief.md` with Aenor's plan (`docs/plans/aenor_rework/plan.md`) as the pattern and Mirolon's and Coldor's plans as the next examples. It is plan-only: no gameplay file, spec or tree was edited. By owner answer 286 the lead approves design plans against the owner's answers. Every new lore element is marked *proposed*. No text names Afrit or the Hidden Council before `zin_afrit_revealed` (the King of the East is "the Deliverer" or "King Aurevan" through `zin_loc_deliverer`), and none names Einar before `zin_einar_named` (after it, "the stranger").

**Rules applied:** owner answers 273 to 275, 281 and 282, 284, 286 and 287, as in Aenor's plan; answer 15 (the retired borrowed names are gone: Naamis for the old partner of the Eighth Well); answer 26 (the War of the Seven Wells burns on the first day, Noris and Stabilo each with a client); answer 22 (the well-lords' look: rock-cut wells, under-channels, veiled riders); answer 116 (Noris and Stabilo are the large desert realms by land); answers 247 and 252 (the basin's strange neighbours return as they were); K64 and K68 (roots).

**Base material:** the realm file `docs/world/realms/east_lands.md` (§3 the well-lords and the highland basin, with Stabilo, Drak, Stravio and Naamis), the conflict map `docs/world/conflicts.md` §10 (`east_seven_wells`, `east_caravan_roads`, `east_lids_of_old`, `east_red_well`, `east_bronze_ox`, `east_upturned_diadem`, `east_lamps_heirs`, `east_stravio_pledge`, `east_thunder_salt`, and the court balance), the mechanic `docs/specs/04_mechanics/eastern_kings.md` (roads, charters, rivalry, lean, the friends, the coalition, the King of the East, the unified East, the South Lands), the current spec `docs/specs/05_focus_trees/major/noris.md`, the layout pass `docs/plans/focus_layout/noris_k189.md`, the Fifth Age proposal (F07, F16, F18), and the men's system `docs/specs/04_mechanics/peoples/men.md` (the riders variant).

**MCP baseline (read-only, taken this session):** `hoi4.focus_inspect` on `common/national_focus/zin_noris.txt` (revision `82c3da8a…`): 112 focuses, 31 columns by 14 rows, layout verdict pass, score 100, no diagnostics. `node tools/content/checks/focus_substance.mjs --tree zin_noris`, strict substance by route: the Desert Throne 42% (45 focuses with the Question and its routes), the Salt Road 14%, the Wells of the South 50%, the Eighth Well 71%, the Riders of the Sand 29%, Temples and Gold 38%: about 40% by focus count (the lead's ranking gave 54%). The tree has 14 claims, all in the war branches and none before the Question; it has no cores, war goals or subjects, and no identity change except the unification.

---

## 1. What the tree is for

### The player's problem on 1 Thaw 4A 1748

Noris is the realm of the well-lords of the highland basin: 33 states on the Noris Rise and its basin, about 10 million people, seat Ushqaar, the city cut into the red cliff over the basin's deepest well-shaft. The seven tribes' keepers choose the Well-Keeper; under roster v2 he is Saab-Uuraq of the tribe of Ushqaar.

- **It is at war on the first day.** In the drought of 4A 1744 to 1746 Stabilo's league bought the Seven Wells (the Saab-Biir) from the dying caravan-houses and lidded them in bronze; in 4A 1747 the well-lords' riders broke the lids. Stabilo and its client Drak fight Noris and its client Mostok over the wells of the Alodale. It is a war of raids, wells and caravans rather than of fronts, and historically it ends in a treaty on the wells within one to three years.
- **The oath that made Noris binds it.** After Dardan the tribes broke the iron lids the Kalioth had set on the wells and swore at the Seven Wells that water would never belong to one man. The lords are keepers, never owners. A Well-Keeper who lids a well loses the tribes.
- **The Gourd-Bearers can say no.** The well-sworn riders guard the wells and the caravans and may refuse to fill the gourd for a war they think unjust.
- **The Eighth Well is half empty.** Naamis, its partner, leaves the league on the first day rather than send its men to fight over water.
- **The basin's neighbours sell their secrets.** Rakhud's guides cross the Alodale and are killed if they choose a side; Shaarud's snow-sheds feed the wells; Yaalkhoor sells the way through the Turns; Rakhool's night riders sell passage; Nuurkhaar's lava paths and sulphur; Zaahduum's gold heaps, which wake the Kaar.
- **The friends are generous.** The Deliverer's temples lend money in every eastern city, and Stravio holds the deeds.
- **The age turns on one question.** When the King of the East is proclaimed (CP 17), Noris must ride for him, shield the East against him, or make the East one realm under Ushqaar.

### The big choices

1. **How the wells war ends:** the treaty on the wells (the lids off and the wells open to all caravans), or the wells taken "by the axe, not by contract".
2. **Who speaks in the hall of running water:** the Lance (the riders who press the roads and the wells) or the Gourd (the Bearers who refuse an unjust war), as a living balance of power (section 5.3).
3. **How far the Eighth Well reaches:** Naamis brought back, the great kingdoms courted, and perhaps the Eighth Well Crowned.
4. **What Noris does with the deep sand:** buy the Turns, pay the night passage, guard the Red Well, buy the lava paths, and keep or break the law against the gold heaps.
5. **The Question of the East:** kneel, refuse (and lead the Upturned Diadem), or unite the East.
6. **After the King (Fifth Age):** race Stabilo for the Lamp's Heirs, take Stravio's deeds, find the Thunder Salt, and perhaps become One King in the East.

## 2. Lore basis

| Element | Status |
| --- | --- |
| Noris is an eastern great power of the desert; it leads the Eighth Well; its rival is Stabilo; they grew rich on the caravan roads opened about 4A 600 to 780 | established (working table; *Fourth Age Chronology*) |
| Noris camel warriors are a tradition of men | established (*Peoples of Aoaz*) |
| The War of the Seven Wells on the first day | established (answer 26) |
| The eastern coalition crosses the Rift (CP 14); the King of the East is proclaimed and states of the East still resist him (CP 17); the King dies in Parim's palace (CP 25) | established |
| Seat Ushqaar; the seven tribes; the Seven Wells' oath; the War of the Lids of 2A 1188; the Gourd-Bearers | K68 roots, chapter canon (seat renamed from Furvior) |
| The Well-Keeper Saab-Uuraq (roster v2; today's court still has King Rasiq ben Tumek of the Khadi line) | proposed (roster v2; the joint apply settles the name) |
| Naamis for the old partner of the Eighth Well | established (answer 15) |
| The neighbours' hooks (the Weighed Peace, Guides of Both Sides, the Snow-Sheds, the Turns, Safe Passage by Night, the Lava Paths, the Gold Heaps) | proposed (realm file) |
| The Caravan War of 4A 1756 to 1759; the Upturned Diadem | proposed (eastern kings spec) |
| The Lamp's Heirs (F07) and the Thunder Salt of 4A 1794 (F18) | proposed (Fifth Age proposal; F18 accepted by the lead with batch 1) |
| The Oath of the Wells, the Under-Channels and the Gourd and the Lance as mechanics, every focus, decision and number below | **proposed** |

## 3. Rules for the whole tree

- **Strict substance**, as in Aenor's plan §3.
- **The first-day war is the only war on 1 Thaw 1748.** No other focus before the Question starts a war; the Caravan War and the war routes keep the mechanic's peace gates.
- **The Oath of the Wells binds Noris's own play** (section 5.1): a well Noris takes is opened to every caravan and army. Any effect that would leave a well lidded under Noris's hand runs the oath's crisis.
- **The secret.** As above. Which eastern kings follow the King of the East is open in the vault: the tree offers both answers and never states one as history except through the historical-path checkpoints.
- **Names.** The keys and texts that carry the retired or replaced names are renamed: `harbours_of_gondolin` becomes `harbours_of_naamis`, `friendship_with_gondolin` becomes `naamis_returns`, `gondolins_watch` is cut, `throne_of_furvior` becomes `the_well_keepers_seal`, `furvior_queen_of_roads` becomes `ushqaar_queen_of_roads`, `one_east_under_furvior` becomes `one_east_under_ushqaar`, and `house_of_esiur` becomes `the_seven_keepers` (Esiurth is a realm of the far coast under roster v2). The old clan names (Esiur, Furan, Kersi) are dropped as clans: Rider-General Tumo Furan and Alodar Kersi stay as persons.

## 4. The meters and how each drives play

| Meter | Drives |
| --- | --- |
| **The tribes' accord** (`zin_noris_clan_accord`, exists, start 45; shown as the Seven Tribes' Accord) | Stability and conscription (the dynamic modifier); at 20 or less *Unrest in the Tents*; the Tent Moot's choice of the next Well-Keeper; the price of the tribes' levies. |
| **The Gourd and the Lance** (new balance of power, section 5.3) | Whether Noris may make war without a cause; the Bearers' refusal; the tribes' quarrel; the succession's leaning. |
| **Road influence, charters and rivalry** (the eastern kings mechanic) | Caravan wealth, the charters, the Caravan War's gate at rivalry 90. |
| **Lean** (`zin_east_lean`) | Invitations into the Eighth Well, the Crown's protection, and which courts refuse the King of the East. |
| **Footholds** (`zin_footholds`, the Afrit spec) | Whether Noris kneels or refuses; the temples' leverage. |
| **The wells** (state flags of section 5.1) | Causes, supply, the oath's crises; the Treaty on the Wells. |

## 5. Noris's own mechanics

### 5.1 The Oath of the Wells (Noris's unique mechanic, proposed)

**Premise:** water belongs to no man. Noris can never own a well; a well it takes is opened to every caravan and army, which helps its enemies' supply too; a lid set anywhere in the East gives Noris a cause, and a Well-Keeper who lids a well loses the tribes (realm file).

**The wells.** The builder marks the East's well states from the key sites (the Saab-Biir of the Alodale, the Red Well, the Bitterwells, the basin's great wells, and every South Lands oasis state; the map lane names them by place). Each carries one of three state flags: `zin_well_open`, `zin_well_lidded` (with the lidder as a state variable) or `zin_well_dry` (a shed failed, a channel cut).

**What the oath does:**
- **A lid gives a cause.** When any realm lids a well (Stabilo's league by its tree or by contract; the mechanic's `zin_east_lid_well`, requested), Noris gains a claim on that state and the decision *Break the Lid* (a border war over that one state, section 15.1). It needs no Gourd-Bearers' consent: a lid is always a just cause.
- **A taken well is opened.** When Noris takes a well state, the well is opened: every country's armies get the state's supply bonus there, and Noris's tribes gain accord (+3).
- **Noris may not lid.** If Noris lids a well (the decision exists, so the choice is the player's), the tribes rise against the Well-Keeper: accord −40, the Gourd-Bearers refuse the gourd for a year, and the Tent Moot may depose him (an event: the Moot elects the candidate of the other side of the balance).
- **The Treaty on the Wells** (the historical end of the wells war): every lid in the treaty's wells is broken and the wells are opened to all caravans; Stabilo loses its claim to own them, and Noris's road influence on the Well Road +20.

**Display:** a decision category with a small value table (the East's lidded wells and their lidders). It needs no scripted GUI.

**Engine evidence:** state flags and variables, `start_border_war`, `add_state_claim`, state-scoped dynamic modifiers [docs].

### 5.2 The Under-Channels (Noris's second mechanic, proposed)

**Premise:** in 2A 1188 the tribes beat Ostoroth in the War of the Lids by cutting the under-channels to its last fort. The Persian-style channels still run under the basin and the Alodale.

- **Cut the Channel** (at war): an enemy-controlled state that a Noris channel feeds takes the state modifier *Thirst* for 120 days (its forts count one level less, its garrison's supply falls, and attrition rises). The state must border a basin or Alodale state that Noris controls. It is a siege won by thirst.
- **Guard the Channels:** Noris's own channel states take a dynamic modifier against Stabilo's sappers (enemy operations' *Sap the Channels*, requested for Stabilo's tree) for a year.
- **Open the Channel** (peace): a cut channel is mended and the state's well opened; accord +2.

**Engine evidence:** `add_dynamic_modifier` on states with `days`, building-level modifiers in state dynamic modifiers, targeted decisions with state targets [docs].

### 5.3 The Gourd and the Lance (balance of power) [docs; vanilla precedent `common/bop/SWI.txt`]

The court's main question is the caravan roads and the wells (`east_caravan_roads`): the riders press the roads and the wells, and the Gourd-Bearers refuse an unjust war.

- **Sides:** the Gourd on the left (−1: the Bearers, the oath, the just war only) and the Lance on the right (+1: the riders, the roads, raids and conquest). The centre range is **the Gourd Filled**.
- **Start:** +0.20 (the wells war burns; the riders lead).

| Range | Name (working) | Play |
| --- | --- | --- |
| ≤ −0.60 | The Gourd Withheld | Noris cannot declare a war without a cause (a broken lid, a defensive treaty, a call of the Upturned Diadem); road decisions +50%; **crisis:** *The Bearers Rule the Wells*: the Bearers take the wells' keeping, and caravans of every realm pass free (road influence −10 on every road) |
| −0.60 to −0.20 | The Bearers' Word | the Oath's decisions at half cost; war support −5% |
| −0.20 to +0.20 | The Gourd Filled | every tool at its normal price; the tribes' levies at full strength |
| +0.20 to +0.60 | The Riders' Roads | road decisions and border wars cheaper; the Oath's decisions +25% |
| ≥ +0.60 | The Lance Unsheathed | border wars and raids at half cost; **crisis:** *The Tribes Quarrel*: the Bearers leave the wells, accord −1 a month while the range holds, and a tribe may ride for Stabilo's gold (an event) |

**Pushes:** each road or war decision +0.05, each Oath or Moot decision −0.05, and focuses by 0.10 to 0.20 as tabled.

**The Bearers' consent.** Under the Gourd ranges, a war that is not a just cause needs *Fill the Gourd* first (section 15.2), which costs accord or a Moot.

**The succession.** When the Well-Keeper dies (realm life, elective custom), the seven keepers choose: under the Gourd ranges a keeper of the oath; under the Lance ranges a rider-lord; in the centre whoever the *Tent Moot* or the *Keeper's Seal* route favours.

## 6. Route families

### R1. The War of the Seven Wells (block W)

**Premise:** the first-day war. **Exclusive choices:** the treaty on the wells, or by the axe. **Payoff:** the wells opened to all and the Well Road's charter, or the Saab-Biir's states taken and opened; Rakhud's guides bought; Shaarud asked to cut the melt.

### R2. The Hall of Running Water (block A)

**Premise:** the Well-Keeper, the seven keepers and the Gourd-Bearers. **Exclusive choices:** the Keeper's Seal or the Tent Moot. **Payoff:** the balance of power; the succession; a match with a neighbour's house; Mostok's Weighed Peace adopted.

### R3. The Caravan Roads (block R)

**Premise:** the five roads. **Payoff:** charters on the Rift, Lake and Sand roads; Naamis's harbours; the Gold Road undercut; the Road-Oath offered to Stabilo.

### R4. The Wells of the Deep Sand (block S)

**Premise:** the oath, the channels and the strange neighbours of the basin. **Payoff:** the Oath of the Wells and the Under-Channels; Yaalkhoor sworn; the night passage bought or fought; the Red Well guarded; the lava paths bought; oases settled; the gold heaps left alone or raided.

### R5. The Eighth Well (block E)

**Premise:** a league of the wells and the harbours. **Payoff:** Naamis back by the harbour-mothers' vote; the great kingdoms courted; protection; the Eighth Well Crowned (formable).

### R6. The Riders and the Temples (blocks M, T)

**Premise:** the camel host, and the friends' gold. **Payoff:** a MIO, camel companies, Tumo Furan; the temples' loans or the priests watched, and Stravio's deeds found.

### R7. The Question of the East (block Q)

**Premise:** the King of the East. **Exclusive choices:** the Deliverer's Sword, the Shield of the East (historical), or the High King of the Sands. **Payoff:** a client crown and a satrapy; the First of the Upturned Diadem; or One East under Ushqaar.

### R8. Wars of the Roads (block X)

**Premise:** the Caravan War of 4A 1756 to 1759, between a refuser and a client. **Payoff:** the Gold Road seized; the Caravan Peace weighed at Taqqal; riders for the stranger.

### R9. The Fifth Age tree (`noris_fifth`)

The Lamp's Heirs, the Thunder Salt, the warm decade and One King in the East (section 10).

## 7. Every way Noris grows

| Way | Where | Focus or decision |
| --- | --- | --- |
| Border war over one state | the Saab-Biir (the Seven Wells); any lidded well in the East | *By the Axe*; *Break the Lid* |
| Claims by cause | every lidded well's state | the Oath of the Wells |
| Client (exists) and its tie deepened | Mostok | *The Weighed Peace* |
| Subjects by protection | courts of the Eighth Well at high lean | *Open the Treaty* (exists) |
| Tributary by oath | Yaalkhoor (the Turns) | *The Turns* |
| Union by a match | Shaarud's snow-house or Mostok's gate-house | *A Bride from the Tents* |
| Settlement | wild oasis and deep-sand states of the South Lands | *The Oasis-Keepers*, *Into the Deep Sand* |
| Formable | the Eighth Well Crowned (Noris and Naamis as one realm) | *The Eighth Well Crowned* |
| Unification | the High King of the Sands; One King in the East (Fifth Age) | block Q; *One King in the East* |
| War goals in the Caravan War | the Gold Road's states | *Seize the Gold Road* |
| Fifth Age conquest of a governorate | the Kingdom of Light's eastern governorates; Stravio | *The Lamp's Heirs* |
| Faction | the Eighth Well (exists); the Upturned Diadem | block E; *First of the Upturned Diadem* |
| Identity changes | the Keeper's Seal or the Tent Moot; a satrapy of the King; One East under Ushqaar; the Eighth Well Crowned | sections 13 and 14 |

## 8. Conflicts short of war (answer 284)

- **The wells:** lids set and broken, water sold by the jar, a poisoned well (`east_seven_wells`).
- **The roads:** charters, great caravans, undercutting, road lords bought (`east_caravan_roads`).
- **The guides:** Rakhud courted and threatened; a guide who chooses is killed on the way back (`east_red_well`).
- **The melt:** Shaarud asked to cut the sheds' melt; the ice trade with Ostoroth resented.
- **The lids of old:** Ostoroth's surveyors at the Rise; the channels guarded (`east_lids_of_old`).
- **The Bronze Ox over Plutondo:** a Granary House match, grain bought dear (`east_bronze_ox`).
- **The temples' gold:** loans, footholds, the priests watched, Stravio's deeds (`east_stravio_pledge`).
- **The Gourd's refusal and the tribes' quarrel:** the balance's crises.
- **The night passage:** Rakhool's passage money and its monthly truce.
- **The Weighed Peace:** quarrels carried to Taqqal.
- **The Thunder Salt:** the secret stolen and sold (`east_thunder_salt`, Fifth Age).

## 9. Hooks into existing mechanics

| Mechanic | The tree drives it by |
| --- | --- |
| The eastern kings (`eastern_kings.md`) | the roads, charters, rivalry, lean and the blocs as today; the Caravan War; the Upturned Diadem with Noris as the First under HISTORICAL (question 1); the unified East; a new request: `zin_east_lid_well` and the wells' state flags |
| The first-day wars (`docs/first_day_wars.md`) | *The War of the Seven Wells* reads the start war; *The Treaty on the Wells* is the historical peace |
| The Deliverer's friends (Afrit spec) | footholds, the temples' loans, the priests watched, Stravio's deeds |
| The coalition and the Rift (CP 14) | *Answer the Eastern Coalition*; Noris's refusal keeps its riders home unless it kneels |
| The stranger's journey | *Free Riders for the Stranger* after `zin_einar_returned` |
| The Thunder Salt (F18) | `the_thunder_salt` (Fifth Age) reads the mechanic's powder flag (`zin_gunpowder`) and the dwarves' ledger is not involved: Noris finds it on its own |
| World activity | the rivalries of §8; CP 34 (the Lamp's Heirs) and the new checkpoint proposed in section 10 |
| Realm life | the matches with Shaarud's or Mostok's house; the Well-Keeper's election |

### Flags other systems read

The old tree set these flags, and other systems read them; the build keeps each, set by the focus named.

| Flag | Set by | Read by |
| --- | --- | --- |
| `zin_afrit_refused_east` | `first_of_the_free_crowns` (First of the Upturned Diadem); Noris still sets it, on the Shield route only | the achievements, Stabilo's tree and the regional eastern trees (a court that sees Noris refuse the King of the East may follow it): Stabilo's tree also sets it on its own route |
| `zin_east_companies_with_einar` | `free_riders_for_the_coalition` (Free Riders for the Stranger) | the achievements, the stranger's decisions, the faction rules and the regional trees (the eastern companies that ride with the stranger); Noris still sets it, after `zin_einar_returned` |
| `zin_east_courts_noris` | `noris_treaty` (The Eighth Well) | the eastern decision category and the east decisions (the lean decisions open on it) and the eastern kings mechanic |
| `zin_east_pledged` | `the_deliverers_sword` (The Deliverer's Sword) | the regional eastern trees (a court that Noris has pledged to the King of the East is read as pledged); Noris still sets it, on the Sword route only |
| `zin_east_wells_unlocked` | `wells_of_the_south` (The Oath of the Wells; renamed, same key) | the eastern decision category and east decisions (the Oath's decisions), the shared eastern tree, Stabilo's tree and the Alerhia and Miaed regional trees |
| `zin_noris_audit` | `count_the_temple_gold` (Count the Temple Gold) | the east events (the audit's finding about the temples' creditors) and the eastern kings mechanic |
| `zin_noris_banner` | `open_the_treaty` (Open the Eighth Well); the old `banner_over_the_sands` is merged into it, and the plan's reward line already unlocks the Crown's protection | the east decisions (*Offer the Crown's Protection* opens on this flag or on `zin_noris_route_high_king`) |
| `zin_noris_envoys` | `envoys_to_the_eastern_courts` (Envoys to the Eastern Courts) | the east decisions (the envoys' decisions) and the eastern kings mechanic |
| `zin_noris_open_treaty` | `open_the_treaty` (Open the Eighth Well) | the east decisions (the invitations) and the eastern kings mechanic |
| `zin_noris_riders_for_host` | `riders_for_the_host` (Riders for the Eastern Host) | the east scripted effects (the riders' expeditionary force) and the eastern kings mechanic |
| `zin_noris_route_high_king` | `high_king_of_the_sands` (High King of the Sands) | the east decisions and scripted effects (unification) and the eastern kings mechanic |
| `zin_noris_route_shield` | `shield_of_the_east` (The Shield of the East) | the east scripted effects (the refusal route) and the eastern kings mechanic |

## 10. The Fifth Age continuation (proposed; the owner approves it in batches, answer 275)

**How it loads:** *When the King Falls*, *The Free East* or *One East under Ushqaar* end the Fourth Age tree. At the age turn (`zin_pp_fifth_age`, any ending or 1760.3.1) a hidden event loads `noris_fifth` (`load_focus_tree`, `keep_completed = no`; history carried by flags). Outcome blocks are `allow_branch`-gated. Under HISTORICAL no Fifth Age checkpoint is forced until the owner approves it.

- **Shared:**
  - the age after the Lamp (the refugees of the knelt courts, the Faith's houses);
  - the Weighed Peace: Taqqal's hall as the treaty ground of the East, which ends half the small wars until one is broken;
  - Rakhool raids harder after the Treaty on the Wells takes its passage money;
  - the warm decade: Shaarud's sheds fail, and Shaarud decides whom its last snow waters;
  - Erdae's ships come round the north to Naamis (F16);
  - late in the age, the Thunder Salt (F18): the well-diggers find saltpetre in the oldest under-channels, Uravia's or Nuurkhaar's sulphur reaches Ushqaar, and Noris makes the first black powder of the East in 4A 1794; when powder comes, a crown may try to blast a Kaar cave open, and the Kaar walk north.
- **I. The Lamp's Heirs (F07, 4A 1763 to 1768; historical):** the Kingdom of Light has no king; its governors fight over it and the knelt courts break away. Noris, as First of the Upturned Diadem, races Stabilo for the pieces: governorates taken (no larger than half the attacker), knelt courts taken under protection, and whoever holds the Red Well holds the desert crossing. Ostoroth buys pieces rather than wins them. Stravio's deeds are taken, kept or burned.
- **II. One King in the East (ending 7):** if the High King holds half the East, the High King's Moot crowns him One King in the East, and the East presses on the Rift and the Magical Lands.
- **III. The Client's Road** (Noris knelt): after the King's death the client breaks free (an independence war with the governor of Stravio) or bids to be the Kingdom's heir in the East.
- **IV. The Lamp's Eastern War** (the Ashen Throne): the Lamp's war of conquest in the East; Noris leads the refusers' last stand or kneels late.

**New checkpoint proposed (with the batch):** CP 49 *The Lamp's Heirs settled* (Noris, Stabilo; `zin_fa_lamps_heirs_settled`; C + 8 years; historical: the governorates divided between Noris and Stabilo, Stravio taken by the league or Noris after CP 25). Its number follows Coldor's CP 47 and 48 and changes only if the batch renumbers. CP 34 *The Lamp's Heirs* (begun) stays as written.

## 11. Hooks into the peoples' systems

Noris's people is men: **Courts and Fealty** (`men.md`), the **riders** variant (Konori, Hunhun and Noris): the march lord becomes *the Ride* and *Tribute of the Saddle*.

| Hook | Used by |
| --- | --- |
| `zin_pp_men_ride_open` | *Riders of the Sand*: the Ride (a raid by land on a settled neighbour's state) opens for Noris off the historical path, and only on a state with a lidded well or in a war |
| Tribute of the Saddle | *Safe Passage by Night* (reversed: Noris pays Rakhool's passage, the same tie); *The Turns* |
| `zin_pp_men_settle_open` and the shared `zin_pp_settle_wild` | *The Oasis-Keepers*, *Into the Deep Sand* |
| `zin_pp_men_add_fealty` | the tribes' accord moves fealty by the same amount (one meter shown as the Seven Tribes' Accord; request below) |
| Suunaq (`suunaq.md`) | *Safe Passage by Night* reads the Suunaq's night truce |
| Nurioth (`nurioth.md`) | *The Lava Paths* (sulphur and guides) |
| Kaar (`kaar.md`) | *The Gold Heaps* (a raid wakes the Kaar's scourge) |

**Requests to the peoples' lane:**
- For Noris, the men's fealty should be the tribes' accord (`zin_noris_clan_accord`), not a second meter beside it.
- The riders' Ride should be closed to Noris by its oath against a well state that is open; it is open against a lidded one.

## 12. AI

**Route weights by campaign state** (in words; the auditor sets the numbers):

- **Historical (`zin_rule_historical_path` = HISTORICAL):**
  - Takes, in rough order: the War of the Seven Wells, Rakhud's guides, the Hall of Running Water, the Seven Keepers, the Salt Road, *The Treaty on the Wells* (within one to three years), the Eighth Well, the Gourd-Bearers, the Tent Moot, the Wells of the Deep Sand with the Oath and the Channels, the roads' charters, the Turns, the Red Well, the riders, the temples' *Count the Temple Gold*, the Council of the Sands, then the Question of the East (after CP 17) with *The Shield of the East*, *Close the Temple Houses*, *Letters to the Eastern Kings*, *First of the Upturned Diadem*, and the Caravan War's blocks as the gates allow.
  - Never takes: *By the Axe*, *Lid a Well*, *The Gold Heaps* raid, *The Deliverer's Sword*, *The High King of the Sands* (except under the UNITE rule), *Undercut the Gold Road* (half weight), or *Free Riders for the Stranger* before `zin_einar_returned`.
- **The wells war:** the treaty when the war has run a year or Noris holds the Saab-Biir; *By the Axe* only under the free course, in the Lance ranges, with Stabilo weaker.
- **The balance:** the AI keeps it between −0.6 and +0.6; Oath decisions when accord is below 40; road decisions when rivalry is below 60.
- **The Oath:** *Break the Lid* whenever a lid stands and Noris is not at war with a great power; never *Lid a Well*.
- **The deep sand:** pays the night passage when at war in the Alodale; buys the Turns' way; never raids the gold heaps.
- **The Question:** as today (footholds and bias decide), with the Shield under HISTORICAL; the High King only by the UNITE rule or dominance.
- **Fifth Age:** the Lamp's Heirs in order of the nearest governorate; Stravio taken if the league has not; the Thunder Salt kept secret.

**Named scenarios for `hoi4_ai_probability_auditor`** (`hoi4.probability_inspect` baseline; `analysis: "compare"` after the build):

| Scenario | State | Expected |
| --- | --- | --- |
| S1 historical start | 1748.3.1, HISTORICAL, at war with Stabilo | the wells war's root, the Hall and the Salt Road first; no war but the start war |
| S2 the treaty | the war at one year, Noris holding the Saab-Biir | *The Treaty on the Wells* |
| S3 free, the Lance | balance +0.7, Stabilo weaker | *By the Axe*, border wars, the tribes' quarrel risk |
| S4 a lid set | Stabilo lids the Red Well in 1752 | *Break the Lid* |
| S5 the Question, refuser | `zin_afrit_king_of_east`, footholds 1 | the Shield and the First of the Upturned Diadem |
| S6 the Question, client | footholds 5, the Gourd Withheld false | the Deliverer's Sword |
| S7 Fifth Age, the Heirs | CP 25 passed, Noris First | the Lamp's Heirs nearest governorate first |
| S8 Fifth Age, the salt | 4A 1794, Uravia's sulphur reachable | *The Thunder Salt* |

## 13. The Fourth Age tree, focus by focus

Columns as in Aenor's plan §13. (new) marks a new key; (renamed) a key renamed under section 3.

### W. The War of the Seven Wells

| Key | Name | Prereq / excl | Days | Real reward (substance first; side last) | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_war_of_the_seven_wells | The War of the Seven Wells (new) | — ; available: at war with Stabilo | 14 | Event chain *The Lids of Bronze* (2 events): why the riders broke the lids and what the oath demands. Unlocks *Strike the Caravans* (a raid on a Stabilo caravan state: road influence −5 for Stabilo, +100 arms) and *Cut the Channel* early for the war. | event, unlock |
| rakhuds_guides | Rakhud's Guides (new) | the_war_of_the_seven_wells | 35 | Event at Rakhud: hire the guides for the war (Noris's armies cross the Alodale without its attrition; Stabilo's lose its guides) or let Rakhud stay neutral (both pay attrition). If Rakhud is forced to choose, the killed guide's clan turns to the other side. | diplomacy |
| shaaruds_melt | The Melt of the Sheds (new) | the_war_of_the_seven_wells | 35 | Event at Shaarud: ask the ice-keepers to cut the melt to Stabilo's wells. Refused (historical): Shaarud's friendship stands. Granted at a price (300 PP over a year and the Ostoroth ice trade left alone): two Stabilo well states go dry (`zin_well_dry`) for a year. | diplomacy, map |
| the_treaty_on_the_wells | The Treaty on the Wells (new) | the_war_of_the_seven_wells; excl by_the_axe | 35 | Peace event to Stabilo: the Seven Wells' lids broken and the wells opened to all caravans; Noris's influence on the Well Road +20; water-money from Stabilo for a year (tribute). Historical. | diplomacy |
| by_the_axe | By the Axe, Not by Contract (new) | the_war_of_the_seven_wells; excl the_treaty_on_the_wells | 35 | Take-state war goals and border wars over the Saab-Biir's states; each well taken is opened (the Oath). Player-only. Balance +0.15. | map |

### A. The Hall of Running Water

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| desert_throne | The Hall of Running Water (renamed) | — | 35 | Opens the balance of power *The Gourd and the Lance* (`set_power_balance`, +0.20) and its category; the tribes' accord shown as the Seven Tribes' Accord. | mechanic |
| the_seven_keepers | The Seven Keepers (renamed from house_of_esiur) | desert_throne | 35 | Event chain (2 events): the keepers of the seven tribes name their candidates; the succession rule of section 5.3 is set and the leading side's candidate becomes the heir. | identity, event |
| gathering_of_the_clans | The Gathering at the Seven Wells | desert_throne | 35 | Unlocks *Call the Tent Moot* (yearly: accord +10; the Moot names one tribe's grievance, which must be answered in a year or accord −10). | unlock |
| the_gourd_bearers | The Gourd-Bearers (new) | the_seven_keepers \| gathering_of_the_clans | 35 | Unlocks *Fill the Gourd* (the Bearers' consent to a war) and *Ask the Bearers to Ride* (the Bearers guard the caravans: road influence +5 on one road, war support +5%). Balance −0.10. | mechanic, unlock |
| bride_from_the_tents | A Bride from the Tents | the_seven_keepers | 35 | Realm life match with Shaarud's snow-house (Shaarud's union path opens: after five years, Shaarud may join Noris by the match's claim of blood) or Mostok's gate-house (Mostok's tie deepened to the riders' Tribute of the Saddle). | diplomacy |
| the_well_keepers_seal | The Keeper's Seal (renamed from throne_of_furvior) | the_gourd_bearers; excl tent_moot | 70 | Government: the Well-Keeper rules by decree (the tribes' levies without a Moot; accord −0.1 a month); the Lance's tools −25%. Balance +0.15. | identity |
| tent_moot | The Tent Moot | the_gourd_bearers; excl the_well_keepers_seal | 70 | Government: the tribes rule with him (accord +0.2 a month; war needs a Moot, which *Fill the Gourd* satisfies); the Oath's tools −25%. Balance −0.15. | identity |
| one_crown_many_tents | One Gourd, Seven Tribes (renamed) | the_well_keepers_seal \| tent_moot | 35 | Unlocks *Muster of the Tents* (the tribes' levies by accord: up to four camel divisions). | unlock |
| council_of_the_sands | The Council of the Sands | one_crown_many_tents | 35 | Noris adopts Mostok's Weighed Peace: unlocks *Carry the Quarrel to Taqqal* (section 15.4); one of the three gates to the Question. | diplomacy, unlock |

### R. The Caravan Roads

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| salt_road | The Salt Road | — | 35 | Opens the road decisions (exists). | unlock |
| master_of_caravans | The Master of Caravans | salt_road | 35 | Recruits Alodar Kersi; unlocks *Send a Great Caravan* (exists, now opened here). | identity, unlock |
| claim_the_rift_road | Claim the Rift Road | salt_road | 35 | The Rift Road's charter race opened (exists). | unlock |
| down_the_lake_road | Down the Lake Road | claim_the_rift_road | 35 | Event with Ostoroth: a Lake Road charter shared (the lids of old set aside: opinion +25 both ways; Shaarud's ice trade allowed) or contested (rivalry with Ostoroth; charter race). | diplomacy |
| harbours_of_naamis | The Harbours of Naamis (renamed) | master_of_caravans | 35 | A sea road with Naamis: road influence on the Salt Road counts Naamis's harbours; Naamis's lean +15. | diplomacy |
| undercut_the_gold_road | Undercut the Gold Road | down_the_lake_road | 35 | Unlocks *Undercut a Caravan* on the Gold Road (Stabilo's influence −; rivalry +). | unlock |
| masters_of_the_charters | Masters of the Charters | harbours_of_naamis \| undercut_the_gold_road | 70 | Each charter held adds accord +0.1 a month (exists) and a third charter makes Noris *First on the Roads* (rivalry ceiling raised; the Caravan War's gate opens at 80). | mechanic |
| ushqaar_queen_of_roads | Ushqaar, Queen of Roads (renamed) | masters_of_the_charters | 35 | Unlocks *Offer the Road-Oath* (a peace with Stabilo on the roads: rivalry −30, both sides' road income +, which either side may break); one of the three gates to the Question. | diplomacy |

### S. The Wells of the Deep Sand

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| wells_of_the_south | The Oath of the Wells (renamed) | — | 35 | Opens the Oath of the Wells (section 5.1) and its category. | mechanic, unlock |
| the_under_channels | The Under-Channels (new) | wells_of_the_south | 35 | Opens the Under-Channels' decisions (section 5.2). | mechanic, unlock |
| oasis_keepers | The Oasis-Keepers | wells_of_the_south | 35 | Unlocks *Charter an Oasis* (`zin_pp_settle_wild` on a wild oasis state of the South Lands beside Noris; the well opened). | map, unlock |
| into_the_deep_sand | Into the Deep Sand | oasis_keepers | 70 | *Charter an Oasis* reaches two states deeper; a deep-sand state settled becomes a core after five years. | map |
| the_turns | The Turns (new) | wells_of_the_south | 35 | Event at Yaalkhoor: buy the way (Noris's armies cross the Turns safely; 50 PP a year) or the keepers swear to the oath (Yaalkhoor a tributary under the riders' Tribute of the Saddle). | diplomacy, map |
| the_red_well | The Red Well (new) | wells_of_the_south | 35 | Noris guarantees Rakhud and swears never to lid the Red Well: Rakhud's lean +20, and Rakhud's guides cannot be bought against Noris while the oath stands. | diplomacy |
| safe_passage_by_night | Safe Passage by Night (new) | the_turns \| the_red_well | 35 | Event with Rakhool: pay the night passage (Noris's caravans and armies cross the red sand safely; 25 PP a quarter) or keep the night watch (the night raids continue, and Noris may raid back under the full moon's truce). | diplomacy |
| the_lava_paths | The Lava Paths (new) | the_under_channels | 35 | Event with Nuurkhaar: buy a family's path (Noris's armies cross the glass fields; a sulphur contract that the Thunder Salt will need) or leave the cone alone. | diplomacy |
| the_gold_heaps | The Law of the Gold Heaps (new) | into_the_deep_sand | 35 | The tribes' law: no hand on the Kaar's gold (Zaahduum sleeps; accord +5), or unlock *Raid a Gold Heap* (a great sum of gold, and the Kaar march on Noris's south as a scourge that cannot be bargained with). | identity, unlock |

### E. The Eighth Well

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| noris_treaty | The Eighth Well | — | 35 | Opens the lean decisions (exists). | unlock |
| naamis_returns | The Harbour-Mothers' Vote (renamed from friendship_with_gondolin) | noris_treaty; available: Naamis outside the Eighth Well | 35 | Event at Naamis: the harbour-mothers vote to return to the Eighth Well (after the wells war ends; Noris swears never to call Naamis's fleet to a war over water) or stay out. | diplomacy |
| envoys_to_the_eastern_courts | Envoys to the Eastern Courts | noris_treaty | 35 | Unlocks the envoys' decisions (exists). | unlock |
| embassy_to_alerhia | An Embassy to Alerhia | envoys_to_the_eastern_courts | 35 | Event at Alerhia: a treaty of the wells and the roads (non-aggression and lean +20) or refused. | diplomacy |
| passes_of_miaed | The Passes of Miaed | envoys_to_the_eastern_courts | 35 | Event at Miaed: passage through its passes for the Eighth Well's caravans (road influence) or refused. | diplomacy |
| letters_to_erco_and_plutondo | The Granary Match (renamed) | embassy_to_alerhia \| passes_of_miaed | 35 | The Bronze Ox's courting of Plutondo answered: a Granary House match (realm life) that keeps Plutondo out of the Ox (lean +25), or grain bought dear. | diplomacy |
| open_the_treaty | Open the Eighth Well | naamis_returns \| embassy_to_alerhia | 35 | Unlocks the invitations and the Crown's protection (exists). | unlock, map |
| first_among_the_eastern_crowns | First Among the Eastern Crowns | open_the_treaty \| letters_to_erco_and_plutondo | 70 | The Eighth Well's faction goal set (`add_faction_goal`: the wells opened across the East); one of the three gates to the Question (as *The Greater Treaty* today). | diplomacy |
| the_eighth_well_crowned | The Eighth Well Crowned (new) | first_among_the_eastern_crowns; available: Naamis in the Eighth Well, opinion ≥ 75, and the harbour-mothers' oath kept for five years | 105 | Unlocks the formable decision *Crown the Eighth Well* (Noris and Naamis as one realm, the wells and the harbours under one oath; the harbour-mothers keep their vote over the fleet). | identity, unlock |

### M. The Riders

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| riders_of_the_sand | Riders of the Sand | — | 35 | Recruits Rider-General Tumo Furan; unlocks *Raise Camel Companies* (two camel divisions, at most three times). | identity, unlock |
| the_camel_corps | The Camel Corps (merges the_long_ride, sun_and_steel, desert_fox_doctrine) | riders_of_the_sand | 35 | Unlocks the MIO *The Saddlers of Ushqaar* (camel tack and lances). | unlock |
| forts_on_the_stabilo_march | Forts on the Stabilo March | riders_of_the_sand | 35 | Unlocks *Man the March Wells* (a division at a border well state: dig-in +, Stabilo's raids there fail). | unlock |
| the_indigo_guard | The Indigo Guard | the_camel_corps \| forts_on_the_stabilo_march | 35 | The Well-Keeper's guard: a template and two divisions; Zarim ben Qasud as its commander. | identity |
| the_host_of_noris | The Host of Noris | the_indigo_guard; available: the War of the Last Crowns or a Caravan War | 35 | The tribes' host musters: *Muster of the Tents* at double strength for a year if the gourd is filled. | mechanic |

### T. Temples and Gold

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| temples_and_gold | Temples and Gold | — | 35 | Event *The Generous Friends* (2 events): the temples' houses in Ushqaar and their gifts; opens the pair below. | event |
| welcome_the_generous_friends | Welcome the Generous Friends | temples_and_gold; excl count_the_temple_gold | 35 | Unlocks *Borrow from the Temples* (PP and factories now; footholds +1 each; the debt held at Stravio). | unlock |
| count_the_temple_gold | Count the Temple Gold | temples_and_gold; excl welcome_the_generous_friends | 35 | Unlocks *Eyes on the Priests* (footholds −1; a chance to learn who the friends' creditors are). Balance −0.10. | unlock |
| the_deeds_of_stravio | The Deeds of Stravio (new) | welcome_the_generous_friends \| count_the_temple_gold | 35 | Event: Stravio holds the deeds of every eastern debt the temple-bank bought. Noris learns which courts are bound (lean shown); flag for the Fifth Age's *Take the Deeds*. | event |
| faith_and_treasury | Faith and Treasury | the_deeds_of_stravio | 35 | The Gourd-Bearers judge the temples: the houses kept under the oath (footholds frozen) or the houses closed early (footholds −2; the friends' crisis event). | event, mechanic |

### Q. The Question of the East

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| question_of_the_east | The Question of the East | council_of_the_sands \| first_among_the_eastern_crowns \| ushqaar_queen_of_roads | 35 | Opens the three routes (as today). | unlock |
| the_deliverers_sword | The Deliverer's Sword | question_of_the_east; excl the other two | 35 | Route: the kneel decisions (exists). | identity |
| kneel_to_the_king | Kneel to the King of the East | the_deliverers_sword | 35 | Noris a client of the Dominion of the East (`zin_autonomy_eastern_client`); leaves the Eighth Well. | map, identity |
| riders_for_the_host | Riders for the Eastern Host | kneel_to_the_king | 35 | Noris's riders join the eastern host (expeditionary). | diplomacy |
| satrap_of_the_sands | Satrap of the Sands | kneel_to_the_king | 70 | Identity: the Well-Keeper takes the satrap's title (cosmetic tag); the King grants claims on the refusers' well states. | identity, map |
| march_west_with_the_king | March West with the King | riders_for_the_host | 35 | Joins the King's war on the Middle Lands. | diplomacy |
| when_the_king_falls | When the King Falls | march_west_with_the_king \| satrap_of_the_sands; available: CP 25 | 35 | The client's road (Fifth Age III) opens. | identity |
| shield_of_the_east | The Shield of the East | question_of_the_east; excl the other two | 35 | Route: Noris refuses the King by its oath (historical). | identity |
| close_the_temple_houses | Close the Temple Houses | shield_of_the_east | 35 | Footholds to 0; the friends' houses closed; their preachers expelled to the clients. | mechanic |
| letters_to_the_eastern_kings | Letters to the Eastern Kings | shield_of_the_east | 35 | Lean +15 toward Noris for every refuser. | diplomacy |
| first_of_the_free_crowns | First of the Upturned Diadem | letters_to_the_eastern_kings | 35 | Noris founds or leads the Upturned Diadem (`zin_east_free_crowns_leader`; the faction from the template). | diplomacy |
| aid_to_the_elder_groves | Aid to the Elder Groves | first_of_the_free_crowns | 35 | Arms and volunteers to the Magical Lands against the coalition. | diplomacy |
| free_riders_for_the_coalition | Free Riders for the Stranger | aid_to_the_elder_groves; available: `zin_einar_returned` | 35 | Noris joins the stranger's coalition. | diplomacy |
| the_free_east | The Free East | first_of_the_free_crowns \| free_riders_for_the_coalition; available: CP 25 | 35 | The Lamp's Heirs (Fifth Age I) opens with Noris as the First. | identity |
| high_king_of_the_sands | High King of the Sands | question_of_the_east; excl the other two | 35 | Route: unification (as today). | identity |
| claim_every_road | Claim Every Road | high_king_of_the_sands | 70 | Claims on every road's states held by a court of the Eighth Well's rivals. | map |
| oaths_of_the_tents | Oaths of the Tents | high_king_of_the_sands | 35 | Accord set to at least 70; the tribes' levies doubled. | mechanic |
| protectorate_of_the_sands | The Protectorate of the Sands | claim_every_road | 70 | Protection offered to every court of the basin and the South Lands at lean 50 instead of 80. | map |
| crown_of_the_high_king | The Crown of the High King | protectorate_of_the_sands \| oaths_of_the_tents | 70 | Identity: cosmetic tag and title *The High King of the Sands*. | identity |
| one_east_under_ushqaar | One East under Ushqaar (renamed) | crown_of_the_high_king | 105 | `zin_east_united` (the mechanic's unified East): the Fifth Age's One King in the East may follow. | identity, map |

### X. Wars of the Roads

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| close_the_roads_to_stabilo | Close the Roads to Stabilo | the_host_of_noris \| first_of_the_free_crowns; available as today | 35 | Stabilo's caravans barred from Noris's roads; the Caravan War's gate opens. | diplomacy |
| seize_the_gold_road | Seize the Gold Road | close_the_roads_to_stabilo | 35 | War goals on the Gold Road's states (the Caravan War of 4A 1756 to 1759). | map |
| the_caravan_peace | The Caravan Peace | seize_the_gold_road | 35 | The peace weighed at Taqqal: whoever holds more of the Gold Road keeps it; a peace broken within five years costs the breaker every court's trust. | diplomacy, map |
| answer_the_coalition | Answer the Eastern Coalition | the_host_of_noris | 35 | Noris's answer to the Rift crossing: ride with it (a client) or against it (a refuser), as the routes allow. | diplomacy |
| bring_the_riders_home | Bring the Riders Home | answer_the_coalition; available as today | 35 | Every expeditionary force recalled; the tribes' accord +10. | diplomacy |

**Total:** 5 (W) + 9 (A) + 8 (R) + 9 (S) + 9 (E) + 5 (M) + 5 (T) + 20 (Q) + 5 (X) = **75** focuses against 112.

**Why this size:** the cuts are the Salt Road's buildings, most of the riders' doctrine steps, the deep sand's spirits and the duplicated treaty steps. The tree gains what it lacked: the first-day war, the Oath of the Wells and the Under-Channels (Noris's own mechanics), the Gourd and the Lance, and seven neighbours brought into play (Rakhud, Shaarud, Yaalkhoor, Rakhool, Nuurkhaar, Zaahduum, Naamis).

## 14. The Fifth Age tree (`noris_fifth`), focus by focus (proposed)

| Key | Name | Prereq / excl, branch | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_age_after_the_lamp | The Age After the Lamp | — (shared) | 35 | Event chain (2 events): the knelt courts' refugees and the Faith's houses; opens the category *The Wells After the Lamp*. | event, unlock |
| the_weighed_peace | The Weighed Peace | the_age_after_the_lamp | 35 | Taqqal becomes the treaty ground of the East: every eastern war that runs half a year may be carried there (Mostok's hook made a rule of the age). | diplomacy |
| the_night_raids | The Night Raids | the_age_after_the_lamp; available: the Treaty on the Wells stands | 35 | Rakhool raids harder: buy them a new passage (the Sand Road's dues shared) or fight the night war (border wars on the red sand). | diplomacy, map |
| the_warm_decade | The Warm Decade | the_age_after_the_lamp; available: date > 1772.1.1 | 35 | Event at Shaarud: the sheds fail; the last snow waters Noris's wells (Shaarud's union by its match, or a gift), Ostoroth's (the ice trade), or Shaarud's own. | map, diplomacy |
| erdae_at_the_north | Erdae at the North | the_age_after_the_lamp; available: Erdae's ships arrived (F16) | 35 | With Naamis: a foreign ship as a guest (trade and a harbour at Duum-Saah) or as a foreign lord (the coast closed). | diplomacy |
| the_lamps_heirs | The Lamp's Heirs | the_free_east \| the_age_after_the_lamp; branch I | 35 | Opens the category *The Lamp's Heirs* (one war goal decision per governorate, no larger than half Noris). | unlock, map |
| the_red_well_holds_the_crossing | The Red Well Holds the Crossing | the_lamps_heirs | 35 | Rakhud under Noris's protection (a subject that keeps its guides' neutrality) or freed with a guarantee. | map |
| take_the_deeds | Take the Deeds | the_lamps_heirs; available: the deeds flag | 70 | War goal on Stravio (if the league has not taken it); on victory, keep the deeds (every debtor's leverage: lean toward Noris) or burn them (every bound court freed: the refusers' trust). | map, event |
| the_knelt_courts | The Knelt Courts | the_lamps_heirs | 70 | The knelt courts that break away are offered protection under the Upturned Diadem (subjects) or freed. | map |
| ostoroth_buys | Ostoroth Buys the Pieces | the_lamps_heirs | 35 | Outbid Ostoroth for a governorate (gold) or ally with it to split the pieces (a treaty of shares). | diplomacy |
| the_high_kings_moot | The High King's Moot | one_east_under_ushqaar \| the_lamps_heirs; available: Noris and its subjects hold a third of the East | 70 | The Moot of the eastern crowns at Ushqaar; branch II opens. | diplomacy |
| half_the_east | Half the East | the_high_kings_moot | 105 | Protection or war goals over the courts between Noris and half the East's states. | map |
| one_king_in_the_east | One King in the East | half_the_east; available: half the East held | 105 | Identity: ending 7's crown (the cosmetic tag and the title); the East presses on the Rift. | identity |
| the_clients_road | The Client's Road | when_the_king_falls; branch III | 35 | Break free from the governor of Stravio (an independence war) or bid to be the Kingdom's heir in the East (the governors' votes). | identity, map |
| the_lamps_eastern_war | The Lamp's Eastern War | — (conditional: the Ashen Throne) | 35 | The refusers' last stand: the Upturned Diadem's faction goal and every refuser's guarantee. | diplomacy |
| the_thunder_salt | The Thunder Salt | the_age_after_the_lamp; available: date > 1790.1.1, a sulphur contract (Uravia or the lava paths) | 70 | Special project *The Thunder Salt of Ushqaar* (the channels' saltpetre and the sulphur); 4A 1794 on the historical course (F18). | unlock |
| the_powder_secret | The Powder Secret | the_thunder_salt | 35 | Unlocks *Keep the Salt Secret* (operations to guard it), *Sell the Salt* and *Share the Salt with the Upturned Diadem*; Stabilo's spies may steal it. | unlock |
| the_kaar_walk | The Kaar Walk North | the_powder_secret; available: a cave blasted, by Noris or another | 35 | The Kaar's scourge: a war goal on Zaahduum's walking host, or the caves sealed by the tribes' law (accord). | map |

18 focuses. The four branches carry the four outcomes; the shared block carries the age's own beats.

## 15. Decisions and missions (built with the tree)

Costs are custom costs with one affordability test. No action has more than four spendable cost types. Existing decisions keep their ids and costs unless stated.

### 15.1 The Oath of the Wells (new)

| Decision (id) | Unlocked by | Conditions | Cost | Effect | Cooldown | AI |
| --- | --- | --- | --- | --- | --- | --- |
| `zin_noris_break_lid` Break the Lid at [state] | wells_of_the_south | the state `zin_well_lidded`; not at war with a great power other than the lidder | 25 PP, 25 army XP | border war over that state (`start_border_war`); on a win the state is Noris's and the well is opened; the lidder's opinion −30 | — | always, when able |
| `zin_noris_open_well` Open the Well at [state] | wells_of_the_south | a Noris state with a lidded or dry well | 50 PP | the well opened (`zin_well_open`): every army's supply there +; accord +3 | 180 d per state | always |
| `zin_noris_lid_well` Lid the Well at [state] | wells_of_the_south | a Noris well state | none | the well lidded: +30% supply for Noris's armies only, and the oath's crisis (section 5.1) | — | never |
| `zin_noris_strike_caravans` Strike the Caravans | the_war_of_the_seven_wells | at war with Stabilo | 25 army XP | Stabilo's road influence −5 on one road; +100 arms | 60 d | at war |

### 15.2 The Gourd and the Lance (new, with the balance of power)

| Decision (id) | Unlocked by | Conditions | Cost | Effect | Cooldown | AI |
| --- | --- | --- | --- | --- | --- | --- |
| `zin_noris_fill_gourd` Fill the Gourd | the_gourd_bearers | a war Noris means to declare | 50 PP and accord −10 (or a Moot under the Tent Moot) | the Bearers consent: the next war's justification is allowed in the Gourd ranges; war support +5% | 365 d | before any declared war |
| `zin_noris_bearers_ride` Ask the Bearers to Ride | the_gourd_bearers | — | 35 PP | one road's influence +5; war support +5% for 180 days; balance −0.05 | 180 d | always |
| `zin_noris_tent_moot` Call the Tent Moot | gathering_of_the_clans | yearly | 50 PP | accord +10; a tribe's grievance named (a mission: answer it in a year or accord −10) | 365 d | when accord < 60 |
| `zin_noris_muster` Muster of the Tents | one_crown_many_tents | at war, or rivalry ≥ 80 | accord −5 per division | up to four camel divisions from the tribes | 365 d | at war |

### 15.3 The Under-Channels (new)

| Decision (id) | Unlocked by | Conditions | Cost | Effect | Cooldown | AI |
| --- | --- | --- | --- | --- | --- | --- |
| `zin_noris_cut_channel` Cut the Channel to [state] | the_under_channels (or the_war_of_the_seven_wells at war) | at war; an enemy-controlled state bordering a Noris-controlled basin or Alodale state | 25 PP, 1,000 manpower | the state takes *Thirst* for 120 days (forts −1 level, supply −, attrition +) | 120 d per state | at war, against a fort state |
| `zin_noris_guard_channels` Guard the Channels | the_under_channels | — | 50 PP | Noris's channel states resist enemy sapping for a year | 365 d | at war with Stabilo |
| `zin_noris_mend_channel` Open the Channel at [state] | the_under_channels | at peace; a cut channel in a Noris state | 50 PP | the well opened; accord +2 | 120 d | always |

### 15.4 The deep sand, the roads and the neighbours (new)

| Decision (id) | Unlocked by | Conditions | Cost | Effect | Cooldown | AI |
| --- | --- | --- | --- | --- | --- | --- |
| `zin_noris_charter_oasis` Charter an Oasis | oasis_keepers | a wild oasis state beside Noris (two deeper after *Into the Deep Sand*) | 75 PP, 2,000 manpower | `zin_pp_settle_wild`; the well opened | 180 d | at peace |
| `zin_noris_turns_way` Buy the Way of the Turns | the_turns | Yaalkhoor free | 50 PP a year | Noris's armies cross the Turns without its sickness | yearly | at war in the basin |
| `zin_noris_night_passage` Pay the Night Passage | safe_passage_by_night | Rakhool exists | 25 PP a quarter | Noris's caravans and armies cross the red sand safely | quarterly | at war in the Alodale |
| `zin_noris_gold_heap` Raid a Gold Heap | the_gold_heaps (raid chosen) | Zaahduum exists | 1 division | +500 gold-equivalent (PP and a factory's output for a year); the Kaar march on Noris's south | — | never |
| `zin_noris_road_oath` Offer the Road-Oath | ushqaar_queen_of_roads | at peace with Stabilo | 100 PP | event at Stabilo: the Road-Oath (rivalry −30; both road incomes +) or refused | 730 d | when rivalry > 70 and Noris is weaker |
| `zin_noris_taqqal` Carry the Quarrel to Taqqal | council_of_the_sands | at war with an eastern court for 180 days | 50 PP | event at the foe: the Weighed Peace (whoever holds more keeps it) or refused | 365 d | when losing |
| `zin_noris_camels` Raise Camel Companies | riders_of_the_sand | at most three times | 3,000 manpower, 300 mounts | two camel divisions | 180 d | at war or rivalry ≥ 80 |
| `zin_noris_march_wells` Man the March Wells | forts_on_the_stabilo_march | a border well state | 1 division | dig-in +; Stabilo's raids there fail | — | always |
| `zin_noris_borrow_temples` Borrow from the Temples | welcome_the_generous_friends | — | footholds +1 | 150 PP and a factory's output for a year; the debt held at Stravio | 365 d | when PP < 50 |
| `zin_noris_watch_priests` Eyes on the Priests | count_the_temple_gold | — | 50 PP | footholds −1; event: a creditor named | 180 d | when footholds ≥ 3 |

### 15.5 Missions

| Mission | Unlocked by | Duration | Success | Failure |
| --- | --- | --- | --- | --- |
| A Tribe's Grievance | *Call the Tent Moot* | 365 d | the grievance answered (a decision named by the event): accord +5 | accord −10 |
| The Treaty Kept | the_treaty_on_the_wells | 1,825 d | no lid set on the treaty's wells: the Well Road's influence +10 | a broken lid gives Noris a cause |
| Hold the Gold Road | seize_the_gold_road | 365 d after the peace | the road's states held: the charter Noris's | Stabilo's claim stands |

### 15.6 The Fifth Age categories (proposed)

- **The Wells After the Lamp:** *Open a Faith's House to the Tribes* (refugees settled), *Mend the Wells of the War*.
- **The Lamp's Heirs:** *Take [governorate]* (a war goal, half-size rule), *Protect [knelt court]*, *Outbid Ostoroth*.
- **The Thunder Salt:** *Keep the Salt Secret*, *Sell the Salt* (300 PP and an ally's opinion +50; the secret spreads), *Share the Salt with the Upturned Diadem* (members get the project at half cost), *Raise a Powder Company* (rare: one at a time).
- **One King in the East:** *Crown the One King* (half the East held; 150 PP; the cosmetic tag, flag and title).

## 16. Counts per route

All counts are maximums. "n" means one per target through a decision.

| Route | Focuses | Strict share | Claims | Cores | War goals and border wars | Subjects made | Identity changes | Decisions, missions and MIOs unlocked |
| --- | ---: | ---: | --- | --- | --- | --- | --- | --- |
| R1 the War of the Seven Wells (W) | 5 | 100% | the Saab-Biir | 0 | n border wars | 0 | 0 | 3 |
| R2 the Hall of Running Water (A) | 9 | 100% | 0 | 0 | 0 | 0 (Shaarud's union by match later) | 3 (Seal or Moot; the keepers; the succession) | 5 + the balance |
| R3 the Caravan Roads (R) | 8 | 100% | 0 | 0 | 0 | 0 | 1 (Kersi) | 4 |
| R4 the Wells of the Deep Sand (S) | 9 | 100% | n (every lid) | settled oases | n (*Break the Lid*) | 1 (Yaalkhoor) | 1 (the law of the heaps) | 10 |
| R5 the Eighth Well (E) | 9 | 100% | 0 | 0 | 0 | n (protection) | 1 (the Eighth Well Crowned) | 3 + the existing set |
| R6 the Riders and the Temples (M, T) | 10 | 100% | 0 | 0 | 0 | 0 | 2 (Tumo Furan, the Indigo Guard) | 6 (1 MIO) |
| R7 the Question of the East (Q) | 20 | 100% | n (claims on roads; the King's grants) | 0 | n | n (protectorate) | 4 (satrap, refuser, High King, One East) | 3 |
| R8 Wars of the Roads (X) | 5 | 100% | 0 | 0 | 1 (the Gold Road) | 0 | 0 | 1 mission |
| Fifth Age shared | 8 | 100% | 0 | 0 | n (night war; the Kaar) | Shaarud (union) | 0 | 4 + 1 special project |
| Fifth Age I (the Lamp's Heirs) | 5 | 100% | 0 | 0 | n (governorates; Stravio) | n (knelt courts; Rakhud) | 0 | 3 |
| Fifth Age II to IV | 5 | 100% | 0 | 0 | n | n | 2 (One King; the client's road) | 1 |

**How the meters drive play:** the tribes' accord decides stability, levies and the succession; the Gourd and the Lance decide whether Noris may make war without a cause and which crisis threatens; the wells' flags decide causes, supply and the oath's crises; road influence and rivalry decide the charters and the Caravan War.

## 17. Layout intent (K189 method, 42-column cap)

| Block | Columns | Rows | Notes |
| --- | --- | --- | --- |
| A The Hall of Running Water | 0 to 6 | 0 to 5 | root at 3; Seal and Moot side by side on row 3 |
| W The War of the Seven Wells | 8 to 12 | 0 to 2 | root at 10; the exclusive pair at 8 and 12 on row 2 |
| R The Caravan Roads | 14 to 19 | 0 to 5 | root at 16 |
| E The Eighth Well | 21 to 26 | 0 to 5 | root at 23 |
| S The Wells of the Deep Sand | 28 to 34 | 0 to 4 | root at 31; the neighbours' lanes at 28 to 34 |
| M The Riders | 36 to 40 | 0 to 3 | root at 38 |
| T Temples and Gold | 36 to 40 | 5 to 8 | under the Riders |
| Q The Question of the East | 6 to 26 | 7 to 13 | the root centred at 16 under the three gates (the Council, the Queen of Roads, First Among the Crowns); the three routes at 8 to 12, 14 to 18 and 20 to 26 |
| X Wars of the Roads | 28 to 34 | 7 to 10 | under the deep sand, beside the Shield's lane |

- **Width:** 41 columns (x 0 to 40). **Depth:** 14 rows.
- **Fifth Age tree:** the shared block on the top band at 12 to 28; I at 0 to 10; II at 30 to 38; III and IV as conditional blocks under the shared block; the Thunder Salt at the bottom centre.

The builder uses `hoi4.focus_rewrite` for the complete new route plan, then `hoi4.focus_inspect` and `hoi4.focus_render` until the verdict is pass and the picture reads by the game's routing. Tests and specs that pin positions move in the same change.

## 18. Cut, merged and kept

| Old focus | Fate | Why |
| --- | --- | --- |
| house_of_esiur, oath_of_the_furan, kersi_caravan_houses, indigo_court | renamed or merged into the Seven Keepers and the Gathering | the old clans are replaced by the seven tribes (roster v2) |
| royal_tax_farms, kings_law_in_the_sand, moot_at_the_wells, clan_marshals | merged into the Seal and the Moot | political power and spirits |
| wells_of_mylunur, caravanserais_of_the_north, salt_markets_of_furvior, caravan_guilds, rift_ports, gold_of_the_desert | cut; the income stays in the road mechanic | buildings and income only |
| survey_the_noris_desert, cisterns_of_furvior, the_sand_road, desert_wardens, water_rights_of_the_south, salt_pans, garden_in_the_sands | cut or merged into the Oath, the Channels and the oases | buildings and spirits only |
| treaty_council_at_furvior, mora_and_the_lake_towns, treaty_levies, gondolins_watch, banner_over_the_sands, the_greater_treaty | merged into the Eighth Well's remaining steps | duplicates; the retired name |
| rider_general_tumo, desert_fox_doctrine, forges_of_furvior, the_long_ride, muster_of_the_tents, sun_and_steel, siege_trains, masters_of_the_desert_war, the_war_council | merged into Riders of the Sand, the Camel Corps and the Indigo Guard | experience and spirits |
| houses_of_healing, the_kings_own_coffers, the_temples_loans, eyes_on_the_priests | merged into the pair and its decisions | duplicates |
| captains_of_the_temple, envoys_to_zilin, promised_spoils, tribute_of_the_free_crowns | merged into the Sword's remaining steps | duplicates |
| guard_the_rift_ports, against_the_eastern_throne, break_the_coalition | merged into the Shield's steps | duplicates |
| the_high_kings_due, the_great_kingdoms_bend, no_god_king_in_the_east | merged into the Crown and One East | duplicates |
| spoils_of_the_elder_groves, the_road_to_parim | cut | wars of the King's route that the Sword carries |
| Kept and reworked | the Question and its three routes, the Eighth Well, the roads' charters, the Caravan War | each now carries a real reward |

## 19. Achievement hooks (owner answer 287; real deeds only)

| Name idea | Deed (the player's own act) | Condition it reads | Difficulty |
| --- | --- | --- | --- |
| No Man Owns the Water | Break every lid in the East and never lid a well | no `zin_well_lidded` state in the East; Noris never used *Lid the Well* | hard |
| The Treaty Kept | Keep the Treaty on the Wells for five years | the mission | medium |
| Won by Thirst | Take a fortified state after cutting its channel | *Cut the Channel* then the state captured | medium |
| The Gourd Filled Seven Times | Fill the gourd for seven wars, none of them refused | seven *Fill the Gourd* with no refusal event | hard |
| The Eighth Well Crowned | Crown the Eighth Well with Naamis | the formable | very hard |
| First of the Upturned Diadem | Lead the refusers through the King's reign without losing a state to a client | the leader flag; no state lost to a client 1756 to 1760 | hard |
| The Caravan Peace | Win the Caravan War and keep its weighed peace five years | the mission and no broken peace | hard |
| The Deeds Burned | Take Stravio and burn the deeds | the burn outcome | hard |
| The Thunder Salt | Make the first black powder of the East before 4A 1795 and keep it secret to 1800 | the project; the secret kept | very hard |
| One King in the East | Be crowned One King in the East | the Fifth Age identity | very hard |
| The Heaps Untouched | Reach 1800 with the Law of the Gold Heaps kept and the Kaar asleep | the law flag; no Kaar waking | medium |

## 20. Open questions for the owner (lead decisions, 28 November 2026)

The lead took both recommendations as lead decisions, which go to the owner for his review; each stays proposed until he answers.

1. **Who leads the Upturned Diadem on the historical course?** The mechanic makes the First the first refuser to take a resist focus. **Lead decision (recommended):** Noris, by its oath, as the realm file proposes, so that the Lamp's Heirs run as Noris against Stabilo.
2. **Under the High King of the Sands, may Noris take Stabilo's own hills (Plaventa) by war, or only make Stabilo a client?** **Lead decision (recommended):** a client only. A rider crown cannot hold the league's tower-cities, and Noris's own oath forbids owning the Measure's wells; the hills stay Stabilo's under protection.

## 21. Asset needs (listed, not produced)

- **Focus badges:** paused until the reworked trees exist (answer 287). Kept focuses keep their icons (K195). New badges are needed for 14 new Fourth Age focuses (and the renamed ones where the old icon no longer fits) and 18 Fifth Age focuses. Motifs:
  - the wells: a bronze lid split by an axe; a gourd offered; seven stitched rings and the empty eighth; a rock-cut well-shaft;
  - the channels: an under-channel's shafts in a line across the sand; a fort dry;
  - the neighbours: a guide's red cord; a snow-shed on the Rise; the Turns' walls; a scorpion-rider under the full moon; a glass field with a path; a gold heap and a waking shape;
  - the Fifth Age: the Lamp unlit; the deeds burning; the thunder salt in a gourd.
- **Decision icons:** about 30 new; category icons for *The Oath of the Wells*, *The Under-Channels*, *The Gourd and the Lance*, *The Lamp's Heirs* and *The Thunder Salt*.
- **Balance of power:** the Gourd and the Lance side icons and the five range icons.
- **MIO emblem:** *The Saddlers of Ushqaar*.
- **Event pictures:** The Lids of Bronze, Rakhud's Guides, The Melt of the Sheds, The Treaty on the Wells, The Seven Keepers, The Gourd Refused, The Turns, The Night Passage, The Lava Paths, The Gold Heaps, The Harbour-Mothers' Vote, The Granary Match, The Generous Friends, The Deeds of Stravio, The Weighed Peace, The Warm Decade, The Lamp's Heirs, The Thunder Salt (news), The Kaar Walk North.
- **Flags:** the Eighth Well Crowned, the High King of the Sands, One King in the East, Satrap of the Sands (checked against the flags lane's families).
- **Portraits** (men drawn directly, answer 285): the Well-Keeper Saab-Uuraq if the joint apply keeps him; the seven keepers' two candidates.

## 22. Feasibility and the build notes that matter

**Engine evidence:**
- [docs]: `set_power_balance`, `add_power_balance_value`, `start_border_war`, `add_state_claim`, `add_dynamic_modifier` on states with `days`, `add_faction_goal`, `create_faction_from_template`, `set_cosmetic_tag`, `load_focus_tree`, MIOs, special projects, missions.
- [vanilla-confirmed 1.19.4.1]: balance of power (`common/bop/SWI.txt`); `load_focus_tree` (`events/LAR_Spain.txt`); formables (`form_scandinavia`).
- [unverified]: whether a state dynamic modifier can lower a fort's effective level (otherwise *Thirst* lowers the defender's dig-in and supply only); the supply bonus for every country in an opened well state (a state modifier on supply is engine-wide, so it helps all).

**Gate change:** as in Aenor's plan §22, plus `add_state_claim` and state `add_dynamic_modifier` counted as map and mechanic. Add `noris` and `noris_fifth` to `data/focus_substance.json` in the same change.

**Coordination and moved semantics:**
- The eastern kings mechanic: the wells' state flags, `zin_east_lid_well` (for Stabilo's tree and contracts), the Upturned Diadem's First under HISTORICAL (question 1), the seat and the partner renamed (Ushqaar; Naamis) everywhere the spec still says Furvior or Gondolin.
- Stabilo's tree (its own rework later): *Lid a Well*, *Sap the Channels*, the Road-Oath's answer.
- The characters lane: today's court names King Rasiq ben Tumek of the Khadi line; roster v2's T3 makes the ruler the Well-Keeper Saab-Uuraq. The tree names no ruler in focus text.
- The map lane: the well sites and the channel states by place (the Saab-Biir, the Red Well, the Bitterwells, the basin's wells, the South Lands' oases).

**MCP routes required:**
- focus: inspect, render and rewrite before and after, for both trees;
- weights: `hoi4_ai_probability_auditor`, the scenarios of section 12, and `analysis: "compare"`;
- the balance of power and the MIO: `hoi4.system_inspect`;
- the Thunder Salt: `hoi4.system_inspect` with `kind: special_project`, and the tech link with `hoi4.tech_inspect`.

## 23. Promotion and prior plans

- **Prior plans:** the layout pass `docs/plans/focus_layout/noris_k189.md` is implemented; this plan replaces its blocks.
- **On the lead's approval (answer 286):**
  - fold sections 1 to 13 and 15 to 19 into a rewrite of `docs/specs/05_focus_trees/major/noris.md`;
  - sections 5.1 and 5.2 become `docs/specs/04_mechanics/noris_wells.md`, and 5.3 joins it;
  - the eastern kings mechanic's changes (section 22) go into `eastern_kings.md`;
  - section 14 and section 15.6 become `docs/specs/05_focus_trees/major/noris_fifth.md`, marked proposed until the owner approves the Fifth Age batch (answer 275), with CP 49 for the Fifth Age proposal's checkpoint table;
  - section 11's requests go to the peoples' lane (`men.md`).
- **Disposition:** approved by the lead (28 November 2026); queued for the focus lane after Coldor. Promotion to the specs above follows the build.
