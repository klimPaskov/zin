# Linux capture window

The isolated Linux game runs one session at a time (the shared WSL lock), and `zin-live.sh sync` refuses unless `art/source/provenance.jsonl` and every other managed file match `.zin-content.json`, so an append by any lane between an apply and the sync blocks the capture. The lead hands out windows here; a lane holding the window does build, apply, sync and capture, and no other lane appends provenance records or applies a build until the holder reports done.

| Holder | From | Until | Status |
| --- | --- | --- | --- |
| focus layouts (`local_90964f9a-145b-442b-a0d2-162c8e817755`) | 6 November 2026, after the owner's disk compaction | reported done (6c4c9c27, 5070f517) | closed |
| interface windows (`local_80ca31de-7461-490b-bd7e-b914f75ea699`) | 6 November 2026, after the focus window | reported done (849a644b, 85e8041d, 58e4f8e6); the owner then had WSL Steam stopped | closed |
| pictograms (`local_d2bd65a2-5c0c-499b-8b7b-aca0bdcda851`), with the lead measuring the load errors from the same run | 6 November 2026, after the owner allowed Linux games again | reported done (b85f55a3, 232bc81c); 20 error.log lines, none from ZIN content | closed |
| interface windows round 2 (`local_80ca31de-7461-490b-bd7e-b914f75ea699`) | 8 November 2026, while the map waits for HOI4 Agent Tools 4.11.1 | when it reports done | open |

Queue after the open window: the map rebuild (4.11.1 installed on 8 November 2026 from the release tarball; npm holds the version until the owner approves it on npmjs.com) (its `create_world` write changes managed files, so the write itself waits for its window, followed by rebuild, apply and the capture sweep), portraits (the T06 to T21 wiring in one batched build), the ZIN static models session (`local_27f24aea-ca76-47db-8c13-419405a136fd`, owner decision D-29: Castle of Yeldenne, Golden Court of Parim and the galley of Aenor, installed only through the lead with manifest lines, a job root, an idle animation and acceptance; the earlier untracked install waits in `C:\Users\klimp\zin-parked-landmarks-20261108\`). The lead measures the load errors from the pictogram window's `error.log` with `tools/content/checks/error_budget.mjs` and needs no window of its own.
