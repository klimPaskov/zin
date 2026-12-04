// Tests of modules/ui_topbar.mjs and modules/ui_topbar_layout.mjs: the light-to-alpha conversion, the dark-ground matte, the layer blend,
// the niche's opening, the bar's data against the top bar override, and the K172 grid (every icon of the bar on it).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { DATA, lightToAlpha, matteDark, over, nicheOpening, nicheColumns, nicheWidth, cutNiche } from './ui_topbar.mjs';
import { topbarOverrides, topbarCells } from './ui_topbar_layout.mjs';
import { X10_ON } from './ui_topbar_x10.mjs';
import { WINDOW_TOP } from './ui_layout.mjs';
import { readFileSync, existsSync } from 'node:fs';
import { ZIN, GAME } from '../lib/paths.mjs';

const TOPBAR = () => topbarOverrides()['interface/topbar.gui'];
// The K156 bar's own grid, niche and art: checked while it is the bar drawn. While x10 or b1 draws the bar (modules/ui_topbar_x10.mjs)
// these skip; b1's own checks are in ui_topbar_b1.test.mjs.
const K156 = { skip: X10_ON ? 'the K156 bar is not drawn while x10 or b1 is on' : false };
const xy = s => { const m = /x = (-?\d+) y = (-?\d+)/.exec(s); return [Number(m[1]), Number(m[2])]; };

test('a light on black becomes a transparent light: alpha is the brightest channel, the colour keeps its hue', () => {
  const rgba = lightToAlpha(Buffer.from([0, 0, 0, 200, 100, 0, 255, 255, 255]), 3, 1);
  assert.deepEqual([...rgba.subarray(0, 4)], [0, 0, 0, 0]);
  assert.deepEqual([...rgba.subarray(4, 8)], [255, 128, 0, 200]);
  assert.deepEqual([...rgba.subarray(8, 12)], [255, 255, 255, 255]);
});

test('the black ground reached from the border turns transparent; a dark line closed off inside a shape stays', () => {
  // 5 x 5: black border, a light ring, a black centre the ring closes off
  const W = 5, px = (x, y) => (x === 0 || y === 0 || x === 4 || y === 4) ? [0, 0, 0] : (x === 2 && y === 2) ? [5, 5, 5] : [220, 200, 160];
  const rgba = Buffer.alloc(W * W * 4);
  for (let y = 0; y < W; y++) for (let x = 0; x < W; x++) { const [r, g, b] = px(x, y); rgba.set([r, g, b, 255], (y * W + x) * 4); }
  const out = matteDark(rgba, W, W, 40);
  assert.equal(out[3], 0, 'a border pixel');
  assert.equal(out[(1 * W + 1) * 4 + 3], 255, 'the ring');
  assert.equal(out[(2 * W + 2) * 4 + 3], 255, 'the closed-off centre');
});

test('an opaque layer covers what is under it; a transparent one leaves it', () => {
  const under = Buffer.from([10, 20, 30, 255, 10, 20, 30, 255]);
  const top = Buffer.from([200, 100, 50, 255, 200, 100, 50, 0]);
  const out = over(under, top, 2, 1);
  assert.deepEqual([...out.subarray(0, 4)], [200, 100, 50, 255]);
  assert.deepEqual([...out.subarray(4, 8)], [10, 20, 30, 255]);
});

test('every window button of the top bar draws a ZIN emblem the module makes, and every emblem is drawn', () => {
  const o = TOPBAR();
  const drawn = new Set(Object.values(o.replace).map(v => v.quadTextureSprite ?? v.spriteType).filter(s => s?.startsWith('GFX_zin_tb_')));
  const own = DATA.emblems.filter(e => !e.engineTexture);
  const made = new Set(['GFX_zin_tb_bar', 'GFX_zin_tb_flag', 'GFX_zin_tb_value_bar', 'GFX_zin_tb_gd_plaque', ...own.map(e => `GFX_zin_tb_${e.key}`),
    ...DATA.speed.candles.map((_, i) => `GFX_zin_tb_speed_${i + 1}`), 'GFX_zin_tb_speed_down', 'GFX_zin_tb_speed_up',
    ...DATA.valueIcons.icons.map(x => `GFX_zin_tb_${x.name}`), ...DATA.alertGlows.map(g => `GFX_zin_tb_${g.name}`), ...DATA.finial.buttons.map(b => `GFX_zin_tb_${b.key}`)]);
  assert.deepEqual([...drawn].sort(), [...made].sort());
  assert.equal(own.length, 14);
  assert.equal(new Set(DATA.emblems.map(e => e.key)).size, DATA.emblems.length);
  // the market's emblem goes to the texture of the base game sprite the engine swaps onto the diplomacy button (K174, build 13 review)
  const market = DATA.emblems.find(e => e.key === 'market');
  assert.equal(market.engineTexture, 'gfx/interface/topbar/toolbar/international_market_button.dds');
  assert.match(readFileSync(`${GAME}/interface/topbar.gfx`, 'latin1'), /name = "GFX_topbar_international_market"\s+texturefile = "gfx\/interface\/topbar\/toolbar\/international_market_button\.dds"\s+noOfFrames = 2/);
});

test('the bar is as wide as the base game bar it replaces, no taller than the windows allow, and its run is not enlarged', () => {
  assert.equal(DATA.bar.width, 2346);
  // every window opens at y 78 (the base game's bar is 87 px and its windows overlap its last 9)
  // the window line (modules/ui_layout.mjs WINDOW_TOP: 92 px since K174, 110 since the owner's answer 131): every window opens under it,
  // and the bar's body is cut to it
  assert.equal(DATA.bar.height, WINDOW_TOP, `the bar is ${DATA.bar.height} px`);
  assert.ok(DATA.bar.height <= 110, `the bar is ${DATA.bar.height} px`);
  assert.ok(DATA.bar.runHeight <= DATA.bar.run.height, 'the run is reduced, never enlarged');
  assert.ok(DATA.button.emblem <= Math.min(...DATA.button.cell));
});

test('every value box of the top bar holds its widest real figure in the figure face', K156, () => {
  // the advances of hoi_30header (the figures' face), from the font the mod ships
  const glyph = new Map();
  for (const l of readFileSync(`${ZIN}/gfx/fonts/hoi_30header.fnt`, 'utf8').split(/\r?\n/)) {
    const m = /^char id=(\d+).*?width=(\d+).*?xoffset=(-?\d+).*xadvance=(-?\d+)/.exec(l);
    if (m) glyph.set(Number(m[1]), { w: Number(m[2]), xo: Number(m[3]), a: Number(m[4]) });
  }
  // the figure's ink: the advances up to its last glyph, then that glyph's drawn extent (its padding runs past the advance). The engine
  // cuts a figure whose ink passes the box (the fourteenth build: "100%", 46 px of advance and 48 of ink, read "10..." in a 46 px box).
  const width = t => { const g = [...t].map(c => glyph.get(c.codePointAt(0)) ?? { w: 0, xo: 0, a: 0 }); return g.slice(0, -1).reduce((a, x) => a + x.a, 0) + Math.max(g.at(-1).a, g.at(-1).xo + g.at(-1).w); };
  const raw = TOPBAR().raw;
  // the widest figure each value shows in the game (data/ui/topbar_k156.json layout.values: the captures cut manpower at 70 px and fuel at
  // 48); the box holds it and is at most one grid step (4 px, after a 2 px margin) wider
  for (const { key: name, widest: figure } of DATA.layout.values.groups.flat()) {
    const box = Number(raw[name].maxWidth);
    assert.ok(box >= width(figure), `${name}: "${figure}" is ${width(figure)} px in a ${box} px box`);
    assert.ok(box - width(figure) < 4 + 2, `${name}: the ${box} px box is wider than "${figure}" (${width(figure)} px) needs`);
  }
});

// ---- K172: the banner and the grid

test('the niche opening is found on a carved panel and its thin seams do not join it to the wood around it', () => {
  // 20 x 12: light wood; a dark panel 4..15 x 3..8 with its corners carved off; a 1 px dark seam from the panel to the edge
  const W = 20, H = 12, rgba = Buffer.alloc(W * H * 4);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const panel = x >= 4 && x <= 15 && y >= 3 && y <= 8 && !((x === 4 || x === 15) && (y === 3 || y === 8));
    const seam = y === 5 && x < 4;
    rgba.set(panel || seam ? [20, 12, 8, 255] : [140, 100, 60, 255], (y * W + x) * 4);
  }
  const o = nicheOpening(rgba, W, H, 50, 1);
  assert.deepEqual([o.x, o.y, o.w, o.h], [4, 3, 12, 6]);
  assert.deepEqual(o.spans[0], [1, 10], 'the carved corner stays uncovered');
  assert.deepEqual(o.spans[2], [0, 11]);
});

test('the niche cuts keep the columns around them, and the cut niche is the width the grid starts after', K156, () => {
  assert.deepEqual(nicheColumns({ left: 10, width: 100 }, [{ left: 70, width: 10 }, { left: 30, width: 5 }]), [[10, 20], [35, 35], [80, 30]]);
  assert.throws(() => nicheColumns({ left: 10, width: 100 }, [{ left: 5, width: 10 }]), /outside/);
  const L = DATA.layout;
  assert.ok(L.values.x > nicheWidth() && L.buttons.x > nicheWidth(), `the rows start at ${L.values.x} and ${L.buttons.x}, the niche ends at ${nicheWidth()}`);
});

test('the banner is exactly the niche opening: no gap on any side, nothing outside it, no scale', K156, async () => {
  const o = DATA.flag.opening, tb = TOPBAR();
  // the banner's own proportion (82:52) within one pixel either way, so the realm's flag is not distorted
  assert.ok(Math.abs(o.w - o.h * 82 / 52) <= 1, `the opening ${o.w} x ${o.h} is not the banner's proportion`);
  assert.deepEqual(xy(tb.raw.player_flag.position), [o.x, o.y]);
  assert.equal(tb.replace.player_flag.quadTextureSprite, 'GFX_zin_tb_flag');
  assert.equal(tb.setRaw.player_flag, undefined, 'a masked flag draws at its mask size and ignores a scale');
  // the opening measured on the bar as cut from the generated sheet (when the sheet is in this checkout)
  const sheet = `${ZIN}/art/source/${DATA.sheets.segments}`;
  if (existsSync(sheet)) {
    const n = await cutNiche(readFileSync(sheet), DATA.bar), m = nicheOpening(n.data, n.w, n.h, DATA.flag.threshold);
    assert.deepEqual({ x: m.x, y: m.y, w: m.w, h: m.h }, o, 'the measured opening and the banner rectangle differ');
    assert.equal(n.w, nicheWidth());
  }
});

test('every value cell is on the measured ink: each icon centred in its box, the figure inkGap from the icon\'s ink, gap between values, groupGap and a divider between groups (K188)', K156, () => {
  const V = DATA.layout.values, tb = TOPBAR(), cloth = DATA.layout.rows.cloth;
  // the expected cells by independent arithmetic from the data's numbers
  let x = null;
  const dividers = [];
  for (const [g, group] of V.groups.entries()) {
    for (const [i, v] of group.entries()) {
      const s = Math.min(V.box / v.size[0], V.box / v.size[1]), w = v.size[0] * s, h = v.size[1] * s;
      // the ink cursor: this icon's ink starts at x; its box starts iconInk[0] before
      if (x === null) x = V.x + v.iconInk[0];
      const bx = x - v.iconInk[0], fx = bx + v.iconInk[1] + V.inkGap - v.figureInk[0];
      // the icon (the experience values count from their own window, which is the cell)
      let [ix, iy] = xy(tb.raw[v.icon].position), [tx, ty] = xy(tb.raw[v.key].position);
      if (v.window) {
        const [wx, wy] = xy(tb.raw[v.window].position);
        assert.equal(wx, bx, `${v.window}: the window is the cell`);
        assert.equal(wy, cloth[0]);
        ix += wx; iy += wy; tx += wx; ty += wy;
      }
      assert.ok(Math.abs(ix + w / 2 - (bx + V.box / 2)) <= 0.5 && Math.abs(iy + h / 2 - (V.boxTop + V.box / 2)) <= 0.5, `${v.icon} is not centred in its box at ${bx}`);
      assert.ok(Math.max(w, h) >= V.box - 0.01 && Math.max(w, h) <= V.box + 0.01, `${v.icon} does not fill its box`);
      assert.equal(Number(tb.setRaw[v.icon].scale).toFixed(2), s.toFixed(2), `${v.icon} scale`);
      assert.deepEqual([tx, ty], [fx, V.textY], `${v.key}: the figure is off the icon's ink`);
      assert.equal(Number(tb.raw[v.key].maxWidth), v.figure);
      if (v.bar) {
        assert.deepEqual(xy(tb.raw[v.bar].position), [fx, V.barY], `${v.bar} is not under its figure`);
        assert.equal(tb.replace[v.bar].spriteType, 'GFX_zin_tb_value_bar', `${v.bar}: the thin kit bar`);
        assert.ok(45 <= v.figure, `${v.bar}: the bar runs past its figure box`);
      }
      x = fx + v.figureInk[1] + (i < group.length - 1 ? V.gap : 0);
    }
    if (g < V.groups.length - 1) { dividers.push(x + V.groupGap); x += 2 * V.groupGap + V.divider; }
  }
  const drawn = tb.insertAfter[0].lines.join('\n');
  const found = [...drawn.matchAll(/name = "zin_tb_divider_\d+"[\s\S]*?position = (\{[^}]*\})/g)].map(m => xy(m[1])[0]);
  assert.deepEqual(found, dividers, 'a divider is off the gutter between two groups');
  // the row ends before the carved end at the reference width
  assert.ok(x < DATA.layout.reference[0] - DATA.layout.origin[0] - DATA.layout.end.width, `the values run to ${x}`);
});

test('every window button is one cell on the grid, the open state lights the whole cell, the row clears the carved end at 1280', K156, () => {
  const B = DATA.layout.buttons, tb = TOPBAR(), [CW, CH] = B.cell;
  assert.deepEqual(DATA.button.cell, B.cell, 'the button texture is the grid cell');
  assert.deepEqual(xy(tb.raw.country_menu_window.position), [B.x, B.y]);
  assert.deepEqual([B.y, B.y + CH], DATA.layout.rows.rail, 'the cell is the rail row');
  let k = 0;
  for (const [g, group] of B.groups.entries()) for (const key of group) {
    const el = B.elements[key], want = k * B.pitch + g * B.groupGap;
    const got = el.origin === null ? xy(tb.raw.faction_button_container.position)[0] : xy(tb.raw[el.name].position)[0] + el.origin;
    assert.equal(got, want, `${key} is off the grid`);
    if (el.origin !== null) assert.equal(xy(tb.raw[el.name].position)[1], 0, `${key} is off the baseline`);
    if (el.glow) { const [gx, gy] = xy(tb.raw[el.glow.name].position); assert.ok(Math.abs(gx + el.origin + el.glow.size[0] / 2 - (want + CW / 2)) <= 0.5 && Math.abs(gy + el.glow.size[1] / 2 - CH / 2) <= 0.5, `${el.glow.name} is not centred on its cell`); }
    assert.ok((el.badges ?? []).length <= 1, `${key}: one counter per button`);
    for (const b of el.badges ?? []) if (b.bg) assert.deepEqual(xy(tb.raw[b.bg].position), [want - el.origin + CW - B.badge.dx, B.badge.y], `${b.bg} is off its cell's corner`);
    k++;
  }
  assert.equal(k, 14);
  assert.ok(B.pitch > CW && CW - B.emblem >= 16, 'the emblems have room either side');
  // at 1280 the carved end starts after the last button (right-anchored x count from the window's right edge, screen width - origin);
  // nothing else stands on the rail (K174: the music list and the achievements sit on the end piece)
  const cells = topbarCells(), last = cells.filter(c => c.row === 'buttons').at(-1).cell;
  const edge = 1280 - DATA.layout.origin[0];
  assert.ok(last.x + last.w + 8 <= edge - DATA.layout.end.width, `at 1280 the buttons end at ${last.x + last.w} and the carved end starts at ${edge - DATA.layout.end.width}`);
  assert.ok(!cells.some(c => c.row === 'right'));
});

test('the finial buttons sit on the carved finial in lozenge cells of one size, each scaled to its cell, inside the bar and the end piece', K156, () => {
  const E = DATA.layout.end, tb = TOPBAR(), scroll = topbarCells().filter(c => c.row === 'scroll');
  assert.deepEqual(scroll.map(c => c.name).sort(), ['achievements_button', 'dismissed_alerts_button', 'help_button', 'menu_button', 'playlist_button']);
  for (const c of scroll) {
    assert.deepEqual([c.cell.w, c.cell.h], [E.buttons.cell, E.buttons.cell]);
    assert.deepEqual(xy(tb.raw[c.name].position), [c.cell.x, c.cell.y]);
    assert.ok(Math.abs(Number(tb.setRaw[c.name].scale) * E.buttons.native[c.name] - E.buttons.cell) < 0.05, `${c.name} is not scaled to its cell`);
    assert.ok(c.cell.y >= 0 && c.cell.y + c.cell.h <= DATA.bar.height && -c.cell.x <= E.width, `${c.name} leaves the end piece`);
  }
  // finial C (the lead): square plaques at least 3 px apart, 3 px from the screen edge and 3 px from the speed-up arrow, and every cell
  // clears the date plate's text box
  const CLEAR = 3, gapOf = (a, b) => Math.max(b.x - (a.x + a.w), a.x - (b.x + b.w), b.y - (a.y + a.h), a.y - (b.y + b.h));
  for (const [i, a] of scroll.entries()) for (const b of scroll.slice(i + 1)) assert.ok(gapOf(a.cell, b.cell) >= CLEAR, `${a.name} and ${b.name} are ${gapOf(a.cell, b.cell)} px apart`);
  for (const c of scroll) assert.ok(-(c.cell.x + c.cell.w) >= CLEAR, `${c.name} is ${-(c.cell.x + c.cell.w)} px from the edge`);
  const up = topbarCells().find(c => c.name === 'button_speedup'), upRight = { ...up.drawn, x: up.drawn.x - E.width };
  for (const c of scroll) assert.ok(gapOf(c.cell, upRight) >= CLEAR, `${c.name} is ${gapOf(c.cell, upRight)} px from the speed-up arrow`);
  for (const c of scroll) assert.ok(c.cell.x >= -(E.width - E.date.x - E.date.w), `${c.name} reaches the date plate`);
  for (const b of DATA.finial.buttons) assert.equal(TOPBAR().replace[b.name].quadTextureSprite, `GFX_zin_tb_${b.key}`);
});

test('the date sits centred in the plate of the carved end, and the plate holds the longest real date in its face', K156, () => {
  const E = DATA.layout.end, tb = TOPBAR();
  const adv = new Map();
  for (const l of readFileSync(`${ZIN}/gfx/fonts/${E.dateFontFile ?? E.dateFont}.fnt`, 'utf8').split(/\r?\n/)) { const m = /^char id=(\d+).*xadvance=(-?\d+)/.exec(l); if (m) adv.set(Number(m[1]), Number(m[2])); }
  const width = s => [...s].reduce((a, c) => a + (adv.get(c.codePointAt(0)) ?? 0), 0);
  assert.equal(tb.raw.DateText.format, 'centre');
  assert.equal(tb.replace.DateText.font, E.dateFont, 'the date is set in the face the plate is measured in');
  assert.deepEqual(xy(tb.raw.DateText.position), [E.date.x - E.width, E.date.y]);
  assert.ok(width(E.longestDate) <= E.date.w - 8, `"${E.longestDate}" is ${width(E.longestDate)} px in a ${E.date.w} px plate`);
  // the month names of the calendar: the longest date uses the longest short name
  const cal = readFileSync(`${ZIN}/localisation/replace/00_zin_calendar_l_english.yml`, 'utf8');
  const shorts = [...cal.matchAll(/^ (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec):0 "([^"]+)"/gm)].map(m => m[2]);
  assert.equal(shorts.length, 12);
  for (const m of shorts) assert.ok(width(`00:00, 30 ${m}, 1748`) <= width(E.longestDate), `${m} makes a longer date`);
  // centred top to bottom (the fourteenth build: the date sat high): the pause plate's band and the digits' ink on the carved plate's field,
  // the rows measured on that build's capture (layout.end.centring)
  const C = E.centring, mid = ([a, b]) => (a + b) / 2, field = mid(C.frame);
  assert.ok(Math.abs(E.plate.y + mid(C.band) - field) <= 0.5, `the band centres at ${E.plate.y + mid(C.band)}, the field at ${field}`);
  assert.ok(Math.abs(E.date.y + mid(C.ink) - field) <= 0.5, `the digits centre at ${E.date.y + mid(C.ink)}, the field at ${field}`);
});

test('the speed arrows and candles sit in one row of equal cells on one baseline above the bar\'s bottom rule, centred under the date plate', K156, () => {
  const S = DATA.layout.speed, tb = TOPBAR();
  const names = ['button_speeddown', 'button_speedstep1', 'button_speedstep2', 'button_speedstep3', 'button_speedstep4', 'button_speedstep5', 'button_speedup'];
  const sizes = names.map(n => n.includes('step') ? S.candle : S.arrow), at = names.map(n => xy(tb.raw[n].position));
  const feet = at.map(([, y], i) => y + sizes[i][1]);
  assert.ok(feet.every(f => f === S.baseline), `feet ${feet}`);
  assert.ok(S.baseline <= DATA.layout.rows.rail[1] - 2 && Math.min(...at.map(([, y]) => y)) >= 0, 'the row stays inside the bar');
  for (const n of DATA.layout.parkedCounters) assert.deepEqual(xy(tb.raw[n].position), [-9000, -9000]);
  const cellOf = at.map(([x], i) => x - Math.floor((S.pitch - sizes[i][0]) / 2));
  for (let i = 1; i < 7; i++) assert.equal(cellOf[i] - cellOf[i - 1], S.pitch + (i === 1 || i === 6 ? S.gap : 0), `${names[i]} is off the grid`);
  assert.equal((cellOf[0] + cellOf[6] + S.pitch) / 2, S.plateCentre);
});

test('the alerts hang under the bar on their own cells from the first value, end before the age strip, and clear the bar', K156, () => {
  const A = DATA.layout.alerts, al = topbarOverrides()['interface/alerts.gui'].raw;
  const aoaz = JSON.parse(readFileSync(new URL('../data/ui/aoaz_bar.json', import.meta.url), 'utf8')).window;
  assert.deepEqual(xy(al.alerticon_startposition.position), [A.x + 1, A.y - 1]);
  assert.deepEqual(xy(al.alerticon_offset.position), A.pitch);
  // K174 (the lead's ruling): the strip is right-aligned under the carved end, 4 px from the screen's edge, where an open window never
  // covers it; the alerts start under the bar's first value and end 8 px before the strip, both counted from the right at any width
  assert.equal(aoaz.orientation, 'upper_right');
  assert.equal(-aoaz.x - aoaz.w, 4, 'the strip ends 4 px from the right edge');
  assert.equal(A.x, DATA.layout.values.x + DATA.layout.origin[0], 'the alerts start under the first value');
  assert.equal(A.endFromRight, -aoaz.x + 8, 'the alerts end 8 px before the strip');
  assert.deepEqual(xy(al.alerticon_endposition.position), [A.endFromRight, 0]);
  for (const W of [1280, 1600, 1920]) assert.ok(A.x + A.cell[0] <= W - A.endFromRight, `at ${W} there is room for one alert`);
  // the strip and the alert row share one top and one height
  assert.equal(aoaz.y, A.y, 'the strip and the alerts share one top');
  assert.equal(aoaz.h, A.cell[1], 'the strip and the alerts share one height');
  assert.ok(A.y >= DATA.bar.height + DATA.layout.origin[1], 'the alerts are under the bar');
  assert.ok(A.pitch[0] > A.cell[0], 'the alert cells have a gap');
});

test('the bar is as tall as the kit screen constant, and its rows and the alerts lie within and under it', async () => {
  const { TOP_BAR_HEIGHT } = await import('./ui_kit.mjs');
  assert.equal(DATA.bar.height, TOP_BAR_HEIGHT);
  const { cloth, rail } = DATA.layout.rows;
  assert.ok(cloth[0] >= 0 && cloth[1] < rail[0] && rail[1] <= TOP_BAR_HEIGHT, `rows ${cloth} and ${rail} in ${TOP_BAR_HEIGHT}`);
  assert.ok(DATA.layout.alerts.y >= TOP_BAR_HEIGHT + DATA.layout.origin[1]);
});

test('the top bar and the alert row pass the layout lint (K181, K174); every waiver says why', K156, async () => {
  const { expectLayout, spriteIndex } = await import('../lib/gui_lint.mjs');
  const { militaryOverrides } = await import('./ui_military.mjs');
  // the bar's own sprites at the sizes this module cuts (the mod folder holds the last build's textures)
  const sprites = spriteIndex(), [CW, CH] = DATA.button.cell, o = DATA.flag.opening;
  for (const e of DATA.emblems) sprites.set(`GFX_zin_tb_${e.key}`, { kind: 'sprite', w: CW, h: CH, frames: 2 });
  for (const x of DATA.valueIcons.icons) sprites.set(`GFX_zin_tb_${x.name}`, { kind: 'sprite', w: DATA.valueIcons.size, h: DATA.valueIcons.size, frames: (x.cells ?? x.boxes).length });
  for (const b of DATA.finial.buttons) sprites.set(`GFX_zin_tb_${b.key}`, { kind: 'sprite', w: DATA.finial.size, h: DATA.finial.size, frames: 2 });
  for (const g of DATA.alertGlows) sprites.set(`GFX_zin_tb_${g.name}`, { kind: 'sprite', w: g.size[0], h: g.size[1], frames: 1 });
  for (let n = 1; n <= 5; n++) sprites.set(`GFX_zin_tb_speed_${n}`, { kind: 'sprite', w: DATA.layout.speed.candle[0], h: DATA.layout.speed.candle[1], frames: 3 });
  for (const k of ['down', 'up']) sprites.set(`GFX_zin_tb_speed_${k}`, { kind: 'sprite', w: DATA.speed.arrow, h: DATA.speed.arrow, frames: 1 });
  sprites.set('GFX_zin_tb_flag', { kind: 'masked', w: o.w, h: o.h, frames: 1 });
  await expectLayout(militaryOverrides().files.get('interface/topbar.gui'), {
    file: 'interface/topbar.gui', sprites, waive: [
      ...['decisionview_amount_to_take_items', 'intelview_ops_prepared_or_completed_items', 'prototype_rewards_aquired'].map(element => ({ rule: 'L5', element, reason: "the counter sits on its button cell's corner by design" })),
    ],
  });
  // the alert row under the bar (K174: linted with the bar and the age strip); ZIN moves only its start, pitch and end, and the cells keep
  // the base game's own geometry, whose pictures reach a few pixels past their cells there too
  const cell = "the base game's own alert cell, unchanged (the same finding in its alerts.gui)";
  await expectLayout(militaryOverrides().files.get('interface/alerts.gui'), {
    file: 'interface/alerts.gui', sprites, waive: [...['icon', 'red_alert_glow', 'yellow_alert_glow', 'alert_stack', 'country_flag', 'alert_counter', 'alert_counter_value'].map(element => ({ rule: 'L6', element, reason: cell })),
      { rule: 'L5', element: 'alert_counter_value', reason: `${cell}: the count sits on its stack` }],
  });
});

test('the value row keeps its measured ink: every icon and widest figure measured again from the textures, one centre line, the bars 2 px under the digits and 3 px off the rule (K188)', K156, async () => {
  const { buildTopbar, DIR } = await import('./ui_topbar.mjs'), { decodeRgba } = await import('../lib/image_codec.mjs');
  const V = DATA.layout.values, files = new Map(), texts = new Map();
  await buildTopbar({ files, add: (p, b) => files.set(p, b), text: (p, s) => texts.set(p, s) });
  // the thin bar is the kit's own trough and fill (no texture drawn for it, K152), at the bar's height
  const kit = JSON.parse(readFileSync(new URL('../data/ui/kit.json', import.meta.url), 'utf8')), gfx = files.get('interface/zin_topbar.gfx').toString('utf8');
  assert.ok(['bar_fill', 'bar_ground'].every(k => kit.pieces.some(p => p.key === k)), 'the kit has its bar pieces');
  assert.match(gfx, new RegExp(`name = "GFX_zin_tb_value_bar"[\\s\\S]*?textureFile1 = "${kit.dir}/bar_fill.dds"[\\s\\S]*?textureFile2 = "${kit.dir}/bar_ground.dds"[\\s\\S]*?size = \\{ x = 45 y = ${V.barHeight} \\}`));
  // an icon's ink (alpha over 96) in its box, from the texture the bar writes: a new icon with other margins fails here
  const tex = Object.fromEntries(DATA.valueIcons.icons.map(x => [x.element, `${DIR}/${x.name}.dds`]));
  const ink = async t2 => { const i = await decodeRgba(files.get(t2), 'dds'), W = i.width ?? i.w, H = i.height ?? i.h, px = i.data ?? i.rgba; let l = 1e9, r = -1; for (let y = 0; y < H; y++) for (let x = 0; x < V.box; x++) if (px[(y * W + x) * 4 + 3] > 96) { l = Math.min(l, x); r = Math.max(r, x + 1); } return [l, r]; };
  // a figure's ink in the face, from the face's texture
  const fnt = readFileSync(`${ZIN}/gfx/fonts/${V.figureFace}.fnt`, 'utf8'), page = /file="([^"]+)"/.exec(fnt)[1], img = await decodeRgba(readFileSync(`${ZIN}/gfx/fonts/${page}`), page.split('.').pop()), FW = img.width ?? img.w, fpx = img.data ?? img.rgba;
  const ch = new Map(); for (const l of fnt.split(/\r?\n/)) { const m = /^char id=(\d+)\s+x=(\d+)\s+y=(\d+)\s+width=(\d+)\s+height=(\d+)\s+xoffset=(-?\d+)\s+yoffset=(-?\d+)\s+xadvance=(-?\d+)/.exec(l); if (m) ch.set(+m[1], m.slice(2).map(Number)); }
  const figure = s => { let pen = 0, l = 1e9, r = -1e9, top = 1e9, bot = -1e9; for (const c of s) { const [gx, gy, gw, gh, xo, yo, xa] = ch.get(c.codePointAt(0)); for (let j = 0; j < gh; j++) for (let i = 0; i < gw; i++) if (fpx[((gy + j) * FW + gx + i) * 4 + 3] > 96) { l = Math.min(l, pen + xo + i); r = Math.max(r, pen + xo + i + 1); top = Math.min(top, yo + j); bot = Math.max(bot, yo + j + 1); } pen += xa; } return { x: [l, r], y: [top, bot] }; };
  for (const v of V.groups.flat()) {
    if (tex[v.icon]) assert.deepEqual(await ink(tex[v.icon]), v.iconInk, `${v.key}: the icon's ink moved; measure it again into iconInk`);
    assert.deepEqual(figure(v.widest).x, v.figureInk, `${v.key}: the ink of "${v.widest}" in ${V.figureFace}`);
  }
  // the gaps on the laid cells, ink to ink
  const cells = topbarCells().filter(c => c.row === 'values'), divs = topbarCells().filter(c => c.row === 'dividers');
  for (const c of cells) assert.equal(c.ink.figure[0] - c.ink.icon[1], V.inkGap, `${c.name}: icon to figure`);
  for (let i = 1; i < cells.length; i++) {
    const a = cells[i - 1], b = cells[i], d = divs.find(x => x.cell.x > a.ink.figure[1] && x.cell.x < b.ink.icon[0]);
    if (d) assert.deepEqual([d.cell.x - a.ink.figure[1], b.ink.icon[0] - (d.cell.x + V.divider)], [V.groupGap, V.groupGap], `the divider between ${a.name} and ${b.name}`);
    else assert.equal(b.ink.icon[0] - a.ink.figure[1], V.gap, `${a.name} to ${b.name}`);
  }
  // one centre line on the cloth row: the digits' ink and the icon boxes centre on it; the bars 2 px under the digits, 3 px off the rule
  const [c0, c1] = DATA.layout.rows.cloth, mid = (c0 + c1) / 2, dg = figure('0123456789').y;
  assert.equal(V.textY + (dg[0] + dg[1]) / 2, mid, 'the digits centre on the row');
  assert.equal(V.boxTop + V.box / 2, mid, 'the icons centre on the row');
  assert.equal(V.barY - (V.textY + dg[1]), 2, 'the bars stand 2 px under the digits');
  assert.ok(c1 - (V.barY + V.barHeight) >= 3, 'the bars stay 3 px off the cloth\'s rule');
  // the row ends before the carved end at 1600
  const last = cells.at(-1), end = 1600 - DATA.layout.end.width - DATA.layout.origin[0];
  assert.ok(last.ink.figure[1] + 8 <= end, `the row ends at ${last.ink.figure[1]}, the carved end at ${end}`);
});

test('the date face is drawn at full strength: an alias of its glyphs in white, never the bare face (the base game draws hoi_22tech at a quarter alpha; K174, K186.3)', () => {
  const E = DATA.layout.end, tc = JSON.parse(readFileSync(new URL('../data/ui/textcolors.json', import.meta.url), 'utf8'));
  const alias = tc.aliases.fonts.find(f => f.name === E.dateFont);
  assert.ok(alias, `${E.dateFont} is a ZIN face`);
  assert.deepEqual(alias.fontfiles, [`gfx/fonts/${E.dateFontFile}`]);
  assert.equal(alias.color.toLowerCase(), '0xffffffff');
});

test('finial C: the end piece keeps its width, the plate loses its middle columns above the seam, the rows below the seam stay whole', async () => {
  const sharp = (await import('sharp')).default, { shortenEnd } = await import('./ui_topbar.mjs');
  const box = DATA.bar.end, sh = DATA.bar.endShorten, sheet = readFileSync(`${ZIN}/art/source/${DATA.sheets.segments}`);
  const png = await shortenEnd(sheet, box, sh), meta = await sharp(png).metadata();
  assert.deepEqual([meta.width, meta.height], [box.width, box.height]);
  assert.equal(Math.round(sh.cut.width * DATA.bar.runHeight / box.height), 14, 'the plate is 14 px shorter on the bar');
  const raw = async (b, l, t, w, h) => sharp(b).extract({ left: l, top: t, width: w, height: h }).ensureAlpha().raw().toBuffer();
  const up = sh.seam - box.top, lo = box.height - up;
  assert.ok((await raw(png, 0, up, box.width, lo)).equals(await raw(sheet, box.left, sh.seam, box.width, lo)), 'the rows below the seam are the sheet\'s');
  const right = box.left + box.width - sh.column;
  assert.ok((await raw(png, box.width - right, 0, right, up)).equals(await raw(sheet, sh.column, box.top, right, up)), 'the carving keeps its place');
  const a = sh.cut.left - box.left;
  assert.ok((await raw(png, a, 0, 4, up)).equals(await raw(sheet, sh.cut.left + sh.cut.width, box.top, 4, up)), 'the plate closes over the cut');
});

test('the market emblem is cut at the base file\'s own frame and only the bar writes it: its reskin row has the writer topbar (the fourteenth build)', async () => {
  const market = DATA.emblems.find(e => e.key === 'market');
  const inv = JSON.parse(readFileSync(new URL('../data/ui/vanilla_inventory.json', import.meta.url), 'utf8'));
  const base = inv.sprites.find(s => s.name === 'GFX_topbar_international_market');
  // ui check 3: the file is the base game's size, two frames of the cell side by side
  assert.deepEqual(market.cell, [base.width / base.frames, base.height]);
  assert.ok(market.cell[0] >= DATA.button.emblem && market.cell[1] >= DATA.button.emblem, 'the emblem fits the cell');
  // ui check 6 and the duplicate staged file: the reskin leaves every engine texture of the bar to the bar
  const { TOPBAR_TEXTURES } = await import('../lib/ui_plan.mjs');
  const rows = readFileSync(new URL('../data/ui/reskin.json', import.meta.url), 'utf8').split('\n');
  for (const e of DATA.emblems.filter(e => e.engineTexture)) {
    assert.ok(TOPBAR_TEXTURES.has(e.engineTexture.toLowerCase()), `${e.engineTexture} is the bar's`);
    for (const s of inv.sprites.filter(s => (s.texture ?? '').toLowerCase() === e.engineTexture.toLowerCase())) {
      const row = JSON.parse(rows.find(l => l.startsWith(`{"name":"${s.name}",`)).replace(/,$/, ''));
      assert.equal(row.writer, 'topbar', `${s.name}: written by the bar`);
      assert.equal(row.sheet, undefined, `${s.name}: no reskin cells`);
    }
  }
});

test('the bar writes the market emblem at the base size and every other emblem in the button cell', K156, async () => {
  const { buildTopbar, DIR } = await import('./ui_topbar.mjs'), { ddsInfo } = await import('../lib/dds_info.mjs');
  const files = new Map(), staged = { files, add: (p, b) => { assert.ok(!files.has(p), `${p} staged twice`); files.set(p, b); }, text: (p, t) => files.set(p, Buffer.from(t)) };
  await buildTopbar(staged);
  for (const e of DATA.emblems) {
    const t = e.engineTexture ?? `${DIR}/${e.key}.dds`, info = ddsInfo(files.get(t));
    const [w, h] = e.cell ?? DATA.button.cell;
    assert.deepEqual([info.width, info.height], [w * 2, h], `${t}: two frames of ${w} x ${h}`);
  }
});


test('the pause plate: nothing drawn while the game runs, the kit\'s crimson band while it is paused (K186)', () => {
  const tb = TOPBAR(), E = DATA.layout.end, kit = JSON.parse(readFileSync(new URL('../data/ui/kit.json', import.meta.url), 'utf8'));
  // running: the button keeps its place and its click at the band's drawn size, on the clear tile
  assert.equal(tb.replace?.pause_button_date?.quadTextureSprite ?? tb.raw.pause_button_date.quadTextureSprite, 'GFX_tiled_window_transparent');
  assert.equal(tb.setRaw.pause_button_date.size, `{ x=${Math.round(206 * E.plate.scale)} y=${Math.round(28 * E.plate.scale)} }`);
  assert.deepEqual(xy(tb.raw.pause_button_date.position), xy(tb.raw.pause_button_date_paused.position));
  // paused: the base file's 206 x 28 at the plate's scale, written by the kit from the tablet: crimson, amber on hover
  assert.equal(tb.setRaw.pause_button_date_paused.scale, String(E.plate.scale));
  const e = kit.engine.find(x => x.texture === 'gfx/interface/date_pause_button.dds');
  assert.deepEqual(e.size, [206, 28]);
  assert.deepEqual(e.frames.map(f => f.map(l => `${l.piece}:${l.frame}`)), [['tablet:2'], ['tablet:1']]);
});

test('the Gathering Dark plaque: the engine button wears it at the carved end, its own icon and figure parked, the figure ink 4.5:1 on every state of the face (K186)', K156, async () => {
  const tb = TOPBAR(), G = DATA.gd, TW = DATA.layout.end.width;
  assert.deepEqual(xy(tb.raw.threat_value_button.position), [-(TW + G.gap + G.size[0]), G.y]);
  assert.equal(tb.replace.threat_value_button.Orientation, 'UPPER_RIGHT');
  for (const n of ['threat_button', 'threat_icon_glow', 'threat_value']) assert.deepEqual(xy(tb.raw[n].position), [-9000, -9000], `${n} is parked`);
  assert.ok(!DATA.layout.values.groups.flat().some(v => v.key === 'threat_value'), 'the value row has no Gathering Dark');
  // the ink of zin_gd_ink against the median of each plaque frame's figure panel (the right two thirds, the middle half of the height)
  const { buildTopbar, DIR } = await import('./ui_topbar.mjs'), { decodeRgba } = await import('../lib/image_codec.mjs');
  const files = new Map(); await buildTopbar({ files, add: (p, b) => files.set(p, b), text: () => {} });
  const i = await decodeRgba(files.get(`${DIR}/gd_plaque.dds`), 'dds'), W = i.width ?? i.w, px = i.data ?? i.rgba, [w, h] = G.size;
  const tc = JSON.parse(readFileSync(new URL('../data/ui/textcolors.json', import.meta.url), 'utf8')), ink = tc.aliases.fonts.find(f => f.name === G.figure.face);
  const c = parseInt(ink.color.slice(4), 16), lin = v => { v /= 255; return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }, L = (r, g, b) => 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
  const inkL = L(c >> 16 & 255, c >> 8 & 255, c & 255);
  for (let f = 0; f < 3; f++) {
    const ls = [];
    for (let y = Math.round(h * 0.25); y < Math.round(h * 0.75); y++) for (let x = G.figure.at[0]; x < G.figure.at[0] + G.figure.w; x++) { const k = (y * W + f * w + x) * 4; ls.push(L(px[k], px[k + 1], px[k + 2])); }
    ls.sort((a, b) => a - b);
    const face = ls[ls.length >> 1], ratio = (face + 0.05) / (inkL + 0.05);
    assert.ok(ratio >= 4.5, `frame ${f + 1}: the figure's ink is ${ratio.toFixed(2)}:1 on the face`);
  }
});

test('a bar in tiers stands at the screen corner, so its foot is the window line on the screen and no map shows between it and a window', { skip: X10_ON ? false : 'only a bar in tiers (b1, b13) moves the window' }, async () => {
  const { X10 } = await import('./ui_topbar_x10.mjs');
  if (!X10.tiers) return;
  assert.equal(TOPBAR().raw.topbar?.position, '{ x = 0 y = 0 }', 'the base game puts the bar at (-4, -1), one row above the window line');
  assert.equal(X10.tiers.upper + X10.tiers.lower, WINDOW_TOP, 'the bar is cut to the window line');
});
