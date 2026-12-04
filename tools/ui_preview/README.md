# The owner-preview stage

The owner's answer 201 (23 November 2026), on offline renders of Craft, Raise & Muster and the state view: "what are these for? obviously they have issues, so fix the obvious and small mistakes wherever you can before presenting to me, less work for me."
Some of those faults were the render's, not the game's: base titles, the base files' 999 and 110, empty value pills, and windows that looked empty because the engine's rows were not drawn.
Every lane renders the windows it shows the owner through this stage, and a picture this stage flags never goes to him.
The rule is in the `hoi4-scripted-gui` skill: render previews truthfully, or show a capture.

## Use

```powershell
node tools/ui_preview/stage.mjs --root C:/zpv/<lane>
```

```powershell
node tools/ui_preview/render.mjs countrytradeview --root C:/zpv/<lane> --res 1600x900,1280x720
```

- `stage.mjs` builds a scratch mod root from the applied mod. It copies, file by file and only what changed, the interface, the interface art, fonts, shaders, minimap, flags, the English localisation and its replacements, and the scripted GUIs, localisation, triggers, effects and constants the windows read. `--steps text,kit,military,dialogs,topbar,aoaz,realm,event,economy,chancery,frontend,plates,doctrineslot,doctrinestandin` (`text` is the text sweep's replacements of base keys, so a rewording shows before the build applies it) builds those UI modules from the source as they stand and lays them over the copy, for unapplied work. `doctrinestandin` (after `military`) lays the doctrines window as the game lays it, in the copy only: the game sets the tracks container's size and x by code and the renderer reads `@constants` in sizes as 0, so without it the four track cards pile in one place (samples `country_doctrine_view_start` and `_chosen`; render at 1920 x 1080 so the four cards fit). It then runs the value colour pass (`tools/content/lib/value_colours.mjs`) over the copied English text. It writes nothing into the mod. Use one root per lane: a stage of one lane must not change another's picture mid-render. A root remembers the steps it was staged with (`<root>/.stage-steps`) and each run stages their union with the new ones (`--fresh` forgets them): the copy of the applied mod puts its own file back over any file a step laid, so a run with fewer steps would silently take the earlier steps' work out of the root (28 November 2026: a `--steps mantle` run reverted the province panel's new plates, and the render drew the old window).
- `render.mjs` renders one window per resolution with `hoi4.gui_render` (the newest installed runtime) and writes `<root>/out/<label>_<W>x<H>.png` (the window), `_full.png`, `_layout.json` and `_findings.txt`. Exit 0 is clean; exit 2 means findings, and the picture carries a red band "NOT FOR THE OWNER".

## One render at a time, in the heavy-job pool

A render's Agent Tools worker grows to 1 to 2.5 GB; on 23 November 2026 four at once (each allowed an 8 GB heap) left 0.9 GB free and stalled the imagegen ledger repair.
So `render.mjs` waits its turn for the machine's one preview render, in a first-in, first-out line (`render_queue.mjs`: a ticket `<ms>-<pid>` in `C:/zpv/.render-queue`; the oldest live ticket goes first, and the tickets of dead processes and of processes from before the last boot are dropped; `--queue-hours`, default 8, bounds the wait, exit 3).
The oldest ticket takes one slot of the heavy-job pool (`hoi4-factory/scripts/heavy-slot.sh take "zin-lane: ui preview <window>, <root> (pid <n>)"`), which also waits for the pool's memory lines (6 GB free, commit under 62 GB), and only then `C:/zpv/.render-lock` (a lock whose owner process is gone, or that was written before the last boot, is taken over), so the lock is held while a render renders and never while it waits for a slot.
A lane's next window joins the back of the line.
Ticket, slot and lock are released when the render ends, fails or is stopped with a signal. The worker's heap is held to 3072 MiB (`jobWorkerMaxHeapMiB` in the root's config); `--heap <MiB>` raises it for a window that runs out.
Never start a render another way. A render stopped hard (TerminateProcess) leaves its lock, which the next render takes over, and, if it already held its slot, the slot: release that with `sh heavy-slot.sh release "pid <n>"`, using its own pid only. `--slot-only` takes and releases the lock and a slot without rendering.

## What the stage does for a truthful picture

- **ZIN's text.** The renderer (4.20.1 or later) reads the scratch root's localisation and lays `localisation/replace` over the base game's text as the game does, so every base key ZIN rewords shows ZIN's word ("Commerce", not the base "Trade"). Renderers before 4.20.1 did not, and the stage passed the replacements in as the scenario's localisation; that stand-in is gone (24 November 2026, proved on Commerce).
- **Values.** `samples.json` gives each window's engine-bound boxes plausible values for Aenor at the start (`"<element>.text"`). A value written `{ "text": "12", "tone": "warning" }` draws in that tone's colour code, as the game does (owner answer 194, `kit.md` "Values in text").
- **Rows.** `samples.json` `lists` give the engine's lists their rows from their own entry templates (`entryContainer`), with row-scoped values (`"<element>.text"`, `.frame`, `countryTag` for a flag). Two lists of one window with the same name are told apart as `parent/name` (Commerce's two `resources_grid`): `render.mjs` finds their source IDs with a plain first render. Stand-ins exist only in the scenario, never in the mod's files.
- **No invented state.** Generated scenarios are off: the picture shows only what the sample says.

## The check (`check.mjs`)

Each text element of the layout report is read as the player would read it (codes and icons taken out):

| Rule | A finding when |
| --- | --- |
| `base` | a base-game word still shows where ZIN has its own: for an element with its own key (its `text` or `buttonText` in the source), only when ZIN rewords that key; for a word the engine sets, when ZIN rewords any key with that base word, unless the window's sample lists the word in `allowBase` (a word ZIN keeps there) |
| `key` | a raw localisation key, or an unresolved token |
| `filler` | a base file's placeholder (Lorem ipsum, Title, Text, n, Name) |
| `figure` | a bare figure no sample gave (the base files' 999, 110, 100, 0) |
| `empty` | a visible engine list with no rows |
| `cut` | a text its own box cuts (the renderer's measured overflow) |
| `window` | the renderer did not find the window (a sample id given as the window name draws nothing: render `country_doctrine_view --sample country_doctrine_view_start`) |
| `runtime` | the render ran on a renderer older than 4.20.1 (check.mjs `MIN_RUNTIME`), which misses ZIN's replacements of base text, text colour codes or nine-slice sizes: install 4.20.1 or later and render again (`render.mjs` takes the newest `runtime-v*` installed) |

Tests: `node --test tools/ui_preview/check.test.mjs`.

## Adding a window

Render it once with no sample. The findings list every box and list the sample needs; fill them in `samples.json` under the window's name, with values a player would see at the start. Render again until the band is gone, and look at the picture yourself before you send it: the check reads text, not layout.

## Known limits

- The renderer draws flags as dark stand-ins and the engine's own icons where ZIN's art is not in the copy yet (art not yet applied: use `--steps`).
- Renderers before 4.19.0 drew a nine-slice on an iconType at its texture's size, so a later icon could cover what lay under it (Commerce's goods table lost five of six columns under `trade_icon_bg`, the tool's #220, at-rust's finding), and renderers before 4.20.1 left out `localisation/replace` and `text_color_code`. The `runtime` rule holds every render before 4.20.1 from the owner.
- A finding-free picture can still be wrong: overlaps, clipping and composition need your eye and the layout lint.
