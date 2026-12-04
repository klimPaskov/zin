# Flags v3: design spec for realm flag families

Owner answer 247 ("Yes, scale it") accepted the answer-220 test field (`docs/plans/flags_v2/production/c220_1.jpg` to `c220_3.jpg`, concepts in `concepts_220.json`).
Every realm on the map gets a flag family in that style: its start flag and its other governments, one flag per image request (answer 232).
This file is the brief for the design writers. A writer produces designs as text; drawing, checking and installing happen elsewhere.

## Inputs

- `realm_index.json` (this folder): every realm on today's map with its tag, name, people, region, culture, start government and its old device or arms and meaning where recorded.
- `start_flag` in that index:
  - "c220 concept N: …" means the start flag is already drawn; write only the three other governments.
  - "kept: …" means the start flag is accepted by name; write only the three other governments.
- Lore: `docs/world/regions/<region>.md`, `docs/world/roster/`, `tools/content/data/world/cultures.json` and the owner's vault `docs/lore/vault/` (canon; never present proposals as established; use Einar, not Eindil or Einendil).
  Never open or describe images in `docs/lore/vault/Maps/` or `docs/reference/originals/`.
- Peoples' banner manners: `docs/plans/flags_v2/production/banner_language_188.json` (period manner, forms, colours per people).

## Output

One file per region group, `docs/plans/flags_v2/production/v3/families_<group>.json`:

```json
{"group": "<group>", "realms": [
  {"tag": "ABC", "name": "…", "people": "…", "start": "neutrality",
   "cells": [
     {"gov": "neutrality", "arms": "…", "kind": "crown", "why": "…"},
     {"gov": "democratic", "arms": "…", "kind": "tower", "why": "…"},
     {"gov": "fascism", "arms": "…", "kind": "cross", "why": "…"},
     {"gov": "communism", "arms": "…", "kind": "faith", "why": "…", "dark_power": "Volgan", "proposed": false}
   ]}]}
```

- `gov` is one of neutrality (Wild), democratic (Light), fascism (Dominion) and communism (Shadow).
- Every realm lists all four.
- Where `start_flag` is given, the start government's cell has `"arms": "DRAWN"` and no other fields.
- `kind` is one of: beast, figure, crown, tower, cross, celestial, key, object, plant, quartered, impaled, lettered, faith.

## Rules for every `arms`

Write each `arms` as one or two plain sentences that an image model can draw: the field colours first, then the main figure, then the second element.

- **Full rectangle.** The field runs to all four edges. Never write tails, swallowtails, notched, torn or pointed edges, pennon cuts or a backing.
- **A composition, not a lone charge.** Give the main figure plus one second element large enough to read at 41 by 26 pixels: a broad border of the people's own pattern, flanking companions, a second charge, a divided (halved, quartered, impaled) field, or a broad script border where allowed.
- **The people's own period manner.** Draw in its forms and colours from `banner_language_188.json`; never one people's forms on another people's flag.
- **Mix figure kinds as a real roll of arms does:**
  - crosses (patée, moline, flory and others), crowns, towers and gates, keys, chains, heavenly bodies (sun, stars, moon disc), quartered or impaled arms, faith signs from the lore, lettered banners, and beasts;
  - beasts lead at most about a third of a group's flags, never the start flags of two neighbouring realms, and at most one of a realm's four governments.
- **Colours.**
  - Rich colours, light on dark or dark on light.
  - A realm keeps its own colours; a subject never takes its overlord's colours (answer 218).
  - Never a pure white field (use cream, bone, salt-cream or a pale tint).
  - Never mid-grey or grey on grey.
- **Never:**
  - birds, fish, crescents or a lone eye;
  - hands, or a tool as the main charge (answers 148 and 200);
  - land or sea (a mountain, island or waves) as the main charge;
  - anything thin, a row of many small things, or a small mark in a corner.
- **Letters** only for a people whose culture writes on standards (runes, sacred scripts, dark glyphs), about one realm in ten, as a broad border or a short script line.
- **Readable at 10 by 7 pixels.** One bold main silhouette.

## The governments

Design each government as this realm would really present itself under it. Often that is a full reimagining with its own layout and charge, still reading as the same culture through its colours and manner. Never one mechanical rule for all (a crown added, a recolour, a border added).

- **Wild (neutrality):** the realm before or outside the great ideologies (clan, custom, the old ways).
- **Light (democratic):** councils, charters, the free folk, the faith of the light where the lore has it.
- **Dominion (fascism):** one ruler or order over all; crowned only where that government would crown.
- **Shadow (communism):** the realm fallen to its dark power.
  - The dark power's own sign drawn in the people's manner (answer 139), never the realm's arms broken or burned.
  - The dark powers, from the vault:
    - Volgan: a towering hooded figure in a cloak of purple smoke with glowing green eyes and a crown floating above the hood; a black bone staff with one red gem; green coils of light; his Netherborn demons and his orcs.
    - Zol and his servant Kusven: the Kusger grave-wardens, the Eshbein ash-bones, Zol's broken rings, the grave-wind, the grave-mound, a faceless shadow.
  - Name the power in `dark_power`.
  - Where the lore gives the realm's region no dark power, propose one and set `"proposed": true`. Examples: the Cold Lands' own walking dead (cold_lands.md, "not Zol's"); Volgan for the steppe, the March and the West.
  - Within one region group: a different form per realm, a black field only where the lore calls for it, flames at most once.

## Checks the writer runs before handing over

- Every realm has four cells. Every cell names its colours, its main figure and its second element.
- Beasts lead no more than a third of the group's cells; no neighbouring realms both lead with a beast; at most one beast per realm.
- No banned word: tails, swallowtail, pennon, bird, fish, crescent, pure white, white field, eye (alone), hand.
- `why` ties each design to the realm's own story in a few words.
