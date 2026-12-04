// Catalog focus badges (K195; docs/plans/zin-art/k195_one_hand.md): the shared catalog focus icons drawn as framed badges in the one
// hand of the focus pictures. A catalog key is one emblem today, and that emblem serves three sprites: the focus icon, the idea picture
// and the round law cut (modules/presentation.mjs). Only the focus sprite takes the badge: ideas take no frame and laws keep their
// simple round one (K156), so those two keep the emblem.
//
// The sheets are listed in data/focus_catalog_badges.json, twelve badges a sheet on a key colour, cut along their own outline by
// lib/badge_cut.mjs like the per-focus badge sheets. A sheet ships nothing until its status is `accepted`, its picture is in the art
// store as focus/<sheet>.png and provenance.jsonl holds its accepted review line, so the build is unchanged until then.
import { readFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { cutBadgeSheet } from './badge_cut.mjs';

export const CATALOG_BADGES_FILE = fileURLToPath(new URL('../data/focus_catalog_badges.json', import.meta.url));
export const CATALOG_BADGE_STATUS = ['planned', 'accepted'];
export const catalogBadgeRaw = sheet => `focus/${sheet.sheet}.png`;

export function loadCatalogBadges(file = CATALOG_BADGES_FILE) {
  return existsSync(file) ? JSON.parse(readFileSync(file, 'utf8')) : { sheets: [] };
}

// The keys an accepted sheet ships: all its keys but those the review held back (`exclude`), which keep their emblem.
export const catalogBadgeKeys = sheet => (sheet.status === 'accepted' ? sheet.keys.filter(k => !(sheet.exclude ?? []).includes(k)) : []);

// Problems of the sheet list, as sentences. `iconKeys` are the catalog keys (presentation-cells.json), `families` the frame families
// (focus_badges.json). A key may stand on one sheet only, so a badge is never cut twice.
export function checkCatalogBadges(sheets, iconKeys, families) {
  const out = [], known = new Set(iconKeys), seen = new Map();
  for (const s of sheets) {
    const at = s.sheet ?? '(unnamed sheet)';
    if (!/^focus-catalog-b\d{2}$/.test(s.sheet ?? '')) out.push(`${at}: a catalog badge sheet is named focus-catalog-b<nn>`);
    if (!CATALOG_BADGE_STATUS.includes(s.status)) out.push(`${at}: status ${s.status} is not one of ${CATALOG_BADGE_STATUS.join(', ')}`);
    if (!Number.isInteger(s.cols) || s.cols < 1 || !Number.isInteger(s.rows) || s.rows < 1) out.push(`${at}: cols and rows are whole numbers above zero`);
    else if (s.keys.length > s.cols * s.rows || s.keys.length <= s.cols * (s.rows - 1)) out.push(`${at}: ${s.keys.length} keys do not fill a grid of ${s.cols} by ${s.rows}`);
    if ((s.frames ?? []).length !== s.keys.length) out.push(`${at}: ${s.keys.length} keys but ${(s.frames ?? []).length} frames`);
    for (const f of s.frames ?? []) if (!(f in families)) out.push(`${at}: unknown frame family ${f}`);
    for (const k of s.keys) {
      if (!known.has(k)) out.push(`${at}: ${k} is not a catalog key`);
      if (seen.has(k)) out.push(`${at}: ${k} is already on ${seen.get(k)}`); else seen.set(k, at);
    }
    for (const k of s.exclude ?? []) if (!s.keys.includes(k)) out.push(`${at}: excluded key ${k} is not on the sheet`);
  }
  return out;
}

// Cuts one sheet into its shipped badges: key -> { buf (RGBA, w x h), cell, alpha ('sheet' or 'key') }. Held-back keys are left out.
export async function cutCatalogBadges(file, sheet, { w, h }) {
  const { pieces, report } = await cutBadgeSheet(file, { cols: sheet.cols, keys: sheet.keys }, { w, h });
  const held = new Set(sheet.exclude ?? []), out = new Map();
  for (const p of pieces) if (!held.has(p.key)) out.set(p.key, { buf: p.buf, cell: p.cell, alpha: report.alpha });
  return out;
}
