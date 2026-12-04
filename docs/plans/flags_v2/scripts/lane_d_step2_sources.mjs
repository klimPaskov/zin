// Haiku D, step 2: writes one page source layout per family (East, South, southern isles, Sun, Ember Lands) with the current cell for every
// government of every realm in that family. The cells come from the step-1 page sources (lane_d_152_1/2_sources.json), the answer 152
// cell changes on sheet 742 (Wahatud Light and Dominion, Verde Light), and the step-2 sheets 743 to 752, two realms to a sheet.
//   node docs/plans/flags_v2/scripts/lane_d_step2_sources.mjs <projectRoot> <production dir>
import fs from 'node:fs';
import path from 'node:path';

const [root, prodDir] = process.argv.slice(2);
const data = JSON.parse(fs.readFileSync(path.join(root, 'tools/content/data/world/heraldry_v2.json'), 'utf8').replace(/^﻿/, ''));
const SRC = 'docs/assets/flags_v2_prod/source_png';
const G = ['neutrality', 'democratic', 'fascism', 'communism'];

const base = {};
for (const f of ['lane_d_152_1_sources.json', 'lane_d_152_2_sources.json']) {
  for (const r of JSON.parse(fs.readFileSync(path.join(prodDir, f), 'utf8')).rows) base[r.tag] = r;
}
// The image tool numbers candidates per asset: a sheet redrawn after a fix is its second candidate (v2); a first draw is v1.
const VERSION = { 744: 'v2', 745: 'v2', 759: 'v2' };
// Sheet 755 is a 2x3 redraw (six cells); every other sheet is 2x4.
const SHAPE = { 755: { rows: 2, cols: 3 }, 759: { rows: 1, cols: 2 }, 770: { rows: 2, cols: 3 }, 772: { rows: 1, cols: 2 } };
const cell = (sheet, row, col) => ({ path: `${SRC}/prod_${sheet}-${VERSION[sheet] ?? 'v1'}.png`, row, col, ...(SHAPE[sheet] ?? { rows: 2, cols: 4 }) });

// Sheet 742: the answer 152 cell changes (Wahatud Light and Dominion, Verde Light).
// Cells replaced by a later sheet: sheet 742 (step 1) and sheet 753 (the redraw of Azano Wild, Naamis Shadow, Dwaarqaad Light and Shadow,
// Miaed Shadow and Lanuyo's three governments). Each entry is [sheet, row, col].
const override = {
  WAH: { democratic: [742, 0, 1], fascism: [742, 0, 2] },
  VER: { democratic: [742, 1, 1] },
  AZA: { neutrality: [753, 0, 0] },
  NAA: { communism: [753, 0, 1] },
  // Sheet 755 (the solid-silhouette and plain-wall redraw) replaces sheet 753's Dwaarqaad, Miaed and Lanuyo cells.
  DWA: { democratic: [755, 0, 0], communism: [755, 0, 1] },
  MIE: { communism: [755, 0, 2] },
  ENH: { neutrality: [755, 1, 0], democratic: [755, 1, 1], communism: [755, 1, 2] },
  // Sheet 754: Oxur Shadow (a red serpent in place of the bear) and Puvulan Wild (a bear's head in place of the eagle the first draw gave).
  // Sheet 759 (1x2): Oxur Dominion (a red flame on a gold circlet) and Oxur Shadow (the solid red serpent).
  OXU: { communism: [759, 0, 1], democratic: [758, 0, 0], fascism: [759, 0, 0] },
  PUV: { neutrality: [758, 0, 2], fascism: [758, 0, 3] },
  // Sheets 756 to 758: the solid one-colour finish round (Yongyong and Howan; Halia and Khorvrath; Oxur, Puvulan, Igara, Yeni Alang and Elvana).
  YON: { neutrality: [756, 0, 0], democratic: [756, 0, 1], fascism: [756, 0, 2], communism: [756, 0, 3] },
  HWN: { neutrality: [756, 1, 0], democratic: [756, 1, 1], fascism: [756, 1, 2], communism: [756, 1, 3] },
  HAL: { neutrality: [757, 0, 0], democratic: [757, 0, 1], fascism: [757, 0, 2], communism: [757, 0, 3] },
  KHO: { neutrality: [757, 1, 0], democratic: [757, 1, 1], fascism: [757, 1, 2], communism: [757, 1, 3] },
  IGA: { democratic: [758, 1, 0], communism: [758, 1, 1] },
  YEN: { democratic: [758, 1, 2] },
  ELV: { communism: [758, 1, 3] },
};

// Step-2 sheets: [sheet, realm in row 0, realm in row 1].
const STEP2 = [
  [743, 'AZA', 'MOS'], [744, 'NAA', 'NRS'], [745, 'OST', 'STA'], [746, 'DWA', 'MIE'], [747, 'ENH', 'HWN'],
  [748, 'YON', 'ELV'], [749, 'IGA', 'YEN'], [750, 'HAL', 'KHO'], [751, 'MIR', 'NAN'], [752, 'OXU', 'PUV'],
];
const newAt = {};
for (const [sheet, a, b] of STEP2) { newAt[a] = [sheet, 0]; newAt[b] = [sheet, 1]; }

const FAMILIES = {
  east: { label: 'East Lands', tags: ['AZA', 'MOS', 'NAA', 'NRS', 'OST', 'STA'] },
  south: { label: 'South Lands', tags: ['WAH', 'LUT', 'SHN', 'TUO', 'DWA', 'MIE'] },
  isles: { label: 'southern isles', tags: ['TAM', 'SDE', 'VER', 'ENH', 'HWN', 'YON'] },
  sun: { label: 'Lands of the Sun', tags: ['GAA', 'GOO', 'TOR', 'ELV', 'IGA', 'YEN'] },
  ember: { label: 'Ember Lands', tags: ['HAL', 'KHO', 'MIR', 'NAN', 'OXU', 'PUV'] },
};

// Round 3 (sheets 766 to 770, map r3_cell_map.json written by the round's sheet builder): the newest cell of each changed government, read before every older override.
// Round 4 (sheets 771 and 772, map r4_cell_map.json): worker 7's last round, read before round 3.
const R4 = JSON.parse(fs.readFileSync(path.join(prodDir, 'r4_cell_map.json'), 'utf8'));
const R3 = JSON.parse(fs.readFileSync(path.join(prodDir, 'r3_cell_map.json'), 'utf8'));
const rowFor = (tag) => {
  const cells = {};
  G.forEach((g, col) => {
    if (R4[tag]?.[g]) {
      const [sheet, row, c] = R4[tag][g];
      cells[g] = cell(sheet, row, c);
    } else if (R3[tag]?.[g]) {
      const [sheet, row, c] = R3[tag][g];
      cells[g] = cell(sheet, row, c);
    } else if (override[tag]?.[g]) {
      const [sheet, row, c] = override[tag][g];
      cells[g] = cell(sheet, row, c);
    } else if (newAt[tag]) {
      const [sheet, row] = newAt[tag];
      cells[g] = cell(sheet, row, col);
    } else {
      if (!base[tag]) throw new Error(`${tag}: no base cells`);
      cells[g] = base[tag].cells[g];
    }
  });
  return { name: data.realms[tag].name, tag, start: data.realms[tag].start, cells };
};

for (const [key, fam] of Object.entries(FAMILIES)) {
  const layout = {
    title: `Lane D, ${fam.label}: the answer 152 step-2 round, current accepted and new cells`,
    rows: fam.tags.map(rowFor),
  };
  const out = path.join(prodDir, `lane_d_step2_${key}_sources.json`);
  fs.writeFileSync(out, JSON.stringify(layout, null, 1) + '\n');
  console.log('wrote', path.basename(out), fam.tags.join(','));
}
