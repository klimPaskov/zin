# Aenoro, the Crown's Isle (proposal for K122 and K123)

**Status: proposed, 13 November 2026.**

**Established:** the Aenor Isle holds no elven realm; its country is a puppet of Aenor with a name tied to Aenor, as Aenor's direct territory (K120), and is named **Aenoro**, "Aen's isle" (K122). Aenor is a union of realms, not a people, forged by Aen as Germany was unified (K123). The isle's people are the Isle Houses (`isle_houses`), heirs of the Low Country's Water clan, whose sign is a white steering-oar upright, blade down (adopted root, K68). The roster already makes the isle Aenor's subject as a chartered dominion with the charter border of the Charters of Parim on its arms.

## 1. Its place in Aenor's union

K123's analogy is the unification of Germany. Leimon, Arcedor and Infous are the member realms that kept their own crowns under Aenor's, as the old kingdoms did inside the German Empire, and Parim's lake land leads the union as Prussia did (proposed). Aenoro is the other kind of land the German Empire had: a **crown land** held directly by the union, as Alsace-Lorraine was an imperial territory with no prince of its own.

- **No crown of its own.** Aenoro has no king. It is governed for the crown by the **Warden of the Isle**, appointed in Parim; the country leader is the Warden (a man, per K126).
- **The Isle Houses keep their moot.** The tide-chamber at the turn of the tide still chooses the eldest of the houses to speak for the isle in local matters (harbours, fishing, the dead given to the tide). In the game this is lore and event text, not the country leader.
- **Its seat in the union.** Aenor's mechanic (`mech_aenor.json`) already lists the isle as a chartered dominion with loyalty 75 and one seat. Proposed: keep both; the seat is held by the Warden, so the isle's vote follows the crown unless the houses' loyalty falls, when the moot's speaker can take the seat in an event.
- **Why the union holds it directly.** The isle commands the western approaches and the central sea; a crown land cannot vote against the crown's fleet. A hook: the Isle Houses petition to become a member realm with a crown of their own, as Leimon and the others are.

## 2. Adjective

"Aenoran" is the union's adjective and the Common Speech's name, so the isle needs its own.

| Option | Use | Note |
|---|---|---|
| **Aenoroan** (recommended) | "the Aenoroan fleet", "an Aenoroan captain" | The regular form of Aenoro, plainly tied to Aenor and never confused with it. |
| Isle-Aenoran | "the Isle-Aenoran houses" | Clear, a little long; matches the culture adjective "Isle-House". |
| Aenoric | "the Aenoric harbours" | Short; does not clash with any language or realm. |

## 3. Flag sign, tied to Aenor (K68)

| Option | Sign | Meaning |
|---|---|---|
| **The Oar under the Crown** (recommended) | The Isle Houses' white steering-oar, upright and blade down, under Aenor's five-point lamp-crown in lamp gold, on sea grey, inside the charter border. | The isle's own sign held under the union's crown: a crown land that kept its oar. |
| The Crowned Oar | The steering-oar with the lamp-crown set on its grip, foam white and lamp gold on lake blue (Aenor's field). | The crown's own isle, in the crown's own colour. |
| The Crown on the Water | Aenor's lamp-crown above three wavy bars, lamp gold and foam white on sea grey. | The union's crown over the central sea, no isle charge. |

The present ORH arms (a seated woman at the steering-oar) become the Isle Houses' own banner in events, not the realm flag.

## 4. What changes when the owner approves

The map lane listed every touchpoint (shared notes, `borders_rev2_rings_and_crests.md`, "Aenoro (ORH)"): roster `name` "Aenoro" and the chosen adjective with "Orohaf" in `formerLabels`, the tag stays ORH, `mech_aenor.json` renamed in the same commit, the content data and localisation that name Orohaf regenerated, the flag redrawn from the chosen sign, and the vault's "Names and Retcons" entry written by the owner or the lore lane.
