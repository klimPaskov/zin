// Compositions of the court lane's diplomatic popups (popupwindow.gui) at 1x, drawn with the window kit's own textures only
// (gfx/interface/zin/kit/*.dds as nine-slices the way the engine stretches a corneredTileSpriteType), ZIN's applied BMFont faces, and
// ZIN's flags and portraits. Each popup sits at the engine's place (centred on 1600 x 900) over a map capture; the output is cropped to
// the popup and a margin of map, at 1x. Run from this folder: node popups.mjs
import { readFileSync, writeFileSync } from 'node:fs';
import { sharp, measure } from './bmfont.mjs';
import { textOn } from './kit.mjs';
import { MAP, GOLD, LIGHT, INK, BROWN, png, resize, kitFrame, P, flag, portrait, wrap } from './kitdds.mjs';
// Lays one popup (W x H, centred on the screen as `orientation = center` does) over the map and writes <name>.png and its text measures.
async function popup(name, W, H, build) {
  const X = Math.round((1600 - W) / 2), Y = Math.round((900 - H) / 2), layers = [], texts = [];
  const at = (input, x, y) => layers.push({ input, left: X + x, top: Y + y });
  const text = (label, face, s, x, y, rgb, o = {}) => texts.push([label, face, s, X + x, Y + y, rgb, o]);
  await build(at, text, W, H);
  const img = await sharp(MAP).composite(layers).raw().toBuffer({ resolveWithObject: true });
  const R = { data: img.data, width: img.info.width, height: img.info.height }, L = [];
  for (const [label, face, s, x, y, rgb, o] of texts) textOn(R, L, label, face, s, x, y, rgb, o);
  const M = 40;
  await sharp(R.data, { raw: { width: R.width, height: R.height, channels: 4 } }).extract({ left: X - M, top: Y - M, width: W + 2 * M, height: H + 2 * M }).png().toFile(`${name}.png`);
  writeFileSync(`${name}_measure.json`, JSON.stringify(L, null, 1));
  console.log(name, `${W} x ${H}`);
  for (const m of L) console.log(' ', m.label.padEnd(20), m.face.padEnd(13), 'ratio', m.ratio, 'dev', m.dev, m.ratio >= 4.5 && m.dev < 0.06 ? 'pass' : 'FAIL');
}
const para = (text, label, face, s, x, y, w, lh, rgb) => wrap(face, s, w).forEach((l, i) => text(`${label} ${i + 1}`, face, l, x, y + i * lh, rgb, { align: 'center', w }));
// The title plate centred at the top with its title in gold.
async function titled(at, text, W, title, tw = 400) { at(await P('title', tw, 40), (W - tw) / 2, 10); text('title', 'hoi_24header', title, (W - tw) / 2 + 40, 17, GOLD, { align: 'center', w: tw - 80 }); }
// Two tablets centred as a pair, or one centred, the same 8 px above the frame's inner foot (20 px from the bottom) in every popup.
const foot = H => H - 20 - 8 - 36;
async function buttons(at, text, W, y, labels, w = 160, gap = 40) {
  const total = labels.length * w + (labels.length - 1) * gap;
  for (const [i, l] of labels.entries()) { const x = (W - total) / 2 + i * (w + gap); at(await P('tablet_normal', w, 36), x, y); text(`button ${l}`, 'hoi_18mbs', l, x, y + 9, LIGHT, { align: 'center', w }); }
}

// 1. The standard diplomatic popup (diplomacy_standard_popup_window): the sender and the receiver face each other across the offer.
await popup('popup_diplomacy', 584, 356, async (at, text, W, H) => {
  at(await P('frame', W, H), 0, 0);
  await titled(at, text, W, 'An Offer of Guarantee');
  for (const [x, tag, face] of [[22, 'AEN', 'gfx/leaders/zin/lore/AEN_zin_ruler.dds'], [W - 22 - 106, 'GOL', 'gfx/leaders/zin/lore/GOL_zin_ruler.dds']]) {
    at(await P('well', 106, 70), x, 62); at(await flag(tag), x + 12, 71);
    at(await P('well', 106, 142), x, 138); at(await portrait(face, 94, 126), x + 6, 146);
  }
  at(await P('vellum', 300, 210), 142, 62);
  para(text, 'description', 'hoi_18mbs', 'Aenor offers to guarantee the independence of Goldoroth. Should any realm march on Goldoroth, the Golden King will take the field in its defence.', 162, 104, 260, 22, INK);
  text('sender', 'hoi_18mbs', 'Aenor', 142, 230, BROWN, { align: 'center', w: 150 }); text('receiver', 'hoi_18mbs', 'Goldoroth', 292, 230, BROWN, { align: 'center', w: 150 });
  await buttons(at, text, W, foot(H), ['Decline', 'Accept']);
});

// 2. The war declaration (confirmation_popup_window): the two banners under the war emblems, the message on vellum, one answer.
await popup('popup_war', 500, 320, async (at, text, W, H) => {
  at(await P('frame', W, H), 0, 0);
  await titled(at, text, W, 'War', 300);
  const war = await resize(await png('gfx/interface/diplo_war_large_icon.dds'), 57, 76);
  for (const [x, tag] of [[22, 'AEN'], [W - 22 - 106, 'GOL']]) { at(await P('well', 106, 124), x, 62); at(war, x + 24, 68); at(await flag(tag), x + 12, 146 - 2); }
  at(await P('vellum', 228, 124), 136, 62);
  para(text, 'message', 'hoi_18mbs', 'Aenor has declared war on Goldoroth over the Oath of Parim.', 150, 92, 200, 22, INK);
  at(await P('rule', 456, 6), 22, 204);
  text('allies', 'hoi_18mbs', 'Their allies are called to arms.', 22, 222, LIGHT, { align: 'center', w: 456 });
  await buttons(at, text, W, foot(H), ['So be it'], 180);
});

// 3. Release a realm (release_country_dialog): the realm's banner, the terms on vellum, the three choices on kit checks, two answers.
await popup('popup_release', 480, 400, async (at, text, W, H) => {
  at(await P('frame', W, H), 0, 0);
  await titled(at, text, W, 'Release Nether', 340);
  at(await P('well', 106, 70), (W - 106) / 2, 62); at(await flag('NET'), (W - 106) / 2 + 12, 71);
  at(await P('vellum', 436, 92), 22, 140);
  para(text, 'description', 'hoi_18mbs', 'Nether is restored from the lands it held of old. Its cores and its people pass to the new crown.', 42, 164, 396, 22, INK);
  const on = await kitFrame('check', 2, 1), off = await kitFrame('check', 2, 0), { width: cw, height: ch } = await sharp(on).metadata();
  const choices = [['Release as a vassal', true], ['Play as Nether', false], ['Keep our cores on its lands', false]];
  const cx = Math.round((W - (cw + 10 + Math.max(...choices.map(([l]) => measure('hoi_18mbs', l))))) / 2); // the block of checks centred by its longest label
  for (const [i, [label, lit]] of choices.entries()) {
    const y = 244 + i * 30; at(lit ? on : off, cx, y + (24 - ch) / 2); text(`check ${i + 1}`, 'hoi_18mbs', label, cx + cw + 10, y + 3, LIGHT);
  }
  await buttons(at, text, W, foot(H), ['Cancel', 'Release']);
});

// 4. The peace summary (peace_summary_popup_window): the treaty's name, the terms on vellum, one answer.
await popup('popup_peace', 480, 382, async (at, text, W, H) => {
  at(await P('frame', W, H), 0, 0);
  await titled(at, text, W, 'The Peace of Parim', 380);
  at(await P('band', 436, 32), 22, 62); text('signed', 'hoi_18mbs', 'Signed on 3 Lum, 1749', 22, 69, LIGHT, { align: 'center', w: 436 });
  at(await P('vellum', 436, 196), 22, 102);
  const terms = ['Aenor takes Corogon and the Grey Ford.', 'Goldoroth pays a tribute of two thousand crowns.', 'Nether is released under Aenor\'s banner.'];
  terms.forEach((t, i) => para(text, `term ${i + 1}`, 'hoi_18mbs', t, 42, 126 + i * 52, 396, 22, INK));
  await buttons(at, text, W, foot(H), ['Close'], 180);
});
