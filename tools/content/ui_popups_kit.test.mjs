// The kit lane's generic popups of interface/popupwindow.gui (data/ui/popups_kit.json, merged into the court's entry by
// modules/ui_military.mjs loadCourtWindows): the two default popups (held until 23 November 2026) and the three window popups the
// base game's rule pass left on its grey slab (Focus Completed, research finished, facility captured; interface round 3, lane C).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { GAME } from './lib/paths.mjs';
import { militaryOverrides as builtOverrides, loadMilitaryUi, loadCourtWindows } from './modules/ui_military.mjs';
import { loadChancery } from './modules/ui_chancery.mjs';
import { topWindows } from './modules/ui_dialogs.mjs';

const POPUPS = 'interface/popupwindow.gui';
const have = existsSync(`${GAME}/${POPUPS}`);
// a kit piece drawn at a size of its own is its sized copy: read it as the piece it is cut from
const unsized = text => text.replace(/"GFX_econ_([a-z_]+?)_\d+x\d+(?:_ground)?"/g, '"GFX_zin_kit_$1"');
const built = () => unsized(builtOverrides(loadMilitaryUi(), loadChancery(), undefined, loadCourtWindows(), { overrides: {} }).files.get(POPUPS));
const pair = (s, key) => { const m = new RegExp(`\\n[\\t ]*${key}\\s*=\\s*\\{\\s*(?:x|width)\\s*=\\s*(-?\\d+)\\s*(?:y|height)\\s*=\\s*(-?\\d+)`).exec(s); return m && [Number(m[1]), Number(m[2])]; };
// a top-level window's text, from the window list of the dialogs' reader
const windowText = (text, name) => { const w = topWindows(text).find(x => x.name === name); assert.ok(w, `${name} is written`); return text.slice(w.start, w.end).replace(/#[^\n]*/g, ''); };
// the whole element named `n` inside a window text: its own lines and its children's
const whole = (w, n) => {
  const at = w.search(new RegExp(`\\n[\\t ]*name\\s*=\\s*"${n}"`));
  assert.ok(at >= 0, `${n} exists`);
  const t = [...w.slice(0, at).matchAll(/[A-Za-z]+Type\s*=\s*\{/g)].pop(), open = t.index + t[0].length - 1;
  let d = 0, i = open;
  for (; i < w.length; i++) { if (w[i] === '{') d++; else if (w[i] === '}' && --d === 0) break; }
  return '\n' + w.slice(open + 1, i);
};

// window: [height, the texts that must lie on a plate, the buttons, the base game's grey pieces that must be gone]
const KIT_POPUPS = {
  default_confirmation_popup: { H: 360, W: 480, texts: ['title', 'description'], buttons: ['decline_button', 'accept_button'], gone: [] },
  default_info_popup_window: { H: 298, W: 584, texts: ['title', 'description'], buttons: ['ok_button'], gone: [] },
  focus_finished_popup_window: { H: 300, W: 500, texts: ['title', 'focus_name'], buttons: ['details_button', 'ok_button'], gone: ['diplo_popup_header_bg', 'diplo_popup_bottom', 'focus_popup_bg'] },
  research_finished_popup_window: { H: 300, W: 500, texts: ['title', 'tech_name'], buttons: ['details_button', 'ok_button'], gone: ['diplo_popup_header_bg', 'diplo_popup_bottom'] },
  facility_captured_popup_window: { H: 300, W: 500, texts: ['title', 'description'], buttons: ['ok_button'], gone: ['diplo_popup_header_bg', 'diplo_popup_bottom'] },
};

test('the kit popups: a solid plate of the window size, every text on a plate, court tablets 8 px above the plate field foot, none of the base game grey pieces', { skip: !have }, () => {
  const text = built();
  for (const [win, { H, W, texts, buttons, gone }] of Object.entries(KIT_POPUPS)) {
    const w = windowText(text, win);
    assert.match(w, new RegExp(String.raw`background = \{\s*name = "Background"\s*quadTextureSprite\s*=\s*"GFX_zin_plate_${W}x${H}"`), `${win} stands on a solid ${W} x ${H} plate`);
    assert.doesNotMatch(w, /GFX_tiled_bg|GFX_tiled_window_pol_goal|GFX_agency_popup_bg|GFX_focus_popup_bg/, `${win} draws no grey slab or grey inset`);
    // the window's own lines (two tabs deep; every child is deeper)
    const own = w.replace(/\n\t{3,}[^\n]*/g, '');
    assert.equal(pair(own, 'size')[1], H, `${win} is ${H} px tall`);
    // the plates the window adds (every `zin_` container with its own ground) and the paper inset the base game names
    const plates = [...w.matchAll(/name = "(zin_[a-z_]+?)"\n/g)].map(m => m[1]).filter(n => !n.endsWith('_bg')).map(n => ({ n, b: whole(w, n) }))
      .map(({ b }) => ({ x: pair(b, 'position')[0], y: pair(b, 'position')[1], w: pair(b, 'size')[0], h: pair(b, 'size')[1] }));
    if (/name = "paper_background"/.test(w)) { const b = whole(w, 'paper_background'); plates.push({ x: pair(b, 'position')[0], y: pair(b, 'position')[1], w: pair(b, 'size')[0], h: pair(b, 'size')[1] }); assert.match(b, /GFX_zin_kit_well/, `${win}'s paper inset is a kit well`); }
    for (const t of texts) {
      const b = whole(w, t), [x, y] = pair(b, 'position'), tw = Number(/maxWidth = (\d+)/.exec(b)[1]), th = Number(/maxHeight = (\d+)/.exec(b)?.[1] ?? 20);
      assert.ok(plates.some(p => x >= p.x && y >= p.y && x + tw <= p.x + p.w && y + th <= p.y + p.h), `${win} ${t} (${x}, ${y}, ${tw} x ${th}) lies on a plate`);
    }
    for (const n of buttons) {
      const b = whole(w, n), [, y] = pair(b, 'position'), [, h] = pair(b, 'size');
      assert.match(b, /GFX_zin_court_tablet_\d+x36/, `${win} ${n} is a court tablet`);
      assert.equal(y + h, H - 48, `${win} ${n} stands 8 px above the plate's field foot (40 px up, ui_plates.mjs)`);
    }
    for (const g of gone) assert.match(whole(w, g), /GFX_zin_technology_blank/, `${win} ${g} is blank`);
    // the window is centred on the screen: its offset is half its size
    const [px, py] = pair(own, 'position') ?? [0, 0], [sw] = pair(own, 'size');
    if (/orientation\s*=\s*center/i.test(own) && !/origo\s*=\s*center/i.test(own)) assert.deepEqual([px, py], [-sw / 2, -H / 2], `${win} is centred`);
  }
});

test('no popup of the file names the kit slider as a text box\'s scrollbar (a text box takes only a plain scrollbarType; build 20 crashed at load)', { skip: !have }, () => {
  assert.doesNotMatch(built(), /scrollbartype\s*=\s*"zin_kit_[a-z_]*slider"/i);
});

test('the merged popup entry owns every kit popup, and the court keeps its own four', { skip: !have }, () => {
  const owned = new Set(loadCourtWindows().overrides[POPUPS].owns);
  for (const n of Object.keys(KIT_POPUPS)) assert.ok(owned.has(n), `${n} is owned by the merged popup entry`);
  const kit = JSON.parse(readFileSync(new URL('./data/ui/popups_kit.json', import.meta.url), 'utf8')).overrides[POPUPS];
  // four more keep the base game's windows and only have their title, text and button centred
  const centred = ['surrendered_country_popup', 'exile_country_popup', 'new_exiled_hosted_popup', 'political_goal_popup_window'];
  assert.deepEqual([...kit.owns].sort(), [...Object.keys(KIT_POPUPS), ...centred].sort(), 'the kit data owns the kit popups and the centred ones');
});

// The base-art popups (the lead's checklist of 4 December 2026): title and OK button centred on their own window, to 1 px.
test('the surrender, exile and political-goal popups: title and OK button centred on the window', { skip: !have }, () => {
  const text = built();
  for (const [win, W] of [['surrendered_country_popup', 520], ['exile_country_popup', 520], ['new_exiled_hosted_popup', 520], ['political_goal_popup_window', 500]]) {
    const w = windowText(text, win), title = whole(w, 'title'), ok = whole(w, 'ok_button');
    const tw = Number(/maxWidth\s*=\s*(\d+)/.exec(title)[1]);
    assert.ok(Math.abs(pair(title, 'position')[0] + tw / 2 - W / 2) <= 1, `${win} title`);
    assert.ok(Math.abs(pair(ok, 'position')[0] + 123 / 2 - W / 2) <= 1, `${win} OK`);
  }
});
