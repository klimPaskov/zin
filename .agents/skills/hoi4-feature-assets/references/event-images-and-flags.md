# Report and news images and flags

This reference belongs to the `hoi4-feature-assets` skill and holds complete sections moved out of `SKILL.md` to keep it within the single-read ceiling. Every rule here is as binding as the rules in `SKILL.md`.

## 13. Report event images

Report event images may use internet-sourced imagery or generated period-documentary imagery. Prefer generated report images when the event needs a unique fictional or alternate-history scene, staged document, invented location, or more specific visual than archive search can reliably provide. Use real sources when the image must depict a real person, real historical scene, or real archival document.

Report event images should look like documentary-style photographs, field documentation, or period documentary material.

For Second World War-era subjects, prefer contemporary photographs, war correspondents' photographs, press agency images, propaganda posters, newspapers, maps, official records, military archive images, museum or library scans, or period illustrations. Do not use modern reenactment photos or modern documentary photos that visually belong to a later era.

Use:

- realistic or period-authentic source imagery
- black-and-white treatment with sepia applied
- Second World War-era visual fit when the feature belongs to that era
- period-appropriate framing where possible
- strong subject clarity
- natural composition
- no modern UI overlays
- no modern clothing, streets, weapons, vehicles, buildings, or props unless they are intentionally part of the event
- no generated text

Target size:

```text
210x176
```

Report event images must be black and white with sepia applied. Do not leave report event images in full colour unless the user explicitly requests a colour exception, and record that exception in the manifest.

### Report-event card treatment

Report-event images use a finished `210x176` RGBA canvas. The source photograph is processed as a slightly tilted documentary card with transparent edge space and a soft drop shadow. The transparent corners are part of the style.

Do not ask the image generator to create the tilted card. Generate or source the documentary photograph first, then apply the card treatment locally. This keeps the tilt, shadow, and margins consistent.

`hoi4.image_picture` with `family: report_event` applies this treatment itself, with the fixed report-card shadow, and `hoi4.image_process` imports a sourced photograph the same way. Do not run the script below by hand for a card the tool makes. A card made by the tool is recorded in the tool's ledger, not in the registry below, so `gfx.py reports` may warn `GFX-REPORT-NO-PROVENANCE` for it; the size and corner checks still apply. The script stays the reference recipe and the route for cards made outside the tool.

```bash
python -B .claude/skills/hoi4-feature-assets/tools/process_report_event_image.py source.png processed_report_event.png --runtime gfx/event_pictures/<feature>/<file>.dds
python -B .claude/skills/hoi4-feature-assets/tools/process_report_event_image.py source_folder processed_folder
```

`--runtime` names the DDS the card becomes and records its source hash, settings and output pixel hash in the provenance registry named by `report_provenance` in `tools/project_settings.json`; commit that record with the DDS. Use it for every final card, one file at a time. `python -B .tools/gfx/gfx.py reports` then confirms the runtime pixels match the record and, while the source still exists, that rerunning the recipe reproduces them; a card without a record only gets the size and corner checks.

The script performs cover crop, black-and-white conversion, sepia application, grain, paper border, deterministic tilt, transparent canvas margin, and soft shadow. It writes RGBA PNG output. Convert the processed PNG to DDS through the normal repo workflow.

Validation:

- processed PNG is exactly `210x176`
- final DDS is exactly `210x176`
- corner pixels are transparent (`gfx.py reports` flags opaque corners)
- `gfx.py reports` reports no provenance or recipe mismatch for the card
- no hard photo pixels are clipped
- tilt is visible but subtle
- shadow is soft and not a thick border
- edge space is transparent, not black padding
- source remains readable after crop, tilt, shadow, and DDS conversion

Generated report images must still receive this local report-card treatment.

## 20. Flags

`hoi4.image_flag` (family `flag`) writes the three sizes of one tag and ideology with the vanilla TGA header and origin; do not build the ladder by hand. Flags should use clean symbolic designs that look like intentional flag art, not simple-shape placeholders, palette swaps, ugly filters, or flipped/recolored variants.

Every flag, including every ideology variant, carries at least one named figure a viewer can recognise and name: a beast, a body part, a crown, a building, a heavenly body, a weapon, a plant or a flame, drawn from the country's own culture and history. A bare geometric mark, such as a roundel, a lozenge, a bar, a square with a line in it or a row of dots, reads as a placeholder on a fantasy realm's flag; use such shapes only to support a figure. Vary the figure types across countries so that no one symbol becomes the generic sign of a whole region. Vary the kind of figure too, as a real roll of arms does: crosses, quartered or impaled arms, heavenly bodies, crowns, towers and gates, keys, chains, lettered banners, faith signs and beasts. A roster led by beasts reads as one generic animal set even when every beast differs, so keep beasts to about a third of the roster, never the main figure of two neighbouring countries, and at most one among a country's ideology variants. Agree the level of abstraction with the user on a small test sheet before producing a family. Add an automated check to the brief builder that fails any design without a named figure and reports figure types that recur on too many countries, because a written rule alone does not stop the fault.

They must remain readable at HOI4 sizes, and read from afar like a battle banner. Draw one bold main figure on broad fields and ordinaries. A line, seam, cord, stitch row, fimbriation or narrow band thinner than about one twelfth of the flag's height disappears at the 41x26 size, so leave it out. Any secondary mark under about one fifth of the height also disappears, and so does a row of many small things. Nothing sits in a corner or canton, at the masthead or beside the main figure unless it is the main figure. A rank sign such as a crown is drawn large and becomes part of the figure: the figure wears or carries it. Check each drawn cell at 10x7 pixels, where the main silhouette must still show against the field. Add a design-text check for these words to the brief builder, as for the named-figure rule. Keep the heraldic rule of tincture in every brief: each charge is light on dark or dark on light (white, gold or silver on blue, red, green or black, or the reverse), never colour on colour, metal on metal or grey on grey. Never use a mid-grey ground unless the charge on it is strongly light or dark, and never make a flag mostly grey. Measure every drawn cell, because the image model drifts toward low contrast. The main charge against the ground around it needs about a 3:1 luminance ratio. Neighbouring fields need about 1.8:1, or two clearly different saturated hues. The cell, reduced to 10x7 and blurred, must still show the silhouette. Black on red, dark blue on black, gold on white and grey on grey all read as mud at battle distance. Do not get contrast from black and white alone: keep the realm's rich colours and make the light-dark step inside them.

Before producing a whole roster, agree the flag style itself with the user on a pilot of a few realms with numbered options. A brief built around heraldic ordinaries (a charge set on a fess, pale, bend or chevron) can pass every lint and still read as busy lines and shapes. Users who think of fantasy war banners often want instead one large sigil on a plain or simply halved field of rich colour, like the house banners of epic fantasy film, a medieval banner of arms, or a Roman standard with a short inscription and a fringe. A HOI4 flag is a fixed rectangle, so swallowtails, tapers, gonfanon tails, notched or jagged flies and pennon cuts cannot shape it; draw a fringe as one broad solid hem. A banner drawn with tails on a backing becomes a cut-out with a grey or empty corner in the game, so gate it on pixels: in every drawn cell the field reaches all four edges, and an edge band that shows the backing, a page grey or transparency fails. A real banner with such a cut is followed for its field and drawing only. Write the chosen style into the brief frame and add a lint that fails designs led by ordinaries or shapes.

A brief can give the right composition and still come back as modern clip-art: smooth vector shapes, one uniform heavy outline, toy proportions and pictogram or mascot-like beasts. A lone charge on a halved field invites it; a composition in a named period manner, with a second element large enough to survive 41x26 (a broad border of the people's own script, a motto scroll, flanking companions), reads as a real banner. For a medieval or fantasy roster, anchor the drawing manner with public-domain period sources, such as rolls of arms, armorials and manuscript banners. Send cropped banners and shields as style anchors. Say in the brief to take only the drawing manner: never the arms, the parchment, the paint texture or the aged colour. Square reference banners pull cells square, so restate the flag's aspect. A lint cannot judge whether a design is cartoony. Answer one review question for every cell, "would this pass for a flag in a medieval manuscript?", and show each concept beside a crop of its source.

Required flag sizes:

- small: 10x7
- medium: 41x26
- normal: 82x52

HOI4 flag TGAs must use the same origin/header convention as vanilla flags. Validate with `file`; completed flag TGAs should read as Targa image data at the correct size and must not end with `- top`. If a flag displays upside down in-game while the artwork looks correct in an image viewer, fix the TGA encoding/origin on the flag files themselves. Do not add custom UI sprites, scripted-localisation routing, DDS display copies, or other workarounds for flag orientation.

Avoid overly detailed symbols.

Avoid generated text unless the design absolutely requires it and the final output is manually checked.

Always use the image generator for fictional flags and user-provided or internet source images for historical or real-world flags.

For existing countries that already have game-provided or repository-approved base flags, do not replace the no-suffix base flag as part of an ideology pass. Keep the base flag unchanged, or restore it from the approved prior asset if an asset pass damaged it, unless the user explicitly asks for that base flag to be redone or the country receives a deliberate focus/event/cosmetic-tag transformation. Ideology variants should be separate assets for `_communism`, `_democratic`, `_fascism`, and `_neutrality`, not mutations of the base flag with one small shape, a palette swap, a color filter, a vertical flip, or a copied emblem. Design each variant with judgment, true to how the country would really present itself under that government or path. Often that is a full reimagining, with its own division, ordinary, charge and colour choice, still reading as the same culture through its colours, materials and kind of charge, and crowned only where that government would crown. Sometimes it is a fitting small change, such as a communist emblem added to the national flag. It is never one mechanical recolour, border, band or added mark applied the same way to every country's variants.

The rule holds for every variant family of an asset (ideology, route, cosmetic-tag and formable versions of flags, emblems, portraits and icons). When the country takes on a different identity, its flag may break with the old one entirely: forming a formable, becoming a puppet in its overlord's manner, a conquest, a conversion or a new dynasty from elsewhere. That flag is designed from the new identity's own story and culture, not from the old arms. Before producing a variant family at scale, draw a small pilot of a few countries and get the user's acceptance of the method.

For focus-tree or event route flag changes, use explicit cosmetic tags or route-specific flag files and document the trigger/focus that changes the flag. Do not create default flag overrides or new base flags for vanilla-supported or already-existing countries just because they participate in an event.

Historical or historically grounded flags must use sourced motifs, documented heraldry, period symbols, or clearly explained alternate-history synthesis. If no directly attested flag exists, state that in the manifest and produce a historically grounded design from relevant motifs instead of inventing unrelated symbols.

Generated fictional or alternate-history flag variants must come from generated/source artwork and then be processed into final flag sizes. Do not hand-draw final flags from basic rectangles, circles, stars, arrows, or random emblems unless those shapes are part of a researched or generated source design.

Before marking any flag complete, verify normal, medium, and small TGA files:

- normal: 82x52
- medium: 41x26
- small: 10x7
- correct visual orientation in a contact sheet
- TGA origin/header convention consistent with vanilla HOI4 flags; `file` output must not show `- top`
- `python -B .tools/gfx/gfx.py flags --paths gfx/flags` reports wrong sizes as errors and missing ladder sizes and top-origin files as warnings
- no byte-identical ideology variants unless the design is intentionally shared and documented
- no upside-down copies
- no accidental no-suffix base-flag replacement for countries that were only meant to receive ideology variants
