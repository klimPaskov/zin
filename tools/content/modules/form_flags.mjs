// The per-form flags still to draw, and what a realm flies meanwhile (owner answer 402, 4 December 2026, in the manner of answer 237).
// A realm shows gfx/flags/TAG_<form>.tga for its ruling form of rule; every form a realm can reach (modules/ideologies.mjs reachOf) stays
// reachable whether or not that flag is drawn. For a reachable form whose flag is not drawn yet, the approved stand-in is the realm's
// start flag, TAG.tga: the game flies it when TAG_<form>.tga is missing, so no file is copied. Answer 402 allows that stand-in only as
// declared pending art, so every build lists each one here, and the list shrinks as the flags land.
//
//   docs/design/form_flags_pending.csv   tag, country, form, start_form, stand_in, status: one row per reachable form flag not drawn
//
// The start form needs no row: its flag is TAG.tga itself. A realm whose start flag is missing too has stand_in "none" (that flag is its
// own pending row in docs/plans/zin-art/pending_from_integration.md). Rows run in the flag lanes' drawing order, Temple first (answer 402).
import { existsSync } from 'node:fs';
import path from 'node:path';
import { FORM_KEYS } from './ideologies.mjs';

export const PENDING_FILE = 'docs/design/form_flags_pending.csv';
// The order the flag lanes draw the per-form flags in: Temple first (answer 402), then the other forms in their own order.
export const DRAW_ORDER = ['temple', ...FORM_KEYS.filter(f => f !== 'temple')];

// rows: [{ tag, country, form, start_form, stand_in }] for every reachable form flag not drawn. hasFlag(name) tells whether
// gfx/flags/<name> is in the mod (or staged by this build).
export function formFlagStandIns(countries, table, hasFlag) {
  const rows = [];
  for (const c of countries) {
    const t = table.get(c.tag), start = hasFlag(`${c.tag}.tga`);
    for (const form of t.reach) {
      if (form === t.ideology || hasFlag(`${c.tag}_${form}.tga`)) continue;
      rows.push({ tag: c.tag, country: c.name.replace(/,/g, ' '), form, start_form: t.ideology, stand_in: start ? `${c.tag}.tga` : 'none' });
    }
  }
  const rank = f => DRAW_ORDER.indexOf(f);
  return rows.sort((a, b) => rank(a.form) - rank(b.form) || a.tag.localeCompare(b.tag));
}

// Writes the pending table and returns its counts by form. root is the mod (the drawn per-form flags live in its gfx/flags); the start
// flags this build stages count as drawn.
export function writeFormFlagsPending(staged, countries, table, { root }) {
  const hasFlag = name => staged.files.has(`gfx/flags/${name}`) || existsSync(path.join(root, 'gfx/flags', name));
  const rows = formFlagStandIns(countries, table, hasFlag);
  staged.text(PENDING_FILE, 'tag,country,form,start_form,stand_in,status\n' + rows.map(r => `${r.tag},${r.country},${r.form},${r.start_form},${r.stand_in},pending`).join('\n'));
  const byForm = Object.fromEntries(DRAW_ORDER.map(f => [f, rows.filter(r => r.form === f).length]));
  return { pending: rows.length, byForm, noStartFlag: rows.filter(r => r.stand_in === 'none').length };
}
