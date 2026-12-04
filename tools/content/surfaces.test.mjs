// docs/plans/interface_r3/surfaces.md (owner K190): the list of every surface a player can reach is the generator's output, so its counts
// cannot drift from the applied files and the lanes' data. After a build or a lane's change: node docs/plans/interface_r3/surfaces.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { GAME } from './lib/paths.mjs';

test('surfaces.md is what docs/plans/interface_r3/surfaces.mjs writes', { skip: !existsSync(`${GAME}/interface/topbar.gui`) && 'no installed game' }, async () => {
  const { surfacesRows, surfacesMarkdown, OUT } = await import('../../docs/plans/interface_r3/surfaces.mjs');
  const rows = surfacesRows();
  assert.ok(rows.length > 1500, `${rows.length} windows`);
  for (const r of rows) assert.ok(['accepted', 'captured', 'rebuilt', 'turned by rule', 'old look', 'hidden in ZIN'].includes(r.state) && ['yes', 'likely', 'rare', 'never'].includes(r.seen), `${r.file} ${r.window}`);
  assert.equal(readFileSync(OUT, 'utf8'), surfacesMarkdown(rows), 'surfaces.md is stale: run node docs/plans/interface_r3/surfaces.mjs');
});
