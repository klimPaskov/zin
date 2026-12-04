"""Pictures of the region proposal (worker 6, 22 November 2026). Run after propose.py.
  pictures/today_vs_proposal.jpg   today's regions above the proposal (with option 1 for the South and East), lines drawn:
                                   the Long Ice (blue), the Wall's crest (red, relief E4's, C:\\zmap\\relief\\relief_run_E4.json), the
                                   South/East line (black)
  pictures/south_east_<option>.jpg the south-east, today beside each option, with its line"""
import os, sys, json
import numpy as np
from PIL import Image, ImageDraw
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
import regions as R
import propose as P
OUT = os.path.join(HERE, 'pictures'); os.makedirs(OUT, exist_ok=True)
run = json.load(open(r'C:\zmap\relief\relief_run_E4.json', encoding='utf-8'))
WALL = P.WALL

def main():
    defs, ids, p2s, owner, sprov, realm = R.load()
    smap = R.cached('smap.npy', lambda: R.state_map(ids, p2s, defs)); shade, rv = R.relief(), R.rivers()
    props = {o: json.load(open(os.path.join(R.WORK, f'proposal_{o}.json'))) for o in P.OPTIONS}
    today = {int(s): r for s, r in props['hardtmuth']['today'].items()}
    base_lines = [(P.LONG_ICE, (20, 60, 230), 4), (WALL, (220, 20, 20), 4)]
    sc = 0.36
    a, _ = R.render(ids, smap, today, realm, owner, shade, rv, scale=sc, labels=False, region_labels=True, title='Roster v2: each realm\'s land, on the newest ownership')
    pr = {int(s): r for s, r in props['hardtmuth']['states'].items()}
    b, _ = R.render(ids, smap, pr, realm, owner, shade, rv, scale=sc, labels=False, region_labels=True,
                    title='Proposed: the owner\'s rules (South and East as option 1, the Hardtmuth line; see the option pictures)',
                    lines=base_lines + [(P.OPTIONS['hardtmuth']['path'], (0, 0, 0), 4)])
    R.legend(b, [r for r in R.REGIONS], x=640, y=50)
    im = Image.new('RGB', (a.width, a.height + b.height + 10), (255, 255, 255)); im.paste(a, (0, 0)); im.paste(b, (0, a.height + 10))
    im.save(os.path.join(OUT, 'today_vs_proposal.jpg'), quality=90)
    # zooms of each rule at full scale for checking
    zooms = {'long_ice': (560, 900, 400, 1500), 'wall_mirolon': (950, 2100, 3150, 3800), 'sun_and_isles': (1250, 2560, 0, 1100), 'ember': (1800, 2560, 2850, 3800)}
    for n, fo in zooms.items():
        z1, _ = R.render(ids, smap, today, realm, owner, shade, rv, scale=0.8, labels=True, focus=fo, title='Roster v2')
        z2, _ = R.render(ids, smap, pr, realm, owner, shade, rv, scale=0.8, labels=True, focus=fo, title='Proposed', lines=[(l, c, w) for l, c, w in base_lines])
        horiz = (fo[1] - fo[0]) > (fo[3] - fo[2])
        zi = Image.new('RGB', ((z1.width * 2 + 10, z1.height) if horiz else (z1.width, z1.height * 2 + 10)), (255, 255, 255))
        zi.paste(z1, (0, 0)); zi.paste(z2, ((z1.width + 10, 0) if horiz else (0, z1.height + 10)))
        zi.save(os.path.join(OUT, f'zoom_{n}.jpg'), quality=90)
    fo = (1450, 2560, 3300, 5120)
    t1, _ = R.render(ids, smap, today, realm, owner, shade, rv, scale=0.55, labels=True, focus=fo, region_labels=False, title='Roster v2')
    for o, O in P.OPTIONS.items():
        pr_o = {int(s): r for s, r in props[o]['states'].items()}
        t2, _ = R.render(ids, smap, pr_o, realm, owner, shade, rv, scale=0.55, labels=True, focus=fo, title=O['title'], lines=[(O['path'], (0, 0, 0), 4)])
        oi = Image.new('RGB', (t1.width, t1.height * 2 + 10), (255, 255, 255)); oi.paste(t1, (0, 0)); oi.paste(t2, (0, t1.height + 10))
        oi.save(os.path.join(OUT, f'south_east_{o}.jpg'), quality=90)
    print('ok')

if __name__ == '__main__':
    main()
