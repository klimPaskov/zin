#!/bin/sh
# Game look of the relief field's V6 and V7 (owner answer 125): four boots under ONE slot hold, in order V6t V6d V7t V7d
# (t: terrain readable, test-only no night and no realm fill, the colour map kept; d: political daylight, test-only no night).
# Boot V7d appends worker 10's cloud wall test (cmds_V7d from capture_E/commands4.py --wall). Every overlay carries the proposed lighting defines (SUN_HEIGHT 300, top ambient 0.55). Steps: cmds_Q (capture_E/commands4.py).
# The shared WSL game lock (/tmp/hoi4_wsl.lock) is taken by zin-live.sh start inside drive.sh and freed by its stop; this script
# refuses to start while the lock exists, and its EXIT trap ends the game (zin-live.sh stop frees the lock), drops the cache
# and releases the slot, so neither can outlive the run. Run only on the lead's word; take waits MAXWAIT s (default 60).
SLOT=/c/Users/klimp/Documents/Projects/hoi4-factory/scripts/heavy-slot.sh
TXT="${TXT:-ZIN relief V6 and V7 game look, map-relief}"
R=/c/zmap/relief
ACC="/mnt/c/Users/klimp/OneDrive/Documents/Paradox Interactive/Hearts of Iron IV/mod/zin/tools/acceptance"
BOOTS="${BOOTS:-V6t V6d V7t V7d}"
W=""
lockfree() { MSYS_NO_PATHCONV=1 wsl.exe -e bash -lc '[ ! -e /tmp/hoi4_wsl.lock ]'; }
lockfree || { echo "GAME-LOCK-HELD"; exit 3; }
# no Windows Steam (a game update may be running) and no steamcmd in WSL before a start (the lead, 23 November 2026)
steamfree() { ! tasklist //FI "IMAGENAME eq steam.exe" 2>/dev/null | grep -qi 'steam.exe' && ! MSYS_NO_PATHCONV=1 wsl.exe -e bash -lc 'pgrep -f [s]teamcmd >/dev/null'; }
steamfree || { echo "STEAM-RUNNING"; exit 3; }
# this run's own PID and take text, for stop_look.sh: a waiter is stopped ONLY by this PID and its process tree, never by a
# pattern (23 November 2026: a pattern kill of "heavy-slot.sh take" ended eight other lanes' waiting takes; owner answer 151)
echo "$$ $TXT" > $R/run_look.pid
trap 'rm -f $R/run_look.pid' EXIT
# the boot manifests are refreshed and preflighted just before the slot is taken: other lanes keep committing non-game files
# the relief overlays are rebased on the tree's applied build first (rebase_manifests.py: the overlay keeps its own files; it prints any
# world entry outside the overlay the apply moved), so a content apply between looks needs no hand step (23 November 2026, 9b5570b0f)
S="/c/Users/klimp/OneDrive/Documents/Paradox Interactive/Hearts of Iron IV/mod/zin/docs/plans/map_relief/scripts"
for v in $(echo $BOOTS | tr ' ' '
' | sed 's/[td]$//' | sort -u); do (cd "$S" && python rebase_manifests.py $v >> $R/rebase.log 2>&1 && python boot_overlays.py $v >/dev/null) || { echo "BOOT-OVERLAYS-FAILED $v"; exit 3; }; done
(cd "$S" && python preflight_overlay.py $(for b in $BOOTS; do printf 'overlay_%s ' $b; done) | tail -1 | grep -q 'PREFLIGHT PASS') || { echo "PREFLIGHT-FAILED"; exit 3; }
echo PREFLIGHT-PASS
sh "$SLOT" take "$TXT" ${MAXWAIT:-60} || { echo "SLOT-NOT-TAKEN"; exit 3; }
# a take can wait an hour: check the lease and Steam again before the cleanup trap is set, so a lock someone else took meanwhile
# is never touched by this run's zin-live.sh stop or restore sync (23 November 2026: the port worker took it during a queued take)
{ lockfree && steamfree; } || { echo "GAME-LOCK-OR-STEAM-AFTER-TAKE"; sh "$SLOT" release "$TXT"; echo SLOT-RELEASED; exit 3; }
cleanup() {
  for b in $BOOTS; do touch $R/drive_$b/quit 2>/dev/null; done
  [ -n "$W" ] && kill -0 $W 2>/dev/null && { sleep 60; kill $W 2>/dev/null; }
  MSYS_NO_PATHCONV=1 wsl.exe -e bash -lc "cd \"$ACC\" && bash zin-live.sh stop >/dev/null 2>&1; bash drop-cache.sh 2>&1 | tail -1; [ -e /tmp/hoi4_wsl.lock ] && echo LOCK-STILL-THERE: \$(cat /tmp/hoi4_wsl.lock) || echo GAME-LOCK-FREE"
  [ -n "$RESTORED" ] && { restore && echo CLOSING-RESTORE-OK || echo "CLOSING-RESTORE-REFUSED: $(tail -1 $R/restore.log)"; }
  sh "$SLOT" release "$TXT"; echo SLOT-RELEASED; rm -f $R/run_look.pid
}
trap cleanup EXIT
trap 'exit 1' INT TERM HUP
# restore(): put the Linux copy back to the tree (a refused closing sync leaves an overlay's files in it). Files committed after
# the applied build (provenance, docs) make the sync refuse ("Stale source"): preplace.py list names them, fill_pre.py finds the
# build's own bytes in git history, preplace.py write puts them in the copy (23 November 2026, second V6d start). It runs before
# the first boot and again in the EXIT trap once the game has quit (23 November 2026: the third V6d start stopped at step 23
# while the game still ran, so drive.sh's own closing sync refused and the copy kept the overlay until a separate restore).
PP="/mnt/c/Users/klimp/OneDrive/Documents/Paradox Interactive/Hearts of Iron IV/mod/zin/docs/plans/map_relief/scripts/preplace.py"
restore() {
  MSYS_NO_PATHCONV=1 wsl.exe -e bash -lc "pgrep -x hoi4 >/dev/null && { echo GAME-RUNNING; exit 3; }; python3 \"$PP\" settle && python3 \"$PP\" list" > $R/restore.log 2>&1 || return 3
  (cd "$S" && python fill_pre.py) >> $R/restore.log 2>&1 || return 3
  MSYS_NO_PATHCONV=1 wsl.exe -e bash -lc "python3 \"$PP\" write && cd \"$ACC\" && bash zin-live.sh sync 2>&1 | tail -2" >> $R/restore.log 2>&1
  grep -q -E 'Synced [0-9]+ managed' $R/restore.log
}
RESTORED=1
restore && echo RESTORE-OK || { echo "RESTORE-REFUSED: $(tail -1 $R/restore.log)"; exit 3; }
for b in $BOOTS; do refA=""
  lockfree || { echo "GAME-LOCK-HELD before boot $b"; exit 3; }
  D=$R/drive_$b; C=$R/cmds_Q; [ -d $R/cmds_$b ] && C=$R/cmds_$b; [ -n "$CMDS" ] && C=$R/$CMDS; N=$(ls $C/cmd-*.txt | wc -l)
  rm -rf $D; mkdir -p $D   # a folder left by an earlier run made the step loop race through its stale done files (V6d, 22 November 2026)
  # no -debug (ZIN_DEBUG empty): the debug build draws an error counter and a SLOW INTERFACE label over the frames (the lead,
  # 23 November 2026: nothing with a visible fault goes to the owner, capture artefacts included)
  MSYS_NO_PATHCONV=1 wsl.exe -e bash -lc "cd \"$ACC\" && ZIN_DEBUG= ZIN_MEM_HIGH=4500M DRIVE_OVERLAY=/mnt/c/zmap/relief/overlay_$b bash drive.sh /mnt/c/zmap/relief/drive_$b" > $R/drive_$b.log 2>&1 &
  W=$!
  # wait for one file: the game's start frame gets BOOTWAIT (a boot under memory pressure took 25 min on 22 November 2026),
  # each step STEPWAIT (5 min: V6d step 23, the wrap-line zoom-out, took over 3 under memory pressure); a miss ends the whole run at once (exit 3: the trap quits the game, drops the cache, releases the slot)
  waitfor() { t=0; while [ ! -e "$1" ]; do kill -0 $W 2>/dev/null || { echo "GAME-GONE boot $b at $2"; exit 3; }
    sleep 5; t=$((t+5)); [ $t -ge $3 ] && { echo "STUCK boot $b at $2 after ${t}s"; exit 3; }; done; }
  waitfor $D/d00.png start ${BOOTWAIT:-1800}
  # the stacked event messages: one right-click on the box per step while the newest frame still shows it (dismiss_count.py);
  # a right-click on the bare map opens Diplomacy, so none is sent once the box is gone. These steps run first; their frames
  # are renamed pre-dK afterwards and the look's own frames get their step numbers back (d1 to dN).
  # Every capture is taken with the cursor parked on the empty end of the top bar (PARK), where nothing draws a tooltip: the
  # step files' rest point (1350, 650) lies on the map and drew province tooltips into V6d's frames (23 November 2026).
  # Messages: one right-click on the box per drive step while the newest frame shows it (dismiss_count.py). A right-click on the
  # bare map opens Diplomacy, so none is sent once the box is gone. This runs before step 1 and again after every step whose
  # frame shows a box (a message that arrived during the run): the dismissal moves no camera, so its frame, taken after the box
  # is gone, becomes that step's frame. Drive frames keep their own numbers as raw-dN.png; steps.txt maps step i to its frame,
  # and d1 to dN are copies of those frames.
  PARK="${PARK:-1180 24}"
  # isbox sets BOXAT to the click point dismiss_count.py found (the old box at 1340 515, or the wide stack of 24 November 2026:
  # the open parchment panel's middle, else the lowest title bar), and dismiss right-clicks it.
  isbox() { BOXAT=$( (cd "$S/../capture_E" && python dismiss_count.py "$1") | sed -n 's/^box yes at \([0-9]*\) \([0-9]*\).*/\1 \2/p'); [ -n "$BOXAT" ]; }
  n=0
  dismiss() { n=$((n+1)); printf 'mousemove %s\nsleep 0.3\nclick 3\nsleep 1\nmousemove %s\nsleep 2\n' "$BOXAT" "$PARK" > $D/cmd-$n.txt
    waitfor $D/done-$n "$1" ${STEPWAIT:-300}; }
  last=$D/d00.png
  while isbox $last; do
    [ $n -ge 15 ] && { echo "MESSAGES-LEFT boot $b after $n dismissals"; exit 3; }
    dismiss "dismissal $((n+1))"; last=$D/d$n.png
  done
  echo "boot $b: $n messages dismissed before step 1"; : > $D/steps.txt
  # Lost steps: on 1.20 (23 November 2026) the game dropped a whole step's input now and then (V6d steps 2, 17 and 20; V7d
  # steps 9, 13 and 20: the frame did not change at all), and every later step is relative, so one lost step moved every later
  # place. Each step's frame is compared with the frame before it (frame_changed.py, map area only); an unchanged frame means
  # nothing ran, so the same step is sent again, up to RETRIES times. Every step also starts with a 2 s settle, and each drag
  # holds the button 1 s before moving.
  changed() { (cd "$S/../capture_E" && python frame_changed.py "$1" "$2") | grep -q 'changed yes'; }
  i=1   # last stays d00.png or the newest dismissal frame (a bare d$n gave d0.png, 24 Nov)
  while [ $i -le $N ]; do
    r=0
    while :; do
      n=$((n+1)); { echo 'sleep 2'; sed -e "s/mousemove 1350 650/mousemove $PARK/" -e '/^mousedown 2$/{n;s/^sleep 0.3$/sleep 1/;}' $C/cmd-$i.txt; } > $D/cmd-$n.txt
      waitfor $D/done-$n "step $i" ${STEPWAIT:-300}
      m=0; while isbox $D/d$n.png; do [ $m -ge 5 ] && { echo "MESSAGES-LEFT boot $b step $i"; exit 3; }; m=$((m+1)); dismiss "step $i dismissal $m"; done
      [ $m -gt 0 ] && echo "boot $b step $i: $m late messages dismissed"
      # a step named "anchor" (commands4.py --anchored) brings back the go-to-capital camera: the first one per boot must lie at the
      # index's "shift dx dy tol t" from d3 (measure_anchor.py; an unchanged frame is a lost input and is sent again, any other
      # landing stops the run), and every later one must equal that first anchor frame.
      if grep -q "^d$i anchor" $C/index.txt; then
        if [ -z "$refA" ]; then
          set -- $(sed -n "s/^d$i anchor.*shift \(-*[0-9]*\) \(-*[0-9]*\) tol \([0-9]*\).*/\1 \2 \3/p" $C/index.txt)
          M=$( (cd "$S/../capture_E" && python measure_anchor.py $ref3 $D/d$n.png $1 $2 $3) ); echo "boot $b step $i first anchor: $M"
          case "$M" in *"anchor ok"*) refA=$D/d$n.png; break;; esac
          changed $last $D/d$n.png && { echo "ANCHOR-OFF boot $b step $i: $M"; exit 3; }
        else   # go-to-capital repeats within a few px only (24 November 2026: 0,-1 / -1,-6 / 0,-5 / -1,-1 against the first)
          M=$( (cd "$S/../capture_E" && python measure_anchor.py $refA $D/d$n.png 0 0 8) ); echo "boot $b step $i anchor: $M"
          case "$M" in *"anchor ok"*) break;; esac
        fi
      else changed $last $D/d$n.png && break; fi
      r=$((r+1)); [ $r -gt ${RETRIES:-3} ] && { echo "STEP-LOST boot $b step $i after $r sends"; exit 3; }
      echo "boot $b step $i: frame unchanged, sent again ($r)"
    done
    echo "$i $n" >> $D/steps.txt; last=$D/d$n.png; [ $i -eq 3 ] && ref3=$D/d$n.png; i=$((i+1))
  done
  cp $C/index.txt $D/ 2>/dev/null; touch $D/quit; wait $W; echo "BOOT $b EXIT $? steps $((i-1))"; tail -3 $R/drive_$b.log; W=""
  j=1; while [ $j -le $n ]; do [ -e $D/d$j.png ] && mv $D/d$j.png $D/raw-d$j.png; j=$((j+1)); done
  while read i f; do cp $D/raw-d$f.png $D/d$i.png; done < $D/steps.txt
done
