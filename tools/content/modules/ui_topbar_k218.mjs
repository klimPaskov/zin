// The top bar K218 "stepped" (data/ui/topbar_k218.json; spec docs/plans/interface_r3/topbar_k218_layout.md): the owner's choice of
// 19 November 2026 (K218), built new for its layout behind its own switch, which is off. This tranche is the layout only: every part's
// box at a screen width, from the data's anchors, and a stand-in window of kit pieces to judge the room before art is made. Nothing here
// is wired into the build.
//   k218Places(W)        -> [{ name, part, x, y, w, h, ... }] every part at screen width W (x from the screen's left)
//   k218Overlaps(W)      -> [[a, b]] the parts of one layer that overlap at width W (none is the aim at 1280 and 1600)
//   k218StandinGui(W)    -> the text of a render-only window zin_k218_standin: the parts as sized kit pieces, the value signs, figures
import { readFileSync } from 'node:fs';

export const K218_FILE = new URL('../data/ui/topbar_k218.json', import.meta.url);
export const K218 = JSON.parse(readFileSync(K218_FILE, 'utf8'));
export const K218_ON = process.env.ZIN_TOPBAR_K218 === '1' || K218.on === true;

const ax = (anchor, x, W) => (anchor === 'right' ? W + x : anchor === 'centre' ? Math.round(W / 2) + x : x);

export function k218Places(W, data = K218) {
  const out = [], D = data, push = o => out.push(o);
  // the housing and the beam
  const H = D.housing, B = D.beam;
  push({ name: 'housing', part: 'housing', layer: 'top', x: H.x, y: H.y, w: H.w, h: H.h });
  push({ name: 'flag', part: 'flag', layer: 'inner', x: H.x + H.opening.x, y: H.y + H.opening.y, w: H.opening.w, h: H.opening.h });
  push({ name: 'beam', part: 'beam', layer: 'back', x: B.from, y: B.y, w: W - B.toRight - B.from, h: B.height });
  // the watched values: each a box (sign, label) whose centre is anchored on its own
  const V = D.values;
  for (const v of V.items) {
    const wv = V.sign + V.textPad + v.figure + V.padRight, x0 = ax(v.anchor, v.centre, W) - Math.round(wv / 2);
    push({ name: `value_${v.key}`, part: 'value', layer: 'top', key: v.key, x: x0, y: V.label.y, w: wv, h: V.label.height,
      sign: { x: x0, y: V.signY, s: V.sign }, label: { x: x0 + V.sign - V.overlap, y: V.label.y, w: wv - V.sign + V.overlap, h: V.label.height },
      text: { x: x0 + V.sign + V.textPad, y: V.label.y, w: v.figure } });
  }
  // the tier of seats under the beam's left part, ending in its scroll
  const T = D.tier;
  let x = T.x + T.padLeft;
  T.groups.forEach((g, gi) => {
    for (const key of g) { push({ name: `seat_${key}`, part: 'seat', layer: 'inner', key, x, y: T.seatY, w: T.seat[0], h: T.seat[1] }); x += T.pitch; }
    if (gi < T.groups.length - 1) x += T.groupGap;
  });
  x += T.seat[0] - T.pitch;
  push({ name: 'tier_scroll', part: 'scroll', layer: 'inner', x, y: T.y, w: T.scroll, h: T.height });
  push({ name: 'tier', part: 'tier', layer: 'mid', x: T.x, y: T.y, w: x + T.scroll - T.x, h: T.height });
  // the hanging plate of the lesser values, right-anchored
  const P = D.plate, widths = P.items.map(i => P.sign + P.textPad + i.figure + P.padRight);
  const pw = widths.reduce((s, w) => s + w, 0) + P.gap * (P.items.length - 1) + 2 * P.pad, px = W - P.right - pw;
  push({ name: 'plate', part: 'plate', layer: 'mid', x: px, y: P.y, w: pw, h: P.height });
  let lx = px + P.pad;
  P.items.forEach((it, i) => {
    const ly = P.y + Math.round((P.height - P.label.height) / 2);
    push({ name: `lesser_${it.key}`, part: 'lesser', layer: 'inner', key: it.key, x: lx, y: ly, w: widths[i], h: P.label.height,
      sign: { x: lx, y: P.y + Math.round((P.height - P.sign) / 2), s: P.sign }, text: { x: lx + P.sign + P.textPad, y: ly, w: it.figure } });
    lx += widths[i] + P.gap;
  });
  // the corner and its parts
  const C = D.corner, cx = W - C.width;
  push({ name: 'corner', part: 'corner', layer: 'top', x: cx, y: 0, w: C.width, h: C.height });
  C.parts.forEach((p, i) => push({ name: `corner_${i + 1}`, part: 'corner_part', layer: 'inner', what: p.what, x: cx + p.at[0], y: p.at[1], w: p.at[2], h: p.at[3] }));
  return out;
}

// overlaps between parts that stand side by side (the beam is the ground under the values and the corner, and the tier's seats are
// inside the tier: those are not overlaps)
export function k218Overlaps(W, data = K218) {
  const P = k218Places(W, data), hit = (a, b) => a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h;
  const outer = P.filter(p => ['value', 'tier', 'plate', 'corner', 'housing'].includes(p.part)), bad = [];
  for (let i = 0; i < outer.length; i++) for (let j = i + 1; j < outer.length; j++) if (hit(outer[i], outer[j])) bad.push([outer[i].name, outer[j].name]);
  return bad;
}

// The render-only stand-in: sized kit pieces (GFX_econ_<piece>_<w>x<h>, written by buildEconomyGfx from the names) and the bar's
// existing value signs; woad wells stand in for the pale labels (no pale kit piece takes a 30 px height). Never in the mod.
const PIECE = { beam: 'band', housing: 'plate', tier: 'plate', corner: 'plate', plate: 'title', seat: 'tablet_small', scroll: 'tab', label: 'well', lesser: 'tablet_small' };
const SIGN = { pol_power: 'GFX_zin_tb_val_pol_power', stability: 'GFX_zin_tb_val_stability', war_support: 'GFX_zin_tb_val_war_support', manpower: 'GFX_zin_tb_val_manpower',
  industrial_capacity: 'GFX_zin_tb_val_factories', fuel_value: 'GFX_zin_tb_val_fuel', supply_value: 'GFX_zin_tb_val_supply', convoys_count: 'GFX_zin_tb_val_convoys',
  command_power_value: 'GFX_zin_tb_val_command_power', experience_value: 'GFX_zin_tb_xp_army', navy_experience_value: 'GFX_zin_tb_xp_navy', air_experience_value: 'GFX_zin_tb_xp_air' };
const SAMPLE = { pol_power: '198', stability: '74%', war_support: '48%', manpower: '107.59K', industrial_capacity: '122', fuel_value: '>5.0 y', supply_value: '100%',
  convoys_count: '70', command_power_value: '36', experience_value: '150', navy_experience_value: '100', air_experience_value: '0' };
const CORNER_TEXT = ['', '10', '12:00, 12 Mael, 1748', '', '4A 1748', 'Defiant', '62', '41', '', ''];
export function k218StandinGui(W, data = K218) {
  const P = k218Places(W, data), el = [];
  const icon = (name, sprite, x, y, extra = '') => el.push(`\t\ticonType = {\n\t\t\tname = "${name}"\n\t\t\tquadTextureSprite = "${sprite}"\n\t\t\tposition = { x = ${x} y = ${y} }${extra}\n\t\t\talwaystransparent = yes\n\t\t}`);
  const sign = (name, sprite, x, y, s) => el.push(`\t\ticonType = {\n\t\t\tname = "${name}"\n\t\t\tspriteType = "${sprite}"\n\t\t\tposition = { x = ${x} y = ${y} }\n\t\t\tscale = ${Math.round(s / 28 * 1000) / 1000}\n\t\t\talwaystransparent = yes\n\t\t}`);
  const text = (name, t, x, y, w, h, font) => el.push(`\t\tinstantTextBoxType = {\n\t\t\tname = "${name}"\n\t\t\tposition = { x = ${x} y = ${y} }\n\t\t\tfont = "${font}"\n\t\t\ttext = "${t}"\n\t\t\tmaxWidth = ${w}\n\t\t\tmaxHeight = ${h}\n\t\t\tformat = centre\n\t\t\tfixedsize = yes\n\t\t}`);
  const sized = (piece, w, h) => `GFX_econ_${piece}_${w}x${h}`;
  const order = ['back', 'mid', 'top', 'inner'];
  for (const layer of order) for (const p of P.filter(q => q.layer === layer)) {
    if (p.part === 'flag') continue;
    if (p.part === 'value') { icon(`k218_${p.name}_label`, sized(PIECE.label, p.label.w, p.label.h), p.label.x, p.label.y); text(`k218_${p.name}_text`, SAMPLE[p.key], p.text.x, p.text.y, p.text.w, p.h, 'hoi_30header'); sign(`k218_${p.name}_sign`, SIGN[p.key], p.sign.x, p.sign.y, p.sign.s); continue; }
    if (p.part === 'lesser') { icon(`k218_${p.name}_label`, sized(PIECE.lesser, p.w, p.h), p.x, p.y); text(`k218_${p.name}_text`, SAMPLE[p.key], p.text.x, p.text.y, p.text.w, p.h, 'hoi_18mbs'); sign(`k218_${p.name}_sign`, SIGN[p.key], p.sign.x, p.sign.y, p.sign.s); continue; }
    if (p.part === 'corner_part') {
      const i = Number(p.name.split('_')[1]) - 1, piece = p.h < 24 || p.w < 28 ? 'tablet_small' : 'well';
      if (p.w >= 28 && p.h >= 16) icon(`k218_${p.name}`, sized(piece, p.w, p.h), p.x, p.y);
      if (CORNER_TEXT[i]) text(`k218_${p.name}_text`, CORNER_TEXT[i], p.x, p.y + Math.max(0, Math.round((p.h - 16) / 2)), p.w, 18, 'hoi_16mbs');
      continue;
    }
    icon(`k218_${p.name}`, sized(PIECE[p.part], p.w, p.h), p.x, p.y);
  }
  return `guiTypes = {\n\tcontainerWindowType = {\n\t\tname = "zin_k218_standin"\n\t\tposition = { x = 0 y = 0 }\n\t\tsize = { width = ${W} height = 200 }\n\t\tclipping = no\n${el.join('\n')}\n\t}\n}\n`;
}
