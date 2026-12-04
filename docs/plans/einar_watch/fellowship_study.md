# Design study: the fellowship system of the Lord of the Rings mod

**Purpose.** The owner asked that the watch on Einar "work similar to the lotr mod fellowship of the ring system", and be "more complex and interesting and unique" (K131, 13 November 2026). This note records what that system does, read from the installed Workshop mod 1314446921 ("Lord of the Rings Mod") on 13 November 2026. It is a design study only. Nothing in ZIN copies its text, script, names, art or layout.

**Files read (for structure, not content):** `common/scripted_effects/ring_scripted_effects.txt` and `ring_scripted_effects_common.txt`, `common/decisions/ring_decisions.txt`, `common/scripted_guis/ring_details_view_window.txt` and `ring_decisions_gui.txt`, `common/scripted_triggers/ring_scripted_triggers.txt`, `common/raids/destroy_ring_land.txt`, `events/FellowShipNewsEvents.txt`.

## What it does

- **A party on a path.** A global stack of state ids is the road. A day counter runs down in the current state, and when it reaches zero the party steps to the next state. A council at the start chooses one of four roads.
- **Members with numbers.** The party is a list of characters with health and skills. They can be blessed, cursed, healed, geared up, added or removed, and they can die.
- **A shared log.** Every step, encounter and attempt writes a line to one global list, and one window shows that list and the party to whoever opens it.
- **Interception.** A hostile realm forms a hunting party from its own generals and makes a limited number of attempts. Each attempt is a detection check (the two parties' average skill, with a bonus for watch buildings in the state and for holding or owning the land) and then rounds of combat, with a chance to seize the object, and a check to break off.
- **Help.** A friendly realm can gather support, bless or heal a member, and take one of two special projects that bless or curse the party.
- **The prize.** Whoever seizes the object carries a corruption track built on a balance-of-power bar, and a raid ends the story.
- **AI.** The AI takes its attempts through separate decisions that pick a hunting party for it.
- **Notice.** The realm that controls a state gets an event when the party arrives there.

## What works

- The journey is a thing on the map: it has a place, and the place matters (whose land, what stands there).
- Using a realm's real generals for the hunt makes an attempt cost something the player cares about.
- The log makes a quiet system readable: the player sees a story build line by line.
- State-based encounters give each road its own moments.

## What is thin

- **Everyone sees everything.** The window and the log are the same for every realm. There is no difference between a realm that has spies on the road and one across the world, so knowledge is never a thing to win, lose, buy or fake.
- **One verb for enemies.** A hostile realm intercepts. There is no shadowing, no capture-and-bargain, no false trail, no choice about what to do with a prisoner.
- **Little for bystanders.** A realm that is neither the carrier's friend nor the hunter has almost nothing to do with the journey.
- **Two endings.** The object is seized or the story ends as written. A dead or captured party does not open a different story.
- **A daily world clock.** The system ticks every day from one realm's scope with global variables. It works, but every part of it is always on.

## What ZIN takes from the study, and where it goes further

| The study shows | ZIN's watch on Einar |
| --- | --- |
| A journey with a place makes the map matter | The road has legs with true places, but each realm sees only the place it believes |
| Real resources for the hunt | Strikes spend operatives, soldiers, command and standing, and can expose the striker |
| A log tells the story | Each realm's window shows its own tidings, with their age, and those can be false |
| Hunters and helpers | Three families of action (aid, bend, strike) open to any realm with enough sight, plus a market in tidings |
| Seize or fail | Wound, capture, hold, ransom, hand over, turn, kill, rescue, and a story that continues without him |
| A daily clock | The journey's own seven-day pulse and a bounded list of watchers: nothing walks every country |
