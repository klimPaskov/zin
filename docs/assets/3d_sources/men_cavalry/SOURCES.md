# zin_men_cavalry: sources for the 3D unit (22 November 2026)

The HOI4 coordinator's 3D lane asked for ZIN's light cavalry as three 3D sources: the horse, the rider dismounted, and his lance.
This file says what ZIN already states about the unit and its men, what real cavalry of the matching age wore and rode, and the design that follows.
The real sources are studied for design only; none is passed to the image generator.

## What ZIN says

- **The unit** (`common/units/zin_men.txt`, `tools/content/data/warfare_units.json`):
  - `zin_men_cavalry`, "Cavalry", a mobile front-line cavalry unit of men.
  - Its description: "Riders with lance and sword on strong horses. They strike the flank and run down the broken."
  - It needs mounts and arms, not armour; the mailed riders on war horses are a separate unit, `zin_men_knights`.
- **ZIN's 2D art for it:**
  - The division counter (`gfx/interface/counters/divisions_large/zin/zin_men_cavalry.dds`) shows a horse's head beside a spear with a leaf-shaped head.
  - The light-horse technology (`zin_tech_light_horse.dds`) shows a cloaked, helmeted rider on a slim galloping horse.
  - The riding-horse technology (`zin_tech_riding_horses.dds`) shows a light grey horse with a plain saddle and bridle.
  - The horse-archery icon shows a light rider in a soft cap on a slim horse.
- **The men:** `docs/specs/08_art_and_assets/07_peoples_appearance.md` gives a 1.8 m scale, features by region and not one default face, individual hair, beard, dress and wear. It rules out a perfect model face and an idealised, unblemished one.
- **The age:** `docs/world/FRAME.md` places the Middle Lands in a "late medieval" age "without powder" ("German and Burgundian lands"), and states that nobody has gunpowder.
  - So the rider belongs to the later fifteenth century, with no firearm and no plate harness.

## What real light horsemen of that age wore and rode

- **The coustillier of the French and Burgundian ordinance companies** is the closest match: the mounted swordsman who rode beside each man-at-arms. The Burgundian ordinances of 1468 to 1473 set out his kit.
  - The 1446 French coustillier had a helmet, leg armour, a haubergeon (a short mail shirt), a jack or a brigandine, a dagger, a sword, and a demi-lance or a voulge; the Burgundian kit of 1473 was almost the same.
  - His horse had to be worth at least 30 écus, a serviceable light horse, not a destrier.
  - Sources: [Coutilier (Wikipedia)](https://en.wikipedia.org/wiki/Coutilier); [Renaissance Armies: The Burgundian Army (myArmoury)](https://myarmoury.com/feature_armies_burg.php); [Lance fournie (Wikipedia)](https://www.wikipedia.com/wiki/Lance_fournie); [The Ordonnances of Charles the Bold (wolfeargent.com)](https://wolfeargent.com/ordonnances.htm).
- **The sallet** had replaced the bascinet as the common helmet by the middle of the century. The ordinance archers wore a brigandine over a padded jacket, with a sallet ([15th century soldier fighting equipment (Cunnan)](https://cunnan.lochac.sca.org/index.php/15th_century_soldier_fighting_equipment)).
- **What a light horse does not carry:** the Metropolitan Museum's essay on horse armour lists the full defence of a heavy horse as shaffron, crinet, peytral, flanchards and crupper of plate and leather, and describes war saddles faced with steel.
  - A light lancer's horse has none of these: plain tack only ([Horse Armor in Europe (The Met)](https://www.metmuseum.org/essays/horse-armor-in-europe); [The Armored Horse in Europe, 1480–1620 (The Met)](https://www.metmuseum.org/exhibitions/listings/2005/armored-horse)).
- **Limits of this research:**
  - The searches found no detailed source on light-cavalry tack itself (saddle tree, bit, breast strap).
  - The tack below follows the ordinary riding and war tack of the age as the sources above imply it, and is a design choice, not a cited fact.

## The design

- **The horse:** a light warhorse of the courser or rouncey kind, lean and long-legged, about 15 hands, not a heavy destrier. It is a dapple grey, as ZIN's riding-horse and light-horse art show.
  - Its tack: a plain leather bridle with a curb bit and reins, a deep saddle with a moderate pommel and cantle of leather over wood (no steel facing), a plain wool saddle cloth, a girth, a breast strap and a crupper strap, and iron stirrups.
  - **Barding:** light only, as the coordinator's spec asks for a lancer's light horse.
    - ZIN's icons for the light horse show none: the light-horse and riding-horse art have a plain saddle, cloth, bridle and breast strap; the barded horse is the war horse of the knights.
    - So the barding is a shaped peytral of boiled leather over the chest and a few leather straps over the crest of the neck.
    - No plate, no head armour, no caparison over the legs, no heraldry and no decoration that would mark one realm.
- **The rider:** a man of the Middle Lands with a plain western face and an individual one: weathered, a short beard or stubble, not idealised.
  - He wears an open sallet with a short tail, a mail collar, a brigandine (riveted plates under dark cloth) over a padded jack, and short mail sleeves at the shoulders.
  - Below: leather riding gloves, tall leather riding boots with simple steel knee guards, and a belt with a pouch.
  - No sword, no dagger and no lance: the weapon is its own model (the coordinator's rule), and the unit's sword is left for the route to add or leave out.
- **The lance:** a light lancer's demi-lance about 3 metres long: a plain ash shaft, a leather-bound grip, and a leaf-shaped steel head on a socket with two langets, as ZIN's counter draws it. No vamplate (that guard belongs to the heavy lance), no pennon.
- **All three:** the same 3D spec as the goblin: a plain flat light grey ground, the hand-sculpted and hand-painted maquette finish, one subject per picture, nothing cropped.

## The coordinator's spec (22 November 2026)

- **Separate pictures:** the horse is rigged by a quadruped rig and the rider by a humanoid rig, then seated in Blender.
- **Horse:** riderless, in full tack and the light barding above, the stirrups hanging free, in a three-quarter side view, standing square.
  - All four hooves flat and clearly apart, open space between the fore and hind legs, both legs of each pair visible.
  - The tail clear of the hind legs; head up, ears standing, the neck clear of the chest.
  - No ground plane, shadow or base.
  - An earlier full side view (v1, drawn before this spec) is not used.
  - v2's saddle read as a modern western or English saddle (the lead's review); v3 keeps v2's horse, pose and tack and has a late-medieval war saddle of about 1470 on a wooden tree: a raised pommel arch, a high curved cantle round the seat, short side boards, iron stirrups on straight leathers.
- **Rider:** weapon-free, front view, feet visible, arms about 30 degrees out with the ground showing between arm and torso, both hands open and empty, nothing blocking an arm.
- **Lance:** alone, full length, side view, straight. It has no pennon, because ZIN's counter draws the spear bare.

