// The court lane's script-side changes for its windows (interface round 3; docs/plans/interface_r3/court_windows.md).
//
//   ideaTagsOverride(spec, read)  -> the text of common/idea_tags/00_idea.txt
//   courtLoc(spec)                -> the court windows' own English labels
//   courtGfx(art)                 -> interface/zin_court.gfx: the court's own sprites
//   buildCourtArt(staged)         -> the court's art pieces cut from their sheets (data/ui/court_art.json), with their manifest, and the
//                                    accepted sources it retired (`kept`), staged as they are
//   kitSwap(text, swaps, where)   -> a court .gui with its old chrome sprites drawn as kit pieces (court_windows.json `kitSwaps`)
//
// Idea categories (data/ui/court_windows.json `ideaTags`; the lead's decision of 15 November 2026): ZIN defines no designer or concern
// ideas, so the base game's research_production category would show only empty base-game slots in Crown and Council. The override is the
// installed file with each listed category's ledger set to hidden and each listed slot line moved to another category (the theorist seat,
// which ZIN's chiefs fill, joins government). Every other line is the installed file's. Reversible: drop the entry and the vanilla file
// loads again (data/vanilla/dispositions.json row common/idea_tags/00_idea.txt).
import { readFileSync, readdirSync } from 'node:fs';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { GAME, ZIN, rawFile } from '../lib/paths.mjs';
import { ddsA8R8G8B8Mips } from '../lib/map_raster.mjs';
import { sizedKitSprite } from './ui_layout.mjs';

const sha256 = b => createHash('sha256').update(b).digest('hex');

const COURT_WINDOWS_FILE = fileURLToPath(new URL('../data/ui/court_windows.json', import.meta.url));
const loadCourtWindows = () => JSON.parse(readFileSync(COURT_WINDOWS_FILE, 'utf8'));

export const IDEA_TAGS_FILE = 'common/idea_tags/00_idea.txt';

// The court windows' own sprites (interface/zin_court.gfx), each drawn from a texture the mod ships: the Crown and Council pie at the
// size its ideology panel gives it (the base game's GFX_political_chart is 27 px in radius), and the engine-filled focus progress bar
// laid from the window kit's bar ground and fill (data/ui/kit.json bar_ground, bar_fill; the base game's bar is 6 px of vanilla art).
export const COURT_GFX = 'interface/zin_court.gfx';
export const COURT_PIE_RADIUS = 42;
export const COURT_PROGRESS = { width: 176, height: 12 };
export const COURT_RESEARCH_PROGRESS = { width: 348, height: 12 };
// The tabs the engine drives (Study's research and circles tabs) are the kit's tab_engine texture as a plain two-frame sprite, the way the
// base game's GFX_tab_large is defined: the nine-slice with frames showed the selected frame on both tabs in the thirteenth build.
const progress = (name, { width, height }) => `	progressbartype = {
		name = "${name}"
		color = { 1.0 1.0 1.0 }
		colortwo = { 1.0 1.0 1.0 }
		textureFile1 = "gfx/interface/zin/kit/bar_fill.dds"
		textureFile2 = "gfx/interface/zin/kit/bar_ground.dds"
		size = { x = ${width} y = ${height} }
		effectFile = "gfx/FX/progress_startend.lua"
		horizontal = yes
	}`;
// The court's art (data/ui/court_art.json): pieces cut from the accepted sheets of art/source/ui/court/ by crop and resize only.
export const COURT_ART_FILE = fileURLToPath(new URL('../data/ui/court_art.json', import.meta.url));
export const loadCourtArt = () => JSON.parse(readFileSync(COURT_ART_FILE, 'utf8'));
const builtPieces = (art = loadCourtArt()) => art.pieces.filter(p => !p.pending);
// A piece with `texture` draws another piece's texture (two engine states that look alike share one file, never a byte copy).
const pieceTexture = (art, p) => `${art.dir}/${p.texture ?? p.key}.dds`;
const pieceGfx = (art, p) => p.kind === 'cornered'
  ? `	corneredTileSpriteType = {\n\t\tname = "${p.sprite}"\n\t\tsize = { x = ${p.draw[0]} y = ${p.draw[1]} }\n\t\ttexturefile = "${pieceTexture(art, p)}"\n\t\tborderSize = { x = ${p.border[0]} y = ${p.border[1]} }\n\t\ttilingCenter = no\n\t}`
  : `	spriteType = {\n\t\tname = "${p.sprite}"\n\t\ttexturefile = "${pieceTexture(art, p)}"${p.boxes ? `\n\t\tnoOfFrames = ${p.boxes.length}` : ''}${p.effect ? `\n\t\teffectFile = "${p.effect}"` : ''}\n\t}`;

// A frame of a `strip` piece: its box of the sheet laid out at w x h by its nine regions (the corners resized from `srcBorder` to `border`,
// the edges and the middle stretched between them), as a nine-slice draws it, so a short tab keeps its carved ends. The engine picks no
// frame of a nine-slice (the kit lane, df5614913), so a tab the engine switches is a plain strip of frames at its own size.
async function nineRegions(bytes, box, [sx, sy], [bx, by], w, h) {
  const xs = [[0, sx, 0, bx], [sx, box.width - sx, bx, w - bx], [box.width - sx, box.width, w - bx, w]];
  const ys = [[0, sy, 0, by], [sy, box.height - sy, by, h - by], [box.height - sy, box.height, h - by, h]];
  const out = Buffer.alloc(w * h * 4), parts = [];
  for (const [y0, y1, dy0, dy1] of ys) for (const [x0, x1, dx0, dx1] of xs) parts.push((async () => {
    const pw = dx1 - dx0, ph = dy1 - dy0;
    const px = await sharp(bytes).extract({ left: box.left + x0, top: box.top + y0, width: x1 - x0, height: y1 - y0 }).ensureAlpha().resize(pw, ph, { fit: 'fill', kernel: 'lanczos3' }).raw().toBuffer();
    for (let y = 0; y < ph; y++) px.copy(out, ((dy0 + y) * w + dx0) * 4, y * pw * 4, (y + 1) * pw * 4);
  })());
  await Promise.all(parts);
  return out;
}
export const courtGfx = (art = loadCourtArt()) => `# ${COURT_GFX}: generated by the ZIN content builder (modules/ui_court.mjs). The court windows' own sprites.
spriteTypes = {
	spriteType = {
		name = "GFX_zin_court_tab"
		texturefile = "gfx/interface/zin/kit/tab_engine.dds"
		noOfFrames = 2
	}
${progress('GFX_zin_court_research_progress', COURT_RESEARCH_PROGRESS)}
	pieChartType = {
		name = "GFX_zin_court_political_chart"
		size = ${COURT_PIE_RADIUS}
	}
${progress('GFX_zin_court_goal_progress', COURT_PROGRESS)}
${builtPieces(art).map(p => pieceGfx(art, p)).join('\n')}
}
`;

// Cuts every built piece of data/ui/court_art.json from its sheet (crop, resize; `contain` keeps the aspect inside the size with
// transparency around it), writes it as an uncompressed DDS, stages the sheets it read and one manifest line per texture.
export async function buildCourtArt(staged, { art = loadCourtArt(), file = rawFile } = {}) {
  const lines = [], sheets = new Map();
  for (const p of builtPieces(art)) {
    if (p.texture) {
      if (!art.pieces.some(x => x.key === p.texture && !x.texture && !x.pending)) throw new Error(`court art: ${p.key} draws ${p.texture}, which is no built piece`);
      continue;
    }
    const bytes = sheets.get(p.file) ?? readFileSync(file(p.file));
    if (!p.sheetStagedBy) sheets.set(p.file, bytes);
    const [w, h] = p.size, b = p.box;
    if (p.boxes) {
      const n = p.boxes.length, strip = Buffer.alloc(w * n * h * 4);
      for (const [k, box] of p.boxes.entries()) {
        const px = await nineRegions(bytes, box, p.srcBorder, p.border, w, h);
        for (let y = 0; y < h; y++) px.copy(strip, (y * w * n + k * w) * 4, y * w * 4, (y + 1) * w * 4);
      }
      const tex = pieceTexture(art, p), dds = ddsA8R8G8B8Mips(strip, w * n, h);
      staged.add(tex, dds);
      lines.push({ out: tex, sprite: p.sprite, source: `art/source/${p.file}`, sourceSha256: sha256(bytes), ops: [...p.boxes.map((x, k) => `frame ${k + 1}: crop ${x.left},${x.top} ${x.width} x ${x.height}`), `each laid out at ${w} x ${h} by its nine regions (corners ${p.srcBorder.join(' x ')} resized to ${p.border.join(' x ')}, edges and middle stretched; lanczos3)`, `dds A8R8G8B8, ${n} frames, no mipmaps`], sha256: sha256(dds) });
      continue;
    }
    const { data } = await sharp(bytes).extract(b).ensureAlpha().resize(w, h, { fit: p.fit === 'contain' ? 'contain' : 'fill', kernel: 'lanczos3', background: { r: 0, g: 0, b: 0, alpha: 0 } }).raw().toBuffer({ resolveWithObject: true });
    const tex = pieceTexture(art, p), dds = ddsA8R8G8B8Mips(data, w, h);
    staged.add(tex, dds);
    lines.push({ out: tex, sprite: p.sprite, source: `art/source/${p.file}`, sourceSha256: sha256(bytes), ops: [`crop ${b.left},${b.top} ${b.width} x ${b.height}`, `resize ${w} x ${h} (${p.fit === 'contain' ? 'aspect kept, transparent around' : 'stretched'}; lanczos3)`, 'dds A8R8G8B8, no mipmaps', ...(p.kind === 'cornered' ? [`a nine-slice: border ${p.border.join(' x ')}, drawn at ${p.draw.join(' x ')}`] : [])], sha256: sha256(dds) });
  }
  // Accepted sources the court retired from the build (`kept`) stay in art/source: staged as they are, nothing cut from them.
  for (const k of art.kept ?? []) {
    const bytes = readFileSync(file(k.file));
    if (sha256(bytes) !== k.sha256) throw new Error(`court art: kept source ${k.file} is ${sha256(bytes).slice(0, 12)}, data/ui/court_art.json records ${k.sha256.slice(0, 12)}`);
    sheets.set(k.file, bytes);
  }
  for (const [rel, bytes] of sheets) staged.add(`art/source/${rel}`, bytes);
  if (lines.length) staged.add(art.manifest, Buffer.from(JSON.stringify({ generator: 'tools/content/modules/ui_court.mjs', files: lines.sort((a, c) => a.out.localeCompare(c.out, 'en')) }, null, 1) + '\n'));
  return { textures: lines.length };
}

// Old chrome sprites drawn as kit pieces (data/ui/court_windows.json `kitSwaps` per file; the court lane's table of
// docs/plans/interface_r3/kit_names.md). A swap is { piece, size } (the kit piece and the old sprite's frame size) or { sprite, size } (a court
// strip of data/ui/court_art.json cut at that size, for a ground whose frame the engine switches). Every element that names the old sprite:
//   - a button draws the piece as its quadTextureSprite, at its own size or, without one, at the old sprite's (modules/ui_layout.mjs
//     sizeKitPieces then sizes the nine-slice to the button);
//   - a container's background draws the piece (sizeKitPieces sizes it to a container of numeric size);
//   - any other element (an icon takes no size) draws the piece's sized ground copy at the old sprite's size (ui_layout.mjs sizedKitSprite);
//   - a piece of exact size (check, close, slot) is drawn as it is.
// A swap no element names any more stops the build, so the data never outlives the base game file.
const KIT_PIECES = JSON.parse(readFileSync(new URL('../data/ui/kit.json', import.meta.url), 'utf8')).pieces;
const enclosing = (text, at) => {
  let open = -1;
  for (let i = at, d = 0; i >= 0; i--) { if (text[i] === '}') d++; else if (text[i] === '{' && d-- === 0) { open = i; break; } }
  let close = open;
  for (let d = 0; close < text.length; close++) { if (text[close] === '{') d++; else if (text[close] === '}' && --d === 0) break; }
  const type = (/([A-Za-z]+)\s*=\s*$/.exec(text.slice(Math.max(0, open - 60), open))?.[1] ?? '?').toLowerCase();
  return { type, block: text.slice(open, close + 1) };
};
export function kitSwap(text, swaps, where = '') {
  for (const [old, s] of Object.entries(swaps ?? {})) {
    // quoted or bare: the base game writes some sprite names without quotes (peaceconferencewindow.gui's GFX_icon_button_46x46)
    const hits = [...text.matchAll(new RegExp(`\\b(quadTextureSprite|spriteType)(\\s*=\\s*)"?${old}"?(?![A-Za-z0-9_])`, 'g'))];
    if (!hits.length) throw new Error(`court kit swaps: ${where} names no ${old}`);
    const piece = s.piece && KIT_PIECES.find(p => p.key === s.piece);
    if (s.piece && !piece) throw new Error(`court kit swaps: no kit piece ${s.piece}`);
    if ((!piece || piece.kind === 'cornered') && !(Array.isArray(s.size) && s.size.length === 2)) throw new Error(`court kit swaps: ${old} needs its size`);
    for (const m of hits.reverse()) {
      const { type, block } = enclosing(text, m.index), [w, h] = s.size ?? [];
      const sized = /\bsize\s*=\s*\{\s*(?:x|width)\s*=\s*\d+\s+(?:y|height)\s*=\s*\d+\s*\}/.test(block);
      const indent = /\n([\t ]*)[^\n]*$/.exec(text.slice(0, m.index))?.[1] ?? '\t';
      let key = m[1], name, add = '';
      if (s.sprite) { name = s.sprite; if (type === 'buttontype' && !sized) add = `\n${indent}size = { x = ${w} y = ${h} }`; }
      else if (piece.kind !== 'cornered') name = piece.sprite;
      else if (type === 'buttontype') { key = 'quadTextureSprite'; name = piece.sprite; if (!sized) add = `\n${indent}size = { x = ${w} y = ${h} }`; }
      else if (type === 'background') { key = 'quadTextureSprite'; name = piece.sprite; }
      else name = sizedKitSprite(piece.key, w, h, { ground: true });
      text = text.slice(0, m.index) + `${key}${m[2]}"${name}"${add}` + text.slice(m.index + m[0].length);
    }
  }
  return text;
}

// The court windows' own labels (data/ui/court_windows.json `loc`), staged as English localisation by modules/ui_chancery.mjs.
export const courtLoc = (spec = loadCourtWindows()) => ({ ...(spec.loc?.entries ?? {}) });

// The whole block of the top-level category `name` inside idea_categories (from its name to its closing brace).
function categoryBlock(text, name) {
  const m = new RegExp(`\\n(\\t)${name}\\s*=\\s*\\{`).exec(text);
  if (!m) throw new Error(`idea tags: no category ${name}`);
  let depth = 0;
  for (let i = m.index + m[0].length - 1; i < text.length; i++) {
    if (text[i] === '{') depth++;
    else if (text[i] === '}' && --depth === 0) return { start: m.index, end: i + 1 };
  }
  throw new Error(`idea tags: category ${name} is not closed`);
}

export function ideaTagsOverride(spec = loadCourtWindows().ideaTags, read = f => readFileSync(`${GAME}/${f}`, 'latin1')) {
  let text = read(IDEA_TAGS_FILE);
  for (const mv of spec.move ?? []) {
    const from = categoryBlock(text, mv.from), body = text.slice(from.start, from.end);
    const line = new RegExp(`\\n\\t\\t${mv.line.replace(/ /g, '\\s*')}\\s*(?=\\n)`).exec(body);
    if (!line) throw new Error(`idea tags: ${mv.from} has no line ${mv.line}`);
    text = text.slice(0, from.start) + body.slice(0, line.index) + body.slice(line.index + line[0].length) + text.slice(from.end);
    const to = categoryBlock(text, mv.to), tbody = text.slice(to.start, to.end);
    const last = [...tbody.matchAll(/\n\t\t(?:character_)?slot\s*=\s*\w+/g)].pop();
    if (!last) throw new Error(`idea tags: ${mv.to} has no slot line`);
    const at = to.start + last.index + last[0].length;
    text = text.slice(0, at) + `\n\t\t${mv.line}` + text.slice(at);
  }
  for (const name of spec.hide ?? []) {
    const b = categoryBlock(text, name), body = text.slice(b.start, b.end);
    if (!/\n\t\tledger\s*=\s*\w+/.test(body)) throw new Error(`idea tags: ${name} sets no ledger`);
    // The ledger only hides the category from the statistics ledgers: Crown and Council still listed research_production in the fourteenth
    // build. `hidden = yes` is how the installed file keeps hidden_ideas out of the window.
    const hidden = /\n\t\thidden\s*=\s*yes/.test(body) ? body : body.replace(/^(\n\t\w+\s*=\s*\{)/, '$1\n\t\thidden = yes');
    text = text.slice(0, b.start) + hidden.replace(/(\n\t\tledger\s*=\s*)\w+/, '$1hidden') + text.slice(b.end);
  }
  return `# ${IDEA_TAGS_FILE}: generated by the ZIN content builder (modules/ui_court.mjs) from the installed file. ${spec.reason}\n` + text;
}

// Law slots in Crown and Council: the capture of 4 December 2026 (build 6eb06749b) showed the base game's law pictures on ZIN's laws,
// which write picture = zin_round_*. Those are the pictures of GFX_idea_<law key>, so the engine's law slot is taken to draw by key
// (not yet confirmed in game). Each law's round picture therefore also lies on that sprite's texture: the base game's file is shadowed,
// and a key the base game has no sprite for gets one.
export const LAW_SLOT_GFX = 'interface/zin_law_slots.gfx';
export function lawPictures(text) {
  const out = [];
  let key = null;
  for (const line of text.replaceAll('\r', '').split('\n')) {
    const open = /^\t\t([A-Za-z0-9_]+) = \{$/.exec(line), pic = /^\t\t\tpicture = zin_round_([a-z0-9_]+)$/.exec(line);
    if (open) key = open[1];
    else if (pic && key) out.push([key, pic[1]]);
  }
  return out;
}
export function vanillaSpriteTextures(dir = `${GAME}/interface`) {
  const map = new Map();
  for (const f of readdirSync(dir).filter(n => n.endsWith('.gfx')).sort()) {
    for (const m of readFileSync(`${dir}/${f}`, 'latin1').matchAll(/name\s*=\s*"(GFX_idea_[A-Za-z0-9_]+)"\s*texturefile\s*=\s*"([^"]+)"/gi)) map.set(m[1], m[2].replace(/\/+/g, '/'));
  }
  return map;
}
export async function lawSlotPictures(staged, { root = ZIN, vanilla = vanillaSpriteTextures() } = {}) {
  const read = async rel => staged.files.get(rel) ?? await readFile(path.join(root, rel));
  const added = [];
  let shadowed = 0;
  for (const [key, pic] of lawPictures((await read('common/ideas/00_zin_laws.txt')).toString('utf8'))) {
    const rel = `gfx/interface/zin/round/${pic}.dds`, name = `GFX_idea_${key}`, base = vanilla.get(name);
    if (base) { staged.files.set(base, await read(rel)); shadowed++; }
    else added.push(`\tspriteType = {\n\t\tname = "${name}"\n\t\ttexturefile = "${rel}"\n\t}\n`);
  }
  if (added.length) staged.files.set(LAW_SLOT_GFX, Buffer.from(`# Generated by the ZIN content builder (modules/ui_court.mjs): law slot pictures by law key.\nspriteTypes = {\n${added.join('')}}\n`, 'utf8'));
  // The same capture showed the base game's tank, ship, aircraft and materiel seats in the group ZIN hides: those draw ZIN's advisor seat.
  const seat = await read(SEAT_TEXTURE);
  for (const k of ['tank', 'naval', 'aircraft', 'materiel']) staged.files.set(`gfx/interface/idea_slot_${k}_manufacturer.dds`, seat);
  return { shadowed, added: added.length };
}
export const SEAT_TEXTURE = 'gfx/interface/officer_corp/select_advisor.dds';
