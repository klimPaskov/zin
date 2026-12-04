// Bulk asset redraw: plans single focus badges (one per request, owner answer 232) for the focus icon keys the focus manifest assigns
// but no sheet of the cell map holds (the focus lane's K189 list of 27 November 2026: the thirteen creature trees of
// docs/design/focus_kinds_c, newer than the plan, and a few keys of shared trees whose copies the regional trees use).
//
// Each key becomes a 1 x 1 sheet `focus-<tree>-s<nn>` in tools/content/data/focus_art_cells.json with its frame family: the focus's own
// subject rule (focus_badges.json subjectFamilies) or the tree's branch family, else the tree's default below. A creature tree with no
// entry in focus_badges.json gets one (its people and frame material, from its summary in docs/design/focus_kinds_c and
// creature_realms.md). One batch per tree in the focus method, dealt round the lanes; the lanes write the subjects (LANES step 2).
//
//   node tools/content/assets_bulk/plan_unsheeted_focus.mjs <first batch id> <lane> [lane ...] [--dry]
import { readFileSync, writeFileSync, existsSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { generalGroups, focusId, SHARES_FILE, focusFamilies, readFocusTrees } from '../modules/focus_art.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../..');
const CELLS = path.join(ROOT, 'tools/content/data/focus_art_cells.json');
const BADGES = path.join(ROOT, 'tools/content/data/focus_badges.json');
const MANIFEST = path.join(ROOT, 'docs/plans/assets_bulk/focus_manifest.json');
const BATCHES = path.join(ROOT, 'docs/plans/assets_bulk/batches');
const json = f => JSON.parse(readFileSync(f, 'utf8'));

// The creature trees (docs/design/focus_kinds_c): people key, frame material (never purple or violet) and default frame family.
export const KINDS = {
  shared_chorwyn: { people: 'chorwyn', family: 'old', material: 'carved vine-wood and curled goat horn bound with ivy and wine-red cord' },
  shared_dunorar: { people: 'dunorar', family: 'craft', material: 'black forge iron with glowing red-hot bronze rivets and soot' },
  shared_esiroth: { people: 'esiroth', family: 'far', material: 'tooled saddle leather and bright worn horse-brass' },
  shared_kaar: { people: 'kaar', family: 'craft', material: 'dark wrought iron and sand-polished pale bronze plates, riveted' },
  shared_lumwen: { people: 'lumwen', family: 'lore', material: 'amber chitin and pale green glowing resin' },
  shared_rudthel: { people: 'rudthel', family: 'dark', material: 'black lacquer, dark garnet-red enamel and tarnished silver' },
  shared_rundhrem: { people: 'rundhrem', family: 'craft', material: 'rough grey granite and raw copper ore' },
  shared_selaar: { people: 'selaar', family: 'old', material: 'pale antler bone and moss-green birch bark' },
  shared_shemaar: { people: 'shemaar', family: 'faith', material: 'sun-bleached sandstone and dull worn gold leaf' },
  shared_tzorrin: { people: 'tzorrin', family: 'dark', material: 'grey veined marble and dark green-black bronze' },
  shared_tzurkan: { people: 'tzurkan', family: 'war', material: 'red clay brick and dark bronze bull horn' },
  shared_ulvkarn: { people: 'ulvkarn', family: 'dark', material: 'dark iron and moon-pale silver edged with grey wolf fur' },
  shared_ushkaal: { people: 'ushkaal', family: 'dark', material: 'black spider-silk cord over dark jungle hardwood with green venom glass' },
};

const FILTER_FAMILY = { army: 'war', war_support: 'war', manpower: 'war', industry: 'craft', research: 'lore' };
let filtersCache = null;
const FILTERS = () => {
  if (filtersCache) return filtersCache;
  filtersCache = new Map();
  const dir = path.join(ROOT, 'docs/design/focus_kinds_c');
  if (existsSync(dir)) for (const f of readdirSync(dir).filter(n => n.endsWith('.json'))) {
    const d = json(path.join(dir, f));
    for (const fo of d.focuses ?? []) filtersCache.set(`${d.id}__${fo.key}`, fo.filters ?? []);
  }
  return filtersCache;
};

export function planUnsheeted(cells, badges, manifest) {
  const on = new Set(cells.sheets.flatMap(s => s.keys));
  const own = new Map(manifest.own.map(o => [o.key, o]));
  const rules = (badges.subjectFamilies ?? []).map(r => [new RegExp(r.match, 'i'), r.family]);
  const byTree = new Map();
  // A focus of a general group shows the group's one shared badge (icon_shares.json, general_focus; focus_art.mjs focusIconKey), even
  // where the manifest still names a tree key for it: eleven such badges were planned and drawn for nothing on 27 November 2026.
  const general = generalGroups(JSON.parse(readFileSync(SHARES_FILE, 'utf8')));
  for (const key of new Set(Object.values(manifest.assignment))) {
    if (on.has(key) || key.startsWith('general_')) continue;
    if (general.has(focusId(...key.split('__')))) continue;
    const tree = key.split('__')[0];
    if (!KINDS[tree] && !badges.trees[tree]) continue;   // a tree without badge families or a creature entry is not planned here
    if (!byTree.has(tree)) byTree.set(tree, []);
    byTree.get(tree).push(key);
  }
  const sheets = [];
  for (const [tree, keys] of byTree) {
    const t = badges.trees[tree], k = KINDS[tree];
    const fallback = k?.family ?? Object.values(t?.branches ?? {})[0] ?? 'court';
    // Numbering goes on after the tree's existing single sheets (s or r), so a second run on one tree never reuses a sheet name
    // (b292 for Herez's six new keys came out as r01 to r06 beside b287's r01 to r71, 4 December 2026).
    let nn = Math.max(0, ...cells.sheets.map(s => s.sheet.match(new RegExp(`^focus-${tree}-[sr](\\d+)$`))).filter(Boolean).map(m => Number(m[1])));
    for (const key of keys.sort()) {
      const o = own.get(key), focus = key.split('__')[1];
      const rule = rules.find(([re]) => re.test(`${focus.replace(/_/g, ' ')} ${o?.name ?? ''}`));
      // A creature tree has no branch families: its focus's first filter gives one (army, war_support, manpower: war; industry: craft;
      // research: lore), political and stability focuses the tree's own family, so a tree's badges are not all one frame.
      const byFilter = FILTER_FAMILY[(FILTERS().get(key) ?? []).find(x => FILTER_FAMILY[x])];
      const family = rule?.[1] ?? t?.branches?.[focus] ?? byFilter ?? fallback;
      sheets.push({ sheet: `focus-${tree}-s${String(++nn).padStart(2, '0')}`, tree, method: 'badge', cols: 1, rows: 1, keys: [key], frames: [family], status: 'planned', note: 'Single badge (answer 232), planned from the K189 list of keys with no sheet (27 November 2026).' });
    }
  }
  return sheets;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const args = process.argv.slice(2), dry = args.includes('--dry');
  const [first, ...lanes] = args.filter(a => a !== "--dry" && !a.startsWith("--tree="));
  if (!/^b\d{3}$/.test(first ?? '') || !lanes.length) { console.log('usage: plan_unsheeted_focus.mjs <first batch id> <lane> [lane ...] [--dry]'); process.exit(1); }
  const cells = json(CELLS), badges = json(BADGES);
  // --tree=<id> plans one tree's keys from its badge subjects (focus_art_subjects.json) instead of the focus manifest, for a tree rebuilt
  // after the manifest was written (Aenor's rework, answer 309); its sheets are named focus-<tree>-r<nn> so they never meet older ones.
  const onlyTree = (process.argv.find(a => a.startsWith('--tree=')) ?? '').slice(7);
  const manifest = onlyTree
    ? { own: [], assignment: Object.fromEntries(json(path.join(ROOT, 'tools/content/data/focus_art_subjects.json')).subjects.filter(x => x.key.startsWith(`${onlyTree}__`)).map(x => [x.key, x.key])) }
    : json(MANIFEST);
  const sheets = planUnsheeted(cells, badges, manifest).map(s => onlyTree ? { ...s, sheet: s.sheet.replace(/-s(\d+)$/, '-r$1'), note: "Single badge (answer 232) of the reworked tree (answer 309), planned from its badge subjects (28 November 2026)." } : s);
  // A --tree run reads each focus's frame family from the tree's own branch heads (focusFamilies: the nearest head up its first-prerequisite
  // chain, as the twelve-to-a-sheet planner does), not only from the heads themselves, so a focus under a war branch gets the war frames.
  if (onlyTree) {
    const t = readFocusTrees().find(x => x.id === onlyTree);
    if (t) { const fams = focusFamilies(t); for (const s of sheets) { const f = fams.get(s.keys[0].split('__')[1]); if (f) s.frames = [f]; } }
  }
  const trees = [...new Set(sheets.map(s => s.tree))];
  for (const tree of trees) if (!badges.trees[tree] && KINDS[tree]) {
    badges.trees[tree] = { people: [KINDS[tree].people], branches: {} };
    badges.materials[KINDS[tree].people] ??= KINDS[tree].material;
  }
  let n = Number(first.slice(1));
  const made = [];
  for (const [i, tree] of trees.entries()) {
    const id = `b${String(n++).padStart(3, '0')}`;
    if (existsSync(path.join(BATCHES, `${id}.json`))) throw new Error(`${id} exists already`);
    const mine = sheets.filter(s => s.tree === tree);
    made.push({ id, lane: lanes[i % lanes.length], tree, sheets: mine.map(s => s.sheet) });
  }
  console.log(JSON.stringify({ sheets: sheets.length, batches: made.map(m => `${m.id} ${m.lane} ${m.tree} ${m.sheets.length}`) }, null, 1));
  if (dry) process.exit(0);
  cells.sheets.push(...sheets);
  writeFileSync(CELLS, JSON.stringify(cells, null, 1) + '\n');
  writeFileSync(BADGES, JSON.stringify(badges, null, 1) + '\n');
  for (const m of made) writeFileSync(path.join(BATCHES, `${m.id}.json`), JSON.stringify({ batch: m.id, lane: m.lane, family: 'focus', method: 'focus', note: `Single focus badges for ${m.tree}, one per request (answer 232): keys the focus manifest assigns with no sheet (the focus lane's K189 list). Write a subject for every item (LANES step 2) into ${m.id}.subjects.json.`, sheets: m.sheets }, null, 1) + '\n');
}
