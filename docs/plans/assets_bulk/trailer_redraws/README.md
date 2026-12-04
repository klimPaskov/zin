# Trailer redraws

Full-size redraws of Chronicle plates, super-event pictures and the loading screen load_1 for the ZIN launch trailer.
Nothing here has been sent: each body in this folder carries `approve: true` and is for the assets lead to run.
The order of the requests is in `ORDER.txt`; the body of each picture is `<name>.json`.

## Canvas finding

The ChatGPT-login route does not generate large canvases.
The backend (reported as gpt-image-2-codex) picks the size from the requested aspect, with a budget of about 1.57 million pixels.
Recorded native sizes in `.hoi4-imagegen/ledger.jsonl` and `art/source/provenance.jsonl`: 8:3 gives 2048x768 (every chronicle_v2 plate), 3:1 gives 2172x724, 3:2 gives 1536x1024, 16:9 gives about 1672x941.
Image quality is reported as low in the plate records.
The older plates (3072x1184 raws in the provenance file) came from the retired gptimage route and no raws remain.
The tool's `generation` block in the free plan is not the provider size.
The video lead's decision (4 December 2026): every redraw ships at the backend's native size, with no upscale; the video lead resizes once, at render time (2048 wide covers a 1920 frame with room for a gentle push). So each body's `canvas` is the native size and the family's `fill_canvas` changes nothing:

| Picture kind | Canvas (native) |
| --- | --- |
| Chronicle plate, 8:3 | 2048x768 |
| Super-event, 3:2 | 1536x1024 |
| load_1, 16:9 | 1672x941 |

The first of each kind (aoaz, western_crossing, load_1) is drawn first and copied to `out/` for the video lead's look before the rest go out.
The `zin_chronicle_plates` style pack fixes the canvas at 864x324 and the tool refuses any other canvas with it, so the plate bodies do not name it.
They send the committed plate, `cat_order.png` and `glernaen.png` (two of the pack's own accepted plates) as style anchors, and the brief repeats the pack's look sentence.
The free plan of every body (approve and idempotency_key removed) was checked: all 19 plan without error and report the intended canvas.

## Pictures

Committed plates are `art/source/chronicle/plates/<name>.png` (864x324); original prompts are the lines of `art/source/provenance.jsonl` whose `out` names that file (records `chronicle-plate-<name>` for the first generation, `chronicle-v2-*` for worship_of_twelve, making_of_the_world, aoaz and volgan v2).
The briefs restate each committed picture as it is now, not the older prompt where the two differ.

| Name | Source file | Exclusions beyond the standard ones |
| --- | --- | --- |
| aoaz | plates/aoaz.png (chronicler's desk, blank vellum, compass, quill, candle, books) | no lettering, nothing drawn on the vellum |
| man_from_ice | plates/man_from_ice.png | the sleeping man in the ice is left out: the ice block is empty and clear; the lantern-bearer on the ice field stays |
| last_crowns | plates/last_crowns.png | plain banners, no readable emblem |
| volgan | plates/volgan.png | no face or figure in the storm |
| the_dead | plates/the_dead.png | none |
| worship_of_twelve | plates/worship_of_twelve.png | no god's face or body, no statues of people |
| storm_voyage | plates/storm_voyage.png | none |
| einar | plates/einar.png | none |
| host_from_east | plates/host_from_east.png | none |
| grand_alliance | plates/grand_alliance.png | plain banners |
| four_camps | plates/four_camps.png | plain banners |
| concord_council | plates/concord_council.png (the cloister hall of banners as committed) | no lettering |
| open_gates | plates/open_gates.png | none |
| making_of_the_world | plates/making_of_the_world.png | no planet, globe or figure |
| black_north_marches | art/source/events/super/zin_se_black_north_marches.png (768x512), record `super-event-black_north_marches` | no crowned skeleton commander (Zol's servant), no crown on any skeleton, no Zol |
| black_compact | art/source/events/super/zin_se_black_compact.png, record `super-event-black_compact` | no green lanterns and no green light at all |
| western_crossing | art/source/events/super/zin_se_western_crossing.png (the 3:2 super-event picture, not the 2.6:1 news picture events/western_crossing.png), record `super-event-western_crossing` | none |
| east_crosses_the_rift | art/source/events/super/zin_se_east_crosses_the_rift.png, record `super-event-east_crosses_the_rift` | none |
| load_1 | art/source/loadingscreens/load_1.png (1448x1086, 4:3), record `loading-screen-1` | recomposed to 16:9 by widening the lake and sky, since 1920x1080 is not 4:3 |

Super-event pictures are committed at 768x512, so the redraws are a repaint from a small reference.
Check the first result of each kind before the rest are run (first-ten rule).

## Trailer project

The trailer project (`C:/Users/klimp/Documents/Projects/zin-trailers/zin-launch/`) only reads finished files from the folder the assets lead names.
It never reads this folder, the request bodies or the generated candidates.
