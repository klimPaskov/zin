// The capture commands 26 to 35 (docs/plans/interface_r3/capture/commands.mjs): every click lands inside its target's rectangle, and the
// files on disk are the generator's output, so a rebuilt window cannot leave a stale click (the eighteenth build's cmd-27).
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const DIR = new URL('../../docs/plans/interface_r3/capture/', import.meta.url);
const { commands, SCREEN, TARGETS, AOAZ_BAR, SLOT, NEEDS, CLOSES, MAY_HIT_MAP, DRIVER_ORDER } = await import(new URL('commands.mjs', DIR));

// Known states (the lead, 18 November 2026, after the twenty-fourth build): from step 29 on, the top bar's one window place is followed as
// the set of what may be open, starting from anything. A top bar button closes its window when it is the one open and otherwise replaces
// what is open; a click that may fall on the map may open a state view, which shares the place. Every click inside a window must come
// when that window is certainly open, and the economy lane's first step and the April step must end with nothing certainly open.
test('Capture commands: every click inside a top bar window comes when that window is certainly open', () => {
  const by = Object.fromEntries(commands().map(c => [c.file, c]));
  const ALL = ['none', 'stateview', ...Object.values(SLOT)];
  let may = new Set(ALL);
  for (const file of DRIVER_ORDER.slice(DRIVER_ORDER.indexOf('cmd-29.txt'))) {
    assert.ok(by[file], `${file} is written`);
    for (const k of by[file].clicks) {
      const w = SLOT[k.target];
      // ensure: the window is open or the drive stops the step (commands.mjs ENSURE); close: the window just ensured closed by its key
      if (k.ensure) may = new Set([k.ensure]);
      else if (k.close) { assert.deepEqual([...may], [k.close], `${file}: ${k.close} closed by its key while it may not be open`); may = new Set(['none']); }
      else if (w) may = new Set([...may].map(s => (s === w ? 'none' : w)));
      else if (NEEDS[k.target]) {
        assert.deepEqual([...may], [NEEDS[k.target]], `${file}: ${k.target} needs ${NEEDS[k.target]} open, may be ${[...may].join(', ')}`);
        if (CLOSES[k.target]) may = new Set(['none']);
      } else if (MAY_HIT_MAP.has(k.target)) may = new Set([...may, 'stateview']);
    }
    if (['cmd-april.txt', 'cmd-econ-clear.txt'].includes(file)) assert.deepEqual([...may], ['none'], `${file} leaves nothing open`);
  }
});

test('Capture commands: a click on the Aoaz bar is followed by the Chronicle\'s close', () => {
  const [bx, by, bw, bh] = AOAZ_BAR;
  for (const c of commands()) c.clicks.forEach((k, i) => {
    if (k.target === 'chronicle_close' || !(k.x >= bx && k.x < bx + bw && k.y >= by && k.y < by + bh)) return;
    assert.ok(c.clicks.slice(i + 1).some(n => n.target === 'chronicle_close'), `${c.file}: ${k.target} at ${k.x}, ${k.y} lies on the Aoaz bar (the age plate opens the Chronicle when the window is not open)`);
  });
});

test('Capture commands: every click inside its target, every target on the screen', () => {
  for (const [name, t] of Object.entries(TARGETS)) {
    const [x, y, w, h] = t.rect;
    assert.ok(x >= 0 && y >= 0 && x + w <= SCREEN[0] && y + h <= SCREEN[1] && w > 0 && h > 0, `${name} on the screen`);
    assert.ok(t.from, `${name} names where its rectangle comes from`);
  }
  for (const c of commands()) for (const k of c.clicks) {
    const [x, y, w, h] = k.rect;
    assert.ok(k.x >= x && k.x < x + w && k.y >= y && k.y < y + h, `${c.file}: ${k.target} at ${k.x}, ${k.y}`);
  }
});

test('Capture commands: the files are the generator\'s output', () => {
  for (const c of commands()) assert.equal(readFileSync(new URL(c.file, DIR), 'utf8').replace(/\r\n/g, '\n'), c.text, `${c.file}: run node docs/plans/interface_r3/capture/commands.mjs`);
});

test('Capture commands: the options window\'s Back and the pause menu\'s buttons come from the layout data', () => {
  const by = Object.fromEntries(commands().flatMap(c => c.clicks.map(k => [k.target, k])));
  for (const t of ['options_back', 'pause_close', 'pause_game_options', 'event_option_1']) assert.ok(/ui_dialogs|event_window_c/.test(TARGETS[t].from), t);
  assert.deepEqual([by.options_back.x, by.options_back.y], [656, 664], 'the rebuilt options window\'s Back (b18 d26)');
});

// The console file (zin_capture_events.txt, run by step 27): the console's run command takes console commands, one per line (b28 d27: every
// line of a file of script effects answered "Unknown command"). Every line starts with a command of the offline wiki's console table, and an
// eval_effect line's code block closes on its own line.
test('Capture commands: the console file is console commands, one per line, each a command of the wiki\'s table', () => {
  const wiki = readFileSync(new URL('../../hoi4_wiki/console_commands.md', import.meta.url), 'utf8');
  const known = new Set([...wiki.matchAll(/^\| `?([a-z_]+)`?[ (`|]/gm)].map(m => m[1]));
  for (const c of ['event', 'eval_effect', 'effect', 'run']) assert.ok(known.has(c), `the wiki's table names ${c}`);
  const lines = readFileSync(new URL('zin_capture_events.txt', DIR), 'utf8').split(/\r?\n/).filter(l => l.trim());
  assert.ok(lines.length > 0);
  for (const l of lines) {
    const word = l.trim().split(/\s+/)[0];
    assert.ok(known.has(word), `"${l.slice(0, 40)}": ${word} is not a console command`);
    if (word === 'eval_effect') assert.equal((l.match(/\{/g) ?? []).length, (l.match(/\}/g) ?? []).length, `"${l.slice(0, 40)}": braces close on the line`);
    // the console splits a line at spaces and takes no quoted strings (b33: creator = "AEN" and version_name = "Banked Galley" each
    // answered "Unexpected token"): tags and keys stand bare
    assert.ok(!l.includes('"'), `"${l.slice(0, 40)}": no quoted string`);
  }
});
