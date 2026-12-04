# Rudthel (Blood Houses): Masks, Loans and the Night Court

**Status:** proposed, 27 November 2026; built in the generator (tranche 2, `tools/content/modules/peoples/rudthel.mjs`), not yet applied or run; what the build leaves out is listed in [peoples_systems.md](../../../peoples_systems.md) under Simplifications. Frame: [00_framework.md](00_framework.md). The shared tree `shared_rudthel` (the Court of Candles) keeps the houses' night court; this system is their hold on the courts of men.
**Realms:** 3: Kaurnolk (Middle Lands), Neelkarun (North Lands), Noaldel (Dark Lands).

## The system in a sentence

The blood nobles rule from behind **masks** and **loans**: they lend to any crown in need, and a crown that cannot repay finds a masked noble at its council, then on its throne; they feed only on those who owe them.

## What the realm manages

- **Debt** (a tie `zin_pp_rudthel_debt` on borrowing realms, 0 to 100): grows each month on an unpaid loan.
- **Masks** (a tie `zin_pp_rudthel_mask` on courts with a masked noble).

## How it acts

Category **Masks and Loans** (`zin_pp_rudthel`): **Lend to a Crown** (target: a realm in debt, at war or in crisis: it gets silver (political power and arms) now, debt +25); **Call the Debt** (debt 60+: an event at the debtor: repay (silver), cede a state, or take a mask at court); **Send a Mask** (a debtor that took a mask: a masked noble as its advisor; at mask 60 a council seat, at 90 its ruler's successor is the house's choice (realm life's succession) and the realm a subject of the house); **Feed in the Dark** (own states: the house's strength (attack and defence at night bonus) from the debtors' people: a monthly drain on debtors' manpower).

The debtors' answer: **Unmask the Noble** (an intel roll: the mask ends, the house's debt is voided by the scandal, but the house gets a cause).

Missions: **A Debtor Defaults** (a debtor at 100 refuses: 90 days to take its state or its crown).

**Grows by** debts that become states and crowns (subjects by succession), masks at court. **Quarrels by** debts called, masks unmasked. **The age:** loans; the Last Crowns: every warring crown borrows; Fifth Age (proposed) **the Night Court Over the Crowns**: three crowns masked at once may be called to the Night Court as one league. **AI:** lends to the desperate, calls at 60. **Hooks:** `zin_pp_rudthel_debt_add`, `zin_pp_rudthel_mask_open`. **Interface:** debtors and masks. Sigil: a pale mask over a ledger (asset request). **Features:** loan ties, advisor characters in foreign courts, succession capture, subjects, intel answers.

**Numbers (proposed):** loan +25 debt and 100 political power to the debtor; +2 debt a month; call at 60.
