"""Before and after pictures of the relief V2 test (terrain_v2.py test): python terrain_v2_pictures.py [out_dir]
Each test crop is hill-shaded as region_picture.py shades the map (lowland green-brown, height paler and browner, snow above
SNOW_H, sea blue), today's E4A on the left and V2 on the right, at 2x for the whole crop and 4x for a closer window near game
zoom. The pictures are review aids; the game capture is the judge.
"""
import os, sys
import numpy as np
from PIL import Image, ImageDraw, ImageFont
from common import SCR, SEA
import region_picture as RP

T = os.path.join(SCR, 'world', 'terrain_v2_test')


def panel(H, sc):
    return Image.fromarray(RP.shade(H)).resize((H.shape[1] * sc, H.shape[0] * sc), Image.LANCZOS)


def pair(name, sc, sub=None, title=''):
    B = np.load(os.path.join(T, f'{name}_before.npy')); A = np.load(os.path.join(T, f'{name}_after.npy'))
    if sub: x0, y0, x1, y1 = sub; B, A = B[y0:y1, x0:x1], A[y0:y1, x0:x1]
    a, b = panel(B, sc), panel(A, sc)
    im = Image.new('RGB', (a.width * 2 + 8, a.height + 40), (24, 24, 24)); im.paste(a, (0, 40)); im.paste(b, (a.width + 8, 40))
    d = ImageDraw.Draw(im); f = ImageFont.truetype('arialbd.ttf', 15)
    d.text((8, 4), title, fill=(240, 230, 200), font=f)
    d.text((8, 22), 'left: today (relief E4)   right: relief V2, generated: uplift and river incision (stream-power law)', fill=(200, 195, 180), font=ImageFont.truetype('arial.ttf', 13))
    return im


def main():
    out = sys.argv[1] if len(sys.argv) > 1 else T
    jobs = [('magical', 1, None, 'Magical Lands with the Magic Mountains (1x, the whole test box)'),
            ('magical', 3, (120, 80, 420, 330), 'Magic Mountains, closer (3x)'),
            ('hirolon', 3, None, 'The Hirolon ring (3x)')]
    for i, (n, sc, sub, t) in enumerate(jobs):
        im = pair(n, sc, sub, t); p = os.path.join(out, f'v2_{n}_{sc}x.jpg')
        for q in (90, 84, 78, 72):
            im.save(p, quality=q)
            if os.path.getsize(p) < 600_000: break
        print(p, im.size, os.path.getsize(p))


if __name__ == '__main__':
    main()
