# usage: sh lt.sh TOOL '{json}' [timeout_s]   one Live Tools call through the running driver of tonight's run
R=C:/Users/klimp/AppData/Local/zin-playtest/run_20261128/lt
exec python "$(dirname "$0")/ltdrive.py" call "$R" "$1" "${2:-{\}}" "${3:-900}"
