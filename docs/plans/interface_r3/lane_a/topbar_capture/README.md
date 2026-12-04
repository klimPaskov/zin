# The top bar on a game capture (UI night lane, 29 November 2026)

The lead: the offline render cannot show the right corner (the age plate, the regency, the two values, the lantern meter) or the value icons, so the top bar is judged on a capture through a `DRIVE_OVERLAY` of the staged files. The bar changes (`data/ui/topbar_b13.json`, `ui_topbar_layout.mjs`, `ui_topbar_x10.mjs`, the ratio bars under the pills) stay uncommitted until this capture passes.

## Build the overlay (right before the boot; no slot, no game)

```powershell
node docs/plans/interface_r3/lane_a/topbar_overlay.mjs C:/zui/topbar_overlay
```

It builds the top bar, the Aoaz bar and the two files of the military pass that hold the bar's layout (`interface/topbar.gui`, `interface/alerts.gui`) from the source as it stands, keeps what differs from the live mod (48 files on 29 November: 40 textures in `gfx/interface`, `interface/zin_topbar.gfx`, `interface/zin_aoaz_bar.gui`, `interface/topbar.gui`, the Aoaz bar's scripted files and one English file) and writes `files/`, `content.json`, `world.json`. Nothing touches the live mod; the next `zin-live.sh sync` restores it. Run it again if the source changes before the boot.

## Boot (the ZIN slot, WSL up)

```bash
DRIVE_OVERLAY=/mnt/c/zui/topbar_overlay bash tools/acceptance/drive.sh /mnt/c/zui/topbar_run
```

Use the take script (`heavy-slot.sh take "zin-lane: ui night topbar capture"`, released in an EXIT trap). When `ready` appears, close the opening events (they pause the game), then copy `cmd-1.txt` to `cmd-6.txt` of this folder into the run folder, one at a time, waiting for each `done-N`. The game runs at 1600 x 900 (Xvfb), so 1280 x 720 is not captured by this boot.

| Step | Picture | What to look at |
|---|---|---|
| d00 (the boot's own) | the bar at rest | the whole bar beside `docs/plans/interface_r3/topbar_b13_concept.jpg`: flag in its housing, seven values and five lesser values on their pills, the three ratio bars under the pills (not over them), fourteen buttons, the corner (age, regency, two values, five panel buttons, lantern with its meter), the date plate and speed row |
| d1 | pointer on the factories pill | its tooltip, the bar beneath |
| d2 | pointer on the Gathering Dark plaque | the Aoaz tooltip, not the engine's tension tooltip (README of lane A: it may set its own) |
| d3 | pointer on the Research button | the tooltip and the lit cell |
| d4 | a click on it | the open window, the button's open state, the window clear of the corner |
| d5 | window closed (second click), pointer on the first panel button | its tooltip |
| d6 | a click on it | the realm page opens at the left edge under the bar, the corner's buttons not hidden (the b1 fault: panels covered them) |

Coordinates are the offline render's at 1600 x 900 (`topbar_v2_1600x900_layout.json`): the factories pill at (666, 17, 46 x 28), the Gathering Dark plaque at (1477, 66, 95 x 78), the first window button at (215, 63, 47 x 39) and the Research button at (365, 63), the panel buttons on the corner's lower row at y about 130. A pointer that lands on empty map in a capture means a coordinate moved: read `d00` and correct the step.

## What the capture settles

Whether the corner draws its Aoaz values and the lantern meter on the engine's boxes, whether the icons and the date plate are the bar's art, whether the ratio bars sit clear of the pills, and the in-game form of the alert tier, the army plinths and the console (visible in d00).
