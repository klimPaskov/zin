// Economy, military and intelligence windows (UI overhaul lane W4, docs/plans/ui_overhaul/02_plan.md phase 2; design system
// docs/specs/07_interface/07_design_system.md §1.2, §1.3, §7; K69, K70: production, construction, trade, logistics, recruitment and the
// military views are Banner Hall, the intelligence agency and the intelligence ledger are Chancery).
//
//   buildMilitaryUi(staged, { read })  -> { overrides, counts }
//
// The Banner Hall windows need no override: the C1 reskin already gives them one material, and the icons whose sockets were empty are
// reskin rows (data/ui/w4_icons.json, sheets icons-w4-*, rules in lib/ui_plan.mjs). The two intelligence windows share vanilla textures with
// the Banner Hall views, so each draws the Chancery sprites of lane W2 (interface/zin_chancery.gfx, built by modules/ui_chancery.mjs before
// this module) instead: the override is the installed vanilla file with sprite names swapped (whole words, every element name and position
// kept) and the two section titles that sit on a dark Chancery band set in the label face with the gold heading colour (vanilla drew them in the
// typewriter face, which the C2 colours make dark reading ink, on paper). The officer corps view is the vanilla file with one element added: the
// glow of the air force academy slot, which the engine binds by name and vanilla's layout lacks (`copy` in data/ui/military_ui.json).
import { readFileSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { GAME, rawFile } from '../lib/paths.mjs';
import { yml, replaceFile } from '../lib/core.mjs';
import { dds, fromRaw } from '../lib/raster.mjs';
import { swapSpriteNames, loadChancery } from './ui_chancery.mjs';
import { applyLayout, loadEconomyWindows } from './ui_layout.mjs';
import { topbarOverrides } from './ui_topbar_layout.mjs';
import { kitSwap } from './ui_court.mjs';
import { inkFaces } from '../lib/ink_faces.mjs';
import { wellScroll } from './ui_kit.mjs';

export const MILITARY_UI_FILE = fileURLToPath(new URL('../data/ui/military_ui.json', import.meta.url));
export const loadMilitaryUi = (file = MILITARY_UI_FILE) => JSON.parse(readFileSync(file, 'utf8'));
// The court and council windows (the court lane, docs/plans/interface_r3/court_windows.md) keep their overrides in their own file, applied by
// the same engine; a file may be named in only one of the two.
export const COURT_WINDOWS_FILE = fileURLToPath(new URL('../data/ui/court_windows.json', import.meta.url));
// popupwindow.gui holds windows of two lanes with one writer (the court lane's entry in court_windows.json): the kit lane gives its
// generic popups as data in data/ui/popups_kit.json, which loadCourtWindows merges into the court's entry of the same file. Each side
// lists the windows it owns (`owns`); an element named by both, or a file the court has no entry for, stops the build.
export const POPUPS_KIT_FILE = fileURLToPath(new URL('../data/ui/popups_kit.json', import.meta.url));
const MERGED_MAPS = ['set', 'setRaw', 'replace', 'raw', 'layout', 'kitSwaps', 'templateSprites'];
const MERGED_LISTS = ['insert', 'insertAfter', 'copy', 'placeholderTexts', 'windows', 'owns'];
export function mergeOverride(court, kit, rel) {
  const out = { ...court };
  for (const k of MERGED_MAPS) if (kit[k]) {
    for (const name of Object.keys(kit[k])) if (court[k]?.[name] !== undefined) throw new Error(`court windows: ${rel} ${k} ${name} is named by both court_windows.json and popups_kit.json`);
    out[k] = { ...(court[k] ?? {}), ...kit[k] };
  }
  for (const k of MERGED_LISTS) if (kit[k]) {
    if (k === 'insert' || k === 'insertAfter') {
      const mine = new Set((court[k] ?? []).flatMap(i => i.names));
      for (const i of kit[k]) for (const n of i.names) if (mine.has(n)) throw new Error(`court windows: ${rel} ${k} ${n} is inserted by both files`);
    }
    out[k] = [...(court[k] ?? []), ...kit[k].filter(x => !(court[k] ?? []).includes(x) || typeof x === 'object')];
  }
  for (const k of Object.keys(kit)) if (!MERGED_MAPS.includes(k) && !MERGED_LISTS.includes(k) && k !== 'note') throw new Error(`court windows: ${rel} popups_kit.json key ${k} cannot be merged`);
  return out;
}
export const loadCourtWindows = (file = COURT_WINDOWS_FILE, kitFile = POPUPS_KIT_FILE) => {
  const court = JSON.parse(readFileSync(file, 'utf8'));
  if (!kitFile || !existsSync(kitFile)) return court;
  for (const [rel, o] of Object.entries(JSON.parse(readFileSync(kitFile, 'utf8')).overrides ?? {})) {
    if (!court.overrides[rel]) throw new Error(`court windows: ${rel} of popups_kit.json has no entry in court_windows.json to merge into`);
    court.overrides[rel] = mergeOverride(court.overrides[rel], o, rel);
  }
  return court;
};
// The economy and army windows (the economy lane, docs/plans/interface_r3/economy_windows.md) likewise keep theirs in
// data/ui/economy_windows.json, with the layout keys of modules/ui_layout.mjs. The top bar and the alerts are computed from the K172 grid
// (modules/ui_topbar_layout.mjs, data/ui/topbar_k156.json `layout`).
export function allOverrides(spec = loadMilitaryUi(), court = loadCourtWindows(), economy = loadEconomyWindows(), topbar = topbarOverrides()) {
  for (const rel of Object.keys(court.overrides)) if (rel in spec.overrides) throw new Error(`military ui: ${rel} is named in both military_ui.json and court_windows.json`);
  for (const rel of Object.keys(economy.overrides)) if (rel in spec.overrides || rel in court.overrides) throw new Error(`military ui: ${rel} is named in economy_windows.json and another file`);
  for (const rel of Object.keys(topbar)) if (rel in spec.overrides || rel in court.overrides || rel in economy.overrides) throw new Error(`military ui: ${rel} is laid out by modules/ui_topbar_layout.mjs and named in another file`);
  return { ...spec.overrides, ...court.overrides, ...economy.overrides, ...topbar };
}
const HEAD = file => `# ${file}: generated by the ZIN content builder (modules/ui_military.mjs, UI overhaul lane W4) from the installed vanilla file.\n# Shared chrome sprites are swapped for the Chancery sprites of interface/zin_chancery.gfx; every element name and position is vanilla.\n`;

// The own text of an element from its name line to its closing brace (the first line that closes the block at the depth of its name).
function ownEnd(text, from) {
  let depth = 0;
  for (let i = from; i < text.length; i++) { const c = text[i]; if (c === '{') depth++; else if (c === '}' && --depth < 0) return i; }
  return text.length;
}

// The name line of an element: `name` is its name, or `name#n` for the n-th element of that name in file order (1 for the first).
function nameLine(text, name) {
  const [base, nth = '1'] = name.split('#');
  const re = new RegExp(`(\\n([\\t ]*)name\\s*=\\s*"${base}"[^\\n]*)`, 'g');
  let m = null;
  for (let i = 0; i < Number(nth); i++) if (!(m = re.exec(text))) break;
  if (!m) throw new Error(`military ui: no element ${name}`);
  return m;
}

// Adds `key = value` to the own lines of the element `name` (right after its name line), quoted (`raw` false) or as written (`raw` true: a
// number such as an icon's scale); throws when the element is missing or already sets the key.
export function setElementKey(text, name, key, value, raw = false) {
  const m = nameLine(text, name);
  const own = text.slice(m.index, ownEnd(text, m.index));
  if (new RegExp(`\\n\\s*${key}\\s*=`).test(own)) throw new Error(`military ui: ${name} already sets ${key}`);
  return text.slice(0, m.index) + `${m[1]}\n${m[2]}${key} = ${raw ? value : `"${value}"`}` + text.slice(m.index + m[1].length);
}

// Replaces the value of `key` in the own lines of the element `name`, quoted (`raw` false) or as written (`raw` true: a number, a bare word
// or a whole `{ ... }` block such as a position or a size); throws when the element or the key is missing.
export function replaceElementKey(text, name, key, value, raw = false) {
  const m = nameLine(text, name);
  const own = text.slice(m.index, ownEnd(text, m.index));
  const k = new RegExp(`(\\n[\\t ]*${key}\\s*=\\s*)("[^"]*"|\\{[^{}]*\\}|[^\\s{]+)`).exec(own);
  if (!k) throw new Error(`military ui: ${name} sets no ${key}`);
  const at = m.index + k.index;
  return text.slice(0, at) + k[1] + (raw ? value : `"${value}"`) + text.slice(at + k[0].length);
}

// Inserts `block` (whole elements, already indented) right after the name line of the container `name`: drawn first, under its other
// children. Throws when the container is missing.
export function insertFirst(text, name, block) {
  const m = nameLine(text, name);
  return text.slice(0, m.index + m[1].length) + '\n' + block.replace(/\s+$/, '') + text.slice(m.index + m[1].length);
}

// Inserts `block` (whole elements, already indented) right after the whole block of the element `name` (`name#n` for the n-th): drawn
// over that element and under the siblings that follow it. Throws when the element is missing.
export function insertAfterElement(text, name, block) {
  const m = nameLine(text, name);
  const end = ownEnd(text, m.index) + 1;
  return text.slice(0, end) + '\n' + block.replace(/\s+$/, '') + text.slice(end);
}

// The whole block of the first element named `name` (from the line that opens it to its closing brace), with its indent; null when missing.
function elementBlock(text, name, from = 0) {
  const m = new RegExp(`\\n[\\t ]*name\\s*=\\s*"${name}"`, 'g');
  m.lastIndex = from;
  const hit = m.exec(text);
  if (!hit) return null;
  const open = text.lastIndexOf('{', hit.index), lineStart = text.lastIndexOf('\n', open) + 1;
  return { start: lineStart, end: ownEnd(text, hit.index) + 1, indent: /^[\t ]*/.exec(text.slice(lineStart))[0] };
}

// Copies the element `copy` under the name `name` into the container `container`, right after its child `after`; throws when any of them
// is missing or the container already has `name`. Mends vanilla windows whose code binds a child the layout lacks.
export function copyElement(text, container, after, copy, name) {
  const box = elementBlock(text, container), src = elementBlock(text, copy);
  if (!box || !src) throw new Error(`military ui: no element ${box ? copy : container}`);
  if (new RegExp(`name\\s*=\\s*"${name}"`).test(text.slice(box.start, box.end))) throw new Error(`military ui: ${container} already has ${name}`);
  const prev = elementBlock(text, after, box.start);
  if (!prev || prev.end > box.end) throw new Error(`military ui: ${container} has no child ${after}`);
  const block = text.slice(src.start, src.end).replace(new RegExp(`(name\\s*=\\s*")${copy}"`), `$1${name}"`);
  return text.slice(0, prev.end) + '\n' + block + text.slice(prev.end);
}

// Scales the own blocks of the named top-level windows by k (the tray at 1.25, K185): every position, size and slot size (never a %% size),
// every text box's maxWidth and maxHeight, and every icon and button: its `scale` multiplied by k, or set to k where it has none. The
// engine spaces the tray's slots by their containers' sizes, so the whole tray grows with its pieces.
export function scaleWindows(text, names, k) {
  const r = v => String(Math.round(Number(v) * k));
  for (const name of names) {
    const m0 = nameLine(text, name), end = ownEnd(text, m0.index);
    let own = text.slice(m0.index, end);
    own = own.replace(/(position\s*=\s*\{\s*x\s*=\s*)(-?\d+)(\s*y\s*=\s*)(-?\d+)(?!\s*%)/g, (_, a, x, b, y) => a + r(x) + b + r(y));
    own = own.replace(/((?:slotsize|size)\s*=\s*\{\s*(?:width|x)\s*=\s*)(\d+)(?!\d|\s*%)(\s*(?:height|y)\s*=\s*)(\d+)(?!\d|\s*%)/g, (_, a, w, b, h) => a + r(w) + b + r(h));
    own = own.replace(/(\b(?:maxWidth|maxHeight)\s*=\s*)(\d+)\b/g, (_, a, v) => a + r(v));
    // icons and buttons: one block each, to the brace that closes it
    let out = '', i = 0;
    const open = /\b(iconType|buttonType|ButtonType)\s*=\s*\{/g;
    let mm;
    while ((mm = open.exec(own))) {
      let depth = 0, j = mm.index + mm[0].length - 1;
      for (; j < own.length; j++) { if (own[j] === '{') depth++; else if (own[j] === '}' && --depth === 0) break; }
      let block = own.slice(mm.index, j + 1);
      if (/\n\s*scale\s*=/.test(block)) block = block.replace(/(\n\s*scale\s*=\s*)([\d.]+)/, (_, a, s) => a + String(Math.round(Number(s) * k * 10000) / 10000));
      else block = block.replace(/(\{)[ \t]*(\r?\n)([ \t]*)/, (_, b, n, ind) => `${b}${n}${ind}scale = ${k}${n}${ind}`);
      out += own.slice(i, mm.index) + block;
      i = j + 1;
      open.lastIndex = j + 1;
    }
    own = out + own.slice(i);
    text = text.slice(0, m0.index) + own + text.slice(end);
  }
  return text;
}

export function militaryOverrides(spec = loadMilitaryUi(), chancery = loadChancery(), read = f => readFileSync(`${GAME}/${f}`, 'latin1'), court = loadCourtWindows(), economy = loadEconomyWindows()) {
  const swaps = { ...chancery.swaps, ...spec.swaps };
  for (const k of Object.keys(chancery.emblemSwaps ?? {})) delete swaps[k];
  const files = new Map(), counts = {}, wellReport = {};
  for (const [rel, o] of Object.entries(allOverrides(spec, court, economy))) {
    const r = swapSpriteNames(read(rel), swaps, o.windows);
    const n = Object.values(r.counts).reduce((a, b) => a + b, 0);
    if (n < o.min) throw new Error(`military ui: ${rel} swapped ${n} sprites, expected at least ${o.min}`);
    let text = r.text;
    for (const [name, values] of Object.entries(o.set ?? {})) for (const [k, v] of Object.entries(values)) text = setElementKey(text, name, k, v);
    for (const [name, values] of Object.entries(o.setRaw ?? {})) for (const [k, v] of Object.entries(values)) text = setElementKey(text, name, k, v, true);
    for (const [name, values] of Object.entries(o.replace ?? {})) for (const [k, v] of Object.entries(values)) text = replaceElementKey(text, name, k, v);
    for (const [name, values] of Object.entries(o.raw ?? {})) for (const [k, v] of Object.entries(values)) text = replaceElementKey(text, name, k, v, true);
    if (o.scale) text = scaleWindows(text, o.scale.windows, o.scale.k);
    for (const ins of o.insert ?? []) text = insertFirst(text, ins.container, ins.lines.join('\n'));
    for (const ins of o.insertAfter ?? []) text = insertAfterElement(text, ins.after, ins.lines.join('\n'));
    for (const c of o.copy ?? []) text = copyElement(text, c.container, c.after, c.from, c.name);
    // Placeholder texts the engine overwrites at run time are not localisation keys, and template sprites the engine replaces take the mod's
    // blank, never the engine fallback (asset check FALLBACK_HIT), as in modules/ui_research.mjs.
    for (const t of o.placeholderTexts ?? []) {
      const re = new RegExp(`(\\b(?:text|buttonText)\\s*=\\s*)"${t}"`, 'g');
      if (!re.test(text)) throw new Error(`military ui: ${rel} has no placeholder text ${t}`);
      text = text.replace(re, '$1""');
    }
    // old chrome sprites as kit pieces (the court windows' `kitSwaps`, modules/ui_court.mjs)
    if (o.kitSwaps) text = kitSwap(text, o.kitSwaps, rel);
    for (const [from, to] of Object.entries(o.templateSprites ?? {})) {
      const re = new RegExp(`"${from}"`, 'g');
      if (!re.test(text)) throw new Error(`military ui: ${rel} names no ${from}`);
      text = text.replace(re, `"${to}"`);
    }
    text = applyLayout(text, o);
    // ink text on light plates draws in the ink form of its face (lib/ink_faces.mjs; long-run fault L5)
    text = inkFaces(text);
    // a scrolling container over a kit well takes the plate-and-inset form, so its slider stands inside the well's rim (modules/ui_kit.mjs wellScroll)
    const wells = wellScroll(text);
    text = wells.text;
    if (wells.converted.length || wells.skipped.length) wellReport[rel] = { converted: wells.converted, skipped: wells.skipped };
    files.set(rel, HEAD(rel) + text);
    counts[rel] = r.counts;
  }
  return { files, counts, wells: wellReport };
}

// Window pictures (data/ui/military_ui.json `pictures`): a generated picture fitted to a vanilla slot by slicing and resizing only. The source
// keeps its left part (`keep`, the picture) and its right edge (`tail`, the hem) and repeats the plain cloth between them (`fill`) until the
// whole has the slot's aspect, then is resized to the slot; a picture with no `fill` is only resized. Every picture is drawn opaque (the
// generator's alpha is dropped: some candidates come back with a translucent vellum). Nothing is painted. Each picture is a sprite of interface/zin_windows.gfx, drawn by
// the override that swaps the vanilla sprite for it.
export async function windowPicture(bytes, p) {
  const [W, H] = p.size;
  // A picture already at the slot's aspect is only resized.
  if (!p.fill) return dds(fromRaw((await sharp(bytes).removeAlpha().resize(W, H, { fit: 'fill', kernel: 'lanczos3' }).ensureAlpha().raw().toBuffer({ resolveWithObject: true })).data, W, H));
  const meta = await sharp(bytes).metadata(), h = meta.height, need = Math.round(h * W / H);
  const part = ([a, b]) => sharp(bytes).extract({ left: a, top: 0, width: b - a, height: h }).png().toBuffer();
  const keep = await part(p.keep), fill = await part(p.fill), tail = await part(p.tail);
  const fillW = p.fill[1] - p.fill[0], room = need - (p.keep[1] - p.keep[0]) - (p.tail[1] - p.tail[0]);
  if (room < 0) throw new Error(`military ui: ${p.sprite} keeps more than the slot's width`);
  const parts = [{ input: keep, left: 0, top: 0 }];
  for (let x = 0; x < room; x += fillW) parts.push({ input: x + fillW > room ? await sharp(fill).extract({ left: 0, top: 0, width: room - x, height: h }).png().toBuffer() : fill, left: p.keep[1] - p.keep[0] + x, top: 0 });
  parts.push({ input: tail, left: need - (p.tail[1] - p.tail[0]), top: 0 });
  const wide = await sharp({ create: { width: need, height: h, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 1 } } }).composite(parts).png().toBuffer();
  const { data } = await sharp(wide).resize(W, H, { fit: 'fill', kernel: 'lanczos3' }).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  return dds(fromRaw(data, W, H));
}

// A window's own two-sided progress bar (data/ui/military_ui.json `bars`): the base game's bar sprite carries its size in its .gfx (the land
// battle's GFX_landcombat_progress is 179 x 14), so a bar drawn wider in a rebuilt window is a sprite of its own over the same two shipped
// textures and effect, as interface/landcombat.gfx defines it.
const barGfx = b => `\tprogressbartype = {\n\t\tname = "${b.sprite}"\n\t\tcolor = { 1.0 1.0 1.0 }\n\t\tcolortwo = { 1.0 1.0 1.0 }\n\t\ttextureFile1 = "${b.textureFile1}"\n\t\ttextureFile2 = "${b.textureFile2}"\n\t\tsize = { x = ${b.size[0]} y = ${b.size[1]} }\n\t\teffectFile = "${b.effectFile}"${b.horizontal ? '\n\t\thorizontal = yes' : ''}\n\t}`;
const pictureGfx = (pictures, bars = []) => `# interface/zin_windows.gfx: generated by the ZIN content builder (modules/ui_military.mjs). Window pictures fitted from generated art, and the windows' own progress bars.\nspriteTypes = {\n${[...bars.map(barGfx), ...pictures.map(p => `\tspriteType = {\n\t\tname = "${p.sprite}"\n\t\ttexturefile = "${p.texture}"\n\t}`)].join('\n')}\n}\n`;

export async function buildMilitaryUi(staged, { spec = loadMilitaryUi(), read, rawPath = rawFile } = {}) {
  const { files, counts } = militaryOverrides(spec, loadChancery(), read);
  for (const [rel, text] of files) staged.add(rel, Buffer.from(text, 'latin1'));
  // the windows' own texts (data/ui/military_ui.json `loc`): the leader selections' titles, which the base game gives all one key
  if (Object.keys(spec.loc ?? {}).length) staged.loc('zin_military_windows', spec.loc);
  const economy = loadEconomyWindows();
  if (Object.keys(economy.loc ?? {}).length) staged.loc('zin_economy_windows', economy.loc);
  // Keys the installed game defines that only these windows show (the overviews' theatre and wing counts): localisation/replace, so they win.
  if (Object.keys(economy.replaceLoc ?? {}).length) staged.add(replaceFile('economy_windows'), yml(economy.replaceLoc));
  const pictures = spec.pictures ?? [], manifest = [];
  for (const p of pictures) {
    const bytes = readFileSync(rawPath(p.art));
    const sha = createHash('sha256').update(bytes).digest('hex');
    if (sha !== p.sha256) throw new Error(`military ui: ${p.art} is not the accepted picture (sha256 ${sha})`);
    const data = await windowPicture(bytes, p);
    staged.add(p.texture, data);
    const ops = p.fill ? [`keep x ${p.keep[0]} to ${p.keep[1]}`, `repeat x ${p.fill[0]} to ${p.fill[1]} to the slot's aspect`, `keep x ${p.tail[0]} to ${p.tail[1]}`, `lanczos3 ${p.size[0]}x${p.size[1]}`] : [`lanczos3 ${p.size[0]}x${p.size[1]}`];
    manifest.push({ out: p.texture, sprite: p.sprite, source: `art/source/${p.art}`, sourceSha256: sha, ops, size: p.size, sha256: createHash('sha256').update(data).digest('hex') });
  }
  const bars = spec.bars ?? [];
  if (pictures.length || bars.length) staged.text('interface/zin_windows.gfx', pictureGfx(pictures, bars));
  if (pictures.length) {
    staged.add('art/source/windows_manifest.json', Buffer.from(JSON.stringify({ generator: 'tools/content/modules/ui_military.mjs', files: manifest.sort((a, b) => a.out.localeCompare(b.out, 'en')) }, null, 1) + '\n'));
  }
  return { overrides: [...files.keys()], swapCounts: counts, counts: { overrides: files.size, pictures: pictures.length } };
}
