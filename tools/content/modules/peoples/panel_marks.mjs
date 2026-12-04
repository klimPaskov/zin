// The tier marks of the People's Ways panel (lead, 28 November 2026: the threshold names in each system's data as localised keys, shown
// under the marks of the panel's main meter; "What it brings" names what the next mark changes). Each mark sits at a threshold the system
// itself checks (a decision's condition, a tier that starts a mission or an event), on the value's own scale (most run 0 to 100; the tree-folk's
// groves 0 to 3, the gnomes' workings 0 to 10, the dead's risen 0 to 200). Each mark is [at, word, what it gives], the gift a clause that
// follows "Next, at 50 (Loyal): " in the panel; the keys are zin_pp_panel_mark_<people>_<n> and zin_pp_panel_gives_<people>_<n>. Peoples with
// no value of their own (their ways live in the land and in ties) have no marks, and so has a value no threshold of which the system checks
// (the trolls' bulk is weighed against another hold's, never against a number). At most three marks, lowest first.
export const PANEL_MARKS = {
  men: [[15, 'Restless', 'below it the lords rise in revolt'], [50, 'Loyal', 'the banners can be called'], [90, 'Sworn', 'the Charter of Free Towns, in the Fifth Age']],
  elves: [[60, 'Kindred', 'the kin can be called'], [70, 'Remembered', 'houses can be joined'], [90, 'Unbroken', 'the Refusal can end, in the Fifth Age']],
  orcs: [[60, 'Hungry', 'the empty hills can be taken; the Gathering, with the chief at 80'], [85, 'Turning', 'the hold turns on itself']],
  goblins: [[30, 'Crowded', 'bands can be hired out'], [60, 'Teeming', 'the spill can go to empty land or a neighbour\'s cellars'], [100, 'Spilling', 'the brood spills out of the warrens']],
  demons: [[80, 'Foremost', 'the Court of Pacts, in the Fifth Age']],
  dead: [[50, 'Waking', 'the field can be raised']],
  sun: [[50, 'Patient', 'sanctuaries can be opened'], [90, 'Serene', 'the Noon Charter, in the Fifth Age']],
  giants: [[40, 'Known', 'the empty heights can be climbed'], [60, 'Feared', 'the Moot of Stones, in the Fifth Age']],
  selaar: [[90, 'Great Crown', 'the Great Herd, in the Fifth Age']],
  koldrok: [[60, 'Hard Rime', 'a gate can be broken'], [80, 'Endless', 'the Endless Winter, in the Fifth Age']],
  ents: [[50, 'Stirring', 'long counsel can be held'], [100, 'Marching', 'the trees march']],
  baelim: [[1, 'Walking', 'a grove can walk to new ground or a neighbour\'s wood'], [3, 'Forest', 'the Walking Forest, in the Fifth Age']],
  roka: [[70, 'Gathered', 'the people can gather at the hall']],
  devil: [[60, 'Kneeling', 'a neighbour can be taken as a thrall']],
  nuril: [[20, 'Ebbing', 'below it the Weir runs dry, in the Fifth Age'], [80, 'Overflowing', 'the Weir overflows, in the Fifth Age']],
  gnomes: [[1, 'Few', 'a working can be sold'], [10, 'Full', 'a full store; the Workings Fair, in the Fifth Age']],
  dgob: [[20, 'Pickings', 'the salvage can be sold']],
  small: [[40, 'Full Hearth', 'a family can be sent over the hedge']],
};

// The ties' heading where the joined names do not fit the band (at most 44 letters; peoples_systems.test.mjs holds it).
export const PANEL_TIE_TITLES = {
  rudthel: 'Debts and Masks',
};

// "What it brings" where the system's data names no number to show: the two lines in the people's own terms, from its module's account of
// its ways (the ties of the scorpion nomads, the forge giants and the arcanists check no threshold; the horse-folk, the roc riders and the
// lion-guardians have no value, no land layer and no tie).
export const PANEL_BRINGS = {
  suunaq: [null, 'Each realm under Safe Passage pays us; the rest are raided at the dark of the moon.'],
  dunorar: [null, 'A late client pledges a state; a pledge unpaid for a year is kept.'],
  arcanists: [null, 'A warded realm\'s land holds against the other peoples\' marks.'],
  esiroth: ['The riders hire their spears to princes who grant pasture.', 'Pasture granted for five years becomes their plain.'],
  baazir: ['The riders sell their sight to realms at war.', 'Eyries rise on any peak a roc can reach, whoever owns the vale.'],
  shemaar: ['A riddle is asked of every host that would pass; who answers, passes.', 'A watch over a foreign tomb held for ten years gives a claim.'],
};
