// Corrective override after worker 7's variant-recurrence check (c37c87317): the towers (past the limit of 14 realms), and the figures worker 7 asked
// the Dark Lands to avoid (hands, eyes, suns, standing stones, trees, towers), are replaced by other named figures. Each entry overrides the earlier
// design module for that government only. Applied after designs_step2b.mjs and designs_redraw.mjs.
export const DESIGNS = {
  DND: {
    fascism: {
      approach: `redrawn (the garrison's hound in place of the helm; the start arms redrawn for answer 148)`,
      arms: `blood red field with an iron-grey fess low across it; on the fess, wholly inside it, a black hound standing guard, the garrison's hound`,
      meaning: `the garrison's hound that holds until relief comes, set in the crown's place`,
      why: `The start arms are redrawn: the garrison helm is a symbolic object the quota cannot take (answer 148), and a garrison tower is a figure the variant check counts past its limit, so the garrison's hound stands on the iron-grey fess; the garrison that holds stays the meaning.`,
    },
    communism: {
      approach: `reimagined (the garrison's fox dead beside its walls)`,
      arms: `black field with a broad blood red fess; on the fess, wholly inside it, a grey fox lying dead beside the garrison's walls`,
      meaning: `The garrison's dead lying by its walls, their fox beside them (dark_lands.md 4; the Shadow).`,
      why: `The garrison's dead lie by the walls with their fox: a grey fox lies on the blood red fess over the black field.`,
    },
  },
  BOR: {
    communism: {
      approach: `reimagined (the caravans' boar lying dead)`,
      arms: `ash-grey field with a broad black fess; on the fess, wholly inside it, a grey boar lying dead, the caravan's dead`,
      meaning: `The caravans lost in the gorge lie dead with their boar (dark_lands.md 4; the Shadow).`,
      why: `The caravans lost in the gorge lie with their boar: a grey boar lies dead on the black fess over the grey field.`,
    },
  },
  BLK: {
    fascism: {
      approach: `reimagined (the league's white ram)`,
      arms: `red field with a broad black chief; in the chief, wholly inside it, a white ram standing, the league's watch`,
      meaning: `The league's ram over the high seat (dark_lands.md 4).`,
      why: `The league keeps its watch under its ram: a white ram stands in the black chief.`,
    },
  },
  BLN: {
    communism: {
      approach: `reimagined (the drowned rowers' whale)`,
      arms: `black field with a broad ash-grey fess; on the fess, wholly inside it, a grey whale lying dead on the sea`,
      meaning: `The rowers drowned on the way to the free shore, their whale lying dead (dark_lands.md 4; the Shadow).`,
      why: `The rowers who drowned lie with the sea's whale: a grey whale lies dead on the grey fess over the black field.`,
    },
  },
  DRE: {
    democratic: {
      approach: `reimagined (the fen's birch branch)`,
      arms: `black field with a broad yellow bend; on the bend, wholly inside it, a green birch branch`,
      meaning: `The fen's birch on the yellow bend (dark_lands.md 4).`,
      why: `The fen keeps its birch: a green birch branch lies on the yellow bend.`,
    },
    communism: {
      approach: `reimagined (the fen's drowned otter)`,
      arms: `ash-grey field with a black chief; in the chief, wholly inside it, a grey otter drowned, the fen's watch over the drowned levies`,
      meaning: `The fen's otter over the levies lost in the reeds (dark_lands.md 4; the Shadow).`,
      why: `The levies lost in the fen are watched by their drowned otter: a grey otter lies in the black chief.`,
    },
  },
  BRT: {
    communism: {
      approach: `reimagined (the hill-orcs' ox lying dead)`,
      arms: `ash-grey field with a black fess; on the fess, wholly inside it, a grey ox lying dead`,
      meaning: `The hill-orcs' ox lying dead in the Hollow (dark_lands.md 4; the Shadow).`,
      why: `The Hollow's ox has fallen: a grey ox lies dead on the black fess.`,
    },
  },
  WIL: {
    communism: {
      approach: `reimagined (the moor's hound lying dead)`,
      arms: `ash-grey field with a black chief; in the chief, wholly inside it, a black hound lying dead`,
      meaning: `The moor's hound lying dead over the Buried Wars' dead (dark_lands.md 4; the Shadow).`,
      why: `The moor's hound lies dead: a black hound lies in the black chief over the grey field.`,
    },
  },
  MIA: {
    fascism: {
      approach: `redrawn (the mine-lord's badger, a beast of the North, in place of the plain block)`,
      arms: `grey field with a broad black pale edged by thin white seams; on the pale, wholly inside it, a white badger walking, the mine-lord's digger under the walled workings`,
      meaning: `The mine-lord's badger that digs the walled workings (north_lands.md 4; the Golden Court).`,
      why: `The plain white block read as a letter I (answer 152): the mine-lord's badger digs under the walled workings on the black pale, a beast of the North.`,
    },
  },
};
