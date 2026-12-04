# ZIN's own fonts: pipeline and proposal (13 November 2026)

Owner decision K130 (13 November 2026): "you must change the font, the map colour, etc. We are talking about total overhaul here. I still see vanilla features." It overrides design system §2.1, which kept the installed HOI4 faces. This file is the proposal the owner chooses from; nothing below is approved until the owner says so, and no font file has been downloaded.

## What the game draws text with

HOI4 draws every string with bitmap fonts: a BMFont text `.fnt` (per glyph its atlas rectangle, offsets and advance, plus kerning pairs) beside a DDS or TGA atlas, declared as `bitmapfont` blocks in `interface/core.gfx` (37 faces) and `interface/fonts.gfx`, with `bitmapfont_override` blocks that swap in the Chinese, Japanese and Korean files. Windows name a face (`font = "hoi_18mbs"`), so a face keeps its name and only its files change. Measured on 1.19.4.2, the faces the interface, tooltips, events and the map use are 47 files in `gfx/fonts`: Garamond and Adobe Garamond (reading text, the `vic_*` and `standard*` faces), Ubuntu and Ubuntu Light with a baked shadow (`hoi_16mbs`, `hoi_18mbs`, `hoi_20b`, `hoi_26mbs`, `hoi_33` and the rest), Century Gothic (`cg_16b`, tooltips), AFL and Times New Roman typewriters (window titles, plain and dark-ink "inverted" variants), Orator (`hoi_24header` to `hoi_36header`), Tahoma (`hoi_mapfont4`, the names on the map, at 84 px with a half-alpha mask and a black fill inside a white rim) and Arial. ZIN already redefines 20 of them in `interface/zz_zin_textcolors.gfx` for the design-system text colours, so that file is where the new files are wired.

## The pipeline (built, tested with a stand-in)

- Spec: `tools/content/data/ui/fonts.json`. Every vanilla face is listed with its role (`text`, `text_bold`, `display`, `map`) and its effect (`plain`, `ui` shadow, `ink`, `grey`, `map`), read from the vanilla atlases: white fill, a soft one-pixel shadow for the Ubuntu faces, dark ink for the inverted typewriters, the vanilla map-font channel layout for the map. `families` stays empty until the owner approves; a family is one file or a list (fallback by glyph).
- Generator: `python -B tools/fonts/build_fonts.py --out <dir> --font text=<file> --font text_bold=<file> --font display=<file>[,<fallback>] --font map=<file> [--specimen <png>]` (Pillow 11.1, FreeType 2.13.3; no install). For each face it keeps the vanilla name, `lineHeight` and `base`, so every window keeps its geometry, and sizes the glyphs so that the capital H is as tall as the vanilla face's (a face with a baked glow is held to 0.78 of its baseline). It writes `gfx/fonts/zin/<face>.fnt` and an uncompressed A8R8G8B8 `<face>.dds`, kerning pairs for the Latin letters, a preview `interface/zz_zin_fonts_preview.gfx`, and `fonts_manifest.json` with every input and output sha256, the library versions and the exact invocation. The specimen draws a sample line from the generated `.fnt` the way a BMFont reader places glyphs, so it checks the metrics, not only the atlas.
- Coverage: each face carries its vanilla characters plus Latin-1, Latin Extended-A and B, Cyrillic (Russian, Ukrainian, Serbian) and the game's punctuation. ZIN's own text uses only § £ · “ ” – … Š ô ü ä beyond ASCII (all 448 localisation files counted), so the coverage is driven by the engine's strings and the translated game. CJK stays on the game's own Chinese, Japanese and Korean faces: no proposed face covers it, and their override blocks are not redefined. `hoi_arrow_font` (movement arrows, not lettering) stays.
- Tested with Microsoft Constantia as a stand-in (on this machine, never committed or shipped): all 47 faces, 36,649 glyphs, none missing; two runs give byte-identical outputs; `hoi4.gui_render` of the event window and the top bar from a scratch mod holding only the generated faces draws them (the renderer reads the new `.fnt` and atlases). Evidence: `fonts/standin_metrics_specimen.jpg`, `fonts/standin_gui_render_event.png`, `fonts/standin_gui_render_topbar.png`.
- Found by the test: a face whose default figures are old-style (Constantia's "100%" drops below the line) makes the top bar's numbers jump. Pillow without Raqm cannot switch OpenType features, so the chosen text face needs lining figures by default, or the digits come from a lining source through the fallback list. Each pairing below says which.

## Three pairings (open licences, SIL OFL 1.1)

Each pairing gives a display face (window titles, headings, the map) and a text face (reading and labels, 12 to 18 px). All are free to bundle and modify under the OFL; a modified file must not keep a Reserved Font Name, so generated bitmap faces are named by the vanilla face they replace and credited in the manifest and a `licenses/` note. Licence and Cyrillic coverage are from the designers' and distributors' pages (sources at the end); each file's glyph set is measured again by the generator before anything ships.

### A. The Chronicle: Cormorant (display) with Alegreya (text)

- Cormorant, Christian Thalmann (Catharsis Fonts), OFL 1.1, full Cyrillic. A Garamond-derived display face with sharp, high-contrast forms and a small-caps and unicase cut; set in spaced small capitals it reads as an illuminated record's rubric, which matches the Chronicle theme (slate, vellum, rubric red) and the window titles that already use spaced caps.
- Alegreya, Juan Pablo del Peral (Huerta Tipográfica), OFL 1.1, Latin and Cyrillic (Serbian forms included). A calligraphic old-style face drawn for long reading, with a large x-height that holds at 14 px; it has the "written by hand in a chancery" feel without losing legibility.
- Fit: the most old-world of the three, mysterious through its contrast and pen forms. Risk: both default to old-style figures, so the top-bar and table digits take a lining source (Alegreya Sans or the display face's lining numerals) through the fallback; Cormorant is too thin below 18 px, so it is kept to headings of 22 px and up.

### B. The Banner Hall: Cinzel (display) with Spectral (text)

- Cinzel, Natanael Gama, OFL 1.1, Latin only: inscriptional Roman capitals in the spirit of carved stone, strong at heading and map sizes. Its Cyrillic comes from the text face through the fallback list (the generator supports this); a third-party Cyrillic extension exists but its provenance is unclear, so it is not proposed.
- Spectral, Production Type for Google Fonts, OFL 1.1, Cyrillic drawn by CSTM Fonts. A screen-first serif drawn for long reading on screens, calm and sharp at 14 to 16 px, with seven weights for the bold labels.
- Fit: the most monumental and the most readable; it suits the woad and gold-cord Banner Hall of the top bar and the military windows. Risk: Cinzel has no lowercase (titles become all capitals) and its Cyrillic is a different design; the map names in capitals suit it well.

### C. The Old Road: Forum (display) with Literata (text)

- Forum, Denis Masharov, OFL 1.1, Latin and Cyrillic: an antiqua with classic Roman proportions, made for titles, one weight (the bold is synthesised, so display uses the regular).
- Literata, TypeTogether for Google, OFL 1.1, Latin, Cyrillic and Greek: a book face designed for reading on screens, the sturdiest of the three at 12 to 16 px, with lining and old-style figures and a full weight range.
- Fit: the safest for readability across every language the game ships, with a quiet old-world colour; the least mysterious of the three. Risk: Forum's single weight limits heading contrast.

## A generated title lettering (proposal, needs an image turn)

For the window titles, the main menu and the realm names on the map, a lettering drawn for ZIN rather than a typeface: an alphabet sheet generated through `hoi4_imagegen` (`gui_texture`, `chatgpt_login` on gpt-6-luna, the design system and the Banner Hall and Chronicle sheets as style anchors), one glyph per grid cell on black: the 26 capitals, the accented capitals ZIN's names use (Š, Ô, Ü, Ä and the Latin-1 set), the 33 Cyrillic capitals, the digits and basic punctuation, in carved and gilded Roman capitals with a hint of the uncial. The generator would cut the cells (code only slices and resizes, as the project's art rule allows), set each glyph's advance from its measured width, map lowercase to smaller capitals, and write the title faces (`hoi_24header`, `hoi_30header`, `hoi_36header`, `vic_36`, the window-title typewriter faces) and the map face; reading text stays on the chosen pairing. Risks: keeping 90 generated glyphs consistent in weight and baseline takes several sheets and a careful review; spacing is measured, not designed, so pairs like AV need a kerning pass. Cost: about four sheet generations in one image turn.

## Approved files (owner decision K136, 14 November 2026)

The owner chose pairing A, Cormorant with Alegreya, and allowed the download of those open-licence files. Both come from Google Fonts' distribution repository, pinned to one commit (`google/fonts` at `29b4ec6df2522a8aee279414b78a07910b065874`, the head of 14 November 2026). Neither upstream repository publishes these files as a binary release: Alegreya's holds only sources, and Cormorant's release ships zips whose variable font Google Fonts carries unchanged as version 4.000. Each file was downloaded into its own new folder outside the repository, then copied into `art/source/fonts/<family>/` with its licence and metadata.

| File | Source URL | Version | Licence | sha256 |
| --- | --- | --- | --- | --- |
| `art/source/fonts/alegreya/Alegreya[wght].ttf` | `https://raw.githubusercontent.com/google/fonts/29b4ec6df2522a8aee279414b78a07910b065874/ofl/alegreya/Alegreya%5Bwght%5D.ttf` | 2.009 (upstream `huertatipografica/Alegreya` at `1dd6b28b`) | SIL OFL 1.1, no Reserved Font Name (`OFL.txt` beside it) | `ba5564634b93a8f8ba57b48cd4f1ae7417d2b4656fbac779028679b00de3cf12` |
| `art/source/fonts/alegreya/OFL.txt` | same folder, `ofl/alegreya/OFL.txt` | | licence text | `f6f60d5d4cf4f4b1fc4e41353c897a2f5a16e6396c0cd8fa8bdfd2f4586a9a68` |
| `art/source/fonts/cormorant/Cormorant[wght].ttf` | `https://raw.githubusercontent.com/google/fonts/29b4ec6df2522a8aee279414b78a07910b065874/ofl/cormorant/Cormorant%5Bwght%5D.ttf` | 4.000 (upstream `CatharsisFonts/Cormorant`) | SIL OFL 1.1, no Reserved Font Name (`OFL.txt` beside it) | `8f12cb21f05b61649192eaff13eeeb1b5619bc524feeae672fb916974259a076` |
| `art/source/fonts/cormorant/OFL.txt` | same folder, `ofl/cormorant/OFL.txt` | | licence text | `60700d351cac4650c51f3f9db318d2a420f8b45052dba2715eb5fec41f0f6956` |

`METADATA.pb` and `upstream_info.md` (and Alegreya's `FONTLOG.txt`) sit beside each font as Google Fonts ships them. Both fonts are variable (weight axis: Alegreya 400 to 900, Cormorant 300 to 700) with full Cyrillic. Both default to old-style figures (Alegreya's 3 and 7 descend 105 units, Cormorant's 275), so the faces take their lining figures (`lnum`) in memory.

How the faces are made (`data/ui/fonts.json` families, `tools/fonts/build_fonts.py`):

- **Sources and weights:** a source is `file@wght=<weight>+lnum`. Pillow renders the variable font at that weight, and fontTools 4.60.2 writes the `lnum` substitutions into the character map of an in-memory copy. Only the bitmap faces ship; no font file is modified on disk.
- **Roles:**
  - text: Alegreya 400.
  - text_bold: Alegreya 700.
  - display: Cormorant 600, with Alegreya 400 for any glyph Cormorant lacks.
  - map: stays on the installed face until the map plan of direction C, the Woven World (K136).
- **Output:** 46 faces with 35,844 glyphs and none missing. Every capital is within a pixel of the vanilla face's height, and every face keeps the vanilla line height and baseline. Two runs give byte-identical output.
- **Size:** 59 MB of uncompressed atlases in `art/source/fonts/zin/` (vanilla's same 46 faces take 28.5 MB; ours carry Cyrillic and Latin Extended in every face), about 4.2 MB in git. The applied copy under `gfx/fonts/zin/` has the same bytes, so git stores it once.

Wiring (`tools/content/modules/ui_fonts.mjs`):

- **Staging:** the builder checks every hash of the manifest against the fonts, the spec and the faces, and stops on a stale build.
- **Placement:** each face's glyph table ships at the vanilla face's own path (`gfx/fonts/<face>.fnt`) and its atlas under the face's own name, in every extension the installed game has for that name (`.dds`, `.tga` or both; 9 faces have both, 12 only `.tga`). The engine pairs a glyph table with the texture of its own base name and does not follow the table's page line: vanilla `Arial12.fnt` names `Arial.dds`, which does not exist, and the game draws `Arial12.dds`. A layout that shipped the atlases as `zin_<face>.dds` drew fragments of the vanilla glyphs in the Linux run of 15 November 2026, so each face carries its own atlas even where two faces' atlases are byte-identical (the asset rules accept that for fonts, `data/assets/uniqueness.json` group `font`, and hold a font atlas to its own table's size, not vanilla's, `data/assets/formats.json`). Every vanilla `bitmapfont` definition that names the face (the text colours file and the Russian and Polish override blocks included) therefore draws ZIN's glyphs through its own files. No `.gfx` file redefines a font and no Paradox file is patched (the owner declined a patched `core.gfx`, spec 02 section 3.4). A vanilla `_cryllic` companion file after a ZIN face goes unused, because the ZIN face carries Cyrillic.
- **Left on vanilla files:** `hoi_arrow_font` (movement arrows), `tahoma_60` (map names, until the Woven World plan), and the override blocks that name faces ZIN does not generate (the Chinese, Japanese and Korean files, and the Cyrillic-only `hoi_30_cyrillic`). Redefining those is queued after the Linux captures.

Offline evidence (`hoi4.gui_render` of a preview tree, 14 November 2026):

- `fonts/k136_specimen.jpg`: every face drawn from its generated `.fnt` the way a BMFont reader places glyphs.
- `fonts/k136_gui_render_event.png`: Cormorant title, Alegreya body.
- `fonts/k136_gui_render_topbar.png`: Alegreya bold digits, lining.
- `fonts/k136_gui_render_state_view.png`.

The look in game is judged on the Linux captures.

## How it ships once approved

1. The owner picks a pairing (and whether the generated lettering replaces the display face); the lead asks for the download, which needs the owner's explicit yes.
2. The approved files go in `art/source/fonts/` with their OFL text; `fonts.json` names them.
3. `build_fonts.py` writes the faces into `art/source/fonts/zin/` with its manifest; a builder step stages them under `gfx/fonts/zin/` and the textcolors writer (`tools/content/modules/ui.mjs`) points every redefined face's `fontfiles` at them, keeping the design-system colours; a test checks the manifest hashes. `art/source` is managed, so this lands in a Linux window.
4. Specimens through `hoi4.gui_render` on real ZIN screens (top bar, an event, the Court, a decision category, the map names), then the Linux capture beside them.

## Sources

- Cormorant: [Behance project page](https://behance.net/gallery/28579883/Cormorant-an-open-source-display-font-family), [CTAN](https://www.ctan.org/pkg/cormorantgaramond), [GitHub CatharsisFonts/Cormorant](https://github.com/CatharsisFonts/Cormorant)
- Alegreya: [Huerta Tipográfica](https://huertatipografica.com/fonts/alegreya-ht-pro), [Fontsource](https://fontsource.org/fonts/alegreya/about), [CTAN README](https://tug.ctan.org/fonts/alegreya/README)
- Cinzel: [Fontsource](https://fontsource.org/fonts/cinzel/about), [Font Squirrel](https://www.fontsquirrel.com/fonts/cinzel), [Google Fonts](https://fonts.google.com/specimen/Cinzel/about?query=cinz)
- Spectral: [Production Type](https://productiontype.com/family/spectral), [Google Design](https://design.google/library/spectral-new-screen-first-typeface), [GitHub productiontype/Spectral](https://www.github.com/productiontype/Spectral)
- Forum: [Google Fonts](https://fonts.google.com/specimen/Forum/about), [CTAN](https://ctan.org/pkg/forum), [Font Squirrel licence](https://www.fontsquirrel.com/license/forum)
- Literata: [TypeTogether](https://www.type-together.com/literata), [GitHub googlefonts/literata](https://github.com/googlefonts/literata), [Wikipedia](https://en.wikipedia.org/wiki/Literata)
