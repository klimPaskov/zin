// No ZIN event shows more than five options at once (the lead's ruling of 28 November 2026, from ui-b's finding on zin_aenor.20): the
// event window holds five option tablets, and a sixth hangs off the frame. Over the staged events/ files this check reads each event's
// options and their triggers, and finds the largest set of options that can be shown together. Two options exclude each other when
// one's trigger holds NOT = { ... } over the whole of the other's trigger (the two can never both be true); every other pair may meet.
//   checkEventOptions(files)  -> { events, errors: ["<id>: N options can show at once (a, b, ...)"] }   files: Map rel -> text or Buffer
//   assertEventOptions(r)     throws on any error
//   maxShown(body)            -> [option names] the largest set of one event's options that can show together
export const LIMIT = 5;

const text = v => (typeof v === 'string' ? v : Buffer.isBuffer(v) ? v.toString('latin1') : String(v));
const norm = s => s.replace(/#[^\n]*/g, '').replace(/\s+/g, ' ').trim();
// The top-level blocks of a text: [{ name, body }].
function blocks(src) {
  const out = [];
  let depth = 0, start = -1, name = null;
  for (let i = 0; i < src.length; i++) {
    const c = src[i];
    if (c === '{') {
      if (depth === 0) { const m = /([A-Za-z0-9_.:@]+)\s*=\s*$/.exec(src.slice(Math.max(0, i - 120), i)); name = m?.[1] ?? null; start = i; }
      depth++;
    } else if (c === '}') { depth--; if (depth === 0 && start >= 0) { out.push({ name, body: src.slice(start + 1, i) }); start = -1; } }
  }
  return out;
}
const NOT_BODIES = t => blocks(t).filter(b => b.name === 'NOT').flatMap(b => {
  const inner = blocks(b.body);
  // NOT = { AND = { x } } reads as NOT x; NOT = { x } likewise.
  return [norm(b.body), ...inner.filter(x => x.name === 'AND').map(x => norm(x.body))];
});
const excludes = (a, b) => a !== null && b !== null && NOT_BODIES(a).includes(norm(b));

export function maxShown(body) {
  const opts = blocks(body).filter(b => b.name === 'option').map(o => {
    const name = /\bname\s*=\s*([A-Za-z0-9_.]+)/.exec(o.body)?.[1] ?? '?';
    const trig = blocks(o.body).find(b => b.name === 'trigger');
    return { name, trigger: trig ? trig.body : null };
  });
  if (opts.length <= LIMIT) return opts.map(o => o.name);
  const ok = (i, j) => !excludes(opts[i].trigger, opts[j].trigger) && !excludes(opts[j].trigger, opts[i].trigger);
  let best = [];
  // Events have few options: every subset is tried, largest first.
  const n = opts.length;
  for (let mask = (1 << n) - 1; mask > 0; mask--) {
    const set = [...Array(n).keys()].filter(i => mask & (1 << i));
    if (set.length <= best.length) continue;
    if (set.every((i, a) => set.slice(a + 1).every(j => ok(i, j)))) best = set;
  }
  return best.map(i => opts[i].name);
}

export function checkEventOptions(files) {
  const errors = [];
  let events = 0;
  for (const [rel, v] of files) {
    if (!/^events\/.*\.txt$/.test(rel)) continue;
    for (const b of blocks(text(v))) {
      if (!/_event$/.test(b.name ?? '')) continue;
      events++;
      const shown = maxShown(b.body);
      if (shown.length > LIMIT) errors.push(`${/\bid\s*=\s*([A-Za-z0-9_.]+)/.exec(b.body)?.[1] ?? rel}: ${shown.length} options can show at once (${shown.join(', ')})`);
    }
  }
  return { events, errors };
}
export function assertEventOptions(r) {
  if (r.errors.length) throw new Error(`Events with more than ${LIMIT} options shown at once (${r.errors.length}):\n  ${r.errors.join('\n  ')}`);
}
