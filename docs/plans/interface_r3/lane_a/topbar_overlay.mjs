// The test overlay of the top bar (UI night lane, 29 November 2026; the lead: the offline render cannot show the right corner, the lantern or
// the value icons, so the bar is judged on a game capture). Builds the top bar and the Aoaz bar (the corner's age, regency and meters are its
// scripted windows) from the source as it stands, keeps every built file that differs from the live mod, and writes an overlay for
// tools/acceptance/drive.sh (DRIVE_OVERLAY=/mnt/c/zui/topbar_overlay). Nothing here touches the live mod; the overlay lives only in the
// isolated Linux profile for one boot, and the next normal zin-live.sh sync restores the live mod. Run it right before the boot: its
// manifests are copies of the live mod's at that time.
//   node docs/plans/interface_r3/lane_a/topbar_overlay.mjs [outDir]          (default C:/zui/topbar_overlay)
// Never apply the files this writes to the mod: they are only for the profile copy.
import { readFileSync, writeFileSync, mkdirSync, rmSync, copyFileSync, existsSync, readdirSync } from 'node:fs';
import { createHash } from 'node:crypto';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
const ZIN = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../../..');
const out = process.argv[2] ?? 'C:/zui/topbar_overlay';
const U = rel => pathToFileURL(path.join(ZIN, rel)).href;
const sha = b => createHash('sha256').update(b).digest('hex');
const { Staged } = await import(U('tools/content/lib/core.mjs'));
const staged = new Staged();
await (await import(U('tools/content/modules/ui_topbar.mjs'))).buildTopbar(staged);
// the Aoaz bar keeps only the rows and meters whose scripted triggers, effects and texts the tree defines: lend it the live files, then take them back
const lent = [];
for (const dir of ['common/scripted_triggers', 'common/scripted_effects', 'common/scripted_localisation']) {
  const full = path.join(ZIN, dir);
  if (!existsSync(full)) continue;
  for (const n of readdirSync(full).filter(n => n.endsWith('.txt') && n !== 'zin_aoaz_bar.txt')) { const rel = `${dir}/${n}`; if (!staged.files.has(rel)) { staged.files.set(rel, readFileSync(path.join(full, n))); lent.push(rel); } }
}
try { await (await import(U('tools/content/modules/ui.mjs'))).buildAoazBar(staged, {}); } finally { for (const rel of lent) staged.files.delete(rel); }
// interface/topbar.gui and interface/alerts.gui are written by the military UI's override pass (topbarOverrides): build it, keep only those two
const before = new Set(staged.files.keys());
await (await import(U('tools/content/modules/ui_military.mjs'))).buildMilitaryUi(staged);
const KEEP = new Set(['interface/topbar.gui', 'interface/alerts.gui']);
for (const rel of [...staged.files.keys()]) if (!before.has(rel) && !KEEP.has(rel)) staged.files.delete(rel);
for (const rel of KEEP) if (!staged.files.has(rel)) throw new Error(`the military pass did not write ${rel}`);

rmSync(out, { recursive: true, force: true });
const changed = new Map();
for (const [rel, bytes] of staged.files) {
  if (!/^(interface|gfx|localisation|common\/scripted_)/.test(rel)) continue;
  const live = path.join(ZIN, rel);
  if (existsSync(live) && readFileSync(live).equals(bytes)) continue;
  changed.set(rel, Buffer.from(bytes));
}
for (const [rel, b] of changed) { const p = path.join(out, 'files', rel); mkdirSync(path.dirname(p), { recursive: true }); writeFileSync(p, b); }
const content = JSON.parse(readFileSync(path.join(ZIN, '.zin-content.json'), 'utf8'));
const byRel = new Map(content.files.map(f => [f.relativePath, f]));
for (const [rel, b] of changed) { const e = byRel.get(rel); if (e) e.sha256 = sha(b); else content.files.push({ relativePath: rel, sha256: sha(b) }); }
writeFileSync(path.join(out, 'content.json'), JSON.stringify(content, null, 2) + '\n');
copyFileSync(path.join(ZIN, '.hoi4-agent-world.json'), path.join(out, 'world.json'));
const by = {}; for (const rel of changed.keys()) { const k = rel.split('/').slice(0, 2).join('/'); by[k] = (by[k] ?? 0) + 1; }
console.log(`overlay ${out}: ${changed.size} files differ from the live mod of ${staged.files.size} built`, by);
