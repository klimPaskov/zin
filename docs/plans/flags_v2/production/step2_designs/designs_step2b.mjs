// Step 2b designs (answer 152 onward): the Dark Lands, thirteen realms of Haiku B's family. Where an accepted start arms fails the figure test
// (Brakurg, Blackton, Naghesh, Dreson), or breaks answer 148 (a tool or a symbolic object: Skragdurg's axe, Belonton's oar, Bordon's horn, Dondor's
// helm, Mukogh's spear), the start arms are redrawn with a named figure from the realm's own story and the why says so. Dulundur, Doldes, Britadon
// and Dun keep their accepted start arms and get three new governments.
export const DESIGNS = {
  BAU: {
    neutrality: {
      approach: `redrawn (the moot's standing stone in place of the ring; the start arms redrawn for the figure test)`,
      arms: `iron red field with a broad black fess; on the fess, wholly inside it, a black standing stone upright, the moot-stone of the clans`,
      meaning: `the Volcano Clans' moot-stone and the Warking's road out of it`,
      why: `The start arms are redrawn: the red ring round a black disc is no named figure (answer 152), so the moot's standing stone stands on the black fess of the iron-red field; the moot-stone and the road out of it stay the meaning.`,
    },
    democratic: { approach: `reimagined (the clans' mountain as a peak)`, arms: `black field with a broad red fess; on the fess, wholly inside it, a black mountain peak`, meaning: `The clans' mountain over the moot (dark_lands.md 4).`, why: `The clans keep their volcano: a black mountain peak stands on the red fess.` },
    fascism: { approach: `reimagined (the Warking's bull)`, arms: `red field with a broad black chief; in the chief, wholly inside it, a red bull's head in profile, the Warking's bull`, meaning: `The Warking's bull over the Volcano Clans (dark_lands.md 4; the Warking's teeth).`, why: `The Warking takes the clans under his bull: its head stands red in the black chief.` },
    communism: { approach: `reimagined (the moot's watch-fire put out)`, arms: `black field with a broad ash-grey fess; on the fess, wholly inside it, a black watch-fire put out`, meaning: `The moot's watch-fire put out on the grey fess, the clans' dead (dark_lands.md 4; the Shadow).`, why: `The moot's fire has gone out: a black watch-fire lies put out on the grey fess over the black field.` },
  },
  BOR: {
    neutrality: {
      approach: `redrawn (the Road-Peace's ram in place of the horn; the start arms redrawn for answer 148)`,
      arms: `dust ochre field with a broad black fess; on the fess, wholly inside it, an ochre ram's head in profile, the Road-Peace's ram`,
      meaning: `the Road-Peace's ram, whose horn was blown for every caravan in the gorge`,
      why: `The start arms are redrawn: a horn is a symbolic object the quota cannot take (answer 148), so the Road-Peace's ram stands on the black fess in its place; the caravan's peace stays the meaning.`,
    },
    democratic: { approach: `reimagined (the caravan's hound running)`, arms: `dust ochre field with a broad white chief; in the chief, wholly inside it, a black hound running, the caravan's guard`, meaning: `The caravan's guard running under the white chief of the gorge (dark_lands.md 4).`, why: `The gorge keeps its caravans: a black hound runs on the white chief.` },
    fascism: { approach: `reimagined (the toll-kings' bear)`, arms: `black field with a broad dust ochre bend; on the bend, wholly inside it, a black bear`, meaning: `The toll-kings' bear over the gorge of the Road-Peace (dark_lands.md 4).`, why: `The toll-kings take the gorge under their bear: it stands black on the dust ochre bend.` },
    communism: { approach: `reimagined (the gorge's dead keep watch with a closed eye)`, arms: `ash-grey field with a broad black fess; on the fess, wholly inside it, a black eye closed, the caravan's dead keeping watch`, meaning: `The caravans lost in the gorge keep watch with a closed eye (dark_lands.md 4; the Shadow).`, why: `The caravans lost in the gorge keep their watch: a black closed eye lies on the black fess over the grey field.` },
  },
  DND: {
    fascism: {
      approach: `redrawn (the garrison's tower in place of the helm; the start arms redrawn for answer 148)`,
      arms: `blood red field with an iron-grey fess low across it; on the fess, wholly inside it, a black tower of the garrison, its door barred`,
      meaning: `the garrison tower that holds until relief comes, set in the crown's place`,
      why: `The start arms are redrawn: the garrison helm is a symbolic object the quota cannot take (answer 148), so the garrison's tower stands on the iron-grey fess in its place; the garrison that holds stays the meaning.`,
    },
    neutrality: { approach: `reimagined (the wolf of the garrison's hills)`, arms: `blood red field with a broad black chief; in the chief, wholly inside it, a grey wolf's head in profile`, meaning: `The wolf of the garrison's hills (dark_lands.md 4).`, why: `The garrison's hills keep their wolf: a grey wolf's head stands in the black chief.` },
    democratic: { approach: `reimagined (the boar of the garrison's forest)`, arms: `iron-grey field with a broad red bend; on the bend, wholly inside it, a black boar`, meaning: `The boar of the garrison's forest on the red bend (dark_lands.md 4).`, why: `The forest folk keep the boar: a black boar stands on the red bend.` },
    communism: { approach: `reimagined (the garrison's hand reaching from the walls)`, arms: `black field with a broad blood red fess; on the fess, wholly inside it, a grey hand reaching up out of the garrison's walls`, meaning: `The garrison's dead reaching out of its walls (dark_lands.md 4; the Shadow).`, why: `The garrison's dead reach out of the walls: a grey hand rises on the blood red fess over the black field.` },
  },
  DUL: {
    democratic: { approach: `reimagined (the oak branch of the four valleys)`, arms: `night grey field with a broad red chief; in the chief, wholly inside it, a black oak branch with its leaves`, meaning: `The oak of the four valleys that swore on one hearthstone (dark_lands.md 4).`, why: `The four valleys keep their oak: a black branch stands on the red chief.` },
    fascism: { approach: `reimagined (the ox of the four valleys)`, arms: `charcoal field with a broad red fess; on the fess, wholly inside it, a black ox lying down`, meaning: `The ox of the four valleys' hearth, lying down on the red fess (dark_lands.md 4).`, why: `The four valleys yield their ox to the Dominion: it lies black on the red fess over the charcoal field.` },
    communism: { approach: `reimagined (the four fires put out)`, arms: `black field with a broad ash-grey chief; in the chief, wholly inside it, four black flames gone out, the four fires put out`, meaning: `The four fires of Lesderle put out on the grey chief (dark_lands.md 4; the Shadow).`, why: `The four fires of Lesderle have gone out: four black flames lie put out on the grey chief over the black field.` },
  },
  SKR: {
    neutrality: {
      approach: `redrawn (the felled Old Black in place of the axe; the start arms redrawn for answer 148)`,
      arms: `charcoal red field with a broad black chief; in the chief, wholly inside it, a black oak felled and lying level, the Old Black`,
      meaning: `the Old Black, the oak that Grashdug felled`,
      why: `The start arms are redrawn: a felling axe is a tool the quota and answer 148 do not allow, so the Old Black lies felled in the black chief; the felling stays the meaning.`,
    },
    democratic: { approach: `reimagined (the fox of the river)`, arms: `charcoal red field with a broad grey pale; on the pale, wholly inside it, a black fox running`, meaning: `The fox of the river the axe-men crossed (dark_lands.md 4).`, why: `The river folk run with the fox: a black fox runs on the grey pale.` },
    fascism: { approach: `reimagined (the Dominion's stag)`, arms: `black field with a broad red bend; on the bend, wholly inside it, a grey stag's head in profile`, meaning: `The stag of the Dominion over the felled wood (dark_lands.md 4).`, why: `The Dominion takes the felled wood under its stag: a grey stag's head stands on the red bend.` },
    communism: { approach: `reimagined (the Old Black's hound dead)`, arms: `ash-grey field with a black fess; on the fess, wholly inside it, a black hound lying dead`, meaning: `The hound of the felling dead on the black fess (dark_lands.md 4; the Shadow).`, why: `The felling dead lie with their hound: a black hound lies on the black fess over the grey field.` },
  },
  BLK: {
    neutrality: {
      approach: `redrawn (the high seat's crown; the start arms redrawn for the figure test)`,
      arms: `red field with a broad white fess; on the fess, wholly inside it, a black crown of three points, the high seat's crown that nobody may take`,
      meaning: `the league's high seat that nobody may take, its crown on the white fess`,
      why: `The start arms are redrawn: the empty seat is no named figure (answer 152), so the high seat's crown stands on the white fess; the empty seat that nobody may take stays the meaning.`,
    },
    democratic: { approach: `reimagined (the grey wolf of the league)`, arms: `white field with a broad black bend; on the bend, wholly inside it, a grey wolf running`, meaning: `The wolf of the league's raiders on the black pale (dark_lands.md 4).`, why: `The league's raiders run with the wolf: a grey wolf runs on the black pale.` },
    fascism: { approach: `reimagined (the league's watch-tower)`, arms: `red field with a broad black chief; in the chief, wholly inside it, a white tower, the league's watch`, meaning: `The league's watch-tower over the high seat (dark_lands.md 4).`, why: `The league keeps its watch from a tower: a white tower stands in the black chief.` },
    communism: { approach: `reimagined (the league's grey bear dead)`, arms: `ash-grey field with a broad black fess; on the fess, wholly inside it, a grey bear lying dead`, meaning: `The league's bear dead on the black fess (dark_lands.md 4; the Shadow).`, why: `The league's raiders lie dead with their bear: a grey bear lies on the black fess over the grey field.` },
  },
  DRK: {
    democratic: { approach: `reimagined (the mountain of the pass)`, arms: `dull gold field with a broad red chief; in the chief, wholly inside it, a black mountain peak`, meaning: `The Goldoroth peak over the one pass (dark_lands.md 4).`, why: `The pass keeps its mountain: a black peak stands in the red chief.` },
    fascism: { approach: `reimagined (the toll-king's wolf)`, arms: `red field with a broad dull gold bend; on the bend, wholly inside it, a black wolf's head in profile`, meaning: `The toll-king's wolf on the gold bend of the pass (dark_lands.md 4; Cocanoor's toll).`, why: `Cocanoor takes the pass under its wolf: a black wolf's head stands on the gold bend.` },
    communism: { approach: `reimagined (the pass's peak cut off)`, arms: `black field with a broad ash-grey fess; on the fess, wholly inside it, a black mountain peak cut off at its top`, meaning: `The pass's peak cut off, its free gate lost (dark_lands.md 4; the Shadow).`, why: `The free pass is lost: its peak is cut off on the grey fess over the black field.` },
  },
  BLN: {
    neutrality: {
      approach: `redrawn (the broken chain of the rowers' shackles; the start arms redrawn for answer 148)`,
      arms: `sea green field with a broad black fess; on the fess, wholly inside it, a red chain snapped in two near its middle, the two halves set slightly apart`,
      meaning: `the rowers' shackles snapped and the oar they will not pull`,
      why: `The start arms are redrawn: a galley oar is a tool (answer 148) and no named figure, so the rowers' chain lies snapped in two on the black fess; the broken shackles stay the meaning.`,
    },
    democratic: { approach: `reimagined (the seal of the free shore)`, arms: `sea green field with a broad red chief; in the chief, wholly inside it, a white seal lying level`, meaning: `The seal of the free shore that the rowers reached (dark_lands.md 4).`, why: `The free shore is reached: a white seal lies on the red chief.` },
    fascism: { approach: `reimagined (the boar of the galley-masters)`, arms: `black field with a broad sea green pale; on the pale, wholly inside it, a red boar`, meaning: `The galley-masters' boar on the sea green pale (dark_lands.md 4).`, why: `The galley-masters keep their boar: a red boar stands on the sea green pale.` },
    communism: { approach: `reimagined (the drowned rower's hand)`, arms: `black field with a broad ash-grey fess; on the fess, wholly inside it, a grey hand reaching up from the sea`, meaning: `The rowers drowned on the way to the free shore, their hand reaching up (dark_lands.md 4; the Shadow).`, why: `The rowers who drowned reach up from the sea: a grey hand rises on the grey fess over the black field.` },
  },
  DRE: {
    neutrality: {
      approach: `redrawn (the fen-path reeds in place of the stakes; the start arms redrawn for the figure test)`,
      arms: `reed yellow field with a broad black fess; on the fess, wholly inside it, three green reeds standing upright, set apart, the fen path markers`,
      meaning: `the three reeds that mark the fen paths of the escaped levies, taught only by walking them`,
      why: `The start arms are redrawn: the three red stakes are no named figure (answer 152), so three green reeds mark the fen paths on the black fess; the paths taught by walking stay the meaning.`,
    },
    democratic: { approach: `reimagined (the fen's green tree)`, arms: `black field with a broad yellow bend; on the bend, wholly inside it, a green tree`, meaning: `The fen's tree on the yellow bend (dark_lands.md 4).`, why: `The fen keeps its tree: a green tree stands on the yellow bend.` },
    fascism: { approach: `reimagined (the fen's fox)`, arms: `reed yellow field with a broad black pale; on the pale, wholly inside it, a red fox running`, meaning: `The fox of the fen paths on the black pale (dark_lands.md 4).`, why: `The fen paths are the fox's: a red fox runs on the black pale.` },
    communism: { approach: `reimagined (the fen's grey eye)`, arms: `ash-grey field with a black chief; in the chief, wholly inside it, a grey eye, the fen's watch over the drowned levies`, meaning: `The fen's watch over the levies lost in the reeds (dark_lands.md 4; the Shadow).`, why: `The levies lost in the fen are watched: a grey eye stands in the black chief.` },
  },
  DAK: {
    neutrality: {
      approach: `redrawn (the Meat Moot's hound in place of the grounded spear; the start arms redrawn for answer 148)`,
      arms: `blood red field with a broad black pale; on the pale, wholly inside it, a red hound lying down, its muzzle on its paws, the Meat Moot's peace`,
      meaning: `the Meat Moot's peace, the quarrel laid down where the hound lies`,
      why: `The start arms are redrawn: a grounded spear is a symbolic object the quota cannot take (answer 148), so the Meat Moot's hound lies on the black pale in its place; the laid-down quarrel stays the meaning.`,
    },
    democratic: { approach: `reimagined (the ogre caves' cave-bear)`, arms: `black field with a broad red fess; on the fess, wholly inside it, a grey cave-bear walking`, meaning: `The cave-bear of the ogre caves on the red fess of the Moot (dark_lands.md 4).`, why: `The ogre caves keep their cave-bear at the Moot: a grey cave-bear walks on the red fess.` },
    fascism: { approach: `reimagined (the Dominion's boar)`, arms: `red field with a broad black chief; in the chief, wholly inside it, a black boar`, meaning: `The boar of the Dominion over the Moot's peace (dark_lands.md 4).`, why: `The Dominion takes the Moot under its boar: a black boar stands in the black chief.` },
    communism: { approach: `reimagined (the Moot's dead serpent)`, arms: `ash-grey field with a black fess; on the fess, wholly inside it, a black serpent lying dead`, meaning: `The serpent of the Moot's broken peace, dead on the black fess (dark_lands.md 4; the Shadow).`, why: `The Moot's peace is broken: a black serpent lies dead on the black fess over the grey field.` },
  },
  BRT: {
    democratic: { approach: `reimagined (the hill-orcs' mountain)`, arms: `black field with a broad red chevron, point upward; in the chevron's point, wholly inside it, a grey mountain peak`, meaning: `The hill-orcs' mountain over the Hollow (dark_lands.md 4).`, why: `The hill-orcs keep their mountain: a grey peak stands in the point of the red chevron.` },
    fascism: { approach: `reimagined (the Dominion's ram)`, arms: `iron red field with a broad black bend; on the bend, wholly inside it, a black ram's head`, meaning: `The ram of the Dominion over the Hollow's fleeing hill-orcs (dark_lands.md 4).`, why: `The Dominion takes the hill-orcs under its ram: a black ram's head stands on the black bend.` },
    communism: { approach: `reimagined (the standing stone fallen)`, arms: `ash-grey field with a black fess; on the fess, wholly inside it, a grey standing stone fallen on its side`, meaning: `The hill-orcs' standing stone fallen in the Hollow (dark_lands.md 4; the Shadow).`, why: `The Hollow's stone has fallen: a grey standing stone lies on its side on the black fess.` },
  },
  DUN: {
    democratic: { approach: `reimagined (the toll-kings' hound)`, arms: `white field with a broad red fess; on the fess, wholly inside it, a black hound running`, meaning: `The toll-kings' hound on the red fess (dark_lands.md 4).`, why: `The toll-kings keep their hound on the red fess: a black hound runs on it.` },
    fascism: { approach: `reimagined (the Dominion's bull)`, arms: `red field with a broad white bend; on the bend, wholly inside it, a black bull's head`, meaning: `The bull of the Dominion over the toll-kings' sail (dark_lands.md 4).`, why: `The Dominion takes the toll under its bull: a black bull's head stands on the white bend.` },
    communism: { approach: `reimagined (the toll-kings' drowned otter)`, arms: `black field with a broad ash-grey bend; on the bend, wholly inside it, a black otter drowned`, meaning: `The toll-kings' otter drowned on the grey bend (dark_lands.md 4; the Shadow).`, why: `The toll-kings are drowned: a black otter lies drowned on the grey bend over the black field.` },
  },
  WIL: {
    neutrality: {
      approach: `redrawn (the rag-tree in place of the rag-pole; the start arms redrawn for the figure test)`,
      arms: `moor brown field with a broad black chief; in the chief, wholly inside it, a bare oak with three red rags streaming from its boughs`,
      meaning: `the rag-tree of the moor of the Buried Wars, which belongs to whoever stays through a winter`,
      why: `The start arms are redrawn: three red rag-strips on a pole are no named figure (answer 152), so a bare oak carries the rags in the black chief; the winter's claim stays the meaning.`,
    },
    democratic: { approach: `reimagined (the moor's white deer)`, arms: `black field with a broad moor brown fess; on the fess, wholly inside it, a white deer running`, meaning: `The moor's deer that the winter-stayers hunt (dark_lands.md 4).`, why: `The winter-stayers hunt the deer: a white deer runs on the moor brown fess.` },
    fascism: { approach: `reimagined (the moor's ox)`, arms: `black field with a broad red bend; on the bend, wholly inside it, a black ox lying down`, meaning: `The moor's Dominion and its ox lying down over the Buried Wars (dark_lands.md 4).`, why: `The moor's Dominion lays its ox over the Buried Wars: a black ox lies on the red bend.` },
    communism: { approach: `reimagined (the moor's black sun gone out)`, arms: `ash-grey field with a black chief; in the chief, wholly inside it, a black sun gone out`, meaning: `The sun of the moor gone out over the Buried Wars' dead (dark_lands.md 4; the Shadow).`, why: `The moor's sun has gone out: a black sun lies out in the black chief over the grey field.` },
  },
};
