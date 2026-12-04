// Redraw round after worker 7's reads of review_v12 and review_v13: Silgour's Light (the Court's seal impressed with a ship) and Dominion (a seal on the
// gold bend), Mina's Dominion (a tower with a roof and a door), Molot's start arms (the path-stake with a bull's skull on its head, the meaning kept),
// Xison's Dominion (the black field with the gold fess, the wolf kept), and Austklev's Light (the walrus with its tusks) and Shadow (the founder's
// tusk broken in two). The walrus is not on the figure list, so the Light carries its tusks, which the list names.
export const DESIGNS = {
  KER: {
    democratic: {
      approach: `redrawn (the Court's seal impressed with a ship, in place of the bare roundel)`,
      arms: `divided upright, silver-grey and gold, with a broad black pale between the halves; on the pale, wholly inside it, a silver seal impressed with a ship, the Court's seal`,
      meaning: `The Arbitration Court sitting as a council of the two coasts; its seal, impressed with a strait ship, on the black pale between them (north_lands.md 4).`,
      why: `The bare roundel is no named figure, and a seal alone does not count (answer 152): the Court's seal carries a strait ship, the coasts' trade, on the black pale.`,
    },
    fascism: {
      approach: `redrawn (a black seal lying level on the gold bend, in place of the bare roundel)`,
      arms: `silver-grey field with a broad gold bend from the hoist's top to the fly's foot, edged by a thin white seam; on the bend, wholly inside it, a black seal lying level`,
      meaning: `The strait's seal lying on the gold bend, the Dominion's hold on the two coasts (north_lands.md 4; the Dominion).`,
      why: `The bare silver roundel is no named figure (answer 152): a black seal lies along the gold bend, the strait's beast in place of the moon.`,
    },
  },
  MIA: {
    fascism: {
      approach: `redrawn (the mine-lord's tower with a roof and a door, in place of the plain block)`,
      arms: `grey field with a broad black pale edged by thin white seams; on the pale, wholly inside it, a plain white tower with a pointed roof and a black door, over the walled workings`,
      meaning: `The mine-lord's tower over the walled workings (north_lands.md 4; the Golden Court).`,
      why: `The plain white block read as a letter I (answer 152): the mine-lord's tower is drawn with a pointed roof and a door, over the walled workings on the black pale.`,
    },
  },
  MOO: {
    fascism: {
      approach: `redrawn (the path-stake with a bull's skull on its head; the start arms redrawn for the figure test)`,
      arms: `black field with a broad white pale edged by thin white seams on the black; on the pale, wholly inside it, a squared black path-stake standing upright, its flat head set with a white bull's skull`,
      meaning: `The path-stakes of the northern march, which keeps its own crooked road between Lorvik and Parim from the harbour of Knorvik (north_lands.md 4).`,
      why: `The start arms are redrawn: the bare stake read as a nail (answer 152), so a white bull's skull is set on its flat head; the march's path-stake and its meaning stay.`,
    },
  },
  XIS: {
    fascism: {
      approach: `redrawn (the black field and gold fess in place of red, gold and red, so the Dominion does not read as Spain; the wolf kept)`,
      arms: `black field with a broad gold fess; on the fess, wholly inside it, a black wolf's head in profile, the warlord's beast`,
      meaning: `The road league taken by one lord, the wolf of the warlordship on the gold fess (cold_lands.md 4; the Warlordship).`,
      why: `One lord takes the road: his wolf's head lies on the league's gold fess, and the field is black, so the Dominion no longer reads as Spain's bands.`,
    },
  },
  AUT: {
    democratic: {
      approach: `redrawn (the walrus with its tusks, the tusk-beast itself, in place of the whale)`,
      arms: `night blue field with a broad storm grey chief; in the chief, wholly inside it, a black walrus lying level, its two tusks hanging down`,
      meaning: `The walrus of the whalers' coast, the tusk-beast the founder's tusk came from (cold_lands.md 4).`,
      why: `The whale is the sign of other realms' Light, so the whalers' sign is the walrus with its tusks, the beast the founder's tusk came from.`,
    },
    communism: {
      approach: `redrawn (the founder's tusk broken in two in the dark, in place of the capsized hull)`,
      arms: `black field with a broad ash-grey fess; on the fess, wholly inside it, a white tusk broken in two, its halves lying apart`,
      meaning: `The founder's tusk broken in two in the dark, its halves lying apart on the grey fess (cold_lands.md 4; the Shadow).`,
      why: `The capsized hull reads as a mound, so the Shadow is the founder's own tusk broken in two: the whalers' dead and their sign in the dark.`,
    },
  },
};
