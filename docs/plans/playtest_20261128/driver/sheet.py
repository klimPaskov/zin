"""Contact sheet of playtest captures: python sheet.py OUT.jpg COLS WIDTH IMG [IMG ...] (each tile labelled by its file name)."""
import sys
from PIL import Image, ImageDraw

out, cols, width = sys.argv[1], int(sys.argv[2]), int(sys.argv[3])
paths = sys.argv[4:]
tiles = []
for p in paths:
    im = Image.open(p).convert('RGB')
    h = int(im.height * width / im.width)
    im = im.resize((width, h))
    ImageDraw.Draw(im).text((6, 6), p.replace('\\', '/').split('/')[-1][-28:], fill=(255, 255, 0))
    tiles.append(im)
th = max(t.height for t in tiles)
rows = (len(tiles) + cols - 1) // cols
sheet = Image.new('RGB', (cols * width, rows * th), (20, 20, 20))
for i, t in enumerate(tiles):
    sheet.paste(t, ((i % cols) * width, (i // cols) * th))
sheet.save(out, quality=88)
print(out, sheet.size)
