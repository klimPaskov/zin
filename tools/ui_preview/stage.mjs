// The owner-preview stage (owner answer 201; tools/ui_preview/README.md): a scratch mod root a lane renders its windows from, so a picture
// shows ZIN's text, ZIN's art and ZIN's value colours. Nothing here writes into the mod.
//
//   node tools/ui_preview/stage.mjs [--root C:/zpv/<lane>] [--fresh] [--steps text,kit,military,dialogs,topbar,aoaz,realm,mantle,event,economy,chancery,frontend,plates,doctrineslot,doctrinestandin]
//
// 1. Copies, file by file (a file whose size and time match is kept), the applied mod's interface, its interface art, fonts, shaders,
//    minimap, flags, English localisation and replacements, and the scripted GUIs, localisation, triggers and effects their windows read,
//    into <root>/mods/zin. Real copies, never junctions: a step below writes into these folders.
// 2. With --steps, builds those UI modules from the source as they stand (unapplied work) and lays their files over the copy.
// 3. Runs the value colour pass (lib/value_colours.mjs) over the copied English localisation, so a preview shows the coloured values the
//    next build will ship even when the applied build predates the pass.
import { readdirSync, statSync, mkdirSync, copyFileSync, existsSync, readFileSync, writeFileSync, utimesSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const MOD = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const arg = (name, dflt) => { const i = process.argv.indexOf(`--${name}`); return i > 0 ? process.argv[i + 1] : dflt; };
const ROOT = arg('root', 'C:/zpv/shared'), OUT = path.join(ROOT, 'mods', 'zin');
// A step's files are laid over the copy of the applied mod, and the next run's copy puts the applied file back over any file whose size and time differ
// (the laid one): a run with fewer steps than the one before it would take the earlier steps' work out of the root without a word (ui-d, 28 November 2026:
// a `--steps mantle` run reverted the state view's vellum plates, and the render drew the old window). So a root remembers the steps it was staged with
// (<root>/.stage-steps) and every run stages their union with the new ones; `--fresh` forgets them.
const STEP_MEMORY = path.join(ROOT, '.stage-steps');
const asked = (arg('steps', '') || '').split(',').filter(Boolean);
const remembered = process.argv.includes('--fresh') || !existsSync(STEP_MEMORY) ? [] : readFileSync(STEP_MEMORY, 'utf8').split(/[\s,]+/).filter(Boolean);
const STEPS = [...new Set([...remembered, ...asked])];
if (asked.length || remembered.length) { mkdirSync(ROOT, { recursive: true }); writeFileSync(STEP_MEMORY, STEPS.join(',') + '\n'); }
const COPY = ['interface', 'gfx/interface', 'gfx/fonts', 'gfx/FX', 'gfx/minimap', 'gfx/flags', 'localisation/english', 'localisation/replace',
  'common/scripted_guis', 'common/scripted_localisation', 'common/scripted_triggers', 'common/scripted_effects', 'common/script_constants'];

let copied = 0, kept = 0;
function sync(rel) {
  const src = path.join(MOD, rel), dst = path.join(OUT, rel);
  if (!existsSync(src)) return;
  const s = statSync(src);
  if (s.isDirectory()) { for (const n of readdirSync(src)) sync(path.join(rel, n)); return; }
  // the replacements of every language but English are not read by an English render
  if (/localisation[\\/]replace[\\/].*_l_(?!english)[a-z_]+\.yml$/.test(rel)) return;
  if (existsSync(dst)) { const d = statSync(dst); if (d.size === s.size && Math.abs(d.mtimeMs - s.mtimeMs) < 2000) { kept++; return; } }
  mkdirSync(path.dirname(dst), { recursive: true });
  copyFileSync(src, dst);
  utimesSync(dst, s.atime, s.mtime);
  copied++;
}
mkdirSync(OUT, { recursive: true });
writeFileSync(path.join(OUT, 'descriptor.mod'), 'version="1.0"\nname="zin_preview"\nsupported_version="1.20.*"\n');
for (const rel of COPY) sync(rel);
console.error(`copied ${copied} files, ${kept} unchanged, into ${OUT}`);

// 2. unapplied UI work, built from the source
if (STEPS.length) {
  const U = rel => pathToFileURL(path.join(MOD, rel)).href;
  const { Staged } = await import(U('tools/content/lib/core.mjs'));
  const staged = new Staged();
  const { loadSheets } = await import(U('tools/content/modules/ui_reskin.mjs'));
  const { provenanceFile } = await import(U('tools/content/lib/paths.mjs'));
  const sheets = loadSheets(), provenance = existsSync(provenanceFile()) ? readFileSync(provenanceFile(), 'utf8').split('\n').filter(Boolean).map(l => JSON.parse(l)) : [];
  const steps = {
    kit: async () => (await import(U('tools/content/modules/ui_kit.mjs'))).buildKit(staged),
    military: async () => (await import(U('tools/content/modules/ui_military.mjs'))).buildMilitaryUi(staged),
    dialogs: async () => (await import(U('tools/content/modules/ui_dialogs.mjs'))).buildDialogs(staged, { sheets, provenance }),
    topbar: async () => (await import(U('tools/content/modules/ui_topbar.mjs'))).buildTopbar(staged),
    // the Aoaz bar and the realm page (modules/ui.mjs), built after the top bar it reads
    // the bar keeps only the rows and meters whose scripted triggers, effects and texts the tree defines (resolveAoaz reads the staged
    // files), so the copy's own scripted files (less the bar's own, which the step writes) are lent to the step and taken back after it: without them
    // every meter and panel key drops
    aoaz: async () => {
      const lent = [];
      for (const dir of ['common/scripted_triggers', 'common/scripted_effects', 'common/scripted_localisation']) {
        const full = path.join(OUT, dir);
        if (!existsSync(full)) continue;
        for (const n of readdirSync(full).filter(n => n.endsWith('.txt') && n !== 'zin_aoaz_bar.txt')) { const rel = `${dir}/${n}`; if (!staged.files.has(rel)) { staged.files.set(rel, readFileSync(path.join(full, n))); lent.push(rel); } }
      }
      try { await (await import(U('tools/content/modules/ui.mjs'))).buildAoazBar(staged, {}); } finally { for (const rel of lent) staged.files.delete(rel); }
    },
    // the text sweep's replacements of base keys (modules/text_sweep.mjs), from the text data as it stands: a reworded base key shows in
    // the preview before the next build applies it (ui-c, 23 November 2026: Commerce's "Order" in data/text/trade.windows.json)
    text: async () => (await import(U('tools/content/modules/text_sweep.mjs'))).buildTextSweep(staged),
    // the realm page's window alone (modules/ui.mjs realmPanel; buildUi also cuts the people emblems, which needs the art store)
    realm: async () => { const r = (await import(U('tools/content/modules/ui.mjs'))).realmPanel().render(); staged.files.delete('interface/zin_realm.gui'); staged.text('interface/zin_realm.gui', `guiTypes = {\n${r.gui}\n}\n`); },
    // the Mantle of Aen display (modules/ui_mantle.mjs). The focus lane writes the crown, law, seat and standing names; until its text is in the
    // repository the copy borrows stand-ins for those keys (this stage only, never the mod's files), so the window shows words and not keys
    mantle: async () => {
      const m = await import(U('tools/content/modules/ui_mantle.mjs'));
      await m.buildMantleDisplay(staged);
      const lane = readdirSync(path.join(MOD, 'localisation/english')).some(n => /^zin_aenor_mantle/.test(n) || readFileSync(path.join(MOD, 'localisation/english', n), 'utf8').includes('zin_mantle_crown_1:'));
      if (!lane) staged.loc('zz_zin_mantle_standins', m.laneStandIns());
    },
    event: async () => (await import(U('tools/content/modules/ui_event_window.mjs'))).buildEventWindow(staged),
    economy: async () => (await import(U('tools/content/modules/ui_layout.mjs'))).buildEconomyGfx(staged),
    // the solid plates the staged windows name (run it after the steps that write windows)
    plates: async () => (await import(U('tools/content/modules/ui_plates.mjs'))).buildPlates(staged),
    // the seal of an empty sub-doctrine slot (the doctrine window's track cards)
    doctrineslot: async () => (await import(U('tools/content/modules/ui_doctrine_slot.mjs'))).buildDoctrineSlot(staged),
    // Render stand-in, never in the mod's file: the doctrines window as the game lays it. The game sets the tracks container's size and
    // its x by code ("will be set through code"), and the renderer reads the file's @constants as 0 in sizes, so without this the four
    // track cards pile in one place. Run after `military`, which writes the window.
    doctrinestandin: async () => {
      const rel = 'interface/doctrines/doctrines_view.gui';
      let t = staged.files.get(rel)?.toString('latin1');
      if (t === undefined) throw new Error('doctrinestandin: run it after the military step (interface/doctrines/doctrines_view.gui is not staged)');
      const swap = (from, to) => { if (t.split(from).length !== 2) throw new Error(`doctrinestandin: "${from}" is not once in ${rel}`); t = t.replace(from, to); };
      swap('size = { width = 100 height = 100 } # Width and Height will be set through code', 'size = { width = 1696 height = 764 } # (render stand-in) Width and Height will be set through code');
      swap('position = { x = 0 y = 145 } # X-position will be set through code', 'position = { x = -848 y = 145 } # (render stand-in) X-position will be set through code');
      t = t.replaceAll('@doctrine_track_width', '424').replaceAll('@doctrine_track_height', '764');
      staged.files.set(rel, Buffer.from(t, 'latin1'));
    },
    chancery: async () => { const { countryTable } = await import(U('tools/content/lib/roster.mjs')); return (await import(U('tools/content/modules/ui_chancery.mjs'))).buildChancery(staged, { countries: countryTable(), sheets, provenance }); },
    frontend: async () => { await (await import(U('tools/content/modules/frontend.mjs'))).buildFrontendText(staged); return (await import(U('tools/content/modules/ui_frontend.mjs'))).buildUiFrontend(staged, { sheets, provenance }); },
  };
  for (const s of STEPS) {
    if (!steps[s]) throw new Error(`no step ${s} (${Object.keys(steps).join(', ')})`);
    const t0 = Date.now();
    await steps[s]();
    console.error(`step ${s}: ${((Date.now() - t0) / 1000).toFixed(1)} s, ${staged.files.size} files staged`);
  }
  let laid = 0;
  for (const [rel, bytes] of staged.files) {
    if (!/^(interface|gfx|localisation|common\/scripted_)/.test(rel)) continue;
    const dst = path.join(OUT, rel);
    mkdirSync(path.dirname(dst), { recursive: true });
    writeFileSync(dst, bytes);
    laid++;
  }
  console.error(`laid ${laid} built files over the copy`);
}

// 3. the value colours
{
  const { applyValueColours } = await import(pathToFileURL(path.join(MOD, 'tools/content/lib/value_colours.mjs')).href);
  const dir = path.join(OUT, 'localisation', 'english'), files = new Map();
  for (const n of readdirSync(dir).filter(n => n.endsWith('_l_english.yml'))) files.set(`localisation/english/${n}`, readFileSync(path.join(dir, n)));
  const before = new Map(files), r = applyValueColours({ files });
  for (const [rel, b] of files) if (b !== before.get(rel)) writeFileSync(path.join(OUT, rel), b);
  console.error(`value colours: ${r.wrapped} values in ${r.keys} keys`);
}
console.log(ROOT);
