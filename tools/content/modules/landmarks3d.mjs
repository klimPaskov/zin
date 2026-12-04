// ZIN 3D landmarks and the galley of Aenor: the Castle of Yeldenne and the Golden Court of Parim as map buildings, and the galley as
// a ship model with its two entities. The meshes come from the kit's 3D pipeline (tools/zin3d_surfaces: Meshy model, Blender,
// io_pdx_mesh). Their runtime files are tracked in each kit job root, docs/assets/hoi4_3d_model_jobs/models_3d/<id>/runtime/shipped/,
// as <name>.shipped files (the suffix keeps them from shadowing the staged gfx/ names in the asset check), beside files.json, which records the size and SHA-256 of every file the model stages; this module stages them into gfx/ and checks
// each against that record. Nothing is ever copied into gfx/ by hand (tools/zin3d_surfaces/ship_models.py fills the job roots).
//
// The sites are not data. Each landmark names a state of the written map by its state file (history/states/<id>-<name>.txt, the
// id renumbers whenever the map is written); the building goes in that state's victory-point province, at the land pixel of that
// province farthest from its border. Staging again after a map write moves them with it. The resolved sites and the
// map/buildings.txt rows the map generator may adopt are written to docs/design/landmarks/sites_resolved.json.
//
// Staged:
//   gfx/models/buildings/zin_landmarks/<id>/   mesh, three textures, idle clip, the clip's .asset
//   gfx/models/units/zin/zin_ship_galley/      the same for the galley
//   gfx/entities/zin_landmarks.gfx|asset       landmark pdxmesh and map entities
//   gfx/entities/zin_ship_galley.gfx|asset     galley pdxmesh and its two ship entities
//   map/buildings.txt                          the world's file with one position row per landmark (the spawn point's rows)
//   common/buildings/02_zin_landmarks.txt      the landmark buildings and their spawn point
//   common/on_actions/zin_landmarks.txt        raises them once when a new game starts
//   localisation/english/zin_landmarks_l_english.yml
// Design: docs/plans/zin-3d-surfaces/PLAN.md and INSTALL.md.
import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import { readFileSync, readdirSync } from 'node:fs';
import { JOBS } from './units3d.mjs';

export const LANDMARK_DIR = 'gfx/models/buildings/zin_landmarks';
export const SHIP_DIR = 'gfx/models/units/zin';
export const SPAWN = 'zin_landmark_spawn';
// Pixels of the heightmap at or below this value are sea; a site must stand above it.
export const SEA_LEVEL = 95;
// The map frame: provinces.bmp and heightmap.bmp are 5,120 x 2,560, and map/buildings.txt rows count z upward from the bottom edge.
const FRAME = { width: 5120, height: 2560 };

// `site` names the state file; `scale` is the entity scale for about a 4.4 m footprint.
export const LANDMARKS = [
  {
    id: 'zin_landmark_castle_yeldenne', site: 'Castle of Yeldenne', scale: 0.29, shader: 'PdxMeshAdvancedSnow', name: 'Castle of Yeldenne',
    desc: 'The silent castle above Mp\'E. Horos, the armoured Great Spirit, keeps his throne hall here with the green crystal Glo in his breast, and a green light burns in the lantern at the crown of the keep.',
  },
  {
    id: 'zin_landmark_parim_palace', site: 'Parim', scale: 0.27, shader: 'PdxMeshAdvanced', name: 'Golden Court of Parim',
    desc: 'The royal palace on the bluff above the Great Lake: the long gilded hall of the Golden Court, finished in 4A 1733, and behind it the round House of the First Light with its golden dome and lamp.',
  },
];
// The galley's entities follow the vanilla ship rules: <sub-unit sprite>_entity (common/units/zin_ships.txt, sprite = zin_ship_galley) and <hull>_entity.
export const GALLEY = { id: 'zin_ship_galley', entities: ['zin_hull_galley_entity', 'zin_ship_galley_entity'], scale: 1.3 };

// ------------------------------------------------------------------------------------------------- the written map
// An uncompressed bottom-up BMP: `at(x, y)` reads the top-left-origin pixel's first stored byte (and `rgb` for 24-bit files).
function bmp(file, bpp) {
  const b = readFileSync(file);
  if (b.toString('ascii', 0, 2) !== 'BM') throw new Error(`${file} is not a BMP`);
  const offset = b.readUInt32LE(10), width = b.readInt32LE(18), height = b.readInt32LE(22);
  if (b.readUInt16LE(28) !== bpp || b.readUInt32LE(30) !== 0 || height <= 0 || width !== FRAME.width || height !== FRAME.height) throw new Error(`${file}: expected an uncompressed ${bpp}-bit ${FRAME.width}x${FRAME.height} BMP`);
  const stride = Math.ceil(width * bpp / 32) * 4, row = y => offset + (height - 1 - y) * stride;
  if (bpp === 24) return { rgb: (x, y) => { const o = row(y) + x * 3; return [b[o + 2], b[o + 1], b[o]]; } };
  // 8-bit: the heightmap's palette is the grey ramp, so the index is the height.
  const paletteStart = 14 + b.readUInt32LE(14);
  for (let i = 0; i < 256; i++) if (b[paletteStart + i * 4] !== i) throw new Error(`${file}: the palette is not the grey ramp`);
  return { at: (x, y) => b[row(y) + x] };
}

// Exact squared Euclidean distance to the nearest false cell (Felzenszwalb and Huttenlocher), for a (w x h) mask padded by false cells.
function distanceSquared(mask, w, h) {
  const INF = 1e20, f = new Float64Array(Math.max(w, h)), d = new Float64Array(Math.max(w, h)), v = new Int32Array(Math.max(w, h)), z = new Float64Array(Math.max(w, h) + 1);
  const g = new Float64Array(w * h);
  for (let i = 0; i < w * h; i++) g[i] = mask[i] ? INF : 0;
  const pass = (n, get, set) => {
    for (let q = 0; q < n; q++) f[q] = get(q);
    let k = 0; v[0] = 0; z[0] = -INF; z[1] = INF;
    for (let q = 1; q < n; q++) {
      let s = ((f[q] + q * q) - (f[v[k]] + v[k] * v[k])) / (2 * q - 2 * v[k]);
      while (s <= z[k]) { k--; s = ((f[q] + q * q) - (f[v[k]] + v[k] * v[k])) / (2 * q - 2 * v[k]); }
      k++; v[k] = q; z[k] = s; z[k + 1] = INF;
    }
    k = 0;
    for (let q = 0; q < n; q++) { while (z[k + 1] < q) k++; d[q] = (q - v[k]) * (q - v[k]) + f[v[k]]; }
    for (let q = 0; q < n; q++) set(q, d[q]);
  };
  for (let x = 0; x < w; x++) pass(h, y => g[y * w + x], (y, val) => { g[y * w + x] = val; });
  for (let y = 0; y < h; y++) pass(w, x => g[y * w + x], (x, val) => { g[y * w + x] = val; });
  return g;
}

// Place one landmark from the written map. Returns the state, its file, the victory-point province, its colour and the site pixel.
export function resolveSite(zinRoot, siteName) {
  const dir = `${zinRoot}/history/states`;
  const files = readdirSync(dir).sort().filter(n => { const m = /^(\d+)-(.+)\.txt$/.exec(n); return m && m[2] === siteName; });
  if (files.length !== 1) throw new Error(`site ${siteName}: ${files.length} state files named so in history/states (${files.join(', ')})`);
  const stateFile = `history/states/${files[0]}`, state = Number(/^(\d+)-/.exec(files[0])[1]);
  const text = readFileSync(`${zinRoot}/${stateFile}`, 'utf8');
  if (!text.split(/\r?\n/).some(l => l.trim() === `id = ${state}`)) throw new Error(`${stateFile} does not declare id = ${state}`);
  const vp = /victory_points\s*=\s*\{\s*(\d+)\s+\d+\s*\}/.exec(text);
  if (!vp) throw new Error(`${stateFile} has no victory point`);
  const province = Number(vp[1]);
  const provinces = (/\bprovinces\s*=\s*\{([^}]*)\}/.exec(text)?.[1] ?? '').trim().split(/\s+/).map(Number);
  if (!provinces.includes(province)) throw new Error(`${stateFile}: victory-point province ${province} is not one of its provinces`);
  const row = readFileSync(`${zinRoot}/map/definition.csv`, 'utf8').split(/\r?\n/).map(l => l.split(';')).find(f => f[0] === String(province));
  if (!row) throw new Error(`province ${province} is not in map/definition.csv`);
  if (row[4] !== 'land') throw new Error(`province ${province} is ${row[4]}, not land`);
  const colour = [Number(row[1]), Number(row[2]), Number(row[3])];
  const prov = bmp(`${zinRoot}/map/provinces.bmp`, 24), height = bmp(`${zinRoot}/map/heightmap.bmp`, 8);
  // The province's pixels, scanned in raster order.
  const mine = (x, y) => { const c = prov.rgb(x, y); return c[0] === colour[0] && c[1] === colour[1] && c[2] === colour[2]; };
  let x0 = FRAME.width, x1 = -1, y0 = FRAME.height, y1 = -1, count = 0, sx = 0, sy = 0;
  for (let y = 0; y < FRAME.height; y++) for (let x = 0; x < FRAME.width; x++) if (mine(x, y)) { count++; sx += x; sy += y; if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
  if (!count) throw new Error(`province ${province} has no pixels in map/provinces.bmp`);
  // Distance from each pixel to the province border (or to the other provinces), on the cropped mask padded by one cell.
  const w = x1 - x0 + 3, h = y1 - y0 + 3, mask = new Uint8Array(w * h);
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) if (mine(x, y)) mask[(y - y0 + 1) * w + (x - x0 + 1)] = 1;
  const dist = distanceSquared(mask, w, h);
  let best = 0;
  for (let i = 0; i < w * h; i++) if (mask[i] && dist[i] > best) best = dist[i];
  // Ties go to the pixel nearest the centre of mass, then the first in raster order.
  const cx = sx / count - x0 + 1, cy = sy / count - y0 + 1;
  let pick = null, pickD = Infinity;
  for (let j = 1; j < h - 1; j++) for (let i = 1; i < w - 1; i++) {
    if (!mask[j * w + i] || dist[j * w + i] !== best) continue;
    const d = (j - cy) ** 2 + (i - cx) ** 2;
    if (d < pickD) { pickD = d; pick = [i - 1 + x0, j - 1 + y0]; }
  }
  const [col, r] = pick, hv = height.at(col, r);
  if (hv <= SEA_LEVEL) throw new Error(`site ${siteName}: the pixel (${col}, ${r}) is at height ${hv}, not above the sea (${SEA_LEVEL})`);
  return {
    site: siteName, state, stateFile, province, colour, pixel: [col, r], x: col, y: Math.round(hv * 10) / 100, z: FRAME.height - r,
    borderDistance: Math.round(Math.sqrt(best) * 10) / 10, provincePixels: count,
  };
}

// ------------------------------------------------------------------------------------------------- staged text
const NL = '\n';
export const clipAsset = (id, what) => [`# The ${what}`, 'animation = {', `\tname = "${id}_idle_animation"`, `\tfile = "${id}_idle.anim"`, '}'].join(NL) + NL;

function landmarkGfx() {
  const t = ['# Landmark models of Aoaz: the Castle of Yeldenne and the Golden Court of Parim.',
    '# Built by tools/zin3d_surfaces (Blender, io_pdx_mesh); see docs/plans/zin-3d-surfaces/PLAN.md.', 'objectTypes = {'];
  for (const L of LANDMARKS) {
    const i = L.id;
    t.push('\tpdxmesh = {', `\t\tname = "${i}_mesh"`, `\t\tfile = "${LANDMARK_DIR}/${i}/${i}.mesh"`, '',
      '\t\tmeshsettings = {', `\t\t\tname = "${i}Shape"`, '\t\t\tindex = 0',
      `\t\t\ttexture_diffuse = "${i}_diffuse.dds"`, `\t\t\ttexture_normal = "${i}_normal.dds"`,
      `\t\t\ttexture_specular = "${i}_specular.dds"`, `\t\t\tshader = "${L.shader}"`, '\t\t}',
      `\t\tanimation = { id = "idle" type = "${i}_idle_animation" }`, '\t}', '');
  }
  // The spawn point's own entity, as vanilla's building_landmark_spawn (gfx/entities/buildings.gfx): the engine looks up
  // building_<spawn point> and logs "Building <spawn point> doesn't have an entity" without it. It reuses vanilla's placeholder mesh, textures named by full path (the asset check finds bare names only in the mod).
  t.push('\tpdxmesh = {', `\t\tname = "building_${SPAWN}"`, '\t\tfile = "gfx/models/buildings/TEST_building1.mesh"', '\t\tscale = 1.0', '',
    '\t\tmeshsettings = {', '\t\t\tname = "TEST_building3Shape"', '\t\t\tindex = 0', '\t\t\ttexture_diffuse = "gfx/models/buildings/test_buildings_diffuse.dds"',
    '\t\t\ttexture_normal = "gfx/models/buildings/test_buildings_normal.dds"', '\t\t\tshader = "PdxMeshAdvanced"', '\t\t}', '\t}', '');
  t.push('}');
  return t.join(NL) + NL;
}

function landmarkEntities() {
  // Vanilla's landmark entities name the idle animation in their one state; so do these (a static clip on Root).
  const t = ['# One map entity per landmark building (vanilla landmarks.asset pattern; scale from the measured footprint), and the spawn point\'s.'];
  for (const L of LANDMARKS) {
    const i = L.id;
    t.push('', 'entity = {', `\tname = "building_${i}"`, `\tpdxmesh = "${i}_mesh"`, '', '\tdefault_state = "idle"',
      '\tstate = { name = "idle" animation = "idle" animation_blend_time = 0.3 animation_speed = 1.0 looping = no }', '', `\tscale = ${L.scale}`, '}');
  }
  t.push('', 'entity = {', `\tname = "building_${SPAWN}"`, `\tpdxmesh = "building_${SPAWN}"`, '', '\tdefault_state = "idle"', '\tstate = { name = "idle" }', '}');
  return t.join(NL) + NL;
}

function buildingsText() {
  const t = ['# Aoaz landmark buildings: province buildings of one shared spawn point, raised by common/on_actions/zin_landmarks.txt.',
    '# The model of each comes from gfx/entities/zin_landmarks.asset.', '@zin_landmark_repair_speed_factor = 0.15', '', 'buildings = {'];
  for (const L of LANDMARKS) {
    t.push(`\t${L.id} = {`, '\t\tshow_on_map = 1', '\t\tbase_cost = 20000', '\t\tdamage_factor = 0', '\t\ticon_frame = 22', '\t\tvalue = 5', '',
      '\t\tis_buildable = no', '\t\tdisable_grow_animation = yes', `\t\tspawn_point = ${SPAWN}`, '\t\trepair_speed_factor = @zin_landmark_repair_speed_factor',
      '\t\tonly_display_if_exists = yes', '\t\tlevel_cap = {', '\t\t\tprovince_max = 1', '\t\t}', '\t\talways_shown = yes', '\t\tdrawn_at_distance = yes', '\t}', '');
  }
  t.push('}', '', 'spawn_points = {', `\t${SPAWN} = {`, '\t\ttype = province', '\t\tmax = 1', '\t\tdisable_auto_nudging = yes', '\t}', '}');
  return t.join(NL) + NL;
}

function onActionsText(sites) {
  const t = ['# Raises the Aoaz landmark buildings once when a new game starts (tools/content/modules/landmarks3d.mjs).',
    '# on_startup runs on no country and not on a loaded save.', 'on_actions = {', '\ton_startup = {', '\t\teffect = {'];
  for (const L of LANDMARKS) {
    const s = sites[L.id];
    t.push(`\t\t\t${s.state} = {`, '\t\t\t\tset_building_level = {', `\t\t\t\t\ttype = ${L.id}`, '\t\t\t\t\tlevel = 1',
      `\t\t\t\t\tprovince = ${s.province}`, '\t\t\t\t\tinstant_build = yes', '\t\t\t\t}', '\t\t\t}');
  }
  t.push('\t\t}', '\t}', '}');
  return t.join(NL) + NL;
}

// Vanilla's destroyer_entity states: the idle clip plays in every state but the death (the galley has one clip), water spray while
// moving, hit and miss markers from hitmiss_effect, smoke and fire when damaged, an explosion when it sinks. No sound is invented here.
const SHIP_STATES = `\tdefault_state = "idle"
\tstate = { name = "idle" animation = "idle" animation_blend_time = 0.3
\t\tevent = { time = 0 particle = "ship_idle_small_particle" keep_particle = yes }
\t}
\tstate = { name = "move" animation = "idle" animation_blend_time = 0.3
\t\tevent = { time = 0 node = "front_moving_water_effect" particle = "ship_moving_front_fleet_particle" keep_particle = yes trigger_once = yes }
\t\tevent = { time = 0 node = "back_moving_water_effect" particle = "ship_moving_back_fleet_particle" keep_particle = yes trigger_once = yes }
\t}
\tstate = { name = "attack" animation = "idle" animation_blend_time = 0.3
\t\tgame_data = {
\t\t\thitmiss_effect = { time = 0.1 type = small }
\t\t}
\t}
\tstate = { name = "defend" animation = "idle" animation_blend_time = 0.3
\t\tevent = { time = 0 particle = "ship_fire_water_shockwave_particle" keep_particle = yes }
\t\tgame_data = {
\t\t\thitmiss_effect = { time = 0.15 type = small }
\t\t}
\t}
\tstate = { name = "damaged_attack" animation = "idle" looping = no state_time = 3 next_state = damaged_attack_looping
\t\tevent = { time = 0 node = "hit_effect_locator1" particle = "ship_explosion_particle" keep_particle = yes }
\t\tevent = { time = 0.2 node = "hit_effect_locator1" particle = "ship_damaged_smoke_particle" keep_particle = yes trigger_once = yes }
\t\tgame_data = {
\t\t\thitmiss_effect = { time = 0.1 type = small }
\t\t}
\t}
\tstate = { name = "damaged_attack_looping" animation = "idle"
\t\tevent = { time = 0 node = "hit_effect_locator1" particle = "ship_damaged_smoke_particle" keep_particle = yes trigger_once = yes }
\t\tgame_data = {
\t\t\thitmiss_effect = { time = 0.1 type = small }
\t\t}
\t}
\tstate = { name = "damaged_defend" animation = "idle" looping = no state_time = 3 next_state = damaged_defend_loop
\t\tevent = { time = 0 particle = "ship_fire_water_shockwave_particle" keep_particle = yes }
\t\tevent = { time = 0 node = "hit_effect_locator1" particle = "ship_explosion_particle" keep_particle = yes }
\t\tevent = { time = 0.2 node = "hit_effect_locator1" particle = "ship_damaged_smoke_particle" keep_particle = yes trigger_once = yes }
\t\tevent = { time = 0.9 node = "hit_effect_locator2" particle = "ship_explosion_particle" keep_particle = yes }
\t\tgame_data = {
\t\t\thitmiss_effect = { time = 0.15 type = small }
\t\t}
\t}
\tstate = { name = "damaged_defend_loop" animation = "idle"
\t\tevent = { time = 0 node = "hit_effect_locator1" particle = "ship_damaged_smoke_particle" keep_particle = yes trigger_once = yes }
\t\tgame_data = {
\t\t\thitmiss_effect = { time = 0.15 type = small }
\t\t}
\t}
\tstate = { name = "death" looping = no
\t\tevent = { time = 0 particle = "ship_explosion_particle" keep_particle = yes }
\t}`;

function galleryGfx() {
  const n = GALLEY.id;
  return ['# The galley of Aenor (Meshy model repacked for HOI4; see docs/plans/zin-3d-surfaces/PLAN.md).', 'objectTypes = {',
    '\tpdxmesh = {', `\t\tname = "${n}_mesh"`, `\t\tfile = "${SHIP_DIR}/${n}/${n}.mesh"`, '\t\tmeshsettings = {',
    `\t\t\tname = "${n}Shape"`, '\t\t\tindex = 0', `\t\t\ttexture_diffuse = "${n}_diffuse.dds"`,
    `\t\t\ttexture_normal = "${n}_normal.dds"`, `\t\t\ttexture_specular = "${n}_specular.dds"`,
    '\t\t\tshader = "PdxMeshAdvanced"', '\t\t}', `\t\tanimation = { id = "idle" type = "${n}_idle_animation" }`, '\t}', '}'].join(NL) + NL;
}

function galleyEntities() {
  const t = ['# Entities for the galley of Aenor (vanilla ship rules: <sub-unit sprite>_entity and <hull>_entity).'];
  for (const e of GALLEY.entities) t.push('', 'entity = {', `\tname = "${e}"`, `\tpdxmesh = "${GALLEY.id}_mesh"`, SHIP_STATES, `\tscale = ${GALLEY.scale}`, '}');
  return t.join(NL) + NL;
}

// ------------------------------------------------------------------------------------------------- the model files
const sha = bytes => createHash('sha256').update(bytes).digest('hex').toUpperCase();

// Stages a model's runtime files from its job root and checks every one, the clip's .asset included, against the hashes the job's
// runtime/shipped/files.json records. A file that is missing or differs means the record and the shipped copy have drifted apart.
async function stageModel(staged, zinRoot, id, dir, asset) {
  const shipped = `${zinRoot}/${JOBS}/${id}/runtime/shipped`;
  const record = JSON.parse(await readFile(`${shipped}/files.json`, 'utf8'));
  if (record.installed_dir !== `${dir}/${id}`) throw new Error(`${id}: its job records ${record.installed_dir}, not ${dir}/${id}`);
  const names = [`${id}.mesh`, `${id}_idle.anim`, `${id}_diffuse.dds`, `${id}_normal.dds`, `${id}_specular.dds`];
  const out = { ...Object.fromEntries(names.map(n => [n, null])), [`${id}.asset`]: Buffer.from(asset) };
  for (const n of names) out[n] = await readFile(`${shipped}/${n}.shipped`).catch(() => { throw new Error(`${id}: ${JOBS}/${id}/runtime/shipped/${n}.shipped is missing`); });
  for (const [n, bytes] of Object.entries(out)) {
    const want = record.files[n];
    if (!want || want.sha256 !== sha(bytes) || want.bytes !== bytes.length) throw new Error(`${id}: ${n} does not match the hash its job records (${JOBS}/${id}/runtime/shipped/files.json)`);
    staged.add(`${dir}/${id}/${n}`, bytes);
  }
  if (Object.keys(record.files).length !== Object.keys(out).length) throw new Error(`${id}: its job records files this module does not stage`);
}

export async function buildLandmarks3d(staged, zinRoot) {
  const sites = {};
  for (const L of LANDMARKS) sites[L.id] = resolveSite(zinRoot, L.site);
  for (const L of LANDMARKS) await stageModel(staged, zinRoot, L.id, LANDMARK_DIR, clipAsset(L.id, `static idle clip of the ${L.id} model (tools/zin3d_surfaces): the rest pose on its Root bone over several samples.`));
  await stageModel(staged, zinRoot, GALLEY.id, SHIP_DIR, clipAsset(GALLEY.id, 'idle clip of the galley of Aenor (tools/zin3d_surfaces).'));
  staged.text('gfx/entities/zin_landmarks.gfx', landmarkGfx());
  staged.text('gfx/entities/zin_landmarks.asset', landmarkEntities());
  staged.text('gfx/entities/zin_ship_galley.gfx', galleryGfx());
  staged.text('gfx/entities/zin_ship_galley.asset', galleyEntities());
  staged.text('common/buildings/02_zin_landmarks.txt', buildingsText());
  staged.text('common/on_actions/zin_landmarks.txt', onActionsText(sites));
  staged.loc('zin_landmarks', Object.fromEntries(LANDMARKS.flatMap(L => [[L.id, L.name], [`${L.id}_plural`, L.name], [`${L.id}_desc`, L.desc]])));
  const rows = LANDMARKS.map(L => { const s = sites[L.id]; return [s.state, SPAWN, s.x.toFixed(2), s.y.toFixed(2), s.z.toFixed(2), '0.00', '0'].join(';'); });
  // A building stands where map/buildings.txt puts its spawn point (`state;spawn point;x;y;z;angle;province`), so the written map's file
  // gets one row per landmark. The file belongs to the map generator; apply.mts lets it through as a shared world file and re-hashes it in
  // the world manifest. The rows of an earlier build are dropped first, so staging again after a map write replaces them and never repeats them.
  const mapText = await readFile(`${zinRoot}/map/buildings.txt`, 'utf8');
  const kept = mapText.split('\n').filter(l => l.split(';')[1] !== SPAWN);
  staged.add('map/buildings.txt', Buffer.from([...kept, ...rows].join('\n')));
  staged.text('docs/design/landmarks/sites_resolved.json', `${JSON.stringify({ sites, buildingsRows: rows }, null, 1)}\n`);
  return { sites, buildingsRows: rows };
}
