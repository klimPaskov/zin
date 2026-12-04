// Lane D scratch: one-line text boxes whose real string leaves under N px of slack (the engine cut "Intrigue" 56 px in a 56 px box).
import { readFileSync, readdirSync, statSync } from 'node:fs';
import path from 'node:path';
const ZIN = 'C:/Users/klimp/OneDrive/Documents/Paradox Interactive/Hearts of Iron IV/mod/zin';
const { lintGui, spriteIndex, locStrings } = await import('file:///' + ZIN + '/tools/content/lib/gui_lint.mjs');
const slackMin = Number(process.argv[2] ?? 3);
const only = process.argv[3] ? new RegExp(process.argv[3]) : null;
const sprites = spriteIndex(), strings = locStrings();
const walk = d => readdirSync(d).flatMap(n => { const p = path.join(d, n); return statSync(p).isDirectory() ? walk(p) : p.endsWith('.gui') ? [p] : []; });
const rows = [];
for (const p of walk(path.join(ZIN, 'interface'))) {
  const rel = path.relative(path.join(ZIN, 'interface'), p).split(path.sep).join('/');
  if (only && !only.test(rel)) continue;
  let fs = [];
  try { fs = await lintGui(readFileSync(p, 'utf8'), { file: rel, sprites, strings, screen: { w: 1600, h: 900 }, tolerance: 1 - slackMin }); } catch { continue; }
  for (const f of fs) if (f.rule === 'L7') rows.push(`${rel} L${f.line} ${f.element}: ${f.message}`);
}
console.log(rows.length); for (const r of rows) console.log(r);
