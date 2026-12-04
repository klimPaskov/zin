"""Brief builder for the new-realm ruler portraits (rounds 2 and 3, after owner answers 153 and 156).

Every ruler gets a rank status and a regalia line, and the builder refuses a brief that breaks the rank rule:
- settled: a ruler with a seat (king, hold-lord, chief with a seat, order's marshal). Needs a Regalia line naming
  the culture's own regalia and a Rank line. Plain or ragged dress is refused unless plain_reason states why the
  culture justifies it.
- wild: a wild creature realm (answer 153: undecorated). Needs undecorated_reason; no Regalia line.
- spirit or dead-wild: no seat of its own. Needs undecorated_reason explaining the one badge it has.

Run: python docs/plans/portraits_new_realms/build_briefs.py
Writes briefs_r2.json next to this file. Exits with status 1 when a brief breaks the rule.
Round 3 (owner answer 156): a dwarf is drawn by its build first (DWARF_BODY), and two rulers of one people must differ
in face shape, colouring, headwear, metal and setting (check_siblings).
"""
import json
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))

PLAIN_WORDS = ('plain', 'ragged', 'undecorated', 'worn working clothes', 'working clothes')

FACE_NEG = ('no halo, no ring or disc of rays, no cross, no church iconography, no text, no frame, no second figure. '
            'Painted oil finish with visible brushwork; references show setting, light and dress only, never the face to copy.')

DWARF_BODY = ('a dwarf of the stone-folk, never a human: a broad, wide head set low on a very short, thick neck; '
              'shoulders far wider than the head; a heavy shelf brow over small deep-set eyes; a big, broad, low nose; '
              'ruddy, weathered, stony skin; a thick, long beard braided into the chest; large thick hands where the hands show; '
              'not a human face with recoloured skin')

PORTRAITS = [
    {
        'num': 4, 'tag': 'HRS', 'id': 'hrs_brundar', 'asset': 'zin_ruler_hrs_brundar', 'pack': 'zin_newr_dwarves',
        'status': 'settled',
        'family': 'wall_clans',
        'rulings': [153, 156, 160, 161],
        'rank': 'Hold-Lord of the Hrodmaug, a king of a snowy mountain hold, about sixty years old, lord of its passes in the Crown Mountains.',
        'body': ('a dwarf of the stone-folk, never a human: a broad, wide head set low on a very short, thick neck; '
                 'shoulders far wider than the head; a heavy shelf brow over small deep-set eyes; a big, broad, low nose; '
                 'ruddy, weathered, stony skin; a short forked beard; large thick hands where the hands show; '
                 'not a human face with recoloured skin'),
        'face_shape': 'broad square dwarf face, the oldest of the two, a heavy shelf brow over small deep-set grey eyes',
        'colouring': 'deep slate-blue fur mantle with white fur at the shoulders, a short forked grey-white beard, cold-reddened weathered skin',
        'headwear': 'a blackened iron great helm with a tall silver crown rising high above it, silver points each set with a pale stone',
        'metal': 'cold silver, pale stones and blackened iron',
        'items': ['great helm', 'torc', 'mantle'],
        'pose': 'bust turned three-quarter to the left of the picture, hands at rest on the mantle edge, no weapon',
        'frame_label': 'bust three-quarter facing left, the crown points near the top edge',
        'regalia': 'a blackened iron great helm with a tall silver crown rising high above it, its silver points each set with a pale stone, the crown of a king of the hold; a massive silver torc of rune-carved stone and silver bands at the throat; a royal mantle of deep slate-blue fur-edged wool, its white fur at the shoulders, falling open with no clasp, pin or brooch on it; no weapon in hand, no chain, no pendant and no key.',
        'dress': 'a deep slate-blue royal mantle with white fur over a dark leather coat',
        'setting': 'a high snowy pass of the Crown Mountains, a stone pass-tower on the ridge behind, snow ridges and a pale grey sky above',
        'light': 'cold snow light from the low sky, a sapphire-blue shade on one side, silver glints on the crown points and the torc; no warm fire; the light of the place',
        'design': 'a dwarf of about sixty, a bust turned three-quarter to the left of the picture: the head broad and wide, set low on a very short thick neck; shoulders far wider than the head; a heavy shelf brow over small deep-set grey eyes; a big, broad, low nose; ruddy weathered stony skin reddened by cold; a short forked grey-white beard split into two broad points on the chest, not braided; one large thick hand resting on the mantle edge at the lower edge, empty; a grave, kingly bearing',
        'framing': 'bust three-quarter: the crown points about 6 percent from the top edge, the eyes about 38 percent from the top, the head and beard fill the middle third of the width, the mantle fills the lower corners',
        'face': 'the broad low head and the shelf brow first, a stocky dwarf face of its own proportions, not a scaled-down human; never a human with a fake beard, never a bearded man in a helm, never long braids',
        'scale': 'a human-sized stone block of the pass wall beside the shoulder at the lower edge',
        'anchors_style': ['art/source/loadingscreens/load_8.png', 'art/source/loadingscreens/load_54.png'],
        'anchors_k118': ['docs/reference/originals/k118_refs/new_realm_r1/hrs_brundar/hrs_brundar_a.jpg', 'docs/reference/originals/k118_refs/new_realm_r1/hrs_brundar/hrs_brundar_c.jpg'],
        'subject_anchor': None,
        'redraw_of': 'zin_ruler_hrs_brundar-v6.png (not accepted: the lead, at 1x: the crown reads as a helmet band, and the upright axe in the near hand is the same-pose fault of 160)',
        'changes': [
            'the crown rises high above the helm as tall silver points each set with a pale stone, so it reads as a crown at 1x (161)',
            'no weapon in hand: the axe of state is left out, and the hands rest on the mantle edge, so the pose is not the sceptre pose of DOA (160)',
            'he turns to the left of the picture, the opposite way to DOA, who faces right (160)',
            'the face, white beard, slate-blue fur mantle, silver torc, cold palette and snowy hold are kept (153 and 156)',
        ],
    },
    {
        'num': 5, 'tag': 'DOA', 'id': 'doa_dalkund', 'asset': 'zin_ruler_doa_dalkund', 'pack': 'zin_newr_dwarves',
        'status': 'settled',
        'family': 'wall_clans',
        'rulings': [153, 156, 160, 161],
        'rank': 'Hrolm Dalkund, a forge-king of the Wall Hall, about forty years old, warden of a settled dwarf hold that keeps the sealed northern doors.',
        'body': DWARF_BODY,
        'face_shape': 'round-cheeked dwarf face, younger and rounder than the hold-lord, a broad low nose with wide nostrils',
        'colouring': 'long red braided beard tied with copper rings; ruddy forge-weathered skin; a red-and-gold robe',
        'headwear': 'a heavy gold crown set with garnets, bareheaded under it',
        'metal': 'warm gold, garnet and copper',
        'items': ['crown', 'robe', 'sceptre', 'rings'],
        'pose': 'close bust turned right, one hand on a hammer-sceptre held across the chest',
        'frame_label': 'close bust turned right, the sceptre across the lower chest',
        'regalia': 'a heavy gold crown set with garnets, the crown of a forge-king; a rich red-and-gold robe over fine mail, the mail hidden under the robe except at the wrists; gold rings on the fingers; a hammer-sceptre of gold and iron held across the chest with one hand on its haft; the long braid tied with copper rings. No shoulder pin, no badge, no chain and no key.',
        'dress': 'a rich red-and-gold robe over fine Wall mail',
        'setting': 'a forge-hall of the Wall Hall, a great stone hearth at the back, iron-bound timber walls, the iron bar of the sealed northern door a dark shape behind',
        'light': 'warm gold and garnet forge light from the fires on one side and the hearth glow behind; the light of the place on the crown and the robe',
        'design': 'a dwarf of about forty, a close bust turned to the right: the head broad and round at the cheeks, set low on a very short thick neck; a heavy shelf brow over small deep-set brown eyes; a big, broad, low nose with wide nostrils; ruddy weathered stony skin burned by the forge; a long red beard braided down into the chest and tied with copper rings; one large thick hand on the hammer-sceptre, gold rings on the fingers, scarred across the knuckles',
        'framing': 'close bust: the crown top about 12 percent from the top edge, the eyes about 38 percent from the top, the hand inside the frame, the shoulders cut at the lower edge',
        'face': 'the round broad face and the brow shelf first, a stocky dwarf face of its own proportions, not a scaled-down human; never a human with a fake beard, never a bearded man in a helm',
        'scale': 'the edge of an iron-bound door at a man height along the lower edge, beside the shoulder',
        'anchors_style': ['art/source/loadingscreens/load_4.png', 'art/source/loadingscreens/load_8.png'],
        'anchors_k118': ['docs/reference/originals/k118_refs/new_realm_r1/doa_dalkund/doa_dalkund_a.jpg', 'docs/reference/originals/k118_refs/new_realm_r1/doa_dalkund/doa_dalkund_b.jpg', 'docs/reference/originals/k118_refs/new_realm_r1/doa_dalkund/doa_dalkund_c.jpg'],
        'subject_anchor': None,
        'redraw_of': 'zin_ruler_doa_dalkund-v4.png (not accepted: owner answer 161: the shoulder badge looks wrong and he no longer looks like a king; a thin circlet is not a crown)',
        'changes': [
            'a heavy gem-set gold crown replaces the thin circlet, for the majesty of 153 and the kingship of 161',
            'the shoulder badge is removed: no pin, badge, chain or key on the figure (161)',
            'a rich red-and-gold robe over fine mail replaces the warden coat (153)',
            'a hammer-sceptre across the chest, one hand on its haft, keeps the pose of 160 and adds the forge-king emblem (161)',
        ],
    },
    {
        'num': 3, 'tag': 'GOU', 'id': 'gor_ammon', 'asset': 'zin_ruler_gou_corvell_ammon', 'pack': 'zin_newr_men',
        'status': 'settled',
        'family': 'volgan_order',
        'items': ['gorget', 'badge', 'chain'],
        'pose': 'bust facing the viewer, the marshal in plate',
        'frame_label': 'head and shoulders, facing, cropped at the chest',
        'face_shape': 'weathered man, old scar across the cheek, clean jaw',
        'colouring': 'cropped grey-streaked dark hair, clean-shaven',
        'headwear': 'bareheaded, the cropped hair bare to the wind',
        'metal': 'black plate and silver',
        'rank': 'The Black Marshal of Volgan\'s order of knights, marshal of its northern commandery on Vez\'s shore.',
        'regalia': 'a marshal\'s gorget of black plate chased with silver; a black mantle edged with silver braid and clasped with a silver brooch; a commandery badge of black enamel and silver on a gold chain (a tower, no lettering); a black wool coat with a silver-stitched collar; a broad belt with a silver buckle.',
        'dress': 'black plate and black wool, worn and mended where the field has marked them',
        'setting': 'the north shore of Vez, a commandery fortress wall on the cliff edge over grey water, the far coast of Fornoro low on the horizon',
        'light': 'cold dusk sea-light from one side, a brazier\'s red glow on the other side of the face; the place\'s own light on the silver and the plate',
        'design': 'a living man of about fifty; cropped grey-streaked dark hair, a clean-shaven jaw, an old scar across the cheek, a weathered face',
        'framing': 'the head in the upper middle with background above it; the face about a third of the picture height; the eyes about 38 percent from the top',
        'face': 'a man\'s own face, no grinning, no made-up look, not a fashion face, not a skeleton',
        'scale': None,
        'anchors_style': ['art/source/loadingscreens/load_24.png', 'art/source/loadingscreens/load_12.png'],
        'anchors_k118': ['docs/reference/originals/k118_refs/new_realm_r1/gor_ammon/gor_ammon_a.jpg', 'docs/reference/originals/k118_refs/new_realm_r1/gor_ammon/gor_ammon_b.jpg', 'docs/reference/originals/k118_refs/new_realm_r1/gor_ammon/gor_ammon_c.jpg'],
        'subject_anchor': None,
    },
    {
        'num': 6, 'tag': 'KRN', 'id': 'krn_nyelath', 'asset': 'zin_ruler_krn_nyelath', 'pack': 'zin_newr_nuril',
        'status': 'settled',
        'rank': 'The Raven-Father of the Raven Court of Kurneth, the unweired Nuril\'s own speaker at the lake shore of his seat.',
        'regalia': 'a circlet of tarnished silver worked with three raven feathers in black enamel; a collar of silver and jet beads; a silver raven pendant on a cord; a black mourning mantle with lake-green embroidery at the hem; jet rings on the fingers.',
        'dress': 'black mourning wool and a black cloak',
        'setting': 'the lake shore of Kurneth at dusk, black weir-stakes standing in still water, the far shore a dark line',
        'light': 'the last glow of dusk behind the head and a lamp on one side; the place\'s own light on the face and the silver',
        'design': 'a man of the Nuril, Look A of the K128 realms: ink-black veins under a living pallor at the temples, round the eyes and down the throat; matte black eyes with no catchlight; grey-violet lips; black hair worn long; a long still face of the elves\' bones; never grey or blue skin, never white hair, never red eyes, never a dark-skinned face',
        'framing': 'head in the upper middle with clear dusk sky above the hair; the face about a third of the picture height; the eyes about 38 percent from the top',
        'face': 'head turned slightly to the left, eyes open and steady on the water, lips closed',
        'scale': None,
        'anchors_style': ['art/source/loadingscreens/load_13.png', 'art/source/loadingscreens/load_24.png'],
        'anchors_k118': ['docs/reference/originals/k118_refs/new_realm_r1/krn_nyelath/krn_nyelath_b.jpg', 'docs/reference/originals/k118_refs/new_realm_r1/krn_nyelath/krn_nyelath_c.jpg'],
        'subject_anchor': None,
    },
    {
        'num': 7, 'tag': 'HNT', 'id': 'hnt_huntsman', 'asset': 'zin_ruler_hnt_huntsman', 'pack': 'zin_newr_dead',
        'status': 'dead_wild',
        'family': 'grukzel_hunt',
        'items': ['helm', 'horn'],
        'pose': 'bust facing the viewer, the skull lit from above',
        'frame_label': 'close bust facing, the helm top near the top edge',
        'face_shape': 'bare skull, empty eye sockets, closed jaw',
        'colouring': 'bare bone, no flesh',
        'headwear': 'plain helm, no crown',
        'metal': 'old iron, no gilt',
        'rank': 'The Huntsman who leads the Hunt of Grukzel, a wild company of the dead with no seat.',
        'undecorated_reason': 'a wild company of the dead that rides with no seat and no house; the chapter gives it no crown ("a helm with no crown on it"); its horn of office is the only badge and is kept plain.',
        'regalia': None,
        'dress': 'old Dondric mail and a plain helm, a torn wool cloak',
        'setting': 'the edge of a deep dark forest at night, bare trees and a path into the black',
        'light': 'cold blue-white moonlight through the bare branches from above',
        'design': 'a skeleton, human size, bare skull with empty eye sockets, the jaw closed',
        'framing': 'the helm top about 6 percent from the top; the eye sockets about 36 percent; the chin about 60 percent',
        'face': 'no flesh, no skin, no rot, no translucence, no ghostly glow on the face',
        'scale': None,
        'anchors_style': ['art/source/loadingscreens/load_9.png', 'art/source/loadingscreens/load_5.png'],
        'anchors_k118': ['docs/reference/originals/k118_refs/new_realm_r1/hnt_huntsman/hnt_huntsman_a.jpg', 'docs/reference/originals/k118_refs/new_realm_r1/hnt_huntsman/hnt_huntsman_b.jpg', 'docs/reference/originals/k118_refs/new_realm_r1/hnt_huntsman/hnt_huntsman_c.jpg'],
        'subject_anchor': None,
    },
    {
        'num': 8, 'tag': 'CUS', 'id': 'cus_drowned', 'asset': 'zin_ruler_cus_drowned', 'pack': 'zin_newr_dead',
        'status': 'settled',
        'family': 'cursed_square',
        'items': ['coif', 'chain', 'lamp badge', 'circlet'],
        'pose': 'bust turned three-quarters, the lamp badge at the chest',
        'frame_label': 'head and coif in the upper middle, the sea cloak at the lower corners',
        'face_shape': 'bare skull, water-stained at the cheek and brow',
        'colouring': 'bare bone, rust-stained',
        'headwear': 'rusted mail coif with a verdigris copper circlet',
        'metal': 'silver coins and gilt brass',
        'rank': 'The Drowned Speaker of the Cursed Square: the speaker of the dead of the Holy Harbour and of the league\'s last fleet, with the drowned harbour as its seat.',
        'regalia': 'a speaker\'s chain of office of silver coins from the last fleet across the rusted gorget; a badge of gilt brass shaped as the harbour lamp at the chest; a circlet of verdigris copper on the rusted coif; a salt-whitened sea cloak with a gold-thread hem.',
        'dress': 'a rusted mail coif and a gorget of the last fleet, a sea cloak',
        'setting': 'the broken moles of a sunken harbour under still night, the reef of the Square white in the dark, a ship\'s ribs standing out of the water behind',
        'light': 'lamplight warm from below the face and a cold grey moon on the water behind; the place\'s own light on the gilt and the iron',
        'design': 'a skeleton, human size, bare bone with its own wear, water-stained at the cheek and the brow, empty eye sockets',
        'framing': 'the skull and coif in the upper middle with clear night sky above the head; the face about a third of the picture height; the eye sockets about 38 percent from the top',
        'face': 'no flesh, no skin, no rot, no translucence, no ghostly glow on the face; never a rotting corpse, never a pale living person',
        'scale': None,
        'anchors_style': ['art/source/loadingscreens/load_24.png', 'art/source/loadingscreens/load_12.png'],
        'anchors_k118': ['docs/reference/originals/k118_refs/new_realm_r1/cus_drowned/cus_drowned_a.jpg', 'docs/reference/originals/k118_refs/new_realm_r1/cus_drowned/cus_drowned_c.jpg'],
        'subject_anchor': None,
    },
    {
        'num': 9, 'tag': 'ARI', 'id': 'ari_irunell', 'asset': 'zin_ruler_ari_irunell', 'pack': 'zin_newr_men',
        'status': 'settled',
        'family': 'kiln_folk',
        'items': ['chain', 'apron', 'glass sphere'],
        'pose': 'bust turned three-quarters to the left, eyes on the glass in the hands',
        'frame_label': 'head and shoulders, three-quarter, the glass at the lower edge',
        'face_shape': 'lean burned man, lines from the furnace heat, glass-scarred hands',
        'colouring': 'grey-streaked hair, short beard close to the jaw',
        'headwear': 'bareheaded, the hair bound with a silver-tipped leather thong',
        'metal': 'blown glass, silver and brass',
        'rank': 'The Kiln-Father, who speaks for the Kindler, the eldest of the iruen, for the Kiln-folk of Old Nan\'s smiths on the Ember Isle.',
        'regalia': 'a chain of office of blown glass beads in amber and lake-green, its largest bead a glass sphere held in a silver cage; a silver-rimmed leather smith\'s apron with worked brass rivets and a silver tool-badge; a silver ring on the first finger; the grey-streaked hair bound with a silver-tipped leather thong.',
        'dress': 'a grey wool shirt with the sleeves rolled to the elbow, under the decorated apron',
        'setting': 'a vent-furnace hall of the Ember Isle, the glass-benches and blowing pipes in the foreground, the vents of the Kiln glowing in the dark rock behind, the iruen only as their glow',
        'light': 'furnace orange from the vents and from below the face, the glowing glass on the bench; the place\'s own light on the silver and the glass',
        'design': 'a man of about forty-five, lean and burned, soot-dark hands with glass-scars across the knuckles, a short beard close to the jaw, a weathered face with lines from the furnace heat; no fire painted on the skin, not a salamander',
        'framing': 'the head in the upper middle with dark rock above the hair; the face about a third of the picture height; the eyes about 38 percent from the top',
        'face': 'head turned three-quarters to the left, eyes on the glass in his hands, mouth closed',
        'scale': None,
        'anchors_style': ['art/source/loadingscreens/load_4.png', 'art/source/loadingscreens/load_3.png'],
        'anchors_k118': ['docs/reference/originals/k118_refs/new_realm_r1/ari_irunell/ari_irunell_a.jpg', 'docs/reference/originals/k118_refs/new_realm_r1/ari_irunell/ari_irunell_b.jpg'],
        'subject_anchor': None,
    },
    {
        'num': 10, 'tag': 'GHL', 'id': 'ghl_ruggash', 'asset': 'zin_ruler_ghl_ruggash', 'pack': 'zin_newr_ogres',
        'status': 'wild',
        'family': 'eastern_ogres',
        'items': ['arrow', 'beam'],
        'pose': 'bust facing the viewer, an arrow in the shoulder',
        'frame_label': 'close bust facing, centred in the upper middle',
        'face_shape': 'heavy sloping brow, large lower tusks, coarse hide face',
        'colouring': 'bronze-brown hide, yellow eyes',
        'headwear': 'bare head, short coarse hair',
        'metal': 'bone and hide, no metal',
        'rank': 'Gut-King of the ogres of the eastern caves of Ghulmogh, a wild creature realm.',
        'undecorated_reason': 'a wild creature realm (owner answer 153): the Gut-King keeps the bone and hide of his caves and no regalia.',
        'regalia': None,
        'dress': 'a hide tunic and a leather loincloth',
        'setting': 'a vaulted cave hall of the eastern caves, a hearth of blackened stones',
        'light': 'the red-gold of the hearth and a torch behind',
        'design': 'card 21, the repaint already accepted in round 1 (not redrawn)',
        'framing': None, 'face': None, 'scale': None,
        'anchors_style': [], 'anchors_k118': [], 'subject_anchor': None,
    },
    {
        'num': 11, 'tag': 'BAZ', 'id': 'baz_krumbazg', 'asset': 'zin_ruler_baz_krumbazg', 'pack': 'zin_newr_ogres',
        'status': 'wild',
        'family': 'hell_coast_host',
        'items': ['club', 'spear'],
        'pose': 'bust turned three-quarters, a club over the shoulder',
        'frame_label': 'close bust three-quarter, the spear at the right edge',
        'face_shape': 'sloping brow, one upturned tusk, scarred brow',
        'colouring': 'olive-brown hide, long dark matted hair',
        'headwear': 'bare head, long matted hair',
        'metal': 'black lamellar plates and a brass cuff',
        'rank': 'Warlord of a war-host of orcs and ogres, a wild creature realm of the Hell coast.',
        'undecorated_reason': 'a wild creature realm (owner answer 153): the war-host keeps its gear and no regalia; the knotted war-roll is its only mark.',
        'regalia': None,
        'dress': 'black lamellar plates over a hide coat',
        'setting': 'a dark coast under volcanic hills, a war-camp at dusk',
        'light': 'the red-orange of the camp fires from below and a dying red dusk behind',
        'design': 'card 22, the repaint already accepted in round 1 (not redrawn)',
        'framing': None, 'face': None, 'scale': None,
        'anchors_style': [], 'anchors_k118': [], 'subject_anchor': None,
    },
    {
        'num': 12, 'tag': 'ILV', 'id': 'ilv_wind', 'asset': 'zin_ruler_ilv_wind', 'pack': 'zin_newr_spirit',
        'status': 'spirit',
        'rank': 'The Wind-Wife, a Lesser Spirit of the storm with no seat of her own; she sells winds tied in knots on the outermost cape of the Vindael arm.',
        'undecorated_reason': 'a Lesser Spirit with no seat and no house; her three-knot cord is her only badge and stays plain; the storm, not regalia, marks her.',
        'regalia': None,
        'dress': 'a grey wool shawl over a dark wool dress, sea-salted and worn; the storm running through them',
        'setting': 'the outermost cape of the Vindael arm, cliffs and a grey storm sea below, dark cloud piled above, a lone stone cairn on the headland',
        'light': 'a storm light, grey-green from the sea, with a break of pale sun through the cloud on one side',
        'design': 'an old woman\'s shape, less human: the storm is in her. Her grey-white hair blows back and its outer strands turn into drifting storm cloud and fine rain; the shawl\'s ragged edges dissolve into rain-streaked mist; her eyes are pale storm-grey and lit from within with a cold silver light, a storm\'s stillness; the face stays a readable old woman\'s face, lined and grave, with real skin and no glow on the skin',
        'framing': 'a close head-and-shoulders picture: the face about 40 percent of the picture height, the eyes about 36 percent from the top, the chin about 62 percent; the cloud of the hair takes the top and sides of the frame',
        'face': 'an old woman\'s face, not young, not a beauty, not a witch caricature; the storm shows in the eyes, the hair and the shawl, not as paint on the face',
        'scale': None,
        'anchors_style': ['art/source/loadingscreens/load_24.png', 'art/source/loadingscreens/load_12.png'],
        'anchors_k118': ['docs/reference/originals/k118_refs/new_realm_r1/ilv_wind/ilv_wind_a.jpg', 'docs/reference/originals/k118_refs/new_realm_r1/ilv_wind/ilv_wind_b.jpg', 'docs/reference/originals/k118_refs/new_realm_r1/ilv_wind/ilv_wind_c.jpg'],
        'subject_anchor': None,
    },
    {
        'num': 13, 'tag': 'ILV3', 'id': 'ilv_wind', 'asset': 'zin_ruler_ilv_wind', 'pack': 'zin_newr_spirit',
        'status': 'spirit',
        'rank': 'The Wind-Wife, a Lesser Spirit of the storm with no seat; she sells winds tied in knots on the outermost cape of the Vindael arm.',
        'undecorated_reason': 'a Lesser Spirit with no seat and no house; the storm, not regalia, is her badge.',
        'regalia': None,
        'redraw_of': 'zin_ruler_ilv_wind-v2.png (refused at the owner\'s review of sheet_02: barely changed from round 1, owner answer 153)',
        'changes': [
            'her hair turns into storm cloud and torn mist at its ends, the outer strands streaming into rain',
            'the edges of the shawl fray into rain and sea spray',
            'her eyes are pale and lit like lightning behind cloud',
            'her skin is cool grey with a faint sheen of rain',
        ],
        'dress': 'a grey wool shawl over a dark wool dress, its edges frayed into rain and spray',
        'setting': 'the outermost cape of the Vindael arm, cliffs and a grey storm sea below, dark cloud piled above, a lone stone cairn on the headland',
        'light': 'a storm light, grey-green from the sea, with a flicker of lightning behind the cloud',
        'design': 'an old woman\'s face and body with the storm visibly part of them: her grey-white hair turns into storm cloud and torn mist at its ends, its outer strands streaming into rain; the edges of the shawl fray into rain and sea spray; her skin is cool grey with a faint sheen of rain on it; her eyes are pale and lit like lightning behind cloud, a flicker of white light behind the irises. She stays a readable old woman\'s face at 156 pixels wide: lined, grave, the features clear, not a monster, not a ghost, not a skull, no transparency',
        'framing': 'a close head-and-shoulders picture: the face about 40 percent of the picture height, the eyes about 36 percent from the top, the chin about 62 percent; the storm cloud of the hair takes the top and sides of the frame',
        'face': 'an old woman\'s face, not young, not a beauty, not a witch caricature; the storm is in the eyes, the hair, the shawl and the skin\'s sheen, not painted as a glow on the face',
        'scale': None,
        'anchors_style': ['art/source/loadingscreens/load_24.png', 'art/source/loadingscreens/load_12.png'],
        'anchors_k118': ['docs/reference/originals/k118_refs/new_realm_r1/ilv_wind/ilv_wind_a.jpg', 'docs/reference/originals/k118_refs/new_realm_r1/ilv_wind/ilv_wind_b.jpg', 'docs/reference/originals/k118_refs/new_realm_r1/ilv_wind/ilv_wind_c.jpg'],
        'subject_anchor': None,
    },
    {
        'num': 14, 'tag': 'ILV4', 'id': 'ilv_wind', 'asset': 'zin_ruler_ilv_wind', 'pack': 'zin_newr_spirit',
        'status': 'spirit',
        'rank': 'The Wind-Wife, a Lesser Spirit of the storm with no seat; she sells winds tied in knots on the outermost cape of the Vindael arm.',
        'undecorated_reason': 'a Lesser Spirit with no seat and no house; the storm, not regalia, is her badge.',
        'regalia': None,
        'redraw_of': 'zin_ruler_ilv_wind-v3.png (failed the 1x gate: the eyes showed no lightning and the skin stayed warm brown; hair and shawl had moved)',
        'changes': [
            'her eyes are bright silver-white, lit from behind like a lightning flash through cloud, a thin white rim of light round each iris',
            'her skin is cool blue-grey and wet, with beads of rain running down the cheeks and brow',
            'half of her hair becomes dark storm cloud, the rest streaming into rain',
            'the edges of the shawl break into rain and sea spray',
        ],
        'dress': 'a grey wool shawl over a dark wool dress, its edges broken into rain and spray',
        'setting': 'the outermost cape of the Vindael arm, cliffs and a grey storm sea below, dark cloud piled above, a lone stone cairn on the headland',
        'light': 'a storm light, grey-green from the sea, with a flash of lightning behind the cloud that lights her eyes from within',
        'design': 'an old woman\'s face and body with the storm visibly part of them: her eyes are bright silver-white, lit from behind like a lightning flash through cloud, with a thin white rim of light round each iris; her skin is cool blue-grey and wet, with beads of rain running down the cheeks and brow, not warm brown; half her grey hair turns into dark storm cloud and the rest streams out as rain; the shawl breaks into rain and sea spray. She stays a readable old woman\'s face at 156 pixels wide: lined, grave, the features clear, not a monster, not a ghost, not a skull, no transparency',
        'framing': 'a close head-and-shoulders picture: the face about 40 percent of the picture height, the eyes about 36 percent from the top, the chin about 62 percent; the storm cloud of the hair takes the top and sides of the frame',
        'face': 'an old woman\'s face, not young, not a beauty, not a witch caricature; the lightning is in the eyes and the rain on the skin, the storm is in the hair and the shawl',
        'scale': None,
        'anchors_style': ['art/source/loadingscreens/load_24.png', 'art/source/loadingscreens/load_12.png'],
        'anchors_k118': ['docs/reference/originals/k118_refs/new_realm_r1/ilv_wind/ilv_wind_a.jpg', 'docs/reference/originals/k118_refs/new_realm_r1/ilv_wind/ilv_wind_b.jpg', 'docs/reference/originals/k118_refs/new_realm_r1/ilv_wind/ilv_wind_c.jpg'],
        'subject_anchor': None,
    },
    {
        'num': 15, 'tag': 'TAO', 'id': 'taloro', 'asset': 'zin_ruler_taloro', 'pack': 'zin_newr_taloro',
        'status': 'settled',
        'rank': 'The Lady of Taloro, a woman whose name is not known, ruler of Taloro, of its Blindfold Folk fishers and of the two states on the isle of Unlo, under a pact with Ulgoch.',
        'face_shape': 'no face shown: the head is turned away and a dense veil covers the whole face; only the veil, the hair and the back of the head show',
        'colouring': 'stone-grey silk veil, grey hair bound under it, weathered skin at the throat and hands',
        'headwear': 'a stone-grey silk veil over the whole head, with a circlet of bronze and pale green stone across the crown of the veil',
        'metal': 'bronze circlet and mirror, pale green stone beads and ring',
        'body': None,
        'regalia': 'a circlet of rank of bronze set with pale green stone across the crown of the veil; a collar of pale green stone beads over the shoulders; a bronze hand mirror at the belt; a stone-grey mantle with green embroidery at the hem; a ring of pale green stone on the first finger.',
        'dress': 'a stone-grey wool gown under the mantle, salt-stained at the hem',
        'setting': 'a stone garden on the isle of Taloro above grey water, weathered stone statues softly in the background',
        'light': 'dusk light off the sea from one side and a cold pale glow from the other; the light of the place on the bronze circlet and the beads',
        'design': 'a woman of about fifty seen from behind and to one side, her head turned three-quarters away from the viewer toward the sea; her face entirely hidden by the dense stone-grey silk veil, which covers the head and falls over the face and shoulder, with no shape of eye, nose, mouth, cheek or jaw showing through the cloth; grey hair bound under the veil; a bronze circlet of rank across the crown; the bead collar at the neck; one long still hand resting on the mirror at the belt; grave and unhurried, the stillness of a ruler who has no need to be seen',
        'framing': 'the veiled head in the upper middle with grey sky above; the crown of the veil about 10 percent from the top edge; the mantle and shoulders fill the lower part of the frame; the head and shoulders fill the middle third of the width',
        'face': 'no face shows: the veil is opaque cloth over the whole face and the head is turned away; no eyes, no nose, no mouth, no cheek or jaw contour through the cloth at any size; a woman of this world, not a statue, not a gorgon, not a monster; no serpents, no fangs',
        'scale': 'a human-sized stone bollard of the garden at the lower edge beside the shoulder',
        'anchors_style': ['art/source/loadingscreens/load_24.png', 'art/source/loadingscreens/load_12.png'],
        'anchors_k118': ['docs/reference/originals/k118_refs/new_realm_r1/taloro/taloro_a_sackler_hand_mirror.jpg', 'docs/reference/originals/k118_refs/new_realm_r1/taloro/taloro_b_usvi_weathered_stone.jpg'],
        'subject_anchor': None,
        'redraw_of': 'zin_ruler_taloro-v1.png (refused at owner answer 157 review: the veil is translucent, and the nose ridge and the mouth read through the gauze at full size, so the face is not hidden)',
        'changes': [
            'the head is turned three-quarters away from the viewer, so no front of the face faces the picture',
            'the veil is dense and opaque, with no nose, mouth or jaw showing through the cloth',
            'a circlet of rank of bronze and pale green stone sits across the crown, giving the rank at 1x',
            'the figure is shown from the shoulders up with a hand at the mirror, so it reads as a ruler and not as an empty cloak',
        ],
    },
    {
        'num': 16, 'tag': 'WRD', 'id': 'wardon', 'asset': 'zin_ruler_wrd_wardon', 'pack': 'zin_newr_gargoyle',
        'status': 'wild',
        'family': 'wardon_watchers',
        'anatomy': 'gargoyles',
        'rank': 'The Eldest Watcher of Wardon, a title men give the oldest of the stone watchers of Dardan, who keep the seal of the ruin and kill whoever digs.',
        'undecorated_reason': 'a wild creature realm of stone watchers (owner answer 153): the watchers carry no regalia, no crown and no house; the single open eye carved in the brow is the realm sign and part of the stone, not a badge.',
        'regalia': None,
        'dress': 'none: bare grey stone with lichen and cracks',
        'setting': 'the broken roof-rock of the ruin of Dardan at dusk, a black and sunken city wall behind, cracked carved stones and the grey waste beyond',
        'light': 'the last red-grey light of dusk from the low sky on one side, a cold blue shade on the other; the light of the place on the carved eye and the cracks',
        'design': 'a carved stone watcher of the gargoyle kind, about two metres, crouched forward on the broken rock: a broad heavy head of grey weathered stone set low on a thick neck; a jutting brow ridge with two short horns swept back; the one open eye carved into the brow as the realm sign, the other socket blind stone; a grim lipless mouth with blunt stone teeth; folded stone wings at the shoulders; stone grain, cracks and lichen throughout',
        'framing': 'head and shoulders of the stone watcher in the upper middle, the crown of the head about 12 percent from the top edge, the carved eye about 38 percent from the top, the wings and the broken rock at the lower edge',
        'face': 'the carved face is stone, never a human: no skin, no hair, no human nose and chin, no living eye; never a man in a stone mask, never a statue of a king, never a winged demon',
        'scale': 'the broken rock of the ruin and a carved roof-stone at a human height beside the shoulder at the lower edge',
        'anchors_style': ['art/source/loadingscreens/load_9.png', 'art/source/loadingscreens/load_5.png'],
        'anchors_k118': ['docs/reference/originals/k118_refs/new_realm_r1/wardon/wardon_a_york_stone_yard.jpg', 'docs/reference/originals/k118_refs/new_realm_r1/wardon/wardon_b_commons_gargoyle.jpg'],
        'subject_anchor': None,
    },
]


SIBLING_FIELDS = ('face_shape', 'colouring', 'headwear', 'metal', 'setting')
SIBLING_MAX_OVERLAP = 0.5


def words(text):
    cleaned = ''.join(ch.lower() if ch.isalnum() else ' ' for ch in (text or ''))
    return {w for w in cleaned.split() if len(w) > 2}


def overlap(a, b):
    wa, wb = words(a), words(b)
    if not wa or not wb:
        return 1.0
    return len(wa & wb) / len(wa | wb)


def check_siblings(portraits):
    """Two rulers of one realm family on one sheet (the same culture or sister realms) must differ in face shape, colouring,
    headwear, metal, setting, pose and frame label, and share no item type (a regalia or held object). A pair that fails any
    of these is a near-twin and is refused. Rulers of different cultures are not failed: a shared item type between them is
    returned as a flag for the eye. Redraws of one ruler are not compared. Returns (fails, flags)."""
    fails, flags = [], []
    for i, a in enumerate(portraits):
        for b in portraits[i + 1:]:
            if a['pack'] != b['pack'] or a['id'] == b['id']:
                continue
            shared = sorted(set(a.get('items', [])) & set(b.get('items', [])))
            if a.get('family') == b.get('family'):
                for f in SIBLING_FIELDS + ('pose', 'frame_label'):
                    if f not in a or f not in b:
                        missing = a['tag'] if f not in a else b['tag']
                        other = b['tag'] if missing == a['tag'] else a['tag']
                        fails.append('%s has no %s, needed to compare it with %s' % (missing, f, other))
                        continue
                    score = overlap(a[f], b[f])
                    if score >= SIBLING_MAX_OVERLAP:
                        fails.append('%s and %s (one realm family): %s overlaps %.2f' % (a['tag'], b['tag'], f, score))
                if 'items' not in a or 'items' not in b:
                    fails.append('%s or %s has no items list, needed to compare them' % (a['tag'], b['tag']))
                elif shared:
                    fails.append('%s and %s (one realm family) share an item type: %s' % (a['tag'], b['tag'], ', '.join(shared)))
            elif shared:
                flags.append('%s and %s (different cultures) share an item type: %s; a flag for the eye, not a fail' % (a['tag'], b['tag'], ', '.join(shared)))
    return fails, flags


RANK_ITEMS = ('crown', 'circlet', 'torc', 'mantle', 'robe', 'sceptre')
FORBIDDEN_161 = ('pin', 'brooch', 'badge', 'chain', 'pendant', 'key')


def check_rulings(p):
    """Each owner ruling on a subject is one item of its checklist; a redraw passes only when every listed ruling passes."""
    problems = []
    rulings = p.get('rulings') or []
    items = p.get('items', [])
    if 153 in rulings and not any(i in RANK_ITEMS for i in items):
        problems.append('ruling 153: a king needs a rank item (crown, circlet, torc, mantle, robe or sceptre)')
    if 156 in rulings:
        if not p.get('body', '').startswith('a dwarf of the stone-folk') or 'never a bearded man in a helm' not in p.get('face', ''):
            problems.append('ruling 156: the dwarf build or the no-bearded-man line is missing')
    if 160 in rulings and ('family' not in p or 'pose' not in p or 'frame_label' not in p):
        problems.append('ruling 160: family, pose and frame label are needed to compare the ruler with its siblings')
    if 161 in rulings:
        bad = [i for i in items if i in FORBIDDEN_161]
        if bad:
            problems.append('ruling 161: a shoulder pin, badge, chain or key is on the figure (%s)' % ', '.join(bad))
    return problems


ANATOMY_FILE = os.path.join(HERE, '..', '..', '..', 'tools', 'content', 'data', 'world', 'portrait_anatomy.json')


def check_anatomy(p):
    """A brief whose people is non-human names its anatomy row; the row must exist and carry a 1x check."""
    key = p.get('anatomy')
    if not key:
        return []
    with open(ANATOMY_FILE, encoding='utf-8') as f:
        rows = json.load(f)['peoples']
    row = rows.get(key)
    if not row or 'check_1x' not in row:
        return ['anatomy row %r with a 1x check is missing' % key]
    return []


def check(p):
    problems = []
    status = p['status']
    if p.get('redraw_of'):
        changes = p.get('changes') or []
        if len(changes) < 3:
            problems.append('redraw has fewer than 3 listed changes; each change must be visible at 1x')
    if status == 'settled':
        if not p.get('regalia'):
            problems.append('settled ruler has no regalia line')
        if not p.get('rank'):
            problems.append('settled ruler has no rank line')
        dress_words = p.get('dress', '').lower()
        if any(w in dress_words for w in PLAIN_WORDS) and not p.get('plain_reason'):
            problems.append('plain or ragged dress without plain_reason')
    elif status in ('wild', 'spirit', 'dead_wild'):
        if not p.get('undecorated_reason'):
            problems.append('undecorated ruler has no undecorated_reason')
        if p.get('regalia'):
            problems.append('undecorated ruler has a regalia line')
    else:
        problems.append('unknown status %r' % status)
    return problems


def assemble(p):
    parts = []
    parts.append('%s: %s' % (p['tag'], p['rank']))
    if p.get('body'):
        parts.append('Build first: ' + p['body'] + '.')
    if p.get('design'):
        parts.append('Design: ' + p['design'] + '.')
    if p.get('regalia'):
        parts.append('Regalia and rank, as the culture would show them: ' + p['regalia'].rstrip('.') + '.')
    elif p.get('undecorated_reason'):
        parts.append('Undecorated, because ' + p['undecorated_reason'])
    if p.get('dress'):
        parts.append('Dress: ' + p['dress'] + '.')
    if p.get('framing'):
        parts.append('Framing: ' + p['framing'] + '.')
    if p.get('setting'):
        parts.append('Setting: ' + p['setting'] + '.')
    if p.get('light'):
        parts.append('Light: ' + p['light'] + '; the place\'s own light, never a glossy beauty light.')
    if p.get('scale'):
        parts.append('Scale cue at the lower edge: ' + p['scale'] + '.')
    if p.get('face'):
        parts.append('Face: ' + p['face'] + '.')
    parts.append(FACE_NEG[0].upper() + FACE_NEG[1:])
    return ' '.join(parts)


def main():
    out = []
    bad = 0
    fails, flags = check_siblings(PORTRAITS)
    for msg in fails:
        print('FAIL ' + msg)
    for msg in flags:
        print('FLAG ' + msg)
    bad += len(fails)
    for p in PORTRAITS:
        problems = check(p) + check_rulings(p) + check_anatomy(p)
        if problems:
            bad += 1
            print('REFUSED %s: %s' % (p['tag'], '; '.join(problems)))
            continue
        entry = {k: p[k] for k in ('num', 'tag', 'id', 'asset', 'pack', 'status', 'rank')}
        entry['regalia'] = p.get('regalia')
        entry['undecorated_reason'] = p.get('undecorated_reason')
        entry['style_anchors'] = p['anchors_style']
        entry['k118_refs'] = p['anchors_k118']
        entry['subject_anchor'] = p['subject_anchor']
        entry['brief'] = assemble(p)
        out.append(entry)
        print('OK %s (%s)' % (p['tag'], p['status']))
    with open(os.path.join(HERE, 'briefs_r2.json'), 'w', encoding='utf-8', newline='\n') as f:
        json.dump({'what': 'Round 3 briefs after owner answer 156 (the dwarves redrawn as dwarves, same-people siblings distinct); the rules of round 2 after owner answer 153: settled rulers in their culture\'s regalia, wild creature realms undecorated, the Wind-Wife less human. Built by build_briefs.py, which refuses a brief that breaks the rank rule.', 'briefs': out}, f, ensure_ascii=False, indent=1)
    print('wrote briefs_r2.json with %d briefs; refused %d' % (len(out), bad))
    return 1 if bad else 0


if __name__ == '__main__':
    sys.exit(main())
