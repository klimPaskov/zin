// The test overlay of the first special-project icons (owner answer 179; interface lane A for the assets lead, 23 November 2026): the live
// mod plus the nine DDS files the assets lead wrote to C:/zui/sp_icons and a copy of interface/zz_zin_institutions.gfx whose GFX_zin_sp_*
// sprites point at them (in the live mod they point at idea icons). Nothing here touches the live mod; the overlay lives only in the
// isolated Linux profile for one boot (tools/acceptance/drive.sh with DRIVE_OVERLAY=/mnt/c/zui/sp_overlay), and the next normal
// zin-live.sh sync restores the live mod. Run it again right before the boot: its manifests are copies of the live mod's at that time.
//   node docs/plans/interface_r3/lane_a/sp_overlay.mjs [iconsDir] [outDir] [extraDir ...]
// A boot takes one overlay, so other lanes' test files ride along: every file under an extra folder (default: C:/zui/overlay_tech10,
// the assets lead's Arms folder technology pictures, when it exists) goes into the overlay at its path relative to that folder.
import { readFileSync, writeFileSync, mkdirSync, rmSync, copyFileSync, existsSync, readdirSync, statSync } from 'node:fs';
import { createHash } from 'node:crypto';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const ZIN = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../../..');
const [icons = 'C:/zui/sp_icons', out = 'C:/zui/sp_overlay', ...extraArgs] = process.argv.slice(2);
const extras = (extraArgs.length ? extraArgs : ['C:/zui/overlay_tech10']).filter(d => existsSync(d));
const walk = (d, base = d) => readdirSync(d).flatMap(n => { const f = path.join(d, n); return statSync(f).isDirectory() ? walk(f, base) : [path.relative(base, f).split(path.sep).join('/')]; });
const sha = b => createHash('sha256').update(b).digest('hex');
const GFX = 'interface/zz_zin_institutions.gfx';

const sprites = readFileSync(path.join(icons, 'sprites.txt'), 'utf8').split(/\r?\n/).filter(Boolean).map(l => l.trim().split(/\s+/));
rmSync(out, { recursive: true, force: true });
const changed = new Map();
for (const [, rel] of sprites) {
  const src = path.join(icons, rel);
  if (!existsSync(src)) throw new Error(`no icon file ${src}`);
  changed.set(rel, readFileSync(src));
}
let gfx = readFileSync(path.join(ZIN, GFX), 'utf8');
for (const [name, rel] of sprites) {
  const re = new RegExp(`(name\\s*=\\s*"${name}"\\s*\\n\\s*texturefile\\s*=\\s*")[^"]+(")`);
  if (!re.test(gfx)) throw new Error(`${GFX} has no sprite ${name} followed by its texturefile`);
  gfx = gfx.replace(re, `$1${rel}$2`);
}
changed.set(GFX, Buffer.from(gfx, 'utf8'));
for (const d of extras) for (const rel of walk(d)) { if (changed.has(rel)) throw new Error(`${rel} comes from two places`); changed.set(rel, readFileSync(path.join(d, rel))); }
for (const [rel, b] of changed) { const p = path.join(out, 'files', rel); mkdirSync(path.dirname(p), { recursive: true }); writeFileSync(p, b); }
const content = JSON.parse(readFileSync(path.join(ZIN, '.zin-content.json'), 'utf8'));
const byRel = new Map(content.files.map(f => [f.relativePath, f]));
for (const [rel, b] of changed) { const e = byRel.get(rel); if (e) e.sha256 = sha(b); else content.files.push({ relativePath: rel, sha256: sha(b) }); }
writeFileSync(path.join(out, 'content.json'), JSON.stringify(content, null, 2) + '\n');
copyFileSync(path.join(ZIN, '.hoi4-agent-world.json'), path.join(out, 'world.json'));
console.log(`overlay ${out}: ${changed.size} files (${sprites.length} icons, ${GFX}${extras.length ? `, ${changed.size - sprites.length - 1} from ${extras.join(', ')}` : ''}), ${content.files.length} content entries`);
