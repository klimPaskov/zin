// Composition of the peace conference (peaceconferencewindow.gui) at 1x on 1600 x 900, drawn with the window kit's textures only (kitdds.mjs),
// ZIN's faces, flags and names, over a map capture. The base game's layout is kept: a strip across the top (title, finish), the demands one
// may make on the left (340 px), the turn and the bidding phase at the top of the map, the demands on the table on the right (340 px).
// Run from this folder: node peace.mjs
import { writeFileSync } from 'node:fs';
import { sharp } from './bmfont.mjs';
import { textOn } from './kit.mjs';
import { MAP, GOLD, LIGHT, INK, BROWN, png, kit, P, wrap } from './kitdds.mjs';
const K = (name, border, W, H) => kit(name, border, W, H);
const small = async tag => (await png(`gfx/flags/medium/${tag}.tga`)).png().toBuffer(); // 41 x 26, the size of the base game's list flags
const SCORE = [214, 182, 110];
const layers = [], texts = [];
const at = (input, x, y) => layers.push({ input, left: Math.round(x), top: Math.round(y) });
const text = (label, face, s, x, y, rgb, o = {}) => texts.push([label, face, s, Math.round(x), Math.round(y), rgb, o]);

// The strip across the top: the conference's title on the kit title plate, the finish button on a tablet.
at(await K('well', [14, 12], 1600, 76), 0, 0);
at(await P('title', 420, 40), 24, 18); text('title', 'hoi_24header', 'The Conference at Parim', 64, 25, GOLD, { align: 'center', w: 340 });
at(await P('tablet_normal', 260, 40), 1600 - 24 - 260, 18); text('finish', 'hoi_18mbs', 'Sign the Peace', 1600 - 24 - 260, 29, LIGHT, { align: 'center', w: 260 });

// The left column: what one may demand.
const PW = 340, PH = 900 - 76, IN = 24, CW = PW - 2 * IN;
at(await P('frame', PW, PH), 0, 76);
at(await P('title', CW, 40), IN, 76 + 14); text('demands title', 'hoi_24header', 'Make Demands', IN + 30, 76 + 21, GOLD, { align: 'center', w: CW - 60 });
at(await P('vellum', CW, 94), IN, 76 + 64);
wrap('hoi_18mbs', 'Choose what Aenor asks of the defeated. Each demand is paid with the score Aenor earned in the war.', CW - 40).forEach((l, i) => text(`demands text ${i + 1}`, 'hoi_18mbs', l, IN + 20, 76 + 78 + i * 22, INK, { align: 'center', w: CW - 40 }));
const acts = ['Take Lands', 'Make a Vassal', 'Release a Realm', 'Revoke Claims'], tw = (CW - 12) / 2;
for (const [i, a] of acts.entries()) { const x = IN + (i % 2) * (tw + 12), y = 76 + 170 + Math.floor(i / 2) * 44; at(await P('tablet_small_normal', tw, 36), x, y); text(`act ${a}`, 'hoi_18mbs', a, x, y + 9, LIGHT, { align: 'center', w: tw }); }
at(await P('band', CW, 32), IN, 76 + 266); text('table band', 'hoi_18mbs', 'Lands of Goldoroth', IN, 76 + 273, LIGHT, { align: 'center', w: CW });
const states = [['GOL', 'Corogon', 48], ['GOL', 'The Grey Ford', 36], ['GOL', 'Haldar', 30], ['GOL', 'Lithard', 24], ['NET', 'Izetume', 22], ['NET', 'Koronekaer', 18], ['GOL', 'Ulrono', 16], ['GOL', 'Silesire', 12]];
for (const [i, [tag, s, n]] of states.entries()) {
  const y = 76 + 306 + i * 40; at(await K('row_normal', [16, 10], CW, 36), IN, y); at(await small(tag), IN + 10, y + 5);
  text(`state ${s}`, 'hoi_18mbs', s, IN + 62, y + 9, LIGHT); text(`cost ${s}`, 'hoi_18mbs', String(n), IN + CW - 64, y + 9, SCORE, { align: 'right', w: 50 });
}

// The top of the map: whose turn it is, and the bidding phase.
const TW = 515, TX = (1600 - TW) / 2;
at(await P('vellum', TW, 66), TX, 88);
text('turn', 'hoi_18mbs', 'Aenor is making its demands', TX, 100, INK, { align: 'center', w: TW });
text('score', 'hoi_18mbs', 'Score: 140', TX + 40, 124, BROWN, { align: 'left', w: 200 });
text('tension', 'hoi_18mbs', 'Unrest in the world: 38%', TX + TW - 240, 124, BROWN, { align: 'right', w: 200 });
const BW = 400, BX = (1600 - BW) / 2;
at(await P('band', BW, 36), BX, 160);
text('phase', 'hoi_18mbs', 'Demands: turn 2 of 5', BX + 30, 167, LIGHT); text('received', 'hoi_18mbs', '+28 score each turn', BX + BW - 230, 167, SCORE, { align: 'right', w: 200 });

// The right column: the demands on the table.
const RX = 1600 - PW;
at(await P('frame', PW, PH), RX, 76);
at(await P('title', CW, 40), RX + IN, 76 + 14); text('table title', 'hoi_24header', 'On the Table', RX + IN + 30, 76 + 21, GOLD, { align: 'center', w: CW - 60 });
const tabW = (CW - 12) / 2;
for (const [i, [label, open]] of [['Victors', true], ['Beneficiaries', false]].entries()) {
  const x = RX + IN + i * (tabW + 12);
  at(await K(open ? 'tab_selected' : 'tab_normal', [24, 12], tabW, 36), x, 76 + 64); text(`tab ${label}`, 'hoi_18mbs', label, x, 76 + 73, LIGHT, { align: 'center', w: tabW });
}
at(await K('well', [14, 12], CW, 520), RX + IN, 76 + 102);
let y = 76 + 114;
for (const [tag, realm, score, demands] of [['AEN', 'Aenor', 140, [['GOL', 'Corogon', 48], ['GOL', 'The Grey Ford', 36]]], ['SEL', 'Selen', 62, [['NET', 'Izetume', 22]]]]) {
  at(await P('band', CW - 24, 32), RX + IN + 12, y); at(await small(tag), RX + IN + 46, y + 3); // clear of the band's carved end
  text(`realm ${realm}`, 'hoi_18mbs', realm, RX + IN + 96, y + 7, LIGHT); text(`realm score ${realm}`, 'hoi_18mbs', String(score), RX + IN + CW - 88, y + 7, SCORE, { align: 'right', w: 50 });
  y += 38;
  for (const [t, s, n] of demands) {
    at(await K('row_normal', [16, 10], CW - 24, 36), RX + IN + 12, y); at(await small(t), RX + IN + 22, y + 5);
    text(`demand ${s}`, 'hoi_18mbs', s, RX + IN + 74, y + 9, LIGHT); text(`demand cost ${s}`, 'hoi_18mbs', String(n), RX + IN + CW - 88, y + 9, SCORE, { align: 'right', w: 50 });
    y += 40;
  }
  y += 8;
}
const FY = 900 - 20 - 8 - 40;
at(await K('well', [14, 12], 120, 40), RX + IN, FY); text('left score', 'hoi_18mbs', 'Score 140', RX + IN, FY + 11, SCORE, { align: 'center', w: 120 });
at(await P('tablet_normal', CW - 132, 40), RX + IN + 132, FY); text('end turn', 'hoi_18mbs', 'End Turn', RX + IN + 132, FY + 11, LIGHT, { align: 'center', w: CW - 132 });

// The map without the game's top bar, which the conference hides: the capture from y 92 down, its last rows mirrored at the foot.
const map = await sharp(MAP).extract({ left: 0, top: 92, width: 1600, height: 808 }).extend({ bottom: 92, extendWith: 'mirror' }).png().toBuffer();
const img = await sharp(map).composite(layers).raw().toBuffer({ resolveWithObject: true });
const R = { data: img.data, width: img.info.width, height: img.info.height }, L = [];
for (const [label, face, s, x, yy, rgb, o] of texts) textOn(R, L, label, face, s, x, yy, rgb, o);
await sharp(R.data, { raw: { width: R.width, height: R.height, channels: 4 } }).png().toFile('peace_conference.png');
writeFileSync('peace_conference_measure.json', JSON.stringify(L, null, 1));
for (const m of L) if (!(m.ratio >= 4.5 && m.dev < 0.06)) console.log('FAIL', m.label, m.ratio, m.dev);
console.log('ok', L.length, 'texts');
