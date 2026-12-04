#!/bin/sh
# Stop this lane's run_look.sh, and only it: the PID it recorded in run_look.pid and that PID's process tree (owner answer 151,
# 23 November 2026). Never stop slot takes by a pattern: a pattern kill of "heavy-slot.sh take" ended eight other lanes' takes.
# The tree is killed leaves first, then the script; a run that holds the slot gets its EXIT trap (TERM), which quits the game,
# drops the cache and releases the slot. Afterwards the slot status must show no hold with this run's take text.
R=/c/zmap/relief
SLOT=/c/Users/klimp/Documents/Projects/hoi4-factory/scripts/heavy-slot.sh
[ -e $R/run_look.pid ] || { echo "NO-RUN (no run_look.pid)"; exit 0; }
read PID TXT < $R/run_look.pid
kill -0 $PID 2>/dev/null || { echo "NO-RUN (pid $PID gone)"; rm -f $R/run_look.pid; exit 0; }
tree() { for c in $(ps -ef | awk -v p="$1" '$3 == p {print $2}'); do tree $c; echo $c; done; }
KIDS=$(tree $PID)
# the waiting take can be reparented to PID 1 when the script dies first (23 November 2026: take 678461 outlived its runner);
# add the take whose arguments are exactly this run's take text, and its tree. Exact text only, never the bare pattern.
for t in $(ps -ef | awk -v txt="take $TXT " 'index($0, "heavy-slot.sh " txt) {print $2}'); do KIDS="$KIDS $(tree $t) $t"; done
echo "stopping run_look $PID ($TXT) and its tree: $KIDS"
kill -TERM $PID 2>/dev/null           # the script first gets TERM so its trap can release what it holds
sleep 5
for c in $KIDS; do kill $c 2>/dev/null; done
sleep 2
kill -0 $PID 2>/dev/null && { echo "still alive, waiting for its trap (the closing restore sync takes minutes)"; for k in $(seq 60); do kill -0 $PID 2>/dev/null || break; sleep 5; done; kill $PID 2>/dev/null; }
for c in $PID $KIDS; do kill -0 $c 2>/dev/null && echo "ALIVE $c"; done
sh "$SLOT" status 2>&1 | grep -F "$TXT" && echo "HOLD-STILL-THERE: release with: sh $SLOT release \"$TXT\"" || echo "NO-HOLD with this text"
rm -f $R/run_look.pid
