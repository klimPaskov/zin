// Values in text carry a colour (owner answer 194; data/ui/value_colours.json; docs/plans/interface_r3/kit.md, "Values in text").
// A value in a text (a figure, a percentage, a count, or a state word such as a meter's band) carries a colour code that sets it apart
// from the prose around it: gold when neutral or safe, amber in a warning band, red in a crisis band. On vellum the ink faces draw every
// code in its ink form, so the same codes read on light grounds.
//
//   val(text, tone)              -> the text in its tone's code ("§Y...§!"), for a generator writing a value or a band word
//   toneCode(tone)               -> the code letter of a tone (neutral, safe, warning, crisis)
//   bareValues(text)             -> the [?variable] values of a text that no colour sets apart (none for a text that is only a figure)
//   colourValues(text)           -> { text, wrapped }: every bare value given the neutral code (a following % goes inside)
//   applyValueColours(staged)    -> { files, keys, wrapped }: the build pass over the staged English localisation
//   valueColourProblems(files)   -> ['<file> <key>: <value>'] for every bare value left (the build's gate)
//
// A value is coloured when it stands inside a §X ... §! span, or when its own format colours it: a sign (|+ or |-, which the engine
// draws green or red by sign) or a colour letter (|Y, |%G). A text that is only figures (a figure box, "12 / 30") is left alone: its box's
// own colour sets it apart, and it has no prose to stand out from.
import { readFileSync } from 'node:fs';

export const VALUE_COLOURS = JSON.parse(readFileSync(new URL('../data/ui/value_colours.json', import.meta.url), 'utf8'));

export function toneCode(tone = 'neutral') {
  const c = VALUE_COLOURS.tones[tone];
  if (!c) throw new Error(`value colours: no tone ${tone} (${Object.keys(VALUE_COLOURS.tones).join(', ')})`);
  return c;
}
export const val = (text, tone = 'neutral') => `§${toneCode(tone)}${text}§!`;

const VALUE = /\[\?([^\]|]+)(?:\|([^\]]*))?\]/g;
const selfColoured = fmt => fmt !== undefined && /[+\-A-Za-z]/.test(fmt);

// The character ranges a colour code covers: from the end of an opening §X to the §! that closes it (or the text's end).
function colourSpans(text) {
  const spans = [];
  let open = null;
  for (const m of text.matchAll(/§(.)/g)) {
    if (m[1] === '!') { if (open !== null) { spans.push([open, m.index]); open = null; } }
    else if (open === null) open = m.index + 2;
  }
  if (open !== null) spans.push([open, text.length]);
  return spans;
}

// A text that is only figures: nothing left once its values, codes, icons, scripted calls, digits, spaces and signs are taken out.
function figuresOnly(text) {
  return text.replace(VALUE, '').replace(/§./g, '').replace(/£[^£]*£/g, '').replace(/\[[^\]]*\]/g, '').replace(/\\n/g, '').replace(/[\s\d.,:;%/()+\-–—x×]/g, '') === '';
}

export function bareValues(text) {
  if (figuresOnly(text)) return [];
  const spans = colourSpans(text), out = [];
  for (const m of text.matchAll(VALUE)) {
    if (selfColoured(m[2])) continue;
    if (spans.some(([a, b]) => a <= m.index && m.index + m[0].length <= b)) continue;
    out.push({ at: m.index, value: m[0] });
  }
  return out;
}

export function colourValues(text, code = toneCode('neutral')) {
  const bare = bareValues(text);
  let out = text;
  for (const { at, value } of [...bare].reverse()) {
    const end = at + value.length + (out[at + value.length] === '%' ? 1 : 0);
    out = `${out.slice(0, at)}§${code}${out.slice(at, end)}§!${out.slice(end)}`;
  }
  return { text: out, wrapped: bare.length };
}

// The English localisation the pass reads: ZIN's own files (the language copies are made later, from the English, so they carry the
// same codes). The replacements of base-game keys (localisation/replace/) are left alone: they keep the base game's placeholders and
// colour codes (text scan X9), and the base game colours its values through their own formats ($VALUE|Y$).
const LOC_FILE = /^localisation\/english\/.*_l_english\.yml$/;
const LINE = /^(\s*[^\s#:][^:]*:\d*\s*")(.*)("\s*(?:#[^"]*)?)$/;

function eachLine(bytes, fn) {
  const src = bytes.toString('utf8'), bom = src.startsWith('﻿'), body = bom ? src.slice(1) : src;
  const eol = body.includes('\r\n') ? '\r\n' : '\n';
  let changed = false;
  const lines = body.split(eol).map(l => { const m = LINE.exec(l); if (!m) return l; const t = fn(m[2], m[1]); if (t === m[2]) return l; changed = true; return m[1] + t + m[3]; });
  return changed ? Buffer.from((bom ? '﻿' : '') + lines.join(eol), 'utf8') : null;
}

export function applyValueColours(staged) {
  let files = 0, keys = 0, wrapped = 0;
  for (const [p, bytes] of [...staged.files]) {
    if (!LOC_FILE.test(p)) continue;
    const out = eachLine(bytes, t => { const r = colourValues(t); if (r.wrapped) { keys++; wrapped += r.wrapped; } return r.text; });
    if (out) { staged.files.set(p, out); files++; }
  }
  return { files, keys, wrapped };
}

export function valueColourProblems(files) {
  const out = [];
  for (const [p, bytes] of files) {
    if (!LOC_FILE.test(p)) continue;
    eachLine(bytes, (t, head) => { for (const b of bareValues(t)) out.push(`${p} ${head.trim().replace(/:\d*\s*"$/, '')}: ${b.value}`); return t; });
  }
  return out;
}
