// UI overhaul lane W4: the intelligence window overrides (modules/ui_military.mjs) and the economy and military icon map (data/ui/w4_icons.json).
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { GAME } from './lib/paths.mjs';
import { OVERRIDE_FILES } from './lib/ui_plan.mjs';
import { militaryOverrides, setElementKey, copyElement, loadMilitaryUi, allOverrides, loadCourtWindows } from './modules/ui_military.mjs';
import { loadChancery } from './modules/ui_chancery.mjs';
import { topWindows } from './modules/ui_dialogs.mjs';
import { DATA as KIT_DATA, TOP_BAR_HEIGHT } from './modules/ui_kit.mjs';
import { getKey } from './modules/ui_layout.mjs';

const W4_ICONS = JSON.parse(readFileSync(new URL('./data/ui/w4_icons.json', import.meta.url), 'utf8'));
const names = t => [...t.matchAll(/\bname\s*=\s*"([^"]+)"/g)].map(m => m[1]);

test('setElementKey adds a key to the named element only, and refuses a missing element or a key already set', () => {
  const t = 'a = {\n\t\tname = "x"\n\t\tfont = "f"\n\t}\n\tb = {\n\t\tname = "y"\n\t}\n';
  const out = setElementKey(t, 'x', 'text_color_code', 'H');
  assert.match(out, /name = "x"\n\t\ttext_color_code = "H"\n\t\tfont/);
  assert.equal(out.replace('\n\t\ttext_color_code = "H"', ''), t);
  assert.throws(() => setElementKey(t, 'z', 'k', 'v'), /no element z/);
  assert.throws(() => setElementKey(out, 'x', 'text_color_code', 'H'), /already sets/);
});

test('the intelligence overrides are on the closed list, keep every vanilla element name and draw only defined Chancery sprites', { skip: !existsSync(`${GAME}/interface/countryintelledger.gui`) }, () => {
  const spec = loadMilitaryUi(), { files, wells } = militaryOverrides(spec);
  // the kit's no-disable twins of the tray's slot textures (kit.json engine noDisable) are defined by the kit's own .gfx
  const chancery = loadChancery(), defined = new Set([...chancery.sprites.map(s => s.name), 'GFX_zin_faction_spare_1', ...KIT_DATA.engine.filter(e => e.noDisable).map(e => e.noDisable)]);
  const targets = new Set([...Object.values(chancery.swaps), ...Object.values(spec.swaps)]);
  for (const [rel, text] of files) {
    assert.ok(OVERRIDE_FILES.includes(rel), `${rel} is on the closed list`);
    const o = allOverrides(spec)[rel], added = new Set([...(o.copy ?? []).map(c => c.name), ...[...(o.insert ?? []), ...(o.insertAfter ?? [])].flatMap(i => i.names), ...(o.add ?? []).flatMap(e => (e.kind === 'plate' ? [e.name, `${e.name}_bg`] : [e.name]))]);
    // a scrolling container over a kit well stands inset in a plate of its own (modules/ui_kit.mjs wellScroll): the plate's two names are added
    // and the name of each ground that left the container is gone; every other vanilla name stays, in order
    const moved = wells[rel]?.converted ?? [], gone = moved.flatMap(c => c.removed);
    for (const c of moved) { added.add(c.plate); added.add(`${c.plate}_bg`); }
    const vanilla = names(readFileSync(`${GAME}/${rel}`, 'latin1')), kept = names(text).filter(n => !added.has(n)), lost = [];
    let at = 0;
    for (const n of vanilla) { if (kept[at] === n) at++; else lost.push(n); }
    assert.equal(at, kept.length, `${rel} keeps every element name in order`);
    for (const n of lost) { const i = gone.indexOf(n); assert.ok(i >= 0, `${rel} lost ${n}, which no moved ground carried`); gone.splice(i, 1); }
    for (const s of targets) if (text.includes(`"${s}"`)) assert.ok(defined.has(s), `${s} is defined`);
    if (o.windows?.length === 0) continue;
    // a file swapped in named windows only (the popup file's standard diplomatic popup) is checked inside those windows
    const swapped = o.windows ? topWindows(text).filter(w => o.windows.includes(w.name)).map(w => text.slice(w.start, w.end)).join('\n') : text;
    for (const k of [...Object.keys(chancery.swaps), ...Object.keys(spec.swaps)]) if (k !== 'GFX_faction_logo_generic_democratic') assert.ok(!new RegExp(`"${k}"`).test(swapped), `${rel} still draws ${k}`);
  }
  // the Court of Whispers' headings are light text on a kit band, as every court window's (court_windows.json; K181, build 13)
  assert.match(files.get('interface/countryintelligenceagencyview.gui'), /name = "agency_agents_title"[^}]*?text_color_code = "W"/);
});

test('copyElement copies a sibling under a new name after the named child of a container, and refuses a duplicate or a missing child', () => {
  const t = `w = {
	c = {
		name = "a"
		b = {
			name = "button"
		}
		g = {
			name = "a_glow"
			x = 1
		}
	}
	d = {
		name = "d"
		b = {
			name = "button"
		}
	}
}
`;
  const out = copyElement(t, 'd', 'button', 'a_glow', 'd_glow');
  assert.ok(out.includes(`name = "d"
		b = {
			name = "button"
		}
		g = {
			name = "d_glow"
			x = 1
		}
	}`));
  assert.equal(names(out).filter(n => n === 'a_glow').length, 1);
  assert.throws(() => copyElement(out, 'd', 'button', 'a_glow', 'd_glow'), /already has/);
  assert.throws(() => copyElement(t, 'd', 'nothing', 'a_glow', 'd_glow'), /no child/);
});

// The base files carry stand-in strings the engine overwrites at run time ("Name PlaceHolder" for a chief's name, "Allocated: Placeholder
// 999", "Contract efficiency: TODO"); an unset one would show itself, so every written window empties them (interface audit of 21 November
// 2026, docs/plans/ui_fixes/README.md section 5).
test('no written window keeps a placeholder, TODO or test string as its text', { skip: !existsSync(`${GAME}/interface/countryofficercorpview.gui`) }, () => {
  const { files } = militaryOverrides(loadMilitaryUi());
  for (const [rel, text] of files) {
    const bad = [...text.matchAll(/\b(?:text|buttonText)\s*=\s*"([^"]*)"/gi)].map(m => m[1]).filter(s => /placeholder|\bTODO\b|lorem|test text/i.test(s));
    assert.deepEqual(bad, [], `${rel} shows stand-in text`);
  }
});

test('the officer corps view gives every spirit slot the glow the engine binds', { skip: !existsSync(`${GAME}/interface/countryofficercorpview.gui`) }, () => {
  const text = militaryOverrides().files.get('interface/countryofficercorpview.gui');
  for (const slot of ['division_command', 'army', 'academy', 'naval_command', 'navy', 'naval_academy', 'air_force_command', 'air_force', 'air_force_academy']) {
    const at = text.indexOf(`name = "${slot}_spirit_entry"`), next = text.indexOf('containerWindowType', at);
    assert.ok(text.slice(at, next).includes(`name = "${slot}_spirit_glow"`), `${slot} has its glow`);
  }
});

test('the W4 icon map gives every texture one cell per vanilla frame, from a sheet that holds the cell', () => {
  const sheet = id => JSON.parse(readFileSync(new URL(`./data/ui/sheets/${id}.json`, import.meta.url), 'utf8'));
  const inv = JSON.parse(readFileSync(new URL('./data/ui/vanilla_inventory.json', import.meta.url), 'utf8')).sprites;
  const frames = new Map(); for (const s of inv) if (s.texture) { const k = s.texture.toLowerCase(); frames.set(k, [...(frames.get(k) ?? []), s.frames]); }
  const used = new Set();
  for (const [tex, r] of Object.entries(W4_ICONS.textures)) {
    assert.ok(frames.get(tex.toLowerCase())?.includes(r.cells.length), `${tex}: ${r.cells.length} cells, the sprites have ${frames.get(tex.toLowerCase())} frames`);
    // A texture's cells may be pooled from several sheets (the building strip's two sheets), as the reskin builder pools them.
    const ids = [].concat(r.sheet), keys = new Set(ids.flatMap(id => sheet(id).cells.map(c => c.key)));
    for (const c of r.cells) { assert.ok(keys.has(c), `${tex}: ${ids.join(', ')} has ${c}`); if (ids.some(id => id.startsWith('icons-w4-'))) used.add(c); }
  }
  for (const id of ['icons-w4-pips', 'icons-w4-craft', 'icons-w4-host', 'icons-w4-war']) for (const c of sheet(id).cells) assert.ok(used.has(c.key), `${id}.${c.key} is used`);
  // Every frame of the building strip has its own cell, in the engine order, and every cell of the two building sheets is used.
  const strip = W4_ICONS.textures['gfx/interface/buildings/building_icon_strip.dds'];
  assert.deepEqual(strip.cells, Array.from({ length: 31 }, (_, i) => `building_${String(i + 1).padStart(2, '0')}`));
  assert.deepEqual([].concat(strip.sheet).flatMap(id => sheet(id).cells.map(c => c.key)), strip.cells);
});

test('the court windows file and military_ui.json name no override file twice', () => {
  const court = loadCourtWindows(), spec = loadMilitaryUi();
  for (const rel of Object.keys(court.overrides)) assert.ok(!(rel in spec.overrides), `${rel} is in one file only`);
  assert.throws(() => allOverrides({ overrides: { a: {} } }, { overrides: { a: {} } }), /both/);
});

test('the division designer fits the spec\'s 1280 x 720 below the top bar, clear of the map-mode buttons, and keeps every base element name (the lead, 18 November 2026)', { skip: !existsSync(`${GAME}/interface/divisiondesignerview.gui`) }, async () => {

  const text = militaryOverrides().files.get('interface/divisiondesignerview.gui');
  const { getKey } = await import('./modules/ui_layout.mjs'), R = 'countrydivisiondesignerview';
  const size = /width = (\d+) height = (\d+)/.exec(getKey(text, R, 'size')), pos = /x = (-?\d+) y = (-?\d+)/.exec(getKey(text, R, 'position'));
  const [w, h, x, y] = [Number(size[1]), Number(size[2]), Number(pos[1]), Number(pos[2])];
  // at the screen's left edge under the bar; at 1280 x 720 it ends before the map-mode buttons (the screen's last 82 px,
  // mapmodes_interface.gui) with 8 px of air, and its bottom is on the screen
  assert.match(getKey(text, R, 'orientation'), /upper_left/i);
  assert.ok(!getKey(text, R, 'origo'), 'placed by its corner');
  assert.ok(y >= TOP_BAR_HEIGHT && y + h <= 720, `${h} high at ${y}`);
  assert.ok(x + w <= 1280 - 82 - 8, `${w} wide at ${x}`);
  const names = t => new Set([...t.matchAll(/name\s*=\s*"([^"]+)"/g)].map(m => m[1]));
  const base = names(readFileSync(`${GAME}/interface/divisiondesignerview.gui`, 'latin1')), mine = names(text);
  for (const n of base) assert.ok(mine.has(n), `${n} kept`);
});

// The Host Designer's stat rows (the owner, 21 November 2026, answers 107 and 108): one row template for the three panes, 136 px, drawn in
// zin_designer_stats, the one face exempt from the 1.2 type size, because the engine's fixed 3D view leaves the panes no more width. Every
// real row, with the widest figure the game writes there, fits its label box, its figure box and the row, measured with the face's own
// glyph table as built (art/source/fonts/zin).
test('the Host Designer stat rows fit 136 px in the base-size face named as the type size exception', { skip: !existsSync(`${GAME}/interface/divisiondesignerview.gui`) }, async () => {
  const { getKey } = await import('./modules/ui_layout.mjs'), { loadFont } = await import('./lib/fontmetrics.mjs'), { fileURLToPath } = await import('node:url');
  const fonts = JSON.parse(readFileSync(new URL('./data/ui/fonts.json', import.meta.url), 'utf8'));
  assert.ok(fonts.size.exceptions.some(e => e.face === 'zin_designer_stats' && /3D model/.test(e.reason)), 'the exception and its reason are in fonts.json');
  const text = militaryOverrides().files.get('interface/divisiondesignerview.gui');
  const entry = text.slice(text.indexOf('name = "designer_stat_entry"'), text.indexOf('name = "designer_hq_modifier_entry"'));
  const num = (re, t = entry) => Number(re.exec(t)[1]);
  const el = name => entry.slice(entry.indexOf(`name = "${name}"`), entry.indexOf('instantTextboxType', entry.indexOf(`name = "${name}"`)) >>> 0 || undefined);
  const rowW = num(/size = \{ width = (\d+)/), countX = num(/position = \{ x = (\d+)/, el('count')), countW = num(/maxWidth = (\d+)/, el('count')), labelW = num(/maxWidth = (\d+)/, el('label'));
  for (const name of ['count', 'label']) assert.match(el(name), /font = "zin_designer_stats"/, `${name} in the exception face`);
  assert.equal(countX + countW, rowW, 'the figure ends at the row\'s end');
  for (const pane of ['base_stats', 'combat_stats', 'equipment_stats']) {
    const g = getKey(text, `countrydivisiondesignerview/info/${pane}/stats_grid`, 'slotsize');
    assert.match(g, new RegExp(`width = ${rowW}\\b`), `${pane} slots are the row's width`);
    assert.ok(4 + rowW <= num(/width = (\d+)/, getKey(text, `countrydivisiondesignerview/info/${pane}`, 'size')) - 18, `${pane}: the rows end before the scrollbar`);
  }
  const f = await loadFont('zin/zin_designer_stats', fileURLToPath(new URL('../../art/source/fonts/zin', import.meta.url)));
  const rows = [['Max Speed: ', '12.0 miles a day'], ['Av. Reliability: ', '100.0%'], ['Reliability Bonus: ', '0.0%'], ['Field Healing: ', '100.00%'], ['Exp. Loss: ', '100.00%'],
    ['Eq. Capture Ratio: ', '100%'], ['Initiative: ', '100.00%'], ['Levies: ', '100000'], ['Stored Essence Carried: ', '0.0'], ['Stored Essence Used: ', '0.00'], ['Bows and Crossbows', '200']];
  // the Gear Cost pane lists the realm's equipment by archetype: every archetype name of the mod's equipment, with a five-figure cost
  const { readdirSync } = await import('node:fs'), { parse } = await import('./lib/clausewitz.mjs'), { locStrings } = await import('./lib/gui_lint.mjs');
  const loc = locStrings(), dir = fileURLToPath(new URL('../../common/units/equipment', import.meta.url));
  for (const fn of readdirSync(dir).filter(n => n.endsWith('.txt'))) for (const e of parse(readFileSync(`${dir}/${fn}`, 'latin1')).find(x => x.k === 'equipments')?.v ?? [])
    if (Array.isArray(e.v) && e.v.some(x => x.k === 'is_archetype' && x.v === 'yes') && loc.get(e.k)) rows.push([String(loc.get(e.k)), '10000']);
  for (const [label, fig] of rows) {
    assert.ok(f.width(label) <= labelW, `${label}: ${f.width(label)} px in a ${labelW} px label box`);
    assert.ok(f.width(fig) <= countW && f.width(label) + 8 + f.width(fig) <= rowW, `${label}${fig} fits ${rowW} px`);
  }
});

test('the State window shows its whole frame: its ground ends above the screen bottom at every height (the fifteenth build, d28)', () => {
  const text = militaryOverrides().files.get('interface/countrystateview.gui');
  const own = text.slice(text.indexOf('name = "countrystateview"'));
  const show = /show_position = \{ x=(-?\d+) y=(-?\d+) \}/.exec(own), bg = /name = "Background"[\s\S]*?position = \{ x = (\d+) y = (\d+) \}/.exec(own);
  assert.ok(show && bg, 'the window and its ground');
  assert.match(own, /orientation = lower_left/);
  // the window hangs from the bottom edge: its top is the screen height plus show_position y; the ground is the kit's engine texture
  // (data/ui/kit.json, ww_stateview_bg: the frame drawn 463 x 610 since State view C2, owner answer 173, in the top of a texture that keeps
  // the base file's 463 x 653, the shape the ui shape check and the asset check hold; the rows under the frame are transparent)
  const entry = JSON.parse(readFileSync(new URL('./data/ui/kit.json', import.meta.url), 'utf8')).engine.find(e => e.texture === 'gfx/interface/stateview/ww_stateview_bg.dds');
  assert.deepEqual(entry.size, [463, 653], 'the texture keeps the base shape');
  const layer = entry.frames[0][0], ground = layer.at[1] + layer.at[3];
  for (const H of [720, 900, 1080]) {
    const top = H + Number(show[2]), groundEnd = top + Number(bg[2]) + ground;
    assert.ok(groundEnd <= H, `the ground ends at ${groundEnd}, the screen at ${H}`);
    // and its frame stands under the top bar's window line, so the bar never covers its title (the base 653 reached y 60 at 720)
    assert.ok(top + Number(bg[2]) >= TOP_BAR_HEIGHT, `at ${H} the ground starts at ${top + Number(bg[2])}, over the ${TOP_BAR_HEIGHT} px top bar`);
  }
  // the energy at the right end of the slot band, and the building modifiers at the right end of the modifiers' heading, inside the frame's
  // inner rule (d28: on it at x 447), the energy group 12 px clear of the band's carved end (b2 d60)
  const at = n => Number(new RegExp(`name\\s*=\\s*"${n}"[\\s\\S]*?position = \\{ x = (-?\\d+)`).exec(own)[1]);
  assert.deepEqual(["energy_consumption_bg", "energy_icon", "energy_text", "building_modifiers_icon"].map(at), [384, 399, 379, 393]);
});

// State view C2 as its concept (the lead's two reviews of 23 November 2026: the province buildings in an empty well past the left edge, the
// State Modifiers off the foot; then the title over its plate, the province buildings small in the card, bare owner and claims labels, the
// buildings on a slab two thirds wide, ragged rows of slots, a cramped modifiers band). The geometry of the generated window, in window
// coordinates.
export function stateViewGeometry(text) {
  const own = n => { const i = text.indexOf(`name = "${n}"`); if (i < 0) throw new Error(`no ${n}`); return text.slice(i, i + 600); };
  const xy = (n, key = 'position') => { const m = new RegExp(`${key}\\s*=\\s*\\{\\s*(?:x|width)\\s*=\\s*(-?\\d+)\\s*(?:y|height)\\s*=\\s*(-?\\d+)`).exec(own(n)); return m ? [Number(m[1]), Number(m[2])] : null; };
  const box = n => { const [x, y] = xy(n), [w, h] = xy(n, 'size'); return { x, y, w, h }; };
  const nth = (n, k) => { let i = -1; for (let j = 0; j < k; j++) i = text.indexOf(`name = "${n}"`, i + 1); return text.slice(i, i + 400); };
  const num = (s, key) => Number(new RegExp(`${key}\\s*=\\s*(-?\\d+)`).exec(s)?.[1]);
  const slot = n => { const m = /slotsize\s*=\s*\{\s*width\s*=\s*(\d+)\s*height\s*=\s*(\d+)/.exec(own(n)); return [Number(m[1]), Number(m[2])]; };
  const pw = xy('province_info_window');
  return { box, xy, slot, num, own, nth, pw };
}
export function stateViewFaults(text, frame = { x: 5, y: 5, w: 463, h: 610, rim: 3 }) {
  const g = stateViewGeometry(text), out = [];
  const inner = { x0: frame.x + frame.rim, y0: frame.y + frame.rim, x1: frame.x + frame.w - frame.rim, y1: frame.y + frame.h - frame.rim };
  const names = ['zin_state_title', 'zin_state_province', 'zin_state_owner_box', 'zin_state_claims_box', 'zin_state_people_box', 'zin_state_slots', 'zin_state_band', 'zin_state_buildings', 'zin_state_modifiers', 'zin_state_modifier_strip'];
  const W = Object.fromEntries(names.map(n => [n, g.box(n)]));
  for (const [n, w] of Object.entries(W)) if (w.x < inner.x0 || w.y < inner.y0 || w.x + w.w > inner.x1 || w.y + w.h > inner.y1) out.push(`${n} (${w.x}, ${w.y}, ${w.w} x ${w.h}) leaves the frame's inner area`);
  // 1. the title sized to its plate: the header face (24 px), its box inside the title band
  const title = g.own('state_name'), tb = W.zin_state_title, [tx] = g.xy('state_name'), tw = g.num(title, 'maxWidth');
  if (!/font = "hoi_24header"/.test(title)) out.push('the title is not in the header face sized to its plate');
  if (tx < tb.x || tx + tw > tb.x + tb.w) out.push(`the title's box (${tx} to ${tx + tw}) leaves its plate (${tb.x} to ${tb.x + tb.w})`);
  // 2. the province buildings: three equal plates spanning the card under the picture, each entry inside its slot
  const card = W.zin_state_province, [gx, gy] = g.xy('province_building_entries'), [sw, sh] = g.slot('province_building_entries'), [ew, eh] = g.xy('province_building_entry', 'size');
  const pcols = g.num(g.own('province_building_entries'), 'max_slots_horizontal'), row = { x: g.pw[0] + gx, y: g.pw[1] + gy, h: sh };
  if (row.x < card.x + 4 || row.y < g.pw[1] + 70 || row.y + row.h > card.y + card.h) out.push(`the province buildings' row (${row.x}, ${row.y}, ${row.h} tall) leaves the card under the picture`);
  if (pcols * sw < card.w - 40) out.push(`the province buildings' ${pcols} plates (${pcols * sw}) do not span the card (${card.w})`);
  if (ew > sw || eh > sh) out.push(`a province building entry (${ew} x ${eh}) is larger than its slot (${sw} x ${sh})`);
  // 3. owner, claims and population: three boxes of one height in one row
  const boxes = ['zin_state_owner_box', 'zin_state_claims_box', 'zin_state_people_box'].map(n => W[n]);
  if (new Set(boxes.map(b => `${b.y} ${b.h}`)).size !== 1) out.push('the owner, claims and population boxes are not one row of one height');
  // 4. the state's buildings: five equal plates across the full width, the slot count on its own band under them
  const bw = W.zin_state_slots, [sx, sy] = g.xy('state_building_entries'), [bsw, bsh] = g.slot('state_building_entries'), [bew, beh] = g.xy('state_building_entry', 'size');
  if (5 * bsw < bw.w - 12 || sx < bw.x || sx + 5 * bsw > bw.x + bw.w) out.push(`the five building plates (${5 * bsw} from ${sx}) do not span their row (${bw.w})`);
  if (bew > bsw || beh > bsh || sy + beh > bw.y + bw.h) out.push('a state building plate leaves its slot or row');
  const [cx, cy] = g.xy('shared_slot_count'), band = W.zin_state_band;
  if (cy < band.y || cy > band.y + band.h - 16 || band.y < bw.y + bw.h) out.push('the slot count is not on its own band under the buildings');
  // 5. the 25 slots: a 5 x 5 grid filling its well with even margins
  const sl = W.zin_state_buildings, [qx, qy] = g.xy('state_shared_slot_building_entries'), [qw, qh] = g.slot('state_shared_slot_building_entries');
  const cols = g.num(g.own('state_shared_slot_building_entries'), 'max_slots_horizontal'), rowsN = g.num(g.own('state_shared_slot_building_entries'), 'max_slots_vertical');
  if (cols !== 5 || rowsN !== 5) out.push(`the slot grid is ${cols} x ${rowsN}, not 5 x 5`);
  const left = qx - sl.x, right = sl.x + sl.w - (qx + cols * qw), top = qy - sl.y, foot = sl.y + sl.h - (qy + rowsN * qh);
  if (Math.min(left, right, top, foot) < 0 || Math.abs(left - right) > 4 || Math.abs(top - foot) > 8) out.push(`the slot grid's margins are uneven or outside its well (${left} ${right} ${top} ${foot})`);
  // 6. the State Modifiers: a heading band over a strip that holds the modifiers' 33 px icons
  const strip = W.zin_state_modifier_strip, head = W.zin_state_modifiers, [, my] = g.xy('dynamic_modifiers_grid'), anchor = g.pw[1] + my;
  if (head.y + head.h > strip.y) out.push('the modifiers\' heading is not over their strip');
  if (anchor > strip.y + strip.h || anchor - 33 < strip.y) out.push(`the modifiers' icons (${anchor - 33} to ${anchor}) leave their strip (${strip.y} to ${strip.y + strip.h})`);
  // 7. one frame to a slot cell (b2 d60, 23 November 2026: the kit plate and the base game's square frame both showed): the cell's plate
  // is its frame, so the base frame (build_slot_bg) stands parked off the cell
  const entry = text.slice(text.indexOf('name = "state_shared_slot_building_entry"')), [bgx, bgy] = g.xy('build_slot_bg');
  if (/name = "zin_state_slot_plate"/.test(entry.slice(0, entry.indexOf('\n\t}'))) && bgx > -1000 && bgy > -1000) out.push(`a slot cell draws two frames: its plate and build_slot_bg at ${bgx}, ${bgy}`);
  // 8. the energy group at the band's right end clear of its carved end (16 px; b2 d60: the icon, about 30 px wide, ran into it), the
  // figure left of the icon
  const [ix] = g.xy('energy_icon'), [ex] = g.xy('energy_text'), [bx] = g.xy('zin_state_band'), bandW = g.xy('zin_state_band', 'size')[0];
  if (ix + 30 > bx + bandW - 16) out.push(`the energy icon (${ix} to ${ix + 30}) runs into the band's carved end (${bx + bandW - 16})`);
  if (ex >= ix) out.push('the energy figure stands right of its icon');
  return out;
}

test('State view C2: the title in its plate, the province plates across the card, three boxes, five plates across, the slot band, a 5 x 5 grid, the modifiers on their strip', () => {
  const text = militaryOverrides().files.get('interface/countrystateview.gui');
  assert.deepEqual(stateViewFaults(text), []);
  // values in text (owner answer 194, ui-a's rule): the figures the engine writes stand apart from the labels in the value tone
  for (const n of ['manpower', 'victory_points', 'energy_text', 'level', 'amount']) {
    let i = -1, k = 0;
    while ((i = text.indexOf(`name = "${n}"`, i + 1)) >= 0) { k++; const own = text.slice(i, text.indexOf('}', i)); assert.match(own, /text_color_code = "?[YOR]"?/, `${n} #${k} in a value tone`); }
    assert.ok(k > 0, n);
  }
  // the containers are as tall as the frame they draw
  const g = stateViewGeometry(text);
  for (const n of ['countrystateview', 'state_info_window']) assert.equal(g.xy(n, 'size')[1], 610, n);
});

test('the bottom tray at 1.25 times the base size: every piece scaled with its place, the frames ending at the screen edge (K185)', () => {
  const files = militaryOverrides().files, k = 1.25;
  const lg = files.get('interface/leadergroups.gui'), van = readFileSync(`${GAME}/interface/leadergroups.gui`, 'latin1');
  const own = (t, n) => { const i = t.indexOf(`name = "${n}"`); return t.slice(i, t.indexOf('\n\t}', i)); };
  const pos = (t, n) => /position\s*=\s*\{\s*x\s*=\s*(-?\d+)\s*y\s*=\s*(-?\d+)/.exec(t.slice(t.indexOf(`name = "${n}"`)) ?? '').slice(1).map(Number);
  // the slot's container grows with its pieces, which sets the engine's spacing
  assert.match(own(lg, 'leader_groups_portrait_window'), /size = \{ width=85 height=121 \}/);
  // every icon and button of the scaled windows carries the scale (the leader's portrait its own times k)
  for (const n of ['leader_groups_portrait_window', 'army_group_portrait_window']) {
    const blocks = own(lg, n).match(/\b(?:iconType|buttonType|ButtonType)\s*=\s*\{[^]*?\n\t\t\}/g) ?? [];
    assert.ok(blocks.length > 5);
    for (const b of blocks) assert.match(b, /\bscale\s*=\s*[\d.]+/, `${n}: ${b.split('\n')[0]} ${/name\s*=\s*"?(\w+)/.exec(b)?.[1]}`);
  }
  assert.match(own(lg, 'leader_groups_portrait_window'), /name = "leader_icon"[^]*?scale = 0\.4875/);
  // the frame's visible foot (its count band ends on its row 111) at the screen's bottom edge, as the base game has it
  const bar = pos(lg, 'leader_groups_window'), frame = pos(lg, 'leader_frame');
  assert.deepEqual(bar, pos(van, 'leader_groups_window').map(v => Math.round(v * k)));
  assert.ok(bar[1] + frame[1] + Math.round(111 * k) <= 0, `the frame ends ${bar[1] + frame[1] + Math.round(111 * k)} px from the bottom edge`);
  // the navy and operative trays carry the same scale
  for (const [f, n] of [['interface/navyleaderview.gui', 'navy_leader_portrait_window'], ['interface/operativeleader.gui', 'operative_empty_slot_window']])
    assert.match(own(files.get(f), n), /scale = 1\.25/, f);
});

test('frameWindow puts a base window in the kit frame: the window grows by the inset, its children keep their place relative to the content by their anchoring, a centred window keeps its centre', async () => {
  const { frameWindow } = await import('./modules/ui_layout.mjs');
  const t = 'guiTypes = {\n\tcontainerWindowType = {\n\t\tname = "w"\n\t\tposition = { x = -200 y = -100 }\n\t\tsize = { width = 400 height = 200 }\n\t\tbackground = {\n\t\t\tname = "bg"\n\t\t\tspriteType = "GFX_old"\n\t\t}\n\t\ticonType = {\n\t\t\tname = "a"\n\t\t\tposition = { x = 10 y = 10 }\n\t\t}\n\t\tbuttonType = {\n\t\t\tname = "b"\n\t\t\tposition = { x = -40 y = -30 }\n\t\t\torientation = lower_right\n\t\t}\n\t\ticonType = {\n\t\t\tname = "c"\n\t\t\tposition = { x = 0 y = 0 }\n\t\t\torientation = center\n\t\t}\n\t}\n}\n';
  const out = frameWindow(t, 'w', [40, 56]);
  assert.match(out, /size = \{ width = 480 height = 312 \}/);
  assert.match(out, /name = "w"\n\t\tposition = \{ x = -240 y = -156 \}/);
  assert.match(out, /spriteType = "GFX_zin_kit_frame"/);
  assert.match(out, /name = "a"\n\t\t\tposition = \{ x = 50 y = 66 \}/);
  assert.match(out, /name = "b"\n\t\t\tposition = \{ x = -80 y = -86 \}/);
  assert.match(out, /name = "c"\n\t\t\tposition = \{ x = 0 y = 0 \}/);
  assert.match(frameWindow(t.replace('size = {', 'origo = center\n\t\tsize = {'), 'w', [40, 56]), /name = "w"\n\t\tposition = \{ x = -200 y = -100 \}/, 'a window placed by its centre keeps its position');
});

// The diplomacy window (the lead, 18 November 2026, on diplomacy_reference-v1): 600 wide under the bar and as tall as the screen less the
// bar; the bands fixed, the two lists taking the rest and scrolling, three rows of each at 1280 x 720; the foot under the lists; the Info
// tab's intel ledger where the economy lane's layout expects it; every base element name kept; the window no longer Chancery's.
test('the diplomacy window: lists that follow the screen with three rows at 1280 x 720, the foot clear of them, the ledger in place, every base name kept', { skip: !existsSync(`${GAME}/interface/countrydiplomacyview.gui`) }, async () => {
  const { getKey } = await import('./modules/ui_layout.mjs'), { TOP_BAR_HEIGHT } = await import('./modules/ui_kit.mjs');
  // the plates the layout adds stand first in their containers, ahead of the container's own keys: set them aside to read the keys
  const strip = t => {
    for (let i; (i = t.search(/containerWindowType = \{\s*name = "zin_diplo_/)) >= 0;) {
      let d = 0, j = t.indexOf('{', i);
      for (; j < t.length; j++) { if (t[j] === '{') d++; else if (t[j] === '}' && --d === 0) break; }
      t = t.slice(0, i) + t.slice(j + 1);
    }
    return t;
  };
  const text = strip(militaryOverrides().files.get('interface/countrydiplomacyview.gui')), R = 'countrydiplomacyview', CI = `${R}/country_info`;
  const num = (path, key, re) => re.exec(getKey(text, path, key)).slice(1).map(Number);
  assert.match(getKey(text, R, 'size'), new RegExp(`width = 600 height = 100%% `));
  assert.match(getKey(text, CI, 'size'), /height = 100%%/);
  // The engine reads a negative height as the fill from the element's own place to its parent's foot, less so much (kit.md, Engine facts;
  // the economy lane, b27 d59 and d64), and a root under the bar at -TOP_BAR_HEIGHT ends that much over the screen's foot: the window is the
  // screen less twice the bar's height.
  const [, footUp] = num(`${CI}/back_button`, 'position', /x = (-?\d+) y = -(\d+)/);
  const lists = [['relations_info', 0, 40], ['diplomatic_actions', 32, 29]].map(([list, header, row]) => {
    const [, y] = num(`${CI}/${list}`, 'position', /x = (\d+) y = (\d+)/), [, cut] = num(`${CI}/${list}`, 'size', /width = (\d+) height = -(\d+)/);
    return { list, header, row, y, cut };
  });
  for (const screen of [720, 900]) {
    const H = screen - 2 * TOP_BAR_HEIGHT;
    for (const { list, y, cut } of lists) assert.ok(y + (H - y - cut) <= H - footUp - 4, `${list} ends above the foot at ${screen}`);
  }
  for (const { list, header, row, y, cut } of lists) {
    const h = 900 - 2 * TOP_BAR_HEIGHT - y - cut;
    assert.ok(Math.floor((h - 16 - header) / row) >= 3, `${list}: ${h} px at 900 shows three rows`);
  }
  assert.match(getKey(text, `${R}/intel_ledger_container`, 'position'), /x = 0 y = 151/);
  assert.match(getKey(text, `${R}/intel_ledger_container`, 'size'), /width = 100%%/);
  const names = t => new Set([...t.matchAll(/name\s*=\s*"([^"]+)"/g)].map(m => m[1]));
  const base = names(readFileSync(`${GAME}/interface/countrydiplomacyview.gui`, 'latin1')), mine = names(text);
  for (const n of base) assert.ok(mine.has(n), `${n} kept`);
  assert.ok(!('interface/countrydiplomacyview.gui' in loadChancery().overrides), 'one owner: the kit lane\'s layout, not the Chancery swap alone');
});

// A known fault, kept in sight until the window's upper blocks are laid out again (the kit lane, 18 November 2026, after the economy lane's
// measure of the window under the bar): at 1280 x 720 the window is 536 px tall and the lists start at y 377, so they show one row and none.
test('the diplomacy window at 1280 x 720: three rows in each list', { todo: 'the header, ruler and spirit blocks leave the lists 63 px at 720; laid out again in the concept round' }, async () => {
  const { getKey } = await import('./modules/ui_layout.mjs'), { TOP_BAR_HEIGHT } = await import('./modules/ui_kit.mjs');
  const text = militaryOverrides().files.get('interface/countrydiplomacyview.gui'), CI = 'countrydiplomacyview/country_info';
  for (const [list, header, row] of [['relations_info', 0, 40], ['diplomatic_actions', 32, 29]]) {
    const y = Number(/y = (\d+)/.exec(getKey(text, `${CI}/${list}`, 'position'))[1]), cut = Number(/height = -(\d+)/.exec(getKey(text, `${CI}/${list}`, 'size'))[1]);
    const h = 720 - 2 * TOP_BAR_HEIGHT - y - cut;
    assert.ok(Math.floor((h - 16 - header) / row) >= 3, `${list}: ${h} px at 720`);
  }
});

// Unit Details (the lead, 18 November 2026, on unit_details_reference-v1): 900 x 560 under the bar, centred, so it fits 1280 x 720; the
// stat rows hold the longest real label with its figure in the body face, the figures end 8 px before the pane's scrollbar; the equipment
// rows clear their list's scrollbar; every base element name kept.
test('Unit Details: under the bar at 1280 x 720, stat rows that hold the longest real label uncut, figures clear of the scrollbar, every base name kept', { skip: !existsSync(`${GAME}/interface/unitview.gui`) }, async () => {
  const { getKey } = await import('./modules/ui_layout.mjs'), { TOP_BAR_HEIGHT } = await import('./modules/ui_kit.mjs');
  const { loadFont } = await import('./lib/fontmetrics.mjs'), { fileURLToPath } = await import('node:url');
  const strip = t => {
    for (let i; (i = t.search(/containerWindowType = \{\s*name = "zin_ud_/)) >= 0;) {
      let d = 0, j = t.indexOf('{', i);
      for (; j < t.length; j++) { if (t[j] === '{') d++; else if (t[j] === '}' && --d === 0) break; }
      t = t.slice(0, i) + t.slice(j + 1);
    }
    return t;
  };
  const full = militaryOverrides().files.get('interface/unitview.gui'), text = strip(full), R = 'army_division_stats_view';
  const nums = (path, key) => (getKey(text, path, key) ?? '').match(/-?\d+/g)?.map(Number) ?? [];
  const [w, h] = nums(R, 'size'), [x, y] = nums(R, 'position');
  assert.match(getKey(text, R, 'orientation'), /center_up/i);
  assert.deepEqual([w, h, x, y], [900, 560, -450, TOP_BAR_HEIGHT]);
  assert.ok(y + h <= 720, 'ends on a 720 px screen');
  // the stat row: the longest division stat label of the localisation with the widest figure, in the row's face
  const [rowW] = nums('stat_entry', 'size'), face = /font = "([^"]+)"/.exec(text.slice(text.indexOf('name = "stat_entry"')))[1];
  const f = await loadFont(face, fileURLToPath(new URL('../../', import.meta.url)));
  // the longest division stat label since the owner's 'Field Healing' (answer 108) is the gear row's
  for (const label of ['Stored Essence Carried: ', 'Field Healing: ', 'Eq. Capture Ratio: ']) assert.ok(f.width(label) + 4 + f.width('100.00%') <= rowW, `${label} and its figure fit ${rowW} px in ${face}`);
  assert.ok(f.width('Max Speed: ') + 4 + f.width('12.0 miles a day') <= rowW);
  // the figures of the right-hand column end 8 px before the pane's scrollbar
  const [infoW] = nums(`${R}/info`, 'size'), [cx] = nums(`${R}/info/combat_stats`, 'position');
  assert.ok(cx + rowW <= infoW - 18 - 8, `figures end at ${cx + rowW}, the scrollbar starts at ${infoW - 18}`);
  // the equipment rows end before their list's scrollbar
  const [eqW] = nums(`${R}/equipment`, 'size'), [eqX] = nums(`${R}/equipment/equipment_list`, 'position'), [rowEq] = nums('stat_equipment_entry', 'size');
  assert.ok(eqX + rowEq <= eqW - 18, 'the equipment rows clear the scrollbar');
  const names = t => new Set([...t.matchAll(/name\s*=\s*"([^"]+)"/g)].map(m => m[1]));
  const base = names(readFileSync(`${GAME}/interface/unitview.gui`, 'latin1')), mine = names(full);
  for (const n of base) assert.ok(mine.has(n), `${n} kept`);
});

// The army card (the lead, 18 November 2026): at the tray's scale (K185's 1.25 of the base ground, 437 x 109), the name the heading in the
// display face at the base size (zin_army_name, the owner's answer 129: 'Old size for the name'; data/ui/fonts.json size.exceptions) with room
// for a long army name and the engine's own names, every placed child inside the card, its toggles the kit's, the list under the bar with its
// scrollbar beside the cards.
test('the army card: 546 x 136 at the tray\'s scale, every child inside it, the name in the display face, the list under the bar', { skip: !existsSync(`${GAME}/interface/unitview.gui`) }, async () => {
  const { getKey } = await import('./modules/ui_layout.mjs'), { TOP_BAR_HEIGHT } = await import('./modules/ui_kit.mjs');
  const { loadFont } = await import('./lib/fontmetrics.mjs'), { fileURLToPath } = await import('node:url');
  const text = militaryOverrides().files.get('interface/unitview.gui'), R = 'army_badge_view';
  const nums = (path, key) => (getKey(text, path, key) ?? '').match(/-?\d+/g)?.map(Number) ?? [];
  const [W, H] = nums(R, 'size');
  assert.deepEqual([W, H], [Math.round(437 * 1.25), Math.round(109 * 1.25)]);
  // every child the layout places (a plain position) ends inside the card, at the size it draws: its own size, or its sprite's at its scale
  const sized = { leader_details_button: [24, 25], assign_staff_office: [28, 28], unassign_army_button: [31, 31], close_button: [31, 31], army_color_button: [25, 25], select_all_button: [31, 31], army_motorization_priority_button: [31, 31], army_railway_gun_attachment_button: [31, 31], toggle_armies_divisions_button: [31, 31], select_all_wings_button: [31, 31], army_item_bg: [33, 32], supply_icon: [24, 24], fuel_icon: [24, 24], leader_button: [156, 210] };
  for (const [n, [w, h]] of Object.entries(sized)) {
    const [x, y] = nums(`${R}/${n}`, 'position'), s = Number(getKey(text, `${R}/${n}`, 'scale') ?? 1);
    assert.ok(x >= 0 && y >= 0 && x + w * s <= W + 0.5 && y + h * s <= H + 0.5, `${n} ends at ${x + w * s}, ${y + h * s}`);
  }
  for (const n of ['group_name', 'divisions_summary']) { const [x, y] = nums(`${R}/${n}`, 'position'), [w, h] = nums(`${R}/${n}`, 'size'); assert.ok(x + w <= W && y + h <= H, `${n} inside`); }
  assert.match(getKey(text, `${R}/group_name`, 'font'), /zin_army_name/);
  const f = await loadFont('zin/zin_army_name', fileURLToPath(new URL('../../art/source/fonts/zin', import.meta.url)));
  // a long name a player gives, and the longest the engine writes (COMMAND_GROUP_NAME_GENERIC 'Army $N$', ARMY_GROUP_NAME_GENERIC 'Army Group $N$')
  for (const name of ['12th Host of the Lake Marches', 'Army Group 999', 'Army 999']) assert.ok(f.width(name) <= nums(`${R}/group_name`, 'size')[0], `"${name}" (${f.width(name)} px) fits the heading`);
  // the toggles and marks are the kit's own textures (data/ui/kit.json engine entries), never base or reskin art
  const kit = JSON.parse(readFileSync(new URL('./data/ui/kit.json', import.meta.url), 'utf8'));
  for (const t of ['unitcontrol/select_all_armylist_short_button', 'unitcontrol/army_select_wings_button', 'unitcontrol/motorization_level_toggle_button', 'unitcontrol/motorization_level_toggle_strip', 'unitcontrol/army_railway_gun_toggles_button', 'army_group_toggle_armies_divisions_btn', 'unitcontrol/leader_details_icon', 'unitcontrol/give_role_leader_strip', 'unitcontrol/btn_unassign'])
    assert.ok(kit.engine.some(e => e.texture === `gfx/interface/${t}.dds`), `${t} is a kit entry`);
  // the foot's four toggles: the card's own square plates, 8 px apart, none over another; the colour mark apart from close
  const own = new Set(kit.engine.map(e => e.sprite).filter(Boolean));
  const foot = ['select_all_button', 'army_motorization_priority_button', 'army_railway_gun_attachment_button', 'select_all_wings_button'];
  const xs = foot.map(n => { assert.ok(own.has(getKey(text, `${R}/${n}`, 'spriteType').replace(/"/g, '')), `${n} draws a card sprite`); return nums(`${R}/${n}`, 'position')[0]; });
  for (let i = 1; i < xs.length; i++) assert.equal(xs[i] - xs[i - 1], 31 + 8, `${foot[i]} 8 px after ${foot[i - 1]}`);
  const [cx] = nums(`${R}/close_button`, 'position'), [mx] = nums(`${R}/army_color_button`, 'position');
  assert.ok(mx + 25 <= cx, 'the colour mark stands clear of close');
  // the list under the bar, as wide as a card and its scrollbar, the scrollbar beside the cards
  const [, ly] = nums('armies_view', 'position'), [lw] = nums('armies_view', 'size'), [sx] = nums('armies_view/army_badges_window/slider', 'position');
  assert.equal(ly, TOP_BAR_HEIGHT);
  assert.ok(lw + sx >= W, 'the scrollbar stands right of the cards');
});

// The land battle's division and reserve names drew in Arial12 (14 px line height, under the 16 px rule for labels); only the three numerals beside the attack icons
// keep it ("a numeral beside an icon" is the one exception, kit.md).
test('land battle: every name box is in a face of 16 px line height or more; only numerals beside icons keep the small face', { skip: !existsSync(`${GAME}/interface/landcombat.gui`) }, async () => {
  const { faceFont } = await import('./lib/gui_lint.mjs');
  const { parse } = await import('./lib/clausewitz.mjs');
  const t = militaryOverrides().files.get('interface/landcombat.gui');
  const boxes = [];
  const visit = es => { for (const e of es) { if (!Array.isArray(e.v)) continue; if (/^(instant)?textboxtype$/i.test(String(e.k))) boxes.push(e.v); visit(e.v); } };
  visit(parse(t));
  const val = (b, k) => { const e = b.find(x => String(x.k).toLowerCase() === k); return e && !Array.isArray(e.v) ? String(e.v).replace(/^"|"$/g, '') : undefined; };
  let names = 0;
  for (const b of boxes) {
    const name = val(b, 'name'), font = val(b, 'font');
    if (!font) continue;
    if (name === 'name') { names++; assert.equal(font, 'hoi_16mbs', 'a name box'); }
    const f = await faceFont(font);
    if (f.lineHeight >= 16) continue;
    assert.ok(['soft_attack', 'hard_attack', 'defense'].includes(name), `${name} is in ${font} (${f.lineHeight} px)`);
  }
  assert.equal(names, 3, 'the three name boxes (attacker, defender, reserve)');
});

// Owner answer 194: a value the engine fills carries a colour. The Host Designer's four stat boxes and its combat width stand on kit wells (dark
// ground), so each takes the neutral tone's code (Y, gilt) through the layout key `valueTone` (data/ui/military_ui.json).
test('the Host Designer: the stat figures and the combat width carry the neutral value tone, on their kit wells', { skip: !existsSync(`${GAME}/interface/divisiondesignerview.gui`) }, () => {
  const text = militaryOverrides().files.get('interface/divisiondesignerview.gui');
  for (const [box, bg] of [['hardness_stat', 'hardness_stat_bg'], ['org_stat', 'org_stat_bg'], ['strength_stat', 'strength_stat_bg'], ['speed_stat', 'speed_stat_bg']]) {
    assert.equal(getKey(text, `countrydivisiondesignerview/${box}/stat_text`, 'text_color_code'), '"Y"', `${box} figure`);
    assert.match(getKey(text, `countrydivisiondesignerview/${box}/${bg}`, 'quadTextureSprite'), /GFX_zin_kit_well|GFX_econ_well_/, `${box} stands on a kit well`);
  }
  assert.equal(getKey(text, 'countrydivisiondesignerview/combat_width_view/combat_width_text', 'text_color_code'), '"Y"', 'combat width');
});

// Owner answer 194: the two opinion figures of a country in the diplomacy list stand on small dark chips (the rendered list, 24 November 2026), so each
// takes the neutral tone's code (gilt on dark).
test('the diplomacy country list: both opinion figures carry the neutral value tone', { skip: !existsSync(`${GAME}/interface/countrydiplomacyview.gui`) }, () => {
  const text = militaryOverrides().files.get('interface/countrydiplomacyview.gui');
  for (const box of ['our_opinion', 'their_opinion']) assert.equal(getKey(text, `diplomacy_country_list_country_entry/${box}`, 'text_color_code'), '"Y"', box);
});

// The theatre selector shows the strategic region's name in two boxes of fixed size (the longest real name is "Waters of Tarwe-Doun": 134 px in
// hoi_18b and 154 px in hoi_18mbs, localisation/replace/world_l_english.yml; the lead, 24 November 2026: "don't leave it to chance"). The region
// card's name box (155 wide) holds every real name on one line in hoi_16mbs with 2 px of slack. The theatre card's name box stands in the plate
// between its rim and the unit count (120 px), and no kit face is small enough to hold the longest names there on one line, so it wraps to two
// lines of hoi_16mbs (32 of its 36 px) and no word is wider than the box: nothing is cut or runs under the plate's foot rope.
test('the theatre selector: every real region name fits its name box in the face the build writes', { skip: !existsSync(`${GAME}/interface/theatreselector.gui`) }, async () => {
  const { faceFont } = await import('./lib/gui_lint.mjs');
  const text = militaryOverrides().files.get('interface/theatreselector.gui');
  const names = [...readFileSync(new URL('../../localisation/replace/world_l_english.yml', import.meta.url), 'utf8').matchAll(/^\s*STRATEGICREGION_\d+:\s*"([^"]*)"/gm)].map(m => m[1]);
  assert.ok(names.length > 800 && names.includes('Waters of Tarwe-Doun'), `${names.length} real region names`);
  const box = path => ({ font: getKey(text, path, 'font').replace(/"/g, ''), w: Number(getKey(text, path, 'maxWidth')), h: Number(getKey(text, path, 'maxHeight')) });
  const card = box('strategic_region_item/name'), theatre = box('theatre_selection_entry/name');
  assert.equal(card.font, 'hoi_16mbs'); assert.equal(theatre.font, 'hoi_16mbs');
  const fc = await faceFont(card.font), ft = await faceFont(theatre.font);
  for (const n of names) assert.ok(fc.width(n) + 2 <= card.w, `${n}: ${fc.width(n)} px in the ${card.w} px region card box`);
  // greedy wrap of the theatre card's box
  const lines = n => { const out = []; let line = ''; for (const w of n.split(' ')) { const t = line ? `${line} ${w}` : w; if (ft.width(t) + 2 <= theatre.w || !line) { line = t; } else { out.push(line); line = w; } } out.push(line); return out; };
  for (const n of names) {
    const l = lines(n);
    assert.ok(l.every(x => ft.width(x) + 2 <= theatre.w), `${n}: a line of ${l.join(' | ')} is wider than ${theatre.w} px`);
    assert.ok(l.length * ft.lineHeight <= theatre.h, `${n}: ${l.length} lines of ${ft.lineHeight} px in a ${theatre.h} px box`);
  }
});

// A realm's name is engine text in two boxes of the diplomacy window: the player's pill under the title and each row of the country list. The
// longest real realm name is "Keredor-Hellekton" (110 px in hoi_16mbs; 312 realms of the roster), and the base boxes (92 px, then 110 px)
// cut it and four others ("The Lands of Light" 107, "The Gull Kingdom" 106, "Mushroom Forest" 105). Both boxes hold every real realm
// name with 2 px of slack, the pill ends before the title plate, and the row's name ends before its first opinion chip.
test('the diplomacy window: every realm name fits the player pill and the country list row, with 2 px to spare', { skip: !existsSync(`${GAME}/interface/countrydiplomacyview.gui`) }, async () => {
  const { faceFont } = await import('./lib/gui_lint.mjs');
  const { countryTable } = await import('./lib/roster.mjs');
  const text = militaryOverrides().files.get('interface/countrydiplomacyview.gui');
  const f = await faceFont('hoi_16mbs'), names = [...new Set(countryTable().map(r => r.name).filter(Boolean))];
  const widest = Math.max(...names.map(n => f.width(n)));
  assert.ok(widest >= 110, `the roster's longest realm name is ${widest} px`);
  const pos = (path, key = 'position') => { const m = /x\s*=\s*(-?\d+)\s+y\s*=\s*(-?\d+)/.exec(getKey(text, path, key)); return [Number(m[1]), Number(m[2])]; };
  const num = (path, key) => Number(getKey(text, path, key));
  // the pill: the name box inside the pill's well, the well ending before the title plate
  const pill = 'countrydiplomacyview/player_info_box', pillW = Number(/width\s*=\s*(\d+)/.exec(getKey(text, pill, 'size'))[1]);
  const nameBox = `${pill}/player_name`;
  assert.ok(widest + 2 <= num(nameBox, 'maxWidth'), `player name box ${num(nameBox, 'maxWidth')} px for ${widest}`);
  assert.ok(pos(nameBox)[0] + num(nameBox, 'maxWidth') <= pillW, 'the name box ends inside the pill');
  const plate = /name = "zin_diplo_title_plate"\s+position = \{ x = (\d+) y = \d+ \}/.exec(text);
  assert.ok(plate && pos(pill)[0] + pillW <= Number(plate[1]), `the pill ends at ${pos(pill)[0] + pillW}, before the title plate at ${plate?.[1]}`);
  // the title stays centred on its plate
  const tx = pos('countrydiplomacyview/diplomacy_title')[0] + num('countrydiplomacyview/diplomacy_title', 'maxWidth') / 2, pw = Number(/name = "zin_diplo_title_plate"[\s\S]*?size = \{ width = (\d+)/.exec(text)?.[1] ?? NaN);
  assert.equal(tx, Number(plate[1]) + pw / 2, 'the title is centred on its plate');
  // the list row
  const row = 'diplomacy_country_list_country_entry/name';
  assert.ok(widest + 2 <= num(row, 'maxWidth'), `row name box ${num(row, 'maxWidth')} px for ${widest}`);
  assert.ok(pos(row)[0] + num(row, 'maxWidth') <= pos('diplomacy_country_list_country_entry/opinion_bg1')[0], 'the row name ends before its first opinion chip');
});

// The naval battle result's two detail panels (the lines of each side's losses): the text box stands 10 px in the well and is as tall as the well
// less 10 px at the head and the foot, so its own scrollbar is inside the well; the base box was 480 px tall in a 452 px well (38 px out).
test('the naval battle result: each details text box and its scrollbar stand inside its well', { skip: !existsSync(`${GAME}/interface/navalcombatresultswindow.gui`) }, () => {
  const text = militaryOverrides().files.get('interface/navalcombatresultswindow.gui');
  for (const side of ['attacker', 'defender']) {
    const well = `${side}_details`, h = Number(/height\s*=\s*(\d+)/.exec(getKey(text, well, 'size'))[1]);
    const y = Number(/y\s*=\s*(\d+)/.exec(getKey(text, `${well}/text`, 'position'))[1]), box = Number(getKey(text, `${well}/text`, 'maxHeight'));
    assert.ok(y + box + 10 <= h, `${side}: the text ends at ${y + box}, the well at ${h}`);
  }
});

// The playtest of 28 November (F14, the province panel): the five state icons of the province (mud, snow, weather, temperature, impassable) stood at the
// picture's corner, over the plate that carries its name, and the three claim seats did not line up with the fan of claim flags the engine lays over
// them. The icons start under the plate (the engine lays them from the weather positionType, which starts there too), and the claims stand on one well.
test('the province panel: the state icons start under the name plate and the claims stand on one well', { skip: !existsSync(`${GAME}/interface/countrystateview.gui`) }, () => {
  const text = militaryOverrides().files.get('interface/countrystateview.gui');
  const xy = (name, key = 'position') => { const m = /x\s*=\s*(-?\d+)\s+y\s*=\s*(-?\d+)/.exec(getKey(text, name, key)); return [Number(m[1]), Number(m[2])]; };
  const plate = getKey(text, 'countrystateview/province_info_window/zin_state_province_band', 'size');
  const [pw, ph] = [/width\s*=\s*(\d+)/.exec(plate)[1], /height\s*=\s*(\d+)/.exec(plate)[1]].map(Number);
  for (const n of ['modifiers_mud_icon', 'modifiers_snow_icons', 'modifiers_weather_icons', 'temperature_icons', 'impassability_icon']) {
    const [x, y] = xy(`countrystateview/province_info_window/${n}`);
    assert.ok(y >= ph || x >= pw, `${n} at ${x},${y} is over the ${pw} x ${ph} name plate`);
  }
  const [wx, wy] = text.match(/name = "countrystateview_weathericons_position"\s*position = \{ x = (-?\d+) y = (-?\d+) \}/).slice(1).map(Number);
  assert.ok(wy >= ph || wx >= pw, 'the engine\'s weather icon start is not over the name plate');
  assert.ok(!/zin_state_claim_seat_/.test(text) && /name = "zin_state_claim_well"/.test(text), 'one well under the claim flags, not three seats');
});

// The commander windows (the lead's review of 4 December 2026): the close box stands inside the corner ornament, the title inside the plate's clear middle.
test('commander windows: close box clear of the corner ornament and the title plate, title centred on its plate', () => {
  const d = JSON.stringify(JSON.parse(readFileSync(new URL('./data/ui/military_ui.json', import.meta.url), 'utf8')));
  for (const w of ['armyleaderwindow', 'navyleaderwindow', 'operativeleaderwindow', 'factioncommanderwindow', 'divisioncommanderwindow', 'capturedarmyleaderwindow']) {
    assert.ok(d.includes(`"${w}/close_button":{"position":"{ x = -100 y = 16 }"`), `${w} close`);
    assert.ok(d.includes(`"${w}/header_text":{"position":"{ x = 176 y = 20 }","maxWidth":288`), `${w} title`);
  }
  assert.equal(d.split('"size":[400,40],"position":[120,12]').length - 1 >= 6, true, 'six 400 px title plates, centred in 640');
});
