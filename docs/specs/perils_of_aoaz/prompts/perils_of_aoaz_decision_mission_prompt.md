# Decision and mission prompt: the perils of Aoaz

Use `hoi4-decisions-missions` for every decision and mission below, and `hoi4-scripted-gui` for the Perils ledger. Audit with `hoi4_decision_mission_auditor` before any completion claim.

## Families and where they are specified

| Family | Spec | Kind |
| --- | --- | --- |
| Lair answers: Scout the Lair, The Hunt, Pay the Price, Bind or Recruit, Seal the Lair, Burn the Lair | part 3, section 4.1 | targeted state decisions with map icons. The Hunt is a timed mission with an outcome event |
| Red necromancer answers: Burn the Grave-Field, Buy him, Turn him over to the Wake, Shelter him | part 5, section 3.3 | targeted state decisions |
| Help: Call for Hunters, Post a Bounty | part 3, section 4.5 | realm decisions in the Perils of the Realm category, targeting a country |
| Relics: Pass the Relic, Give the Relic | part 3, section 6.4 | realm decisions |
| The Red Wake: Hold a Robing, Send a Robe Abroad, Cut the Names | part 5, sections 3.4 and 5 | realm decisions for Oxur and Puvulan. Cut the Names is the four-step chain of part 5, section 3.4.1 (missions and a final decision), never a single decision on taking the state |
| Magic by land: Essence for the Circle | part 2, section 5.5 | realm decision tied to an active spell |
| Afflictions and curses: Close the Roads, Close the Ports, Burn the Fever Quarter, Send for Physicians, Call the Healers, Muster the Grave-Diggers, Keep the Festival, The Ruler's Penance, Plunder the Barrow, Restore the Barrow | part 7, section 6 | targeted state decisions and realm decisions |
| The scourge's answers: Repent, Defy, Blame, Call on the Deliverer | part 7, section 4.4 | event options of the scourge event, with Repent's penance as a decision |

## Rules

- **Costs beyond political power.** Every decision has at least one concrete cost or requirement: divisions in the state (`divisions_in_state` [docs], with `type` or `unit` for Wardens), army experience, infantry and camp equipment, manpower, essence, gold, civilian factory time, Folk Wares, stability, folk temper, trade, convoys, guilt. At most four distinct spendable costs per action. The inline cost row shows at most three values and four ordinary words, with proper texticons. A full cost tooltip shows every cost and requirement, and blocked tooltips say exactly what is missing (no Wardens in the division, the lair not scouted, the wrong stance).
- **Dynamic costs.** A hunt's divisions, equipment and experience scale with the miniboss's tier and menace tier. A quarantine's cost scales with the state's trade and towns. A bounty's chance scales with the gold offered. All tuning lives in script constants (`common/script_constants/zin_perils.txt`).
- **Targets.** Targeted decisions read the realm's own peril-state array and the invited realms' arrays, never a scan of every state.
- **Tooltips.** Flags inside visible requirement blocks get localisation keys or sit in `hidden_trigger` with a `custom_trigger_tooltip`. The bestiary's knowledge layers decide what a tooltip may say about a creature.
- **AI.** Every decision has `ai_will_do` reading the scores of `common/mtth/zin_perils.txt`, built through `hoi4-mtth` and audited by `hoi4_ai_probability_auditor` with the scenarios of part 8, section 1.3.
- **Phases and caps.** A realm sees only the answers its stance permits and only for perils it has (part 3, table 6.1). The Perils ledger shows at most six actions per phase.
- **Shared with the Peoples of the Realm.** For hosted beings the lair answers are the Peoples design's state actions (Tribute or Pact, Dread, Hunt or Bind). Write them once (part 6, section 2).
