// Layout edits for the engine windows the economy lane rebuilds (docs/plans/interface_r3/economy_windows.md), applied by
// modules/ui_military.mjs to the installed vanilla file after its sprite swaps.
//
//   applyLayout(text, override)  -> text
//
// An override in data/ui/economy_windows.json may carry, besides the keys modules/ui_military.mjs already reads:
//   constants  { "@name": value }                 rewrites a file-scoped `@name = value` line (the production view's column constants)
//   layout     { "a/b/c": { key: value } }        sets keys on the element named c inside b inside a (each step the first element of that
//                                                name inside the previous one's block); only the element's own lines are touched, never a
//                                                child's. A key it lacks is added after its name line; null removes the key's line.
//   underTopBar [ "root", ... ]                  sets the y of each named window's `position` and `show_position` to the top bar's height
//                                                (data/ui/kit.json `screen.topBarHeight`); the first window shows at x 0 and the others'
//                                                `show_position` x moves by as much, so the frame's left rim is on the screen. A root's `height = 100%%`
//                                                is kept: a 100%% size fills from the element's own place to its parent's edge, so the window runs
//                                                from the bar to the screen's foot, as the base game's full-height panels do; a negative size is the
//                                                gap alone (the element's own place to the parent's far edge, less that much), so `-92` would end it
//                                                92 px over the foot (.claude/skills/hoi4-scripted-gui/references/engine-behaviour.md section 1)
//   showX      { "root": x }                    the x of a root window's `show_position` (a window that slides in beside another); its y as rootX's
//   rootX      { "root": x }                    the x of a root window's `position` (a popup beside another window); its y stays the base
//                                                game's, or the bar's when the window is named in underTopBar, so no layout writes that height
//   add        [ { container, kind, name, ... } ] new elements (kind text, icon, or background: a container's own ground), inserted first
//                                                in their container (drawn under its other children)
// An icon takes no `size` (the engine refuses the line and draws the sprite at the size of its .gfx definition), and a `background` takes
// its container's size. A kit piece an icon draws at a size of its own is therefore a sprite of its own, GFX_econ_<piece>_<w>x<h>: the
// layout writes that name where an iconType has a kit piece and a size, and buildEconomyGfx (run after the kit in build.mjs) defines it
// from the kit piece's own definition with that size, as the base game sizes its plates in their corneredTileSpriteType.
// A value is written as follows: a number or `{ ... }` as written, a string beginning with `=` as the bare word after it (format = right),
// any other string quoted; `$window_top` (or `$window_top+n`) in any value is the window line (or n px under it). `kit:<key>` in a quoted value names the window kit's sprite (data/ui/kit.json; modules/ui_kit.mjs defines every
// name from the first build, on a shipped stand-in texture until the piece's own art is cut), so a window wired today takes the kit's
// look when the art lands (lead, 15 November 2026).
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { X10, X10_ON } from './ui_topbar_x10.mjs';
import { INK_FORM } from '../lib/ink_faces.mjs';
import { toneCode } from '../lib/value_colours.mjs';

export const ECONOMY_WINDOWS_FILE = fileURLToPath(new URL('../data/ui/economy_windows.json', import.meta.url));
export const loadEconomyWindows = (file = ECONOMY_WINDOWS_FILE) => JSON.parse(readFileSync(file, 'utf8'));
const KIT = JSON.parse(readFileSync(new URL('../data/ui/kit.json', import.meta.url), 'utf8'));
// The window line (K174; the owner's answer 131 made it the deeper bar's depth): the one y every window under the top bar opens at. It is
// the drawn bar's real lower edge: the sum of its two tiers (the active bar's data, modules/ui_topbar_x10.mjs X10.tiers), whose art is cut
// to its opaque rows so its last row is solid (the build refuses a bar whose foot is not), so every window's frame meets the bar's foot
// with no map between them. modules/ui_topbar.mjs cuts the bar's body to it and modules/ui_kit.mjs re-exports it. The K156 bar, which has
// no tiers, keeps data/ui/kit.json screen.topBarHeight. Never written in a layout (`$window_top`). TOP_BAR_HEIGHT is its older name.
export const WINDOW_TOP = X10_ON && X10.tiers ? X10.tiers.upper + X10.tiers.lower : KIT.screen.topBarHeight;
export const TOP_BAR_HEIGHT = WINDOW_TOP;

export const kitSprite = key => {
  const p = KIT.pieces.find(x => x.key === key);
  if (!p) throw new Error(`layout: no kit piece ${key}`);
  return p.sprite;
};
// `$window_top` in a value is the window line (WINDOW_TOP), `$window_top+n` that many px under it, so a layout that needs it (a window's
// y, a height of the screen less the bar, a strip over the bar) never writes the number
export const resolveKit = value => value.replace(/kit:([a-z_]+)/g, (_, key) => kitSprite(key)).replace(/\$window_top(?:\+(\d+))?/g, (_, n) => String(WINDOW_TOP + Number(n ?? 0)));
// The sprite of kit piece `key` at w x h (a cornered piece only: a plain sprite has no size to give). `ground` names the copy a container's
// `background` draws: a piece with button frames (the row, the tablets, the tabs) carries the button-state effect, and the fourteenth build
// drew such a piece as a container's ground without its rim (the Works and Muster rows), so its ground copy (GFX_econ_<piece>_<w>x<h>_ground)
// has no effect.
export const sizedKitSprite = (key, w, h, { ground = false } = {}) => {
  const p = KIT.pieces.find(x => x.key === key);
  if (!p) throw new Error(`layout: no kit piece ${key}`);
  if (p.kind !== 'cornered') throw new Error(`layout: kit piece ${key} is a plain sprite and cannot be drawn at ${w} x ${h}`);
  return `GFX_econ_${key}_${w}x${h}${ground && p.frames ? '_ground' : ''}`;
};
// A cornered kit piece drawn wrong for its own shape: the engine draws a nine-slice's borders at their full size whatever the element's size,
// so a rule laid across its own axis shows its ends as solid blocks (the economy windows' 32 upright dividers drew the horizontal rule at
// 2 px wide: two pale 48 px blocks per divider over Craft's figures in the capture of 23 November 2026), and a piece smaller than one of its
// borders overflows its element. A size the engine resolves at run time (zero or negative: the gap to the parent's edge) is not checked.
// Returns the reason, or null. buildEconomyGfx also clamps every border to half the size, so a near miss never overflows.
export const sizedTooSmall = (key, w, h) => {
  const p = KIT.pieces.find(x => x.key === key);
  if (!p || p.kind !== 'cornered' || !p.border || w <= 0 || h <= 0) return null;
  if (key === 'rule' && w < h) return `kit piece rule (horizontal) drawn upright at ${w} x ${h}: use rule_v`;
  if (key === 'rule_v' && h < w) return `kit piece rule_v (upright) drawn across at ${w} x ${h}: use rule`;
  const [bx, by] = p.border;
  return w < bx || h < by ? `kit piece ${key} drawn at ${w} x ${h} is smaller than one of its borders ${bx} x ${by}` : null;
};
export const SIZED_SPRITE = /GFX_econ_([a-z_]+?)_(\d+)x(\d+)(_ground)?(?![A-Za-z0-9_])/g;
const sizeOf = v => { const m = /(?:width|x)\s*=\s*(\d+)\s+(?:height|y)\s*=\s*(\d+)/.exec(v); if (!m) throw new Error(`layout: size ${v} is not two numbers`); return [Number(m[1]), Number(m[2])]; };
// The element types the base game gives a `size` (every installed .gui file); an iconType and an instantTextboxType are not among them.
export const SIZED_TYPES = new Set(['buttontype', 'expandbutton', 'expandedwindow', 'containerwindowtype', 'editboxtype', 'gridboxtype', 'listboxtype', 'smoothlistboxtype', 'overlappingelementsboxtype', 'scrollbartype', 'extendedscrollbartype', 'windowtype']);
const typeOf = (text, el) => /([A-Za-z]+)\s*=\s*$/.exec(text.slice(Math.max(0, el.open - 60), el.open))?.[1] ?? '?';

const fmt = v => typeof v === 'number' ? String(v) : (v.startsWith('{') ? v : v.startsWith('=') ? v.slice(1) : `"${v}"`);

// The block of the first element named `name` at or after `from` and before `to`: { open, close, line, indent } where `open` is its `{`,
// `close` its `}`, `line` the index of its name line. Null when missing.
function findElement(text, name, from = 0, to = text.length) {
  const re = new RegExp(`\\n([\\t ]*)name\\s*=\\s*"${name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}"`, 'g');
  re.lastIndex = from;
  const m = re.exec(text);
  if (!m || m.index >= to) return null;
  // the element's own `{`: the nearest unclosed one before the name line (a block value written before the name, such as the base
  // game's `position = { x=0 y=0 }` ahead of a background's name, is skipped)
  let open = -1;
  for (let i = m.index, d = 0; i >= 0; i--) { if (text[i] === '}') d++; else if (text[i] === '{' && d-- === 0) { open = i; break; } }
  let depth = 0, close = -1;
  for (let i = open; i < text.length; i++) { if (text[i] === '{') depth++; else if (text[i] === '}' && --depth === 0) { close = i; break; } }
  return { open, close, line: m.index, indent: m[1] };
}
export function findPath(text, path) {
  let from = 0, to = text.length, el = null;
  // a step `name#n` is the n-th element of that name in its container (the base game names some grounds twice in one container)
  for (const step of path.split('/')) {
    const [, name, nth = '1'] = /^(.*?)(?:#(\d+))?$/.exec(step);
    el = null;
    for (let at = from, k = 0; k < Number(nth); k++) { el = findElement(text, name, at, to); if (!el) break; at = el.close; }
    if (!el) throw new Error(`layout: no element ${path} (missing ${step})`);
    from = el.open; to = el.close;
  }
  return el;
}

// The element's own key lines (depth one inside its block): [{ key, start, end }] with `end` the end of the value (a `{ ... }` value whole).
function ownKeys(text, el) {
  const keys = [];
  let depth = 0;
  for (let i = el.open; i < el.close; i++) {
    const c = text[i];
    if (c === '{') { depth++; continue; }
    if (c === '}') { depth--; continue; }
    if (depth !== 1 || c !== '\n') continue;
    const m = /^\n[\t ]*([A-Za-z_][A-Za-z_0-9]*)\s*=\s*/.exec(text.slice(i, i + 200));
    if (!m) continue;
    let end = i + m[0].length;
    if (text[end] === '{') { let d = 0; for (; end < el.close; end++) { if (text[end] === '{') d++; else if (text[end] === '}' && --d === 0) { end++; break; } } }
    else if (text[end] === '"') end = text.indexOf('"', end + 1) + 1;
    else while (end < el.close && !/\s/.test(text[end])) end++;
    keys.push({ key: m[1], start: i, valueStart: i + m[0].length, end });
  }
  return keys;
}

// The value of the element's own key `key` as written ({ ... } whole, a string with its quotes), or undefined.
export function getKey(text, path, key) {
  const el = findPath(text, path), hit = ownKeys(text, el).find(o => o.key.toLowerCase() === key.toLowerCase());
  return hit && text.slice(hit.valueStart, hit.end);
}

export function setKeys(text, path, keys) {
  // Applied from the last key line to the first so earlier offsets hold; an added key goes after the name line.
  const el = findPath(text, path);
  const own = ownKeys(text, el);
  const edits = [];
  for (const [k, v] of Object.entries(keys)) {
    // the base game writes some keys twice in one element (a stock figure's `format = left` and, lines later, `format = center`); a key
    // that is set or removed is one key afterwards: the first is set, the others go
    const [hit, ...more] = own.filter(o => o.key.toLowerCase() === k.toLowerCase());
    for (const m of more) edits.push({ at: m.start, end: m.end, put: '' });
    if (v === null) { if (hit) edits.push({ at: hit.start, end: hit.end, put: '' }); continue; }
    if (hit) edits.push({ at: hit.valueStart, end: hit.end, put: fmt(v) });
    else { const nl = text.indexOf('\n', el.line + 1); edits.push({ at: nl, end: nl, put: `\n${el.indent}${k} = ${fmt(v)}` }); }
  }
  // A removed key that follows the name line starts at the same newline where an added key goes: the removal is applied first
  // (the longer span), so the insert lands on the text that remains.
  edits.sort((a, b) => b.at - a.at || b.end - a.end);
  for (let i = 1; i < edits.length; i++) if (edits[i].end > edits[i - 1].at && edits[i].at !== edits[i - 1].at) throw new Error(`layout: overlapping edits in ${path}`);
  for (const e of edits) text = text.slice(0, e.at) + e.put + text.slice(e.end);
  return text;
}

const pos = ([x, y]) => `{ x = ${x} y = ${y} }`;
export function elementBlock(e, indent) {
  const t = indent + '\t', lines = [];
  if (e.kind === 'text') {
    lines.push(`${indent}instantTextboxType = {`, `${t}name = "${e.name}"`, `${t}position = ${pos(e.position)}`, `${t}font = "${e.font}"`, `${t}text = "${e.text}"`,
      `${t}maxWidth = ${e.maxWidth}`, `${t}maxHeight = ${e.maxHeight ?? 20}`, `${t}fixedsize = yes`);
    if (e.format) lines.push(`${t}format = ${e.format}`);
    if (e.color) lines.push(`${t}text_color_code = "${e.color}"`);
    if (e.tooltip) lines.push(`${t}pdx_tooltip = "${e.tooltip}"`);
  } else if (e.kind === 'icon') {
    lines.push(`${indent}iconType = {`, `${t}name = "${e.name}"`, `${t}position = ${pos(e.position)}`);
    // a sized icon draws its own sized sprite (sizedKitSprite); an icon never carries a size line
    if (e.size) lines.push(`${t}quadTextureSprite = "${e.sprite}"`);
    else lines.push(`${t}spriteType = "${e.sprite}"`);
    if (e.scale) lines.push(`${t}scale = ${e.scale}`);
    lines.push(`${t}alwaystransparent = yes`);
  } else if (e.kind === 'background') {
    lines.push(`${indent}background = {`, `${t}name = "${e.name}"`, `${t}quadTextureSprite = "${e.sprite}"`);
  } else if (e.kind === 'plate') {
    // a kit piece drawn at a size as an empty container's ground (a title plate, an edit box's well): the engine and the renderer both
    // draw a container's ground at the container's size, where an icon's nine-slice is drawn at its .gfx size
    lines.push(`${indent}containerWindowType = {`, `${t}name = "${e.name}"`, `${t}position = ${pos(e.position)}`, `${t}size = { width = ${e.size[0]} height = ${e.size[1]} }`,
      `${t}background = {`, `${t}\tname = "${e.name}_bg"`, `${t}\tquadTextureSprite = "${e.sprite}"`, `${t}\talwaystransparent = yes`, `${t}}`);
  } else if (e.kind === 'anchor') {
    // an empty container a scripted GUI is attached to (`parent_window_name = <name>_instance`, hoi4_wiki/scripted_gui_modding.md): it draws nothing
    lines.push(`${indent}containerWindowType = {`, `${t}name = "${e.name}"`, `${t}position = ${pos(e.position)}`, `${t}size = { width = ${e.size[0]} height = ${e.size[1]} }`);
  } else throw new Error(`layout: unknown kind ${e.kind} of ${e.name}`);
  lines.push(`${indent}}`);
  return lines.join('\n');
}

export function addElements(text, list) {
  // Inserted in reverse so the list's order is the drawing order (each insert goes first in its container). An element with `after` goes
  // right after that child of its container instead (over the container's own grounds, under what follows them).
  for (const e of [...list].reverse()) {
    if (new RegExp(`name\\s*=\\s*"${e.name}"`).test(text)) throw new Error(`layout: ${e.name} already exists`);
    const box = findPath(text, e.container);
    if (e.after) {
      const sib = findPath(text, `${e.container}/${e.after}`), nl = text.indexOf('\n', sib.close);
      text = text.slice(0, nl) + '\n' + elementBlock(e, sib.indent.slice(0, -1)) + text.slice(nl);
      continue;
    }
    if (e.before) {   // right before that child (after every ground the container draws first)
      const sib = findPath(text, `${e.container}/${e.before}`), ls = text.lastIndexOf('\n', sib.open);
      text = text.slice(0, ls) + '\n' + elementBlock(e, sib.indent.slice(0, -1)) + text.slice(ls);
      continue;
    }
    const nl = text.indexOf('\n', box.line + 1);
    text = text.slice(0, nl) + '\n' + elementBlock(e, box.indent + '\t') + text.slice(nl);
  }
  return text;
}

// `frame` [ { window, inset: [x, y] } ]: a base window put in the kit frame as a whole (the lead, 17 November 2026: the windows the rule
// pass could not make whole get a real layout). The window grows by the inset on every side (its position moves by as much, so a centred
// window keeps its centre), its ground becomes the kit frame, and every direct child keeps its place relative to the content, so the
// content stands inside the frame's gilt bead: a child anchored to the left or top moves right or down by the inset, one anchored to the
// right or bottom moves left or up, a centred one stays. A child whose position is not two plain numbers is reported, not guessed.
const ORIENT = { upper_left: [1, 1], upper_right: [-1, 1], lower_left: [1, -1], lower_right: [-1, -1], center: [0, 0], center_up: [0, 1],
  center_down: [0, -1], center_left: [1, 0], center_right: [-1, 0] };
export function frameWindow(text, root, [ix, iy]) {
  const el = findPath(text, root), edits = [];
  const own = ownKeys(text, el), get = k => own.find(o => o.key.toLowerCase() === k);
  const num2 = v => { const m = /x\s*=\s*(-?\d+)\s+y\s*=\s*(-?\d+)/.exec(v ?? ''); return m && [Number(m[1]), Number(m[2])]; };
  const size = get('size'), sz = size && /(?:width|x)\s*=\s*(\d+)\s+(?:height|y)\s*=\s*(\d+)/.exec(text.slice(size.valueStart, size.end));
  if (!sz) throw new Error(`layout: frame ${root} has no numeric size`);
  edits.push({ at: size.valueStart, end: size.end, put: `{ width = ${Number(sz[1]) + 2 * ix} height = ${Number(sz[2]) + 2 * iy} }` });
  // a window placed by its centre (`origo = center`) keeps its position as it grows on every side
  const origo = get('origo'), byCentre = origo && /center/i.test(text.slice(origo.valueStart, origo.end));
  const p = get('position'), pv = p && num2(text.slice(p.valueStart, p.end));
  if (pv && !byCentre) edits.push({ at: p.valueStart, end: p.end, put: `{ x = ${pv[0] - ix} y = ${pv[1] - iy} }` });
  // the direct children: blocks at depth one inside the window
  for (let i = el.open + 1, depth = 0; i < el.close; i++) {
    const c = text[i];
    if (c === '}') { depth--; continue; }
    if (c !== '{') continue;
    if (depth++ !== 0) continue;
    const key = /([A-Za-z_]+)\s*=\s*$/.exec(text.slice(Math.max(0, i - 60), i))?.[1] ?? '';
    let close = i; for (let d = 0; close < el.close; close++) { if (text[close] === '{') d++; else if (text[close] === '}' && --d === 0) break; }
    const child = { open: i, close }, keys = ownKeys(text, child), ck = k => keys.find(o => o.key.toLowerCase() === k);
    if (key.toLowerCase() === 'background') {
      const s = ck('spritetype') ?? ck('quadtexturesprite');
      if (s) edits.push({ at: s.valueStart, end: s.end, put: `"${kitSprite('frame')}"` });
    } else if (/type$/i.test(key) && !/^positiontype$/i.test(key)) {
      const cp = ck('position'), v = cp && num2(text.slice(cp.valueStart, cp.end));
      if (cp && !v) throw new Error(`layout: frame ${root}: a child's position ${text.slice(cp.valueStart, cp.end)} is not two numbers`);
      const o = ck('orientation'), [sx, sy] = ORIENT[(o ? text.slice(o.valueStart, o.end).replace(/"/g, '') : 'upper_left').toLowerCase()] ?? [1, 1];
      const [x, y] = v ?? [0, 0];
      if (cp) edits.push({ at: cp.valueStart, end: cp.end, put: `{ x = ${x + sx * ix} y = ${y + sy * iy} }` });
      else if (sx || sy) { const nl = text.indexOf('\n', i); edits.push({ at: nl, end: nl, put: `\n\t\t\tposition = { x = ${sx * ix} y = ${sy * iy} }` }); }
    }
    i = close; depth--;
  }
  edits.sort((a, b) => b.at - a.at);
  for (const e of edits) text = text.slice(0, e.at) + e.put + text.slice(e.end);
  return text;
}

export function applyLayout(text, o) {
  for (const f of o.frame ?? []) text = frameWindow(text, f.window, f.inset ?? [40, 56]);
  const kit = v => typeof v === 'string' ? resolveKit(v) : v;
  for (const [name, value] of Object.entries(o.constants ?? {})) {
    const re = new RegExp(`^(${name}\\s*=\\s*)\\S+`, 'm');
    if (!re.test(text)) throw new Error(`layout: no constant ${name}`);
    text = text.replace(re, `$1${value}`);
  }
  // the base game shows its windows at x -6 to -9, its frame's left rim off the screen; the kit's frame has a rim on both sides, so the first
  // window opens at x 0 and the windows beside it move by as much (the fifteenth build's captures)
  for (const [root, x] of Object.entries(o.showX ?? {})) {
    const v = getKey(text, root, 'show_position');
    if (!v || !/x\s*=\s*-?\d+/.test(v)) throw new Error(`layout: ${root} has no show_position to set its x in`);
    text = setKeys(text, root, { show_position: v.replace(/x\s*=\s*-?\d+/, `x = ${x}`) });
  }
  for (const [root, x] of Object.entries(o.rootX ?? {})) {
    const v = getKey(text, root, 'position');
    if (!v || !/x\s*=\s*-?\d+/.test(v)) throw new Error(`layout: ${root} has no position to set its x in`);
    text = setKeys(text, root, { position: v.replace(/x\s*=\s*-?\d+/, `x = ${x}`) });
  }
  let shift = null;
  for (const root of o.underTopBar ?? []) {
    const keys = {};
    for (const k of ['position', 'show_position']) {
      const v = getKey(text, root, k);
      if (!v) continue;
      const m = /x\s*=\s*(-?\d+)/.exec(v);
      if (!m) throw new Error(`layout: ${root} ${k} has no x`);
      let x = Number(m[1]);
      if (k === 'show_position') { shift ??= -x; x += shift; }
      keys[k] = `{ x = ${x} y = ${TOP_BAR_HEIGHT} }`;
    }
    if (!keys.position) throw new Error(`layout: ${root} sets no position`);
    text = setKeys(text, root, keys);
  }
  const sized = (where, sprite, w, h) => {
    const m = /^kit:([a-z_]+)$/.exec(sprite ?? '');
    if (!m) throw new Error(`layout: ${where} is an icon with a size, which only a kit piece can give (${sprite})`);
    return sizedKitSprite(m[1], w, h);
  };
  if (o.add) text = addElements(text, o.add.map(e => ({ ...e, sprite: e.kind === 'icon' && e.size ? sized(e.name, e.sprite, ...e.size) : e.sprite && kit(e.sprite) })));
  for (const [path, given] of Object.entries(o.layout ?? {})) {
    // `valueTone` (owner answer 194; lib/value_colours.mjs): a figure box the engine fills takes its tone's colour code (neutral and safe
    // Y, warning O, crisis R); with `ground: "vellum"` its face moves to the ink form (lib/ink_faces.mjs INK_FORM), where the code draws
    // in ink, and a face with no ink form stops the build; `ground: "dark"` (walnut, woad, the tooltip) is the default
    let keys = given;
    if (given.valueTone !== undefined || given.ground !== undefined) {
      const { valueTone, ground = 'dark', ...rest } = given;
      if (valueTone === undefined) throw new Error(`layout: ${path} names a ground without a valueTone`);
      if (!['dark', 'vellum'].includes(ground)) throw new Error(`layout: ${path} names the ground ${ground} (dark or vellum)`);
      rest.text_color_code = toneCode(valueTone);
      if (ground === 'vellum') {
        const face = String(rest.font ?? getKey(text, path, 'font') ?? '').replace(/"/g, '').trim();
        const ink = Object.values(INK_FORM).includes(face) ? face : INK_FORM[face];
        if (!ink) throw new Error(`layout: ${path} stands on vellum in ${face || 'no face'}, which has no ink form (lib/ink_faces.mjs INK_FORM)`);
        rest.font = ink;
      }
      keys = rest;
    }
    let set = keys;
    if (keys.size) {
      const type = typeOf(text, findPath(text, path)).toLowerCase();
      if (type === 'background') throw new Error(`layout: ${path} is a background, which takes its container's size`);
      if (type === 'icontype') {
        const [w, h] = sizeOf(keys.size);
        set = { ...keys, quadTextureSprite: sized(path, keys.quadTextureSprite, w, h), size: null };
      } else if (!SIZED_TYPES.has(type)) throw new Error(`layout: ${path} is a ${type}, which takes no size`);
    }
    text = setKeys(text, path, Object.fromEntries(Object.entries(set).map(([k, v]) => [k, kit(v)])));
  }
  text = sizeKitPieces(text);
  return text;
}

// The engine draws a corneredTileSpriteType at the size its .gfx gives, not at a button's or container's size (the thirteenth build:
// rows 511 and 565 px wide showed the 400 px row piece's edge 400 px in). So every kit piece a buttonType with a numeric size draws, and
// every kit piece a `background` draws in a container with a numeric size, becomes the sized copy (sizedKitSprite) at that size. The frame
// keeps its tiling; a size in percent or a negative one (the parent's less so much) stays the kit piece's.
export function sizeKitPieces(text) {
  const re = /#[^\n]*|"[^"]*"|\bsize\s*=\s*\{([^}]*)\}|\bquadTextureSprite\s*=\s*"GFX_zin_kit_([a-z_]+)"|([A-Za-z]+)\s*=\s*\{|\{|\}/g;
  const dims = v => { const m = /(?:width|x)\s*=\s*(\d+)(?![\d%.])\s+(?:height|y)\s*=\s*(\d+)(?![\d%.])/.exec(v ?? ''); return m ? [Number(m[1]), Number(m[2])] : null; };
  const stack = [], edits = [];
  for (const m of text.matchAll(re)) {
    const t = m[0];
    if (t[0] === '#' || t[0] === '"') continue;
    const top = stack.at(-1);
    if (m[1] !== undefined) { if (top) top.size = m[1]; continue; }
    if (m[2] !== undefined) { if (top) top.sprites.push({ key: m[2], at: m.index, text: t }); continue; }
    if (m[3] !== undefined) { stack.push({ type: m[3].toLowerCase(), size: null, sprites: [] }); continue; }
    if (t === '{') { stack.push({ type: '?', size: null, sprites: [] }); continue; }
    const b = stack.pop();
    if (!b?.sprites.length) continue;
    const wh = b.type === 'buttontype' ? dims(b.size) : b.type === 'background' ? dims(stack.at(-1)?.size) : null;
    if (!wh) continue;
    for (const s of b.sprites) {
      const p = KIT.pieces.find(x => x.key === s.key);
      if (!p || p.kind !== 'cornered' || s.key === 'frame') continue;
      edits.push({ at: s.at, len: s.text.length, put: s.text.replace(`GFX_zin_kit_${s.key}`, sizedKitSprite(s.key, wh[0], wh[1], { ground: b.type === 'background' })) });
    }
  }
  for (const e of edits.sort((a, b) => b.at - a.at)) text = text.slice(0, e.at) + e.put + text.slice(e.at + e.len);
  return text;
}

// The sized kit sprites the staged interface files name (GFX_econ_<piece>_<w>x<h>), each the kit piece's own definition in the staged kit
// .gfx with its size, in interface/zin_economy_windows.gfx. Run after the kit (modules/ui_kit.mjs) has staged its .gfx.
export const ECONOMY_GFX = 'interface/zin_economy_windows.gfx';
// The lane's charts (data/ui/economy_windows.json `charts`: { "GFX_econ_<name>": { size, colors: [[r, g, b], ...], about } }) are
// pieChartTypes in the same file: a pie the engine fills with its values, drawn in the kit's colours (the intel ledger's share pies).
export const chartGfx = charts => Object.entries(charts ?? {}).sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0)).map(([name, c]) => {
  if (!/^GFX_econ_/.test(name) || !Number.isInteger(c.size) || !c.colors?.length) throw new Error(`economy windows: chart ${name} needs a GFX_econ_ name, a whole size and colours`);
  return `\tpieChartType = {\n\t\tname = "${name}"\n\t\tsize = ${c.size}\n\t\tcolors = {\n${c.colors.map(([r, g, b]) => `\t\t\trgb = { ${r} ${g} ${b} }`).join('\n')}\n\t\t}\n\t}`;
});
export function buildEconomyGfx(staged, data = loadEconomyWindows()) {
  const need = new Map(), charts = chartGfx(data.charts);
  for (const [rel, bytes] of [...staged.files].sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0))) if (/^interface\/.*\.gui$/i.test(rel)) for (const m of bytes.toString('latin1').matchAll(SIZED_SPRITE)) need.set(m[0], [m[1], Number(m[2]), Number(m[3]), Boolean(m[4])]);
  if (!need.size && !charts.length) return { sprites: 0 };
  const kitText = staged.files.get(KIT.gfx)?.toString('utf8');
  if (!kitText) throw new Error(`economy windows: ${KIT.gfx} is not staged; run buildEconomyGfx after the kit`);
  const blocks = [];
  for (const [name, [key, w, h, ground]] of [...need].sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0))) {
    // a rule laid across its own axis is refused (it can only show its ends); a piece smaller than its borders is clamped below
    const small = sizedTooSmall(key, w, h);
    if (small && /drawn (upright|across)/.test(small)) throw new Error(`economy windows: ${name}: ${small}`);
    const sprite = kitSprite(key), at = kitText.indexOf(`name = "${sprite}"`);
    if (at < 0) throw new Error(`economy windows: the kit defines no ${sprite}`);
    const open = kitText.lastIndexOf('{', at), start = kitText.lastIndexOf('\n', open) + 1;
    let close = open, depth = 0;
    for (; close < kitText.length; close++) { if (kitText[close] === '{') depth++; else if (kitText[close] === '}' && --depth === 0) break; }
    const block = kitText.slice(start, close + 1);
    if (!/^\s*corneredTileSpriteType\s*=/.test(block)) throw new Error(`economy windows: ${sprite} is not a corneredTileSpriteType and cannot be sized`);
    let sized = block.replace(`name = "${sprite}"`, `name = "${name}"`).replace(/size\s*=\s*\{[^}]*\}/, `size = { x = ${w} y = ${h} }`);
    // a border larger than half the size would draw past the element: clamp it (the corner region of the texture shrinks, nothing overflows)
    sized = sized.replace(/borderSize\s*=\s*\{\s*x\s*=\s*(\d+)\s*y\s*=\s*(\d+)\s*\}/, (s, bx, by) => `borderSize = { x = ${Math.min(Number(bx), Math.floor(w / 2))} y = ${Math.min(Number(by), Math.floor(h / 2))} }`);
    if (ground) sized = sized.replace(/\n[\t ]*effectFile\s*=\s*"[^"]*"/i, '');
    blocks.push(sized);
  }
  const head = '# The kit pieces the economy windows draw at sizes of their own (modules/ui_layout.mjs, buildEconomyGfx): each the kit\'s own\n# definition (interface/zin_kit.gfx) with its size. Generated; do not edit.\n';
  staged.add(ECONOMY_GFX, Buffer.from(`${head}spriteTypes = {\n${[...blocks, ...charts].join('\n')}\n}\n`));
  return { sprites: blocks.length, charts: charts.length };
}
