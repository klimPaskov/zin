"""Writes forms_temple_facts.json: the per-realm facts for the Temple flags of the forms of rule.

Run from the repository root:  python docs/plans/flags_v2/production/v3/jobs/gen_temple_facts.py
Inputs: docs/plans/ideology_redesign/form_flags_to_draw.csv (the temple rows, reach), the realm rosters in tools/content/data/world
(people, culture, faith per tag), the faith tables in cultures.json and cultures_new.json, the realm's own v3 jobs (start-flag arms,
library, references, manner), realm_index.json (device of kept start flags) and the hand-read arms below (start flags with no job or device,
read from gfx/flags/<TAG>.tga).  Edit FAITH_SIGNS or ARMS_MANUAL here, rerun, then rerun build_form_jobs.py.
"""
import csv, glob, json, os, re

V = 'docs/plans/flags_v2/production/v3/'
W = 'tools/content/data/world/'

# The sign of each faith, drawn as pale gold on the Temple's pale-cream chief.  Gods are never shown as figures (pantheon.md, K38).
FAITH_SIGNS = {
 'kindred_song': 'one single pale-gold curl of song like the unfurling tip of a fern rising between three pale-gold trees whose crowns meet over it, the Singing Grove',
 'warren_luck': 'one pale-gold hanging oil lamp with a single flame, the lamp of the warren',
 'strait_litany': "one pale-gold ship's bell hung over two pale-gold wavy tide bars",
 'winter_hearth': 'one pale-gold fire-bowl holding a tall flame with a ring of small flames lit from it, the clan fire',
 'skull_fire': 'a pale-gold cairn of three stacked skulls with a pale-gold flame on its top, the skull and the fire',
 'deep_reckoning': "a pale-gold founders' wall of stacked cut stones over a pale-gold anvil",
 'giant_cairn': 'a pale-gold cairn of five stacked stones, a stone for each year of life',
 'storm_wing': 'one pale-gold egg lifted by a pale-gold swirl of wind, the egg thrown to the storm',
 'tide_charts': 'a pale-gold chart roll half unrolled, marked with a reef ring and a small pale-gold star',
 'deliverer': 'a pale-gold hanging cage-lantern lit with a small flame and a pale-gold round loaf beside it, the lamp and the loaf of the Deliverer',
 'deep_kinship': 'three pale-gold nested wavy rings of deep water, the water the deep kin are fed',
 'stone_hunger': 'a pale-gold heap of three rough stones set in an open pale-gold ring, the stone and the hunger',
 'spring_keeping': 'a pale-gold spring basin with a rising curl of water inside a pale-gold ring of leaves',
 'flood_stair': 'a pale-gold stair of seven steps rising to a pale-gold wavy flood line at its top',
 'scale_creed': 'a pale-gold balance with two level pans, the honest scale',
 'pact_rite': 'two interlocked pale-gold rings with one blood-red drop between them, the pact',
 'wave_tally': 'a pale-gold reef stone with three pale-gold wave bars over it, the waves that count the dead',
 'kindling': 'one pale-gold ember held in an open pale-gold ring, the vent-ember',
 'yeti_hum': 'a pale-gold cave-mouth arch with three pale-gold arcs humming out of it',
 'clan_stones': 'a pale-gold standing stone bound with a pale-gold cord, set in a ring of lesser pale-gold stones',
 'lamp_furrow': 'a pale-gold lamp with one flame over a pale-gold ploughed furrow under three pale-gold rain lines',
 'barrow_oath': 'a pale-gold barrow mound with a pale-gold chain-ring across its door, the unbroken oath',
 'lake_litany': 'a pale-gold small shrine arch standing at a pale-gold lake line',
 'bog_due': 'a round pale-gold bog pool with three pale-gold reed stems, the pool that takes its due',
 'ransom_tide': 'a pale-gold ship hull over a broken pale-gold chain and a pale-gold wavy tide bar',
 'moon_claim': "a pale-gold full moon disc with a bite taken from its edge, the moon's claim",
 'the_shedding': 'a pale-gold shed crown of bone-cream antlers hung from a pale-gold branch',
 'hold_luck': 'a pale-gold holed lucky stone hung on a thong with one bone-cream charm',
 'empty_shell': 'one empty pale-gold spiral shell standing open',
 'kept_silence': 'a pale-gold closed book bound with a cord under one small pale-gold star',
 'shed_skin': 'a pale-gold shed skin lying coiled in a ring, the skin kept',
 'well_oath': 'a pale-gold well-head with one pale-gold rain drop falling into it',
 'egg_oath': 'one pale-gold egg in a nest-ring of pale-gold sticks, the oath egg',
 'cold_moon': 'one pale-gold full moon disc standing alone, the Cold Moon',
 'hearth_iron': 'a pale-gold iron bar laid across a pale-gold hearth flame',
 'old_knots': 'a pale-gold cord tied in three knots and closed in a loop, the cord of a line',
 'guild_hall': 'a pale-gold open guild-book with a pale-gold seal hung below it',
 'full_pot': 'a pale-gold pot brimming with round pale-gold coins over its pale-gold tally rim, the Full Pot',
 'eye_fire': 'one pale-gold forge flame standing in the middle of a pale-gold ring, the Eye-Fire',
 'kind_dark': 'a pale-gold tunnel mouth shut by a round pale-gold door, the Kind Dark',
 'hearth_table': 'a pale-gold table laid with three pale-gold bowls, the places set for Lumae, Aurlan and Vaelei',
 'mirror_ward': 'two pale-gold glass shards facing each other, each reflecting the other',
 'mourning_dust': 'a pale-gold salt mound over a deep pale-gold grave line, the salt-grave',
 'pass_vigil': 'a pale-gold vigil fire burning on a pale-gold pass-gate arch',
 'night_court': 'a pale-gold shuttered window with one pale-gold sliver of dark showing, the Night Court',
 'the_centre': 'a pale-gold square maze spiral with a pale-gold dot at its centre, the Centre',
 'wild_sanctuary': 'a pale-gold set of panpipes under an arch of two pale-gold boughs, the revel glade',
 'road_due': "a pale-gold sack with a pinch of pale-gold salt beside it over a pale-gold road line, the boss's due",
 'storm_court': 'a pale-gold wind-tower between two pale-gold spirals, one of wind and one of water, the Storm Court',
 'open_grass': 'a pale-gold horse-tail standard raised over a pale-gold horizon line',
 'tide_skull': 'a pale-gold skull sunk under a pale-gold wave bar with a pinch of pale-gold salt, the Salt Tithe',
 'sealed_word': 'a pale-gold sealed door barred by a pale-gold cord, the sealed word',
 'river_wardens': 'a pale-gold round loaf laid in the bend of a pale-gold river',
 'horse_oath': 'a pale-gold horse-tail standard standing on a pale-gold horse-barrow, the oath horse',
 'flame_dance': 'a pale-gold ring of flame with a pale-gold moth turning in its middle',
 'quiet_office': 'a pale-gold closed book bound with a cord over one small pale-gold lamp, the quiet office',
 'grave_cult': 'two pale-gold gate posts with a pale-gold crown floating between them, the Names and the Gates',
 'binding_fire': 'a pale-gold fire ring with one pale-gold flame bound inside it, the binding fire',
 'standing_silence': 'one pale-gold standing tree inside a pale-gold closed ring, the standing silence',
 'company_banner': "a pale-gold furled banner standing in a pale-gold company stand, the company's soul",
 'held_breath': 'a pale-gold still ring of water with no ripple, the held breath',
 'rain_mirror': 'a pale-gold round spring mirror under one pale-gold star, the Mirror of First Rain',
 'noon_pilgrimage': 'a pale-gold noon sun disc over a pale-gold sea line and a pale-gold sanctuary arch, the Sea of Gods',
 'brood_due': "a round pale-gold web with a pale-gold bowl at its centre, the Brood-Mother's web",
 'ent_slow': 'a pale-gold cut tree section with its growth rings, the slow rite of the grove',
 'pass_fires': 'a pale-gold fire-tower with a tall flame on its top, the pass fire',
 'warden_vigil': "a pale-gold watch-tower with one lit lamp in its window, the warden's vigil",
 'isle_tide': 'a pale-gold tide-chamber arch cut in rock over a pale-gold wavy tide bar',
 'red_hearth': 'a pale-gold seated clay mother-figure, rounded as a fired jar, in a pale-gold kiln arch',
 'green_lords': 'a pale-gold hollow oak with a small pale-gold ring at its heart, the oak of the Green Lords',
 'mothers_memory': 'a pale-gold standing stone slab in a pale-gold garden ring, the stone the mothers decided',
 'night_weir': 'three pale-gold weir stakes set across a pale-gold wavy line, the Night Weir',
 'water_share': 'a pale-gold well bowl passed between two pale-gold rims, the shared water',
}
# Realms whose roster records no faith: the people's faith where one is on record, otherwise a bare sanctuary arch (nothing is invented).
PEOPLE_FALLBACK = {
 'men': ("the Twelve New Gods (the people's faith)", 'twelve small pale-gold stars set in a ring round one larger pale-gold star, the heavens of the Twelve', 'docs/lore/vault/01 - Cosmology/New Gods.md'),
 'devils': ("The Pact-Rite of the Nether (the Netherborn's faith)", FAITH_SIGNS['pact_rite'], 'tools/content/data/world/cultures.json#faiths.pact_rite'),
 'demons': ("The Pact-Rite of the Nether (the Netherborn's faith)", FAITH_SIGNS['pact_rite'], 'tools/content/data/world/cultures.json#faiths.pact_rite'),
}
BARE = 'a plain pale-gold sanctuary arch standing empty, with no sign in it'
# The sign as a frame round the charge, and as a small repeated mark for a border pattern (layouts 'within' and 'border').
FRAMES = {
 'kindred_song': ('three pale-gold trees whose crowns meet over it in an arch, one single pale-gold curl of song like the unfurling tip of a fern at its foot', 'small single pale-gold curls of song'),
 'warren_luck': ('a great pale-gold lamp-arch, a hanging lamp with a flame at its crown', 'small pale-gold hanging lamps'),
 'strait_litany': ('a pale-gold arch hung with a ship\'s bell at its crown over two pale-gold wavy tide bars below', 'small pale-gold ship\'s bells'),
 'winter_hearth': ('a great ring of pale-gold flames lit from one tall flame at its crown', 'small pale-gold hearth flames'),
 'skull_fire': ('a pale-gold arch of stacked skulls with one pale-gold flame at its crown', 'small pale-gold skulls'),
 'deep_reckoning': ('a pale-gold arch of stacked cut founders\' stones standing on a pale-gold anvil', 'small pale-gold cut stones'),
 'giant_cairn': ('two pale-gold cairns of stacked stones standing either side of it', 'small pale-gold stacked stones'),
 'storm_wing': ('a great pale-gold swirl of wind round it, lifting one pale-gold egg at its crown', 'small pale-gold wind swirls'),
 'tide_charts': ('a pale-gold ring drawn as a reef chart, with a small pale-gold star at its head', 'small pale-gold reef rings'),
 'deliverer': ('a pale-gold round-topped arch with a lit cage-lantern hanging at its crown', 'small pale-gold lit lanterns'),
 'deep_kinship': ('three pale-gold nested wavy rings of deep water round it', 'small pale-gold wavy rings'),
 'stone_hunger': ('an open pale-gold ring of rough stones round it', 'small pale-gold rough stones'),
 'spring_keeping': ('a pale-gold ring of leaves round it, a curl of water rising at its foot', 'small pale-gold water curls'),
 'flood_stair': ('a pale-gold stair of seven steps climbing either side of it to a wavy flood line over its head', 'small pale-gold stair steps'),
 'scale_creed': ('a great pale-gold balance with its two pans hung either side of it', 'small pale-gold balances'),
 'pact_rite': ('two interlocked pale-gold rings round it with one blood-red drop between them', 'small pale-gold interlocked rings'),
 'wave_tally': ('three pale-gold wave bars arching over it above a pale-gold reef stone', 'small pale-gold wave bars'),
 'kindling': ('an open pale-gold ring round it holding one pale-gold ember at its head', 'small pale-gold embers'),
 'yeti_hum': ('a pale-gold cave-mouth arch round it with pale-gold humming arcs coming out of it', 'small pale-gold humming arcs'),
 'clan_stones': ('a ring of lesser pale-gold standing stones round it, bound by one pale-gold cord', 'small pale-gold standing stones'),
 'lamp_furrow': ('a pale-gold lamp over it with three pale-gold rain lines falling to a pale-gold furrow beneath', 'small pale-gold lamps'),
 'barrow_oath': ('a pale-gold barrow mound arching round it, with a pale-gold chain-ring across its door', 'small pale-gold chain-rings'),
 'lake_litany': ('a pale-gold shrine arch round it standing at a pale-gold lake line', 'small pale-gold shrine arches'),
 'bog_due': ('a round pale-gold bog pool round it, with three pale-gold reed stems rising', 'small pale-gold reed stems'),
 'ransom_tide': ('a pale-gold tide bar curving under it, a broken pale-gold chain over it', 'small pale-gold broken chain links'),
 'moon_claim': ('a great pale-gold full moon disc standing behind it, a bite taken from its edge', 'small pale-gold bitten moon discs'),
 'the_shedding': ('a pale-gold shed crown of bone-cream antlers arching over it', 'small pale-gold shed antler crowns'),
 'hold_luck': ('a great pale-gold holed lucky stone hung on a thong round it', 'small pale-gold holed stones'),
 'empty_shell': ('one great empty pale-gold spiral shell standing open round it', 'small pale-gold spiral shells'),
 'kept_silence': ('a pale-gold closed book beneath it and one small pale-gold star over it', 'small pale-gold stars'),
 'shed_skin': ('a shed pale-gold skin coiled in a ring round it', 'small pale-gold coiled skins'),
 'well_oath': ('a pale-gold well-head ring round it with one pale-gold rain drop falling', 'small pale-gold rain drops'),
 'egg_oath': ('a nest-ring of pale-gold sticks round it with one pale-gold egg at its head', 'small pale-gold eggs'),
 'cold_moon': ('a great pale-gold full moon disc standing behind it', 'small pale-gold full moon discs'),
 'hearth_iron': ('a pale-gold hearth arch round it with an iron bar laid across its crown', 'small pale-gold iron bars'),
 'old_knots': ('a pale-gold cord tied in three knots and closed in a loop round it', 'small pale-gold knots'),
 'guild_hall': ('a pale-gold open guild-book above it with a pale-gold seal hung below', 'small pale-gold seals'),
 'full_pot': ('a great pale-gold pot rim round it, brimming with pale-gold coins', 'small pale-gold coins'),
 'eye_fire': ('a pale-gold ring of forge flame round it', 'small pale-gold forge flames'),
 'kind_dark': ('a round pale-gold tunnel mouth round it, a round pale-gold door shut at its head', 'small pale-gold round doors'),
 'hearth_table': ('a pale-gold table beneath it laid with three pale-gold bowls', 'small pale-gold bowls'),
 'mirror_ward': ('two pale-gold glass shards facing each other either side of it', 'small pale-gold glass shards'),
 'mourning_dust': ('a pale-gold salt mound beneath it over a deep pale-gold grave line', 'small pale-gold salt mounds'),
 'pass_vigil': ('a pale-gold pass-gate arch round it with a vigil fire burning at its crown', 'small pale-gold vigil flames'),
 'night_court': ('a pale-gold shuttered window frame round it with a sliver of dark showing', 'small pale-gold shuttered windows'),
 'the_centre': ('a pale-gold square maze spiral round it', 'small pale-gold maze spirals'),
 'wild_sanctuary': ('an arch of two pale-gold boughs round it with a pale-gold set of panpipes at its crown', 'small pale-gold panpipes'),
 'road_due': ('a pale-gold road line curving under it with a pale-gold sack and a pinch of salt beside it', 'small pale-gold sacks'),
 'storm_court': ('a pale-gold wind-tower either side of it, with a pale-gold spiral of wind and a pale-gold spiral of water over it', 'small pale-gold wind spirals'),
 'open_grass': ('a pale-gold horizon line under it with a pale-gold horse-tail standard raised over it', 'small pale-gold horse-tail standards'),
 'tide_skull': ('a pale-gold wave bar arching over it with a pale-gold skull sunk beneath', 'small pale-gold skulls under wave bars'),
 'sealed_word': ('a pale-gold sealed door frame round it barred by a pale-gold cord', 'small pale-gold corded doors'),
 'river_wardens': ('a pale-gold river bend curving round it with a round loaf laid in the bend', 'small pale-gold loaves'),
 'horse_oath': ('a pale-gold horse-barrow mound beneath it with a horse-tail standard raised at its side', 'small pale-gold horse-tail standards'),
 'flame_dance': ('a ring of pale-gold flame round it with a pale-gold moth turning in the ring', 'small pale-gold moths'),
 'quiet_office': ('a pale-gold closed book beneath it and one small pale-gold lamp over it', 'small pale-gold lamps'),
 'grave_cult': ('two pale-gold gate posts either side of it with a pale-gold crown floating over it', 'small pale-gold floating crowns'),
 'binding_fire': ('a pale-gold fire ring round it with one pale-gold flame bound inside', 'small pale-gold flame rings'),
 'standing_silence': ('a pale-gold closed ring round it with one pale-gold standing tree at its head', 'small pale-gold standing trees'),
 'company_banner': ('a pale-gold company stand round it with a pale-gold furled banner at its head', 'small pale-gold furled banners'),
 'held_breath': ('a still pale-gold ring of water round it with no ripple', 'small pale-gold still rings'),
 'rain_mirror': ('a round pale-gold spring mirror round it with one pale-gold star over it', 'small pale-gold mirrors'),
 'noon_pilgrimage': ('a pale-gold sanctuary arch round it with a pale-gold noon sun disc at its crown', 'small pale-gold noon suns'),
 'brood_due': ('a round pale-gold web round it with a pale-gold bowl at its foot', 'small pale-gold webs'),
 'ent_slow': ('a pale-gold cut tree section with its growth rings round it', 'small pale-gold growth rings'),
 'pass_fires': ('a pale-gold fire-tower either side of it with tall pale-gold flames', 'small pale-gold fire-towers'),
 'warden_vigil': ('a pale-gold watch-tower round it with one lit pale-gold lamp in its window', 'small pale-gold lit watch-towers'),
 'isle_tide': ('a pale-gold tide-chamber arch cut in rock round it over a pale-gold wavy tide bar', 'small pale-gold tide arches'),
 'red_hearth': ('a pale-gold kiln arch round it with a seated pale-gold clay mother-figure at its crown', 'small pale-gold clay jars'),
 'green_lords': ('a pale-gold hollow oak round it with a small pale-gold ring at its heart', 'small pale-gold oak leaves'),
 'mothers_memory': ('a pale-gold garden ring round it with a standing stone slab at its head', 'small pale-gold stone slabs'),
 'night_weir': ('three pale-gold weir stakes across a pale-gold wavy line beneath it', 'small pale-gold weir stakes'),
 'water_share': ('a pale-gold well bowl beneath it passed between two pale-gold rims', 'small pale-gold well bowls'),
}
BARE_FRAME = ('a plain pale-gold sanctuary arch standing round it', 'small plain pale-gold arches')

# Start flags with no v3 job and no device in realm_index: read from gfx/flags/<TAG>.tga.
ARMS_MANUAL = {
 'AEN': 'A lake-blue banner with a gold chain of joined round links along the foot; one large gold crown of five round-tipped points with a small lake-blue flame inside its middle',
 'BLK': 'A deep red banner within a broad gold knotwork border; one large gold high-seat throne with a tall carved back set with a small gold crown',
 'DND': 'A dark blood-red banner; one large gold horned war-helm with a face mask and a small gold boar standing on its crest, between two great up-curving gold horns',
 'FRE': 'A deep blue banner with a cream chain of round links along the foot; one large cream ox lying down in profile',
 'GNW': 'A red banner with a cream scrolling vine along the foot; one large cream-white bird perched facing left and holding an ear of wheat',
 'GOL': 'An ash-grey banner with a row of small black pendants along the foot; one large black three-pointed crown edged in gold and set with one pale stone',
 'HAL': 'A pale cream banner; one large grey-blue two-handled jar standing on a heap of white salt, and above it one large orange sun disc',
 'HER': 'A deep green banner; one large gold castle of three crenellated towers with an arched door, a red flame rising from its central tower',
 'HNH': 'A red banner with a cream zigzag border along the top and foot; one large gold standard topped with a trident and hung with a gold horse-tail',
 'HRR': 'A midnight-navy banner; one large cream-white owl with its wings spread, seen from the front',
 'KER': 'A banner divided upright, blue at the hoist and red at the fly; two cream crowns edged in gold, each in a loop of one cream interlaced sea-dragon whose body winds across both halves',
 'KIN': 'A deep navy banner with a gold-and-cream stepped fringe along the foot; one large gold fan of flame-like leaves above two crossed black stems',
 'KLU': 'A banner halved across, red above and deep blue below; one large gold helm with two gold spears crossed behind it and a gold spear point upright between them',
 'KON': "A red banner; one large black horse's head and neck in profile facing the hoist, its mane outlined in gold",
 'MIR': 'A steel-blue banner within a thin orange border; one large orange cross patee with a cream spear point set upright through it',
 'MOO': 'A red banner within a broad border of black-and-cream interlace; one large cream carved post topped with a pair of black antlers',
 'NAN': 'A bright orange-gold banner within a broad blue-and-gold patterned border; one large blue mountain ram leaping to the right with curled horns',
 'NOL': 'A dark brown-red banner; one large gold-armoured horseman riding to the right with a lance and a long gold streamer, over a gold palisade of upright stakes',
 'OMR': 'A bright blue banner; one large red square knot-sign above one large cream reindeer walking to the left',
 'ORH': 'A deep sea-teal banner, lighter teal in its upper half; one large gold crown of five round-tipped points with a small flame inside it, and below it five cream round discs in a row',
 'PAZ': 'A deep purple banner within a border of cream squares; one large cream bell hung from a gold beam, with a small gold crown on the beam',
 'PLT': 'A light sky-blue banner; one large dark-blue ring above one red longship with five small black figures standing along its deck',
 'PRL': 'A deep red banner; one large gold cross patee holding in its middle a gold brazier with a tall flame',
 'SEL': 'A moss-green banner within a thin dark-green border; one bundle of cream arrow shafts bound at the middle by a brown cord, three points up and three points down',
 'SFT': 'A deep brown banner; one large pale-green capsized longship hull with its prow curling up, and above it one pale-green eight-pointed star',
 'THN': 'A deep red banner; one large gold olive tree with a thick trunk and a wide round crown, its gold roots spreading below',
 'TOL': 'A deep blue banner; one large white stone bridge of one round arch with a white interlaced sea-dragon rising from it',
 'VRN': 'A black banner between two broad red pales; one large gold dragon-headed beacon staff with a red flame breathed from its mouth',
 'WEN': 'A deep blue banner within a green-and-yellow plaid border; one large gold water-horse in profile facing right, its mane in curling scrolls',
 'WER': "A deep green banner with gold scroll borders along the top and foot; one large gold torc bent into a U with a beast's head at each end, the heads facing each other",
 'XIS': 'A red banner with a pale sky-blue band along the top and foot bearing small sky-blue animal marks; one large sky-blue horse at a gallop carrying a small sky-blue rider',
 'ALR': 'A golden-yellow banner with a narrow gold-and-cream scalloped foot; one large blue stair of seven steps rising from the lower left to the upper right, and at its head a small blue crown of three points',
 'ANR': 'A pale celadon-cream banner within a broad border of brown interlaced knots; one large brown longbow set across the middle with a brown arrow upright on its string, and at the lower right a small rust-brown clay jar',
 'ARO': 'A deep blue banner with a thin gold foot line; across the top a pale-gold beam carrying three short pale-gold posts, and below it one large cream round-topped tomb stone carved with a gold ear of grain and a cracked line',
 'BLO': 'A deep blood-red banner with a scalloped cream edge; one large cream cloth stretched taut in a gold lashed frame and bearing one red drop, a brown knotted cord hanging from its foot',
 'BRR': 'A soot-black banner with a broad moss-green foot cut in a row of square battlements; one large lamp-yellow shuttered lantern with an orange-red shutter slit, and on its top a small lamp-yellow crown of three points',
 'BUN': 'A black banner with a thin gold-and-brown pattern along the foot; one large gold flame of five tongues',
 'DLB': "A green banner crossed by a broad cream river band from the upper left to the lower right; on it one large blue horse's head with a cream-edged mane facing left, and a cream-and-gold border at the foot",
 'DLN': 'A black banner; one large cream-white crystal crown of five faceted points edged in pale gold',
 'DOB': 'A deep green banner with a gold-and-cream fringe of small teeth along the foot; one large cream loaf of bread cut with a green slash',
 'DOL': 'A slate-grey banner; one large cream-and-gold canoe standing upright with four gold oars crossed at its sides',
 'DRA': 'A midnight-navy banner; one large open bronze arm-ring with a gap at its foot, shaded gold-brown',
 'DRN': 'A deep forest-green banner; one wide cream-bone antler crown of five tines, its two antlers crossing at the centre',
 'ERC': 'A brown-ochre banner crossed by a cream river band from the lower left to the upper right; one large blue weir-gate, a broad bar with seven pointed teeth hanging down, edged in cream',
 'ERO': 'A deep brown banner with a gold wave scroll along the foot; one large black drop-shaped mark with two curling spirals and an upright peg on its top, edged in gold',
 'GHH': 'A charcoal-black banner with a gold scroll border along the foot; one large cream rough-edged spiral of three turns',
 'GLI': 'A deep green banner set with small gold stars; one large cream running greyhound leaping to the left before a gold starburst of rays',
 'GOF': 'A deep wood-green banner inside a border of gold leaves; one large gold winged leaf rising across the middle, its wing spread',
 'HIR': 'A hill-brown banner with a broad base of dark stone-grey scales edged in gold; one great rough stone-grey capstone block held up in the middle of the field',
 'HOO': 'A deep green banner inside a thin grey border; one tall cream-grey cairn of five stacked stones, widest at the base',
 'HRA': 'A navy banner; one large cream triangle with a toothed edge rising from the foot, carrying a navy stepped stair up its face',
 'IFO': 'A steel-blue banner with fine pale rays rising from the foot; one large grey boulder with a black iron ring set in it, a twisted cream rope hanging from the ring to the foot',
 'ISD': 'A deep midnight-blue banner with a pale silver wave border along the foot; one large black hooded cloak with an empty pale-edged face opening, above a cream open book',
 'KAM': 'A black banner; one large black open palm print inside a rust-red wavy-lobed roundel wound with a gold cord',
 'KEA': 'A russet-brown banner with a cream tooth fringe along the foot; two upright cream tablets marked with wavy water lines, joined at their foot to a cream downward arrow-shaped plate',
 'KIL': 'A golden-yellow banner over a green lower part rooted with gold roots; one large grey-green stone-headed axe with a brown haft across the top, and below it on the green a pale branch with small leaves',
 'KRS': 'A cream banner; one large blue two-handled amphora with a thin gold rim line',
 'LEI': 'A steel-blue banner with a green leaf border along the foot; one large black-grey water-wheel with a crane arm and a gold hook',
 'LUV': 'A deep teal banner with a gold chain of round links along the foot; one large gold open arch broken at its crown into two halves',
 'MOA': 'A green banner set with six small cream dots; one large cream eel winding upright',
 'MSH': 'A deep purple banner with a teal tassel fringe along the foot; one large cream mushroom cap with its ribs outlined in green, ringed by small pale dots',
 'MUS': 'A deep ochre-gold banner; one large cream sack tied at the neck with a gold cord and carried in a black pack-frame',
 'NAR': 'A red banner over a deep teal-blue base with a wavy edge; one large red flaring horn-funnel standing upright with its wide mouth at the top',
 'NET': 'A black-brown banner; one large gold five-pointed pentagram inside a ring of red flames set with small gold flames',
 'NEZ': 'A red banner with a gold scalloped edge along the foot; one large gold longship with a carved prow, two oars crossed over its hull',
 'NIV': 'A deep blue banner over a cream-white mound; one large grey stone war-hammer standing upright with a twisted-cord haft',
 'OBM': 'A cream banner; one large black raven-head shape in profile facing left, with gold-edged crest plumes',
 'OLE': 'A cream banner with a thin gold foot line; one large blue-teal bird in flight with wings raised',
 'OLO': "A red banner within a thin blue border, with a broad foot of upright red and gold bars; one large gold crown of five points beaten from a pot's rim in the middle of the field",
 'ORA': 'A deep midnight-navy banner with a gold foot trim; one large cream curved war-horn bound with gold bands, its mouth to the right',
 'ORW': 'A moss-olive green banner with a black foot band; one large black ring containing a red comet with a black rock head trailing red flame',
 'PLO': 'A grey banner crossed by a blue zigzag river from the lower left to the upper right, with a thin gold chequered foot; one large black downward arrowhead outlined in red and blue',
 'PON': 'A burnt-orange banner; one large black volcano cone with gold fissures and three black smoke curls',
 'POT': 'A cream banner; one large round-bellied black boat hull edged in gold, set with a row of seven small red studs',
 'RHA': 'A pale cream banner; one large rust-red seated clay mother-figure, rounded as a fired jar, with a spiral curl on each side',
 'TES': 'A green banner with a broad gold band across the top; one large brown swallow in flight',
 'TIR': 'A golden-yellow banner with a low green hill, and a foot fringe of small green and gold teeth; one large woven basket of green and gold weave with its handle up',
 'TRO': 'A black banner with a cream scale pattern along the foot; one large cream crouching bearded troll with broad shoulders',
 'VES': 'A black banner with a row of small gold dots along the foot; three slanting red claw slashes edged in gold',
 'WOQ': 'A deep blue-teal banner with a gold foot trim; one large cream harpoon standing upright, its barbed head up and its shaft ringed',
 'YEI': 'A royal-blue banner; one large cream yeti footprint with five toes',
 'ZOL': 'A black banner; one large grey broken double ring open at its top, with a fan of fine grey rays below it',
}
# The start flag's own charge is a form the v3 spec bans for new designs (birds, hands, eyes); kept for recognition, flagged for the assets lead.
KEEP_BANNED = ['KAM', 'OBM', 'OLE', 'TES', 'HIR', 'GNW', 'HRR']

LIBRARY = {
  'aenor_lake': 'aenor_lake', 'guilds': 'aenor_lake', 'charts': 'aenor_lake', 'corsairs': 'aenor_lake', 'orran': 'aenor_lake', 'men': 'aenor_lake', 'arcanists': 'aenor_lake',
  'coast_elves': 'aenor_lake', 'forest_elves': 'aenor_lake', 'elves': 'aenor_lake', 'lumwen': 'aenor_lake', 'nyelith': 'aenor_lake', 'dark_elves': 'aenor_lake', 'mycids': 'aenor_lake', 'gnomes': 'aenor_lake',
  'vale': 'vale', 'march': 'march',
  'steppe': 'steppe', 'orcs': 'steppe', 'goblins': 'steppe', 'dwarf_goblins': 'steppe', 'caravan': 'steppe', 'noric': 'steppe', 'desert': 'steppe', 'shemaar': 'steppe', 'meqqar': 'steppe',
  'baazir': 'steppe', 'kaar': 'steppe', 'dunorar': 'steppe', 'esiroth': 'steppe', 'zhavesh': 'steppe', 'taxum': 'steppe', 'hoolshiin': 'steppe', 'ushkaal': 'steppe', 'tzurkan': 'steppe',
  'tzorrin': 'steppe', 'ulvkarn': 'steppe', 'sunhot': 'steppe', 'sunfolk': 'steppe', 'gala': 'steppe',
  'north': 'north', 'dwarves': 'north', 'rundhrem': 'north', 'koldrok': 'north', 'venkir': 'north', 'kuthar': 'north', 'trolls': 'north', 'yeti': 'north', 'selaar': 'north', 'streimai': 'north',
  'dondor': 'dondor', 'rudthel': 'dondor', 'groonar': 'dondor', 'ulazek': 'dondor',
  'gunwyn': 'gunwyn', 'chalgwyn': 'gunwyn', 'gwyrrith': 'gunwyn', 'chorwyn': 'gunwyn', 'iselwen': 'gunwyn',
  'mirolon': 'mirolon', 'nurioth': 'mirolon', 'nuurlen': 'mirolon', 'dark_orders': 'mirolon', 'devils': 'mirolon', 'demons': 'mirolon', 'rokas_people': 'mirolon', 'south_isles': 'mirolon',
  'cold': 'cold', 'tiruun': 'cold', 'suunaq': 'cold',
}
CUT_AT = re.compile(r';\s*(chosen|no entry|with the|the |because)|,\s*chosen')


def jload(p):
    return json.load(open(p, encoding='utf8'))


LAYOUTS = ['chief', 'canton', 'within', 'above', 'border', 'foot']
LAYOUT_WHY = {
    'chief': 'the sign sits in a broad pale chief over the charge',
    'canton': 'the sign sits in a square canton at the upper hoist, the charge keeping the whole field',
    'within': "the charge stands within a frame drawn from the faith's own sign",
    'above': 'the sign stands above the charge, straight on the field, with no chief line',
    'border': 'the sign repeats as a broad border pattern round the banner',
    'foot': 'the sign sits in a broad pale foot band under the charge',
}


def assign_layouts(out):
    """One layout per realm from its own arms and faith: never a chief where the arms carry one, never a border where they already have one,
    never a foot band where they have a foot; each people spread over the layouts and no layout above about a quarter of all realms."""
    feat = {}
    for t, r in out.items():
        a = (r['arms'] or '').lower()
        feat[t] = {
            'chief': bool(re.search(r'\bchief\b', a)), 'border': bool(re.search(r'border|bordure|fringe|\bedge\b', a)),
            'foot': bool(re.search(r'\b(foot|base)\b', a)), 'canton': 'canton' in a,
            'pale': bool(re.match(r'(a|an) (pale|cream|clear cream|parim|white|bone|ivory|salt|undyed|celadon)', a)),
        }
    groups = {}
    for t, r in out.items():
        groups.setdefault(r['people_lore'] or r['people_id'], []).append(t)
    glob_n = {l: 0 for l in LAYOUTS}
    order = sorted(groups, key=lambda g: (-len(groups[g]), g))
    k = 0
    for g in order:
        per = {l: 0 for l in LAYOUTS}
        for t in sorted(groups[g]):
            f = feat[t]
            ok = [l for l in LAYOUTS if not ((l == 'chief' and f['chief']) or (l == 'border' and f['border']) or (l == 'foot' and (f['foot'] or f['chief'])) or (l == 'canton' and f['canton']))]
            def key(l):
                pref = 0 if (f['pale'] and l == 'above') else 1
                return (per[l], glob_n[l], pref, (LAYOUTS.index(l) + k) % len(LAYOUTS))
            l = min(ok, key=key)
            k += 1
            per[l] += 1
            glob_n[l] += 1
            why = LAYOUT_WHY[l]
            notes = [n for n, v in (('a chief', f['chief']), ('a border', f['border']), ('a foot band', f['foot'])) if v]
            if notes:
                why += '; the arms already carry ' + ' and '.join(notes) + ', so no such layout'
            if f['pale'] and l == 'above':
                why += '; the field is already pale'
            out[t]['layout'] = l
            out[t]['layout_why'] = why
            fid = out[t]['faith_id']
            out[t]['faith_frame'], out[t]['faith_repeat'] = FRAMES.get(fid, BARE_FRAME)
    return glob_n


def main():
    rows = [r for r in csv.DictReader(open('docs/plans/ideology_redesign/form_flags_to_draw.csv', encoding='utf8')) if r['form'] == 'temple']
    roster = {}
    for f in ['roster.json', 'roster_v2_overlay.json']:
        for r in jload(W + f)['realms']:
            if r.get('tag'):
                roster[r['tag']] = r
    cu, cn = jload(W + 'cultures.json')['faiths'], jload(W + 'cultures_new.json')['faiths']
    faiths = {**cu, **cn}
    faith_file = {k: 'cultures.json' for k in cu}
    faith_file.update({k: 'cultures_new.json' for k in cn})
    ri = jload(V + 'realm_index.json')
    jobs = {}
    for f in sorted(glob.glob(V + 'jobs/g*.json')):
        for j in jload(f):
            jobs.setdefault(j['tag'], {})[j['asset']] = j
    all_jobs = [j for t in jobs.values() for j in t.values()]
    by_people, by_lib = {}, {}
    for j in all_jobs:
        if j['gov'] != 'communism':
            by_people.setdefault(j['people'], j)
            by_lib.setdefault(j['library'], j)
    lang = {p['id']: p for p in jload('docs/plans/flags_v2/production/banner_language_188.json')['peoples']}
    fams = {}
    for f in glob.glob(V + 'families_*.json'):
        for rr in jload(f)['realms']:
            fams[rr['tag']] = rr

    def parse(j):
        m = re.search(r"a realm of (.+?), (?:fallen to .+?: that power's own sign drawn in the people's manner, )?painted in the manner of (.+?)\. Reference 1", j['brief'])
        return m.group(1), m.group(2)

    out, unsettled = {}, []
    for r in rows:
        t = r['tag']
        x = roster[t]
        own = jobs.get(t, {})
        ex = next((j for j in own.values() if j['gov'] != 'communism'), None)
        arms = src = None
        if t in own:
            arms = own[t]['brief'].split('The flag: ')[1].split('. Its field is exactly')[0]
            src = 'v3 job ' + t
        if not arms and t in ARMS_MANUAL:
            arms, src = ARMS_MANUAL[t], 'read from gfx/flags/%s.tga' % t
        if not arms and t in ri and ri[t].get('device'):
            arms, src = ri[t]['device'], 'realm_index device'
        if not arms and t in fams:
            for c in fams[t]['cells']:
                if c['gov'] == fams[t]['start'] and c['arms'] != 'DRAWN':
                    arms, src = c['arms'], 'family start cell'
        if not arms:
            unsettled.append(t)
            src = 'MISSING'
        pid = ex['people'] if ex else x.get('people')
        ref = ex or by_people.get(pid) or by_lib.get(LIBRARY.get(pid, 'aenor_lake'))
        if ex:
            title, manner = parse(ex)
            name = re.search(r'flag of (.+?), a realm of', ex['brief']).group(1)
        else:
            name = x['name']
            if pid in by_people:
                title, manner = parse(by_people[pid])
            else:
                title = lang[pid]['people'] if pid in lang else pid.replace('_', ' ')
                manner = lang[pid]['period'] if pid in lang else 'medieval banners of arms'
        msrc = 'own job' if ex else ('job of the same people' if pid in by_people else ('banner_language_188' if pid in lang else 'default: medieval banners of arms'))
        if ';' in manner or ', chosen' in manner:
            manner = CUT_AT.split(manner)[0].strip()
        library = ref['library'] if ref else LIBRARY.get(pid, 'aenor_lake')
        if ex:
            refs_note = 'own v3 job %s: %s' % (ex['asset'], ex['refs_note'])
        elif pid in by_people:
            refs_note = 'job of the same people, %s (library %s): %s' % (ref['asset'], library, ref['refs_note'])
        else:
            refs_note = 'no v3 job of people %s yet; the references of the library %s, as in its first job %s: %s' % (pid, library, ref['asset'], ref['refs_note'])
        fa = x.get('faith')
        fid = fa['id'] if isinstance(fa, dict) else fa
        basis = 'realm'
        if fid in (None, 'none'):
            fb = PEOPLE_FALLBACK.get(x.get('people'))
            if fb:
                basis, fname, sign, fsrc = 'people', fb[0], fb[1], fb[2]
            else:
                basis, fname, sign, fsrc = 'none', 'no faith recorded for the realm or its people', BARE, 'tools/content/data/world/roster.json (realm %s, faith none)' % t
                unsettled.append(t + ' (faith)')
            fid = 'none'
        else:
            fname = fa['name'] if isinstance(fa, dict) else faiths[fid]['name']
            sign = FAITH_SIGNS[fid]
            fsrc = 'tools/content/data/world/%s#faiths.%s' % (faith_file[fid], fid)
        out[t] = {
            'tag': t, 'name': name, 'people_lore': x.get('people'), 'people_csv': r['people'], 'start_form': r['start_form'], 'culture': x.get('culture'),
            'people_id': pid, 'people_title': title, 'manner': manner, 'manner_source': msrc, 'library': library, 'refs_note': refs_note, 'references': ref['references'],
            'arms': arms, 'arms_source': src, 'keep_banned_charge': t in KEEP_BANNED,
            'faith_id': fid, 'faith': fname, 'faith_basis': basis, 'faith_sign': sign, 'faith_source': fsrc,
            'faith_follows': fa.get('follows') if isinstance(fa, dict) else None,
        }
    counts = assign_layouts(out)
    print('layouts', counts)
    facts = {'form': 'temple', 'about': 'Per-realm facts for the Temple flags (docs/plans/ideology_redesign/flag_briefs.md). Built by gen_temple_facts.py; read by build_form_jobs.py.',
             'layouts': LAYOUT_WHY, 'faith_signs': FAITH_SIGNS, 'bare_sign': BARE, 'realms': out}
    with open(V + 'jobs/forms_temple_facts.json', 'w', encoding='utf8', newline='\n') as f:
        json.dump(facts, f, indent=1, ensure_ascii=False)
        f.write('\n')
    print(len(out), 'realms; unsettled:', unsettled)


main()
