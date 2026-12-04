# K137 addendum: Gektor's rite at Braghratz (proposed)

Status: **proposed**. Built and waiting for the owner to see it.

The canon (owner, K137, 14 November 2026): on his way to Varner, Einar comes upon Gektor in the middle of a ritual, does tasks for him, and learns much about spirits.
Gektor is a sorcerer-chief who traps and bleeds lesser spirits; his claim to kill Great Spirits is a boast (owner, 24 October 2026).
The card (C in `docs/lore/references/magic_and_wizards.md` 4.3) adds:
- he hires strangers for tasks;
- he pays in money, gold or gems;
- he forgets easily;
- he is friendly, respectful and self-confident;
- he stands much taller than a man.

The lead decided the placement (K137, not canon): one stop of the road round the Wall, before Lyrion; Gektor is met with his household in the Magical Lands, drawn there because lesser spirits are thickest there. Since K214 (owner, 19 November 2026) Gektor rules no country: the Magical Forest hosts the stop and Gektor is its guest, never anyone's lord.
Everything below is proposed.

On 22 November 2026 the owner moved Gektor and Varner further south, Varner deep into the east of the Magical Lands (`docs/novel/OWNER_NOTES.md` 388), and the lead took one canon place for the game, the chapter and the novel. The same day the owner found them too far south and moved them into the heart of the Magical Lands, Gektor a little north of Varner, choosing Braghratz and Gaelyariel (`docs/novel/OWNER_NOTES.md` 422 and 424): Gektor's camp stands in the hills by Braghratz (state 823) and Varner's house, Lumorniel, in the Gaelyariel heights (state 822), about 330 km due south of it. The stop below is written for those places; the placements at Nyelakraniel (state 1088), Krickskivit (829) and the Lenkei heights (1154) are superseded.

## The stop

- **Place:** Gektor's camp in the hills by Braghratz (state 823, the site `gektor_camp`: Zarghoroth's capital, the iron clans' hold in the heart of the Magical Lands), south of Umbethaleth.
- **Stop:** `gektor_camp` (stop 27, order 20, after Umbethaleth; Varner's house, Dragon Mountain, Mirolon and Porrenva move one place down). Varner's stop `magical_lands` stands at the site `lumorniel` (state 822, Gaelyariel).
- **Host:** the Magical Forest (road key `magicalForest`, tag MAG), with Gektor as its guest. If it is gone or has capitulated, the leg is skipped, as every road leg is, and there is no meeting.
- **Days:**
  - Umbethaleth to the camp takes 9 days (the road keeps its pace of about 23 map pixels a day).
  - From the camp to Lumorniel takes 44 days: the 40 days of tasks and 4 of road south.
  - From Lumorniel south-west to Dragon Mountain takes 15 days.
  - The last wait at Dragon Mountain is 137 days, so the whole road keeps its 1028 days and the Return keeps its date.
  - He reaches Lumorniel about the end of January 1755. That is before `.86`'s Rainwake 1755, and the first ask at Dragon Mountain falls in month 2.

## What Gektor wants

Stones that are full. A trapped spirit bleeds strength into a stone, and Gektor's workings run on that strength (proposed in 3.15). A stranger who walks into his circle unhurt by the wards is worth hiring: the wards are made for spirits, and the green light at the stranger's breast is a piece of a New God's power. Gektor wants to know what it is, and pays in lore, which costs him nothing he will remember.

## The tasks (events `.222` to `.224`)

1. **`.222` The Rite at Braghratz** (to the Magical Forest, on arrival). He walks into the circle halfway through a binding.
   - *Strike a bargain: tasks for lore* (historical; AI 60). Gektor sets him a task and promises teaching. Renown +5. In 20 days, `.223` reaches the Magical Forest.
   - *Put him to work on the rite* (AI 25). He holds the stone while the grove-spirit is bled. The Magical Forest gains 50 political power as Gektor's toll for the leave, and its Regard falls by 15. Flags `zin_einar_bled_spirit` and `zin_einar_spirit_lore`. In 20 days, `.224`.
   - *Drive him from the circle* (AI 15, hinder). The stone cracks as he passes and the spirit goes free. The Magical Forest loses 25 political power (Gektor's toll) and its Regard changes by −10 in all (−20 for the driving out, +10 for the freed grove); flag `zin_einar_freed_spirit`. The chain ends here.
2. **`.223` A Stone in the Elves' Woods** (to the Magical Forest). The wardens stop him carrying Gektor's stone from the hollow spring at Nerinyeliana, with the spring-spirit still in it.
   - *Let him keep his word* (historical; AI 55). Regard −10. Flag `zin_einar_stone_delivered`. In 20 days, `.224`.
   - *Break the stone* (AI 30). The spirit goes home. Regard +10; the Magical Forest loses 25 political power (Gektor's anger). Flag `zin_einar_freed_spirit`. In 20 days, `.224`.
   - *Buy the stone from him* (AI 15). The Magical Forest pays 50 political power and keeps the stone in the Singing Grove until the spirit can leave. Flag `zin_einar_stone_ransomed`. In 20 days, `.224`.
3. **`.224` What Gektor Taught** (to the Magical Forest). The payment, with the description varying by how the stone came back.
   - *Teach him the binding and the bleeding* (historical; AI 60). Flag `zin_einar_spirit_lore` and renown +5. If the stone was delivered, the Magical Forest gains 50 political power.
   - *Pay him in gems and send him on* (AI 40). The Magical Forest pays 25 political power; Regard +10. He leaves richer and no wiser.

## K142: what Gektor bottles, and to whom he sells it

Owner, K142 (14 November 2026): Gektor bottles what he bleeds from the beings he traps and sells it to the highest bidder (Aurevan's Houses, Volgan, anyone); what Einar does for him decides whom he sells to. The buyers' consequences below are proposed.
- **When.** Thirty days after `.224`, `.225` *The Highest Bidder* goes to the Magical Forest, but only if something was bottled: he helped bleed the grove (`zin_einar_bled_spirit`), or he carried the stone back (`zin_einar_stone_delivered`). If the stone was broken or bought by the elves, nothing is sold.
- **The choice.**
  - *Keep it from both, as the stranger asked* (historical; Regard +15) is open only if he kept his word and carried the stone back: Gektor keeps his word because the stranger kept his.
  - *Let him sell to the House's agent* (the Magical Forest +100 political power as its tithe) sets `zin_gektor_sold_houses`. The knives and the pact creatures of the hunt (K138) then foil 20 harder (`bottled` in `mech_hunt.json`).
  - *Let him sell to Volgan's envoys* (the Magical Forest +100 political power as its tithe) sets `zin_gektor_sold_volgan`. At the night at Fornia (`.220`), holding the pass then costs a companion as well, and the event says that Volgan's captains open sealed flasks before the charge.
- **Wording (K119, K141).** Men know no class of beings called spirits. The texts of the rite speak of what lives in springs and groves, and of the life of a grove drawn into a stone.

## What he learns, at Varner

Varner is himself a Lesser Spirit.
- **`.87` description:** it changes with what he did at the rite:
  - he bled a spirit: Varner sees it on his hands, and comes anyway;
  - he learned the craft: Varner tests him and is satisfied;
  - he freed a spirit: Varner has already heard of it from the trees;
  - he did none of these: the canon text stands.
- **`.87` effects:** the Magical Forest's Regard −10 if he bled a spirit, +10 if he freed one.
- **`.168`, the counsel of wards:** with `zin_einar_spirit_lore`, Varner's counsel gives 0.5 to the wards research bonus instead of 0.3, with its own description: the stranger already knows how the life of a spring is held, and Varner teaches him how to let it go.

## Deed and tidings

- **Deed:** `gektor_rite` at the stop `gektor_camp`, from `.222`, proposed.
- **Tidings line:** "A stranger walked into a sorcerer's circle in the elves' woods, and stayed to learn."
- Watchers hear of the leg as of every leg.

## Costs and risks

- The Magical Forest's player decides all four events. If it is a player and refuses the bargain, the canon meeting is lost. Like every road event, this is a player's choice the historical AI does not make.
- Taking the stone from the elves' woods costs the stranger the forest's Regard before he reaches Varner. The forest's houses hate Gektor's trade (3.15).
- No player text says that Gektor and Gwilid are one being (court review, 9 November).
- Pictures are interim catalog art: `generic_wilds` (`.222`), `beat_lorien_north_b` (`.223`) and `hermitage` (`.224`). The new art is listed in `docs/einar_watch.md` (Icons) for C7.
- The new weighted options join the probability baselines as scenario S18.
