// The bulk redraw's event pictures (modules/event_bulk_art.mjs): an accepted picture ships as a 420 x 352 DXT1 file with its sprite,
// and its events' picture lines point at it; an unaccepted picture ships nothing and changes no event.
import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import os from 'node:os';
import path from 'node:path';
import sharp from 'sharp';
import { Staged } from './lib/core.mjs';
import { applyEventBulkArt, setEventPicture, sprite, texture, GFX_FILE, MANIFEST } from './modules/event_bulk_art.mjs';

const EVENTS = `add_namespace = zin_x
country_event = {
\tid = zin_x.1
\ttitle = zin_x.1.t
\tpicture = GFX_zin_evt_generic_sea
\toption = { name = zin_x.1.a }
}
country_event = {
\tid = zin_x.10
\ttitle = zin_x.10.t
\tpicture = GFX_zin_evt_generic_court
}
news_event = {
\tid = zin_x.2
\ttitle = zin_x.2.t
}
`;

test('setEventPicture changes only the named event, and adds a picture line where there is none', () => {
  const a = setEventPicture(EVENTS, 'zin_x.1', 'GFX_new');
  assert.match(a, /id = zin_x\.1\n\ttitle = zin_x\.1\.t\n\tpicture = GFX_new/);
  assert.match(a, /id = zin_x\.10\n\ttitle = zin_x\.10\.t\n\tpicture = GFX_zin_evt_generic_court/);
  const b = setEventPicture(EVENTS, 'zin_x.2', 'GFX_new');
  assert.match(b, /\tid = zin_x\.2\n\tpicture = GFX_new\n\ttitle = zin_x\.2\.t/);
  assert.equal(setEventPicture(EVENTS, 'zin_x.3', 'GFX_new'), null);
});

test('an accepted picture ships with its sprite and repoints its events; an unaccepted one does nothing', async () => {
  const dir = mkdtempSync(path.join(os.tmpdir(), 'zin-evbulk-'));
  const png = await sharp({ create: { width: 1536, height: 1024, channels: 3, background: '#7a3020' } }).png().toBuffer();
  writeFileSync(path.join(dir, 'a.png'), png);
  writeFileSync(path.join(dir, 'b.png'), await sharp({ create: { width: 1536, height: 1024, channels: 3, background: '#203070' } }).png().toBuffer());
  const file = rel => path.join(dir, path.basename(rel));
  const shaOf = createHash('sha256').update(png).digest('hex');
  const provenance = [{ id: 'review-assets_bulk.event.a', out: 'art/source/events/bulk/a.png', sha256: shaOf, accepted: true, reviewer: 'test' }];
  const data = { pictures: [{ key: 'a', events: ['zin_x.1', 'zin_x.2'], source: 'events/bulk/a.png' }, { key: 'b', events: ['zin_x.10'], source: 'events/bulk/b.png' }] };
  const staged = new Staged();
  staged.text('events/zin_x.txt', EVENTS);
  const r = await applyEventBulkArt(staged, { file, provenance, data });
  assert.equal(r.shipped, 1);
  assert.match(r.held.join('\n'), /^b: .*not accepted/m);
  assert.ok(staged.files.get(texture('a')).length > 0);
  assert.equal(staged.files.has(texture('b')), false);
  assert.match(staged.files.get(GFX_FILE).toString(), new RegExp(`name = "${sprite('a')}"`));
  const ev = staged.files.get('events/zin_x.txt').toString();
  assert.equal((ev.match(new RegExp(sprite('a'), 'g')) ?? []).length, 2);
  assert.match(ev, /picture = GFX_zin_evt_generic_court/);
  assert.equal(JSON.parse(staged.files.get(MANIFEST).toString()).files[0].ops[0], 'centre crop 1222x1024');
});
