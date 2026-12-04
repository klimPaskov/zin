"""Wire doctrine B's arch once it is drawn and installed as art/source/ui/windows/doctrine_arch.png.
argv: root x0 y0 x1 y1 split head, the arch's box in the drawing (x0..x1 the arch's full width, its centre the mirror line), the drawing's row
`split` where the opening starts under the name plate, and `head` the sprite row it lands on.
1. kit.json: GFX_zin_doctrine_arch, 424 x 760, the drawing's left half and that half mirrored, each in two bands (the head above `split` into
   rows 0..head, the columns below it into head..760), so the plate and the opening land where the slot needs them.
2. military_ui.json doctrines_view raw: content centred on the slot (x 10), the arch at content (-10, -72), the scene centred, the name on the plate."""
import json, sys
root = sys.argv[1]
x0, y0, x1, y1, split, head = map(int, sys.argv[2:8])
cx = (x0 + x1) // 2
ART = 'ui/windows/doctrine_arch.png'

p = root + '/tools/content/data/ui/kit.json'
raw = open(p, encoding='utf8', newline='').read(); d = json.loads(raw)
d['engine'] = [e for e in d['engine'] if e.get('sprite') != 'GFX_zin_doctrine_arch']
d['engine'].append({
    'texture': 'gfx/interface/zin/kit/doctrine_arch.dds',
    'family': 'military',
    'about': ("the doctrine window's track arch (direction B, Altarpiece II, the owner's answer 389): one sprite for every track, 424 x 760 laid "
              "from the slot's left edge at y 8 (doctrines_view.gui track_frame at content -10, -72); the left half of the drawing "
              f"(art/source/{ART}, x {x0} to {cx}, y {y0} to {y1}) and that half mirrored, each in two bands: the head (to y {split}) into rows 0 to {head}, "
              f"the columns into rows {head} to 760, so the woad plate stands behind the track's name and the opening starts above the sub-doctrine; "
              "the columns at a slot's two edges stand beside the neighbouring arches' as one pair; the opening is clear, and the track's scene shows through it"),
    'size': [424, 760], 'mips': 1,
    'frames': [[
        {'image': ART, 'box': [x0, y0, cx, split], 'at': [0, 0, 212, head]},
        {'image': ART, 'box': [x0, split, cx, y1], 'at': [0, head, 212, 760 - head]},
        {'image': ART, 'box': [x0, y0, cx, split], 'mirror': True, 'at': [212, 0, 212, head]},
        {'image': ART, 'box': [x0, split, cx, y1], 'mirror': True, 'at': [212, head, 212, 760 - head]},
    ]],
    'sprite': 'GFX_zin_doctrine_arch',
})
open(p, 'w', encoding='utf8', newline='').write(json.dumps(d, indent=1, ensure_ascii=False) + '\n')

p = root + '/tools/content/data/ui/military_ui.json'
s = open(p, encoding='utf8', newline='').read()
old = '    "rewards_container": { "position": "{ x = 18 y = 196 }" }\n   },'
new = ('    "rewards_container": { "position": "{ x = 18 y = 196 }" },\n'
       '    "content": { "position": "{ x = 10 y = 80 }" },\n'
       '    "track_frame": { "quadTextureSprite": "GFX_zin_doctrine_arch", "position": "{ x = -10 y = -72 }" },\n'
       '    "track_name": { "position": "{ x = -130 y = 21 }" }\n   },\n'
       '   "layout": { "track_bg_image": { "position": "{ x = 12 y = 0 }" } },')
assert s.count(old) == 1, 'rewards_container anchor'
s = s.replace(old, new)
old = '"rawNote": "The sub-doctrine slot'
new = ('"rawNote": "Direction B, Altarpiece II (the owner\'s answer 389): each track is an arch of one arcade. content is centred on its 424 px slot '
       '(x 10, the base game\'s 20), the arch GFX_zin_doctrine_arch (data/ui/kit.json) is laid from the slot\'s edge (content -10, -72) so the columns of '
       'neighbouring arches stand as one pair, the 360 px scene is centred in the opening (x 12 of the clipped container, set by layout: the base game writes that position before the name) and the track\'s name stands on the arch\'s '
       'woad plate (y 21). The sub-doctrine slot')
assert s.count(old) == 1, 'rawNote anchor'
s = s.replace(old, new)
open(p, 'w', encoding='utf8', newline='').write(s)
json.loads(open(p, encoding='utf8').read())
print('ok, mirror line x', cx)
