import sys
from PIL import Image, ImageDraw
# usage: sheet.py out.jpg label1=path1 label2=path2 ...  (side by side, labelled)
out = sys.argv[1]
items = [a.split('=', 1) for a in sys.argv[2:]]
ims = []
for label, path in items:
    im = Image.open(path).convert('RGB')
    ims.append((label, im))
H = max(im.height for _, im in ims)
W = sum(im.width for _, im in ims) + 12 * (len(ims) + 1)
sheet = Image.new('RGB', (W, H + 40), (30, 30, 36))
d = ImageDraw.Draw(sheet)
x = 12
for label, im in ims:
    sheet.paste(im, (x, 32))
    d.text((x, 10), label, fill=(240, 220, 160))
    x += im.width + 12
sheet.save(out, quality=90)
print('saved', out, sheet.size)
