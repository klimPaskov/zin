"""Review sheet of a canon-art batch: one row per fix, the superseded picture, the new picture and the canon reference
(an accepted picture or design reference when one exists), with the canon line under the row. The sheet is a review aid
for the lead and the owner; it is not shipped.

Usage: python -B docs/plans/canon_art_fixes/review_sheet.py <batch> <out.jpg> [--old-from <git rev>]
The old picture is read from git (default HEAD) so the sheet still shows it after the source is replaced.
"""
import io
import json
import subprocess
import sys
import textwrap
from pathlib import Path

from PIL import Image, ImageDraw

ROOT = Path(__file__).resolve().parents[3]
ASSETS = ROOT / 'docs/assets/canon_art_world'
FIXES = json.loads(Path(__file__).with_name('fixes.json').read_text(encoding='utf-8'))
REFS = {  # canon references shown in the third column
    'K2': 'art/source/loadingscreens/load_54.png',
}


def old_image(rel, rev):
    blob = subprocess.run(['git', '-C', str(ROOT), 'show', f'{rev}:{rel}'], capture_output=True, check=True).stdout
    return Image.open(io.BytesIO(blob)).convert('RGB')


def main():
    batch, out = sys.argv[1], sys.argv[2]
    rev = sys.argv[sys.argv.index('--old-from') + 1] if '--old-from' in sys.argv else 'HEAD'
    fixes = next(b for b in FIXES['batches'] if b['name'] == batch)['fixes']
    w = 520
    rows = []
    for f in fixes:
        new = Image.open(ASSETS / 'processed_png' / f'{f["asset"]}-v{f["version"]}-p1.png').convert('RGB')
        h = round(w * new.height / new.width)
        ref = f.get('ref') or REFS.get(f['decision'])
        cells = [('superseded', old_image(f['dest'], rev)), ('new', new)]
        if ref:
            cells.append((f'canon reference: {Path(ref).name}', Image.open(ROOT / ref).convert('RGB')))
        rows.append((f, h, cells))
    width = w * 3 + 40
    height = sum(h + 92 for _, h, _ in rows) + 10
    sheet = Image.new('RGB', (width, height), (24, 22, 20))
    d = ImageDraw.Draw(sheet)
    y = 10
    for f, h, cells in rows:
        for i, (label, im) in enumerate(cells):
            x = 10 + i * (w + 10)
            sheet.paste(im.resize((w, round(w * im.height / im.width)))
                        .crop((0, 0, w, h)), (x, y + 16))
            d.text((x, y), f'{f["id"]}  {label}', fill=(235, 225, 200))
        canon = textwrap.wrap(f'{f["decision"]}: {f["canon"]}  Was: {f["old_problem"]}.', 230)
        for j, line in enumerate(canon[:3]):
            d.text((10, y + h + 22 + j * 14), line, fill=(200, 190, 160))
        y += h + 92
    sheet.save(out, quality=88)
    print(out)


if __name__ == '__main__':
    main()
