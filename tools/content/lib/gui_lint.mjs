// The layout lint of the interface lanes (owner decision K181: "there are still a lot of small mistakes and misalignements"; the kit
// lane owns it, docs/plans/interface_r3/kit.md). It reads one generated .gui text, places every element it can (its position, its
// parent's orientation and size, the sprite's size and scale, a text box's maxWidth and maxHeight) and reports what the eye would catch
// on a capture enlarged three times:
//
//   L1 baseline   siblings of one row (one kind and one height, their spans mostly overlapping) whose tops differ
//   L2 height     siblings of one row (one kind, tops aligned) whose heights differ
//   L3 gap        a row of three or more siblings of one kind and size whose gaps between neighbours differ (a gap with another
//                 sibling in it is not between neighbours; a gap of twice the common one or more is a group break)
//   L4 edge       stacked labels, values or buttons whose aligned edges (left, centre or right, by format) differ by a few pixels
//   L5 overlap    a text box overlapping a sibling text box or a sibling picture that is not its ground or its plate; two buttons
//                 overlapping (one wholly inside the other is a row's control, not a fault)
//   L6 outside    an element leaving its sized parent where the parent clips (the default; `clipping = no` draws past it), so it is cut
//   L7 text       a one-line text box without textSlack px (2) beyond its longest real string in its face, or a wrapping one too short
//                 for it (the strings given, or the key's English values). The slack: the lint's measure of a face can differ from the
//                 engine's by a pixel, and a string as wide as its box was cut in the game (ui-d's League tab, 23 November 2026)
//   L8 picture    a picture element given a size other than its texture's (a plain sprite, not a nine-slice) without a scale
//   L9 key        a key the base game never writes in that block: each element type and each block nested in one (a container's
//                 background, a scrollbar's slider, a position) takes only the keys the installed game's interface/*.gui use there; a
//                 block type the base game never uses is reported too. The engine rejects the others at load ("Unexpected token"), and
//                 a scrollbar body under the wrong type loads a scrollbar with no step (build 12 crashed at load on it)
//   L10 title   in a window drawn in the kit frame, a title text starting or ending under the frame's corner carving (kit.json titleRow)
//   L11 rule    in such a window, a short run of the frame's rule (3 to ruleRun px) showing between the title plate and the close button
//   L12 frames  an element (or a container's background) drawing a nine-slice with frames: the engine picks no frame of a
//               corneredTileSpriteType and draws its first in every state (build 13), so a state needs its own single-frame nine-slice
//   L13 scroll  a text box whose scrollbartype names an extendedScrollbarType (or no scrollbar type at all): a text box takes a plain
//               scrollbarType (the base game's standardtext_slider); the twentieth build crashed at load on the kit slider there
//   L14 plate   a title plate (the kit's GFX_zin_kit_title or a sized copy, on an element or as a container's ground) whose centre is not its
//               window's centre
//   L15 word    an orientation, origo or format value the engine does not read: a word outside its set, or a quoted word in lower case
//               (the twenty-first build: `orientation = "upper_left"` and `format = "left"` gave "Not a valid orientation" and "Unknown format
//               token"; the base game writes the bare word or the quoted word in upper case)
//
//   lintGui(text, opts)            -> [{ rule, file, element, parent, line, message }]
//   spriteIndex({ staged, roots }) -> Map(sprite name -> { kind, w, h, frames }) from the .gfx files (staged first, then the roots)
//   locStrings({ staged, roots })  -> Map(key -> value) of the English localisation (staged first, then the roots)
//   inlineConstants(text)          -> the text with its own @constants written into their uses (the lint does this itself)
//   formatFindings(findings)       -> one line per finding, for a test message
//   vanillaKeys(game)              -> Map(context -> Set of keys) of the installed game's interface files (context: an element type,
//                                     or type.block.block for a nested block), read once
//   expectLayout(text, opts)       -> the test helper: throws an AssertionError listing every finding; every waiver must give a
//                                     reason and still match a finding (a waiver that matches nothing is stale and fails too)
//
// opts: { file, sprites (spriteIndex), strings (Map key -> value, or (element) -> [strings]), samples ({ element name: [strings] }:
// the real figures an engine-filled box shows), waive ([{ rule, element, reason }]), tolerance (px a misalignment must reach; 1),
// textSlack (px a one-line text box must leave beyond its longest string; 2),
// fonts (font roots, each with gfx/fonts, in place of the default: the built faces, then the applied and installed ones), faces (fontIndex: a face to the glyph table it draws), game (the installed game, for L9), keys (false leaves L9 out: a test of another rule) }. Elements the lint cannot place (an anchor in an unsized parent, a list's entries)
// are left out, not guessed; parked elements (far off screen) too. Siblings of one kind on the very same rectangle are alternates
// (shown one at a time by their triggers) and never overlap each other. The lint never writes.
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { parse, scriptText } from './clausewitz.mjs';
import { loadFont, loadFontFile } from './fontmetrics.mjs';
import { imageInfo, extOf } from './dds_info.mjs';
import { parseLocText } from './loc_parse.mjs';
import { ZIN, GAME } from './paths.mjs';
import { AssertionError } from 'node:assert';

// the kit's title row rule (data/ui/kit.json titleRow): L10 and L11
const TITLE_ROW = JSON.parse(readFileSync(new URL('../data/ui/kit.json', import.meta.url), 'utf8')).titleRow;
const ELEMENT = new Set(['containerWindowType', 'windowType', 'iconType', 'buttonType', 'instantTextBoxType', 'textBoxType', 'checkboxType',
  'editBoxType', 'gridBoxType', 'listboxType', 'smoothListboxType', 'OverlappingElementsBoxType', 'scrollbarType', 'extendedScrollbarType']);
const TEXT = new Set(['instantTextBoxType', 'textBoxType']);
const PICTURE = new Set(['iconType', 'buttonType', 'checkboxType']);
const LIST = new Set(['gridBoxType', 'listboxType', 'smoothListboxType', 'OverlappingElementsBoxType']);
const lc = s => String(s ?? '').toLowerCase();
const get = (block, key) => block.find(e => lc(e.k) === lc(key))?.v;
const num = v => (v === undefined || v === '' || Number.isNaN(Number(v)) ? null : Number(v));
const xyOf = v => (Array.isArray(v) ? { x: num(get(v, 'x')) ?? 0, y: num(get(v, 'y')) ?? 0 } : { x: 0, y: 0 });
// a size as the engine reads it (kit.md, Engine facts; the economy lane, 18 November 2026, from b27's windows, vanilla's own lists and the
// court lane's Council of Captains in builds 21 and 22): 100% is the fill from the element's own place to its parent's far edge, and a
// negative width or height is that fill less so much (a list at y 355 with -50 ends 50 px over its parent's foot); another percentage
// is a share of the parent's (null without a sized parent)
const sizeOf = (v, parent = null, at = { x: 0, y: 0 }) => {
  if (!Array.isArray(v)) return null;
  const one = (s, of, from) => {
    const p = /^(-?[\d.]+)%+$/.exec(String(s ?? ''));
    if (p) return of === null ? null : Number(p[1]) === 100 ? of - from : of * Number(p[1]) / 100;
    const n = num(s);
    return n === null ? null : n < 0 ? (of === null ? null : of - from + n) : n;
  };
  const w = one(get(v, 'width') ?? get(v, 'x'), parent?.w ?? null, at.x), h = one(get(v, 'height') ?? get(v, 'y'), parent?.h ?? null, at.y);
  return w === null || h === null ? null : { w, h };
};
// where an orientation anchors a child in its parent, and where an origo puts the element's own point
const ANCHOR = { upper_left: [0, 0], upper_right: [1, 0], lower_left: [0, 1], lower_right: [1, 1], center: [0.5, 0.5], center_up: [0.5, 0],
  center_down: [0.5, 1], center_left: [0, 0.5], center_right: [1, 0.5] };

/** The sprites of the .gfx files: staged texts first (Map rel -> Buffer), then the roots' interface folders. */
export function spriteIndex({ staged = new Map(), roots = [ZIN, GAME] } = {}) {
  const out = new Map(), gfxTexts = [], read = rel => staged.get(rel) ?? roots.map(r => path.join(r, rel)).filter(existsSync).map(f => readFileSync(f))[0];
  for (const [rel, b] of staged) if (/^interface\/.*\.gfx$/i.test(rel)) gfxTexts.push(scriptText(b));
  for (const r of roots) { const d = path.join(r, 'interface'); if (existsSync(d)) for (const f of readdirSync(d).filter(f => f.endsWith('.gfx'))) if (!staged.has(`interface/${f}`)) gfxTexts.push(scriptText(readFileSync(path.join(d, f)))); }
  const sizeCache = new Map();
  const texSize = rel => {
    rel = String(rel).replace(/\\+/g, '/').replace(/\/+/g, '/');
    if (!sizeCache.has(rel)) { const b = read(rel); const i = b ? imageInfo(b, extOf(rel)) : null; sizeCache.set(rel, i?.valid ? { w: i.width, h: i.height } : null); }
    return sizeCache.get(rel);
  };
  for (const t of gfxTexts) for (const top of parse(t)) if (Array.isArray(top.v)) for (const s of top.v) {
    if (!Array.isArray(s.v)) continue;
    const name = get(s.v, 'name');
    if (!name || out.has(name)) continue;
    const kind = lc(s.k) === 'corneredtilespritetype' ? 'cornered' : lc(s.k) === 'maskedshieldtype' ? 'masked' : lc(s.k) === 'progressbartype' ? 'progress' : 'sprite';
    const frames = num(get(s.v, 'noOfFrames')) ?? 1, tex = get(s.v, 'texturefile') ?? get(s.v, 'textureFile') ?? get(s.v, 'textureFile1');
    // the texture is read only when a laid-out element uses the sprite
    // a progress bar, and a nine-slice with a size of its own (it draws at that size on an element without one), measure by the .gfx size
    const fixed = kind === 'progress' || kind === 'cornered' ? sizeOf(get(s.v, 'size')) : null;
    let sz;
    const size = () => (sz === undefined ? (sz = fixed ?? (tex ? texSize(tex) : null)) : sz);
    out.set(name, { kind, frames, fixedSize: !!fixed, get w() { const z = size(); return z ? (fixed ? z.w : z.w / frames) : null; }, get h() { return size()?.h ?? null; } });
  }
  return out;
}

/** The English localisation values: staged files first, then the roots (later files do not replace an earlier key). */
export function locStrings({ staged = new Map(), roots = [ZIN] } = {}) {
  const out = new Map(), add = t => { for (const e of parseLocText(t)) if (!out.has(e.key)) out.set(e.key, e.value); };
  for (const [rel, b] of staged) if (/^localisation\/(replace\/)?(english\/)?.*_l_english\.yml$/.test(rel)) add(b.toString('utf8'));
  for (const r of roots) for (const sub of ['localisation/replace', 'localisation/english', 'localisation']) {
    const d = path.join(r, sub);
    if (existsSync(d)) for (const f of readdirSync(d).filter(f => f.endsWith('_l_english.yml')).sort()) add(readFileSync(path.join(d, f), 'utf8'));
  }
  return out;
}

// The elements of the file as a tree with their placed rectangles (null when they cannot be placed). Element types are read whatever
// their case (the base game writes instantTextboxType and instantTextBoxType alike). With `screen` (w x h), a window at the top of the file sits
// on that screen, so a size in percent or an anchor to the right or the bottom is placed; without it such a window is left out.
const CANON = new Map([...ELEMENT].map(t => [t.toLowerCase(), t]));
function placeTree(text, sprites, screen = null) {
  const out = [], ROOT = screen ? { rect: { x: 0, y: 0, w: screen.w, h: screen.h }, size: { w: screen.w, h: screen.h } } : { rect: { x: 0, y: 0, w: 0, h: 0 }, size: null };
  const visit = (entries, parent) => {
    for (const e of entries) {
      if (!Array.isArray(e.v)) continue;
      const type = CANON.get(lc(e.k));
      if (!type) { if (lc(e.k) === 'guitypes') visit(e.v, parent); continue; }
      const b = e.v, name = get(b, 'name') ?? '?', pos = xyOf(get(b, 'position')), orient = lc(get(b, 'Orientation') ?? get(b, 'orientation') ?? 'upper_left'), origo = lc(get(b, 'origo') ?? 'upper_left');
      const scale = num(get(b, 'scale')), spriteName = get(b, 'spriteType') ?? get(b, 'quadTextureSprite');
      const sprite = spriteName ? sprites.get(spriteName) : null;
      const P = parent ?? ROOT;
      let size = sizeOf(get(b, 'size'), P.size ?? null, pos), sizeFrom = size ? 'size' : null;
      if (!size && TEXT.has(type) && num(get(b, 'maxWidth')) !== null) { size = { w: num(get(b, 'maxWidth')), h: num(get(b, 'maxHeight')) ?? 16 }; sizeFrom = 'text'; }
      if (!size && sprite && sprite.w !== null && (sprite.kind !== 'cornered' || sprite.fixedSize)) { size = { w: sprite.w * (scale ?? 1), h: sprite.h * (scale ?? 1) }; sizeFrom = 'sprite'; }
      const el = { type, name, line: e.line, block: b, parent, children: [], size, sizeFrom, scale, sprite, spriteName, rect: null,
        format: lc(get(b, 'format') ?? 'left'), clips: lc(get(b, 'clipping')) !== 'no', font: get(b, 'font'), text: get(b, 'text'), transparent: lc(get(b, 'alwaystransparent')) === 'yes',
        inList: parent ? (parent.inList || LIST.has(parent.type)) : false };
      const a = ANCHOR[orient] ?? [0, 0], o = ANCHOR[origo] ?? [0, 0];
      const needParent = a[0] !== 0 || a[1] !== 0;
      if (!el.inList && P.rect && (!needParent || P.size) && size) {
        const px = P.rect.x, py = P.rect.y, pw = P.size?.w ?? 0, ph = P.size?.h ?? 0;
        // centerPosition = yes: the element is centred on its position
        const c = lc(get(b, 'centerPosition') ?? get(b, 'centerposition')) === 'yes' ? 0.5 : 0;
        el.rect = { x: px + a[0] * pw + pos.x - (o[0] + c) * size.w, y: py + a[1] * ph + pos.y - (o[1] + c) * size.h, w: size.w, h: size.h };
      } else if (!el.inList && P.rect && !needParent && !size) {
        // a container without a size still places its children
        el.rect = { x: P.rect.x + pos.x, y: P.rect.y + pos.y, w: 0, h: 0 };
      }
      if (parent) parent.children.push(el); else out.push(el);
      visit(b, el);
    }
  };
  visit(parse(text), null);
  return out;
}

const inside = (a, b) => a.x >= b.x && a.y >= b.y && a.x + a.w <= b.x + b.w && a.y + a.h <= b.y + b.h;
const same = (a, b) => Math.round(a.x) === Math.round(b.x) && Math.round(a.y) === Math.round(b.y) && Math.round(a.w) === Math.round(b.w) && Math.round(a.h) === Math.round(b.h);
const overlap1 = (a0, a1, b0, b1) => Math.max(0, Math.min(a1, b1) - Math.max(a0, b0));
const kindOf = el => (TEXT.has(el.type) ? 'text' : el.type === 'buttonType' ? 'button' : el.type === 'iconType' ? 'icon' : el.type);
const isGround = el => /(^|_)(bg|background|ground|frame|bar_bg|well|plate|band)(_|$)/i.test(el.name) || el.name === 'background';
const edgeOf = (el, r) => (el.format === 'right' ? r.x + r.w : el.format === 'centre' || el.format === 'center' ? r.x + r.w / 2 : r.x);

// The glyph table a face really draws. A face's .gfx definition names its fontfiles: the base game's faces draw the file of their own name,
// and ZIN's aliases (data/ui/textcolors.json aliases, written to interface/zz_zin_textcolors.gfx) draw another, as the typewriter faces draw
// the Garamond tables (hoi4_typewriter16_inverted draws gfx/fonts/garamond_16). A .gfx text given (staged) overrides the data.
// The tables are looked up in the faces the build ships first (art/source/fonts/zin, at the size data/ui/fonts.json gives), then the
// applied mod and the installed game, so the lint measures what the next build draws, not what an older apply left.
export const BUILT_FONTS = path.join(ZIN, 'art/source/fonts/zin/gfx/fonts/zin');
export function fontIndex({ staged = new Map(), textcolors = path.join(ZIN, 'tools/content/data/ui/textcolors.json') } = {}) {
  const out = new Map();
  if (existsSync(textcolors)) for (const f of JSON.parse(readFileSync(textcolors, 'utf8')).aliases?.fonts ?? []) if (f.fontfiles?.length) out.set(f.name, f.fontfiles[0]);
  for (const [rel, b] of staged) if (/^interface\/.*\.gfx$/i.test(rel)) for (const m of String(b).matchAll(/bitmapfont\s*=\s*\{\s*name\s*=\s*"([^"]+)"\s*fontfiles\s*=\s*\{\s*"([^"]+)"/g)) out.set(m[1], m[2]);
  return out;
}
export async function faceFont(face, { index = fontIndex(), dirs = [BUILT_FONTS, path.join(ZIN, 'gfx/fonts'), path.join(GAME, 'gfx/fonts')] } = {}) {
  const base = path.basename(index.get(face) ?? `gfx/fonts/${face}`);
  for (const d of dirs) if (existsSync(path.join(d, `${base}.fnt`))) return loadFontFile(path.join(d, `${base}.fnt`), face);
  return null;
}

/** Lints one .gui text. */
export async function lintGui(text, { file = '?', sprites = spriteIndex(), strings = null, samples = {}, waive = [], tolerance = 1, textSlack = 2, fonts = null, faces = fontIndex(), game = GAME, keys = true, screen = null } = {}) {
  const roots = placeTree(inlineConstants(text), sprites, screen), findings = [];
  // one finding per rule and element (the first sibling it is measured against names the fault)
  const add = (rule, el, message) => { if (findings.some(f => f.rule === rule && f.element === el.name && f.line === el.line)) return; if (!waive.some(w => w.rule === rule && (w.element === el.name || w.element === '*'))) findings.push({ rule, file, element: el.name, parent: el.parent?.name ?? null, line: el.line, message }); };
  // fonts: font roots (each with gfx/fonts) in place of the default built, applied and installed tables; faces: the face -> fontfile map
  const fontOf = name => faceFont(name, { index: faces, ...(fonts ? { dirs: fonts.map(r => path.join(r, 'gfx/fonts')) } : {}) });
  const all = [];
  const collect = els => { for (const el of els) { all.push(el); collect(el.children); } };
  collect(roots);
  for (const parent of [null, ...all]) {
    // parked elements (the base game parks unused ones far off screen) are not laid out
    const sibs = (parent ? parent.children : roots).filter(c => c.rect && c.rect.w > 0 && c.rect.h > 0 && !c.inList && c.rect.x > -1000 && c.rect.y > -1000);
    // L6: leaving the parent
    if (parent?.rect && parent.size && parent.clips) for (const c of sibs) {
      const r = c.rect, p = parent.rect, out = Math.max(p.x - r.x, p.y - r.y, r.x + r.w - (p.x + parent.size.w), r.y + r.h - (p.y + parent.size.h));
      if (out >= tolerance) add('L6', c, `${c.name} leaves ${parent.name} by ${Math.round(out)} px, where ${parent.name} cuts it off`);
    }
    // L14: a title plate (the kit's, or its sized copy, drawn by the element or as a container's ground) centred on its window (the lead,
    // 17 November 2026: the commander window's plate ran from one ornament to under the close button)
    if (parent?.rect && parent.size) for (const c of sibs) {
      const bg = c.block.find(e => lc(e.k) === 'background' && Array.isArray(e.v))?.v, names = [c.spriteName, bg && (get(bg, 'quadTextureSprite') ?? get(bg, 'spriteType'))];
      if (!names.some(n => /^GFX_(zin_kit_title|econ_title_\d+x\d+(_ground)?)$/.test(n ?? ''))) continue;
      const off = (c.rect.x + c.rect.w / 2) - (parent.rect.x + parent.size.w / 2);
      if (Math.abs(off) >= Math.max(tolerance, 2)) add('L14', c, `${c.name}, a title plate, is centred ${Math.round(off)} px off the centre of ${parent.name}`);
    }
    // rows and stacks of one kind
    const byKind = new Map();
    for (const c of sibs) { if (isGround(c)) continue; const k = kindOf(c); if (!byKind.has(k)) byKind.set(k, []); byKind.get(k).push(c); }
    for (const [k, list] of byKind) {
      for (let i = 0; i < list.length; i++) for (let j = i + 1; j < list.length; j++) {
        if (same(list[i].rect, list[j].rect)) continue; // alternates: one place, shown one at a time
        const a = list[i].rect, b = list[j].rect, vo = overlap1(a.y, a.y + a.h, b.y, b.y + b.h), ho = overlap1(a.x, a.x + a.w, b.x, b.x + b.w);
        const dy = Math.abs(a.y - b.y), dh = Math.abs(a.h - b.h);
        if (ho === 0 && vo >= 0.5 * Math.min(a.h, b.h) && dh === 0 && dy >= tolerance) add('L1', list[j], `${list[j].name} sits ${Math.round(dy)} px off the baseline of ${list[i].name} in its row`);
        if (ho === 0 && dy === 0 && dh >= tolerance && k !== 'icon') add('L2', list[j], `${list[j].name} is ${Math.round(b.h)} px tall, ${list[i].name} beside it ${Math.round(a.h)} px`);
        if (vo === 0 && ho > 0 && (k === 'text' || k === 'button')) {
          const de = Math.abs(edgeOf(list[i], a) - edgeOf(list[j], b));
          if (de >= tolerance && de <= 8 && list[i].format === list[j].format) add('L4', list[j], `${list[j].name}'s ${list[j].format} edge is ${Math.round(de)} px off ${list[i].name}'s above or below it`);
        }
        // a small button lying wholly inside a larger one (a row's own controls on a row button) is intended
        if (k === 'button' && ho > 0 && vo > 0 && !inside(a, b) && !inside(b, a)) add('L5', list[j], `${list[j].name} overlaps the button ${list[i].name}`);
      }
      // L3: equal gaps along a row of three or more elements of one size (tops aligned); a gap of at least twice the row's common gap
      // is a group break, any other unequal gap a fault
      const rows = new Map();
      for (const c of list) { const key = `${Math.round(c.rect.y)}:${Math.round(c.rect.w)}x${Math.round(c.rect.h)}`; if (!rows.has(key)) rows.set(key, []); if (!rows.get(key).some(o => same(o.rect, c.rect))) rows.get(key).push(c); }
      for (const row of rows.values()) {
        if (row.length < 3) continue;
        row.sort((p, q) => p.rect.x - q.rect.x);
        const gaps = row.slice(1).map((c, i) => Math.round(c.rect.x - (row[i].rect.x + row[i].rect.w)));
        if (gaps.some(g => g < 0)) continue;
        // a gap with another sibling standing in it is not a gap between neighbours
        const between = i => { const x0 = row[i].rect.x + row[i].rect.w, x1 = row[i + 1].rect.x, r = row[i].rect; return sibs.some(o => !row.includes(o) && !isGround(o) && o.rect.x < x1 && o.rect.x + o.rect.w > x0 && overlap1(o.rect.y, o.rect.y + o.rect.h, r.y, r.y + r.h) > 0); };
        gaps.forEach((g, i) => { if (between(i)) gaps[i] = null; });
        if (gaps.filter(g => g !== null).length < 2) continue;
        const real = gaps.filter(g => g !== null), common = [...real].sort((p, q) => real.filter(g => g === q).length - real.filter(g => g === p).length || p - q)[0];
        gaps.forEach((g, i) => { if (g !== null && Math.abs(g - common) >= tolerance && g < 2 * Math.max(common, 1)) add('L3', row[i + 1], `${row[i + 1].name} follows ${row[i].name} after ${g} px, the row's other gaps are ${common} px`); });
      }
    }
    // L5: text over text or over a picture that is not its ground
    for (const t of sibs.filter(c => TEXT.has(c.type))) for (const o of sibs) {
      if (o === t || isGround(o) || o.transparent && !TEXT.has(o.type) || same(o.rect, t.rect)) continue;
      // a label lying wholly on its own plate (a picture that contains it) is the plate's text, not an overlap
      if (!TEXT.has(o.type) && t.rect.x >= o.rect.x && t.rect.y >= o.rect.y && t.rect.x + t.rect.w <= o.rect.x + o.rect.w && t.rect.y + t.rect.h <= o.rect.y + o.rect.h) continue;
      if (!TEXT.has(o.type) && !PICTURE.has(o.type)) continue;
      if (TEXT.has(o.type) && all.indexOf(o) < all.indexOf(t)) continue;
      const ov = overlap1(t.rect.x, t.rect.x + t.rect.w, o.rect.x, o.rect.x + o.rect.w) * overlap1(t.rect.y, t.rect.y + t.rect.h, o.rect.y, o.rect.y + o.rect.h);
      if (ov >= tolerance * 4) add('L5', t, `${t.name} overlaps ${o.name} (${Math.round(ov)} px²)`);
    }
  }
  // L7: text boxes as wide as their longest real string; L8: a picture's size is its texture's
  for (const el of all) {
    // a hidden text box (hide = yes, as the base game hides the agency's unused branch count) draws nothing to cut
    if (TEXT.has(el.type) && el.size && el.font && lc(String(get(el.block, 'hide') ?? '')) !== 'yes') {
      const given = samples[el.name] ?? (typeof strings === 'function' ? strings(el) : strings && el.text ? [strings.get(el.text)].filter(v => v !== undefined) : []);
      const plain = given.map(s => String(s).replace(/§[A-Za-z!]/g, '')).filter(s => !/[\[$£]/.test(s));
      if (plain.length) {
        const f = await fontOf(el.font);
        // a box of one line must hold each line; a box of several lines must hold the wrapped text in its height
        if (f) for (const s of plain) {
          const oneLine = el.size.h < 2 * f.lineHeight;
          if (oneLine) { for (const line of s.split('\n')) { const w = f.width(line); if (w + textSlack > el.size.w) add('L7', el, `"${line}" is ${w} px in ${el.font}; ${el.name} is ${el.size.w} px wide (it needs ${textSlack} px beyond its string)`); } }
          else { const n = f.wrap(s, el.size.w).length; if (n * f.lineHeight > el.size.h + tolerance - 1) add('L7', el, `"${s.slice(0, 40)}..." wraps to ${n} lines of ${f.lineHeight} px in ${el.font}; ${el.name} is ${el.size.h} px tall`); }
        }
      }
    }
    if (PICTURE.has(el.type) && el.sizeFrom === 'size' && el.sprite && el.sprite.kind === 'sprite' && el.sprite.w !== null && el.scale === null) {
      if (Math.abs(el.size.w - el.sprite.w) >= tolerance || Math.abs(el.size.h - el.sprite.h) >= tolerance) add('L8', el, `${el.name} is sized ${el.size.w} x ${el.size.h}, its picture ${el.spriteName} is ${el.sprite.w} x ${el.sprite.h}`);
    }
    // L12: a nine-slice with frames, on the element or as a container's background (the engine picks no frame of one: build 13)
    const bgBlock = el.block.find(e => lc(e.k) === 'background' && Array.isArray(e.v))?.v, bgName = bgBlock && (get(bgBlock, 'quadTextureSprite') ?? get(bgBlock, 'spriteType'));
    // L13: a text box's scrollbartype names a plain scrollbarType (the base game's are standardtext_slider and standardlistbox_slider), never
    // an extendedScrollbarType, which only a list's verticalScrollbar takes: the twentieth build crashed at load when the kit popups' text
    // boxes named the kit slider zin_kit_vertical_slider there (the lead's bisect, 17 November 2026)
    const sbt = TEXT.has(el.type) ? get(el.block, 'scrollbartype') : undefined;
    if (sbt !== undefined) {
      const kinds = scrollbarKinds(game, text), n = String(sbt);
      if (kinds.extended.has(n)) add('L13', el, `${el.name}'s scrollbartype ${n} is an extendedScrollbarType: a text box takes a scrollbarType (standardtext_slider); the engine crashed at load on this`);
      else if (!kinds.plain.has(n)) add('L13', el, `${el.name}'s scrollbartype ${n} names no scrollbarType of the base game or this file`);
    }
    for (const [n, s] of [[el.spriteName, el.sprite], [bgName, bgName ? sprites.get(bgName) : null]])
      if (s && s.kind === 'cornered' && s.frames > 1) add('L12', el, `${el.name} draws ${n}, a nine-slice with ${s.frames} frames: the engine draws its first frame in every state; use one single-frame nine-slice per state (kit.md, states and sizes)`);
  }
  // L10 and L11: the title row of a window in the kit frame (data/ui/kit.json titleRow): no title text under the frame's corner carving,
  // and no short dash of the frame's rule between the title plate and the close button
  // a window at the top of the file is placed on a 1600 x 900 screen for these two rules (the title row is measured from the window's edges)
  const T = TITLE_ROW, framedAll = [];
  const collectF = els => { for (const el of els) { framedAll.push(el); collectF(el.children); } };
  collectF(screen ? roots : placeTree(inlineConstants(text), sprites, { w: 1600, h: 900 }));
  for (const win of framedAll) {
    if (!win.rect || !win.size || !win.size.w) continue;
    const bg = win.block.find(e => lc(e.k) === 'background' && Array.isArray(e.v))?.v, frame = bg && (get(bg, 'quadTextureSprite') ?? get(bg, 'spriteType'));
    if (frame !== T.frame) continue;
    const W = win.size.w, kids = win.children.filter(c => c.rect && c.rect.w > 0), rel = c => ({ x: c.rect.x - win.rect.x, y: c.rect.y - win.rect.y, w: c.rect.w, h: c.rect.h });
    for (const t of kids.filter(c => TEXT.has(c.type))) {
      const r = rel(t);
      if (r.y >= T.corner[1] || r.x >= T.inset && r.x + r.w <= W - T.inset) continue;
      let from = r.x, to = r.x + r.w;
      if (t.format === 'centre' || t.format === 'center' || t.format === 'right') {
        const given = samples[t.name] ?? (typeof strings === 'function' ? strings(t) : strings && t.text ? [strings.get(t.text)].filter(v => v !== undefined) : []);
        const plain = given.map(s => String(s).replace(/§[A-Za-z!]/g, '')).filter(s => !/[\[$£]/.test(s));
        const f = plain.length && t.font ? await fontOf(t.font) : null;
        if (!f) { if (Math.abs(r.x + r.w / 2 - W / 2) <= 2 && t.format !== 'right') continue; }
        else {
          const w = Math.max(...plain.map(s => f.width(s)));
          if (t.format === 'right') from = r.x + r.w - w; else { from = r.x + (r.w - w) / 2; to = from + w; }
        }
      }
      if (from < T.inset - tolerance + 1) add('L10', t, `${t.name} starts ${Math.round(from)} px into ${win.name}: under the frame's corner carving (it reaches ${T.corner[0]} px; a title starts at ${T.inset} or is centred)`);
      else if (to > W - T.inset + tolerance - 1) add('L10', t, `${t.name} ends ${Math.round(W - to)} px from ${win.name}'s right: under the frame's corner carving (a title ends ${T.inset} px in or is centred)`);
    }
    // the plate: an element drawn with the title sprite, or a container whose background is it
    const bgOf = c => { const b = c.block.find(e => lc(e.k) === 'background' && Array.isArray(e.v))?.v; return b && (get(b, 'quadTextureSprite') ?? get(b, 'spriteType')); };
    const plate = kids.find(c => c.spriteName === T.plate || bgOf(c) === T.plate), close = kids.find(c => c.spriteName === T.close);
    if (plate && close) {
      const p = rel(plate), c = rel(close), gap = Math.round(c.x - (p.x + p.w));
      if (gap >= 3 && gap < T.ruleRun && Math.abs(p.y + p.h / 2 - (c.y + c.h / 2)) < Math.max(p.h, c.h)) add('L11', plate, `${gap} px of the frame's rule shows between ${plate.name} and ${close.name}: let them meet or leave at least ${T.ruleRun} px`);
    }
  }
  // L9: keys against the base game's own use of each block
  const vk = vanillaKeys(game);
  const keyWalk = (entries, ctx, owner, label) => {
    for (const e of entries) {
      if (!e.k || e.k.startsWith('@')) continue;
      const k = e.k.toLowerCase(), name = Array.isArray(e.v) ? (e.v.find(c => lc(c.k) === 'name')?.v ?? owner) : owner;
      if (ctx && !vk.get(ctx)?.has(k)) {
        const el = { name: owner ?? '?', line: e.line, parent: null };
        add('L9', el, vk.has(ctx) ? `${e.k} in ${label} (line ${e.line}): the base game never writes it there, and the engine rejects it at load` : `${label} is a block the base game never uses`);
      }
      if (Array.isArray(e.v)) {
        const next = /type$/.test(k) ? k : k === 'guitypes' ? null : `${ctx}.${k}`;
        if (/type$/.test(k) && !vk.has(k)) add('L9', { name, line: e.line, parent: null }, `${e.k} is not an element type the base game uses`);
        keyWalk(e.v, next, name, /type$/.test(k) ? e.k : `${label}.${e.k}`);
      }
    }
  };
  if (keys) keyWalk(parse(text), null, null, null);
  // L15: the words of orientation, origo and a text box's format, read from the lines as written (quotes matter to the engine)
  // What is proven (the twenty-first build's error log): a quoted lower-case format word on a text box ("Unknown format token"), and a
  // quoted lower-case orientation on a top-level window ("Not a valid orientation"); the base game's quoted lower-case orientations on
  // child elements load without a word, so they pass. Unknown words fail everywhere.
  const ORIENT = new Set(['upper_left', 'upper_right', 'lower_left', 'lower_right', 'center', 'centre', 'center_up', 'center_down', 'center_left',
    'center_right', 'center_lower', 'center_upper', 'left', 'right']);
  // `down` and `up`: an OverlappingElementsBoxType's stacking direction (the base game's notification centre writes format = down in
  // interface/notifications/notification.gui)
  const FORMAT = new Set(['left', 'right', 'center', 'centre', 'justified', 'down', 'up', ...ORIENT]);
  let depth = 0;
  text.split('\n').forEach((ln, i) => {
    const code = ln.replace(/#.*$/, ''), at = depth;
    depth += (code.match(/\{/g) ?? []).length - (code.match(/\}/g) ?? []).length;
    const m = /^\s*(orientation|origo|format)\s*=\s*(")?([A-Za-z_]+)(")?/i.exec(code);
    if (!m) return;
    const key = m[1].toLowerCase(), word = m[3], set = key === 'format' ? FORMAT : ORIENT, lower = m[2] && word !== word.toUpperCase();
    let why = null;
    if (!set.has(word.toLowerCase())) why = `${word} is not a ${key} word the engine knows`;
    else if (lower && key === 'format') why = `the quoted format "${word}" is in lower case: the engine reads the bare word ${word} or the quoted word in upper case ("${word.toUpperCase()}")`;
    else if (lower && at === 2) why = `the quoted ${key} "${word}" of a top-level window is in lower case: the engine reads the bare word ${word} or "${word.toUpperCase()}" there`;
    if (why && !waive.some(w => w.rule === 'L15' && (w.element === '*' || w.line === i + 1))) findings.push({ rule: 'L15', file, element: null, parent: null, line: i + 1, message: why });
  });
  return findings;
}

// The file's own @constants (`@name = value` on a line of its own) written into their uses, as the engine reads them, so a position or
// a size given by a constant is placed where the game puts it. The defining lines stay as they are.
// The names of the scrollbar types: plain (scrollbarType) and extended (extendedScrollbarType), from the installed game's and the mod's
// interface files and the text being linted; read once per game root.
const scrollbarCache = new Map();
export function scrollbarKinds(game = GAME, text = '') {
  if (!scrollbarCache.has(game)) {
    const plain = new Set(), extended = new Set();
    const scan = t => { for (const m of t.matchAll(/\b(scrollbarType|extendedScrollbarType)\s*=\s*\{\s*name\s*=\s*"?([A-Za-z0-9_]+)"?/gi)) (m[1].toLowerCase() === 'scrollbartype' ? plain : extended).add(m[2]); };
    for (const root of [game, ZIN]) { const dir = path.join(root, 'interface'); if (existsSync(dir)) for (const f of readdirSync(dir).filter(f => f.endsWith('.gui'))) scan(readFileSync(path.join(dir, f), 'latin1')); }
    scrollbarCache.set(game, { plain, extended, scan });
  }
  const base = scrollbarCache.get(game), plain = new Set(base.plain), extended = new Set(base.extended);
  for (const m of String(text).matchAll(/\b(scrollbarType|extendedScrollbarType)\s*=\s*\{\s*name\s*=\s*"?([A-Za-z0-9_]+)"?/gi)) (m[1].toLowerCase() === 'scrollbartype' ? plain : extended).add(m[2]);
  return { plain, extended };
}

export function inlineConstants(text) {
  const c = new Map([...text.matchAll(/^[ \t]*@([A-Za-z_]\w*)[ \t]*=[ \t]*(-?[\d.]+)/gm)].map(m => [m[1], m[2]]));
  if (!c.size) return text;
  return text.replace(/@([A-Za-z_]\w*)\b/g, (m, n, at, s) => (c.has(n) && !/^[ \t]*$/.test(s.slice(s.lastIndexOf('\n', at) + 1, at)) ? c.get(n) : m));
}

const VKEYS = new Map();
/** The keys the installed game's interface files write in each block: Map(context -> Set). */
export function vanillaKeys(game = GAME) {
  if (VKEYS.has(game)) return VKEYS.get(game);
  const keys = new Map(), dir = path.join(game, 'interface');
  const walk = (entries, ctx) => {
    for (const e of entries) {
      if (!e.k || e.k.startsWith('@')) continue;
      const k = e.k.toLowerCase();
      if (ctx) { if (!keys.has(ctx)) keys.set(ctx, new Set()); keys.get(ctx).add(k); }
      if (Array.isArray(e.v)) { const next = /type$/.test(k) ? k : k === 'guitypes' ? null : `${ctx}.${k}`; if (/type$/.test(k) && !keys.has(k)) keys.set(k, new Set()); walk(e.v, next); }
    }
  };
  // every .gui of the interface folder and its subfolders (factions/, international_market/, doctrines/ and the others)
  if (existsSync(dir)) for (const f of readdirSync(dir, { recursive: true }).map(String).filter(f => f.endsWith('.gui'))) walk(parse(scriptText(readFileSync(path.join(dir, f)))), null);
  VKEYS.set(game, keys);
  return keys;
}

export const formatFindings = findings => findings.map(f => `${f.rule} ${f.file}:${f.line} ${f.message}`).join('\n');

/** The test helper of the lanes: lints `text` and throws when anything is found or a waiver is unreasoned or stale. */
export async function expectLayout(text, opts = {}) {
  const waive = opts.waive ?? [];
  for (const w of waive) if (!w.reason) throw new AssertionError({ message: `layout lint: the waiver ${w.rule} ${w.element} gives no reason` });
  const raw = await lintGui(text, { ...opts, waive: [] });
  const stale = waive.filter(w => !raw.some(f => f.rule === w.rule && (w.element === '*' || f.element === w.element)));
  const left = raw.filter(f => !waive.some(w => w.rule === f.rule && (w.element === '*' || w.element === f.element)));
  const msg = [left.length ? `layout lint, ${left.length} finding(s):\n${formatFindings(left)}` : '', stale.length ? `stale waivers (nothing to waive): ${stale.map(w => `${w.rule} ${w.element}`).join(', ')}` : ''].filter(Boolean).join('\n');
  if (msg) throw new AssertionError({ message: msg });
  return raw;
}
