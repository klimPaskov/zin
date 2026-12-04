// Bulk asset redraw (owner answer 182, the lead's order of 23 November 2026): the firearms and optics lint over the shipped art.
// Reads every accepted line of art/source/provenance.jsonl (not replaced or superseded), finds the prompt it was drawn from (its
// own, or the generation line with the same id, sha256 or output), and tests what the prompt asked to be drawn against the
// firearm and optic rules of subject_rules.mjs. A sheet prompt is split into its numbered items, so a hit names the item and,
// where the line lists its keys, the key; clauses that forbid a thing ("no firearms", "never a spyglass") are not requests and
// are left out. It also lints the shared subject files the builders draw from (focus, idea and event subjects).
//
//   node tools/content/assets_bulk/shipped_lint.mjs              prints the hits as JSON
//   node tools/content/assets_bulk/shipped_lint.mjs --write      also writes docs/plans/assets_bulk/shipped_firearms_optics.json
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { FIREARMS_OPTICS } from './subject_rules.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../..');
const json = p => JSON.parse(readFileSync(path.join(ROOT, p), 'utf8'));
const readLines = () => readFileSync(path.join(ROOT, 'art/source/provenance.jsonl'), 'utf8').split('\n').filter(Boolean).map(l => { try { return JSON.parse(l); } catch { return null; } }).filter(Boolean);

// A clause that forbids or excludes is not a request: "No firearms", "never a spyglass", "without guns", "avoid cannons".
const NEGATED = /\b(no|not|never|nor|without|avoid|instead of|rather than|free of|none)\b/i;
export function requested(text) {
  return text.split(/(?<=[.;:!?])\s+|\n+|,\s*(?=(?:no|not|never|nor|without)\b)/i).filter(c => c.trim() && !NEGATED.test(c));
}
// The numbered items of a sheet prompt: "1) a bell ...; 2) ..." or "1. ..." in a list.
export function items(prompt) {
  const out = [], re = /(?:^|[\s;:])(\d{1,2})[).]\s+([^]*?)(?=(?:[\s;:]\d{1,2}[).]\s)|$)/g;
  let m;
  while ((m = re.exec(prompt))) out.push({ n: Number(m[1]), text: m[2].split(/(?<=\.)\s+(?=[A-Z])/)[0] });
  return out;
}
export function hits(text) {
  const found = [];
  for (const clause of requested(text)) for (const [re, why] of FIREARMS_OPTICS) { const m = clause.match(re); if (m) found.push({ word: m[0], why, clause: clause.trim().slice(0, 240) }); }
  return found;
}

// The scan runs only when this file is the program, never when a test imports its helpers.
export function scan(lines = readLines()) {
  const promptOf = new Map();
  for (const e of lines) {
    const p = e.prompt ?? (e.promptRecord && existsSync(path.join(ROOT, e.promptRecord)) ? readFileSync(path.join(ROOT, e.promptRecord), 'utf8') : null);
    if (!p) continue;
    for (const k of [e.id, e.sha256, e.out]) if (k && !promptOf.has(k)) promptOf.set(k, p);
  }
  const retired = new Set(lines.filter(e => e.replacedBy || e.superseded_by || e.kind === 'retired').map(e => e.id));

  const report = { generated: 'tools/content/assets_bulk/shipped_lint.mjs', rules: FIREARMS_OPTICS.map(([re, why]) => ({ re: String(re), why })), shipped: [], subjects: [] };
  const seen = new Set();
  for (const e of lines) {
    if (e.accepted !== true || retired.has(e.id)) continue;
    const prompt = e.prompt ?? promptOf.get(e.id) ?? promptOf.get(e.sha256) ?? promptOf.get(e.out);
    if (!prompt || typeof prompt !== 'string') continue;
    const list = items(prompt);
    const parts = list.length >= 2 ? list.map(i => ({ n: i.n, key: e.keys?.[i.n - 1] ?? null, text: i.text })) : [{ n: null, key: e.keys?.[0] ?? null, text: prompt }];
    for (const part of parts) for (const h of hits(part.text)) {
      const id = `${e.id}|${part.n}|${h.word}`;
      if (seen.has(id)) continue;
      seen.add(id);
      report.shipped.push({ id: e.id, out: e.out, kind: e.kind ?? null, item: part.n, key: part.key, ...h });
    }
  }
  // The shared subject files the builders and the lanes draw from.
  for (const [file, list, field] of [['tools/content/data/focus_art_subjects.json', 'subjects', 'subject'], ['tools/content/data/idea_art_subjects.json', 'subjects', 'subject'], ['docs/plans/assets_bulk/event_scenes.json', 'scenes', 'scene']]) {
    if (!existsSync(path.join(ROOT, file))) continue;
    for (const s of json(file)[list]) for (const h of hits(s[field])) report.subjects.push({ file, key: s.key, ...h });
  }
  return report;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const report = scan();
  if (process.argv.includes('--write')) writeFileSync(path.join(ROOT, 'docs/plans/assets_bulk/shipped_firearms_optics.json'), JSON.stringify(report, null, 1) + '\n');
  console.log(JSON.stringify({ shipped: report.shipped.length, subjects: report.subjects.length }));
  for (const h of report.shipped) console.log(`SHIPPED ${h.id} #${h.item ?? '-'} ${h.key ?? ''} [${h.word}] ${h.clause}`);
  for (const h of report.subjects) console.log(`SUBJECT ${h.file} ${h.key} [${h.word}] ${h.clause}`);
}
