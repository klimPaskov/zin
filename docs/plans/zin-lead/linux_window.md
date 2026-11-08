# Linux capture window

The isolated Linux game runs one session at a time (the shared WSL lock), and `zin-live.sh sync` refuses unless `art/source/provenance.jsonl` and every other managed file match `.zin-content.json`, so an append by any lane between an apply and the sync blocks the capture. The lead hands out windows here; a lane holding the window does build, apply, sync and capture, and no other lane appends provenance records or applies a build until the holder reports done.

| Holder | From | Until | Status |
| --- | --- | --- | --- |
| focus layouts (`local_90964f9a-145b-442b-a0d2-162c8e817755`) | 6 November 2026, after the owner's disk compaction | reported done (6c4c9c27, 5070f517) | closed |
| interface windows (`local_80ca31de-7461-490b-bd7e-b914f75ea699`) | 6 November 2026, after the focus window | reported done (849a644b, 85e8041d, 58e4f8e6); the owner then had WSL Steam stopped | closed |
| pictograms (`local_d2bd65a2-5c0c-499b-8b7b-aca0bdcda851`), with the lead measuring the load errors from the same run | 6 November 2026, after the owner allowed Linux games again | reported done (b85f55a3, 232bc81c); 20 error.log lines, none from ZIN content | closed |
| interface windows round 2 (`local_80ca31de-7461-490b-bd7e-b914f75ea699`) | 8 November 2026, while the map waited for HOI4 Agent Tools 4.11.1 | reported done (2133e96c, 63283683); the owner judged the composition poor, so a per-window mockup and re-layout round follows | closed |
| map rebuild (`local_1bdc19e2-d27d-41d5-96d4-a39062c86c62`) | 8 November 2026; the 4.11.1 `create_world` write landed at 19:22 | reported done (7507bc8c, 44d6c087; 35 captures, no map error) | closed |
| the lead: the D-29 static models check and the lake close-ups | 8 November 2026, 21:41 to 23:00 | closed. The models never reached the run (`zin-live.sh sync` ships only manifest-listed files; they install through a build and apply). It found the red dashed rows: the 596 "World rim" impassable adjacencies across the wrap seam, drawn as map-wide crossing lines. `error.log` had 5 lines, all exempt | closed |
| interface layout round (`local_80ca31de-7461-490b-bd7e-b914f75ea699`) | 8 November 2026, after the lead's window | when it reports the windows, the doctrine and technology screens and `error.log` | open |

Queue after the open window: the ZIN static models of D-29 (session `local_c299494c-2278-4565-9e57-617e306ba01f`), once a builder module stages them like `units3d.mjs` (the content build stages only what a module stages, and `zin-live.sh sync` ships only manifest files); the lead builds, applies and checks them. Then the portraits (the T06 to T21 wiring in one batched build), then the pictograms (the doctrine mastery strips after the hoi4-imagegen vertical `anim_scroll`, K97). Before every apply, read `apply.mts <staged> plan`'s deleted and written lists. The lead measures the load errors from each window's `error.log` with `tools/content/checks/error_budget.mjs`.
