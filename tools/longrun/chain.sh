#!/bin/sh
# chain.sh: runs one long run's chunks back to back with longrun.sh, each its own slot take, until the run ends or a chunk fails.
#   sh tools/longrun/chain.sh <label> <historical 1|0> [first_stop]
#   first_stop    the first chunk's stop date when the run does not exist yet (hist-2: 1748.3.2, the day-1 state for the start-state lane)
# Environment, passed on to every chunk: CHUNK_YEARS (default 1: one game year from a fresh start peaked at 5.65 GB of the 6 GB ceiling,
# run l8f of 28 November 2026), DEADLINE_MIN (default 150 per chunk: about 70 minutes a game year plus the boot), STOP_DATE (default 1800.1.1),
# SLOT_WAIT (default 14400), MAX_FAILS (default 2 failed chunks in a row before the chain stops).
# Between chunks the chain writes the run's report (analyze.py report) and C:/zlongrun/<label>.chain/boundary.txt (the time, the chunk just
# done and its result), the moment a new apply may come in: the next chunk's take waits for the ZIN slot, so an apply that holds the
# slot finishes first and the next chunk syncs its tree. A file C:/zlongrun/<label>.chain/hold makes the chain wait at the boundary until it
# is removed (the lead or zin-build may set it); C:/zlongrun/<label>.chain/stop ends the chain at the next boundary (its own folder: longrun.sh refuses a run folder without a run state).
# The chain ends on: STOP-DATE-REACHED at the final stop date, END-DATE-REACHED, MAX_FAILS failed chunks, or the stop file.
set -u
label=$1; hist=$2; first=${3:-}
REPO="$(cd "$(dirname "$0")/../.." && pwd)"
Z=/c/zlongrun; R="$Z/$label"; C="$Z/$label.chain"
FINAL=${STOP_DATE:-1800.1.1}; MAX_FAILS=${MAX_FAILS:-2}
export CHUNK_YEARS=${CHUNK_YEARS:-1} DEADLINE_MIN=${DEADLINE_MIN:-150} SLOT_WAIT=${SLOT_WAIT:-14400}
say() { mkdir -p "$C"; printf '%s chain: %s\n' "$(date '+%Y-%m-%d %H:%M:%S')" "$*" | tee -a "$C/chain.log"; }
fails=0
while :; do
  stop=$FINAL
  # the day-1 stop holds until the run has a save (a first chunk that failed at boot leaves a state but no save)
  [ -n "$first" ] && { [ ! -e "$R/state.json" ] || [ -z "$(ls "$R/saves" 2>/dev/null)" ]; } && stop=$first
  say "chunk to $stop (chunk years $CHUNK_YEARS, deadline $DEADLINE_MIN min)"
  before=$(stat -c %Y "$R/result.txt" 2>/dev/null || echo 0)
  (cd "$REPO" && STOP_DATE=$stop sh tools/longrun/longrun.sh "$label" "$hist" >> "$Z/$label.console.log" 2>&1)
  res=$(cat "$R/result.txt" 2>/dev/null || echo "NO-RESULT")
  # a refused call (a finished run, a held game lock) leaves the last chunk's result.txt unchanged: never read it as this chunk's
  [ "$(stat -c %Y "$R/result.txt" 2>/dev/null || echo 0)" = "$before" ] && res="NO-NEW-RESULT (last: $res)"
  say "result: $res"
  (cd "$REPO" && python -E tools/longrun/analyze.py report "$R" "docs/plans/longrun/$label" >> "$C/chain.log" 2>&1) || say "report failed (see chain.log)"
  printf '%s\t%s\t%s\n' "$(date '+%F %T')" "$res" "$stop" > "$C/boundary.txt"
  case "$res" in
    STOP-DATE-REACHED*) [ "$stop" = "$FINAL" ] && { say "run finished"; exit 0; }; fails=0 ;;
    END-DATE-REACHED*) say "run finished"; exit 0 ;;
    CHUNK-DONE*|MEMORY-CEILING*|DEADLINE\ at*) fails=0 ;;
    *) fails=$((fails + 1)); say "failed chunk $fails of $MAX_FAILS" ;;
  esac
  [ "$fails" -ge "$MAX_FAILS" ] && { say "stopping: $MAX_FAILS failed chunks in a row"; exit 3; }
  [ -e "$C/stop" ] && { say "stop file: ending at this boundary"; exit 0; }
  while [ -e "$C/hold" ]; do sleep 60; done
done
