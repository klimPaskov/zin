// The age plate in the top bar's corner (run b1, 23 November 2026: "4A 1748" ran into the realm sign over the plate's left end and the
// new-entry jewel at its right end). The year's text box starts after the sign, holds the widest year the game writes in the face it is
// drawn in, and the jewel, a badge on the plate's top edge at its right end, lies clear of the drawn text.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { X10, X10_ON, x10Geometry } from './modules/ui_topbar_x10.mjs';
import { DATA as TOPBAR } from './modules/ui_topbar.mjs';
import { readFileSync, existsSync } from 'node:fs';
import { faceFont, fontIndex } from './lib/gui_lint.mjs';
import { ZIN } from './lib/paths.mjs';

test('the age text clears the realm sign and the new-entry jewel and holds the widest year', { skip: !X10_ON && 'the corner strip is off' }, async () => {
  const XF = X10.layout.strip, age = x10Geometry(TOPBAR, TOPBAR).strip.age;
  const [tx, , tw] = age.text, [sx] = age.sign, [lx, ly, lw] = age.label;
  assert.ok(tx >= sx + XF.sign, `the text starts at ${tx}, the sign ends at ${sx + XF.sign}`);
  // the ink faces are written into interface/zz_zin_textcolors.gfx by the build; the applied copy names the glyph table they draw
  const gfx = `${ZIN}/interface/zz_zin_textcolors.gfx`;
  const index = fontIndex({ staged: existsSync(gfx) ? new Map([['interface/zz_zin_textcolors.gfx', readFileSync(gfx, 'utf8')]]) : new Map() });
  const font = await faceFont(XF.face, { index });
  assert.ok(font, `the face ${XF.face} is built`);
  // the year is four digits for the whole game (4A 1748 to 4A 1999); the widest digits make the widest year
  const widest = Math.max(...['4A 1748', '4A 1888', '4A 1999', '4A 1900'].map(s => font.width(s)));
  assert.ok(widest <= tw, `"4A" and the widest year draw ${widest} px in a ${tw} px box`);
  // the drawn text, centred in its box, and the jewel (ui.mjs: x = label end - new / 2, y = label top - new + 2)
  const textL = tx + (tw - widest) / 2, textR = textL + widest;
  const jewelL = lx + lw - XF.new / 2, jewelB = ly - XF.new + 2 + XF.new;
  const capTop = ly + Math.round((XF.label.height - XF.textHeight) / 2);
  assert.ok(jewelL >= textR - 1 || jewelB <= capTop + 2, `the jewel (${jewelL}, bottom ${jewelB}) lies over the year (${textL} to ${textR}, top ${capTop})`);
});
