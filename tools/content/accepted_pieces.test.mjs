// The pieces route (lib/accepted_pieces.mjs): every focus and idea piece that ships traces to a sheet the assets lead passed
// (its batch status records a passing review) and to that sheet's acceptance line, byte for byte; no key ships twice; a piece
// whose bytes differ from its line is refused.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import path from 'node:path';
import { ZIN } from './lib/paths.mjs';
import { PIECES_ROUTE, pieceRel, pieceLine, loadPiece } from './lib/accepted_pieces.mjs';

const json = f => JSON.parse(readFileSync(f, 'utf8'));
const sha = b => createHash('sha256').update(b).digest('hex');
const prov = readFileSync(`${ZIN}/art/source/provenance.jsonl`, 'utf8').split('\n').filter(l => l.includes('"id":"review-assets_bulk.pieces.')).map(l => JSON.parse(l));
const B = `${ZIN}/docs/plans/assets_bulk/batches`;
const statuses = new Map(readdirSync(B).filter(n => /^b\d+\.status\.json$/.test(n)).map(n => [n.replace('.status.json', ''), json(`${B}/${n}`).sheets ?? {}]));
const FAM = { focus: { cells: 'focus_art_cells.json', size: [100, 88] }, idea: { cells: 'idea_art_cells.json', size: [65, 67] } };

for (const [family, F] of Object.entries(FAM)) {
  const cells = json(`${ZIN}/tools/content/data/${F.cells}`);
  const sheets = cells.sheets.filter(s => s.route === PIECES_ROUTE);

  test(`${family}: every shipped piece traces to a passed sheet and its acceptance line`, () => {
    assert.ok(sheets.length > 0, 'pieces sheets exist');
    for (const s of sheets) {
      assert.equal(s.status, 'accepted', s.sheet);
      const line = pieceLine(prov, family, s.sheet);
      assert.ok(line, `${s.sheet}: acceptance line`);
      const review = statuses.get(line.batch)?.[s.sheet]?.reviewed;
      assert.match(review?.result ?? '', /^pass/, `${s.sheet}: passed in ${line.batch}`);
      const ships = s.keys.filter(k => !(s.exclude ?? []).includes(k));
      assert.deepEqual(Object.keys(line.pieces).sort(), [...ships].sort(), `${s.sheet}: the line accepts exactly the shipped keys`);
      for (const k of ships) {
        const f = `${ZIN}/art/source/${pieceRel(family, k)}`;
        assert.ok(existsSync(f), `${k}: piece file`);
        assert.equal(sha(readFileSync(f)), line.pieces[k], `${k}: bytes match the acceptance line`);
      }
    }
  });

  test(`${family}: no key ships from two pieces sheets`, () => {
    const seen = new Map();
    for (const s of sheets) for (const k of s.keys.filter(x => !(s.exclude ?? []).includes(x))) {
      assert.ok(!seen.has(k), `${k} on ${seen.get(k)} and ${s.sheet}`);
      seen.set(k, s.sheet);
    }
  });

  test(`${family}: a piece whose bytes differ from its line is refused`, async () => {
    const s = sheets[0], k = s.keys.find(x => !(s.exclude ?? []).includes(x));
    const ok = await loadPiece(family, s.sheet, k, prov, { size: F.size });
    assert.equal(ok.rgba.length, F.size[0] * F.size[1] * 4);
    const forged = prov.map(l => (l.id === `review-assets_bulk.pieces.${family}.${s.sheet}` ? { ...l, pieces: { ...l.pieces, [k]: '0'.repeat(64) } } : l));
    await assert.rejects(loadPiece(family, s.sheet, k, forged, { size: F.size }), /not the accepted piece/);
    await assert.rejects(loadPiece(family, 'no-such-sheet', k, prov, { size: F.size }), /no accepting pieces line/);
  });
}
