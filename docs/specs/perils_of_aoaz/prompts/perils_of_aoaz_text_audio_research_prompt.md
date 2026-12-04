# Text and audio research prompt: the perils of Aoaz

Use `hoi4-text-audio-research`, and `hoi4-super-events` with its researchers for the two super-events (D-16). This prompt sets research gates. It gives no final titles, buttons, quotes or remarks: those are written only after the research is done and documented.

## Voice

K33: period-appropriate language that reads easily, natural flowing sentences that a person of Aoaz might say or write, never staccato, never melodramatic, never the clipped two-beat pattern. The writing rules of `hoi4-feature-planning` (`references/writing-style.md`) apply: no em dashes, no semicolons, no dialectical hedging, no staged contrast formulas. No comedy around death, plague or atrocity. No real-world creature names (K91), no names echoing another game.

## Research gates

1. **The register of plague narratives.** Study public-domain accounts of epidemics in chronicle and literature for structure and register only: how witnesses describe the sick, the flight from cities, the burning of houses, the closing of gates, the gathering of the dead. Candidate sources to evaluate: Thucydides on the plague of Athens, Procopius on the plague of his day, Boccaccio's frame of the Decameron, Defoe's *A Journal of the Plague Year*, the London bills of mortality. No sentence is quoted into the game. The output is a register brief for the writers of the outbreak and quarantine events.
2. **The register of scriptural scourges.** The owner asked for plagues "biblical like", sent as divine punishment. Study the structure of the scourge narratives of old scriptures in public-domain translations (the plagues of Egypt in Exodus, the plague after David's census, the curses of Deuteronomy) for their shape: the wrong named by a prophet or priest, the sign, the ruler's answer, the lifting. The game's scourges are the twelve's and the other faiths' of Aoaz, never a real faith's, and no real scripture is quoted or paraphrased closely. The output is a register brief, per faith family of the roster, for how a priest or keeper would name a scourge's cause.
3. **Curses and their lifting.** Folklore of curses on houses, barrows and relics and of their lifting by restitution, in public-domain collections. Output: motifs to avoid (anything that would read as a real people's belief caricatured) and motifs that fit Aoaz's barrow-kings, covens and cord-mothers.
4. **The believers of the Wall.** Five in-world readings of why the Wall divides the world of magic from the world of men (part 2, section 3). Output: the voice of each believer (elf, magister of Selen, priest of the Deliverer, dwarf, hedge-wise) for the Chronicle entry and the reports.
5. **The Red Wake's rites.** The Wake, the Robing, the Lending and the Refusal in the Rite-Tongue's register (languages data). Output: the order's ceremonial voice for its events, original and unquoted.
6. **The two super-events (D-16).** For the Spotted Death and Cut the Names: quote and response research briefs through `hoi4_super_event_quote_researcher` (original Aoaz voices preferred, with a sourced public-domain line only if it fits and is documented), image direction through `hoi4_super_event_art_researcher`, and an audio decision through `hoi4_super_event_audio_researcher` (audio optional unless the owner asks, and any audio must be licensed or public domain, downloaded from its source with its licence and checksum).

## Option direction to research before writing

- The town council that sold the graveyard: grim, self-damning practicality.
- A ruler who blames a scourge on a minority: grim irony that condemns him.
- A pirate king's letter of marque: the swagger of his own legend, and the realm's cold arithmetic.
- The Wake at Nazerun: mournful solemnity.
- The cure-wife's price: plain, unsettling bargaining.
- Hunters' reports: plain soldiers' words, no heroics.

## Output

A research package with sources, licences, the register briefs above and the super-event packages, written into `docs/plans/perils_of_aoaz/research/`, before the localisation is written.
