"""Render a turntable of a finished model from its saved .blend (the preview scene written by lib.finish_landmark).

Usage: blender -b <model.blend> --python turntable.py -- <outdir> <frames> <elevation_deg> <distance> <target_z> [lens] [samples] [width height] [az_start_deg az_end_deg]
Frames are written as turn_00.png ...; encode with ffmpeg (see the handoff README).
"""
import bpy, math, os, sys
from mathutils import Vector

a = sys.argv[sys.argv.index("--") + 1:]
out, frames, el, dist, tz = a[0], int(a[1]), float(a[2]), float(a[3]), float(a[4])
lens = float(a[5]) if len(a) > 5 else 50.0
samples = int(a[6]) if len(a) > 6 else 24
size = (int(a[7]), int(a[8])) if len(a) > 8 else (1920, 1080)
az0 = math.radians(float(a[9])) if len(a) > 9 else 0.0
az1 = math.radians(float(a[10])) if len(a) > 10 else 2 * math.pi
full = len(a) <= 10
os.makedirs(out, exist_ok=True)
scene = bpy.context.scene
cam = bpy.data.cameras.new("tcam"); cam.lens = lens
co = bpy.data.objects.new("tcam", cam); scene.collection.objects.link(co); scene.camera = co
scene.render.engine = "CYCLES"; scene.cycles.device = "CPU"; scene.cycles.samples = samples; scene.cycles.use_denoising = True
scene.render.resolution_x, scene.render.resolution_y = size
scene.view_settings.view_transform = "AgX"; scene.view_settings.look = "AgX - Medium High Contrast"
tgt = Vector((0, 0, tz)); e = math.radians(el)
for i in range(frames):
    az = az0 + (az1 - az0) * i / (frames if full else max(frames - 1, 1))
    co.location = tgt + Vector((math.sin(az) * math.cos(e), -math.cos(az) * math.cos(e), math.sin(e))) * dist
    co.rotation_euler = (tgt - co.location).to_track_quat("-Z", "Y").to_euler()
    scene.render.filepath = os.path.join(out, f"turn_{i:02d}.png")
    bpy.ops.render.render(write_still=True)
