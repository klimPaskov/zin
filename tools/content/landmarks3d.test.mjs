// Tests for the 3D landmarks and the galley (modules/landmarks3d.mjs): run after `node tools/content/build.mjs [stagedDir]`, with
// ZIN_STAGED set to the same directory when it is not the default.
//   node --test tools/content/landmarks3d.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import path from 'node:path';
import { stagingDir, ZIN } from './lib/paths.mjs';
import { LANDMARKS, GALLEY, LANDMARK_DIR, SHIP_DIR, SPAWN, SEA_LEVEL, resolveSite } from './modules/landmarks3d.mjs';
import { JOBS } from './modules/units3d.mjs';

const STAGED = stagingDir(process.env.ZIN_STAGED);
const read = p => readFile(path.join(STAGED, p), 'utf8');
const sha = b => createHash('sha256').update(b).digest('hex').toUpperCase();
const MODELS = [...LANDMARKS.map(L => ({ id: L.id, dir: `${LANDMARK_DIR}/${L.id}` })), { id: GALLEY.id, dir: `${SHIP_DIR}/${GALLEY.id}` }];

test('Each model stages exactly the files its kit job records, with the recorded bytes', async () => {
  for (const { id, dir } of MODELS) {
    const record = JSON.parse(await readFile(`${ZIN}/${JOBS}/${id}/runtime/shipped/files.json`, 'utf8'));
    assert.equal(record.installed_dir, dir, id);
    const staged = (await readdir(path.join(STAGED, dir))).sort();
    assert.deepEqual(staged, Object.keys(record.files).sort(), `${id}: staged files`);
    // The job root ships every staged file but the generated clip .asset, and nothing else.
    assert.deepEqual((await readdir(`${ZIN}/${JOBS}/${id}/runtime/shipped`)).filter(n => n !== 'files.json').sort(), staged.filter(n => !n.endsWith('.asset')).map(n => `${n}.shipped`).sort(), `${id}: shipped files`);
    for (const [name, want] of Object.entries(record.files)) {
      const bytes = await readFile(path.join(STAGED, dir, name));
      assert.equal(sha(bytes), want.sha256, `${id}/${name}`);
      assert.equal(bytes.length, want.bytes, `${id}/${name} size`);
    }
  }
});

test('Every model texture is its own file: unique bytes, a unique name, and the sizes the unit-texture rule asks for', async () => {
  const seen = new Map();
  for (const { id, dir } of MODELS) for (const kind of ['diffuse', 'normal', 'specular']) {
    const bytes = await readFile(path.join(STAGED, dir, `${id}_${kind}.dds`));
    assert.equal(bytes.toString('ascii', 84, 88), 'DXT5', `${id} ${kind} codec`);
    const [h, w] = [bytes.readUInt32LE(12), bytes.readUInt32LE(16)];
    assert.equal(w, h, `${id} ${kind} is square`);
    assert.ok(w === 1024 || (w === 2048 && dir.startsWith(LANDMARK_DIR) && kind === 'diffuse'), `${id} ${kind} is ${w}x${h}`);
    const key = sha(bytes);
    assert.ok(!seen.has(key), `${id} ${kind} repeats ${seen.get(key)}`);
    seen.set(key, `${id} ${kind}`);
  }
  // The galley diffuse is held to the ship-texture size.
  const galley = await readFile(path.join(STAGED, SHIP_DIR, GALLEY.id, `${GALLEY.id}_diffuse.dds`));
  assert.equal(galley.readUInt32LE(16), 1024);
  const names = (await readdir(path.join(STAGED, 'gfx/models'), { recursive: true })).filter(n => n.endsWith('.dds')).map(n => n.split(/[\\/]/).pop());
  assert.equal(new Set(names).size, names.length, 'texture file names are unique across every staged model');
});

test('Meshes, entities and animations are named to each other', async () => {
  const gfx = await read('gfx/entities/zin_landmarks.gfx'), asset = await read('gfx/entities/zin_landmarks.asset');
  for (const L of LANDMARKS) {
    const i = L.id;
    assert.match(gfx, new RegExp(`name = "${i}_mesh"\\s+file = "${LANDMARK_DIR}/${i}/${i}.mesh"`), i);
    assert.match(gfx, new RegExp(`meshsettings = \\{\\s+name = "${i}Shape"`), `${i}: the shape name is the mesh's collision-box shape`);
    for (const kind of ['diffuse', 'normal', 'specular']) assert.match(gfx, new RegExp(`texture_${kind} = "${i}_${kind}.dds"`), i);
    assert.match(gfx, new RegExp(`animation = \\{ id = "idle" type = "${i}_idle_animation" \\}`), i);
    assert.match(await read(`${LANDMARK_DIR}/${i}/${i}.asset`), new RegExp(`name = "${i}_idle_animation"\\s+file = "${i}_idle.anim"`), i);
    assert.match(asset, new RegExp(`name = "building_${i}"\\s+pdxmesh = "${i}_mesh"`), i);
    assert.match(asset, /state = \{ name = "idle" animation = "idle"/, i);
    // The game logs "Animation has only one sample" for a one-sample clip; a landmark's static clip carries several (the `sai` field).
    const clip = await readFile(path.join(STAGED, LANDMARK_DIR, i, `${i}_idle.anim`)), at = clip.indexOf(Buffer.from('!\x02sai\x01\x00\x00\x00', 'latin1'));
    assert.ok(at > 0 && clip.readInt32LE(at + 9) >= 2, `${i}: the idle clip has ${at > 0 ? clip.readInt32LE(at + 9) : '?'} samples`);
  }
  // The spawn point has its own entity and mesh, as vanilla's building_landmark_spawn does ("Building <spawn point> doesn't have an entity").
  assert.match(asset, new RegExp(`name = "building_${SPAWN}"\\s+pdxmesh = "building_${SPAWN}"\\s+default_state = "idle"\\s+state = \\{ name = "idle" \\}`));
  assert.match(gfx, new RegExp(`name = "building_${SPAWN}"\\s+file = "gfx/models/buildings/TEST_building1.mesh"`));
  assert.match(await read('common/buildings/02_zin_landmarks.txt'), new RegExp(`${SPAWN} = \\{[^}]*disable_auto_nudging = yes`), 'the buildings stay on the resolved pixel');
  const ship = await read('gfx/entities/zin_ship_galley.gfx'), shipAsset = await read('gfx/entities/zin_ship_galley.asset');
  assert.match(ship, new RegExp(`name = "${GALLEY.id}_mesh"\\s+file = "${SHIP_DIR}/${GALLEY.id}/${GALLEY.id}.mesh"`));
  for (const e of GALLEY.entities) assert.match(shipAsset, new RegExp(`name = "${e}"\\s+pdxmesh = "${GALLEY.id}_mesh"`), e);
  assert.doesNotMatch(asset, /pdxmesh = \{/, 'meshes sit in the .gfx objectTypes block, never in an entity file');
});

test('The landmark buildings are raised in the state and victory-point province the written map names, on dry land away from the border', async () => {
  const report = JSON.parse(await read('docs/design/landmarks/sites_resolved.json'));
  const buildings = await read('common/buildings/02_zin_landmarks.txt'), onActions = await read('common/on_actions/zin_landmarks.txt');
  assert.match(buildings, new RegExp(`spawn_points = \\{\\s+${SPAWN} = \\{`));
  const rows = [];
  for (const L of LANDMARKS) {
    const s = report.sites[L.id], fresh = resolveSite(ZIN, L.site);
    assert.deepEqual(s, fresh, `${L.id}: the staged site is the one the map in the mod gives`);
    assert.match(buildings, new RegExp(`${L.id} = \\{[^}]*spawn_point = ${SPAWN}`), L.id);
    assert.match(onActions, new RegExp(`${s.state} = \\{\\s+set_building_level = \\{\\s+type = ${L.id}\\s+level = 1\\s+province = ${s.province}\\s+instant_build = yes`), L.id);
    // The state file names the province among its own, and the victory point is in it.
    const text = readFileSync(`${ZIN}/${s.stateFile}`, 'utf8');
    assert.match(text, new RegExp(`victory_points = \\{\\s*${s.province}\\s`), L.id);
    // Dry land: a land province, a pixel of that province above the sea.
    const def = readFileSync(`${ZIN}/map/definition.csv`, 'utf8').split(/\r?\n/).map(l => l.split(';')).find(f => f[0] === String(s.province));
    assert.equal(def[4], 'land', L.id);
    assert.deepEqual([Number(def[1]), Number(def[2]), Number(def[3])], s.colour, L.id);
    assert.ok(s.y > SEA_LEVEL / 10, `${L.id} stands at ${s.y}`);
    assert.ok(s.borderDistance >= 4, `${L.id} is ${s.borderDistance} pixels from the province border`);
    assert.equal(s.z, 2560 - s.pixel[1]);
    rows.push([s.state, SPAWN, s.x.toFixed(2), s.y.toFixed(2), s.z.toFixed(2), '0.00', '0'].join(';'));
  }
  assert.deepEqual(report.buildingsRows, rows);
  // The written map's own rows, unchanged, then exactly one row per landmark: apply.mts re-hashes this shared world file.
  const live = readFileSync(path.join(ZIN, 'map/buildings.txt'), 'utf8').split('\n').filter(l => l.split(';')[1] !== SPAWN);
  assert.deepEqual((await read('map/buildings.txt')).split('\n'), [...live, ...rows], 'map/buildings.txt');
  assert.equal(new Set(LANDMARKS.map(L => report.sites[L.id].province)).size, LANDMARKS.length, 'two landmarks never share a province');
});

test('The site rule picks the pixel farthest from the border, checked against a brute-force search of the province', async () => {
  const report = JSON.parse(await read('docs/design/landmarks/sites_resolved.json'));
  // An independent reader of the uncompressed bottom-up 24-bit provinces bitmap.
  const buf = readFileSync(path.join(ZIN, 'map/provinces.bmp'));
  const offset = buf.readUInt32LE(10), width = buf.readInt32LE(18), height = buf.readInt32LE(22), stride = Math.ceil(width * 3 / 4) * 4;
  assert.equal(buf.readUInt16LE(28), 24);
  const at = (x, y) => { if (x < 0 || y < 0 || x >= width || y >= height) return -1; const o = offset + (height - 1 - y) * stride + x * 3; return (buf[o + 2] << 16) | (buf[o + 1] << 8) | buf[o]; };
  for (const L of LANDMARKS) {
    const s = report.sites[L.id];
    const colour = (s.colour[0] << 16) | (s.colour[1] << 8) | s.colour[2];
    const mine = [], outside = [];
    const [px, py] = s.pixel;
    for (let y = py - 60; y <= py + 60; y++) for (let x = px - 60; x <= px + 60; x++) (at(x, y) === colour ? mine : outside).push([x, y]);
    // A province wider than the window would need a larger one; these are small.
    assert.ok(mine.length <= s.provincePixels && mine.length > 0);
    const dist = ([x, y]) => Math.sqrt(Math.min(...outside.map(([a, b]) => (a - x) ** 2 + (b - y) ** 2)));
    const best = Math.max(...mine.map(dist));
    assert.ok(Math.abs(dist(s.pixel) - best) < 1e-9, `${L.id}: pixel ${s.pixel} is ${dist(s.pixel)} from the border, the best is ${best}`);
  }
});

test('Landmark names and descriptions are localised', async () => {
  const loc = await read('localisation/english/zin_landmarks_l_english.yml');
  for (const L of LANDMARKS) for (const key of [L.id, `${L.id}_plural`, `${L.id}_desc`]) assert.match(loc, new RegExp(`^ ${key}:\\d? "`, 'm'), key);
});
