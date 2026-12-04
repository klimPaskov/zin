// Text contrast of coloured figures and labels per ground (owner's brief of 21 November 2026, section 11: "Improve the readability of
// values, statuses, tooltips and other indicators"; audit docs/plans/audit_20261121/interface.md section 7; docs/plans/ui_fixes/README.md
// section 3). Every pair of data/ui/text_contrast_pairs.json is measured on the colours the build writes into interface/zz_zin_textcolors.gfx.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { tokenRgb, textColoursGfx } from './modules/ui.mjs';

const json = rel => JSON.parse(readFileSync(new URL(rel, import.meta.url), 'utf8'));
const TC = json('./data/ui/textcolors.json'), DESIGN = json('./data/ui/design_system.json'), PAIRS = json('./data/ui/text_contrast_pairs.json');

const lin = v => { const c = v / 255; return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; };
const lum = ([r, g, b]) => 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
export const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };

// The colour a code draws in a face: the face's own textcolors block (or its listed codes, which take the fontColours tokens), else the
// global block. A face with no block of its own (null: any face the file does not redefine) takes the global block.
export function codeColour(font, code, tc = TC, design = DESIGN) {
  const f = font && [...tc.fontColours.fonts, ...tc.aliases.fonts].find(x => x.name === font);
  if (font && !f) throw new Error(`no face ${font} in textcolors.json`);
  const own = f?.textcolors ?? (f?.codes ? Object.fromEntries(f.codes.map(c => [c, tc.fontColours.codes[c]])) : {});
  const ref = own[code] ?? tc.global.codes[code];
  if (!ref) throw new Error(`no colour for ${code} in ${font ?? 'the global block'}`);
  return tokenRgb(ref, design);
}
const ground = (name, design = DESIGN) => PAIRS.grounds[name]?.rgb ?? tokenRgb(name, design);

function failures(tc = TC, design = DESIGN) {
  const out = [];
  const check = (where, font, code, g) => {
    const r = ratio(codeColour(font, code, tc, design), ground(g, design));
    if (r < PAIRS.minimum) out.push(`${where}: ${code} in ${font ?? 'global'} on ${g} ${r.toFixed(2)}`);
  };
  for (const p of PAIRS.audit) check(p.where, p.font, p.code, p.ground);
  const D = PAIRS.matrix.dark, L = PAIRS.matrix.light;
  for (const f of D.fonts) for (const c of D.codes) for (const g of D.grounds) check('dark matrix', f, c, g);
  for (const f of L.fonts) for (const c of [...L.codes, ...L.inkCodes]) for (const g of L.grounds) check('light matrix', f, c, g);
  return out;
}

test('Text contrast: every listed pair, the audit\'s five failures included, is at least the minimum on its ground', () => {
  assert.deepEqual(failures(), []);
  assert(PAIRS.audit.filter(p => p.measuredBefore && p.measuredBefore < 4.5).length >= 5, 'the audit\'s five measured failures are listed');
});

test('Text contrast: red, green and gold keep their meaning (hue) on both grounds', () => {
  const hue = ([r, g, b]) => { const mx = Math.max(r, g, b), mn = Math.min(r, g, b), d = mx - mn; if (!d) return null; const h = mx === r ? ((g - b) / d) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; return (h * 60 + 360) % 360; };
  const near = (h, want, tol) => h !== null && Math.min(Math.abs(h - want), 360 - Math.abs(h - want)) <= tol;
  for (const font of [null, 'zin_ink_24header', 'hoi4_typewriter16']) {
    assert(near(hue(codeColour(font, 'R')), 5, 15), `R stays red in ${font}`);
    assert(near(hue(codeColour(font, 'G')), 110, 25), `G stays green in ${font}`);
    assert(near(hue(codeColour(font, 'Y')), 40, 15), `Y stays gold in ${font}`);
  }
});

test('Text contrast: the written file carries the ink faces and the lighter red; negatives find the old colours', () => {
  const gfx = textColoursGfx();
  for (const f of ['zin_ink_18mbs', 'zin_ink_24header']) assert(gfx.includes(`name = "${f}"`), f);
  assert(gfx.includes(`R = { ${tokenRgb('semantic.text.danger').join(' ')} }`));
  // negative: the colours before this change fail where the audit measured them
  const old = JSON.parse(JSON.stringify(TC));
  for (const block of [old.global.codes, old.fontColours.codes]) Object.assign(block, { G: 'semantic.state.good', R: 'semantic.state.danger', O: 'semantic.state.warning' });
  assert(failures(old).some(f => f.includes('-33')), 'negative: the old R fails on the Craft navy');
  const typewriter = old.aliases.fonts.find(f => f.name === 'hoi4_typewriter16');
  typewriter.textcolors = { ...typewriter.textcolors, Y: { vanilla: [238, 201, 35] } };
  assert(failures(old).some(f => f.includes('Y in hoi4_typewriter16')), 'negative: the base game\'s typewriter yellow fails on vellum');
});

// Long-run fault L5 (23 November 2026): the peace result window wrote the realms' names, which its text colours Y, in vic_22, whose Y is
// the light global gilt, on its vellum (1.15:1). Every text box that sets the ink code (a light plate) in the windows the builder writes
// draws in a face of the light matrix, whose every code is ink (lib/ink_faces.mjs moves them; this holds it for any new element).
test('Text contrast: every ink text box of the written windows draws in an ink face (long-run fault L5)', async () => {
  const { existsSync } = await import('node:fs');
  const { GAME } = await import('./lib/paths.mjs');
  if (!existsSync(`${GAME}/interface/popupwindow.gui`)) return;
  const { militaryOverrides, loadMilitaryUi, loadCourtWindows } = await import('./modules/ui_military.mjs');
  const { loadChancery, REALM_GUI_TEXT } = await import('./modules/ui_chancery.mjs');
  const { EVENT_WINDOW, EVENT_WINDOW_LEADER, EVENT_WINDOW_NEWS } = await import('./modules/ui_dialogs.mjs');
  const { inkTextElements, inkFaces } = await import('./lib/ink_faces.mjs');
  const files = militaryOverrides(loadMilitaryUi(), loadChancery(), undefined, loadCourtWindows()).files;
  for (const [k, v] of Object.entries({ EVENT_WINDOW, EVENT_WINDOW_LEADER, EVENT_WINDOW_NEWS })) files.set(k, v);
  if (typeof REALM_GUI_TEXT === 'string') files.set('zin_politics_realm.gui', REALM_GUI_TEXT);
  const ink = new Set(PAIRS.matrix.light.fonts), found = inkTextElements(files);
  assert(found.some(e => e.name === 'description' && e.file === 'interface/popupwindow.gui'), 'the peace result description is found');
  assert.deepEqual(found.filter(e => !ink.has(e.font)).map(e => `${e.file} ${e.name}: ${e.font}`), []);
  // negative: the peace result description as the base layout writes it is caught, and inkFaces moves it
  const old = '\t\tinstantTextBoxType = {\n\t\t\tname = "description"\n\t\t\ttext_color_code = "b"\n\t\t\tfont = "vic_22"\n\t\t}\n';
  assert.equal(inkTextElements(new Map([['x', old]]))[0].font, 'vic_22');
  assert.equal(inkTextElements(new Map([['x', inkFaces(old)]]))[0].font, 'zin_ink_22');
});
