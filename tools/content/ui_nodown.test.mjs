// Tiled backgrounds never darken when clicked (owner review 5 November 2026: the focus screen turned dark on every click).
// Vanilla gives its tiled window and board sprites effectFile = "gfx/FX/buttonstate_nodowneffect.lua", because a container's
// background takes the press of a drag or click; a ZIN sprite that stands in for one must carry the same effect.
import test from 'node:test';
import assert from 'node:assert/strict';
import { chanceryGfx } from './modules/ui_chancery.mjs';
import { dialogsGfx } from './modules/ui_dialogs.mjs';
import { frontendGfx } from './modules/ui_frontend.mjs';
import { researchGfx } from './modules/ui_research.mjs';

const NODOWN = 'effectFile = "gfx/FX/buttonstate_nodowneffect.lua"';
const sprite = { kind: 'cornered', name: 'GFX_zin_test_board', size: [64, 64], texture: 'gfx/interface/zin/test.dds', border: 8 };

test('every ZIN writer of tiled backgrounds gives them the no-press effect', () => {
  for (const [name, write] of Object.entries({ chanceryGfx, dialogsGfx, frontendGfx, researchGfx })) {
    const text = write([sprite]);
    const block = /corneredTileSpriteType = \{[\s\S]*?\n\t\}/.exec(text)?.[0];
    assert.ok(block, `${name} writes a corneredTileSpriteType`);
    assert.ok(block.includes(NODOWN), `${name}: a tiled background without the no-press effect darkens on every click`);
  }
});
