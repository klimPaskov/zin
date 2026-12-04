#!/bin/sh
# Waits (up to 12 h) until Windows steam.exe is gone, then runs the clean look of V6d and V7d in one hold.
# Its own PID is in wait_steam.pid; stop it only by that PID (owner answer 151), and the run by stop_look.sh.
R=/c/zmap/relief
echo $$ > $R/wait_steam.pid; trap 'rm -f $R/wait_steam.pid' EXIT
t=0
while tasklist //FI "IMAGENAME eq steam.exe" 2>/dev/null | grep -qi 'steam.exe'; do
  sleep 60; t=$((t+60)); [ $t -ge 43200 ] && { echo "STEAM-STILL-RUNNING after 12 h"; exit 3; }
done
echo "STEAM-GONE after ${t}s, starting"
cd $R && CMDS=${CMDS:-cmds_A} TXT="zin-lane: V6d and V7d clean relief look" MAXWAIT=3600 BOOTS="${BOOTS:-V6d V7d}" sh run_look.sh
