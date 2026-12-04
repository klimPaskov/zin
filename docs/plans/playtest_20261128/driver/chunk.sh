# usage: sh chunk.sh SECONDS NAME   run the game for SECONDS (already at the wanted speed), pause, read the date, the
# error.log line count and the process's memory, and take a full-size capture named NAME.
D="$(dirname "$0")"
G="/c/Users/klimp/OneDrive/Documents/Paradox Interactive/Hearts of Iron IV/logs"
t0=$(date +%s)
sh "$D/lt.sh" hoi4_key '{"keys": "space", "verify": false}' 60 > /dev/null
sleep "$1"
sh "$D/lt.sh" hoi4_key '{"keys": "space", "verify": false}' 60 > /dev/null
date_text=$(sh "$D/lt.sh" hoi4_ocr '{"region": [1690, 10, 220, 40], "preprocess": "white_text"}' 60 | grep '"text"' | tail -1)
shot=$(sh "$D/lt.sh" hoi4_screenshot "{\"name\": \"$2\", \"max_width\": 0}" 60 | head -1)
mem=$(powershell -NoProfile -Command "\$p = Get-Process hoi4 -ErrorAction SilentlyContinue; if (\$p) { [math]::Round(\$p.WorkingSet64/1MB) } else { 'NOT RUNNING' }")
echo "$(date +%H:%M:%S) wall=$(( $(date +%s) - t0 ))s $date_text errors=$(wc -l < "$G/error.log") memMB=$mem"
ls -t C:/Users/klimp/AppData/Local/zin-playtest/run_20261128/lt/artifacts/20261128_020051/*"$2"* | head -1
