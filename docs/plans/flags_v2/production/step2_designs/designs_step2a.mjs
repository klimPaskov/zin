// Step 2a designs (answer 152 onward): Austklev (AUT, Cold Lands) and Dolpar (DOL, North). Written into the realm records of heraldry_v2.json
// by write_designs.mjs; the worksheet copy is docs/plans/flags_v2/production/batch2_designs.json.
// Austklev's accepted start arms carry a scalloped border on the fly, an edge that answer 149 forbids, so the start arms are redrawn without it.
// Dolpar's accepted start arms carry a rolled charter, which is no named figure (answer 152), so the start arms are redrawn with the lake towns' tower.
export const DESIGNS = {
  AUT: {
    neutrality: {
      approach: `accepted arms, redrawn (the scalloped border on the fly removed for answer 149; the founder's tusk kept)`,
      arms: `sea red field with a broad black fess; on the fess, wholly inside it, a straight white tusk lying level`,
      meaning: `the founder's tusk of the east coast whalers`,
      why: `The accepted arms, redrawn in the clean finish: the scalloped border on the fly is an edge (answer 149), so it is removed; the founder's tusk stays on the black fess.`,
    },
    democratic: {
      approach: `reimagined (the whalers' catch on the storm grey chief)`,
      arms: `night blue field with a broad storm grey chief; in the chief, wholly inside it, a black whale in profile, the whalers' catch`,
      meaning: `The east coast whalers' catch, the founder's own trade (cold_lands.md 4).`,
      why: `The whalers keep their catch on the open sea: a black whale in profile lies on the storm grey chief.`,
    },
    fascism: {
      approach: `reimagined (the coast lord's star on the white bend)`,
      arms: `storm grey field with a broad white bend from the hoist's top to the fly's foot; on the bend, wholly inside it, a black star of seven points`,
      meaning: `The coast lord's star over the whalers' harbours (cold_lands.md 4).`,
      why: `One lord takes the whaling coast: the star of his Dominion stands on the white bend over the grey field.`,
    },
    communism: {
      approach: `reimagined (the drowned whalers' hull on the grey fess)`,
      arms: `black field with a broad ash-grey fess; on the fess, wholly inside it, a black hull capsized, the drowned whalers' hull`,
      meaning: `The whalers drowned with their founder's tusk, their hull capsized on the grey fess (cold_lands.md 4; the Shadow).`,
      why: `The whalers are drowned: their hull lies capsized on the grey fess over the black field.`,
    },
  },
  DOL: {
    neutrality: {
      approach: `redrawn (the lake towns' tower on the strait-blue fess; the start arms redrawn for the figure test)`,
      arms: `pale grey field with a broad strait-blue fess edged by thin white seams; on the fess, wholly inside it, a white tower of the lake towns`,
      meaning: `The lake towns of the Evian Sea under Lerendor's Lake Writ, bought by debt and charter and not by the sword; landless at the start and releasable (north_lands.md 4 and 4.1, K178).`,
      why: `The start arms are redrawn: the rolled charter is no named figure (answer 152), so the lake towns' white tower stands on the strait-blue fess; the Lake Writ and its debt stay the realm's meaning.`,
    },
    democratic: {
      approach: `reimagined (a birch branch of the lake shores)`,
      arms: `strait-blue field with a broad white chief; in the chief, wholly inside it, a black birch branch with its leaves`,
      meaning: `The birches of the lake shores, the towns' own green, under the white chief (north_lands.md 4).`,
      why: `The lake towns keep their own shores: a black birch branch stands on the white chief.`,
    },
    fascism: {
      approach: `reimagined (the lake lord's otter on the gold bend)`,
      arms: `pale grey field with a broad gold bend from the hoist's top to the fly's foot; on the bend, wholly inside it, a black otter running`,
      meaning: `The lake lord's otter, the lake's own beast, on the gold bend of the Lake Writ (north_lands.md 4).`,
      why: `The Writ's lord holds the lake: his otter runs on the gold bend over the pale grey field.`,
    },
    communism: {
      approach: `reimagined (the drowned lake's serpent coiled on the grey fess)`,
      arms: `black field with a broad ash-grey fess; on the fess, wholly inside it, a black serpent of the lake, drowned and coiled`,
      meaning: `The lake serpent of the drowned towns, coiled on the grey fess (north_lands.md 4; the Shadow).`,
      why: `The towns drowned under the Writ: the lake's serpent lies coiled on the grey fess over the black field.`,
    },
  },
};
