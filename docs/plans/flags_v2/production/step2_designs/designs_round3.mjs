// Dark Lands round 3 (worker 7's read of review_v14): boars kept on two realms (Britadon's arms, Mukogh's Dominion), bulls kept on two (Brakurg's
// Dominion, Dulundur's Dominion); the others take the realm's own signs from the dark_lands chapter (a waystation hut, a bow, a galley, a ship, a thorn
// bush, a hall, a flame, a serpent). Brakurg's Shadow is one flame, put out; Dondor's start hound is raised into the middle of its band; Belonton's
// Shadow is no longer a whale. The field layouts vary (pale, chief, bend, bend sinister, fess).
export const DESIGNS = {
  BOR: {
    communism: {
      approach: `redrawn (the burned waystation hut on a black pale, in place of the boar)`,
      arms: `ash-grey field with a broad black pale; on the pale, wholly inside it, a grey hut burned, its roof fallen in`,
      meaning: `The caravan waystation of the Road-Peace, burned in the gorge (dark_lands.md 4; the Shadow).`,
      why: `The boar is kept to two realms (answer 152), so the caravans keep their own sign: their waystation, burned, on the black pale.`,
    },
  },
  DND: {
    democratic: {
      approach: `redrawn (the garrison's bow strung on the red chief, in place of the boar)`,
      arms: `iron-grey field with a broad red chief; in the chief, wholly inside it, a black bow strung`,
      meaning: `The garrison's bow, strung for the forest folk (dark_lands.md 4).`,
      why: `The boar is kept to two realms (answer 152), so the forest folk keep their own weapon: a black bow strung on the red chief.`,
    },
    fascism: {
      approach: `redrawn (the garrison's hound raised into the middle of a broad fess; the start arms redrawn for the layout)`,
      arms: `blood red field with a broad iron-grey fess across the middle; on the fess, wholly inside it, a black hound standing guard in the middle`,
      meaning: `the garrison's hound that holds until relief comes, set in the crown's place`,
      why: `The garrison's hound is raised into the middle of its band so it reads at 41 by 26 (answer 152); the garrison that holds stays the meaning.`,
    },
  },
  BLN: {
    fascism: {
      approach: `redrawn (the galley-masters' galley under sail on the sea-green bend sinister, in place of the boar)`,
      arms: `black field with a broad sea green bend sinister; on the bend, wholly inside it, a red galley under sail`,
      meaning: `The galley-masters' galley under sail on the sea-green bend (dark_lands.md 4).`,
      why: `The boar is kept to two realms (answer 152), so the galley-masters keep their galley: a red galley under sail on the sea-green bend.`,
    },
    communism: {
      approach: `redrawn (the drowned sea-serpent coiled on the grey bend, in place of the whale)`,
      arms: `black field with an ash-grey bend; on the bend, wholly inside it, a grey serpent drowned and coiled`,
      meaning: `The rowers drowned on the way to the free shore, the sea's serpent coiled over them (dark_lands.md 4; the Shadow).`,
      why: `The whale is the fourth on the roster (answer 152), so the drowned rowers keep the sea's serpent, coiled on the grey bend.`,
    },
  },
  DUN: {
    fascism: {
      approach: `redrawn (the toll-kings' black ship at anchor on the white chief, in place of the bull)`,
      arms: `red field with a broad white chief; in the chief, wholly inside it, a black ship riding at anchor`,
      meaning: `The toll-kings' ship at anchor on the white chief (dark_lands.md 4).`,
      why: `The bull is kept to two realms (answer 152), so the toll-kings' sign is a black ship at anchor on the white chief.`,
    },
  },
  WIL: {
    fascism: {
      approach: `redrawn (the moor's black thorn bush on the black pale, in place of the ox)`,
      arms: `red field with a broad black pale; on the pale, wholly inside it, a black thorn bush`,
      meaning: `The thorn of the moor's Dominion over the Buried Wars (dark_lands.md 4).`,
      why: `The bull is kept to two realms (answer 152), so the moor's Dominion keeps its thorn: a black thorn bush on the black pale.`,
    },
  },
  BRT: {
    communism: {
      approach: `redrawn (the Hollow's hall in ruins in the black chief, in place of the ox)`,
      arms: `ash-grey field with a broad black chief; in the chief, wholly inside it, a grey hall in ruins, its roof fallen`,
      meaning: `The hill-orcs' hall in the Hollow, burned and in ruins (dark_lands.md 4; the Shadow).`,
      why: `The bull is kept to two realms (answer 152), so the Hollow's dead keep their hall: a grey hall in ruins in the black chief.`,
    },
  },
  BAU: {
    communism: {
      approach: `redrawn (one large black flame put out on the grey bend, in place of the three fires)`,
      arms: `black field with a broad ash-grey bend sinister; on the bend, wholly inside it, a single large black flame put out`,
      meaning: `The moot's single flame put out on the grey bend (dark_lands.md 4; the Shadow).`,
      why: `The moot's fires read as sticks at 41 by 26 (answer 152), so the moot keeps one large flame, put out, on the grey bend.`,
    },
  },
};
