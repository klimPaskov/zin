# Linux capture window

The isolated Linux game runs one session at a time (the shared WSL lock), and `zin-live.sh sync` refuses unless `art/source/provenance.jsonl` and every other managed file match `.zin-content.json`, so an append by any lane between an apply and the sync blocks the capture. The lead hands out windows here; a lane holding the window does build, apply, sync and capture, and no other lane appends provenance records or applies a build until the holder reports done.

| Holder | From | Until | Status |
| --- | --- | --- | --- |
| focus layouts (`local_90964f9a-145b-442b-a0d2-162c8e817755`) | after the owner's disk compaction (WSL restarted) | 45 minutes later, or when it reports done | waiting |

Queue after it: interface windows (captures beside the mockup), pictograms, portraits.
