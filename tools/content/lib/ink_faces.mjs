// Ink text on light grounds (interface audit of 21 November 2026, section 7; long-run fault L5 of 23 November 2026: the peace result
// window drew the realms' names, coloured by the engine's text with §Y, in the light global gilt on its vellum, unreadable).
// An element that sets text_color_code = "b" stands on a light plate (the reskin marks such elements ink), so every colour code the
// engine or the text puts in it must be an ink colour: its face has to map every code to the design system's ink.* tokens.
// A face's colour codes belong to the face (wiki Font modding; installed interface/core.gfx), so the fix is the face: each base face an
// ink element draws in has an ink form in data/ui/textcolors.json aliases (the same glyph files, every code in ink), and inkFaces()
// moves every ink element of a written .gui to that form. The ink faces are the light matrix of data/ui/text_contrast_pairs.json, which
// text_contrast.test.mjs measures on the reading grounds.
const TEXT_BOX = /^(\s*)(instantTextBoxType|instantTextboxType|textBoxType|textboxType)\s*=\s*\{/;

// The ink form of each base face that ink elements draw in.
export const INK_FORM = {
  hoi_16mbs: 'zin_ink_16mbs',
  hoi_18mbs: 'zin_ink_18mbs',
  hoi_22tech: 'zin_ink_22tech',
  hoi_24header: 'zin_ink_24header',
  vic_22: 'zin_ink_22',
};

// Each text box of a .gui text: its line span, name, face (and the face's line) and colour code.
function textBoxes(text) {
  const lines = text.split('\n'), out = [];
  for (let i = 0; i < lines.length; i++) {
    if (!TEXT_BOX.test(lines[i])) continue;
    let depth = 0, name = null, font = null, fontLine = -1, code = null, end = i;
    for (let j = i; j < lines.length; j++) {
      const l = lines[j].replace(/#.*/, '');
      if (j > i && depth === 1) {
        name ??= /^\s*name\s*=\s*"([^"]+)"/.exec(l)?.[1] ?? null;
        const f = /^\s*font\s*=\s*"([^"]+)"/.exec(l);
        if (f && font === null) { font = f[1]; fontLine = j; }
        code ??= /^\s*text_color_code\s*=\s*"([^"]+)"/.exec(l)?.[1] ?? null;
      }
      for (const ch of l) depth += ch === '{' ? 1 : ch === '}' ? -1 : 0;
      end = j;
      if (depth <= 0) break;
    }
    out.push({ start: i, end, name, font, fontLine, code });
  }
  return { lines, boxes: out };
}

// Every ink text box of the given .gui texts (a Map of path -> text), with the face it draws in.
export function inkTextElements(files) {
  const out = [];
  for (const [file, text] of files) for (const b of textBoxes(text).boxes) if (b.code === 'b') out.push({ file, name: b.name, font: b.font });
  return out;
}

// The text with every ink text box moved to the ink form of its face; a face with no ink form is left for the test to report.
export function inkFaces(text) {
  const { lines, boxes } = textBoxes(text);
  for (const b of boxes) {
    if (b.code !== 'b' || !INK_FORM[b.font]) continue;
    lines[b.fontLine] = lines[b.fontLine].replace(`"${b.font}"`, `"${INK_FORM[b.font]}"`);
  }
  return lines.join('\n');
}
