// The event descriptions padded to the vellum's line count (the lead, 18 November 2026, after the twenty-third build: the engine places the
// event window's bottom_Window, with the picture and the options, by the description's real height, line by line, and maxHeight bounds that
// height; so every description is given the same height, and the window is laid out for it (modules/ui_dialogs.mjs EVENT_BOTTOM)).
//
//   padEventDescriptions(staged, { font, width, lines }) -> { padded, full, keys, unmeasured }
//
// Run by build.mjs over the finished staged tree, before the language copies, while data/ui/event_window_c.json descriptionPad is on. The
// description keys are those the events of the staged tree name with `desc = key` or `desc = { text = key ... }`, in every event type but
// news_event (the news window lays its text out its own way). Each English text that wraps to fewer lines than `lines`, measured in the
// reading face at the vellum's text width with the text's own line breaks (as docs/plans/interface_r3/event_text_lengths.mjs measures it),
// gains trailing line breaks (the localisation's \n) up to that count; nothing else changes, so no text gains a visible character. A text
// at the count or over it is left as it is (maxHeight bounds it, and the text box scrolls). A text with scripted words, values or icons is
// counted at a typical width for each, as the report counts it.
const LOC = /^(\s*)([A-Za-z0-9_.\-]+):(\d*)\s*"(.*)"(\s*(?:#.*)?)$/;

// the description keys of the staged events, news events left out
export function eventDescriptionKeys(files) {
  const keys = new Set();
  for (const [file, buf] of files) {
    if (!/^events\/.*\.txt$/.test(file)) continue;
    const t = buf.toString('latin1').replace(/#[^\n]*/g, '');
    const open = /\b([a-z_]+_event)\s*=\s*\{/g;
    let m;
    while ((m = open.exec(t))) {
      let d = 0, i = m.index + m[0].length - 1;
      for (; i < t.length; i++) { if (t[i] === '{') d++; else if (t[i] === '}' && --d === 0) break; }
      const block = t.slice(m.index, i + 1);
      open.lastIndex = i + 1;
      if (m[1] === 'news_event') continue;
      for (const k of block.matchAll(/\bdesc\s*=\s*([A-Za-z0-9_.\-]+)/g)) keys.add(k[1]);
      // a triggered description: `desc = { trigger = { ... } text = key }`, its text found past the nested trigger block
      for (const d of block.matchAll(/\bdesc\s*=\s*\{/g)) {
        let depth = 0, j = d.index + d[0].length - 1;
        for (; j < block.length; j++) { if (block[j] === '{') depth++; else if (block[j] === '}' && --depth === 0) break; }
        for (const k of block.slice(d.index, j + 1).matchAll(/\btext\s*=\s*([A-Za-z0-9_.\-]+)/g)) keys.add(k[1]);
      }
    }
  }
  return keys;
}

// the lines a text wraps to: its own line breaks, each paragraph wrapped at `width` in `font` (an empty paragraph is one line)
export function wrappedLines(text, font, width) {
  const plain = text.replace(/§./g, '').replace(/£\S+/g, 'XX').replace(/\$[^$]*\$/g, 'Xxxxxx').replace(/\[[^\]]*\]/g, 'Xxxxxx');
  return plain.split('\\n').reduce((n, p) => n + (p.trim() ? font.wrap(p, width).length : 1), 0);
}

export function padEventDescriptions(staged, { font, width, lines }) {
  const keys = eventDescriptionKeys(staged.files);
  const result = { padded: 0, full: 0, keys: keys.size, unmeasured: [] };
  const found = new Set();
  for (const [file, buf] of [...staged.files]) {
    if (!/^localisation\/(?:english|replace)\/.*_l_english\.yml$/.test(file)) continue;
    const text = buf.toString('utf8'), rows = text.split('\n');
    let changed = false;
    for (let r = 0; r < rows.length; r++) {
      const cr = rows[r].endsWith('\r') ? '\r' : '', row = cr ? rows[r].slice(0, -1) : rows[r];
      const m = LOC.exec(row);
      if (!m || !keys.has(m[2])) continue;
      found.add(m[2]);
      const n = wrappedLines(m[4], font, width);
      if (n >= lines) { result.full++; continue; }
      rows[r] = `${m[1]}${m[2]}:${m[3]} "${m[4]}${'\\n'.repeat(lines - n)}"${m[5]}${cr}`;
      result.padded++;
      changed = true;
    }
    if (changed) staged.files.set(file, Buffer.from(rows.join('\n'), 'utf8'));
  }
  result.unmeasured = [...keys].filter(k => !found.has(k)).sort();
  return result;
}
