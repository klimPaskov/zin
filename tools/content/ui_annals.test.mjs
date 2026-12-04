// The Annals windows (the career profile, its Deeds panel and the playthrough overview) and the pause menu's way to them: interface round 3, lane C,
// owner answer 230. data/ui/economy_windows.json lays them out; the mod's deeds are listed in the career profile's awards panel.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { GAME, ZIN } from './lib/paths.mjs';
import { loadFontFile } from './lib/fontmetrics.mjs';
import { militaryOverrides } from './modules/ui_military.mjs';
import { loadEconomyWindows } from './modules/ui_layout.mjs';

const CP = 'interface/career_profile/';
const have = existsSync(`${GAME}/${CP}career_profile_view.gui`);
const files = () => militaryOverrides().files;
const el = (text, name, nth = 0) => {
  const hits = [...text.matchAll(new RegExp(`\\n[\\t ]*name\\s*=\\s*"${name}"`, 'g'))];
  assert.ok(hits.length > nth, `${name} #${nth}`);
  const open = text.lastIndexOf('{', hits[nth].index);
  let d = 0, i = open;
  for (; i < text.length; i++) { if (text[i] === '{') d++; else if (text[i] === '}' && --d === 0) break; }
  return text.slice(open, i + 1);
};
const num = (b, re) => { const m = re.exec(b); assert.ok(m, `${re}`); return Number(m[1]); };
const pos = b => [num(b, /position\s*=\s*\{\s*x\s*=\s*(-?\d+)/), num(b, /position\s*=\s*\{\s*x\s*=\s*-?\d+\s*y\s*=\s*(-?\d+)/)];
const size = b => [num(b, /size\s*=\s*\{\s*width\s*=\s*(\d+)/), num(b, /size\s*=\s*\{\s*width\s*=\s*\d+\s*height\s*=\s*(\d+)/)];

test('Annals: both windows stand on one solid plate of their own size, only the Deeds tab (and, at the end of a reign, the Reckoning) shown', { skip: !have }, () => {
  const f = files(), view = f.get(`${CP}career_profile_view.gui`), over = f.get(`${CP}playthrough_overview_window.gui`);
  for (const [text, root] of [[view, 'career_profile_general_view'], [over, 'playthrough_overview_window']]) {
    const [w, h] = size(el(text, root));
    assert.match(el(text, 'Background'), new RegExp(`GFX_zin_plate_${w}x${h}`), `${root}: a plate of its size`);
    assert.doesNotMatch(text.slice(text.indexOf(`name = "${root}"`)), /GFX_career_profile_bg|GFX_playthrough_stats_bg|GFX_profile_button_tab|GFX_profile_button_close/, `${root}: no base chrome`);
    // the title plate and its words, the close button on the kit's
    assert.match(text, /name = "zin_career_title"[\s\S]*?text = "ZIN_CAREER_TITLE"/);
    assert.match(el(text, 'close_button'), /GFX_zin_kit_close/);
    // a window fits 1280 x 720 whole, centred on the screen
    assert.ok(w <= 1280 && h <= 720, `${root} ${w} x ${h}`);
    assert.match(el(text, root), /Orientation = center/i);
  }
  const hidden = (text, name) => { const b = el(text, name); return pos(b)[1] >= 2000 && /hide = yes/.test(b); };
  for (const n of ['career_profile_tab_button', 'awards_tab_button_star', 'profile_picture_tab_button']) assert.ok(hidden(view, n), `${n} parked`);
  assert.ok(hidden(view, 'player_header'), 'the Paradox account header parked');
  assert.ok(!hidden(view, 'awards_tab_button'), 'Deeds shown');
  for (const n of ['statistics_tab_button', 'awards_tab_button_star']) assert.ok(hidden(over, n), `${n} parked`);
  for (const n of ['awards_tab_button', 'end_game_tab_button']) assert.ok(!hidden(over, n), `${n} shown`);
  // the tab panels lie inside the plate's field, under the tabs; the overview leaves room for its buttons
  const [vw, vh] = size(el(view, 'career_profile_general_view')), [px, py] = pos(el(view, 'tab_panels')), [pw, ph] = size(el(view, 'tab_panels'));
  assert.ok(py >= 48 + 36 && py + ph <= vh - 40 && pw <= vw - 52, `the career panels ${pw} x ${ph} at ${py}`);
  const [ow, oh] = size(el(over, 'playthrough_overview_window')), [, oy] = pos(el(over, 'tab_panels')), [, oph] = size(el(over, 'tab_panels'));
  const by = -pos(el(over, 'continue_button'))[1];
  assert.ok(oy + oph <= oh - by, `the overview's panels end over its buttons (${oy + oph} < ${oh - by})`);
  for (const n of ['continue_button', 'exit_to_menu_button', 'quit_button']) { const [bx] = pos(el(over, n)); assert.ok(ow / 2 + bx + 148 <= ow - 26, `${n} inside the field`); }
});

test('Deeds: a deed is one kit row with its icon, its name in gold and two lines of description, the list scrolls on the kit slider; every real deed text fits', { skip: !have }, async () => {
  const text = files().get(`${CP}awards_view.gui`), item = el(text, 'mod_achievement_item');
  const [iw, ih] = size(item);
  assert.match(el(item, 'Background'), new RegExp(`GFX_econ_row_${iw}x${ih}_ground`), 'the kit row at the deed\'s size');
  assert.match(el(text, 'career_profile_awards'), /verticalScrollbar = "zin_kit_vertical_slider"/);
  const icon = el(item, 'achievement_icon'), name = el(item, 'name'), desc = el(item, 'description'), [ix, iy] = pos(icon);
  assert.ok(ix - 32 >= 0 && iy - 32 >= 0 && iy + 32 <= ih, 'the 64 px icon stands whole inside the row');
  assert.ok(pos(name)[0] >= ix + 32 + 8 && pos(desc)[0] >= ix + 32 + 8, 'name and description start right of the icon');
  const nameW = num(name, /maxWidth = (\d+)/), descW = num(desc, /maxWidth = (\d+)/), descH = num(desc, /maxHeight = (\d+)/);
  assert.ok(pos(name)[0] + nameW <= iw - 16 && pos(desc)[0] + descW <= iw - 16, 'both inside the row, clear of the padlock');
  assert.ok(pos(name)[1] + num(name, /maxHeight = (\d+)/) <= pos(desc)[1], 'the name over the description');
  assert.ok(pos(desc)[1] + descH <= ih, 'the description inside the row');
  assert.match(name, /text_color_code = "Y"/);
  // the section's grid: one deed to a slot, the slot a little taller than the deed
  const grid = el(text, 'achievements'), [sw, sh] = [num(grid, /slotsize\s*=\s*\{\s*width\s*=\s*(\d+)/), num(grid, /slotsize\s*=\s*\{\s*width\s*=\s*\d+\s*height\s*=\s*(\d+)/)];
  assert.equal(num(grid, /max_slots_horizontal = (\d+)/), 1);
  assert.ok(sw >= iw && sh > ih && sh - ih <= 12, `slot ${sw} x ${sh} for a deed ${iw} x ${ih}`);
  // the real deeds' words (the deep past's nine; the others follow the same rules) fit their boxes: a name on one line, a description in two
  const fontOf = b => /font = "([^"]+)"/.exec(b)[1];
  const fName = await loadFontFile(`${ZIN}/gfx/fonts/${fontOf(name)}.fnt`), fDesc = await loadFontFile(`${ZIN}/gfx/fonts/${fontOf(desc)}.fnt`);
  const loc = readFileSync(`${ZIN}/localisation/english/zin_deep_past_l_english.yml`, 'utf8');
  const deeds = [...loc.matchAll(/^ (zin_ach_[a-z_]+)_NAME:\d* "(.*)"/gm)];
  assert.ok(deeds.length >= 9, `${deeds.length} deeds of the deep past`);
  for (const [, id, n] of deeds) {
    const d = new RegExp(`^ ${id}_DESC:\\d* "(.*)"`, 'm').exec(loc)[1];
    assert.ok(fName.width(n) + 2 <= nameW, `${id}: "${n}" is ${fName.width(n)} px, the box ${nameW}`);
    const lines = fDesc.wrap(d, descW).length;
    assert.ok(lines <= 2 && lines * 18 <= descH, `${id}: ${lines} lines of description in a box ${descH} tall`);
  }
  // a deed ruled out by the game rules dims under the base overlay with the padlock at its right end
  const lock = el(el(item, 'unavailable_overlay'), 'icon');
  assert.ok(pos(lock)[0] < 0 && /upper_right/i.test(lock), 'the padlock at the right end');
});

test('the pause menu lists Annals between Options and Resign, and the windows it opens are named in the override list', () => {
  const plan = readFileSync(new URL('./lib/ui_plan.mjs', import.meta.url), 'utf8');
  for (const f of ['career_profile_view', 'awards_view', 'playthrough_overview_window']) assert.match(plan, new RegExp(`interface/career_profile/${f}\\.gui`));
  const data = loadEconomyWindows();
  for (const f of ['career_profile_view', 'awards_view', 'playthrough_overview_window']) assert.ok(data.overrides[`${CP}${f}.gui`], f);
  assert.equal(data.loc.ZIN_CAREER_TITLE, 'Annals');
  assert.equal(data.replaceLoc.CAREER_PROFILE_AWARD_TAB_LABEL, 'Deeds');
  for (const k of ['MENU_BAR_CAREER_PROFILE', 'MENU_BAR_PLAYTHROUGH_STATS', 'CAREER_PROFILE_TITLE', 'PLAYTHROUGH_STATS_TITLE']) assert.equal(data.replaceLoc[k], 'Annals', k);
});
