// K155 (owner, 14 November 2026: "and worshipdom should already start with the aurelic star"). The Worshipdom's banner carries the
// Auric, the sign of the Deliverer's faith (K143: a simple six-pointed star inside a circle, a little like a pentagram; ZIN's own
// drawing, never the real-world emblem's form, never blue), from the start of the game. The name stays the Auric (K143) unless the
// owner corrects it (K160).
//
// K160 (owner, 15 November 2026, choosing "Six equal points in a ring"): the Auric is a star of six equal points, drawn as one solid
// flat shape (never two crossed triangles, never interlaced lines, never blue) inside a ring, brown on cream. The K154 test's working
// drawing of three long and three short points is withdrawn.
//
// K158 (owner, 15 November 2026: "use the same flag for kingdom of light as for worshipdom, i like worshipdom better"): the Kingdom of
// Light flies the Worshipdom's own banner when it is proclaimed (heraldry.json dynamic.story zin_kingdom_of_light, same_as_parent), not
// the gold banner of the K154 test.
//
// The generator (build_heraldry.mjs) reads K155_OVERRIDES before every other design row and K155_CHARGES before the other charge
// stocks. K155_EXEMPT names the two one-flag exemptions of the lead's rulings (14 November 2026), extended to this flag by name: the
// K68 bar on stars and the canon god-device rule (the drawing is not Naisa's six-rayed silver star on night blue).
export const AURIC = {
  id: 'auric',
  name: 'the Auric: a solid star of six equal points, one pointing straight up, cut as one flat shape with no inner lines (never drawn as two triangles), inside a thin closed ring that touches the tips of all six points',
  meaning: 'the Auric, the sign of the Deliverer\'s faith',
  class: 'sigil',
  status: 'the owner\'s choice (K160, 15 November 2026): six equal points in a ring, one solid shape, brown on cream; drawn for the owner\'s next flag test',
};
export const K155_CHARGES = { auric: AURIC };
export const K155_OVERRIDES = {
  worshipdom: {
    primary: ['auric', 'bread brown', 1], secondary: null, noCrown: true, division: 'plain', field: ['hostel white'], on: null,
    meaning: 'The Deliverer\'s faith shows its own sign from the first day: the Auric over the hostels that shelter pilgrims from every land. Nothing of what leads the faith appears.',
  },
};
const RULING = 'the lead, 14 November 2026 (K155 extends the Kingdom of Light\'s exemptions to the Worshipdom by name)';
export const K155_EXEMPT = {
  worshipdom: [
    { rule: 'forbidden:stars_and_stripes', ruling: RULING, reason: 'The owner\'s K143 and K155 make the Auric, a star in a circle, the sign of the Deliverer\'s faith from the start; a later owner decision outranks the earlier general K68 bar on stars for the thing it names. This flag and the Kingdom of Light\'s only.' },
    { rule: 'canon:god_device', ruling: RULING, reason: 'The same owner words name the star (K143, K160); the Auric is one solid brown star of six equal points inside a closed ring on a cream field, not Naisa\'s six-rayed silver star on night blue without a ring.' },
  ],
};
