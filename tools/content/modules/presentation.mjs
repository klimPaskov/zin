// Presentation art → game files: loading screens and their thumbnails, the main-menu backgrounds, the loading-screen
// chrome, the ZIN emblem and bookmark picture, the loading tips, the catalog focus and idea icons and the catalog
// event and news pictures. Every picture is image-generated (owner rule, 2026-10-17); this module only finds, crops,
// keys, resizes and converts what the image model produced. No vanilla pixel is read or shipped: the installed game
// is read only for its loading-tip count.
//
// Specs: docs/specs/08_art_and_assets/02_loading_screens_and_quotes.md, 07_interface/03_main_menu_and_frontend.md,
// 05_focus_trees/02_icon_catalog.md, 08_art_and_assets/01_art_pipeline.md and 03_full_asset_inventory.md (families A,
// E, F), integration decisions A1-A7. Only sources with an accepted review line in provenance.jsonl are used; the one
// exception is load_24, accepted with a crop by integration decision A5 for exactly the reviewed bytes.
import { existsSync } from 'node:fs';
import { readFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { ART, GAME, ZIN, rawFile, provenanceFile } from '../lib/paths.mjs';
import { findRegionsAdaptive } from '../lib/sheets.mjs';
import { fromRaw, dds } from '../lib/raster.mjs';
import { ddsDxt1 } from '../lib/map_raster.mjs';
// The mattes and fits live in lib/fit.mjs (spec 02); they are re-exported so existing imports keep working.
import { boxDownscale, keyMatte, alphaBox, stripWindow, stripRgba, medallionMask } from '../lib/fit.mjs';
// Shaped emblems (docs/design/validation/gfx_standard.md): the alpha is the emblem's own outline, for sheets whose cell map says "matte": "emblem".
import { readEmblemSheet, emblemRegions, emblemCell, fitEmblem } from '../lib/emblem.mjs';
// Catalog focus badges (K195): an accepted badge replaces the emblem as a key's focus icon; its idea and round pictures keep the emblem.
import { loadCatalogBadges, checkCatalogBadges, catalogBadgeKeys, catalogBadgeRaw, cutCatalogBadges } from '../lib/catalog_badges.mjs';
export { boxDownscale, keyMatte };

export const CELLS_COPY = fileURLToPath(new URL('../data/presentation-cells.json', import.meta.url));
// Single catalog icons redrawn on their own (canon-art fixes, docs/plans/canon_art_fixes/plan.md): key -> source under art/source/.
// An accepted override replaces that key's sheet cell; an override without an accepted review line leaves the sheet cell in place.
export const ICON_OVERRIDES_FILE = fileURLToPath(new URL('../data/icon_overrides.json', import.meta.url));
export const BRANDING_FILE = fileURLToPath(new URL('../data/branding.json', import.meta.url));
export const TIPS_FILE = fileURLToPath(new URL('../data/loading_tips.json', import.meta.url));

// ------------------------------------------------------------------------------------------------ fixed values
export const LOADING_COUNT = 24;                                     // the founding set of spec 02 §5, load_1 to load_24
// Owner decision K105: lore, famous events and creatures, load_25 to load_48, and two red-necromancer scenes for K107,
// load_49 and load_50, the owner's two Aurevan scenes, load_51 and load_52 (load_53 dropped), and the Wall of Aenor, load_54
// (plan docs/plans/loading_screens_k105/plan.md).
// A K105 screen ships once its source has an accepted review line; until then it is listed as pending, not warned about.
export const K105_LOADING = { first: 25, last: 54 };
export const MENU_KEYS = ['parim', 'strait', 'wall'];               // A5; the first is the default background
export const BACKDROP_KEY = 'backdrop';                  // R-90: a fourth background, not the default
export const LOADING = { w: 1920, h: 1440, thumbW: 192, thumbH: 144 };
export const THUMB_DIR = 'gfx/interface/zin/loadingscreens';          // A5: thumbnails outside the loading folder
export const FOCUS = { w: 100, h: 88, pad: 3 };
// The idea icon fills the base game's idea slot, 65 x 67 (the lead's ruling 7 of 22 November 2026, docs/plans/ui_fixes/README.md section 6).
// Medallion sheets: a 65 : 67 rectangle inside the enamel field, of the same area and diagonal as A3's square, so it stays inside the round
// field; emblem sheets: the emblem, padded.
export const IDEA = { w: 65, h: 67, field: 0.64, pad: 2 };
// K156: round cuts of catalog medallions for the simply framed families (laws), shipped only for the keys they use.
export const ROUND = { w: 64, h: 64, pad: 1, dir: 'gfx/interface/zin/round', sprite: k => `GFX_idea_zin_round_${k}` };
export const LAW_PICTURES_FILE = fileURLToPath(new URL('../data/law_pictures.json', import.meta.url));
// The event picture at twice the base game's size, in its own 1.19 proportion (the event window, layout C: data/ui/event_window_c.json),
// stored as DXT1: opaque, 4 bits a texel, half the memory of the old 210 x 176 uncompressed cut at four times the area.
export const EVENT = { w: 420, h: 352 };
export const NEWS = { w: 397, h: 153 };
export const BOOKMARK = { w: 180, h: 104, sprite: 'GFX_zin_bookmark_fourth_age', file: 'gfx/interface/bookmarks/zin_fourth_age.dds' };
export const EMBLEM = { w: 448, h: 175, pad: 4, file: 'gfx/interface/logo_game.dds' };
// Loading-screen chrome under the exact vanilla names and case (vanilla interface/load_screen.gfx); sizes measured
// from the installed files.
export const CHROME = [
  { id: 'loading-tipband', raw: 'ui/loading-tipband.png', file: 'gfx/interface/Loadingscreen_loadingtip.dds', w: 1400, h: 148 },
  { id: 'loading-statusband', raw: 'ui/loading-statusband.png', file: 'gfx/interface/Loadingscreen_loadingstatus.dds', w: 1400, h: 92 },
  { id: 'loading-progress-track', raw: 'ui/loading-progress-track.png', file: 'gfx/interface/LoadingScreen_Progress_1.dds', w: 934, h: 40, pair: 'progress' },
  { id: 'loading-progress-fill', raw: 'ui/loading-progress-fill.png', file: 'gfx/interface/LoadingScreen_Progress_2.dds', w: 934, h: 40, pair: 'progress' },
];
export const FALLBACK_ICON = 'generic';                // the compiler's missing-icon fallback key
export const FALLBACK_PICTURE = 'generic_court';       // the fallback picture key
// Per-file review decisions that change how an accepted source is shipped, keyed by source and bound to its exact bytes.
// Empty since 1 November 2026: decision A5's crop of load_24 covered astra bytes; the luna load_24 is accepted uncropped.
export const DECISIONS = {};
export const SPRITE = {
  focus: k => `GFX_focus_zin_${k}`, idea: k => `GFX_idea_zin_${k}`, evt: k => `GFX_zin_evt_${k}`, news: k => `GFX_zin_news_${k}`,
};

// ------------------------------------------------------------------------------------------------ text checks
// Windows-1252: ASCII, Latin-1 printable and the 27 characters of 0x80-0x9F.
const CP1252_EXTRA = new Set([...'€‚ƒ„…†‡ˆ‰Š‹ŒŽ‘’“”•–—˜™š›œžŸ']);
export const isCp1252 = s => [...s].every(c => { const n = c.codePointAt(0); return n === 9 || n === 10 || (n >= 0x20 && n <= 0x7e) || (n >= 0xa0 && n <= 0xff) || CP1252_EXTRA.has(c); });
// Loading text is shown before any save exists, so no flag can gate it (loading spec §7 check 6, no whitelist), plus
// the superseded names and modern words (check 7, names-and-terms spec).
export const FORBIDDEN = [
  [/\bAfrit/i, 'gated: Afrit'], [/Hidden Council/i, 'gated: Hidden Council'], [/\bEinar/i, 'gated: Einar'], [/\bEin\b/, 'gated: Ein'],
  [/Man from the Ice/i, 'gated: the Man from the Ice'], [/\bsleep(er|ers)\b/i, 'gated: sleeper'], [/\bNecklace\b/i, 'gated: Necklace'],
  [/\bSevrin\b/i, 'gated: the thief'], [/Ring of Doors|Crown of Witnesses|Bracelet of the First Seal/i, 'gated: lesser artifact'],
  // Glernaen is a public god (the first month bears his name, decision K28); only his bond with Glo is gated.
  [/\bRoka\b/i, 'gated: Roka'], [/^(?=.*\bGlernaen\b)(?=.*\bGlo\b)/is, 'gated: Glernaen with Glo'], [/King of Demons/i, 'gated: King of Demons'],
  [/^(?=.*\bheart\b)(?=.*\b(Glo|Horos)\b)/is, 'gated: heart with Glo or Horos'], [/^(?=.*\bdemons?\b)(?=.*\bDeliverer\b)/is, 'gated: demon with Deliverer'],
  [/\b(Muzerar|Ozelkak|Tarkia|Qadurum|Rhabtarkia|Barzoth|Gromatrak|Tromahrim|Margorodai|Halgohavnai|Heulufaenn|Heulfaenn|Faenn-Cheulu|Heulofaennos|Tawrhalwe)\b/, 'gated: a fallen realm\'s own name'],
  [/Einendil|Edvoid|\bKlinti\b|\bGorbat\b|Sovereign Spirit/i, 'superseded name'], [/\bRush\b/, 'superseded name: Rush'],
  [/\bfactor(y|ies)\b|\brifles?\b|\bdemocra(cy|tic)\b|\b193\d\b|\bgunpowder\b|\bfirearms?\b|\btanks?\b/i, 'modern word'],
];
export const forbiddenIn = text => FORBIDDEN.filter(([re]) => re.test(text)).map(([, why]) => why);

// Loading spec §7: keys 0..N-1 in order without gaps, quotes 0-149, tips 150-189, quotes again from 190 (the fallen realms, K64), lengths,
// characters, secrecy.
export function checkTips(rows, vanillaCount = 163) {
  const problems = [];
  if (rows.length < vanillaCount) problems.push(`${rows.length} tips, fewer than the ${vanillaCount} vanilla tips`);
  rows.forEach((r, i) => {
    const where = `tip ${i} (${r.key})`;
    if (r.key !== `LOADING_TIP_${i}`) problems.push(`${where}: key out of order, expected LOADING_TIP_${i}`);
    const kind = i < 150 || i >= 190 ? 'quote' : 'tip';
    if (r.kind !== kind) problems.push(`${where}: kind ${r.kind}, expected ${kind}`);
    if (!r.text?.trim()) problems.push(`${where}: empty text`);
    if (kind === 'quote' && !r.attribution?.trim()) problems.push(`${where}: no attribution`);
    const s = tipString(r);
    if (r.text.length >= 220) problems.push(`${where}: text ${r.text.length} characters (limit 219)`);
    if (s.length >= 300) problems.push(`${where}: string ${s.length} characters (limit 299)`);
    for (const part of [r.text, r.attribution ?? '']) {
      if (!isCp1252(part)) problems.push(`${where}: character outside Windows-1252`);
      if (/["$[\]§]/.test(part)) problems.push(`${where}: forbidden character (" $ [ ] or §)`);
      for (const why of forbiddenIn(part)) problems.push(`${where}: ${why}`);
    }
  });
  return problems;
}
// The installed game ships its tips with no colour code at all (its tips 150..162 are quotes). The label of a counsel tip is ZIN's own and
// draws in the highlight code Y, which the loading tip face defines as the yellow 238 201 35 (installed interface/load_screen_font.gfx; ZIN
// does not redefine it) on the band's near-black (owner answer 230: "counsel: should be yellow"; presentation.test.mjs measures the
// contrast). The text scan's X9 sets that one leading label span aside (checks/text_scan.mjs tipLabelAside), so the rest of the string
// still has to carry the installed colour signature.
export const TIP_LABEL = 'Counsel:';
export const tipString = r => r.kind === 'quote' ? `${r.text}\\n- ${r.attribution}` : `§Y${TIP_LABEL}§! ${r.text}`;

// Localisation in the replace folder: UTF-8 with BOM, l_english, keys in data order (never re-sorted).
function ymlOrdered(pairs) {
  const body = pairs.map(([k, v]) => ` ${k}:0 "${String(v).replace(/"/g, '\\"')}"`).join('\n');
  return Buffer.concat([Buffer.from([0xef, 0xbb, 0xbf]), Buffer.from(`l_english:\n${body}\n`, 'utf8')]);
}

async function vanillaTipCount() {
  const file = `${GAME}/localisation/english/loading_tips_l_english.yml`;
  if (!existsSync(file)) return 163;
  return new Set([...(await readFile(file, 'utf8')).matchAll(/^\s*(LOADING_TIP_\d+):/gm)].map(m => m[1])).size;
}

// ------------------------------------------------------------------------------------------------ provenance
const sha256 = b => createHash('sha256').update(b).digest('hex');
// The last review line (one with a reviewer) for these exact bytes decides; generation lines do not count.
export function acceptance(lines, rel, bytes) {
  const sha = sha256(bytes), reviews = lines.filter(l => l.sha256 === sha && l.reviewer);
  const last = reviews.at(-1), decision = DECISIONS[rel]?.sha256 === sha ? DECISIONS[rel] : undefined;
  if (last?.accepted === true) return { ok: true, sha, id: last.id };
  if (decision) return { ok: true, sha, id: reviews.at(-1)?.id ?? rel, decision };
  return { ok: false, sha, why: last ? 'review rejected' : 'no review line' };
}

// ------------------------------------------------------------------------------------------------ raster helpers
const RGBA = img => img.ensureAlpha().raw().toBuffer({ resolveWithObject: true });
async function rgba(img, w, h) { const { data, info } = await RGBA(img); if (info.width !== w || info.height !== h || info.channels !== 4) throw new Error(`raster ${info.width}x${info.height}x${info.channels}, expected ${w}x${h}x4`); return data; }
const ddsOf = (buf, w, h) => dds(fromRaw(buf, w, h));
const rawImage = (buf, w, h) => sharp(buf, { raw: { width: w, height: h, channels: 4 } });

// ------------------------------------------------------------------------------------------------ data
async function readJson(file) { return JSON.parse(await readFile(file, 'utf8')); }
// The tracked cell map is the only source, so a build never depends on the art working folder's job files (which can
// lag a rename or change while images generate). Art jobs are written from this file, not the other way round.
export async function loadCells() {
  const copy = await readJson(CELLS_COPY);
  return { icons: copy.icons, events: copy.events, copy };
}

const spriteBlock = (name, file, extra = '') => `\tspriteType = {\n\t\tname = "${name}"\n\t\ttexturefile = "${file}"${extra}\n\t}`;
const shineBlock = (name, file) => {
  const anim = rot => `\t\tanimation = {\n\t\t\tanimationmaskfile = "${file}"\n\t\t\tanimationtexturefile = "gfx/interface/goals/shine_overlay.dds"\n\t\t\tanimationrotation = ${rot}\n\t\t\tanimationlooping = no\n\t\t\tanimationtime = 0.75\n\t\t\tanimationdelay = 0\n\t\t\tanimationblendmode = "add"\n\t\t\tanimationtype = "scrolling"\n\t\t\tanimationrotationoffset = { x = 0.0 y = 0.0 }\n\t\t\tanimationtexturescale = { x = 1.0 y = 1.0 }\n\t\t}`;
  return `\tSpriteType = {\n\t\tname = "${name}_shine"\n\t\ttexturefile = "${file}"\n\t\teffectFile = "gfx/FX/buttonstate.lua"\n${anim('-90.0')}\n${anim('90.0')}\n\t\tlegacy_lazy_load = no\n\t}`;
};
const gfxFile = (comment, blocks) => `# Generated by the ZIN content builder (modules/presentation.mjs). ${comment}\nspriteTypes = {\n${blocks.join('\n')}\n}\n`;

// ------------------------------------------------------------------------------------------------ branding (R-90)
// The owner's logo and the accepted branding generations are read only from the tracked art/source/branding folder,
// after their hashes are checked against branding_manifest.json (written by branding_prepare.mjs).
async function loadBranding() {
  const data = await readJson(BRANDING_FILE);
  const manifest = await readJson(`${ZIN}/${data.manifest}`);
  return { data, manifest };
}
async function brandingSource(rel, brand) {
  const out = `${brand.data.dir}/${rel}`, file = `${ZIN}/${out}`, bytes = await readFile(file), got = sha256(bytes);
  const listed = [...brand.manifest.derived, ...brand.manifest.generated].find(e => e.out === out);
  if (!listed || listed.sha256 !== got) throw new Error(`branding source ${rel}: hash ${got} is not the recorded ${listed?.sha256}`);
  return { file, bytes, sha: got, rel: `branding/${rel}` };
}
// A generated emblem on its black ground: alpha rises from luma 10 to full at 50, colour kept, so the ground is transparent.
async function keyBlack(file) {
  const { data, info } = await sharp(file).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  for (let i = 0; i < info.width * info.height; i++) {
    const m = Math.max(data[i * 4], data[i * 4 + 1], data[i * 4 + 2]);
    data[i * 4 + 3] = Math.round(255 * Math.min(1, Math.max(0, (m - 10) / 40)));
  }
  return sharp(data, { raw: { width: info.width, height: info.height, channels: 4 } });
}
// The main-menu logo: the refined emblem keyed to alpha (or the owner matte), fitted into the vanilla frame with transparent sides.
async function brandedLogo(brand, ship) {
  const s = await brandingSource(brand.data.logo.source, brand), inW = EMBLEM.w - 2 * EMBLEM.pad, inH = EMBLEM.h - 2 * EMBLEM.pad;
  const keyed = brand.data.logo.key === 'black' ? await keyBlack(s.file) : sharp(s.file).ensureAlpha();
  const fitted = await keyed.resize(inW, inH, { fit: 'contain', kernel: 'lanczos3', background: { r: 0, g: 0, b: 0, alpha: 0 } }).raw().toBuffer();
  const buf = await rgba(rawImage(fitted, inW, inH).extend({ top: EMBLEM.pad, bottom: EMBLEM.pad, left: EMBLEM.pad, right: EMBLEM.pad, background: { r: 0, g: 0, b: 0, alpha: 0 } }), EMBLEM.w, EMBLEM.h);
  ship(EMBLEM.file, ddsOf(buf, EMBLEM.w, EMBLEM.h), s, [brand.data.logo.key === 'black' ? 'black ground keyed to alpha' : 'alpha from the owner drawing matte (branding_prepare.mjs)', `lanczos3 contain ${inW}x${inH}`, `pad ${EMBLEM.pad}`, 'dds a8r8g8b8']);
}
// The fourth main-menu background: the 16:9 backdrop, centre-cropped to 4:3 (the frontend slot is 4:3), then the same thumbnail rule as the others.
async function brandedMenu(brand, ship) {
  const m = brand.data.menu, s = await brandingSource(m.source, brand), meta = await sharp(s.file).metadata();
  const cw = Math.round(meta.height * 4 / 3), left = Math.floor((meta.width - cw) / 2), name = `zin_menu_${m.key}`;
  const big = await rgba(sharp(s.file).extract({ left, top: 0, width: cw, height: meta.height }).resize(LOADING.w, LOADING.h, { fit: 'fill', kernel: 'lanczos3' }), LOADING.w, LOADING.h);
  ship(`gfx/loadingscreens/${name}.dds`, ddsOf(big, LOADING.w, LOADING.h), s, [`centre crop 4:3 ${cw}x${meta.height}`, `lanczos3 ${LOADING.w}x${LOADING.h}`, 'dds a8r8g8b8']);
  ship(`${THUMB_DIR}/${name}_small.dds`, ddsOf(boxDownscale(big, LOADING.w, LOADING.h, 10), LOADING.thumbW, LOADING.thumbH), s, ['box 10x 192x144', 'dds a8r8g8b8']);
  return name;
}
// The mod picture (descriptor thumbnail): the emblem on its black ground, square.
async function brandedThumbnail(brand, ship) {
  const t = brand.data.thumbnail, s = await brandingSource(t.source, brand);
  const png = await sharp(s.file).resize(t.w, t.h, { fit: 'cover', kernel: 'lanczos3' }).removeAlpha().png().toBuffer();
  ship(t.out, png, s, [`lanczos3 cover ${t.w}x${t.h}`, 'png rgb']);
}

// ------------------------------------------------------------------------------------------------ build
// Stages every presentation file. Returns what other build steps need (the bookmark picture sprite for
// common/bookmarks/world.txt, written by the politics step) and a summary.
// Options (tests): warn(message) receives each warning; provenance replaces the parsed provenance lines.
// The frame families a catalog badge sheet may name (written by art/focus-badges-data.mjs).
const BADGE_FAMILIES_FILE = fileURLToPath(new URL('../data/focus_badges.json', import.meta.url));
// `badges` replaces the catalog badge sheets of data/focus_catalog_badges.json (tests).
export async function buildPresentation(staged, { warn = msg => process.stderr.write(`presentation: ${msg}\n`), provenance, badges } = {}) {
  const provLines = provenance ?? (await readFile(provenanceFile(), 'utf8')).split('\n').filter(Boolean).map(l => JSON.parse(l));
  const manifest = [], warnings = [], sources = new Map();
  const note = msg => { warnings.push(msg); warn(msg); };
  // Read and gate one raw source; accepted sources are staged under art/source/ once.
  const source = async rel => {
    const file = rawFile(rel), bytes = await readFile(file), acc = acceptance(provLines, rel, bytes);
    if (acc.ok && !sources.has(rel)) sources.set(rel, { bytes, ...acc });
    return { file, bytes, ...acc };
  };
  const ship = (out, bytes, src, ops) => { staged.add(out, bytes); manifest.push({ out, source: `art/source/${src.rel}`, sourceSha256: src.sha, ops, sha256: sha256(bytes) }); };

  // Loading screens and main-menu backgrounds: A1 Lanczos 3 to 1920x1440, thumbnails a 10x box downscale.
  const scene = async (rel, out, thumbOut) => {
    const s = await source(rel);
    if (!s.ok) { note(`${rel}: ${s.why}; not shipped`); return false; }
    const meta = await sharp(s.file).metadata(), crop = s.decision?.crop;
    const cw = crop?.width ?? meta.width, ch = crop?.height ?? meta.height;
    if (Math.abs(cw / ch - 4 / 3) > 0.005) throw new Error(`${rel}: ${cw}x${ch} is not 4:3`);
    let img = sharp(s.file); if (crop) img = img.extract(crop);
    const big = await rgba(img.resize(LOADING.w, LOADING.h, { fit: 'fill', kernel: 'lanczos3' }), LOADING.w, LOADING.h);
    const ops = [...(crop ? [`crop x ${crop.left}-${crop.left + crop.width} y ${crop.top}-${crop.top + crop.height} (${s.decision.basis})`] : []), 'lanczos3 1920x1440', 'dds a8r8g8b8'];
    ship(out, ddsOf(big, LOADING.w, LOADING.h), { rel, sha: s.sha }, ops);
    ship(thumbOut, ddsOf(boxDownscale(big, LOADING.w, LOADING.h, 10), LOADING.thumbW, LOADING.thumbH), { rel, sha: s.sha }, [...ops.slice(0, -1), 'box 10x 192x144', 'dds a8r8g8b8']);
    return true;
  };
  const loading = [], loadingPending = [];
  const loadingScene = n => scene(`loadingscreens/load_${n}.png`, `gfx/loadingscreens/load_${n}.dds`, `${THUMB_DIR}/load_${n}_small.dds`);
  for (let n = 1; n <= LOADING_COUNT; n++) if (await loadingScene(n)) loading.push(`load_${n}`);
  for (let n = K105_LOADING.first; n <= K105_LOADING.last; n++) {
    const rel = `loadingscreens/load_${n}.png`;
    if (!existsSync(rawFile(rel))) continue;                          // not drawn yet
    if (!(await source(rel)).ok) { loadingPending.push(`load_${n}`); continue; }
    await loadingScene(n); loading.push(`load_${n}`);
  }
  const menus = [];
  for (const k of MENU_KEYS) if (await scene(`menu/zin_menu_${k}.png`, `gfx/loadingscreens/zin_menu_${k}.dds`, `${THUMB_DIR}/zin_menu_${k}_small.dds`)) menus.push(`zin_menu_${k}`);
  if (!menus.includes('zin_menu_parim')) throw new Error('the default menu background zin_menu_parim is not accepted');
  const brand = await loadBranding();
  for (const rel of [brand.data.logo.source, brand.data.menu.source, brand.data.thumbnail.source]) sources.set(`branding/${rel}`, await brandingSource(rel, brand));
  menus.push(await brandedMenu(brand, ship));

  // Thumbnail frame for the background picker: keyed on magenta, the whole frame resized to 192x144.
  const border = await source('loadingscreens/loading-thumb-border.png');
  if (!border.ok) throw new Error(`loading-thumb-border: ${border.why}`);
  {
    const { data, info } = await sharp(border.file).removeAlpha().raw().toBuffer({ resolveWithObject: true });
    const keyed = keyMatte(data, info.width, info.height);
    const buf = await rgba(rawImage(keyed, info.width, info.height).resize(LOADING.thumbW, LOADING.thumbH, { fit: 'fill', kernel: 'lanczos3' }), LOADING.thumbW, LOADING.thumbH);
    ship(`${THUMB_DIR}/zin_thumb_border.dds`, ddsOf(buf, LOADING.thumbW, LOADING.thumbH), { rel: 'loadingscreens/loading-thumb-border.png', sha: border.sha }, ['magenta key matte', 'lanczos3 192x144', 'dds a8r8g8b8']);
  }
  staged.text('interface/small_background.gfx', gfxFile('Overrides the vanilla file: background picker thumbnails; nothing points into the vanilla loading folder.', [
    ...menus.map(k => spriteBlock(`GFX_${k}_small`, `${THUMB_DIR}/${k}_small.dds`)),
    ...loading.map(k => spriteBlock(`GFX_${k}_small`, `${THUMB_DIR}/${k}_small.dds`)),
    spriteBlock('GFX_frontend_loading_screen_border_small', `${THUMB_DIR}/zin_thumb_border.dds`),
  ]));
  const bg = (name, file, w, h) => `\tcorneredTileSpriteType = {\n\t\tname = "${name}"\n\t\ttexturefile = "${file}"\n\t\tborderSize = { x = 0 y = 0 }\n\t\tsize = { x = ${w} y = ${h} }\n\t\ttilingCenter = no\n\t\teffectFile = "gfx/FX/buttonstate.shader"\n\t}`;
  staged.text('interface/frontendmainviewbg.gfx', gfxFile('Overrides the vanilla file: the main-menu background starts on Parim; the background manager swaps the texture.', [bg('GFX_frontend_bg', 'gfx/loadingscreens/zin_menu_parim.dds', 1920, 1440)]));
  staged.text('interface/frontendmainviewbg_basic.gfx', gfxFile('Overrides the vanilla file.', [bg('GFX_frontend_bg_basic', 'gfx/loadingscreens/zin_menu_parim.dds', 1920, 1440), bg('GFX_frontend_bg_basic_small', `${THUMB_DIR}/zin_menu_parim_small.dds`, 192, 144)]));
  staged.text('common/frontend/backgrounds/zin_backgrounds.txt', `# Generated by the ZIN content builder (modules/presentation.mjs). The main-menu backgrounds (integration A5);\n# each picture is gfx/loadingscreens/<name>.dds with the sprite GFX_<name>_small. The first is the default.\n${menus.map(k => `${k} = {\n}`).join('\n')}\n`);

  // Loading-screen chrome: one strip per job on black, cut by its rows; the progress track and fill share one window
  // so the fill lies exactly over the groove.
  const windows = new Map();
  for (const c of CHROME) {
    const s = await source(c.raw); if (!s.ok) throw new Error(`${c.raw}: ${s.why}`);
    windows.set(c.id, await stripWindow(s.file));
  }
  const pairWin = ids => ids.map(id => windows.get(id)).reduce((a, b) => ({ x0: Math.min(a.x0, b.x0), x1: Math.max(a.x1, b.x1), y0: Math.min(a.y0, b.y0), y1: Math.max(a.y1, b.y1) }));
  for (const c of CHROME) {
    const s = sources.get(c.raw), win = c.pair ? pairWin(CHROME.filter(x => x.pair === c.pair).map(x => x.id)) : windows.get(c.id);
    const buf = await stripRgba(rawFile(c.raw), win, c.w, c.h);
    ship(c.file, ddsOf(buf, c.w, c.h), { rel: c.raw, sha: s.sha }, [`crop x ${win.x0}-${win.x1} y ${win.y0}-${win.y1}`, 'column brightness matte', `lanczos3 fill ${c.w}x${c.h}`, 'dds a8r8g8b8']);
  }

  // The main-menu logo and the mod picture come from the owner's branding (R-90), see brandedLogo.
  await brandedLogo(brand, ship);
  await brandedThumbnail(brand, ship);

  // Bookmark picture "The Fourth Age" (180x104, cover crop) and the two vanilla default pictures it replaces.
  const bm = await source('menu/frontend-bookmark.png'); if (!bm.ok) throw new Error(`frontend-bookmark: ${bm.why}`);
  {
    const bytes = ddsOf(await rgba(sharp(bm.file).resize(BOOKMARK.w, BOOKMARK.h, { fit: 'cover', position: 'centre', kernel: 'lanczos3' }), BOOKMARK.w, BOOKMARK.h), BOOKMARK.w, BOOKMARK.h);
    for (const out of [BOOKMARK.file, 'gfx/interface/select_date_1936.dds', 'gfx/interface/select_date_1939.dds']) ship(out, bytes, { rel: 'menu/frontend-bookmark.png', sha: bm.sha }, ['lanczos3 cover 180x104', 'dds a8r8g8b8']);
  }
  staged.text('interface/zin_frontend.gfx', gfxFile('Frontend sprites (main menu and frontend spec section 3).', [spriteBlock(BOOKMARK.sprite, BOOKMARK.file)]));

  // Loading tips (loading spec §7): every vanilla tip key replaced, 190 keys in the replace folder.
  const tips = (await readJson(TIPS_FILE)).tips, vanillaTips = await vanillaTipCount(), tipProblems = checkTips(tips, vanillaTips);
  if (tipProblems.length) throw new Error(`loading tips: ${tipProblems.slice(0, 10).join('; ')}`);
  staged.add('localisation/replace/zin_loading_tips_l_english.yml', ymlOrdered(tips.map(r => [r.key, tipString(r)])));

  // Focus and idea icons from the catalog sheets (A3). Keys whose sheet is not accepted point at the fallback.
  const { icons: sheets, events } = await loadCells();
  const iconKeys = sheets.flatMap(s => s.keys), dup = iconKeys.find((k, i) => iconKeys.indexOf(k) !== i);
  if (dup) throw new Error(`icon key ${dup} appears twice in the cell map`);
  if (!iconKeys.includes(FALLBACK_ICON)) throw new Error(`the fallback icon key ${FALLBACK_ICON} is missing from the cell map`);
  const iconFile = new Map();
  // Catalog focus badges (K195): the focus icon of a key on an accepted badge sheet is its badge, cut along its own outline. The
  // emblem of the same key still makes the idea picture and the round cut. A sheet that is not accepted leaves its keys as they are.
  const badgeSheets = badges ?? loadCatalogBadges().sheets;
  const badgeProblems = checkCatalogBadges(badgeSheets, iconKeys, JSON.parse(await readFile(BADGE_FAMILIES_FILE, 'utf8')).families);
  if (badgeProblems.length) throw new Error(`catalog focus badges: ${badgeProblems.slice(0, 5).join('; ')}`);
  const badgeFocus = new Map();
  for (const sheet of badgeSheets) {
    if (!catalogBadgeKeys(sheet).length) continue;
    const rel = catalogBadgeRaw(sheet);
    if (!existsSync(rawFile(rel))) throw new Error(`accepted catalog badge sheet ${sheet.sheet} has no raw picture (${rel})`);
    const s = await source(rel);
    if (!s.ok) throw new Error(`accepted catalog badge sheet ${sheet.sheet}: ${s.why}`);
    for (const [key, p] of await cutCatalogBadges(s.file, sheet, FOCUS)) {
      badgeFocus.set(key, { bytes: ddsOf(p.buf, FOCUS.w, FOCUS.h), src: { rel, sha: s.sha }, ops: [`cell ${p.cell}`, p.alpha === 'sheet' ? 'badge outline from the sheet alpha' : 'badge outline keyed from the ground colour', `lanczos3 contain inside ${FOCUS.w}x${FOCUS.h}`, 'dds a8r8g8b8'] });
    }
  }
  const shipFocus = (key, bytes, src, ops) => { if (!badgeFocus.has(key)) ship(`gfx/interface/goals/zin/${key}.dds`, bytes, src, ops); };
  // Round cuts (K156): the keys the laws name, and the fallback key in case one of them has no accepted sheet.
  const roundKeys = new Set(Object.values((await readJson(LAW_PICTURES_FILE)).laws));
  for (const k of roundKeys) if (!iconKeys.includes(k)) throw new Error(`law picture ${k} is not a key of the cell map`);
  const roundBuf = new Map();
  // One medallion region of a sheet (or of a single override picture) -> the focus icon and the idea icon of its key.
  const shipMedallion = async (key, file, region, data, info, src, cellOp) => {
    const m = medallionMask(data, info.width, region), box = alphaBox(m.buf, m.w, m.h);
    const fw = FOCUS.w - 2 * FOCUS.pad, fh = FOCUS.h - 2 * FOCUS.pad;
    const inner = await rawImage(m.buf, m.w, m.h).extract(box).resize(fw, fh, { fit: 'contain', kernel: 'lanczos3', background: { r: 0, g: 0, b: 0, alpha: 0 } }).ensureAlpha().raw().toBuffer();
    const focus = await rgba(rawImage(inner, fw, fh).extend({ top: FOCUS.pad, bottom: FOCUS.pad, left: FOCUS.pad, right: FOCUS.pad, background: { r: 0, g: 0, b: 0, alpha: 0 } }), FOCUS.w, FOCUS.h);
    shipFocus(key, ddsOf(focus, FOCUS.w, FOCUS.h), src, [cellOp, 'medallion outline alpha', `lanczos3 contain ${fw}x${fh}`, `pad ${FOCUS.pad}`, 'dds a8r8g8b8']);
    const side = Math.round(IDEA.field * Math.min(box.width, box.height)), cx = m.x0 + box.left + box.width / 2, cy = m.y0 + box.top + box.height / 2;
    const rw = Math.round(side * Math.sqrt(IDEA.w / IDEA.h)), rh = Math.round(side * Math.sqrt(IDEA.h / IDEA.w));
    const sq = { left: Math.round(cx - rw / 2), top: Math.round(cy - rh / 2), width: rw, height: rh };
    const idea = await rgba(sharp(file).extract(sq).resize(IDEA.w, IDEA.h, { fit: 'fill', kernel: 'lanczos3' }), IDEA.w, IDEA.h);
    ship(`gfx/interface/ideas/zin/${key}.dds`, ddsOf(idea, IDEA.w, IDEA.h), src, [cellOp, `${rw}x${rh} in the field`, `lanczos3 ${IDEA.w}x${IDEA.h}`, 'dds a8r8g8b8']);
    if (roundKeys.has(key) || key === FALLBACK_ICON) {
      const rw = ROUND.w - 2 * ROUND.pad, rh = ROUND.h - 2 * ROUND.pad;
      const r = await rawImage(m.buf, m.w, m.h).extract(box).resize(rw, rh, { fit: 'contain', kernel: 'lanczos3', background: { r: 0, g: 0, b: 0, alpha: 0 } }).ensureAlpha().raw().toBuffer();
      const round = await rgba(rawImage(r, rw, rh).extend({ top: ROUND.pad, bottom: ROUND.pad, left: ROUND.pad, right: ROUND.pad, background: { r: 0, g: 0, b: 0, alpha: 0 } }), ROUND.w, ROUND.h);
      roundBuf.set(key, { bytes: ddsOf(round, ROUND.w, ROUND.h), src, ops: [cellOp, 'medallion outline alpha', `lanczos3 contain ${rw}x${rh}`, `pad ${ROUND.pad}`, 'dds a8r8g8b8'] });
    }
    iconFile.set(key, key);
  };
  // Accepted single overrides first; their keys are skipped on the sheets.
  const overridden = new Set();
  const overrides = existsSync(ICON_OVERRIDES_FILE) ? (await readJson(ICON_OVERRIDES_FILE)).overrides : {};
  for (const [key, rel] of Object.entries(overrides)) {
    if (!iconKeys.includes(key)) throw new Error(`icon override ${key} is not a key of the cell map`);
    const s = await source(rel);
    if (!s.ok) { note(`${rel}: ${s.why}; ${key} keeps its sheet cell`); continue; }
    const r = await findRegionsAdaptive(s.file, 1, { cols: 1, rows: 1, aspect: [0.75, 1.33], minAreaFraction: 0.25 });
    if (!r.ok) throw new Error(`${rel}: found ${r.found} medallions, expected 1`);
    const { data, info } = await sharp(s.file).removeAlpha().raw().toBuffer({ resolveWithObject: true });
    await shipMedallion(key, s.file, r.regions[0], data, info, { rel, sha: s.sha }, 'single medallion');
    overridden.add(key);
  }
  for (const sheet of sheets) {
    const rel = `icons/${sheet.sheet}.png`, s = await source(rel);
    if (!s.ok) { note(`${rel}: ${s.why}; ${sheet.keys.length} keys use the ${FALLBACK_ICON} icon`); continue; }
    if (sheet.matte === 'emblem') {
      // Shaped emblems: one die-cut object per cell, its own outline is the alpha (lib/emblem.mjs). Focus and idea icons are the same emblem.
      const em = await readEmblemSheet(s.file), r = emblemRegions(em, sheet.cols, sheet.rows, sheet.keys.length), how = em.mode === 'alpha' ? 'cut-out alpha' : 'outline on black';
      if (!r.ok) throw new Error(`${rel}: ${r.problems.slice(0, 3).join('; ')} (expected ${sheet.keys.length} emblems)`);
      for (const [i, key] of sheet.keys.entries()) {
        const cell = emblemCell(em, r.regions[i]);
        shipFocus(key, ddsOf(await fitEmblem(cell, FOCUS.w, FOCUS.h, FOCUS.pad), FOCUS.w, FOCUS.h), { rel, sha: s.sha }, [`cell ${i}`, `emblem ${how}`, `lanczos3 contain ${FOCUS.w - 2 * FOCUS.pad}x${FOCUS.h - 2 * FOCUS.pad}`, `pad ${FOCUS.pad}`, 'dds a8r8g8b8']);
        ship(`gfx/interface/ideas/zin/${key}.dds`, ddsOf(await fitEmblem(cell, IDEA.w, IDEA.h, IDEA.pad), IDEA.w, IDEA.h), { rel, sha: s.sha }, [`cell ${i}`, `emblem ${how}`, `lanczos3 contain ${IDEA.w - 2 * IDEA.pad}x${IDEA.h - 2 * IDEA.pad}`, `pad ${IDEA.pad}`, 'dds a8r8g8b8']);
        iconFile.set(key, key);
      }
      continue;
    }
    const r = await findRegionsAdaptive(s.file, sheet.keys.length, { cols: sheet.cols, rows: sheet.rows, aspect: [0.75, 1.33], minAreaFraction: 0.25 });
    if (!r.ok) throw new Error(`${rel}: found ${r.found} medallions, expected ${sheet.keys.length}`);
    const { data, info } = await sharp(s.file).removeAlpha().raw().toBuffer({ resolveWithObject: true });
    for (const [i, key] of sheet.keys.entries()) {
      if (overridden.has(key)) continue;
      await shipMedallion(key, s.file, r.regions[i], data, info, { rel, sha: s.sha }, `cell ${i}`);
    }
  }
  if (!iconFile.has(FALLBACK_ICON)) throw new Error(`the fallback icon ${FALLBACK_ICON} has no accepted art`);
  const iconTex = k => iconFile.get(k) ?? FALLBACK_ICON;
  // The badges ship last, in key order; a key with a badge names its own focus file even where its emblem sheet is not accepted.
  for (const [key, b] of [...badgeFocus].sort(([a], [c]) => a.localeCompare(c, 'en'))) ship(`gfx/interface/goals/zin/${key}.dds`, b.bytes, b.src, b.ops);
  const focusTex = k => (badgeFocus.has(k) ? k : iconTex(k));
  staged.text('interface/zin_catalog_focus_icons.gfx', gfxFile('Focus icons of the icon catalog.', iconKeys.map(k => spriteBlock(SPRITE.focus(k), `gfx/interface/goals/zin/${focusTex(k)}.dds`))));
  staged.text('interface/zin_catalog_focus_icons_shine.gfx', gfxFile('Shine sprites of the catalog focus icons (vanilla goals_shine.gfx structure).', iconKeys.map(k => shineBlock(SPRITE.focus(k), `gfx/interface/goals/zin/${focusTex(k)}.dds`))));
  staged.text('interface/zin_catalog_ideas.gfx', gfxFile('Idea icons of the icon catalog; an idea writes picture = zin_<key>.', iconKeys.map(k => spriteBlock(SPRITE.idea(k), `gfx/interface/ideas/zin/${iconTex(k)}.dds`))));
  // Round pictures (K156): only the files a round sprite names are shipped, so no cut is left unused.
  const roundTex = k => (roundBuf.has(k) ? k : FALLBACK_ICON), roundSorted = [...roundKeys].sort();
  for (const k of new Set(roundSorted.map(roundTex))) {
    const r = roundBuf.get(k);
    if (!r) throw new Error(`round picture ${k} has no accepted medallion`);
    ship(`${ROUND.dir}/${k}.dds`, r.bytes, r.src, r.ops);
  }
  staged.text('interface/zin_round_icons.gfx', gfxFile('Round pictures of the icon catalog (K156) for the simply framed families; a law writes picture = zin_round_<key>.', roundSorted.map(k => spriteBlock(ROUND.sprite(k), `${ROUND.dir}/${roundTex(k)}.dds`))));

  // Event (420x352, DXT1) and news (397x153) pictures. "both": news from the whole picture, standard from a centred crop.
  const pictureKeys = events.map(e => e.key), evtFile = new Map(), newsFile = new Map();
  if (!pictureKeys.includes(FALLBACK_PICTURE)) throw new Error(`the fallback picture key ${FALLBACK_PICTURE} is missing`);
  for (const e of events) {
    if (!['both', 'standard', 'news'].includes(e.crop)) throw new Error(`event ${e.key}: unknown crop ${e.crop}`);
    // `raw` names the generated source when a picture's key was renamed after generation (the source keeps the name
    // its provenance records, e.g. the Ember Lands storm generated as dead_lands_storm). `source` names another accepted picture the
    // row is cut from instead (volgan_broken is cut from the super event zin_se_volgan_broken, K104); `raw` stays the catalogue name.
    const rel = `events/${e.source ?? e.raw ?? e.key}.png`, s = await source(rel);
    if (!s.ok) { note(`${rel}: ${s.why}; uses the ${FALLBACK_PICTURE} picture`); continue; }
    const meta = await sharp(s.file).metadata();
    if (e.crop !== 'news') {
      let img = sharp(s.file), ops = [`lanczos3 cover ${EVENT.w}x${EVENT.h}`];
      if (e.crop === 'both') { const w = Math.min(meta.width, Math.round(meta.height * EVENT.w / EVENT.h)), crop = { left: Math.floor((meta.width - w) / 2), top: 0, width: w, height: meta.height }; img = img.extract(crop); ops = [`centre crop ${w}x${meta.height}`, `lanczos3 ${EVENT.w}x${EVENT.h}`]; }
      ship(`gfx/event_pictures/zin/zin_evt_${e.key}.dds`, ddsDxt1(await rgba(img.resize(EVENT.w, EVENT.h, { fit: 'cover', position: 'centre', kernel: 'lanczos3' }), EVENT.w, EVENT.h), EVENT.w, EVENT.h), { rel, sha: s.sha }, [...ops, 'dds dxt1']);
      evtFile.set(e.key, e.key);
    }
    if (e.crop !== 'standard') {
      ship(`gfx/event_pictures/zin/zin_news_${e.key}.dds`, ddsOf(await rgba(sharp(s.file).resize(NEWS.w, NEWS.h, { fit: 'cover', position: 'centre', kernel: 'lanczos3' }), NEWS.w, NEWS.h), NEWS.w, NEWS.h), { rel, sha: s.sha }, [`lanczos3 cover ${NEWS.w}x${NEWS.h}`, 'dds a8r8g8b8']);
      newsFile.set(e.key, e.key);
    }
  }
  if (!evtFile.has(FALLBACK_PICTURE) || !newsFile.has(FALLBACK_PICTURE)) throw new Error(`the fallback picture ${FALLBACK_PICTURE} needs both crops`);
  const evtKeys = events.filter(e => e.crop !== 'news').map(e => e.key), newsKeys = events.filter(e => e.crop !== 'standard').map(e => e.key);
  staged.text('interface/zin_event_pictures.gfx', gfxFile('Event (420x352) and news (397x153) pictures of the icon catalog.', [
    ...evtKeys.map(k => spriteBlock(SPRITE.evt(k), `gfx/event_pictures/zin/zin_evt_${evtFile.has(k) ? k : FALLBACK_PICTURE}.dds`)),
    ...newsKeys.map(k => spriteBlock(SPRITE.news(k), `gfx/event_pictures/zin/zin_news_${newsFile.has(k) ? k : FALLBACK_PICTURE}.dds`)),
  ]));

  // Sources, provenance and the manifest of every shipped file.
  for (const [rel, s] of [...sources].sort(([a], [b]) => a.localeCompare(b, 'en'))) staged.add(`art/source/${rel}`, s.bytes);
  if (!staged.files.has('art/source/provenance.jsonl')) staged.add('art/source/provenance.jsonl', await readFile(provenanceFile()));
  const decisions = [...sources].filter(([, s]) => s.decision).map(([rel, s]) => ({ source: `art/source/${rel}`, sha256: s.sha, basis: s.decision.basis, crop: s.decision.crop }));
  staged.add('art/source/presentation_manifest.json', Buffer.from(JSON.stringify({ generator: 'tools/content/modules/presentation.mjs', decisions, files: manifest.sort((a, b) => a.out.localeCompare(b.out, 'en')) }, null, 1) + '\n'));

  return {
    bookmark: { picture: BOOKMARK.sprite },
    warnings,
    loading: { shipped: loading, pending: loadingPending },
    counts: { loadingScreens: loading.length, menuBackgrounds: menus.length, focusIcons: iconFile.size, ideaIcons: iconFile.size, iconKeys: iconKeys.length, eventPictures: evtFile.size, newsPictures: newsFile.size, pictureKeys: pictureKeys.length, tips: tips.length, sources: sources.size, files: manifest.length },
  };
}
