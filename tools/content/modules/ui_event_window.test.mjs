// Tests of modules/ui_event_window.mjs and the event window C layout (data/ui/event_window_c.json, modules/ui_dialogs.mjs EVENT_WINDOW).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { DATA, BODY_SPRITE, GFX_FILE, MANIFEST, buildEventWindow } from './ui_event_window.mjs';
import { EVENT_WINDOW, EVENT_OPTION_ENTRY } from './ui_dialogs.mjs';
import { EVENT } from './presentation.mjs';
import { ddsInfo } from '../lib/dds_info.mjs';

const inside = ([x, y, w, h], [X, Y, W, H]) => x >= X && y >= Y && x + w <= X + W && y + h <= Y + H;

test('the body is staged at the window size, opaque, with its sprite and a manifest line that names its source', async () => {
  const files = new Map();
  const r = await buildEventWindow({ add: (p, b) => files.set(p, b) });
  const [w, h] = DATA.window.size, info = ddsInfo(files.get(r.textures[0]));
  assert.deepEqual([info.format, info.width, info.height], ['a8r8g8b8', w, h]);
  assert.match(files.get(GFX_FILE).toString(), new RegExp(`name = "${BODY_SPRITE}"`));
  const line = JSON.parse(files.get(MANIFEST).toString()).files[0];
  assert.ok(line.sources.every(s => typeof s === 'string' && s === line.source), 'sources are path strings');
  assert.ok(files.has(line.source), 'the source picture is staged');
});

test('the layout follows the body: the picture fills its recess uncropped, the text and the options stay in the right column', () => {
  const W = [0, 0, ...DATA.window.size], p = DATA.picture, v = DATA.vellum, o = DATA.options;
  assert.deepEqual(p.size, [EVENT.w, EVENT.h], 'the window shows the event picture at the size it is cut at');
  assert.ok(inside([...p.at, ...p.size], p.recess), 'the picture lies inside the recess');
  // the description lies on the body's painted vellum, or, in the tall form (K196, seven lines), on the kit vellum laid over it
  const ground = [...DATA.vellumGround.at, ...DATA.vellumGround.size];
  assert.ok(inside([...v.at, v.textWidth, v.size[1]], DATA.tall?.on ? ground : v.sheet), 'the description lies on the vellum');
  assert.ok(inside([...o.at, o.slot[0], (o.max - 1) * o.slot[1] + o.height], W), `${o.max} options fit the window`);
  assert.ok(o.at[1] >= v.at[1] + v.size[1], 'the options sit below the vellum, never over it');
  // the window hangs from the top centre under the top bar, and the engine elements keep their names
  assert.ok(DATA.window.top >= 120);
  for (const name of ['Title', 'btn_minimize', 'Description', 'event_picture', 'event_pic_clip', 'options_grid']) assert.match(EVENT_WINDOW, new RegExp(`name = "${name}"`));
  assert.match(EVENT_WINDOW, /Orientation = CENTER_UP/);
  // the text scrolls with the kit's text slider (a plain scrollbarType, owner answer 219) in the slider form (descriptionSlider), with the
  // kit scrollbar on a container in the others
  assert.match(EVENT_WINDOW, DATA.descriptionSlider?.on ? /scrollbartype = "zin_kit_text_slider"/ : /verticalScrollbar = "zin_kit_vertical_slider"/);
  assert.match(EVENT_OPTION_ENTRY, new RegExp(`size = \\{ width = ${o.slot[0]} height = ${o.height} \\}`));
});

test('the event window hangs under the age strip, which it never covers (K174: the strip right-aligned under the carved end)', async () => {
  const strip = JSON.parse(readFileSync(new URL('../data/ui/aoaz_bar.json', import.meta.url), 'utf8')).window;
  assert.ok(DATA.window.top >= strip.y + strip.h + 4, `the window starts at ${DATA.window.top}, the strip ends at ${strip.y + strip.h}`);
});
