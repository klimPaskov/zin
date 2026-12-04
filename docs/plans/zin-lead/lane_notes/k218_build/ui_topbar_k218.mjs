// The top bar K218 "stepped" (data/ui/topbar_k218.json; docs/plans/interface_r3/topbar_k218_build.md): the owner's choice of 19 November
// 2026 (K218), built new for its layout behind its own switch, which is off (`on`, or ZIN_TOPBAR_K218=1 for a render stage). When it is on:
//   modules/ui_topbar.mjs buildTopbar      cuts the K156 art as before, then drawK218 replaces the textures the bar draws with pieces cut
//                                          from five generated sheets (art/source/ui/topbar/k218_*.png) and the bar's own value signs,
//                                          window emblems and Gathering Dark lanterns (K210);
//   modules/ui_topbar_layout.mjs           takes its whole override of interface/topbar.gui and interface/alerts.gui from k218Overrides;
//   modules/ui.mjs                         lays the Aoaz items into the corner's labels and recesses (k218Strip) and writes the K218 ink faces.
// It only cuts, resizes, slices and lays generated pieces over each other. Nothing of x10 is used but the engine facts it proved (the masked
// flag in a housing, dark ink faces whose every colour code is dark, a bare orientation on windows).
//
//   k218Geometry(W)       -> every part at screen width W: { housing, beam, tier, values, plate, corner, alerts } with screen x (sx) and,
//                            where the engine anchors an element at the centre or the right, the anchored x (ax)
//   k218Overlaps(W)       -> [[a, b]] parts of one layer that overlap at width W (none is the rule at 1280, 1600 and 1920)
//   k218Overrides(base)   -> { 'interface/topbar.gui', 'interface/alerts.gui' } in the form of data/ui/military_ui.json `overrides`
//   k218Strip()           -> the Aoaz items' places in the corner (the strip's window is the corner)
//   drawK218(ctx)         -> replaces the textures in ctx (ui_topbar.mjs buildTopbar's lines, gfx and sprites)
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import sharp from 'sharp';
import { ddsA8R8G8B8Mips } from '../lib/map_raster.mjs';

export const K218_FILE = new URL('../data/ui/topbar_k218.json', import.meta.url);
export const K218 = JSON.parse(readFileSync(K218_FILE, 'utf8'));
export const K218_ON = process.env.ZIN_TOPBAR_K218 === '1' || K218.on === true;
const shaOf = b => createHash('sha256').update(b).digest('hex');
const pos = (x, y) => `{ x = ${x} y = ${y} }`;
const OFF = pos(-9000, -9000);
const R = Math.round;
const ORIENT = { left: 'UPPER_LEFT', centre: 'CENTER_UP', right: 'UPPER_RIGHT' };
const screenX = (anchor, x, W) => (anchor === 'right' ? W + x : anchor === 'centre' ? R(W / 2) + x : x);

// The ink faces of the bar (the bitmapfonts block of modules/ui.mjs): every colour code dark but the good, bad and warning ones
export function k218Fonts(data = K218) {
  const C = data.inkCodes, codes = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9', 'C', 'L', 'W', 'B', 'G', 'R', 'b', 'g', 'Y', 'H', 'T', 'O', 't'];
  return data.fonts.map(f => ({ ...f, textcolors: Object.fromEntries(codes.map(c => [c, { vanilla: C[c] ?? C.dark }])) }));
}

/** Every part of the bar at screen width W (1600 the reference). */
export function k218Geometry(W = 1600, data = K218) {
  const P = data.pieces;
  // the housing: the whole 92 px, its width and its opening at that scale
  const hs = data.housing.height / P.housing[3], housing = { x: 0, y: 0, w: R(P.housing[2] * hs), h: data.housing.height, s: hs };
  housing.opening = { x: R((P.housingOpening[0] - P.housing[0]) * hs), y: R((P.housingOpening[1] - P.housing[1]) * hs), w: R(P.housingOpening[2] * hs), h: R(P.housingOpening[3] * hs) };
  const bs = data.beam.height / P.beam[3], beam = { x: housing.w - 16, y: 0, h: data.beam.height, s: bs, tile: R((P.beamTile[1] - P.beamTile[0]) * bs) };
  // the tier: a post, the groups of seats with a post between them, the scroll
  const T = data.tier, ss = T.seatW / P.seat[2], seatH = R(P.seat[3] * ss), ps = T.postH / P.post[3], postW = R(P.post[2] * ps);
  const sc = seatH / P.scroll[3], scroll = { w: R(P.scroll[2] * sc), h: seatH };
  const niche = { x: R(P.seatNiche[0] * ss), y: R(P.seatNiche[1] * ss), w: R(P.seatNiche[2] * ss), h: R(P.seatNiche[3] * ss) };
  const seats = [], posts = [];
  let x = T.x;
  T.groups.forEach((g, gi) => {
    posts.push({ x, y: T.y, w: postW, h: T.postH });
    x += postW;
    for (const key of g) { seats.push({ key, group: gi, x, y: T.y, w: T.seatW, h: seatH }); x += T.seatW; }
  });
  const tier = { x: T.x, y: T.y, seatW: T.seatW, seatH, seatScale: ss, niche, emblem: T.emblem, posts, postW, seats, scroll: { x, y: T.y, ...scroll }, end: x + scroll.w };
  // the watched values: each a box (sign, label) whose centre is anchored on its own
  const V = data.values;
  const values = V.items.map(v => {
    const lw = V.overlap + V.textPad + v.figure + V.padRight, w = V.sign - V.overlap + lw, a0 = v.centre - R(w / 2);
    const g = { key: v.key, item: v, anchor: v.anchor, orient: ORIENT[v.anchor], w,
      sign: { ax: a0, y: V.signY, s: V.sign }, label: { ax: a0 + V.sign - V.overlap, y: V.label.y, w: lw, h: V.label.height },
      text: { ax: a0 + V.sign + V.textPad, y: V.textY, w: v.figure, h: V.label.height } };
    for (const k of ['sign', 'label', 'text']) g[k].sx = screenX(v.anchor, g[k].ax, W);
    g.sx = g.sign.sx; g.ax = a0;
    return g;
  });
  // the hanging plate, right-anchored: x counted from the screen's right edge (negative)
  const PL = data.plate, widths = PL.items.map(i => PL.sign - PL.overlap + PL.textPad + i.figure + PL.padRight + PL.overlap);
  const pw = widths.reduce((s, w) => s + w, 0) + PL.gap * (PL.items.length - 1) + 2 * PL.pad, px = -PL.right - pw;
  let lx = px + PL.pad;
  const lesser = PL.items.map((it, i) => {
    const ly = PL.y + R((PL.height - PL.label.height) / 2), lab = { ax: lx + PL.sign - PL.overlap, y: ly, w: widths[i] - (PL.sign - PL.overlap), h: PL.label.height };
    const g = { key: it.key, item: it, sign: { ax: lx, y: PL.y + R((PL.height - PL.sign) / 2), s: PL.sign }, label: lab,
      text: { ax: lx + PL.sign + PL.textPad, y: ly, w: it.figure, h: PL.label.height } };
    lx += widths[i] + PL.gap;
    return g;
  });
  const plate = { ax: px, sx: W + px, y: PL.y, w: pw, h: PL.height, lesser, hangers: [R(pw * 0.2), R(pw * 0.8)].map(hx => ({ ax: px + hx - R(PL.hanger[0] / 2), y: PL.y - PL.hanger[1], w: PL.hanger[0], h: PL.hanger[1] })) };
  // the corner, right-anchored at its full width; its height from the generated piece's proportion
  const C = data.corner, cs = C.width / P.corner[2], corner = { ax: -C.width, sx: W - C.width, y: 0, w: C.width, h: R(P.corner[3] * cs), s: cs };
  const A = data.alerts, alerts = [];
  for (let i = 0, a = A.x; a + A.cell[0] <= W - A.endFromRight; i++, a += A.pitch[0]) alerts.push({ name: `alert_${i + 1}`, x: a, y: A.y, w: A.cell[0], h: A.cell[1] });
  return { W, housing, beam, tier, values, plate, corner, alerts };
}

// overlaps between parts that stand side by side on the bar (the beam is the ground under the values; the seats are inside the tier)
export function k218Overlaps(W, data = K218) {
  const G = k218Geometry(W, data), boxes = [];
  // the housing's full depth ends where the beam starts under it; right of that only its thin beam stub runs on (y under 10)
  boxes.push({ name: 'housing', x: 0, y: 0, w: G.beam.x, h: G.housing.h });
  // the tier's first post runs under the housing's carved edge by design: the tier is counted from its first seat
  boxes.push({ name: 'tier', x: G.tier.seats[0].x, y: G.tier.y, w: G.tier.end - G.tier.seats[0].x, h: G.tier.seatH });
  for (const v of G.values) boxes.push({ name: `value_${v.key}`, x: v.sx, y: v.label.y, w: v.w, h: v.label.h });
  boxes.push({ name: 'plate', x: G.plate.sx, y: G.plate.y, w: G.plate.w, h: G.plate.h });
  boxes.push({ name: 'corner', x: G.corner.sx, y: 0, w: G.corner.w, h: G.corner.h });
  for (const a of G.alerts) boxes.push({ name: a.name, ...a });
  const hit = (a, b) => a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h, bad = [];
  for (let i = 0; i < boxes.length; i++) for (let j = i + 1; j < boxes.length; j++) if (hit(boxes[i], boxes[j])) bad.push([boxes[i].name, boxes[j].name]);
  return bad;
}

const labelName = (w, h) => `GFX_zin_tb_k218_label_${w}x${h}`;
const clearName = (w, h) => `GFX_zin_tb_k218_clear_${w}x${h}`;
// the label and hit sizes the layout uses (drawK218 makes one texture each)
export function k218Sizes(data = K218) {
  const G = k218Geometry(1600, data), C = data.corner, labels = new Set(), clears = new Set();
  for (const v of G.values) labels.add(`${v.label.w}x${v.label.h}`);
  for (const l of G.plate.lesser) labels.add(`${l.label.w}x${l.label.h}`);
  clears.add(`${C.labels.age[2]}x${C.labels.age[3]}`);
  clears.add(`${C.dateWell[2]}x${C.dateWell[3]}`);
  return { labels: [...labels].map(s => s.split('x').map(Number)), clears: [...clears].map(s => s.split('x').map(Number)) };
}

/** The Aoaz items in the corner: the strip's window is the corner (x from its left edge, 300 px from the screen's right). */
export function k218Strip(data = K218) {
  const C = data.corner, G = k218Geometry(1600, data), F = C.foot, foot = i => [F.x[i], F.y];
  const lab = k => { const [x, y, w, h] = C.labels[k]; return { label: [x, y, w, h], sign: [x - 6, y - 2], text: [x + 15, y - 4, w - 18] }; };
  return {
    window: { x: -C.width, y: 0, w: C.width, h: G.corner.h, orientation: 'upper_right' },
    face: data.plate.face, textHeight: 18, sign: 20, button: F.size, new: 12,
    realm: foot(C.footButtons.indexOf('zin_aoaz_realm')), panel: foot(C.footButtons.indexOf('zin_aoaz_panel')),
    age: { label: C.labels.age, hit: clearName(C.labels.age[2], C.labels.age[3]), text: [C.labels.age[0] + 2, C.labels.age[1] - 4, C.labels.age[2] - 16] },
    m1: lab('m1'), m2: lab('m2'), m3: lab('m3'),
    gd: { at: [C.niche[0], C.niche[1]], size: [C.niche[2], C.niche[3]], lantern: [R(C.niche[0] + (C.niche[2] - C.lantern[0]) / 2), R(C.niche[1] + (C.niche[3] - C.lantern[1]) / 2)],
      figure: { at: [C.lanternLabel[0], C.lanternLabel[1] - 2], w: C.lanternLabel[2], h: 16, face: 'zin_k218_ink_16' } },
  };
}

/** The whole override of the top bar and the alerts for K218 (base: the K156 data, for the engine's element lists). */
export function k218Overrides(base, data = K218) {
  const G = k218Geometry(1600, data), L = base.layout, C = data.corner, TW = C.width, all = L.values.groups.flat(), find = k => all.find(v => v.key === k);
  const replace = {
    background: { spriteType: 'GFX_zin_tb_bar' },
    player_flag: { quadTextureSprite: 'GFX_zin_tb_flag' },
    land_xp_bg: { quadTextureSprite: 'GFX_tiled_window_transparent' }, navy_xp_bg: { quadTextureSprite: 'GFX_tiled_window_transparent' },
    air_xp_bg: { quadTextureSprite: 'GFX_tiled_window_transparent' }, cp_bg: { quadTextureSprite: 'GFX_tiled_window_transparent' },
    threat_button: { Orientation: 'UPPER_LEFT' }, threat_icon_glow: { Orientation: 'UPPER_LEFT' }, threat_value: { Orientation: 'UPPER_LEFT' },
    threat_value_button: { Orientation: 'UPPER_RIGHT', spriteType: 'GFX_zin_tb_gd_plaque', quadTextureSprite: 'GFX_zin_tb_gd_plaque' },
    DateText: { font: L.end.dateFont },
    button_speeddown: { quadTextureSprite: 'GFX_zin_tb_speed_down' }, button_speedup: { quadTextureSprite: 'GFX_zin_tb_speed_up' },
  };
  for (let n = 1; n <= 5; n++) replace[`button_speedstep${n}`] = { quadTextureSprite: `GFX_zin_tb_speed_${n}` };
  for (const [key, el] of Object.entries(L.buttons.elements)) replace[el.name] = { quadTextureSprite: `GFX_zin_tb_${key}`, ...(el.origin === 0 ? { Orientation: 'UPPER_LEFT' } : {}) };
  for (const el of Object.values(L.buttons.elements)) if (el.glow?.sprite) replace[el.glow.name] = { spriteType: el.glow.sprite };
  for (const b of base.finial?.buttons ?? []) replace[b.name] = { quadTextureSprite: `GFX_zin_tb_${b.key}` };
  const raw = {}, setRaw = {}, lines = [], names = [];
  const orientText = (name, o) => { setRaw[name] = { ...(setRaw[name] ?? {}), Orientation: `"${o}"` }; };
  const icon = (name, sprite, x, y, orient = 'UPPER_LEFT', key = 'spriteType') => { names.push(name); lines.push('\t\ticonType = {', `\t\t\tname = "${name}"`, `\t\t\t${key} = "${sprite}"`, `\t\t\tposition = ${pos(x, y)}`, `\t\t\tOrientation = "${orient}"`, '\t\t\talwaystransparent = yes', '\t\t}'); };

  // the corner first (under everything it carries), then the plate and its hangers, then the value labels
  icon('zin_tb_bar_end', 'GFX_zin_tb_bar_end', -TW, 0, 'UPPER_RIGHT');
  icon('zin_tb_k218_plate', 'GFX_zin_tb_k218_plate', G.plate.ax, G.plate.y - data.plate.hanger[1], 'UPPER_RIGHT');

  // the flag in its housing: the masked flag exactly the opening; the observer's eye centred on it
  const o = G.housing.opening;
  raw.player_flag = { position: pos(o.x, o.y) };
  raw.observer_flag_overlay = { position: pos(R(o.x + (o.w - L.observerEye[0]) / 2), R(o.y + (o.h - L.observerEye[1]) / 2)) };

  // the watched values on the beam
  const V = data.values;
  for (const g of G.values) {
    const v = find(g.key), it = g.item;
    icon(`zin_tb_k218_label_${g.key}`, labelName(g.label.w, g.label.h), g.label.ax, g.label.y, g.orient);
    replace[it.icon] = { ...(replace[it.icon] ?? {}), spriteType: v.sprite, Orientation: g.orient };
    raw[it.icon] = { position: pos(g.sign.ax, g.sign.y) };
    setRaw[it.icon] = { scale: String(R(V.sign / L.values.box * 1000) / 1000) };
    replace[g.key] = { ...(replace[g.key] ?? {}), font: V.face };
    raw[g.key] = { position: pos(g.text.ax, g.text.y), format: 'centre', maxWidth: String(g.text.w), maxHeight: String(g.text.h) };
    orientText(g.key, g.orient);
    if (it.bar) { raw[it.bar] = { position: pos(g.label.ax + R((g.label.w - 45) / 2), V.barY) }; replace[it.bar] = { spriteType: 'GFX_zin_tb_value_bar' }; orientText(it.bar, g.orient); }
    if (v.glow) raw[v.glow] = { position: OFF };
    if (v.button) raw[v.button] = { position: pos(g.text.ax, g.text.y) };
  }
  // the lesser values on the plate (right-anchored); the experience and command power values sit in small windows of their own, which
  // take the orientation bare (quoted, the game refuses it: the engine fact of b33)
  const PL = data.plate;
  for (const l of G.plate.lesser) {
    const v = find(l.key), it = l.item, s = String(R(PL.sign / L.values.box * 1000) / 1000), figure = { format: 'centre', maxWidth: String(l.text.w), maxHeight: String(l.text.h) };
    icon(`zin_tb_k218_label_${l.key}`, labelName(l.label.w, l.label.h), l.label.ax, l.label.y, 'UPPER_RIGHT');
    replace[it.icon] = { ...(replace[it.icon] ?? {}), spriteType: v.sprite };
    replace[l.key] = { ...(replace[l.key] ?? {}), font: PL.face };
    setRaw[it.icon] = { scale: s };
    const textY = l.text.y - 2;
    if (it.window) {
      const wx = l.sign.ax, wy = Math.min(l.sign.y, l.label.y);
      raw[it.window] = { position: pos(wx, wy), size: `{ width=${l.label.ax + l.label.w - wx} height=${Math.max(l.label.h, PL.sign)} }`, Orientation: 'UPPER_RIGHT' };
      raw[it.icon] = { position: pos(0, l.sign.y - wy) };
      raw[l.key] = { position: pos(l.text.ax - wx, textY - wy), ...figure };
    } else {
      replace[it.icon] = { ...replace[it.icon], Orientation: 'UPPER_RIGHT' };
      orientText(l.key, 'UPPER_RIGHT');
      raw[it.icon] = { position: pos(l.sign.ax, l.sign.y) };
      raw[l.key] = { position: pos(l.text.ax, textY), ...figure };
      if (it.bar) raw[it.bar] = { position: OFF };
    }
  }
  for (const n of [...L.parked, ...L.parkedCounters]) raw[n] = { position: OFF };

  // the window buttons in their seats: the menu window starts at the first seat; each button counts from its container's origin
  const T = G.tier, first = T.seats[0], CW = T.seatW, CH = T.seatH, slot = key => T.seats.find(s => s.key === key).x - first.x;
  raw.country_menu_window = { position: pos(first.x, T.y), size: `{ width=100%% height=${CH} }` };
  raw.faction_button_container = { position: pos(0, 0), size: `{ width=${CW} height=${CH} }` };
  for (const [key, el] of Object.entries(L.buttons.elements)) {
    raw[el.name] = { position: el.name === 'faction_button' ? pos(0, 0) : pos(slot(key) - el.origin, 0) };
    if (el.glow) raw[el.glow.name] = { position: pos(R(slot(key) - el.origin + (CW - el.glow.size[0]) / 2), R((CH - el.glow.size[1]) / 2)) };
    for (const badge of el.badges ?? []) {
      if (badge.bg) raw[badge.bg] = { position: pos(slot(key) - el.origin + CW - L.buttons.badge.dx, 0) };
      if (badge.figure) raw[badge.figure] = { position: pos(slot(key) - el.origin + CW - L.buttons.badge.figureDx, 0) };
    }
  }
  raw.initiative_text = { position: pos(CW - 30 - CW / 2, -R(CH / 2)) };

  // the corner: the time control window is the corner itself; the date on its well (light face on woad), the pause band behind it, the
  // speed row on the shelf, the small buttons in the foot recesses, the music commands sliding out under the corner
  const cornerH = G.corner.h;
  raw.time_control_window = { position: pos(-TW, 0), size: `{ width=${TW} height=${cornerH} }` };
  const [dx, dy, dw, dh] = C.dateWell, band = 28, sBand = R(dh / band * 100) / 100;
  raw.pause_button_date = { position: pos(dx - TW, dy) };
  replace.pause_button_date = { quadTextureSprite: 'GFX_zin_tb_k218_date_hit' };
  raw.pause_button_date_paused = { position: pos(dx - TW + R((dw - 206 * sBand) / 2), dy) };
  setRaw.pause_button_date_paused = { scale: String(sBand) };
  raw.DateText = { position: pos(dx - TW, dy), format: 'centre', maxWidth: String(dw), maxHeight: String(dh) };
  const [shx, shy, shw, shh] = C.shelf, [cw, ch] = C.candle, tb = C.tablet, pitch = cw + 4, rowW = 2 * tb + 2 * C.speedGap + 5 * pitch - 4;
  let sx = shx + R((shw - rowW) / 2);
  const tabY = shy + R((shh - tb) / 2), foot = shy + shh - 2;
  raw.button_speeddown = { position: pos(sx, tabY) };
  sx += tb + C.speedGap;
  for (let n = 1; n <= 5; n++) { raw[`button_speedstep${n}`] = { position: pos(sx, foot - ch) }; sx += pitch; }
  raw.button_speedup = { position: pos(sx - 4 + C.speedGap, tabY) };
  C.footButtons.forEach((name, i) => { if (!name.startsWith('zin_aoaz')) raw[name] = { position: pos(C.foot.x[i] - TW, C.foot.y) }; });
  const music = C.foot.x[C.footButtons.indexOf('playlist_button')];
  raw.toggle_music_commands_win = { position: pos(music - TW - 100, cornerH - 8), show_position: pos(music - TW - 100, cornerH - 8) };
  // the Gathering Dark (K186): the engine's tension button is the corner's niche (clear, its click kept); ZIN's lantern and figure are laid
  // over it by the Aoaz strip's window (modules/ui.mjs, k218Strip)
  raw.threat_value_button = { position: pos(C.niche[0] - TW, C.niche[1]), size: `{ x=${C.niche[2]} y=${C.niche[3]} }` };
  setRaw.threat_value_button = { pdx_tooltip: '"ZIN_AOAZ_GD_TT"' };

  const A = data.alerts, firstAlert = pos(A.x + 1, A.y - 1);
  return {
    'interface/topbar.gui': {
      min: 0,
      windows: [],
      note: 'The K218 top bar "stepped" (the owner\'s choice, K218; docs/plans/interface_r3/topbar_k218_build.md), generated by modules/ui_topbar_k218.mjs from data/ui/topbar_k218.json, laid for 1600 x 900 and held at 1280 and 1920: the flag in its carved housing at the left, one slim beam carrying the seven watched values on pale labels (each sign outside at its label\'s left end), the tier of fourteen seats in four groups under the beam\'s left part ending in a carved scroll, the five lesser values on the plate hanging beside the corner, and the corner at the right with the lantern, the date, the speed candles, the age and the meters and the small buttons in its recesses. The alerts hang under the tier (interface/alerts.gui). Every element name the engine needs is kept.',
      replace, setRaw, raw,
      insertAfter: [{ after: 'background', names, lines }],
    },
    'interface/alerts.gui': {
      min: 0,
      windows: [],
      note: 'The alerts under the K218 tier (modules/ui_topbar_k218.mjs, data/ui/topbar_k218.json alerts): the first under the first seat, the row ending 580 px from the screen\'s right, so at 1280 it ends before the tier\'s scroll and wraps under itself.',
      raw: { alerticon_startposition: { position: firstAlert }, alerticon_startposition_extended: { position: firstAlert },
        alerticon_offset: { position: pos(A.pitch[0], A.pitch[1]) }, alerticon_endposition: { position: pos(A.endFromRight, 0) } },
      placeholderTexts: ['n'],
    },
  };
}

// ---- the textures ----
const blank = (w, h) => ({ w, h, data: Buffer.alloc(w * h * 4) });
const rgbaOf = async s => { const { data, info } = await s.ensureAlpha().raw().toBuffer({ resolveWithObject: true }); return { data, w: info.width, h: info.height }; };
const rawSharp = img => sharp(img.data, { raw: { width: img.w, height: img.h, channels: 4 } });
// a box of a sheet resized to w x h (lanczos3); faint alpha under `floor` cleared (the generator's soft halo)
async function cutBox(bytes, [x, y, w0, h0], w, h, { fit = 'fill', floor = 24 } = {}) {
  const img = await rgbaOf(sharp(bytes).extract({ left: x, top: y, width: w0, height: h0 }).resize(w, h, { fit, kernel: 'lanczos3', background: { r: 0, g: 0, b: 0, alpha: 0 } }));
  for (let i = 3; i < img.data.length; i += 4) if (img.data[i] < floor) img.data[i] = 0;
  return img;
}
// straight-alpha "over" of src onto dst at (ox, oy)
function over(dst, src, ox, oy) {
  for (let y = 0; y < src.h; y++) {
    const ty = oy + y;
    if (ty < 0 || ty >= dst.h) continue;
    for (let x = 0; x < src.w; x++) {
      const tx = ox + x;
      if (tx < 0 || tx >= dst.w) continue;
      const s = (y * src.w + x) * 4, d = (ty * dst.w + tx) * 4, a = src.data[s + 3] / 255;
      if (!a) continue;
      const b = dst.data[d + 3] / 255, oa = a + b * (1 - a);
      for (let c = 0; c < 3; c++) dst.data[d + c] = R((src.data[s + c] * a + dst.data[d + c] * b * (1 - a)) / oa);
      dst.data[d + 3] = R(oa * 255);
    }
  }
  return dst;
}
const frames = (list, w, h) => { const out = blank(w * list.length, h); list.forEach((f, k) => { for (let y = 0; y < h; y++) f.data.copy(out.data, (y * w * list.length + k * w) * 4, y * w * 4, (y + 1) * w * 4); }); return out; };
// a nine-slice of a piece: its border kept at `d` px (the corners resized whole), edges and field stretched to w x h
async function nine(img, b, w, h, d) {
  const cols = [[0, b], [b, img.w - 2 * b], [img.w - b, b]], rows = [[0, b], [b, img.h - 2 * b], [img.h - b, b]];
  const dc = [[0, d], [d, w - 2 * d], [w - d, d]], dr = [[0, d], [d, h - 2 * d], [h - d, d]], out = blank(w, h);
  for (let j = 0; j < 3; j++) for (let i = 0; i < 3; i++) {
    const part = await rgbaOf(rawSharp(img).extract({ left: cols[i][0], top: rows[j][0], width: cols[i][1], height: rows[j][1] }).resize(dc[i][1], dr[j][1], { fit: 'fill', kernel: 'lanczos3' }));
    over(out, part, dc[i][0], dr[j][0]);
  }
  return out;
}
// a piece cut in three across: its ends kept at the height's scale, its middle stretched to w
async function three(img, [l, r], w, h) {
  const k = h / img.h, dl = R(l * k), dr = R(r * k), out = blank(w, h);
  const part = async (x, pw, tw) => rgbaOf(rawSharp(img).extract({ left: x, top: 0, width: pw, height: img.h }).resize(tw, h, { fit: 'fill', kernel: 'lanczos3' }));
  over(out, await part(0, l, dl), 0, 0);
  over(out, await part(l, img.w - l - r, w - dl - dr), dl, 0);
  over(out, await part(img.w - r, r, dr), w - dr, 0);
  return out;
}
const trimmed = async (bytes, [x, y, w, h]) => sharp(await sharp(bytes).extract({ left: x, top: y, width: w, height: h }).png().toBuffer()).trim({ threshold: 1 }).png().toBuffer();
async function fitSign(bytes, box, w, h) {
  const img = await rgbaOf(sharp(await trimmed(bytes, box)).resize(w, h, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 }, kernel: 'lanczos3' }));
  for (let i = 3; i < img.data.length; i += 4) if (img.data[i] < 24) img.data[i] = 0;
  return img;
}

/** Replaces the K156 textures the bar draws with the K218 pieces (called by buildTopbar when K218 is on). */
export async function drawK218({ staged, file, lines, gfx, sprites, dir, base }, data = K218) {
  const S = Object.fromEntries(Object.entries(data.sheets).map(([k, rel]) => [k, { rel, bytes: readFileSync(file(rel)) }]));
  for (const [k, s] of Object.entries(S)) {
    if (data.sheetSha256[k] && shaOf(s.bytes) !== data.sheetSha256[k]) throw new Error(`top bar K218: ${s.rel} is not the accepted sheet`);
    if (!staged.files?.has(`art/source/${s.rel}`)) staged.add(`art/source/${s.rel}`, s.bytes);
  }
  const replace = (name, img, n, sources, ops, extra = '', engineTexture = null) => {
    const out = engineTexture ?? `${dir}/${name}.dds`, sprite = `GFX_zin_tb_${name}`, bytes = ddsA8R8G8B8Mips(img.data, img.w, img.h);
    for (let i = lines.length - 1; i >= 0; i--) if (lines[i].out === out) lines.splice(i, 1);
    staged.add(out, bytes);
    const srcs = sources.map(k => `art/source/${S[k].rel}`);
    lines.push({ out, sources: srcs, source: srcs[0], sourceSha256: shaOf(S[sources[0]].bytes), ops: [...ops, `dds A8R8G8B8${n > 1 ? `, ${n} frames` : ''}, no mipmaps`], sha256: shaOf(bytes) });
    if (engineTexture) return;
    for (let i = gfx.length - 1; i >= 0; i--) if (gfx[i].includes(`"${sprite}"`)) gfx.splice(i, 1);
    if (!sprites.includes(sprite)) sprites.push(sprite);
    gfx.push(`\tspriteType = {\n\t\tname = "${sprite}"\n\t\ttexturefile = "${out}"${n > 1 ? `\n\t\tnoOfFrames = ${n}` : ''}${extra}\n\t}`);
  };
  const P = data.pieces, G = k218Geometry(1600, data), H = 92, W = base.bar.width;

  // the bar: the tier (its seats' top rim repeated 4 px upward, so no map shows through the beam's moulding), the beam repeated across
  // the base game bar's width, then the housing over both
  const T = G.tier, seat = await cutBox(S.tier.bytes, P.seat, T.seatW, T.seatH), post = await cutBox(S.tier.bytes, P.post, T.postW, data.tier.postH);
  const scroll = await cutBox(S.tier.bytes, P.scroll, T.scroll.w, T.scroll.h), lift = 4;
  const seatTall = blank(T.seatW, T.seatH + lift);
  for (let y = 0; y < lift; y++) seat.data.copy(seatTall.data, y * T.seatW * 4, 0, T.seatW * 4);
  seat.data.copy(seatTall.data, lift * T.seatW * 4);
  const bar = blank(W, H);
  for (const s of T.seats) over(bar, seatTall, s.x, T.y - lift);
  for (const p of T.posts) over(bar, post, p.x, p.y);
  over(bar, scroll, T.scroll.x, T.scroll.y);
  const B = G.beam, beamFull = await cutBox(S.housingBeam.bytes, P.beam, R(P.beam[2] * B.s), B.h), t0 = R(P.beamTile[0] * B.s);
  const tile = { w: B.tile, h: B.h, data: Buffer.alloc(B.tile * B.h * 4) };
  for (let y = 0; y < B.h; y++) beamFull.data.copy(tile.data, y * B.tile * 4, (y * beamFull.w + t0) * 4, (y * beamFull.w + t0 + B.tile) * 4);
  let tiles = 0;
  for (let x = B.x; x < W; x += B.tile) { over(bar, tile, x, 0); tiles++; }
  const housing = await cutBox(S.housingBeam.bytes, P.housing, G.housing.w, G.housing.h);
  over(bar, housing, 0, 0);
  // the flag's opening stays clear under the masked flag
  replace('bar', bar, 1, ['housingBeam', 'tier'], [
    `the tier: the seat (crop ${P.seat.join(',')}) resized ${T.seatW} x ${T.seatH} with its top row repeated ${lift} px upward, laid at ${T.seats.map(s => s.x).join(', ')}; the post (crop ${P.post.join(',')}) ${T.postW} x ${data.tier.postH} at ${T.posts.map(p => p.x).join(', ')}; the scroll (crop ${P.scroll.join(',')}) ${T.scroll.w} x ${T.scroll.h} at ${T.scroll.x}; all at y ${T.y}`,
    `the beam: crop ${P.beam.join(',')} resized to ${B.h} high, its repeat (columns ${P.beamTile.join(' to ')}, ${B.tile} px) laid ${tiles} times from x ${B.x}`,
    `the housing: crop ${P.housing.join(',')} resized ${G.housing.w} x ${G.housing.h} (lanczos3), over the rest`, `canvas ${W} x ${H}, faint alpha under 24 cleared on every piece`]);
  const o = G.housing.opening;
  for (const [name, fill] of [['flag_mask', 255], ['flag_overlay', 0]]) replace(name, { w: o.w, h: o.h, data: Buffer.alloc(o.w * o.h * 4, fill) }, 1, ['housingBeam'], [`the housing's opening (crop ${P.housingOpening.join(',')}) at the housing's scale, ${o.w} x ${o.h}: ${fill ? 'white' : 'clear'}`]);
  // the maskedShieldType keeps its own entry (ui_topbar.mjs): put it back if replace() took it
  if (!gfx.some(g => g.includes('"GFX_zin_tb_flag"'))) gfx.push(`\tmaskedShieldType = {\n\t\tname = "GFX_zin_tb_flag"\n\t\ttextureFile1 = "${dir}/flag_overlay.dds"\n\t\ttextureFile2 = "${dir}/flag_mask.dds"\n\t\teffectFile = "gfx/FX/maskedflag.lua"\n\t}`);
  for (const n of ['GFX_zin_tb_flag_mask', 'GFX_zin_tb_flag_overlay']) { const i = gfx.findIndex(g => g.includes(`"${n}"`)); if (i >= 0) gfx.splice(i, 1); const j = sprites.indexOf(n); if (j >= 0) sprites.splice(j, 1); }

  // the corner
  const C = G.corner, corner = await cutBox(S.corner.bytes, P.corner, C.w, C.h);
  replace('bar_end', corner, 1, ['corner'], [`crop ${P.corner.join(',')}, resize ${C.w} x ${C.h} (lanczos3), faint alpha under 24 cleared`]);

  // the hanging plate: the plate cut in three (its leaf ends kept at its height's scale, the woad band stretched), with two short posts
  // (the tier's post, its shaft) as hangers from the beam
  const PL = G.plate, hang = data.plate.hanger, plateImg = await rgbaOf(sharp(S.labels.bytes).extract({ left: P.plate[0], top: P.plate[1], width: P.plate[2], height: P.plate[3] }));
  const plateBody = await three(plateImg, P.plateEnds, PL.w, PL.h), plate = blank(PL.w, PL.h + hang[1]);
  const shaft = await cutBox(S.tier.bytes, [P.post[0], P.post[1] + R(P.post[3] * 0.3), P.post[2], R(P.post[3] * 0.3)], hang[0], hang[1] + 4);
  for (const hx of [R(PL.w * 0.2), R(PL.w * 0.8)]) over(plate, shaft, hx - R(hang[0] / 2), 0);
  over(plate, plateBody, 0, hang[1]);
  replace('k218_plate', plate, 1, ['labels', 'tier'], [`the plate: crop ${P.plate.join(',')}, cut in three (ends ${P.plateEnds.join(' and ')} px kept at the height's scale), ${PL.w} x ${PL.h} (lanczos3)`, `two hangers: the post's shaft (its middle third) ${hang[0]} x ${hang[1] + 4} at a fifth and four fifths of the plate`, `canvas ${PL.w} x ${PL.h + hang[1]}`]);

  // the pale labels, one texture per size; clear hit areas for the age button and the date
  const labelImg = await rgbaOf(sharp(S.labels.bytes).extract({ left: P.label[0], top: P.label[1], width: P.label[2], height: P.label[3] }));
  const sizes = k218Sizes(data);
  for (const [w, h] of sizes.labels) {
    const d = Math.max(3, R(P.labelBorder * h / P.label[3])), img = await nine(labelImg, P.labelBorder, w, h, d);
    replace(`k218_label_${w}x${h}`, img, 1, ['labels'], [`the label: crop ${P.label.join(',')}, cut in nine at ${P.labelBorder} px, corners resized to ${d} px, edges and field stretched to ${w} x ${h} (lanczos3)`]);
  }
  for (const [w, h] of sizes.clears) replace(`k218_clear_${w}x${h}`, blank(w, h), 1, ['corner'], [`clear ${w} x ${h}: the hit area of a label painted on the corner`]);
  replace('k218_date_hit', blank(data.corner.dateWell[2], data.corner.dateWell[3]), 1, ['corner'], [`clear ${data.corner.dateWell.slice(2).join(' x ')}: the pause button's hit area on the date well (Space pauses)`]);

  // the window buttons: frame 1 the emblem alone in its seat's niche (the seat is the bar's), frame 2 the niche lit amber under it
  const N = T.niche, E = T.emblem, ex = N.x + R((N.w - E) / 2), ey = N.y + R((N.h - E) / 2), lit = await cutBox(S.tier.bytes, P.litNiche, N.w, N.h);
  const button = async (key, bytes, box, sheet, engineTexture = null) => {
    const sign = await fitSign(bytes, box, E, E), rest = blank(T.seatW, T.seatH), on = blank(T.seatW, T.seatH);
    over(rest, sign, ex, ey); over(on, lit, N.x, N.y); over(on, sign, ex, ey);
    replace(key, frames([rest, on], T.seatW, T.seatH), 2, [sheet, 'tier'], [`the emblem: crop ${box.join(',')} of ${S[sheet].rel}, trim, fit ${E} x ${E} (contain, lanczos3) at ${ex},${ey} in the ${T.seatW} x ${T.seatH} seat`, `frame 2: the lit niche (crop ${P.litNiche.join(',')} of ${S.tier.rel}) resized ${N.w} x ${N.h} at ${N.x},${N.y} under the emblem`], '', engineTexture);
  };
  for (const [key, box] of Object.entries(P.emblems)) await button(key, S.emblems.bytes, box, 'emblems');
  const market = base.emblems.find(e => e.key === 'market');
  if (market?.engineTexture) await button('market', S.market.bytes, P.marketEmblem, 'market', market.engineTexture);

  // the small buttons in the corner's foot recesses: the sign alone, then the recess lit amber under it
  const FS = data.corner.foot.size, FE = FS - 4, litSmall = await cutBox(S.tier.bytes, P.litNiche, FS, FS);
  const keyOf = { menu_button: 'menu', help_button: 'help', dismissed_alerts_button: 'dismissed', playlist_button: 'music', achievements_button: 'deeds' };
  for (const b of base.finial.buttons) {
    const box = P.smallSigns[keyOf[b.name]], sign = await fitSign(S.labels.bytes, box, FE, FE), rest = blank(FS, FS), on = blank(FS, FS);
    over(rest, sign, 2, 2); over(on, litSmall, 0, 0); over(on, sign, 2, 2);
    replace(b.key, frames([rest, on], FS, FS), 2, ['labels', 'tier'], [`the sign: crop ${box.join(',')}, trim, fit ${FE} x ${FE} (contain, lanczos3), centred in ${FS} x ${FS}`, `frame 2: the lit niche (crop ${P.litNiche.join(',')}) resized ${FS} x ${FS} under the sign`]);
  }

  // the speed control: five candles at one scale (the tallest lit candle fills the candle box), each standing on the box's foot, three
  // frames (unlit; lit; lit while paused); the minus and plus tablets
  const [cw, ch] = data.corner.candle, k = ch / Math.max(...P.candlesLit.map(b => b[3]));
  for (let i = 0; i < 5; i++) {
    const cell = async b => { const w = Math.max(1, R(b[2] * k)), h = Math.max(1, R(b[3] * k)), img = await cutBox(S.candles.bytes, b, w, h), f = blank(cw, ch); over(f, img, R((cw - w) / 2), ch - h); return f; };
    const un = await cell(P.candlesUnlit[i]), li = await cell(P.candlesLit[i]);
    replace(`speed_${i + 1}`, frames([un, li, li], cw, ch), 3, ['candles'], [`frame 1: crop ${P.candlesUnlit[i].join(',')}; frames 2 and 3: crop ${P.candlesLit[i].join(',')}; each resized at one scale (${R(k * 1000) / 1000}), standing on the foot of a ${cw} x ${ch} box, centred across it`]);
  }
  const tb = data.corner.tablet;
  replace('speed_down', await cutBox(S.candles.bytes, P.minus, tb, tb), 1, ['candles'], [`crop ${P.minus.join(',')}, resize ${tb} x ${tb} (lanczos3)`]);
  replace('speed_up', await cutBox(S.candles.bytes, P.plus, tb, tb), 1, ['candles'], [`crop ${P.plus.join(',')}, resize ${tb} x ${tb} (lanczos3)`]);

  // the Gathering Dark: the lanterns (the accepted K188 art) fitted to the corner's niche, ten tiers; the engine's tension button clear
  const LT = base.gd.lanterns, [LW, LH] = data.corner.lantern, lp = await rgbaOf(sharp(S.gdLanterns.bytes)), gw = Math.floor(lp.w / LT.grid[0]), gh = Math.floor(lp.h / LT.grid[1]), n = LT.grid[0] * LT.grid[1], ls = [];
  for (let i = 0; i < n; i++) {
    const part = await rawSharp(lp).extract({ left: (i % LT.grid[0]) * gw, top: Math.floor(i / LT.grid[0]) * gh, width: gw, height: gh }).png().toBuffer();
    ls.push(await rgbaOf(sharp(await sharp(part).trim({ threshold: 1 }).png().toBuffer()).resize(LW, LH, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 }, kernel: 'lanczos3' })));
  }
  replace('gd_lantern', frames(ls, LW, LH), n, ['gdLanterns'], [`the ${n} lanterns in reading order (a ${LT.grid.join(' x ')} grid), each cut to its drawing and fitted inside ${LW} x ${LH} (contain, lanczos3)`]);
  const [NW, NH] = data.corner.niche.slice(2);
  replace('gd_plaque', blank(NW * 3, NH), 3, ['corner'], [`clear ${NW} x ${NH}, 3 frames: the engine's tension button is the corner's niche`], '\n\t\teffectFile = "gfx/FX/buttonstate.lua"');
  replace('divider', blank(4, 4), 1, ['corner'], ['clear 4 x 4: the K218 bar has no dividers']);

  // the value signs lifted in tone (data.signLift, the lead's ruling of 20 November 2026 for the same signs on x10): the bar's own signs
  // were drawn for the woad cloth and read murky on walnut; every colour channel of each built sign texture is raised by the gamma and
  // the gain, alpha kept, frames kept. A tone change of generated art, nothing drawn.
  const SL = data.signLift;
  if (SL) {
    const lf = c => Math.min(255, R(255 * Math.pow(c / 255, SL.gamma) * SL.gain));
    const keys = [...data.values.items, ...data.plate.items].map(i => base.layout.values.groups.flat().find(v => v.key === i.key).sprite);
    for (const spr of new Set(keys)) {
      const name = spr.replace(/^GFX_zin_tb_/, ''), out = `${dir}/${name}.dds`, bytes = staged.files?.get(out);
      if (!bytes || bytes.readUInt32LE(92) !== 0x00ff0000) throw new Error(`top bar K218: no A8R8G8B8 sign texture ${out} to lift`);
      const w = bytes.readUInt32LE(16), h = bytes.readUInt32LE(12), px = Buffer.alloc(w * h * 4);
      for (let i = 0; i < w * h; i++) { const s = 128 + i * 4; px[i * 4] = lf(bytes[s + 2]); px[i * 4 + 1] = lf(bytes[s + 1]); px[i * 4 + 2] = lf(bytes[s]); px[i * 4 + 3] = bytes[s + 3]; }
      const lifted = ddsA8R8G8B8Mips(px, w, h), line = lines.find(l => l.out === out);
      staged.add(out, lifted);
      if (line) { line.ops = [...line.ops, `K218: every colour channel lifted (gamma ${SL.gamma}, gain ${SL.gain}), alpha kept`]; line.sha256 = shaOf(lifted); }
    }
  }
}
