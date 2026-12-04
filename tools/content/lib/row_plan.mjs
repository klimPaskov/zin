// The grid of a picture sheet row by row, for a sheet with fewer items than cells (focus badge and idea sheets, owner answer 169).
// The model draws its own natural grid for an odd count (nine badges as three by three, five as three and two: b045, b049 and b063 of
// 23 November 2026), so the brief names each row's count and the empty places.
//
//   rowPlan(n, cols, rows, noun, ground)  one sentence, e.g. "Exactly 9 badges, never more, in exactly 4 columns: the top row ..."
const COUNT_WORDS = ['no', 'one', 'two', 'three', 'four', 'five', 'six'];

export function rowPlan(n, cols, rows, noun, ground = 'magenta') {
  // A full grid needs no plan (the brief's own grid line already says it); an empty string keeps the brief short.
  if (n >= cols * rows) return '';
  const word = k => COUNT_WORDS[k] ?? String(k);
  const name = r => (rows === 2 ? ['top', 'bottom'] : ['top', 'middle', 'bottom'])[r] ?? `row ${r + 1}`;
  const parts = [];
  for (let r = 0; r < rows; r++) {
    const k = Math.min(cols, n - r * cols);
    parts.push(k === cols
      ? `the ${name(r)} row holds ${word(k)} ${noun}s`
      : `the ${name(r)} row holds only ${word(k)} ${noun}${k === 1 ? '' : 's'} at its left and ${cols - k === 1 ? 'its last place stays' : `its other ${word(cols - k)} places stay`} empty ${ground}`);
  }
  return `Exactly ${n} ${noun}s, never more, in exactly ${cols} columns: ${parts.join('; ')}.`;
}
