#!/bin/sh
# The assets lead's badge queue (lane_queue.md order), two lanes of at most three requests each, ten in all for every ZIN drawer.
# Each lane runs `batch.mjs drawmany` over its job list in chunks of three and stops before a chunk when HOLD.json exists, and
# after a chunk whose output names a rate limit or sign-out. Run from the repository root:   sh docs/plans/assets_bulk/resume_draw.sh
cd "$(dirname "$0")/../../.."
D=docs/plans/assets_bulk
lane(){ # lane <jobs file> <log file>
  LOG="$2"; set -- $(cat "$1")
  while [ $# -gt 0 ]; do
    [ -f $D/HOLD.json ] && { echo "HOLD present, stopping" >> "$LOG"; return 3; }
    CHUNK=""; i=0
    while [ $i -lt 3 ] && [ $# -gt 0 ]; do CHUNK="$CHUNK $1"; shift; i=$((i+1)); done
    echo "== $(date -u +%H:%M:%SZ) chunk:$CHUNK" >> "$LOG"
    node tools/content/assets_bulk/batch.mjs drawmany $CHUNK >> "$LOG" 2>&1
    tail -n 40 "$LOG" | grep -qiE 'http_?429|rate[ _-]?limit(ed)?|signed out|token_revoked' && { echo "limit or sign-out seen, stopping" >> "$LOG"; return 4; }
  done; }
lane $D/resume_jobs_1.txt $D/resume_lane1.log &
lane $D/resume_jobs_2.txt $D/resume_lane2.log &
wait
