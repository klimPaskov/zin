# Flag briefs for the forms of rule

Basis: owner answers 385 (direction D) and 386 (the clan and no-government form is Wild, not Moot): five common forms and three bound forms, with a flag for every form a realm can reach.
Keys and reach are in `tools/content/modules/ideologies.mjs`; the plan is `plan.md` in this folder.
This page is the brief for the flag lanes; it changes no flag rule of the flag pipeline (culture before land, the full rectangle, beasts a minority, period manner).

## How the engine picks a flag

The game shows `gfx/flags/TAG_<form>.tga` (with `medium/` and `small/`) for the realm's ruling form and falls back to `TAG.tga`.
`TAG.tga` stays the start flag and stands for the start form, so a realm needs a drawn file for each reachable form other than its start form, unless a drawn flag carries over.

Until a form's flag is drawn the realm flies its start flag for it, the stand-in the owner approved in answer 402 (4 December 2026): every form stays reachable, and each build lists every such stand-in as pending art in `docs/design/form_flags_pending.csv` (`tools/content/modules/form_flags.mjs`), Temple first. A row leaves the table when its flag lands in `gfx/flags/`.

## Who reaches which form

- Every realm reaches the five common forms: `crown`, `council`, `temple`, `wild`, `shadow`.
- `kinship`: elves, sun elves, ents.
- `warhost`: orcs, trolls, giants.
- `grave`: the dead.
- A realm that starts in a bound form also reaches it.

The people here is the realm's game people, the kit it borrows (`GAME_PEOPLE` in `tools/content/lib/roster.mjs`), which is the `people` column of the csv files: goblins, dwarf goblins and ogres borrow the orc kit and reach `warhost` (direction D names them), gnomes borrow the men's kit, and the Keepers of the God Forest are elves. Draw a flag from the realm's own people and lore; take only the reach from the csv.

## Drawing order (answer 402)

Temple first (302 flags), then the other forms in their order: Crown, Council, Wild, Shadow, Kinship, Warhost, Grave. `form_flags_to_draw.csv` in this folder lists the 604 flags of the 312 realms one per row in that order (`tag,country,people,form,start_form`), made from `flag_needs.csv`.

The builder writes the full table to `docs/design/form_reach.csv` at every build (all roster tags, releasables and formables included).
For the 312 realms of `docs/design/countries.csv` the table of what is drawn and what is left to draw is `flag_needs.csv` in this folder, made by `node tools/migrations/forms/flag_needs.mjs <repo root> docs/plans/ideology_redesign/flag_needs.csv`.

## What carries over

| Drawn file | Becomes | Note |
| --- | --- | --- |
| `TAG_fascism.tga` | `TAG_crown.tga` | |
| `TAG_democratic.tga` | `TAG_council.tga` | for a realm that starts in `temple`, `TAG_temple.tga` instead |
| `TAG_communism.tga` | `TAG_shadow.tga` | |
| `TAG_neutrality.tga` | `TAG_wild.tga` | |
| `TAG.tga` | stays | the start flag |

The flag pipeline has done these renames, with the `medium/` and `small/` copies and the install records (`.hoi4-imagegen/records/flags_v3.*`; the Wild files in 4e4e0099a). No temple-start realm had a Light flag, so none moved to `TAG_temple.tga`.

## What is left to draw (the 312 realms)

| Form | Reach | Drawn (renamed old flags) | Start flag covers it | To draw |
| --- | --- | --- | --- | --- |
| crown | 312 | 238 | 22 | 52 |
| council | 312 | 207 | 45 | 60 |
| temple | 312 | 0 | 10 | 302 |
| wild | 312 | 85 | 204 | 23 |
| shadow | 312 | 241 | 12 | 59 |
| kinship | 46 | 0 | 10 | 36 |
| warhost | 68 | 0 | 0 | 68 |
| grave | 13 | 0 | 9 | 4 |
| all | | 771 | 312 | 604 |

The tags beyond these 312 (releasables and formables) follow the same rule from `form_reach.csv`.

## The manner of each form

Each form's flag is the same realm's banner, recognisable beside its start flag: it keeps the realm's colours and its own charge, and the form changes how the banner is set out and what joins the charge.
Draw from the realm's people and history, never from its land alone.

- **Crown** (rule of one ruler or house): the realm's charge crowned or set on a ruler's field, regalia beside it, rich heraldic tinctures, the most formal of the realm's banners.
- **Council** (rule of an elected council or a league of houses): the charge shared out among several equal marks or set in a ring of them, sober tinctures, a banner of many hands.
- **Temple** (rule by the keepers of a faith): the realm's charge under or within the sign of its faith, pale and gold tinctures, a sanctuary banner; it must read as this realm's faith, not one shared holy sign.
- **Wild** (clans, chiefs, tribes, freeholds, secluded folk, realms with no real government, beast realms and wild creature lands): the plainest, folk manner, clan marks quartered or in bands, earth and dye tinctures, cloth that looks woven and worn.
- **Shadow** (rule bent to the dark): the realm's own banner fouled, darkened or overrun by the dark's mark, black and blood tinctures; the realm should still be recognisable under it.
- **Kinship** (rule of the elder kin, for elves, sun elves and ents): lineage and growth, the charge set among kin-marks, silver, green and starlight tinctures, fine and calm.
- **Warhost** (rule of a war-chief and the host, for orcs, trolls and giants): a war banner, rough cloth or hide, painted and stitched marks, trophies hung from it, the realm's charge made fierce.
- **Grave** (rule of the dead): bone, ash and grave-earth tinctures, barrow and tomb signs, the realm's charge as if carved on a tomb.

## Emblems of the forms

The ideology emblems are the sprites `GFX_ideology_<form>_group` in `interface/zin_ideologies.gfx`, written by the builder from `FORM_EMBLEM` in `modules/ideologies.mjs`; every form must have one (`forms.test.mjs` checks the file exists), or the engine shows its `unknown` icon.
The drawn four are 66 wide and 68 high (`neutrality_group.dds` 68x64), one family: a single painted object of bronze, gold and old metal, lit from the upper left, on a transparent ground, no frame or disc.

| Form | Emblem | Object |
| --- | --- | --- |
| crown | `fascism_group.dds` (drawn) | a jewelled crown on a sword |
| temple | `democratic_group.dds` (drawn) | a lit oil lamp |
| wild | `neutrality_group.dds` (drawn) | an antler bound with an oak sprig |
| shadow | `communism_group.dds` (drawn) | a dark ring set with a black stone |
| council | `art/source/ui/forms/council.png` (to draw) | a ring of several equal seals or keys bound on one cord, no crown: rule shared among equals |
| kinship | `art/source/ui/forms/kinship.png` (to draw) | a silver circlet woven of leaves with a pale star-stone: lineage and growth of the elder kin (elves, sun elves, ents) |
| warhost | `art/source/ui/forms/warhost.png` (to draw) | a war horn of bone and hide hung with trophies and painted marks: the war-chief's host (orcs, trolls, giants) |
| grave | `art/source/ui/forms/grave.png` (to draw) | a barrow lamp or tomb-key of bone and grave-bronze, ash-grey, faint cold light: rule of the dead |

The drawn four are cells of the UI reskin sheet `art/source/ui/reskin/icons-ideologies.png` (`data/ui/reskin.json`), cut to the base game's file names.
The four to draw keep the family's size, light, metal and level of detail, and each needs a silhouette unlike the other seven at 66x68.
They are not installed into `gfx/` by hand: each source is a transparent PNG at `art/source/ui/forms/<form>.png` (264x272, four times the sprite, the object filling the height like the drawn four) with an accepting review line in `art/source/provenance.jsonl`, and the builder resizes and converts it to `gfx/interface/zin/forms/<form>_group.dds` (66x68, the pattern of `modules/ui_error_mascot.mjs`), refusing a missing or unaccepted source.
