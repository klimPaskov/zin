#!/bin/bash
# Full-quality rebuild of the three landmarks into <out>/<name>/ (meshes, PNG textures, renders).
OUT="$1"
B="C:/Program Files/Blender Foundation/Blender 5.1/blender.exe"
cd "$(dirname "$0")"
for s in castle_yeldenne parim_palace hirolon_cairn; do
  "$B" -b --factory-startup --python $s.py -- "$OUT/$s" 2>&1 | grep -E "Error|Traceback|DIMS|Exception"
done
