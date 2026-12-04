// Bulk asset redraw (owner answers 151, 169 and 182): the subject rules every picture subject is held to, shared by the lanes'
// batch lint (batch.mjs) and the lint over the shipped art's provenance prompts (shipped_lint.mjs).
export const MAX_SUBJECT = 260;
export const BANNED = [
  // "a letter" (a sealed message) is an object, not writing; "letters", "lettering" and the rest ask for script.
  [/\b(text|letters|lettering|words?|writing|written|inscriptions?|runes?|numbers?|numerals?|label|sign reading|tally marks|tally of marks)\b/i, 'asks for writing'],
  [/\bcross(es|ed)?\b/i, 'asks for a cross'],
  [/\b(lord of the rings|tolkien|gondor|rohan|mordor|sauron|elrond|white tree|one ring)\b/i, 'names another world'],
  // A lone eye as the subject reads as another world's flaming eye (b022: "Sea-Sight", an orange slit-pupilled eye on a cord).
  [/\b(an?|the|one) ([\w'-]+ ){0,3}eyes?\b|\bslit[- ]pupil\w*|\ball-seeing\b/i, 'makes a lone eye the subject, which reads as another world\'s emblem'],
  // Real-world emblems the reviews met (b008's fleur-de-lis and triquetra, b012's pilgrim scallop shell).
  [/\b(scallop|cockle shell|fleur[- ]de[- ]lis|triquetra|triskel(e|ion)|triple spirals?|ankh|pentagram|hexagram|star of david|crescent and star|yin[- ]yang|greek temple|pagoda)\b/i, 'names a real-world emblem or style'],
  [/\b(guns?|gun ?decks?|gunports?|gunners?|muskets?|musketeers?|rifles?|riflemen|cannons?|cannonballs?|pistols?|gunpowder|powder kegs?|arquebus(es)?|blunderbuss(es)?|bombards?|culverins?|handgonnes?)\b|\b\w+-shot\b|\b(round|cinder|stone|iron|grape|lead|chain) shot\b/i, 'names a firearm or its shot'],
  // A ram, log, beam or barrel on wheels reads as a cannon on its carriage (b011: two rams on carts drawn as guns). A ram is
  // shown roofed, as a covered ram-house with a carved ram's head, or carried by its crew.
  [/\b(rams?|battering|logs?|beams?|barrels?|tubes?)\b[^.;]{0,40}\b(wheels?|wheeled|carts?|carriages?|wagons?)\b|\b(wheels?|wheeled|carts?|carriages?|wagons?)\b[^.;]{0,40}\b(rams?|battering|logs?|beams?|barrels?|tubes?)\b/i, 'puts a ram, log or barrel on wheels, which reads as a cannon (show a roofed ram-house or a carried ram)'],
  // A capped case or a rolled tube reads as a spyglass or a gun barrel at the game's size (b023: a brass-capped chart case, a dark
  // rolled chart). Charts are shown open, folded flat or as a loose roll of pale vellum.
  [/\b(chart[- ]cases?|map[- ]cases?|scroll[- ]cases?|document cases?|tubes?|cylinders?)\b/i, 'names a capped case or tube, which reads as a spyglass or gun barrel'],
  // A sword cut, carved or set into a stone or slab reads as a grave cross (b034: "a memorial stone with a sword cut into its
  // face" was drawn as a cross on a headstone).
  // A sword driven point-down into a stone reads as a cross too (b038: "a broad sword driven point-down into a harbour-stone").
  [/\b(swords?|blades?)\b[^.;]{0,25}\b(cut|carved|set|graven|engraved|driven|thrust|planted|stuck|sunk|point-down)\b[^.;]{0,25}\b(stones?|slabs?|rocks?|face|ground|earth)\b|\b(memorial|grave)[- ]?(stones?|markers?|posts?)\b|\bgravestones?\b|\bheadstones?\b/i, 'puts a sword on or into a stone or names a memorial stone or grave-marker, which reads as a grave cross'],
  // A bare shell is drawn as the scallop, a real-world pilgrim emblem (b038: "a polished shell", "tied with a shell cord"); a
  // subject names a spiral conch, a whelk or another kind.
  [/\b(?<!(conch|whelk|spiral|snail|egg|turtle|tortoise|nut|crab|oyster|mussel|sea-snail)[- ])shells?\b(?![- ]horns?)/i, 'names a bare shell, which is drawn as the scallop (name a spiral conch or a whelk)'],
  // A bare "lamp" outside the east lands is drawn as a genie's oil lamp; the subject names the kind (cage-lantern, horn
  // lantern, brazier, candle). Checked with the realm in batch.mjs (OIL_LAMP); here only the genie words.
  [/\b(genie|aladdin|magic lamp)\b/i, 'names a genie lamp, a real-world tale\'s emblem'],
  // A shaft with metal-capped ends reads as a gun barrel (b029: "a great oak tiller with bronze-capped ends, set in a stone
  // rudder-socket" was drawn as a cannon on a block).
  [/\b(bronze|brass|iron|metal|silver|gold|copper)[- ]capped\b/i, 'puts a metal cap on a shaft, which reads as a gun barrel'],
  // A sounding-weight is drawn as a brass cone (a spyglass) or a bell (b029: The Chart-Masters, The League's Oldest Charts).
  [/\bsounding[- ]?(leads?|weights?|plummets?)\b|\blead[- ]weights?\b|\bplumb(-?bobs?|[- ]lines?|[- ]weights?)?\b|\bplummets?\b/i, 'names a sounding-weight, which is drawn as a brass cone that reads as a spyglass, or as a bell'],
  // A ring of small like tokens reads as the European flag (b029: a ring of carved leaf-tokens on a blue door).
  [/\b(ring|circle|wreath) of (\w+[- ]){0,3}(stars?|tokens?|discs?|rosettes?|studs?|coins?)\b/i, 'sets a ring of small tokens, which reads as a real flag of stars'],
  // A fist reads as a political emblem, and a lone hand is drawn as a plain human hand whatever the realm's people (b029: a raised
  // fist gripping a knotted cord; a horn "held in one hand" for an elven realm). The object stands on its own; a whole figure holding
  // something ("in his hand") is not a lone hand.
  [/\b(fists?|clenched)\b|\b(in|by|from) (one|a|an)( \w+)? hand\b|\b(a|an|one)( [\w-]+)? hands? (holding|gripping|clutching|raising|lifting)\b|\b(open|outstretched|upturned|cupped|his|her|their|\w+'s|its|one|an?) palms?\b(?![- ](trees?|fronds?|leaf|leaves|wine|oil|fibre|thatch|ribs?|mats?))|\bheld out on\b|\bin (his|her|their|\w+'s) palm\b/i, 'shows a fist or a lone hand, which reads as a political emblem or a plain human hand; show the object on its own'],
  // Real-world emblems and modern things the b030 review met: a bundle of sticks bound tight is the fasces; a red cap is the
  // liberty cap; a thing "struck through" is a modern prohibition sign; a guild or mason's mark is drawn as a rune or a masonic
  // sign; a diver's cap is drawn as a brass diving helmet; a brass horn lying down reads as a trumpet or a gun.
  [/\b(bundle|sheaf|faggot) of ([\w-]+ ){0,3}(sticks|rods|staves|switches|canes|wands|twigs)\b/i, 'binds a bundle of rods, which reads as the fasces'],
  [/\bred\b[^.;,]{0,25}\b(caps?|bonnets?)\b|\b(liberty|phrygian) caps?\b/i, 'names a red cap, which reads as the liberty cap'],
  [/\b(struck|crossed|slashed|scored) (through|out)\b/i, 'strikes a thing through, which reads as a modern prohibition sign'],
  [/\b(guild|mason'?s|maker'?s|merchant'?s|house|clan) marks?\b/i, 'asks for a carved mark, which is drawn as a rune or a masonic sign'],
  [/\bdiv(er|ing)'?s?\b[^.;]{0,20}\b(helms?|helmets?|caps?|hoods?|suits?|bells?)\b/i, 'names diving gear, which is drawn as a modern brass diving helmet'],
  [/\b(brass|bronze|iron|metal|silver|gold) (war-?)?horns?\b/i, 'names a metal horn, which is drawn as a trumpet or a gun barrel (name an ox-horn or a curled war-horn)'],
  // A hall of columns is drawn as a Greek temple front, and on a coin as the modern bank sign (b035: Eekedor's exchange-hall and
  // mint).
  [/\b(halls?|houses?|fronts?|temples?|courts?) of (\w+ )?(columns|pillars)\b|\bcolonnade[sd]?\b|\bporticos?\b|\bpillared (halls?|fronts?|porch(es)?)\b/i, 'names a hall of columns, which is drawn as a Greek temple front or the bank sign'],
  // "Lamplight" is drawn as a glass-globe oil lamp on the table (b019: Master Aldovan's reading room, twice); a scene names
  // candlelight or firelight.
  [/\blamp-?lights?\b/i, 'asks for lamplight, which is drawn as a glass-globe oil lamp (name candlelight or firelight)'],
  // A board, sign or strip on an upright post makes a cross (b035 Dreson's signpost, b051 Chalgwyn's grove posts).
  [/\b(boards?|strips?|signs?|planks?|plaques?|tablets?)\b[^.;]{0,40}\b(nailed|hung|fixed|mounted|tied)\b[^.;]{0,15}\b(posts?|poles?|stakes?|beams?|timbers?|gallows)\b|\bsign-?posts?\b/i, 'puts a board or sign on an upright post, which reads as a cross'],
  // Modern things the b047 review met: an oilskin came back as a yellow sou'wester, a call-bell as a hotel desk bell, and a
  // steering-oar as a ship's spoked wheel.
  [/\b(oilskins?|sou'?westers?|call-?bells?|desk[- ]bells?|ship'?s wheels?|steering[- ]wheels?|helm[- ]wheels?)\b/i, 'names a modern thing (an oilskin, a desk bell or a ship\'s wheel)'],
  // Two round-topped tablets side by side are the tablets of the Law, and a toll-bar is drawn as a red-and-white road barrier
  // (b052, the Cold Lands).
  [/\b(two|twin|a pair of|paired) ([\w-]+ ){0,2}(tablets?|slabs?)\b|\btoll[- ]?(bars?|barriers?|booms?|gates?)\b|\bbarrier[- ]poles?\b/i, 'names twin tablets or a toll-bar (drawn as the tablets of the Law or a modern road barrier)'],
  // A hammer with a square, a sickle or compasses reads as the hammer and sickle or the masonic sign (b037, Masons of Tor Luni).
  [/\bhammers?\b[^.;]{0,40}\b(squares?|sickles?|compass(es)?)\b|\b(squares?|sickles?|compass(es)?)\b[^.;]{0,40}\bhammers?\b/i, 'sets a hammer with a square, sickle or compasses (the hammer and sickle or the masonic sign)'],
  // A skull is barred on badges and ideas by the pack ("a skull emblem"); b044 asked for "a skull on a basalt altar".
  // The dead's own skeleton soldiers stay; a skull set out as the object does not.
  [/\b(an?|the|one|single|great|horned|crowned|carved) ([\w-]+ )?skulls?\b|\bskulls? (on|upon|atop|set|mounted|piled|stacked)\b/i, 'names a skull as the object, which a badge or an idea never shows'],
  // A harp is the Irish emblem when it stands alone on a badge (b039: two singers' harps); the pack bans it too.
  [/\bharps?\b/i, 'names a harp, a real-world national emblem on a badge'],
  // The b043 to b060 reviews of 23 November 2026. A brimmed hat as the object came back as a cowboy hat; a plate nailed to a
  // gate-post as a gallows board; a sign cut into a stone's face as a letter T; a beam barring a pass, a catapult and ox collars as
  // a cannon barrel, a cannon and handcuffs. These hold only at badge size (an event scene shows a hat on a head or a catapult in a
  // siege well), so events skip them (batch.mjs).
  [/\b(leather|wide[- ]?brimmed|brimmed|sun|felt|straw|broad) hats?\b/i, 'names a brimmed hat as the object, which is drawn as a cowboy hat at badge size'],
  [/\b(cut|carved|graven|engraved|chiselled) (into|in) (its|the|a) (face|stone|wall|rock|lintel|door|gate|post)\b/i, 'cuts a sign into a stone or wall, which is drawn as a letter at badge size'],
  [/\bbarred with (an? )?([\w-]+ )?(beams?|logs?|trunks?|timbers?)\b|\b(beams?|logs?|trunks?)\b[^.;]{0,15}\b(across|barring)\b/i, 'lays a beam or log across, which reads as a cannon barrel at badge size'],
  [/\b(catapults?|ballistas?|bolt-?throwers?|scorpions?|mangonels?|onagers?)\b/i, 'names a war engine with a throwing arm or bow, which reads as a cannon at badge size (a trebuchet stays)'],
  [/\b(ox(en)?'?s?'?|draught|horse) collars?\b|\byoke of [\w']+ collars\b/i, 'names ox or horse collars, which are drawn as handcuffs at badge size'],
  // The second review round of 23 November 2026: a waystone "cut with a road-mark" came back with an S, "a hand pruning" as a lone
  // hand, a company badge "shaped like a hammer on a thong" as a tau cross, and a sail rolled on a quay block as a cannon.
  [/\b(cut|carved|graven|engraved|chiselled|marked|stamped|branded|burned) with (an? |its )?([\w-]+ )?(mark|sign|symbol|glyph|sigil|bar|line|stroke|notch)(es|s)?\b/i, 'carves a mark or sign into a thing, which is drawn as a letter at badge size'],
  [/\b(a|an|one)( [\w-]+)? hands? [a-z]+ing\b/i, 'shows a lone hand at work, which is drawn as a plain human hand at badge size; show the tool or its work on its own'],
  [/\bhammers?\b[^.;]{0,30}\b(thong|cord|pendant|amulet|necklace)\b|\b(shaped like|in the shape of) an? ([\w-]+ )?hammer\b/i, 'hangs a hammer-shaped token on a cord, which reads as a tau cross or Thor\'s hammer at badge size'],
  [/\brolled\b[^.;]{0,30}\b(on|upon|across) (an? |the )?([\w-]+ ){0,2}(blocks?|plinths?|stands?|trestles?|cradles?)\b/i, 'lays a rolled thing on a block or stand, which reads as a cannon on its mount at badge size'],
  // The fourth review round: a club-head set on a stone base came back as a cannon on its mount, a "fan-shaped" chair back as a
  // scallop, a long iron bench as a park bench, and a lamp on a driftwood pole as a lamp hung from a gallows arm.
  [/\b(clubs?|club-heads?|logs?|bars?|barrels?|tubes?|rollers?|rams?|ram-heads?|battering[- ]heads?)\b[^.;]{0,25}\b((set|laid|mounted|resting|lying) )?(on|upon|across) (an? |the |two )?([\w-]+ )?(bases?|plinths?|stands?|blocks?|pedestals?|brackets?|trestles?)\b/i, 'sets a club, log or bar on a base or brackets, which reads as a cannon on its mount at badge size'],
  [/\bfan[- ](shaped|backed|like)\b|\bshaped like a fan\b/i, 'asks for a fan shape, which is drawn as a scallop shell'],
  [/\b(iron|metal|cast-iron|wrought-iron) bench(es)?\b/i, 'names an iron bench, which is drawn as a modern park bench'],
  [/\b(lamp|lantern|brazier)\b[^.;]{0,12}\b(on|from) (an? |the )?([\w-]+ )?(poles?|beams?|gibbets?)\b/i, 'hangs a lamp from a pole or beam, which reads as a gallows at badge size'],
  // The sixth review round: "cove-marks cut into a harbour-stone" came back as runes, "a hanging rope on a hall beam" as a noose,
  // "a sceptre held in a gauntlet" as a fist, "seven iron pegs in a ring" as a ring of
  // stars, battering rams as cannons (on the ground or on trestles), and a bowl of water on a pillar as a church font.
  [/\b(marks?|signs?|symbols?|glyphs?|sigils?|emblems?)\b[^.;]{0,12}\b(cut|carved|graven|scratched|incised) (into|in|on)\b/i, 'cuts marks or signs into a thing, which are drawn as letters or runes at badge size'],
  [/\bnooses?\b|\b(hanging|hung) ropes?\b|\bropes?\b[^.;]{0,15}\b(hung|hanging|slung) (from|on|over) (an? |the )?([\w-]+ )?(beams?|branch(es)?|gibbets?)\b/i, 'hangs a rope from a beam, which reads as a gallows noose at badge size'],
  [/\bheld in (an? |the )?([\w-]+ )?(gauntlets?|gloves?|fists?)\b|\bgauntlet(ed)? (fists?|hands?)\b/i, 'puts a thing in a gauntlet or glove, which is drawn as a fist at badge size'],
  [/\b(studs?|pegs?|nails?|tokens?|coins?|stars?|rivets?)\b[^.;]{0,10}\bin an? (ring|circle)\b/i, 'sets studs or tokens in a ring, which reads as a real flag of stars'],
  [/\bbattering[- ]?rams?\b|\bram-?heads?\b/i, 'names a battering ram, which is drawn as a cannon at badge size (name a roofed ram-house or a siege ladder)'],
  [/\b(bowls?|basins?|fonts?) of (holy |still |clear )?water\b[^.;]{0,40}\b(pillars?|plinths?|pedestals?|altars?)\b|\b(pillars?|plinths?|pedestals?)\b[^.;]{0,40}\b(bowls?|basins?) of water\b/i, 'sets a bowl of water on a pillar, which reads as a church font at badge size'],
  // The seventh review round (b054 to b064, 23 November 2026): 31 held badges whose subjects no rule caught.
  [/\bbells?\b[^.;]{0,25}\b(hung|hanging|on|from)\b[^.;]{0,15}\b(posts?|beams?|brackets?|gibbets?)\b/i, 'hangs a bell from a post or beam, which reads as a gallows at badge size (set the bell on the ground or in a stone arch)'],
  [/\b(short )?cut lines\b|\b(rows?|lines?) of (short )?(cuts|lines|strokes|notches|scratches)\b|\bnotch-?cut\b|\bcairn-?lines?\b|\bnotched\b|\btall(y|ies)\b|\btally-?(boards?|sticks?|marks?)\b/i, 'asks for rows of cut lines, notches or tallies, which read as tally marks or writing at badge size'],
  [/\b(iron[- ]banded|banded with iron|bound with iron( bands)?)\b[^.;]{0,15}\b(shields?|charters?|scrolls?|rolls?|logs?)\b|\b(shields?|charters?|scrolls?|rolls?|logs?)\b[^.;]{0,20}\b(iron[- ]banded|banded with iron|bound with iron)\b/i, 'bands a shield or a roll with iron, which reads as a cross or a cannon barrel at badge size'],
  [/\bblessing-?cloths?\b|\bbread\b[^.;]{0,30}\b(blessing|blessed|priest'?s?)\b|\b(blessing|blessed|priest'?s?)\b[^.;]{0,30}\bbread\b/i, 'sets bread with a priest or a blessing, which reads as the communion'],
  // b113: "bread loaves beside a bowl of salt on a quay bench" came back in a white niche under a lamp, an altar, for a priests' focus.
  [/\b(bread|loaves)\b[^.;]{0,40}\bsalt\b|\bsalt\b[^.;]{0,40}\b(bread|loaves)\b/i, 'sets bread beside salt, which the model draws as an offering on an altar'],
  // b114: "a bronze ward-bowl on a stone ledge, a fold of grey cloth beside it" came back as an altar; "a held figure at a narrow
  // window of a pale stone hall" as a monk's statue at a chapel lancet; "a scar-post scarred with deep gouges" as tally marks.
  [/\b(bowls?|basins?|cups?)\b[^.;]{0,50}\b(cloths?|linens?|napkins?)\b|\b(cloths?|linens?)\b[^.;]{0,50}\b(bowls?|basins?)\b/i, 'sets a bowl beside a cloth, which reads as an altar or a font'],
  [/\b(narrow|tall|arched|pointed|lancet|high) windows?\b/i, 'puts a narrow or arched window in the badge, which is drawn as a chapel lancet'],
  [/\bgouges?d?\b|\bgouged\b|\b(scored|scratched|scarred) with\b/i, 'asks for gouges or scoring on a face, which reads as tally marks or writing at badge size'],
  // The first icon production round (b118 to b138, 23 November 2026): holds whose subjects no rule caught.
  [/\b(packets?|parcels?|papers|tokens|letters|planks|tablets)\b[^.;]{0,40}\b(tied|bound|wrapped)\b[^.;]{0,25}\b(cords?|threads?|ribbons?|strings?|twine)\b/i, 'ties a bundle with cord, which crosses on top and reads as a red cross at icon size'],
  [/\bswords?\b[^.;]{0,40}\b(standing|driven|planted|stuck|thrust)\b|\b(hilt-up|point-down)\b/i, 'stands a sword upright in the ground, which reads as a grave cross at icon size'],
  [/\bbells?\b[^.;]{0,30}\b(stand|rod|pole|frame|hook)\b/i, 'hangs a bell on a stand, rod or frame, which reads as a gallows or a church bell-cote'],
  [/\b(sling|loop|noose) of rope\b|\brope (sling|loop|noose)\b/i, 'hangs a load in a rope loop, which reads as a noose'],
  [/\bguardian (figure|lion|statue|dog|beast)\b/i, 'asks for a guardian figure, which is drawn as a real-world temple lion'],
  [/\bgoggles\b|\bsmoked[- ]glass\b|\bspectacles\b[^.;]{0,20}\b(cord|strap|leather)\b/i, 'shows spectacles on a strap, which read as modern goggles at icon size'],
  [/\b(goblets?|chalices?|cups?) of wine\b|\b(goblets?|chalices?)\b[^.;]{0,30}\b(plates?|jugs?|wine)\b|\b(loaf|bread)\b[^.;]{0,30}\bcups?\b|\bcups?\b[^.;]{0,30}\b(loaf|bread|red stain|blood)\b/i, 'sets a cup of wine, a stained cup or a cup with bread, which reads as the communion chalice'],
  [/\bblack-beaded\b|\bbeaded (cord|string)\b|\b(string|cord) of beads\b|\b[\w-]*beads?\b[^.;]{0,25}\bstrung\b|\bstrung\b[^.;]{0,25}\b[\w-]*beads?\b/i, 'shows a beaded cord, which reads as a rosary'],
  [/\bcompass(es)?\b/i, 'shows a compass, which is drawn as a modern pocket compass or watch'],
  [/\b(ring|circle) of ([\w-]+ ){0,3}(lights|candles|flames|lamps)\b/i, 'sets a ring of lights or candles, which reads as a church candle-ring'],
  [/\bhalf-mask\b|\bmasks?\b[^.;]{0,30}\btears?\b/i, 'shows a weeping half-mask, which reads as the theatre mask'],
  [/\b(single|lone|one) ([\w-]+ ){0,3}hand\b[^.;]{0,30}\b(raised|open|palm)\b|\bpalm outward\b/i, 'shows a lone raised hand, which reads as a plain human hand or a political sign'],
  // The lead, 24 November 2026 (answer 215 refused dolphins on flags; a lemon read comic and out of the world on a commander trait).
  [/\b(folded |a pair of |leather |riding )*gloves\b/i, 'shows gloves, which read as a lone hand or a fist at icon size (b155)'],
  [/\bdolphins?\b|\bporpoises?\b|\blemons?\b|\blimes?\b|\boranges?\b(?! (cloth|ribbon|banner|silk|wool|robe|glow|light|flame|sky))|\bcitrus\b/i, 'shows a dolphin or a citrus fruit, which the owner refused (dolphins, answer 215) or which reads comic and out of the world'],
  [/\bcensers?\b|\bthuribles?\b|\bpulpits?\b|\bfive-pointed\b|\b(gold|golden|silver) stars?\b/i, 'asks for a censer, a pulpit or a five-pointed star, which read as a church or a modern military star (commander traits, 24 November 2026)'],
  [/\bchalices?\b|\bgavels?\b|\bcandelabr\w*|\bcandlesticks?\b|\bgoblets?\b/i,'asks for a chalice, a gavel or a candelabrum, which read as the communion, a modern court or a church altar'],
  // b115: "a silver cup of wine beside a round loaf" was drawn as a chalice and bread, the communion.
  [/\b(cups?|chalices?|goblets?|beakers?) of wine\b[^.;]{0,40}\b(bread|loaf|loaves)\b|\b(bread|loaf|loaves)\b[^.;]{0,40}\b(cups?|chalices?|goblets?|beakers?) of wine\b/i, 'sets a cup of wine beside bread, which reads as the communion'],
  [/\b(stakes|rods|staves|poles|sticks|markers)\b[^.;]{0,15}\btied (together|at)\b|\b(bundle|sheaf) of ([\w-]+ ){0,3}(stakes|shares|markers|trail-markers|axe-heads|staffs|poles)\b/i, 'ties a bundle of stakes or staffs, which reads as the fasces at badge size'],
  [/\bsteers(man|men|woman)\b|\bhelms(man|men|woman)\b|\bat (a|the) (tiller|helm)\b/i, 'names a steersman, who is drawn at a modern spoked ship\'s wheel (show the steering-oar itself)'],
  [/\b(circle|ring|rows?) of ([\w-]+ )?benches\b|\bopen benches\b/i, 'sets out benches, which are drawn as modern park benches at badge size'],
  [/\bgauntlets?\b|\b\w+'s ([\w-]+ )?hands? \w+ing\b|\bfingers?\b[^.;]{0,20}\b(lips|mouth)\b/i, 'shows a gauntlet, a hand or a finger, which is drawn as a lone human hand at badge size; show the object on its own'],
  [/\b(road|way|trail)-?markers?\b|\bfinger-?posts?\b|\barms? pointing\b/i, 'names a road-marker with an arm, which reads as a cross or a signpost at badge size'],
  [/\b(great|bronze|brass|long|flared|hum)[- ](horns?|trumpets?)\b[^.;]{0,25}\b(set|laid|lying|resting|mounted) (on|upon) (an? |the )?([\w-]+ )?(stones?|blocks?|plinths?|stands?|bases?)\b/i, 'sets a horn on a stone or stand, which reads as a cannon or a gramophone at badge size'],
  [/\boxen-collars?\b|\bstamped (signs?|marks?|emblems?|symbols?)\b/i, 'names ox-collars or a stamped sign, drawn as handcuffs or a triskelion at badge size'],
  // The eighth review round: a cliff-shrine with bells and a shrine gate came back as a pagoda and a torii, clasped hands as a lone
  // handshake, a board on a post as a sign, a snare as a noose, a ledger-board as a clipboard, a row of chairs as church pews.
  [/\bshrine[- ]?gates?\b|\b(cliff|wind)[- ]?shrines?\b|\bwind-?chimes?\b/i, 'names a shrine gate or wind-chime shrine, which is drawn as a torii or a pagoda'],
  [/\bclasped hands\b|\bhands? (clasped|shaking|joined)\b|\bhandshake\b/i, 'shows clasped hands, which are drawn as a lone handshake at badge size'],
  [/\b(toll|notice|law|sign)[- ]?boards?\b[^.;]{0,25}\b(post|pole|stake)s?\b/i, 'puts a board on a post, which reads as a signpost or a cross'],
  [/\bsnares?\b|\bnooses?\b|\bslip-?knots?\b/i, 'names a snare, which is drawn as a hanging noose'],
  [/\bledger-?boards?\b|\bwriting-?boards?\b|\bclip-?boards?\b/i, 'names a ledger-board, which is drawn as a modern clipboard'],
  [/\b(row|line) of ([\w-]+ ){0,2}(chairs|seats|stalls)\b/i, 'sets out a row of chairs, which are drawn as church pews or stalls'],
  // A bare "pipe" is drawn as a tobacco pipe (b109's Breeze-Keepers: "a pale bone pipe" for a flute); name the flute.
  [/\b(?<!(reed|pan|shepherd'?s|bag|water|clay drain|drain)[- ])pipes?\b(?![- ](of|and)\b)/i, 'names a pipe, which is drawn as a tobacco pipe (name a flute, a reed whistle or pan-pipes)'],
  [/\bhats?\b/i, 'names a hat as the object, which is drawn as a cowboy hat or a tricorn at badge size'],
  [/\b(swords?|blades?)\b[^.;]{0,25}\b(laid|lying|resting) (across|on|upon)\b[^.;]{0,25}\b(stones?|slabs?|tops?|plinths?|altars?)\b/i, 'lays a sword across a stone, which reads as a cross or a grave at badge size'],
  // The third review round: "a carved road-mark" came back as a rune, "a farmer's hand laid flat" as a lone hand, "a glass window"
  // in a hall as a modern church facade, and "a charter-slab nailed to a harbour-post" as a cross.
  [/\b(carved|cut|graven|engraved|chiselled) ([\w-]+[- ])?(marks?|signs?|symbols?|glyphs?|sigils?|emblems?)\b/i, 'carves a mark or sign, which is drawn as a letter or rune at badge size'],
  [/\b\w+'s hands? (laid|resting|pressed|placed|held|raised|open|on)\b|\b(a|an|one|his|her|their) hands? (laid|resting|pressed|placed) (flat |open )?(on|upon|over)\b/i, 'shows a lone hand, which is drawn as a plain human hand at badge size; show the object on its own'],
  [/\b(glass|glazed) windows?\b|\bwindows? of (clear )?glass\b/i, 'names a glass window, which is drawn as a modern or church facade at badge size'],
  [/\b(slabs?|charters?|notices?|proclamations?|placards?)\b[^.;]{0,30}\b(nailed|fixed|pinned|hung)\b[^.;]{0,20}\b([\w-]*posts?|poles?|stakes?)\b/i, 'nails a slab or notice to a post, which reads as a cross'],
  // These read wrong at any size: a buoy is the modern red-and-white navigation buoy, a folding chair the director's chair, a
  // cracked bell the Liberty Bell, and a guild token a modern logo or a fleur-de-lis.
  [/\bbuoys?\b/i, 'names a buoy, which is drawn as a modern navigation buoy (name a mooring-post or a moored float of lashed casks)'],
  [/\bfolding (chairs?|stools?|seats?)\b|\bcamp[- ]?(chairs?|stools?)\b/i, 'names a folding chair, which is drawn as a modern director\'s chair'],
  [/\bcracked\b[^.;]{0,25}\bbells?\b/i, 'names a cracked bell, which reads as the Liberty Bell'],
  [/\bguild[- ]?(tokens?|signs?|emblems?|badges?|crests?|symbols?)\b/i, 'names a guild token or sign, which is drawn as a modern logo or a real emblem (name the trade\'s own tool)'],
  [/\b(posts?|poles?|stakes?)\b[^.;]{0,40}\b(boards?|plates?|plaques?|signs?|tablets?)\b[^.;]{0,20}\b(nailed|hung|fixed|mounted|tied)\b|\bplates?\b[^.;]{0,40}\b(nailed|hung|fixed|mounted)\b[^.;]{0,15}\b(posts?|poles?|stakes?)\b/i, 'puts a plate or board on a post, which reads as a cross or a gallows'],
  // Spectacles and hand lenses are medieval and stay (the lead's ruling of 23 November 2026); spyglasses and telescopes go.
  [/\b(spyglass(es)?|telescopes?|binoculars?|field glass(es)?)\b/i,'names an optic the world does not have (it reads as a gun barrel)'],
  // Aurevan is drawn Christ-like (K111, K126); at a table among his men he comes back as the Last Supper (b191 afrit-54). Stand him
  // at one end of a round or map table seen from the side, the others standing.
  // Only the reading itself is refused: a long table, a meal, or Aurevan seated or at the head among his men; standing at a round
  // map table is the fix and passes (lane 5 had to split sentences to get the fix past the first, broader rule).
  [/\b(aurevan|deliverer)\b(?![- ]?'s)(?![^.;]*\bround\b)[^.;]*\b(long tables?|supper|banquet|meal|breaks? bread|seated|sits|sitting|at the head of|at its head|holds? the seat|holding the seat|centre of the table|middle of the table|marshal.s chair)\b|\b(long tables?|supper|banquet|meal|breaks? bread)\b[^.;]*\b(aurevan|deliverer)\b(?![- ]?'s)/i, 'seats Aurevan at a long table or a meal among his men, which reads as the Last Supper (stand him at one end of a round map table, the others standing)'],
];
// The two rules the shipped-art lint looks for (answer 182 and the lead's order of 23 November 2026).
export const FIREARMS_OPTICS = BANNED.filter(([, why]) => /firearm|optic/.test(why));
