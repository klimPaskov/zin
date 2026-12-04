"""Analyse the launch trailer's music track: tempo, beat grid, loudness curve, onsets and section boundaries.

The track is the owner's own copy (answer 165); it is copyrighted and is never copied into the repository.
Usage (from the mod root):
    python -B docs/plans/trailers/analyse_track.py "<path to the FLAC>" [out.json]
Writes a JSON summary (default docs/plans/trailers/track_analysis.json) and prints a readable digest.
Deterministic: librosa defaults, no randomness.
"""
import hashlib
import json
import sys

import numpy as np
import librosa

path = sys.argv[1]
out = sys.argv[2] if len(sys.argv) > 2 else "docs/plans/trailers/track_analysis.json"

sha = hashlib.sha256(open(path, "rb").read()).hexdigest()
y, sr = librosa.load(path, sr=22050, mono=True)
dur = len(y) / sr
hop = 512

tempo, beats = librosa.beat.beat_track(y=y, sr=sr, hop_length=hop, units="time")
tempo = float(np.atleast_1d(tempo)[0])

# loudness per half second, in dB relative to the track's peak RMS
rms = librosa.feature.rms(y=y, frame_length=2048, hop_length=hop)[0]
t_rms = librosa.times_like(rms, sr=sr, hop_length=hop)
db = librosa.amplitude_to_db(rms, ref=np.max)
step = 0.5
curve = []
for t0 in np.arange(0, dur, step):
    m = (t_rms >= t0) & (t_rms < t0 + step)
    curve.append(round(float(db[m].mean()), 1) if m.any() else None)

# strongest onsets (hit points): onset strength peaks well above the local median
env = librosa.onset.onset_strength(y=y, sr=sr, hop_length=hop)
t_env = librosa.times_like(env, sr=sr, hop_length=hop)
peaks = librosa.util.peak_pick(env, pre_max=20, post_max=20, pre_avg=40, post_avg=40, delta=env.std() * 1.2, wait=40)
hits = sorted(((float(t_env[i]), float(env[i])) for i in peaks), key=lambda x: -x[1])[:30]
hits = sorted(hits)

# sections: agglomerative segmentation on beat-synchronous chroma + MFCC
chroma = librosa.feature.chroma_cqt(y=y, sr=sr, hop_length=hop)
mfcc = librosa.feature.mfcc(y=y, sr=sr, hop_length=hop, n_mfcc=13)
feat = np.vstack([librosa.util.normalize(chroma, axis=1), librosa.util.normalize(mfcc, axis=1)])
bounds = {}
for k in (6, 8, 10):
    b = librosa.segment.agglomerative(feat, k)
    bounds[k] = [round(float(x), 2) for x in librosa.frames_to_time(b, sr=sr, hop_length=hop)]

# spectral brightness per 2 s (a rough guide to which instruments lead)
cent = librosa.feature.spectral_centroid(y=y, sr=sr, hop_length=hop)[0]
bright = []
for t0 in np.arange(0, dur, 2.0):
    m = (t_rms >= t0) & (t_rms < t0 + 2.0)
    bright.append(int(cent[m].mean()) if m.any() else None)

res = dict(path=path, sha256=sha, duration=round(dur, 3), tempo_bpm=round(tempo, 2),
           beats=[round(float(b), 3) for b in beats], loudness_db_per_half_second=curve,
           strongest_onsets=[dict(t=round(t, 2), strength=round(s, 2)) for t, s in hits],
           section_bounds=bounds, centroid_hz_per_2s=bright)
with open(out, "w", encoding="utf-8", newline="\n") as f:
    json.dump(res, f, indent=1)

print("sha256", sha)
print("duration %.2f s, tempo %.1f bpm, %d beats, first beat %.2f s" % (dur, tempo, len(beats), beats[0]))
print("sections k=8:", bounds[8])
print("sections k=10:", bounds[10])
print("strongest onsets:", ", ".join("%.2f" % t for t, _ in hits))
print("loudness per 2 s (dB):")
for i in range(0, len(curve), 4):
    seg = [c for c in curve[i:i + 4] if c is not None]
    if seg:
        print("  %5.1f s  %6.1f  %s" % (i * step, sum(seg) / len(seg), "#" * int(max(0, 60 + sum(seg) / len(seg)) / 1.5)))
