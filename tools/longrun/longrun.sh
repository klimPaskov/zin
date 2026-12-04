#!/bin/sh
# usage: tools/longrun/longrun.sh <label> <historical 1|0>      (Git Bash, from anywhere)
# A whole-game observer run of ZIN on the isolated Linux game copy (tools/acceptance), for the owner's answer 145: the game runs at
# top speed in observer mode from the start date to STOP_DATE (default the end date, 1800.1.1), autosaving as plain text; every new
# save is copied out zipped, the screen is captured every CAPTURE_EVERY seconds, and the run's evidence lands in /c/zlongrun/<label>/.
# Then `python tools/longrun/analyze.py /c/zlongrun/<label>` writes the report.
#
# Settings (environment):
#   STOP_DATE=1800.1.1    stop once a save or game.log reaches this date (a short harness test: 1748.6.1)
#   AUTOSAVE=MONTHLY      the profile's autosave interval: NEVER, MONTHLY, HALFYEAR or YEARLY. Monthly by default: game.log carries a
#                         new date only when a script logs (the t2-hist test of 22 November 2026 saw none for 60 real minutes), so the
#                         saves are the run's clock for the hang check; each is about 68 MB of text, 7 MB zipped
#   DUMP_EVERY=12         run debug_dumpevents through the console after every this many new saves (0: only at the end); the counts
#                         are cumulative since the start, so the report reads the events of each year from two dumps
#   CAPTURE_EVERY=1200    seconds between screen captures (drive.sh ends a session after 45 idle minutes, so keep it under 2700)
#   HANG_MIN=60           minutes without a new save and without a new game.log date before the run is called hung (a game month
#                         took 7.5 real minutes in March to June 1748)
#   MAX_HOURS=96          real hours after which the run stops whatever the date (counted from the start of play)
#   DEADLINE_MIN=0        real minutes from the slot take after which the chunk stops in any phase, boot included (0: none). The
#                         EXIT trap then closes the game and its Xvfb, frees the WSL game lock and releases the slot, with no session
#                         needed (the coordinator, 28 November 2026: a run must end itself if usage runs out mid-run)
#   SLOT_WAIT=60          seconds to wait for a heavy slot (the pool of hoi4-factory/scripts/heavy-slot.sh)
#   ZOOM_OUT=12           mouse-wheel steps out after the start, so the captures show a wide part of the map
#   UNPAUSE_KEY=0         1 also presses space after the console (if gamespeed 5 leaves the clock paused)
#   LONGRUN_CONSOLE       console lines for the start file, separated by ';' (default: observe; debug_events; gamespeed 5)
#   DRIVE_OVERLAY         passed to drive.sh: boot live ZIN plus a test overlay (overlay-build.mjs output, WSL path)
#
# The heavy slot is taken only when the run is ready to start and released in the EXIT trap; the shared WSL game lock
# (/tmp/hoi4_wsl.lock) is taken by zin-live.sh start inside drive.sh and freed by its stop. The trap also puts the profile's
# settings back (collect.py restore), removes the run's saves, stops the game, drops the cache and resyncs the copy.
# Never touches the Windows game. Run only on the lead's word for a full run.
#
# Chunks (the lead, 23 November 2026): one game lock holds one game, so a run goes in chunks of CHUNK_YEARS game years (default 10,
# about 15 real hours), each its own slot take with its own exit trap. The first call with a new label starts the run; every later
# call with the same label resumes it from its last save through the main menu's Continue (collect.py prep --resume) and runs the
# next chunk. The run is finished when result.txt says STOP-DATE-REACHED or END-DATE-REACHED.
#   CHUNK_YEARS=10        game years per chunk
#   MEM_HIGH=6000M        the game's memory ceiling (ZIN_MEM_HIGH) for a chunk, used only when the pool's memory line passes right after
#                         the take; otherwise 4500M. MEM_STOP_PCT=97: a chunk whose game stays above this share of the ceiling for three
#                         polls ends cleanly (its last monthly save is the next chunk's start) instead of paging under the ceiling.
set -u
label=${1:?usage: longrun.sh <label> <historical 1|0>}; hist=${2:?usage: longrun.sh <label> <historical 1|0>}
case "$hist" in 0|1) ;; *) echo "historical must be 1 or 0"; exit 2 ;; esac
case "$label" in *[!a-z0-9_-]*) echo "label: lowercase letters, digits, _ and - only"; exit 2 ;; esac
CHUNK_YEARS=${CHUNK_YEARS:-10}; MEM_HIGH=${MEM_HIGH:-6000M}; MEM_STOP_PCT=${MEM_STOP_PCT:-97}
STOP_DATE=${STOP_DATE:-1800.1.1}; AUTOSAVE=${AUTOSAVE:-MONTHLY}; CAPTURE_EVERY=${CAPTURE_EVERY:-1200}; HANG_MIN=${HANG_MIN:-60}; DUMP_EVERY=${DUMP_EVERY:-12}
MAX_HOURS=${MAX_HOURS:-96}; DEADLINE_MIN=${DEADLINE_MIN:-0}; SLOT_WAIT=${SLOT_WAIT:-60}; ZOOM_OUT=${ZOOM_OUT:-12}; UNPAUSE_KEY=${UNPAUSE_KEY:-0}
SLOT=/c/Users/klimp/Documents/Projects/hoi4-factory/scripts/heavy-slot.sh
REPO="/c/Users/klimp/OneDrive/Documents/Paradox Interactive/Hearts of Iron IV/mod/zin"
WREPO="/mnt/c/Users/klimp/OneDrive/Documents/Paradox Interactive/Hearts of Iron IV/mod/zin"
ACC="$WREPO/tools/acceptance"; COL="$WREPO/tools/longrun/collect.py"
R=/c/zlongrun/$label; W=/mnt/c/zlongrun/$label
RESUME=0
if [ -e "$R/state.json" ]; then
  # finished only at the end date, or when its stop date is at or past this call's STOP_DATE (a day-1 chunk's stop is not the run's end)
  prev=$(cat "$R/result.txt" 2>/dev/null)
  case "$prev" in
    END-DATE-REACHED*) echo "$label is finished: $prev"; exit 2 ;;
    STOP-DATE-REACHED*) pd=$(echo "$prev" | awk '{ print $2 }' | awk -F. '{ printf "%d
", $1 * 10000 + ($2 + 0) * 100 + ($3 + 0) }')
      sd=$(echo "$STOP_DATE" | awk -F. '{ printf "%d
", $1 * 10000 + ($2 + 0) * 100 + ($3 + 0) }')
      [ "$pd" -ge "$sd" ] && { echo "$label is finished: $prev"; exit 2; } ;;
  esac
  RESUME=1
elif [ -e "$R" ]; then echo "$R exists without a run state; pick a new label"; exit 2; fi
mkdir -p "$R"
chunk=$(( $(ls -d "$R"/drive_c* 2>/dev/null | wc -l) + 1 ))
D=$R/drive_c$chunk; DW=$W/drive_c$chunk
# the pool keeps one slot for takes whose text starts with zin-lane: (the lead, 23 November 2026)
TXT="zin-lane: long run $label chunk $chunk (historical $hist)"
log() { printf '%s %s\n' "$(date '+%Y-%m-%d %H:%M:%S')" "$*" | tee -a "$R/run.log"; }
wslx() { MSYS_NO_PATHCONV=1 wsl.exe -e bash -lc "$1"; }
lockfree() { wslx '[ ! -e /tmp/hoi4_wsl.lock ]'; }
lockfree || { log "GAME-LOCK-HELD: $(wslx 'cat /tmp/hoi4_wsl.lock')"; exit 3; }
wslx 'pgrep -x hoi4 >/dev/null' && { log "A Linux game is running"; exit 3; }
# pre-slot gate: the copy must match its own manifests, or drive.sh's sync refuses after the slot is taken ("Edited private file";
# 22 November 2026: a lane's map files laid into the copy). Restoring it is the owner of that state's call, so the run only reports.
gate=$(wslx "cd \"$ACC\" && python3 diag-restore.py list /tmp/longrun_gate_$label.txt")
case "$gate" in "mismatched 0 missing 0"*) ;; *) log "COPY-NOT-CLEAN: $gate (list in WSL /tmp/longrun_gate_$label.txt)"; [ "$RESUME" = 1 ] || rm -rf "$R"; exit 3 ;; esac
# the date compare: y.m.d -> one number
dnum() { echo "${1:-0.0.0}" | awk -F. '{ printf "%d\n", $1 * 10000 + ($2 + 0) * 100 + ($3 + 0) }'; }
jget() { printf '%s' "$1" | python -c "import json,sys; v=json.load(sys.stdin).get('$2'); print('' if v is None else v)"; }

sh "$SLOT" take "$TXT" "$SLOT_WAIT"; rc=$?
[ $rc -eq 0 ] || { log "SLOT-NOT-TAKEN ($rc)"; exit 3; }
t_take=$(date +%s)
past_deadline() { [ "$DEADLINE_MIN" -gt 0 ] && [ $(( $(date +%s) - t_take )) -gt $((DEADLINE_MIN * 60)) ]; }
# the higher memory ceiling only while the pool's memory line passes right after the take
if sh "$SLOT" status | head -1 | grep -q 'WAIT'; then MEM=4500M; else MEM=$MEM_HIGH; fi
mem_mb=$(echo "$MEM" | tr -cd '0-9'); mem_stop=$(( mem_mb * MEM_STOP_PCT / 100 )); mem_over=0; mem_peak=0
WPID=""; RESULT="UNFINISHED"
cleanup() {
  log "cleanup: $RESULT"
  touch "$D/quit" 2>/dev/null
  if [ -n "$WPID" ] && kill -0 "$WPID" 2>/dev/null; then
    for _ in $(seq 1 24); do kill -0 "$WPID" 2>/dev/null || break; sleep 10; done
    kill "$WPID" 2>/dev/null
  fi
  wslx "cd \"$ACC\" && bash zin-live.sh stop >/dev/null 2>&1; python3 \"$COL\" restore \"$W\"; bash drop-cache.sh 2>&1 | tail -1; [ -e /tmp/hoi4_wsl.lock ] && echo LOCK-STILL-THERE: \$(cat /tmp/hoi4_wsl.lock) || echo GAME-LOCK-FREE" 2>&1 | tee -a "$R/run.log"
  wslx "cd \"$ACC\" && bash zin-live.sh sync 2>&1 | tail -1" 2>&1 | tee -a "$R/run.log"
  sh "$SLOT" release "$TXT" | tee -a "$R/run.log"
  echo "$RESULT" > "$R/result.txt"
}
trap cleanup EXIT
trap 'RESULT="INTERRUPTED"; exit 1' INT TERM HUP

log "run $label chunk $chunk historical=$hist stop=$STOP_DATE chunk_years=$CHUNK_YEARS autosave=$AUTOSAVE memory=$MEM"
(cd "$REPO" && git rev-parse HEAD > "$R/repo_head_c$chunk.txt"; [ -e "$R/repo_head.txt" ] || cp "$R/repo_head_c$chunk.txt" "$R/repo_head.txt")
# the game build of this chunk: AI defines differ between game releases (1.19 to 1.20, docs/plans/interface_r3/07_game_update_1_20_0_0.md),
# so a run's chunks and the two compared runs must be on one build; the report and the compare show it
wslx "python3 -c \"import json; print(json.load(open('/home/klim/games/hoi4/launcher-settings.json'))['rawVersion'])\"" > "$R/game_version_c$chunk.txt" 2>&1
log "game build $(cat "$R/game_version_c$chunk.txt")"
rflag=""; [ "$RESUME" = 1 ] && rflag="--resume"
prep=$(wslx "python3 \"$COL\" prep \"$W\" $hist $AUTOSAVE $rflag" 2>&1); printf '%s\n' "$prep" >> "$R/run.log"
case "$prep" in *PREP-OK*) ;; *) RESULT="PREP-FAILED: $(printf '%s' "$prep" | tail -1)"; exit 3 ;; esac
from=$(printf '%s' "$prep" | sed -n 's/.*resume=\([0-9.]*\).*/\1/p'); [ -n "$from" ] || from=1748.3.1
# this chunk's stop: CHUNK_YEARS after its start, never past the run's stop
cstop=$(echo "$from" | awk -F. -v y="$CHUNK_YEARS" '{ printf "%d.%d.%d\n", $1 + y, $2, $3 }')
[ "$(dnum "$cstop")" -gt "$(dnum "$STOP_DATE")" ] && cstop=$STOP_DATE
log "chunk $chunk: from $from to $cstop"
wslx "grep -h -A3 '^gameplaysettings' /home/klim/.local/share/zin-acceptance-20261015/profile/gameplaysettings.txt" >> "$R/run.log"
log "starting drive.sh"
ov=""; [ -n "${DRIVE_OVERLAY:-}" ] && ov="DRIVE_OVERLAY=$DRIVE_OVERLAY"
# a resumed chunk: Single Player, then Continue (the single-player column's first tablet, 44 px above New Game: frontendmainview.gui,
# sp_continue_button at y 58, sp_new_button at y 102), which loads the resume save; drive.sh's later setup clicks fall on the bare map
cont=""; [ "$RESUME" = 1 ] && cont="DRIVE_NEW='800 508' DRIVE_SELECT='800 450' DRIVE_SELECT_BTN='800 450' DRIVE_PLAY='800 450'"
# ZIN_GDB=1 runs the chunk's game under gdb (crash triage: zin-live.sh start), its report in the chunk's gdb.txt
gd=""; [ -n "${ZIN_GDB:-}" ] && gd="ZIN_GDB=$W/gdb_c$chunk.txt${ZIN_GDB_CMDS:+ ZIN_GDB_CMDS=$ZIN_GDB_CMDS}"
wslx "cd \"$ACC\" && ZIN_MEM_HIGH=$MEM $ov $cont $gd bash drive.sh \"$DW\"" > "$R/drive_c$chunk.log" 2>&1 &
WPID=$!
# boot: drive.sh writes ready (or quits on STILL-AT-MENU) after about 25 minutes
waited=0
while [ ! -e "$D/ready" ]; do
  kill -0 "$WPID" 2>/dev/null || { RESULT="BOOT-FAILED: $(tail -2 "$R/drive_c$chunk.log" | tr '\n' ' ')"; exit 3; }
  [ -e "$D/quit" ] && { RESULT="BOOT-FAILED: still at the menu"; exit 3; }
  sleep 15; waited=$((waited + 15)); [ $waited -gt 3000 ] && { RESULT="BOOT-TIMEOUT"; exit 3; }; past_deadline && { RESULT="DEADLINE in the boot"; exit 3; }
done
log "game started (d00.png)"
n=0
step() {  # step <lines...>: write the next command file, wait for its capture
  n=$((n + 1)); printf '%s\n' "$@" > "$D/cmd-$n.tmp" && mv "$D/cmd-$n.tmp" "$D/cmd-$n.txt"
  w=0; while [ ! -e "$D/done-$n" ]; do kill -0 "$WPID" 2>/dev/null || return 1; sleep 5; w=$((w + 5)); [ $w -gt 900 ] && return 1; done
  return 0
}
# 1: the console run (one run per session: later console openings are not reliable on this harness). A click on the bare map first takes
# the keyboard from any text field; the picture is taken with the console open, so its answers can be read.
step "mousemove 800 720" "click 1" "sleep 1" "key grave" "sleep 2" "type run" "key space" "type zin_longrun.txt" "key Return" "sleep 4" \
  || { RESULT="CONSOLE-STEP-FAILED"; exit 3; }
# 2: close the console, zoom out, let the clock run
unp=""; [ "$UNPAUSE_KEY" = 1 ] && unp="key space"
step "key grave" "sleep 1" "mousemove 800 450" "click --repeat $ZOOM_OUT --delay 150 5" $unp "sleep 20" || { RESULT="START-STEP-FAILED"; exit 3; }
log "console run and start done (d1, d2)"
t0=$(date +%s); last_cap=$t0; caps=0; next_dump=""
printf 'n\treal\tlog_date\tsave_date\n' > "$R/captures.tsv"
while :; do
  sleep 60
  st=$(wslx "python3 \"$COL\" poll \"$W\"" 2>>"$R/poll.err" | tail -1)
  [ -n "$st" ] || { log "poll gave nothing"; continue; }
  alive=$(jget "$st" alive); ld=$(jget "$st" log_date); la=$(jget "$st" log_age_s); sd=$(jget "$st" save_date); sa=$(jget "$st" save_age_s); new=$(jget "$st" new)
  [ "$new" != "[]" ] && log "save $new (log date $ld, rss $(jget "$st" rss_mb) MB)"
  now=$(date +%s)
  if [ "$alive" != True ] || ! kill -0 "$WPID" 2>/dev/null; then RESULT="GAME-DIED at log date $ld, last save $sd"; break; fi
  best=$ld; [ "$(dnum "$sd")" -gt "$(dnum "$ld")" ] && best=$sd
  if [ "$(dnum "$best")" -ge "$(dnum "$STOP_DATE")" ]; then RESULT="STOP-DATE-REACHED $best"; break; fi
  if [ "$(dnum "$best")" -ge "$(dnum "$cstop")" ]; then RESULT="CHUNK-DONE $best"; break; fi
  # memory: the peak of the chunk, and a clean end before the game pages under its ceiling
  rss=$(jget "$st" rss_mb); rss=${rss:-0}; [ "$rss" -gt "$mem_peak" ] && mem_peak=$rss
  if [ "$rss" -gt "$mem_stop" ]; then mem_over=$((mem_over + 1)); else mem_over=0; fi
  if [ "$mem_over" -ge 3 ]; then RESULT="MEMORY-CEILING at $best (resident $rss MB of $MEM)"; break; fi
  age=$la; [ -n "$sa" ] && [ "$sa" -lt "$age" ] && age=$sa
  if [ "$age" -gt $((HANG_MIN * 60)) ]; then
    if [ "$(dnum "$best")" -ge 17991201 ]; then RESULT="END-DATE-REACHED (no progress after $best)"; else RESULT="HUNG at $best (no progress for ${age}s)"; fi
    break
  fi
  if [ $((now - t0)) -gt $((MAX_HOURS * 3600)) ]; then RESULT="MAX-HOURS at $best"; break; fi
  if past_deadline; then RESULT="DEADLINE at $best (${DEADLINE_MIN} minutes from the take)"; break; fi
  [ -e "$R/stop" ] && { RESULT="STOPPED-BY-FILE at $best"; break; }
  # the yearly event count (a later console run took on this harness: the closing run of the t2-hist test wrote its dump and save)
  nsaves=$(jget "$st" saves)
  [ -n "$next_dump" ] || next_dump=$(( ${nsaves:-0} + DUMP_EVERY ))
  if [ "$DUMP_EVERY" -gt 0 ] && [ "${nsaves:-0}" -ge "$next_dump" ]; then
    step "mousemove 800 720" "click 1" "sleep 1" "key grave" "sleep 2" "type run" "key space" "type zin_longrun_dump.txt" "key Return" "sleep 4" "key grave" "sleep 2" \
      && log "event dump after $nsaves saves (capture d$n)"
    next_dump=$((next_dump + DUMP_EVERY)); last_cap=$(date +%s)
  fi
  if [ $((now - last_cap)) -ge "$CAPTURE_EVERY" ]; then
    step "sleep 1" && { caps=$((caps + 1)); printf '%s\t%s\t%s\t%s\n' "$n" "$(date '+%F %T')" "$ld" "$sd" >> "$R/captures.tsv"; }
    last_cap=$now
  fi
done
log "$RESULT; peak resident memory $mem_peak MB of $MEM"
echo "chunk $chunk: $RESULT; peak $mem_peak MB of $MEM" >> "$R/chunks.txt"
# the closing console run (debug_dumpevents writes the event counts to game.log; savegame writes a last save); it may not open, as
# later console runs often do not on this harness, so its result is checked, not assumed
if kill -0 "$WPID" 2>/dev/null; then
  step "mousemove 800 720" "click 1" "sleep 1" "key grave" "sleep 2" "type run" "key space" "type zin_longrun_end.txt" "key Return" "sleep 90" "key grave" "sleep 2"
  st=$(wslx "python3 \"$COL\" poll \"$W\"" 2>>"$R/poll.err" | tail -1); log "closing poll: $st"
fi
touch "$D/quit"; wait "$WPID"; WPID=""
tail -3 "$R/drive_c$chunk.log" | tee -a "$R/run.log"
