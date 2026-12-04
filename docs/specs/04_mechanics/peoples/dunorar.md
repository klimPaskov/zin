# Dunorar (Forge Giants): Commissions and Collateral

**Status:** proposed, 27 November 2026; built in the generator (tranche 2, `tools/content/modules/peoples/dunorar.mjs`), not yet applied or run; what the build leaves out is listed in [peoples_systems.md](../../../peoples_systems.md) under Simplifications. Frame: [00_framework.md](00_framework.md). The shared tree `shared_dunorar` (the Banked Fire) keeps the forge; this system is the commissions' hold on the realms that buy.
**Realms:** 3: Dunorum (East Lands), Sukro (Lands of the Sun), Hardfich (South Lands).

## The system in a sentence

The one-eyed forge giants work **to commission** for any realm that can pay, and keep the price of every blade in their heads: a client that pays late gives **collateral**, and a client that never pays loses it.

## What the realm manages

- **Commissions** (a tie `zin_pp_dunorar_commission` on client realms: what each owes).

## How it acts

Category **The Commissions** (`zin_pp_dunorar`): **Take a Commission** (target: a realm that asks: giant-forged arms delivered in 90 days (equipment of the warfare spec's best grade, or the giant blades as an army bonus), the price owed: commission +30); **Ask for the Price** (commission 30+: pay silver and ore, or give collateral: a state (its resources pledged to the giants) held as surety); **Keep the Collateral** (a pledge unpaid a year: the pledged state is transferred to the giants); **Refuse the Breaker** (target: a client that broke a pledge: no realm of the forge giants works for it again, and its giant-forged arms crack (a timed malus)).

Missions: **The Pledge Due** (a client's pledge falls due: 90 days to settle).

**Grows by** collateral kept (state transfers), clients who become tributaries. **Quarrels by** prices, broken pledges. **The age:** commissions; the Last Crowns: every warring realm wants giant blades; Fifth Age (proposed) **the Great Commission**, arms for a whole league. **AI:** takes every commission from realms that can pay. **Hooks:** `zin_pp_dunorar_commission_open`. **Interface:** clients and pledges. Sigil: a one-eyed forge-face over an anvil (asset request). **Features:** equipment delivered, pledged states as ties, `transfer_state` on default, timed maluses.

**Numbers (proposed):** commission 500 arms for +30 owed; collateral after 365 days unpaid.
