// Lane C preview harness. Stage the current UI source (no art/presentation/reskin) into a Staged map and write it under C:/zuic/staged.
// node ui_stage.mjs [step,step...]   steps: dialogs, frontend, chancery, military, topbar, event, kit, preview, economy, plates
import { readFileSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
const MOD = 'C:/Users/klimp/OneDrive/Documents/Paradox Interactive/Hearts of Iron IV/mod/zin';
const U = rel => 'file:///' + (MOD + '/' + rel).replace(/ /g, '%20');
const { Staged } = await import(U('tools/content/lib/core.mjs'));
const { loadSheets } = await import(U('tools/content/modules/ui_reskin.mjs'));
const { provenanceFile } = await import(U('tools/content/lib/paths.mjs'));
const { countryTable } = await import(U('tools/content/lib/roster.mjs'));
const want = (process.argv[2] ?? 'dialogs,frontend,chancery,military,topbar,event,kit,preview,economy,plates').split(',');
const staged = new Staged();
const sheets = loadSheets();
const provenance = existsSync(provenanceFile()) ? readFileSync(provenanceFile(), 'utf8').split('\n').filter(Boolean).map(l => JSON.parse(l)) : [];
const countries = countryTable();
const steps = {
  dialogs: async () => (await import(U('tools/content/modules/ui_dialogs.mjs'))).buildDialogs(staged, { sheets, provenance }),
  frontend: async () => { await (await import(U('tools/content/modules/frontend.mjs'))).buildFrontendText(staged); return (await import(U('tools/content/modules/ui_frontend.mjs'))).buildUiFrontend(staged, { sheets, provenance }); },
  chancery: async () => (await import(U('tools/content/modules/ui_chancery.mjs'))).buildChancery(staged, { countries, sheets, provenance }),
  military: async () => (await import(U('tools/content/modules/ui_military.mjs'))).buildMilitaryUi(staged),
  topbar: async () => (await import(U('tools/content/modules/ui_topbar.mjs'))).buildTopbar(staged),
  event: async () => (await import(U('tools/content/modules/ui_event_window.mjs'))).buildEventWindow(staged),
  kit: async () => (await import(U('tools/content/modules/ui_kit.mjs'))).buildKit(staged),
  // scratch preview windows of option sets ($ZUIC/preview/*.gui): kit pieces in containers with numeric sizes become their sized copies, as in the real windows
  preview: async () => { const { sizeKitPieces } = await import(U('tools/content/modules/ui_layout.mjs')); const dir = 'C:/zuic/preview'; if (!existsSync(dir)) return; for (const f of (await import('node:fs')).readdirSync(dir).filter(n => n.endsWith('.gui'))) staged.text(`interface/${f}`, sizeKitPieces(readFileSync(`${dir}/${f}`, 'utf8'))); },
  economy: async () => (await import(U('tools/content/modules/ui_layout.mjs'))).buildEconomyGfx(staged),
  // the solid plates the staged windows name (GFX_zin_plate_<w>x<h>): after every step that writes a .gui
  plates: async () => (await import(U('tools/content/modules/ui_plates.mjs'))).buildPlates(staged),
};
for (const s of want) {
  const t0 = Date.now();
  try { await steps[s](); console.error(`ok ${s} ${((Date.now() - t0) / 1000).toFixed(1)}s, ${staged.files.size} files`); }
  catch (e) { console.error(`FAIL ${s}: ${e.message.split('\n')[0]}`); }
}
const out = 'C:/zuic/staged';
await staged.write(out);
console.error(`wrote ${staged.files.size} files to ${out}`);
