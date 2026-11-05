# Strategic geography of Aoaz (K88, map rebuild step M4b)

Proposal of 5 November 2026 (plan-only planner, reviewed by the lead), for the owner's decisions below. Coordinates are in the model frame (`tools/content/data/geography/aoaz.repaired.json`, x east, y south, 0 to 1) and are re-anchored to the drawn shapes after M2.

## Today

No state is impassable; the only barriers are five impassable adjacency rows labelled the Great Wall of Aenor; every sampled point on the Wall crest, Lunhrim and the Kingson ring is plains. 28% of state-border samples are straight (limit 25%). Vanilla makes deserts and jungles impassable states (21, each with `force_link_ownership_to`) and the Himalayas impassable adjacency rows.

## Rules

- R1. A height-class-5 ridge that separates realms gets an impassable core; class 4 stays passable mountain, class 3 hills. Also impassable: the deep dune sea, the Ashen Waste, the edge walls.
- R2. Wide cores become impassable states (no victory points, building slots or ports); a thin ridge between two owned valleys uses impassable rows.
- R3. A pass is a passable corridor 1 to 3 provinces wide in its own state, with a fort on the holder's side (land-fort scale: great gate 8, gate 6, watch post 4, beacon 2), never a capital.
- R4. No realm is sealed by accident: every realm keeps a passable capital state and a land link or a strait of 60 px or less. Small peoples live in passable valleys below impassable crests.

## Impassable land

The Great Wall of Aenor (Organ Cape to the south coast, core 60 to 90 px wide, the Kingson Vale passable inside its ring); the Magic Mountains and Tirikraniel; the Nolorim crags; the Hirolon ring (its south raised to class 5, a new northern closure); the Goldoroth Mountains; the crest of the Darkness (Dondor against Goldoroth); the Neridor Mountains (Cold Lands against West Lands); the Cold Mountains arc; the Yeldenne Heights and Ormolak Mountains round Mp'E and Glo; the Icy Mountains crest; the edge walls; the Ashen Waste of the Dead Lands (Umbravel keeps the Furviatlon coast and the black islands); the Demonic and Nether Mountains; the Abyss rim (its floor passable for Roka's folk); the Herrodon crest; the Smoking Teeth and Pego Mountains (a caldera for the devil of Ergos); the Melty crest (a pocket for the glacier giants); the Hardtmuth chain; the Sun Desert's dune sea. Left passable on purpose: the West and North Lands ranges, the Sun and Sukro Mountains, the Woqood Spires, the Lozo Heights, the Reeto Heights, the Drak Mountains, the Zilin Hills, the Cursed Lands badlands, the Noris Desert, the Cold Lands snowfields.

## Passes and gates

| Pass | Crosses | Holder | Fort |
| --- | --- | --- | --- |
| Great River Gorge | Gigantic Mountains | Kingson | 6 |
| Kingson Pass | the Wall | Kingson (west), Magical Forest (east) | 8 / 6 |
| Organ Coast Road | Organ Mountains | Bloody Forest | 4 |
| Lunhrim Notch | Lunhrim | Kunhrim | closed to armies (question 1) |
| South Pass (with Nolorim West) | Giant Mountains, Nolorim | Klungori Guard, Nolorim | 6 / 6 |
| Nolorim East Pass | Nolorim crags | Nolorim | 4 |
| Mirolon Passes | Mirolon neck | Mirolon | 8 |
| Hilorn Gap (new) | Hirolon ring, south | Hirolon | 6 |
| Ormolak Pass | Ormolak Mountains | Melkgard | 4 |
| Neridor Gap and the Neck Road | Neridor Mountains | Horidor | 6 |
| Dark Gate | Goldoroth Mountains | Dark Gate | 8 |
| Dondor Pass, Path of Dark | the Darkness | Dondor, Dun | 4, 2 |
| Fog Gap | Fog and Eye ridge | Buldor | 6 |
| Hardtmuth Pass | Hardtmuth chain | Miaed | 6 |
| Noris Gap | Noris Rise | Noris | 4 |
| Melty Pass | Melty Mountains | glacier giants | 2 |
| Cinder Gate | Mount Nether | Nether | 6 |
| Filion Stair (new) | Herrodon crest | Herrodon | 4 |
| Ergos Throat (new) | Smoking Teeth | devil of Ergos | 2 |
| Burning Gate (new) | Nether Mountains | Puvulan | 8 |

Straits kept: the Narrow Strait (48 px), the Coldor Channel, the Corogon Narrows, the Nether Sound. To narrow to 60 px or less: the Southern and Northern Dark Straits, the Rift Narrows. Re-landed: the Inner Sea crossing on the Selen shore. Dropped: the Leren Mouth. Sea only: Mirolon Sound.

## Realms

| Great realm | Ways in | Choke points | Defensive line | Weak side |
| --- | --- | --- | --- | --- |
| Aenor | Crown Ocean, Narrow Strait, Southern Dark Strait, South Pass, Kingson | Kingson, South Pass, Selen beaches | Wall east, Hirolon ring west, Great Lake centre | the open south and the Vale's west shore |
| Magical Forest | Kingson Pass, Rift Narrows, Lake Lozo road, Filion Stair | Kingson Pass east fort, the Narrows | Elwen River, deep forest | Lyrion on the Kingson road; the rift shore |
| Worshipdom | three valley mouths of the Zilin ring | Nolorim East Pass, Lake of Mirolon | Zilin Hills | on Velkhar's road |
| Puvulan | sea only through the Tempest Reach | Burning Gate | storm belt, then the plateau | the Mirolon Sound coast |
| Umbravel | sea only across the Kusmeel | Furviatlon | Ashen Waste behind it | its one coastal belt |
| Lerendor | Narrow Strait, Dark Strait or the Deelor stepping stones, landings | Sonargur, R'en | sea control; Dolpar's ring as a citadel | its capital on the strait |
| Coldor | Neridor Gap, Coldor Channel ice, west coast, Melkgard over the Fandan | Neridor Gap, Fandan fords | Fandan River | the long west coast and the ice plain |
| Buldor | Fog Gap, Kulolo valley, the Kradlon and Corogon coast | Fog Gap, Toples | Fog and Eye ridge with dwarf ranges on both flanks | the open Kulolo valley |
| Noris | Salt Road, Lake Road, rift and Woqood coasts | Noris Gap, Hot Lake shore | Noris Rise and the Flaming Forests, Fosoco River | open desert south-west |
| Gala | sea only (Sea of Gods) | Sodoli harbour | the Lands of Light | a capital on the shore |

Campaign routes: Velkhar's march north (by sea to Nan's coast, the Mirolon Passes, the Zilin marches, then the South Pass to Parim or east past Lake Lozo: three gates before the open south); the Western Crossing (Aenor Isle, the Inner Sea, the Selen shore; Hirolon's cliffs deny the short coast); Lerendor over the Narrow Strait (the Organ Coast Road outflanks the Wall); the eastern coalition over the Rift Narrows (stopped at the Kingson Pass); Zol's dead by sea to the Lost Lands and the Dwarc coast; the caravan wars for the Hot Lake basin and the Noris Gap; Goldoroth through the Dark Gate; the road to Glo through Minnolomak.

Pockets for small realms: rings and valleys (Kingson, Hirolon and Tirlan, Mp'E, Ghaahu, Austklev, Dobbum), mountain faces and caves (Kunhrim, Burrikkrit, Glimkit, Burnikit, Hoorunoron), volcano, glacier and chasm (Ergos, the glacier giants, the Abyss folk, the sand golems), new (ice trolls in the Icy Mountains' glacier valleys; a ghost realm of drowned Filion in the Lost Lands, proposed).

## Borders

Realm borders follow: the Wall crest (Aenor and the Magical Lands), the Grano (Aenor and Hirolon), the Gigantic Mountains (Aenor and Kingson), the Darkness (Dondor and Goldoroth), the Goldoroth Mountains (Goldoroth and Bordon), the Fandan and Ormolak (Coldor and Melkgard), the Neridor Mountains (Cold and West Lands), the Grey River (Gunwyn and Girdon), the Fog and Eye ridge (Girdon and Buldor), the Mirolon neck, the Noris Rise (Noris and Stabilo), the Hardtmuth chain (Miaed and Alerhia), the Teeth's north foot (South and East Lands), Andos Water (Herrodon and Andos Enda). Today's borders that cross a range and must move: Burrikkrit at the Kingson Pass, the Bloody Forest over the Organ crest, the Worshipdom strip along the Wall's east foot, Kunhrim and Dunelaeth on Lunhrim's crest, Yavieth west of the crest, Herez on the Mirolon neck, Hirolon's flat border, Alerhia on the Hardtmuth crest, Noris through the Smoking Teeth, Worlond on the Neridor Gap.

## Data and tool work

Tool (ZR-28, with ZR-27): impassable states or rows per barrier, impassable areas, pass corridors with holder and fort, realm seeds never growing across a barrier, reachability, a 60 px strait cap. Model data: an `impassable` flag on the ranges above; the Hirolon ring split, raised and closed; new `range_hirolon_north`; passes with `holder`, `fort`, `corridorProvinces`, `armies`; new passes Hilorn Gap, Filion Stair, Ergos Throat, Burning Gate; `pass_mirolon` re-anchored, `pass_nolorim_west` merged into the South Pass; polygons `desert_sun_erg` and `waste_ashen`; the strait changes. Docs: `05_geography_model.md` sections 3, 6 and 8; `02_key_sites.md` (forts at the gates, not on every wall province); `docs/lore/regions/hirolon.md` (its two openings are superseded by K88).

## Owner decisions

Answered 5 November 2026 (K89):

1. Wall passes: Kingson Pass, South Pass and the Organ Coast Road for armies; the Lunhrim Notch closed to armies (events and decisions only).
2. Hirolon is landlocked: no coast at all; the southern pass of its ring is the only way in. The plan's coastal reading (cliffs, the Novez and Safeton strip) is withdrawn; the ring closes fully except the Hilorn Gap.
3. The drawn 'Hiloron Mountains' are Hirolon's ring.
4. Dead Lands: the inner Ashen Waste impassable; Umbravel keeps the Furviatlon coast and the black islands.
5. Sun Desert: the dune sea impassable except the Sand Road oases and the coast road.
6. Mirolon Sound stays sea; Velkhar crosses by ships and by demonic rituals, portals and an underground hell: a supernatural invasion route to design (for example decisions that open a hell-portal and move forces across, at a cost and with warning signs for the defenders).
7. The black islands are uninhabited and kill whoever lands there (the land itself withers them: heavy attrition or a lethal state modifier); Šodolôrō keeps a few idle undead; Zol's main forces are stationed in the north of the Middle Lands and Magical Lands continent, which the order of battle and the campaign routes must reflect.
