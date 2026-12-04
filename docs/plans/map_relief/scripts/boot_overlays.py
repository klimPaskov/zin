"""Two boot overlays over a relief overlay for a game look (section R, V9): python boot_overlays.py V9

SCR/overlay_<name>t  boot 1, terrain readable: no night, no realm fill (GB_OPACITY 0); the colour map stays on, because the
                     relief shading of V9 lives in it.
SCR/overlay_<name>d  boot 2, political daylight: no night only.
Both carry the V9 lighting defines (SUN_HEIGHT and AMBIENT_LIGHT_POS_Z, appended to the tree's zin_map_look_defines.lua); these
are the candidate's proposal, not test-only. The gfx lines marked TEST ONLY are never meant for the mod. Each boot overlay names
the relief overlay in base.txt (one level), copies its world.json and its content.json (the tree's manifest plus anything merged into the base, such as
frame 7's files) with its own files' hashes. Nothing in the repository is written.
Files committed after the tree's last content build make the sync refuse ("Stale overlay source"). For paths the game never
reads (docs/, art/source/, .hoi4-imagegen/) the boot overlay serves the build's own bytes, found in the path's git history by
the manifest's hash, so the copy keeps the applied hash and the closing restore sync passes (22 November 2026: a refreshed
art/source/provenance.jsonl made the V6d closing sync stop on "Stale source" and left the copy dirty). Only when no commit holds
those bytes does the manifest take the tree's current hash. Both lists go to SCR/overlay_<name><b>/refreshed.json. A stale path
anywhere else stops the script.
Frame 7 (worker 10's band strips and title, docs/plans/map_frame/scripts/frame_build.py --merge) goes into the terrain-readable
boot only (the lead, 22 November 2026: a new mesh must not risk the political-daylight boots the owner judges the relief by);
--no-frame leaves it out.
"""
import hashlib, json, os, re, shutil, subprocess, sys
from common import SCR, MOD

NON_GAME = ('docs/', 'art/source/', '.hoi4-imagegen/')
# game files whose newer tree bytes belong to the next game version, so a look on the current copy boots the applied build's own
# bytes (23 November 2026: df5ca069a set supported_version="1.20.*" while the Linux copy still runs 1.19 and no build applied it)
BUILD_BYTES_ONLY = ('descriptor.mod',)
NAME = sys.argv[1] if len(sys.argv) > 1 else 'V9'
DEFINES = ['NDefines_Graphics.NGraphics.SUN_HEIGHT = 300 -- relief field V3 to V9: a lower sun reads the slopes',
           'NDefines_Graphics.NGraphics.AMBIENT_LIGHT_POS_Z = { 0.6, 0.2, 0.55 } -- relief field V3 to V9: less light from above (value 0.924)']


def built_bytes(rel, digest, depth=80):
    """The bytes of rel whose hash is digest, from the path's recent git history (the build's own version), or None."""
    log = subprocess.run(['git', '-C', MOD, 'log', '--format=%H', f'-{depth}', '--', rel], capture_output=True, text=True).stdout.split()
    for c in log:
        b = subprocess.run(['git', '-C', MOD, '-c', 'core.autocrlf=false', 'show', f'{c}:{rel}'], capture_output=True).stdout
        if hashlib.sha256(b).hexdigest() == digest: return b
    return None


def sub(text, pat, rep):
    new, n = re.subn(pat, rep, text, flags=re.M); assert n == 1, pat; return new


def main():
    base = f'overlay_{NAME}'; assert os.path.exists(os.path.join(SCR, base, 'world.json'))
    read = lambda rel: open(os.path.join(MOD, rel), 'rb').read().decode('utf-8')
    defs = read('common/defines/zin_map_look_defines.lua').rstrip('\r\n') + '\n' + '\n'.join(DEFINES) + '\n'
    sf = sub(read('gfx/FX/standardfuncsgfx.fxh'), r'^(\s*)//#define NO_NIGHT\s*$', r'\1#define NO_NIGHT // TEST ONLY (relief game look)')
    cs = read('gfx/FX/constants.fxh')
    cs = sub(cs, r'^static const float GB_OPACITY_NEAR = [0-9.]+f;.*$', 'static const float GB_OPACITY_NEAR = 0.0f; // TEST ONLY: no realm fill')
    cs = sub(cs, r'^static const float GB_OPACITY_FAR = [0-9.]+f;.*$', 'static const float GB_OPACITY_FAR = 0.0f; // TEST ONLY: no realm fill')
    boots = {'t': {'common/defines/zin_map_look_defines.lua': defs, 'gfx/FX/standardfuncsgfx.fxh': sf, 'gfx/FX/constants.fxh': cs},
             'd': {'common/defines/zin_map_look_defines.lua': defs, 'gfx/FX/standardfuncsgfx.fxh': sf}}
    for b, files in boots.items():
        o = os.path.join(SCR, f'overlay_{NAME}{b}')
        if os.path.exists(o): shutil.rmtree(o)
        hashes = {}
        for rel, text in files.items():
            raw = text.encode('utf-8'); p = os.path.join(o, 'files', rel); os.makedirs(os.path.dirname(p), exist_ok=True)
            open(p, 'wb').write(raw); hashes[rel] = hashlib.sha256(raw).hexdigest()
        open(os.path.join(o, 'base.txt'), 'w').write(base + '\n')
        shutil.copy(os.path.join(SCR, base, 'world.json'), os.path.join(o, 'world.json'))
        c = json.load(open(os.path.join(SCR, base, 'content.json'), encoding='utf8')); n = 0   # the base's: it may hold merged entries (frame 7)
        for f in c['files']:
            if f['relativePath'] in hashes: f['sha256'] = hashes[f['relativePath']]; n += 1
        assert n == len(hashes), (n, list(hashes))
        refreshed, servedb = [], []
        w = json.load(open(os.path.join(o, 'world.json'), encoding='utf8'))
        for man in (c, w):
            for f in man['files']:
                rel = f['relativePath']
                if rel in hashes or not f.get('sha256'): continue
                if os.path.exists(os.path.join(SCR, base, 'files', rel)): continue
                tp = os.path.join(MOD, rel)
                if not os.path.exists(tp): continue
                h = hashlib.sha256(open(tp, 'rb').read()).hexdigest()
                if h == f['sha256']: continue
                build_only = rel in BUILD_BYTES_ONLY
                assert rel.startswith(NON_GAME) or build_only, f'stale game source {rel}: the tree changed under the manifest; a content build is needed'
                built = built_bytes(rel, f['sha256'])
                assert built is not None or not build_only, f'{rel}: no commit holds the applied build\'s bytes'
                if built is not None:          # serve the build's own bytes: the closing restore sync then finds the applied hash in the copy
                    p = os.path.join(o, 'files', rel); os.makedirs(os.path.dirname(p), exist_ok=True); open(p, 'wb').write(built)
                    servedb.append(rel); continue
                f['sha256'] = h; refreshed.append(rel)
        json.dump({'refreshed': refreshed, 'served_build_bytes': servedb}, open(os.path.join(o, 'refreshed.json'), 'w'), indent=1)
        print('  refreshed non-game paths:', refreshed, 'served at the build\'s bytes:', servedb)
        json.dump(w, open(os.path.join(o, 'world.json'), 'w', encoding='utf8', newline='\n'), indent=2)
        json.dump(c, open(os.path.join(o, 'content.json'), 'w', encoding='utf8', newline='\n'), indent=1)
        print(o, sorted(hashes))
        if b == 't' and '--no-frame' not in sys.argv:              # frame 7 rides with the terrain-readable boot only
            fb = os.path.join(MOD, 'docs', 'plans', 'map_frame', 'scripts', 'frame_build.py')
            r = subprocess.run([sys.executable, fb, '--merge', o], capture_output=True, text=True)
            assert r.returncode == 0, r.stdout + r.stderr
            print('  ' + r.stdout.strip().splitlines()[-1])


if __name__ == '__main__':
    main()
