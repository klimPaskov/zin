#!/usr/bin/env bash
# The re-cut's review pictures, region by region (owner answer 286: "Pictures first"; the Ember Lands and Nolorim first), each the
# re-cut over the terrain it was cut on beside today's roster v2 map on relief E4A. Run from this folder after a re-cut round:
#   bash region_pictures.sh [out_prefix]      writes ../pictures/<prefix>_<region>_after.jpg and _before.jpg
set -u
P=${1:-r5}
OUT=../pictures
# region  box x0,y0,x1,y1  scale (2 for the small regions, 1 for the large)
while read -r name box sc; do
  [ -z "$name" ] && continue
  python -B recut_picture.py "$OUT/${P}_${name}_after.jpg" "$box" "$sc" | tail -1
  python -B recut_picture.py "$OUT/${P}_${name}_before.jpg" "$box" "$sc" --before | tail -1
done <<'EOF'
mirolon_nolorim 3250,1680,3700,2100 2
ember_lands 2850,1943,3500,2500 2
middle_lands 2526,962,3417,1911 1
north_lands 2605,681,3247,1083 2
dark_lands 2350,968,2841,1346 2
magical_lands 3263,626,4082,2090 1
umbravel 2961,0,4725,1135 1
west_lands 487,665,1613,1704 1
maelwens_isles 58,1147,556,1747 2
lands_of_the_sun 278,1563,934,2559 1
islands_of_the_south 308,1606,1972,2385 1
south_lands 3194,1785,4085,2559 1
east_lands 3478,860,5119,2559 1
cold_lands 0,0,1988,1193 1
EOF
rm -rf __pycache__
