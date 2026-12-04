"""The teaser's seven plates (D-223; the lead, 4 December 2026): hoi4-imagegen request bodies at the ChatGPT route's native 8:3
canvas, 2048 x 768, never upscaled, with the key subject inside the central 1920 x 720 (the video lead crops to that frame).

Four bodies come from docs/plans/assets_bulk/trailer_redraws (the plate briefs already restate each committed plate); the two
super-event pictures (black_north_marches, western_crossing) are recomposed from 3:2 to 8:3; great_wall and aenor_isle are new.
great_wall follows K2: the Great Wall of Aenor is a natural mountain range, so the committed plate's built stone wall is not its
reference (it is left out of the references) and the brief names the range and its passes.

Writes <name>.json beside this file and ORDER.txt. Deterministic: run again after any brief change, with a new version for a
request that was already sent.   python docs/plans/assets_bulk/teaser_plates/make_bodies.py
"""
import json, os

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, '..', '..', '..', '..'))
TR = os.path.join(ROOT, 'docs', 'plans', 'assets_bulk', 'trailer_redraws')
ORDER = ['great_wall', 'aenor_isle', 'concord_council', 'four_camps', 'open_gates', 'black_north_marches', 'western_crossing']
VERSION = {n: 1 for n in ORDER}
# v2 (the assets lead's check of v1, 4 December 2026): concord_council v1 hung two red banners with gold crosses and veiled niche
# statues that read as the Madonna; four_camps v1 flew plain red flags, which read as revolutionary flags. No plain banner and no
# real-world religious sign in either.
VERSION.update({'concord_council': 2, 'four_camps': 2})
# v2 (the fresh reviewer, 4 December 2026): black_north_marches v1 carried plain black flags (an anarchist read); open_gates v1 hung
# near-plain red banners on crossbars with a spike above, which could read as small crosses.
VERSION.update({'black_north_marches': 2, 'open_gates': 2})
FIX = {
    'concord_council': [("hanging tall plain banners (blue with a pale crescent device, green, a large red banner with a gold sun at the centre, white with a red device)",
                         "hanging tall banners, each with its own simple device (blue with a silver tower, green with a gold tree, a large red banner with a gold sun at the centre, white with a red lozenge)"),
                        ("No readable lettering.",
                         "No readable lettering. No cross, crescent or star on any banner, and no plain banner without a device; the statues in the niches are armoured founders holding swords, not veiled women.")],
    'open_gates': [("red banners,", "tall dark red banners each with a clear pale gold tower device, hung from plain spear-shafts with no crossbar or spike above,")],
    'black_north_marches': [("ragged black banners without device among them;",
                             "ragged grey-black banners among them, each with a large clear device of a pale bone-white broken spear;")],
    'four_camps': [("each with its own colour of plain banner (red at far left, green at lower left, blue at right, yellow at lower right)",
                    "each with banners of its own colour charged with its own pale device (red with a white tower at far left, green with a gold tree at lower left, blue with a silver bell at right, yellow with a black crown at lower right); no banner is a plain single colour"),],
}
# v3 (the lead's modern-read check of the v2 set, 4 December 2026): concord_council v2's white banner with a hollow red lozenge is the
# Red Crystal of the Red Cross movement; open_gates v2's swirling fire filling the arch reads as a game portal (forbidden by the canon).
VERSION.update({'concord_council': 3, 'open_gates': 3})
FIX['concord_council'] += [("white with a red lozenge", "dark blue-black with a silver ship"),
                           ("not veiled women.", "not veiled women. No banner echoes a real organisation, flag or faith, and no banner is white with a red emblem.")]
FIX['open_gates'] += [("A burning portal inside a border fort:", "A burning border fort with its great gate thrown open:"),
                      ("a tall arched portal filled with orange fire at the centre",
                       "a tall arched gateway at the centre whose two heavy iron-bound timber gate-leaves stand thrown wide open, firelight and smoke pouring out "
                       "from the burning courtyard beyond, the inner stones of the arch lit orange from inside; through the opening only the burning court, "
                       "its buildings and smoke are seen, with no swirl, no vortex and no glowing portal surface")]
# v3 (the fresh reviewer of the final set, 4 December 2026): black_north_marches v2's veiled woman holding a child read as a Madonna, and
# its black banners with a white spear read as near-plain black flags with an interface arrow.
VERSION.update({'black_north_marches': 3})
FIX['black_north_marches'] = [("ragged black banners without device among them;",
                               "ragged dark grey-green banners among them, each with a large clear device of a pale bone-white tower split in two, no arrow or spear on any banner;"),
                              ("a woman holds back a child to watch.",
                               "a bearded old man in a short hood and a boy in a cap stand at the wall to watch; no woman in a veil or headscarf, no mother and child, no figure that reads as a holy image.")]
KEEP = {'open_gates': 'Keep the composition and palette of the reference plate, but its gateway is an open gate onto a burning court, never a portal of fire.'}

SAFE = ("Frame for a 1920 x 720 crop: keep the main subject and every important shape inside the central part of the picture, "
        "clear of the outer 64 pixels at left and right and the outer 24 pixels at top and bottom, which hold only sky, ground, water or wall.")
ANCHORS = [{'path': 'art/source/chronicle/plates/cat_order.png', 'role': 'style_anchor'},
           {'path': 'art/source/chronicle/plates/glernaen.png', 'role': 'style_anchor'}]
PLATE_LOOK = ("Painted dark-fantasy strategy-game illustration matching the reference plates: rich oil-paint texture, soft dramatic light, "
              "muted earthy palette, fine brushwork and fine detail that holds up at full size, calm wide panoramic composition filling "
              "the whole picture edge to edge with no border.")
TAIL = ("Any people are small, seen from a distance or from behind, with no face in close view. The light leans warm and dark for the "
        "trailer's grade: low warm light, deep shadows and a restrained palette; no bright, saturated daylight, and gold kept matte and old, "
        "never glossy or over-saturated. No text, letters, numbers or runes, no frame or border, no label or signature, no user-interface "
        "element, no map, no modern object, no firearm, no god in human form, no halo, no real-world religious symbol. An original world: "
        "nothing from any existing film, book or game.")
HEAD = "A very wide 8:3 panoramic painted plate for the Chronicle of Aoaz, drawn at full size for a launch teaser."

NEW = {
    'great_wall': ("Subject: the Great Wall of Aenor, a natural mountain range and no built wall: a long unbroken chain of sheer grey peaks "
                   "running across the whole picture from left to right, snow on the high ridges, with one deep pass at the centre where a small "
                   "stone watch-fort and a line of beacon fires guard the road; green foothills and a winding road below, a cold dusk sky. "
                   "No built wall, no battlements running along the ridges, no towers on the peaks.",
                   []),
    'aenor_isle': ("Subject: a green isle with a lone stone shrine on its western headland above a small harbour of fishing boats, under a sky "
                   "clearing after a storm, low sunlight breaking through the clouds onto the sea. Keep the subject, composition and palette of "
                   "the reference plate; redraw it with more painted detail, not a new scene. The shrine is a plain low stone house of worship "
                   "with no cross, spire or bell-tower.",
                   [{'path': 'art/source/chronicle/plates/aenor_isle.png', 'role': 'style_anchor'}]),
}
RECOMPOSE = {
    'black_north_marches': ("Subject, recomposed from the 3:2 reference picture to a very wide 8:3 panorama: a grey northern coast under a black "
                            "sky; long ordered columns of the walking dead (armoured skeletons in rusted mail and helms, with shields and spears) "
                            "march along the shore across the middle of the picture and up a mountain pass at the right, ragged black banners "
                            "without device among them; at the left, a village on a ridge where folk build a pyre and a woman holds back a child "
                            "to watch. Only ordinary rank-and-file skeletal soldiers: no crowned skeleton, no commander, no king, no crown on any "
                            "of the dead, and no figure of Zol in any form. Cold and dreadful but restrained; no gore and no blood. Keep the "
                            "subject and palette of the reference, widened, with more painted detail."),
    'western_crossing': ("Subject, recomposed from the 3:2 reference picture to a very wide 8:3 panorama: dawn over the central sea; a great "
                         "fleet of western longships and broad-sailed cogs with plain clan sails (a gold sun on black, a gold wave device, red "
                         "with a leaf shape) runs onto a pebbled beach across the middle of the picture, warriors in mail and fur jumping into "
                         "the surf with round shields and axes, more sails crowding the horizon; on a headland at the right a beacon has just "
                         "been lit by a startled watchman. Energetic, cold sea light. Keep the subject and palette of the reference, widened, "
                         "with more painted detail."),
}
SUPER_REF = {'black_north_marches': 'art/source/events/super/zin_se_black_north_marches.png',
             'western_crossing': 'art/source/events/super/zin_se_western_crossing.png'}


def body(name):
    if name in NEW:
        subject, refs = NEW[name]
        brief = ' '.join([HEAD, subject, PLATE_LOOK, SAFE, TAIL])
    elif name in RECOMPOSE:
        refs = [{'path': SUPER_REF[name], 'role': 'style_anchor'}]
        sub = RECOMPOSE[name]
        for old, new in FIX.get(name, []):
            assert old in sub, (name, old)
            sub = sub.replace(old, new)
        brief = ' '.join([HEAD, sub, PLATE_LOOK, SAFE, TAIL])
    else:
        src = json.load(open(os.path.join(TR, f'{name}.json'), encoding='utf-8'))
        assert src['canvas'] == [2048, 768], name
        refs = [r for r in src['references'] if r['path'].endswith(f'/{name}.png')]
        old = src['brief']
        cut = old.index('Painted dark-fantasy')
        subject = old[old.index('Subject:'):cut].strip()
        for old, new in FIX.get(name, []):
            assert old in subject, (name, old)
            subject = subject.replace(old, new)
        brief = ' '.join([HEAD, subject, PLATE_LOOK,
                          KEEP.get(name, 'Keep the subject, composition and palette of the reference plate; redraw it with more painted detail, not a new scene.'),
                          SAFE, TAIL])
    return {'family': 'gui_texture', 'texture_kind': 'background', 'canvas': [2048, 768], 'provider': 'chatgpt_login', 'model': 'gpt-6-luna',
            'feature_slug': 'teaser_plates', 'asset': f'teaser_{name}', 'approve': True,
            'idempotency_key': f'assets-bulk-teaser-{name}-v{VERSION[name]}', 'brief': brief, 'references': refs + ANCHORS}


for n in ORDER:
    b = body(n)
    with open(os.path.join(HERE, f'{n}.json'), 'w', encoding='utf-8', newline='\n') as f:
        f.write(json.dumps(b, indent=1, ensure_ascii=False) + '\n')
with open(os.path.join(HERE, 'ORDER.txt'), 'w', encoding='utf-8', newline='\n') as f:
    f.write('\n'.join(ORDER) + '\n')
print(len(ORDER), 'bodies')
