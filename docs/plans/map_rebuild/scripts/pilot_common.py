"""Shared readers for the map rebuild pilot (worker 6, 22 November 2026). Read-only on the live mod and the relief scratch copy.
Everything is cached as .npy/.json in the pilot's scratch folder so later steps start fast."""
import os, re, json, glob
import numpy as np
from PIL import Image
Image.MAX_IMAGE_PIXELS = None
ROOT = r'C:\Users\klimp\OneDrive\Documents\Paradox Interactive\Hearts of Iron IV\mod\zin'
RELIEF = r'C:\zmap\relief'
E_MAP = os.path.join(RELIEF, os.environ.get('PILOT_OVERLAY', 'overlay_E'), 'files', 'map')   # E4: PILOT_OVERLAY=overlay_E4
RELIEF_NAME = os.environ.get('PILOT_RELIEF_NAME', 'E')
WORK = os.environ.get('PILOT_WORK', r'C:\Users\klimp\AppData\Local\Temp\claude\76ef99b422e6b5ef\f3ee90f4-d430-4b8c-a77f-6361c251e6b3\scratchpad\pilot')
os.makedirs(WORK, exist_ok=True)
W, H = 5120, 2560
SEA_LEVEL = 95

# the two pilot boxes (x0, y0, x1, y1), inclusive-exclusive
BOX_ISLES = (270, 2120, 790, 2530)
BOX_WALL = (3110, 1010, 3570, 1830)

def cached(name, fn):
    p = os.path.join(WORK, name)
    if os.path.exists(p):
        return np.load(p, allow_pickle=False) if p.endswith('.npy') else json.load(open(p, encoding='utf-8'))
    v = fn()
    if p.endswith('.npy'): np.save(p, v)
    else: json.dump(v, open(p, 'w', encoding='utf-8'))
    return v

def definitions():
    rows = []
    for line in open(os.path.join(ROOT, 'map', 'definition.csv'), encoding='utf-8', errors='replace'):
        p = line.rstrip('\r\n').split(';')
        if len(p) >= 8 and p[0].isdigit():
            rows.append(dict(id=int(p[0]), r=int(p[1]), g=int(p[2]), b=int(p[3]), type=p[4], coastal=p[5], terrain=p[6], continent=int(p[7])))
    return rows

def province_ids():
    def build():
        prov = np.asarray(Image.open(os.path.join(ROOT, 'map', 'provinces.bmp')).convert('RGB')).astype(np.int32)
        key = (prov[..., 0] << 16) | (prov[..., 1] << 8) | prov[..., 2]
        c2i = {(d['r'] << 16) | (d['g'] << 8) | d['b']: d['id'] for d in definitions()}
        uk, inv = np.unique(key, return_inverse=True)
        return np.array([c2i.get(int(k), -1) for k in uk], np.int32)[inv].reshape(H, W)
    return cached('ids.npy', build)

def state_files():
    out = {}
    for f in glob.glob(os.path.join(ROOT, 'history', 'states', '*.txt')):
        t = open(f, encoding='utf-8-sig', errors='replace').read()
        sid = int(re.search(r'\bid\s*=\s*(\d+)', t).group(1))
        m = re.search(r'provinces\s*=\s*\{([^}]*)\}', t)
        provs = [int(x) for x in m.group(1).split()] if m else []
        owner = re.search(r'\bowner\s*=\s*([A-Za-z0-9_]+)', t)
        imp = bool(re.search(r'impassable\s*=\s*yes', t))
        out[sid] = dict(file=os.path.basename(f), provinces=provs, owner=owner.group(1) if owner else None, impassable=imp)
    return out

def regions():
    out = {}
    for f in glob.glob(os.path.join(ROOT, 'map', 'strategicregions', '*.txt')):
        t = open(f, encoding='utf-8-sig', errors='replace').read()
        rid = int(re.search(r'\bid\s*=\s*(\d+)', t).group(1))
        m = re.search(r'provinces\s*=\s*\{([^}]*)\}', t)
        out[rid] = [int(x) for x in m.group(1).split()] if m else []
    return out

def ownership():
    # the roster's pass 12 holders (worker 4, ffa678147: pass 11 with Krokkum, accepted by the lead), which the owner judges the realm map from
    o = json.load(open(os.path.join(ROOT, 'tools', 'content', 'data', 'world', 'ownership_v2_shape.json'), encoding='utf-8'))
    return {int(s): h for s, h in o['holder']}

def read_gray(path):
    return np.asarray(Image.open(path).convert('L'))

def heightmap_E():
    return read_gray(os.path.join(RELIEF, os.environ.get('PILOT_HEIGHTMAP', 'heightmap_candidate_E.bmp')))

def rivers_E():
    im = Image.open(os.path.join(RELIEF, os.environ.get('PILOT_RIVERS', 'rivers_E3.bmp')))   # E's own rivers (map-relief lane, 22 November), not today's network
    return np.asarray(im)  # palette indices: 0..253 river widths/markers, 254 land, 255 water in the base game

def run_E():
    return json.load(open(os.path.join(RELIEF, os.environ.get('PILOT_RUN', 'relief_run_E.json')), encoding='utf-8'))

def naval_base_provinces():
    """provinces that hold a naval base in history/states (the pilot changes no history file): {province: state}"""
    out = {}
    for f in glob.glob(os.path.join(ROOT, 'history', 'states', '*.txt')):
        t = open(f, encoding='utf-8-sig', errors='replace').read()
        sid = int(re.search(r'\bid\s*=\s*(\d+)', t).group(1))
        for m in re.finditer(r'\b(\d+)\s*=\s*\{[^{}]*\bnaval_base\s*=\s*\d+', t):
            out[int(m.group(1))] = sid
    return out
