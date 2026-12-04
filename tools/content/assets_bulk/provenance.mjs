// Bulk asset redraw (owner answer 169): provenance lines. Every generation of the bulk lanes (imagegen feature slug assets_bulk)
// is recorded in art/source/provenance.jsonl as a sheet that is not yet accepted, read from the hoi4-imagegen ledger. A line
// already present (same id) is never written again, and nothing else in the file is touched: the script only appends.
//
//   node tools/content/assets_bulk/provenance.mjs            prints the lines it would append
//   node tools/content/assets_bulk/provenance.mjs --write    appends them
//
// Acceptance is a separate line written when the owner or the lead accepts a sheet (accept <candidate> <note>), with the
// reviewer and the reason, as the builders' acceptance() reads it (tools/content/modules/presentation.mjs).
import { readFileSync, appendFileSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../..');
const LEDGER = path.join(ROOT, '.hoi4-imagegen/ledger.jsonl');
const PROV = path.join(ROOT, 'art/source/provenance.jsonl');
// The feature slug whose generations are recorded: assets_bulk by default, or --slug <name> (the ship hulls are zin_ships).
const SLUG = (process.argv.find(a => a.startsWith('--slug=')) ?? '--slug=assets_bulk').slice(7);
const sha256File = f => createHash('sha256').update(readFileSync(f)).digest('hex');

// The family a sheet serves, from its asset name (focus_<tree>_bNN, idea_<family>_NN, event_NNN, lib_*).
export const sheetKind = asset => asset.startsWith('hull_') ? 'model_reference' : asset.endsWith('_first_ten') ? `${asset.replace(/_first_ten$/, '')}_sheet` : asset.startsWith('focus_') ? 'focus_sheet' : asset.startsWith('idea_') ? 'idea_sheet' : asset.startsWith('event_') ? 'event_sheet' : asset.startsWith('lib_') ? 'focus_library_sheet' : 'design_mockup';

export function pendingLines(note = 'Bulk asset redraw (owner answer 169): raw sheet, not cut, not installed; awaiting review') {
  const have = new Set(existsSync(PROV) ? readFileSync(PROV, 'utf8').split('\n').filter(Boolean).map(l => { try { return JSON.parse(l).id; } catch { return null; } }) : []);
  const out = [];
  for (const line of readFileSync(LEDGER, 'utf8').split('\n')) {
    if (!line.includes(`"asset_id":"${SLUG}.`) || !(line.includes('"kind":"generated"') || line.includes('"kind":"edited"'))) continue;
    const e = JSON.parse(line), d = e.data;
    const id = `${SLUG}.${d.candidate_id.split('.').slice(1).join('.')}`;
    if (have.has(id)) continue;
    const rel = `docs/assets/${SLUG}/source_png/${d.candidate_id.split('.').slice(1).join('.')}.png`;
    const file = path.join(ROOT, rel);
    if (!existsSync(file)) continue;
    out.push({
      id, out: rel, sha256: sha256File(file), model: d.model, provider: d.provider ?? 'chatgpt_login',
      providerRequestId: d.provider_request_id ?? null,
      references: (d.references ?? []).map(r => `${r.path} (${r.role})`),
      promptRecord: `docs/assets/${SLUG}/prompts/${d.candidate_id.split('.').slice(1).join('.')}.md`,
      imagegen: { tool: 'hoi4-imagegen', family: d.family, texture_kind: 'background', canvas: d.canvas, style_pack: d.profile?.style_pack ?? null, candidate: d.candidate_id, plan: d.plan_id, idempotencyKey: d.idempotency_key },
      kind: sheetKind(d.asset), accepted: false, note, at: e.ts,
    });
  }
  return out;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const lines = pendingLines(SLUG === 'zin_ships' ? '3D model reference picture of a ship hull (answer 176), from public-domain and openly licensed period references (docs/plans/assets_bulk/ships/refs.json); awaiting the approval of the lead' : undefined);
  if (process.argv.includes('--write')) { if (lines.length) appendFileSync(PROV, lines.map(l => JSON.stringify(l)).join('\n') + '\n'); console.log(`appended ${lines.length}`); }
  else for (const l of lines) console.log(JSON.stringify(l));
}
