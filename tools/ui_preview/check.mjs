// The owner-preview check (owner answer 201; tools/ui_preview/README.md): a window render goes to the owner only when what it shows is
// ZIN's own text with plausible values. This reads the renderer's layout report (hoi4.gui_render, <window>-layout.json) and lists every
// text element that would mislead him:
//   base      a base-game text where ZIN has its own for the same key (the scratch root lacked ZIN's localisation, or a key was missed)
//   key       a raw localisation key or an unresolved token on screen
//   filler    a placeholder string of the base files (Lorem ipsum, Title, Text, n, Name)
//   figure    a bare figure that no sample gave (the base file's 999, 110, 100 or 0): fill it from tools/ui_preview/samples.json
//   cut       a text its own box cuts (overflow the renderer measured)
//   empty     a visible engine list with no rows
//
//   loadTexts({ game, root })                    -> { vanilla: Map(key -> text), zin: Map(key -> text) } (English, codes and icons kept)
//   previewFindings(layout, { texts, samples })  -> [{ rule, element, text, detail }]
//   formatFindings(findings)                     -> one line per finding
import { readFileSync, readdirSync, existsSync, statSync } from 'node:fs';
import path from 'node:path';

const LINE = /^\s*([A-Za-z0-9_.\-]+):\d*\s*"(.*)"\s*$/;
function readLoc(dir, into) {
  if (!existsSync(dir)) return into;
  for (const n of readdirSync(dir)) {
    const f = path.join(dir, n);
    if (statSync(f).isDirectory()) { readLoc(f, into); continue; }
    if (!/_l_english\.yml$/.test(n)) continue;
    for (const ln of readFileSync(f, 'utf8').replace(/^﻿/, '').split(/\r?\n/)) { const m = LINE.exec(ln); if (m) into.set(m[1], m[2]); }
  }
  return into;
}
export function loadTexts({ game, root }) {
  const vanilla = readLoc(path.join(game, 'localisation', 'english'), new Map());
  const zin = new Map();
  readLoc(path.join(root, 'localisation', 'english'), zin);
  readLoc(path.join(root, 'localisation', 'replace'), zin);
  return { vanilla, zin };
}

// What the player reads: colour codes, icons and the engine's escapes taken out, spaces folded
export const plain = t => String(t ?? '').replace(/§./g, '').replace(/£[^£\s]*£?/g, '').replace(/\\n/g, ' ').replace(/\s+/g, ' ').trim();

const FILLER = new Set(['lorem ipsum', 'title', 'text', 'n', 'name', 'value', 'desc', 'description', 'tooltip']);
const FIGURE = /^[+\-]?[\d.,]+\s*[%kKmMdy]?$|^[\d.,]+\s*\/\s*[\d.,]+$/;
const KEY = /^[A-Z][A-Z0-9]*(?:_[A-Z0-9]+)+$|^[a-z][a-z0-9]*(?:_[a-z0-9]+){2,}$/;

// The element's own localisation key, read from its source (the layout gives each element's file and offsets; the text or buttonText
// line of that span): a word is judged by its own key, so a base key ZIN keeps (TOPBAR_ARMY "Army") is not mistaken for another key with
// the same base word that ZIN rewords (category_army "Host"; ui-c's three false findings of 23 November 2026)
export function sourceKeys(root) {
  const files = new Map();
  return e => {
    const loc = e.location, m = /^mod:(.+)$/.exec(loc?.path ?? '');
    if (!m || loc.start?.offset === undefined) return null;
    if (!files.has(m[1])) { const f = path.join(root, m[1]); files.set(m[1], existsSync(f) ? readFileSync(f, 'utf8') : null); }
    const src = files.get(m[1]);
    if (!src) return null;
    const k = /\b(?:text|buttonText)\s*=\s*"([^"]+)"/.exec(src.slice(loc.start.offset, loc.end?.offset ?? loc.start.offset + 2000));
    return k ? k[1] : null;
  };
}

// The oldest renderer whose pictures may go to the owner (the lead, 24 November 2026): 4.20.1 lays localisation/replace over the base
// game's text, draws text_color_code and sizes a nine-slice icon by its .gfx (before 4.19.0 a nine-slice drew at its texture's size, so
// a later icon covered what lay under it: Commerce's goods table lost five of six columns, at-rust's finding, the tool's #220).
export const MIN_RUNTIME = '4.20.1';
const older = (a, b) => { const p = s => String(s).split('.').map(Number); const [x, y] = [p(a), p(b)]; for (let i = 0; i < 3; i++) if ((x[i] ?? 0) !== (y[i] ?? 0)) return (x[i] ?? 0) < (y[i] ?? 0); return false; };

export function previewFindings(layout, { texts, samples = new Set(), keyOf = () => null, allowBase = [], runtime = null } = {}) {
  const els = layout?.scene?.elements ?? [];
  // a window the renderer did not find draws nothing, and nothing is not a clean picture (a sample id given as the window name, 29 November 2026)
  const missing = (layout?.scene?.diagnostics ?? []).filter(d => d.code === 'GUI_WINDOW_MISSING');
  if (missing.length) return missing.map(d => ({ rule: 'window', element: '', text: '', detail: `${d.message} Render the window by its own name and give a sample with --sample <id>.` }));
  // the base texts ZIN replaces with its own: text -> the key, only where ZIN's value for that key differs
  const base = new Map();
  for (const [k, v] of texts?.vanilla ?? []) { const z = texts.zin.get(k); if (z !== undefined && plain(z) !== plain(v) && plain(v).length > 2) base.set(plain(v), k); }
  const given = new Set([...samples].map(plain)), allowed = new Set(allowBase.map(plain));
  const out = [];
  for (const e of els) {
    const t = e.text;
    if (!t || e.hidden || e.visible === false) continue;
    const shown = plain(t.text ?? (t.lines ?? []).join(' '));
    if (t.unresolvedTokens?.length) out.push({ rule: 'key', element: e.name, text: shown, detail: `unresolved ${t.unresolvedTokens.join(', ')}` });
    if (!shown) continue;
    // a text cut by its own box (the realm page's rule line wrapped to a second line its 28 px box cut, 23 November 2026)
    if (t.overflowX || t.overflowY) out.push({ rule: 'cut', element: e.name, text: shown, detail: `${t.overflowY ? `${t.lines?.length ?? '?'} lines, ${t.measuredHeight} px in a ${e.rect?.height} px box` : `${t.measuredWidth} px in a ${e.rect?.width} px box`}` });
    if (KEY.test(shown)) out.push({ rule: 'key', element: e.name, text: shown, detail: 'a raw localisation key' });
    else if (FILLER.has(shown.toLowerCase()) || /^lorem ipsum/i.test(shown)) out.push({ rule: 'filler', element: e.name, text: shown, detail: 'a placeholder of the base file' });
    else if (keyOf(e)) {
      // the element names its key: a finding only when ZIN rewords that key and the base text still shows
      const k = keyOf(e), v = texts?.vanilla.get(k), z = texts?.zin.get(k);
      if (v !== undefined && z !== undefined && plain(z) !== plain(v) && shown === plain(v)) out.push({ rule: 'base', element: e.name, text: shown, detail: `the base game's ${k}; ZIN's reads "${plain(z)}": the scratch root or the scenario lacks ZIN's text` });
    }
    // a text the engine sets (no key in the source): a base word that ZIN rewords for some key, unless the window's sample allows it
    else if (base.has(shown) && !allowed.has(shown)) out.push({ rule: 'base', element: e.name, text: shown, detail: `a word the engine sets, the base game's own (${base.get(shown)}, which ZIN rewords "${plain(texts.zin.get(base.get(shown)))}"); if ZIN keeps this word here, list it in the window's samples.json \`allowBase\`` });
    else if (FIGURE.test(shown) && !given.has(shown)) out.push({ rule: 'figure', element: e.name, text: shown, detail: 'a figure no sample gave: give the element a plausible value in tools/ui_preview/samples.json' });
  }
  if (runtime && older(runtime, MIN_RUNTIME)) out.push({ rule: 'runtime', element: '', text: '', detail: `renderer ${runtime} is older than ${MIN_RUNTIME}: it misses ZIN's replacements of base text, text colour codes or nine-slice sizes; render again on ${MIN_RUNTIME} or later` });

  // an engine list with no rows: the engine fills it in play (armies, buildings, work lines, trade partners), so a picture of it empty
  // shows a window the player never sees; give it rows in samples.json `lists` (or `<list>.visible: false` where play shows it empty)
  const kids = new Map();
  for (const e of els) kids.set(e.parentId, (kids.get(e.parentId) ?? 0) + 1);
  for (const e of els) if (/^(gridBoxType|listBoxType|listboxType|smoothListboxType|OverlappingElementsBoxType|dynamicList)/i.test(e.elementType ?? '') && !e.hidden && e.visible !== false && !kids.get(e.id))
    out.push({ rule: 'empty', element: e.name, text: '', detail: `an engine list with no rows (${e.elementType}, ${e.rect?.width} x ${e.rect?.height}): give it rows in tools/ui_preview/samples.json \`lists\`` });
  return out;
}

export const formatFindings = fs => fs.map(f => `${f.rule.padEnd(6)} ${f.element}: "${f.text}" (${f.detail})`).join('\n');
