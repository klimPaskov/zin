// Collect-all mode of the content build (ZIN_COLLECT_ALL=1; the lead's ruling of 29 November 2026). Off by default.
//
// A normal build stops at the first module step that throws, so each hidden fault behind it costs a whole build in a heavy slot
// (28 November 2026: four tries, one fault each). In collect-all mode build.mjs runs each late module step through step(): a step that
// throws is recorded with its name and the build goes on, the step's result standing in as nothing() (a value that reads as empty or
// "?" wherever later code touches it). At the end the build prints every recorded failure and the late gates' failures, and exits
// without writing the staged tree, so a collect-all run can never be planned or applied.
//
// A failure recorded after an earlier one is marked possibly cascading: it may only follow from the broken step's missing output.
export const COLLECT_ALL = process.env.ZIN_COLLECT_ALL === '1';

// A value that is safe to read, call, iterate and print: every property is itself, calls return it, iteration is empty, length and
// size are 0, and it prints as '?'. It is not a thenable, so awaiting it returns it.
export function nothing() {
  const target = () => {};
  const p = new Proxy(target, {
    get(_t, k) {
      if (k === Symbol.toPrimitive) return () => '?';
      if (k === Symbol.iterator) return function* empty() {};
      if (k === 'then') return undefined;
      if (k === 'length' || k === 'size') return 0;
      if (k === 'toString' || k === 'toJSON') return () => '?';
      return p;
    },
    apply() { return p; },
    has() { return false; },
    ownKeys() { return []; },
    getOwnPropertyDescriptor() { return undefined; },
  });
  return p;
}

// One collector per build. `on` defaults to the environment switch; tests pass it.
export function createCollector({ on = COLLECT_ALL, log = msg => process.stderr.write(`${msg}\n`) } = {}) {
  const failures = [];
  async function step(name, fn) {
    if (!on) return fn();
    try { return await fn(); } catch (e) {
      failures.push({ step: name, message: String(e?.message ?? e), cascading: failures.length > 0 });
      log(`collect-all: ${name} failed, recorded; the build goes on`);
      return nothing();
    }
  }
  // The full list: the module steps' failures, then the late gates'. Returns the text and the count.
  function report(lateGates = []) {
    const lines = [];
    for (const [i, f] of failures.entries()) lines.push(`${i + 1}. ${f.step}${f.cascading ? ' (possibly cascading from an earlier failure)' : ''}:\n   ${f.message.split('\n').join('\n   ')}`);
    for (const [i, g] of lateGates.entries()) lines.push(`${failures.length + i + 1}. late gate${failures.length ? ' (possibly cascading)' : ''}:\n   ${String(g).split('\n').join('\n   ')}`);
    const count = failures.length + lateGates.length;
    return { count, text: `collect-all: ${count} failure${count === 1 ? '' : 's'}${count ? `\n${lines.join('\n')}` : ''}\ncollect-all: the staged tree is not written in this mode; nothing can be planned or applied` };
  }
  return { on, step, report, failures };
}
