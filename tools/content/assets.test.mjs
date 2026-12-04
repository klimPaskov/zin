// Tests of the asset manifest and the completeness check (docs/specs/08_art_and_assets/05_asset_manifest.md).
// They run on synthetic, project-owned trees (fixtures/assets/: committed text files, pictures generated from seeded
// noise by make.mjs) and on a stand-in for the installed game; nothing here reads the real game or the real mod.
//   node --test tools/content/assets.test.mjs
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { Staged } from './lib/core.mjs';
import { makeMod, makeGame, put, TABLES, ddsOf, dxt1Of, tgaOf, bytesOf, noiseCanvas, sha256, yml } from './fixtures/assets/make.mjs';
import { checkAssets, loadAssetContext, analyze, runChecks, baselineOf, newFindings, fixedFindings, summaryText } from './checks/assets.mjs';
import { buildManifest, canonicalJson, summarize, buildAssets, MANIFEST_FILE, SUMMARY_FILE } from './modules/assets.mjs';
import { ddsInfo, tgaInfo, pngInfo, imageInfo, isPowerOfTwo, decodeRgba } from './lib/dds_info.mjs';
import { perceptualHashes, hamming, phashDistance } from './lib/phash.mjs';
import { validateManifest, validateRecord } from './lib/asset_schema.mjs';
import { compileRules, classify, parseJsonl } from './lib/asset_sources.mjs';
import { mapView, makeView, scanShipped } from './lib/loaded_assets.mjs';
import { dds } from './lib/raster.mjs';
import { loadAssetData } from './checks/assets.mjs';

let template; const dirs = [];
before(async () => {
  template = fs.mkdtempSync(path.join(os.tmpdir(), 'zin-assets-template-'));
  await makeMod(path.join(template, 'mod'));
  makeGame(path.join(template, 'game'));
});
after(() => { for (const d of [template, ...dirs]) fs.rmSync(d, { recursive: true, force: true }); });

// A copy of the good tree and the game stand-in, mutated by `change`, then checked.
function run(change = () => {}, opts = {}) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'zin-assets-'));
  dirs.push(dir);
  const mod = path.join(dir, 'mod'), game = path.join(dir, 'game');
  fs.cpSync(path.join(template, 'mod'), mod, { recursive: true });
  fs.cpSync(path.join(template, 'game'), game, { recursive: true });
  const api = {
    mod, game,
    put: (rel, bytes) => put(mod, rel, bytes), putGame: (rel, bytes) => put(game, rel, bytes),
    rm: rel => fs.rmSync(path.join(mod, rel), { force: true }),
    edit: (rel, fn) => { const full = path.join(mod, rel); fs.writeFileSync(full, fn(fs.readFileSync(full, 'utf8'))); },
    read: rel => fs.readFileSync(path.join(mod, rel)),
  };
  change(api);
  const res = checkAssets({ root: mod, game: opts.noGame ? path.join(dir, 'missing-game') : game, tables: TABLES, cachePath: null, phase: opts.phase ?? 1 });
  return { ...res, ...api, dir };
}
const find = (r, code, pathPart = '') => r.report.findings.filter(f => f.code === code && f.path.includes(pathPart));
const errors = r => r.report.findings.filter(f => f.severity === 'error');

// ---------------------------------------------------------------------------------------------- positives
test('The good tree resolves every reference with no error', () => {
  const r = run();
  assert.deepEqual(errors(r).map(f => `${f.code} ${f.path}`), []);
  assert.equal(r.report.bySeverity.error, 0);
  assert(r.report.counts.references > 60, `references ${r.report.counts.references}`);
  assert.equal(r.report.counts.unresolved, 3, 'only the three flags of the dynamic tag are missing');
  assert.equal(r.report.counts.orphans, 0);
  assert.equal(r.report.counts.tags, 3);
  assert.equal(r.report.counts.sprites, 11);
});

test('A dynamic tag without a flag is a warning, not an error', () => {
  const r = run();
  const d = find(r, 'FLAG_MISSING', 'D01');
  assert.equal(d.length, 3);
  assert(d.every(f => f.severity === 'warning'));
});

test('The vanilla names, kept textures and the .lua effect alias resolve against the game', () => {
  const r = run();
  assert.equal(find(r, 'SPRITE_UNDEFINED').length, 0);
  assert.equal(find(r, 'SPRITE_EFFECT_MISSING').length, 0);
  assert.equal(find(r, 'VANILLA_TEXTURE').length, 0);
  assert(r.report.kept.vanillaFilesAndSprites.some(k => k.what === 'gfx/interface/goals/shine_overlay.dds'));
  assert(r.report.kept.vanillaFilesAndSprites.some(k => k.what === 'sprite:GFX_vanilla_icon'));
});

test('The manifest of the good tree validates, links provenance and is canonical', () => {
  const ctx = loadAssetContext({ root: path.join(template, 'mod'), game: path.join(template, 'game'), tables: TABLES, cachePath: null });
  const A = analyze(ctx), manifest = buildManifest(ctx, A);
  assert.deepEqual(validateManifest(manifest), []);
  const ids = manifest.records.map(r => r.id);
  assert.deepEqual(ids, [...ids].sort());
  for (const id of ['A1/test_a', 'E1/one', 'D7/men_male_1', 'I1/Y01', 'K/zin_test_unit']) assert(ids.includes(id), id);
  const flag = manifest.records.find(r => r.id === 'I1/Y01');
  assert.equal(flag.files.length, 3);
  assert.equal(flag.source.sheet, 'flags-sheet-01');
  assert.equal(flag.source.review.reviewer, 'agent');
  assert.equal(flag.kind, 'flag');
  assert.equal(flag.uniqueness_group, 'flag.large');
  const icon = manifest.records.find(r => r.id === 'A1/test_a');
  assert.deepEqual(icon.files.map(f => f.format), ['a8r8g8b8', 'a8r8g8b8']);
  assert.deepEqual(icon.sprites, ['GFX_focus_zin_test_a', 'GFX_focus_zin_test_a_shine', 'GFX_idea_zin_test_a']);
  assert.match(icon.perceptual.dhash, /^[0-9a-f]{16}$/);
  assert.equal(icon.source.manifest, 'art/source/test_manifest.json');
  assert.deepEqual(icon.source.ops, ['dds a8r8g8b8', 'fixture crop']);
  const unit = manifest.records.find(r => r.id === 'K/zin_test_unit');
  assert.equal(unit.source.route, 'meshy');
  assert.equal(unit.bound_by, 'entity');
  assert.equal(unit.files.length, 5);
  const text = canonicalJson(manifest);
  assert(text.endsWith('\n'));
  assert.equal(JSON.stringify(JSON.parse(text)), JSON.stringify(JSON.parse(canonicalJson(JSON.parse(text)))));
  const summary = summarize(manifest, text);
  assert.equal(summary.records, manifest.records.length);
  assert.equal(summary.manifestSha256, sha256(Buffer.from(text)));
  assert.equal(summary.byFamily.I1.files, 6);
});

test('Two builds of the same inputs give the same manifest bytes', () => {
  const make = () => { const ctx = loadAssetContext({ root: path.join(template, 'mod'), game: path.join(template, 'game'), tables: TABLES, cachePath: null }); return canonicalJson(buildManifest(ctx, analyze(ctx))); };
  assert.equal(make(), make());
});

test('buildAssets stages the manifest and its summary, and gates on the baseline', async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'zin-assets-build-'));
  dirs.push(dir);
  const mod = path.join(dir, 'mod');
  fs.cpSync(path.join(template, 'mod'), mod, { recursive: true });
  const common = { root: mod, game: path.join(template, 'game'), tables: TABLES, cachePath: null, baselineFile: path.join(dir, 'baseline.json'), log: () => {} };
  const staged = new Staged();
  const res = await buildAssets(staged, common);
  assert(staged.files.has(MANIFEST_FILE) && staged.files.has(SUMMARY_FILE));
  assert.deepEqual(res.fresh, []);
  assert.equal(JSON.parse(staged.files.get(SUMMARY_FILE)).records, JSON.parse(staged.files.get(MANIFEST_FILE)).records.length);
  // A staged file laid over the mod is part of the loaded set: an undefined sprite is a new error, so the build fails.
  const bad = new Staged();
  bad.text('interface/zin_bad.gui', 'guiTypes = { containerWindowType = { name = "w" iconType = { name = "i" spriteType = "GFX_nowhere" } } }');
  await assert.rejects(() => buildAssets(bad, common), /new errors not in the baseline/);
  // A baseline rewrite records nothing without a reason, so the error still fails; with a reason the same finding is accepted.
  const again = new Staged();
  again.text('interface/zin_bad.gui', 'guiTypes = { containerWindowType = { name = "w" iconType = { name = "i" spriteType = "GFX_nowhere" } } }');
  const updated = await buildAssets(again, { ...common, update: true });
  assert(updated.updated);
  const still = new Staged();
  still.text('interface/zin_bad.gui', 'guiTypes = { containerWindowType = { name = "w" iconType = { name = "i" spriteType = "GFX_nowhere" } } }');
  await assert.rejects(() => buildAssets(still, common), /new errors not in the baseline/);
  const base = JSON.parse(fs.readFileSync(common.baselineFile, 'utf8'));
  base.findings = updated.report.findings.filter(f => f.severity === 'error').map(f => ({ ...f, reason: 'Accepted by the test.' }));
  fs.writeFileSync(common.baselineFile, JSON.stringify(base));
  const accepted = new Staged();
  accepted.text('interface/zin_bad.gui', 'guiTypes = { containerWindowType = { name = "w" iconType = { name = "i" spriteType = "GFX_nowhere" } } }');
  const ok = await buildAssets(accepted, common);
  assert.deepEqual(ok.fresh, []);
  assert(ok.report.findings.some(f => f.code === 'SPRITE_UNDEFINED'));
});

test('Path rules classify shipped files into families', () => {
  const rules = compileRules(loadAssetData().families);
  const cls = rel => { const c = classify(rules, rel); return c && `${c.rule.family}/${c.rule.key.replace(/\$(\d)/g, (_, n) => c.m[Number(n)])}`; };
  assert.equal(cls('gfx/flags/medium/Y0A.tga'), 'I1/Y0A');
  assert.equal(cls('gfx/interface/goals/zin/crown_gold.dds'), 'A1/crown_gold');
  assert.equal(cls('gfx/interface/ideas/zin_people_sun_elves.dds'), 'A3/people_sun_elves');
  assert.equal(cls('gfx/event_pictures/zin/zin_news_war_king.dds'), 'E1/war_king');
  assert.equal(cls('gfx/leaders/zin/the_dead_female_2.dds'), 'D7/the_dead_female_2');
  assert.equal(cls('gfx/loadingscreens/load_7.dds'), 'F1/load_7');
  assert.equal(cls('gfx/models/units/zin/zin_men_infantry/zin_men_infantry.mesh'), 'K/zin_men_infantry');
  assert.equal(cls('gfx/models/buildings/zin_landmarks/zin_landmark_castle_yeldenne/zin_landmark_castle_yeldenne_idle.anim'), 'K/zin_landmark_castle_yeldenne');
  assert.equal(cls('gfx/cursors/brush.cur'), 'I3/brush');
  assert.equal(classify(rules, 'common/ideas/x.txt'), null);
});

// ------------------------------------------------------------------------------------------ libraries
test('DDS, TGA and PNG headers are read', () => {
  const d = ddsInfo(ddsOf(100, 88, 1));
  assert.deepEqual([d.format, d.width, d.height, d.mips], ['a8r8g8b8', 100, 88, 1]);
  const t = tgaInfo(tgaOf(82, 52, 2));
  assert.deepEqual([t.format, t.width, t.height], ['tga32', 82, 52]);
  const bc3 = Buffer.from(ddsOf(8, 8, 3));
  bc3.writeUInt32LE(0x4, 80); bc3.write('DXT5', 84, 'ascii');
  assert.equal(ddsInfo(bc3).format, 'bc3');
  assert.equal(ddsInfo(Buffer.from('not a dds')).valid, false);
  assert.equal(imageInfo(Buffer.alloc(40), 'png').valid, false);
  assert.equal(pngInfo(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0, 0, 0, 13, 73, 72, 68, 82, 0, 0, 0, 8, 0, 0, 0, 4, 8, 6])).height, 4);
  assert(isPowerOfTwo(1024) && !isPowerOfTwo(1000) && !isPowerOfTwo(0));
  const px = decodeRgba(ddsOf(8, 8, 3), 'dds');
  assert.equal(px.length, 8 * 8 * 4);
  assert.equal(decodeRgba(bc3, 'dds'), null);
});

test('Perceptual hashes: equal pictures match, different pictures differ, one changed pixel stays close', () => {
  const c1 = noiseCanvas(82, 52, 11), a = perceptualHashes(c1.rgba(), 82, 52);
  assert.deepEqual(perceptualHashes(noiseCanvas(82, 52, 11).rgba(), 82, 52), a);
  const b = perceptualHashes(noiseCanvas(82, 52, 12).rgba(), 82, 52);
  assert(phashDistance(a, b) >= 10, `distance ${phashDistance(a, b)}`);
  const near = noiseCanvas(82, 52, 11); near.px[0] = 0;
  assert(phashDistance(a, perceptualHashes(near.rgba(), 82, 52)) < 10);
  assert.equal(hamming('0000000000000000', 'ffffffffffffffff'), 64);
  assert.equal(hamming('00000000000000f0', '0000000000000000'), 4);
  assert.equal(perceptualHashes(Buffer.alloc(0), 0, 0), null);
});

test('The manifest schema rejects unknown fields, bad enums, duplicate ids and unsorted records', () => {
  const ctx = loadAssetContext({ root: path.join(template, 'mod'), game: path.join(template, 'game'), tables: TABLES, cachePath: null });
  const manifest = buildManifest(ctx, analyze(ctx)), rec = manifest.records[0];
  assert.deepEqual(validateRecord(rec), []);
  assert(validateRecord({ ...rec, extra: 1 }).some(p => p.includes('unknown field extra')));
  assert(validateRecord({ ...rec, kind: 'sticker' }).some(p => p.includes('kind sticker')));
  assert(validateRecord({ ...rec, state: 'finished' }).some(p => p.includes('state finished')));
  assert(validateRecord({ ...rec, files: [] }).some(p => p.includes('at least one file')));
  assert(validateRecord({ ...rec, files: [{ ...rec.files[0], sha256: 'abc' }] }).some(p => p.includes('64 hex')));
  assert(validateManifest({ records: [rec, rec] }).some(p => p.includes('duplicate id')));
  assert(validateManifest({ records: [manifest.records[1], manifest.records[0]] }).some(p => p.includes('not sorted')));
  assert(validateManifest({ records: [rec, { ...manifest.records[1], files: rec.files }] }).some(p => p.includes('listed by two records')));
  assert(validateManifest({}).length > 0);
});

test('The Clausewitz scan finds sprites, uses, entities and focuses', () => {
  const ctx = loadAssetContext({ root: path.join(template, 'mod'), game: path.join(template, 'game'), tables: TABLES, cachePath: null });
  const g = scanShipped(ctx.view, ctx.cfg);
  assert(g.sprites.has('GFX_focus_zin_test_a_shine'));
  assert.equal(g.sprites.get('GFX_focus_zin_test_a_shine')[0].textures.length, 3);
  assert.deepEqual(g.focuses.map(f => f.id), ['zin_test_one', 'zin_test_two', 'zin_test_three']);
  assert.deepEqual(g.focuses[1].prerequisites, ['zin_test_one']);
  assert.deepEqual(g.events.map(e => e.id), ['zin_test.1', 'zin_test.2']);
  assert.deepEqual(g.eventLinks.map(l => `${l.from}>${l.to}`), ['zin_test.1>zin_test.2']);
  assert(g.entities.has('zin_test_gfx_infantry_entity'));
  assert(g.spriteUses.some(u => u.name === 'GFX_idea_zin_test_a' && u.implicit));
  assert.equal(parseJsonl('{"a":1}\nnot json\n').errors.length, 1);
  const v = mapView(new Map([['a/b.txt', 'x']]));
  assert(v.has('a/b.txt') && !v.has('a/c.txt'));
  assert.throws(() => makeView([]).read('nope'));
});

// ----------------------------------------------------------------------------------------- negatives
test('Negative: a sprite no file defines is SPRITE_UNDEFINED', () => {
  const r = run(t => t.edit('interface/test.gui', s => s.replace('GFX_idea_zin_test_a', 'GFX_nowhere_at_all')));
  const f = find(r, 'SPRITE_UNDEFINED', 'interface/test.gui');
  assert.equal(f.length, 1); assert.equal(f[0].severity, 'error'); assert.match(f[0].message, /GFX_nowhere_at_all/);
});

test('Negative: a sprite whose texture file is missing is SPRITE_TEXTURE_MISSING', () => {
  const r = run(t => t.rm('gfx/event_pictures/zin/zin_evt_two.dds'));
  assert.equal(find(r, 'SPRITE_TEXTURE_MISSING', 'interface/test.gfx').length, 1);
  assert(r.report.counts.unresolved >= 1);
});

test('Negative: a frame count that does not divide the texture is SPRITE_FRAMES', () => {
  const r = run(t => t.edit('interface/test.gfx', s => s.replace('name = "GFX_focus_zin_test_a"\n\t\ttexturefile', 'name = "GFX_focus_zin_test_a"\n\t\tnoOfFrames = 3\n\t\ttexturefile')));
  assert.equal(find(r, 'SPRITE_FRAMES').length, 1);
});

test('Negative: an idea whose picture has no GFX_idea_ sprite is IMPLICIT_NAME_MISS', () => {
  const r = run(t => t.edit('common/ideas/test_ideas.txt', s => s.replace('zin_test_a', 'zin_test_missing')));
  const f = find(r, 'IMPLICIT_NAME_MISS');
  assert.equal(f.length, 1); assert.match(f[0].message, /GFX_idea_zin_test_missing/);
});

test('Negative: a focus icon without a _shine sprite is IMPLICIT_SHINE_MISSING', () => {
  const r = run(t => t.edit('interface/test.gfx', s => s.replace('"GFX_focus_zin_test_b_shine"', '"GFX_focus_zin_test_b_shiny"')));
  assert.equal(find(r, 'IMPLICIT_SHINE_MISSING').length, 1);
  assert.equal(find(r, 'IMPLICIT_SHINE_MISSING')[0].path, 'common/national_focus/test_tree.txt');
});

test('Negative: a focus that names a fallback sprite is FALLBACK_HIT', () => {
  const r = run(t => t.edit('common/national_focus/test_tree.txt', s => s.replace('GFX_focus_zin_test_c', 'GFX_goal_unknown')));
  assert.equal(find(r, 'FALLBACK_HIT').length, 1);
  const g = run(t => t.edit('common/national_focus/test_tree.txt', s => s.replace('cost = 5\n\t}\n\tfocus = {\n\t\tid = zin_test_two', 'cost = 5\n\t\tgfx_name_fallback = GFX_x\n\t}\n\tfocus = {\n\t\tid = zin_test_two')));
  assert(find(g, 'FALLBACK_HIT', 'test_tree.txt').some(f => f.message.includes('gfx_name_fallback')));
});

test('An engine default whose texture ZIN reskins from a reviewed generated source is not FALLBACK_HIT; a stretched plate or no manifest line still is', () => {
  // The engine fills these slots at run time, so the slot shows whatever texture stands behind the default (code_art_audit.md, R8).
  const use = t => t.edit('common/national_focus/test_tree.txt', s => s.replace('GFX_focus_zin_test_c', 'GFX_goal_unknown'));
  const reskin = ops => t => {
    use(t);
    const dds = ddsOf(94, 76, 63);
    t.put('gfx/interface/goals/goal_unknown.dds', dds);
    t.put('art/source/reskin_manifest.json', JSON.stringify({ files: [{ out: 'gfx/interface/goals/goal_unknown.dds', source: 'art/source/events/one.png', sourceSha256: sha256(t.read('art/source/events/one.png')), ops, sha256: sha256(dds) }] }));
  };
  assert.equal(find(run(reskin(['pictogram 94x76', 'contain lanczos3 222x184 to 92x76', 'dds a8r8g8b8'])), 'FALLBACK_HIT').length, 0);
  assert.equal(find(run(reskin(['frame_tile reduce 1 to 354x206', 'repeat x 173 at 156 (step 0.023)', 'dds a8r8g8b8'])), 'FALLBACK_HIT').length, 1);
  assert.equal(find(run(t => { use(t); t.put('gfx/interface/goals/goal_unknown.dds', ddsOf(94, 76, 63)); }), 'FALLBACK_HIT').length, 1);
});

test('Negative: a catalog fallback key is a warning before phase 7 and an error from phase 7', () => {
  const change = t => t.edit('common/national_focus/test_tree.txt', s => s.replace('GFX_focus_zin_test_c', 'GFX_focus_zin_generic'));
  assert.equal(find(run(change), 'FALLBACK_KEY')[0].severity, 'warning');
  assert.equal(find(run(change, { phase: 7 }), 'FALLBACK_KEY')[0].severity, 'error');
});

test('Negative: a sprite defined twice is SPRITE_DUPLICATE', () => {
  const r = run(t => t.edit('interface/test.gfx', s => s.replace(/\}\s*$/, '\tspriteType = {\n\t\tname = "GFX_zin_evt_one"\n\t\ttexturefile = "gfx/event_pictures/zin/zin_evt_two.dds"\n\t}\n}\n')));
  assert.equal(find(r, 'SPRITE_DUPLICATE').length, 1);
});

test('Negative: a ZIN sprite that points at a vanilla texture off the kept list is VANILLA_TEXTURE', () => {
  const r = run(t => t.edit('interface/test.gfx', s => s.replace(/\}\s*$/, '\tspriteType = {\n\t\tname = "GFX_zin_borrowed"\n\t\ttexturefile = "gfx/interface/vanilla_icon.dds"\n\t}\n}\n')));
  assert.equal(find(r, 'VANILLA_TEXTURE')[0].severity, 'warning');
});

test('Negative: a shipped file nothing references is ORPHAN_ASSET', () => {
  const r = run(t => t.put('gfx/interface/ideas/zin/test_orphan.dds', ddsOf(65, 67, 50)));
  const f = find(r, 'ORPHAN_ASSET');
  assert.deepEqual(f.map(x => x.path), ['gfx/interface/ideas/zin/test_orphan.dds']);
  assert.equal(r.report.counts.orphans, 1);
});

test('Negative: a DDS of the wrong size is SIZE_MISMATCH', () => {
  const r = run(t => t.put('gfx/interface/goals/zin/test_c.dds', ddsOf(90, 88, 3)));
  const f = find(r, 'SIZE_MISMATCH', 'goals/zin/test_c.dds');
  assert.equal(f.length, 1); assert.match(f[0].message, /size 90x88, expected 100x88/);
  assert.equal(find(r, 'MANIFEST_STALE').length, 1);
});

test('Negative: a DDS in the wrong format or with extra mip levels is SIZE_MISMATCH', () => {
  const bc3 = Buffer.from(ddsOf(420, 352, 5));
  bc3.writeUInt32LE(0x4, 80); bc3.write('DXT5', 84, 'ascii');
  const r = run(t => t.put('gfx/event_pictures/zin/zin_evt_one.dds', bc3));
  assert.match(find(r, 'SIZE_MISMATCH', 'zin_evt_one')[0].message, /format bc3 with 1 mip levels, expected bc1 with 1/);
  const mips = Buffer.from(ddsOf(65, 67, 4));
  mips.writeUInt32LE(mips.readUInt32LE(8) | 0x20000, 8); mips.writeUInt32LE(7, 28);
  const m = run(t => t.put('gfx/interface/ideas/zin/test_a.dds', mips));
  assert.match(find(m, 'SIZE_MISMATCH', 'ideas/zin/test_a.dds')[0].message, /a8r8g8b8 with 7 mip levels, expected a8r8g8b8 with 1/);
});

test('A unit texture passes uncompressed or as DXT5 with the full mip chain, and fails as DXT5 without mips', () => {
  const dxt5 = mipLevels => {
    const b = Buffer.from(ddsOf(1024, 1024, 6));
    b.writeUInt32LE(0x4, 80); b.write('DXT5', 84, 'ascii');
    if (mipLevels > 1) { b.writeUInt32LE(b.readUInt32LE(8) | 0x20000, 8); b.writeUInt32LE(mipLevels, 28); }
    return b;
  };
  const dir = 'gfx/models/units/zin/zin_test_unit';
  const full = run(t => t.put(`${dir}/zin_test_unit_diffuse.dds`, dxt5(11)));
  assert.equal(find(full, 'SIZE_MISMATCH', 'zin_test_unit_diffuse').length, 0);
  const bare = run(t => t.put(`${dir}/zin_test_unit_diffuse.dds`, dxt5(1)));
  assert.match(find(bare, 'SIZE_MISMATCH', 'zin_test_unit_diffuse')[0].message, /expected a8r8g8b8 with 1 or bc3 with 11/);
});

test('Negative: a texture the engine needs power-of-two is NPOT', () => {
  const r = run(t => t.put('gfx/models/units/zin/zin_test_unit/zin_test_unit_normal.dds', ddsOf(1000, 1024, 25)));
  assert.equal(find(r, 'NPOT', 'zin_test_unit_normal').length, 1);
});

test('Negative: an unreadable image is IMAGE_INVALID', () => {
  const r = run(t => t.put('gfx/interface/goals/zin/test_b.dds', bytesOf(300, 5)));
  assert.equal(find(r, 'IMAGE_INVALID', 'test_b.dds').length, 1);
});

test('Negative: one stem under two image extensions is EXT_TWIN', () => {
  const r = run(t => t.put('gfx/leaders/zin/men_male_1.tga', tgaOf(156, 210, 7)));
  assert.equal(find(r, 'EXT_TWIN').length, 1);
});

test('Negative: a sprite that names a .tga that exists only as .dds is EXT_ALIAS', () => {
  const r = run(t => t.edit('interface/test.gfx', s => s.replace('gfx/leaders/zin/men_male_2.dds', 'gfx/leaders/zin/men_male_2.tga')));
  assert.equal(find(r, 'EXT_ALIAS').length, 1);
});

test('Negative: a tag with a flag missing in one size is FLAG_MISSING (error for a real tag)', () => {
  const r = run(t => t.rm('gfx/flags/medium/Y02.tga'));
  const f = find(r, 'FLAG_MISSING', 'medium/Y02');
  assert.equal(f.length, 1); assert.equal(f[0].severity, 'error');
});

test('Negative: a flag for an undefined tag is FLAG_ORPHAN', () => {
  const r = run(t => t.put('gfx/flags/Y09.tga', tgaOf(82, 52, 77)));
  assert.equal(find(r, 'FLAG_ORPHAN', 'Y09').length, 1);
});

test('Negative: a flag of the wrong size is SIZE_MISMATCH', () => {
  const r = run(t => t.put('gfx/flags/small/Y01.tga', tgaOf(11, 7, 5)));
  assert.equal(find(r, 'SIZE_MISMATCH', 'small/Y01').length, 1);
});

test('Negative: two flags with the same bytes are UNIQ_EXACT_DUP', () => {
  const r = run(t => t.put('gfx/flags/Y02.tga', t.read('gfx/flags/Y01.tga')));
  const f = find(r, 'UNIQ_EXACT_DUP');
  assert.equal(f.length, 1); assert.equal(f[0].severity, 'error'); assert.match(f[0].message, /Y01\.tga/);
});

test('Negative: a duplicate small flag is only a warning (10x7 flags can coincide)', () => {
  const r = run(t => t.put('gfx/flags/small/Y02.tga', t.read('gfx/flags/small/Y01.tga')));
  assert.equal(find(r, 'UNIQ_EXACT_DUP')[0].severity, 'warning');
});

test('Negative: two flags that differ by one pixel are UNIQ_NEAR_DUPLICATE', () => {
  const near = Buffer.from(tgaOf(82, 52, 11)); near[18] ^= 0xff;
  const r = run(t => t.put('gfx/flags/Y02.tga', near));
  const f = find(r, 'UNIQ_NEAR_DUPLICATE');
  assert.equal(f.length, 1); assert.equal(f[0].severity, 'warning'); assert.equal(find(r, 'UNIQ_EXACT_DUP').length, 0);
});

test('Negative: the alias of the bookmark picture is not a duplicate, a stray copy is', () => {
  const same = ddsOf(180, 104, 61);
  const alias = run(t => { t.put('gfx/interface/bookmarks/zin_fourth_age.dds', same); t.put('gfx/interface/select_date_1936.dds', same); t.put('gfx/interface/select_date_1939.dds', same); });
  assert.equal(find(alias, 'UNIQ_EXACT_DUP').length, 0);
  const stray = run(t => { t.put('gfx/interface/bookmarks/zin_fourth_age.dds', same); t.put('gfx/interface/select_date_1936.dds', same); t.put('gfx/interface/bookmarks/zin_other.dds', same); });
  assert.equal(find(stray, 'UNIQ_EXACT_DUP').length, 1);
});

test('Negative: a source with no generation record is PROV_NO_GENERATION', () => {
  const r = run(t => t.edit('art/source/provenance.jsonl', s => s.split('\n').filter(l => !(l.includes('"one"') && l.includes('prompt'))).join('\n')));
  const f = find(r, 'PROV_NO_GENERATION');
  assert.equal(f.length, 1); assert.equal(f[0].path, 'art/source/events/one.png'); assert.match(f[0].message, /affects 1 shipped file/);
});

test('Negative: a source with no review line, or a rejecting last review, is PROV_UNREVIEWED', () => {
  const none = run(t => t.edit('art/source/provenance.jsonl', s => s.split('\n').filter(l => !(l.includes('"two"') && l.includes('reviewer'))).join('\n')));
  assert.equal(find(none, 'PROV_UNREVIEWED', 'events/two.png').length, 1);
  const rejected = run(t => t.edit('art/source/provenance.jsonl', s => `${s.trimEnd()}\n${JSON.stringify({ id: 'two', out: '../raw/events/two.png', sha256: sha256(fs.readFileSync(path.join(t.mod, 'art/source/events/two.png'))), accepted: false, reviewer: 'agent', kind: 'single', note: 'rejected later' })}\n`));
  assert.match(find(rejected, 'PROV_UNREVIEWED', 'events/two.png')[0].message, /rejects/);
});

test('Negative: a shipped picture that changed after its manifest line is MANIFEST_STALE', () => {
  const r = run(t => t.put('gfx/event_pictures/zin/zin_evt_one.dds', dxt1Of(420, 352, 99)));
  assert.equal(find(r, 'MANIFEST_STALE', 'zin_evt_one').length, 1);
});

test('Negative: a picture with neither a manifest line nor a source rule is PROV_NO_MANIFEST_LINE', () => {
  const r = run(t => t.put('gfx/interface/ideas/zin/test_extra.dds', ddsOf(65, 67, 51)));
  assert.equal(find(r, 'PROV_NO_MANIFEST_LINE', 'test_extra').length, 1);
});

test('Negative: a generation that references a game or mod folder is PROV_REF_FOREIGN', () => {
  const r = run(t => t.edit('art/source/provenance.jsonl', s => s.replace('"references":[],"prompt":"synthetic test picture","sha256":"' + sha256(t.read('art/source/events/one.png')), '"references":["C:/Program Files (x86)/Steam/steamapps/common/Hearts of Iron IV/gfx/x.png"],"prompt":"synthetic test picture","sha256":"' + sha256(t.read('art/source/events/one.png')))));
  assert.equal(find(r, 'PROV_REF_FOREIGN').length, 1);
});

test('Negative: a generation that references a path outside art/source is PROV_REF_OUTSIDE; the art working directory is allowed', () => {
  const sha = t => sha256(t.read('art/source/events/one.png'));
  const swap = ref => t => t.edit('art/source/provenance.jsonl', s => s.replace(`"references":[],"prompt":"synthetic test picture","sha256":"${sha(t)}`, `"references":[${JSON.stringify(ref)}],"prompt":"synthetic test picture","sha256":"${sha(t)}`));
  assert.equal(find(run(swap('D:/somewhere/else.png')), 'PROV_REF_OUTSIDE').length, 1);
  assert.equal(find(run(swap('C:/work/.tmp/zin-art/raw/flags/x.png')), 'PROV_REF_OUTSIDE').length, 0);
});

test('A generation may cite the private references of docs/reference/originals; an accepted generation of docs/assets may serve as a look reference; any other docs path is PROV_REF_OUTSIDE', () => {
  const sha = t => sha256(t.read('art/source/events/one.png'));
  const swap = ref => t => t.edit('art/source/provenance.jsonl', s => s.replace(`"references":[],"prompt":"synthetic test picture","sha256":"${sha(t)}`, `"references":[${JSON.stringify(ref)}],"prompt":"synthetic test picture","sha256":"${sha(t)}`));
  assert.equal(find(run(swap('docs/reference/originals/k118_refs/orcs/x/x_a.png')), 'PROV_REF_OUTSIDE').length, 0);
  assert.equal(find(run(swap('docs/assets/new_peoples/source_png/look.png')), 'PROV_REF_OUTSIDE').length, 0);
  assert.equal(find(run(swap('docs/design/other.png')), 'PROV_REF_OUTSIDE').length, 1);
});

test('A reference is a path string or an object with a path; both forms are checked alike', () => {
  const sha = t => sha256(t.read('art/source/events/one.png'));
  const swap = ref => t => t.edit('art/source/provenance.jsonl', s => s.replace(`"references":[],"prompt":"synthetic test picture","sha256":"${sha(t)}`, `"references":[${JSON.stringify(ref)}],"prompt":"synthetic test picture","sha256":"${sha(t)}`));
  assert.equal(find(run(swap({ path: 'art/source/events/two.png', role: 'style_anchor', url: 'https://example.invalid/x.png' })), 'PROV_REF_OUTSIDE').length, 0);
  assert.equal(find(run(swap({ path: 'D:/somewhere/else.png', role: 'subject_anchor' })), 'PROV_REF_OUTSIDE').length, 1);
  assert.equal(find(run(swap({ path: 'docs/reference/originals/k118_refs/orcs/x/x_a.png', role: 'subject_anchor' })), 'PROV_REF_OUTSIDE').length, 0);
});

test('Owner drawings are cited by logical id: a stem named by a transcription card is accepted, any other is PROV_REF_UNKNOWN_DRAWING', () => {
  const sha = t => sha256(t.read('art/source/events/one.png'));
  const swap = ref => t => t.edit('art/source/provenance.jsonl', s => s.replace(`"references":[],"prompt":"synthetic test picture","sha256":"${sha(t)}`, `"references":[${JSON.stringify(ref)}],"prompt":"synthetic test picture","sha256":"${sha(t)}`));
  const listed = run(swap('owner-drawing:IMG_20261023_113707'));
  assert.equal(find(listed, 'PROV_REF_OUTSIDE').length, 0);
  assert.equal(find(listed, 'PROV_REF_UNKNOWN_DRAWING').length, 0);
  assert.equal(find(run(swap('owner-drawing:IMG_20261023_114713_1')), 'PROV_REF_UNKNOWN_DRAWING').length, 0);
  assert.equal(find(run(swap('owner-drawing:IMG_20269999_000001')), 'PROV_REF_UNKNOWN_DRAWING').length, 1);
});

test('Negative: a shipped file equal to an installed game file is VANILLA_COPY, under any name', () => {
  const stolen = run(t => t.put('gfx/interface/ideas/zin/stolen.dds', fs.readFileSync(path.join(t.game, 'gfx/interface/vanilla_icon.dds'))));
  const f = find(stolen, 'VANILLA_COPY', 'stolen.dds');
  assert.equal(f.length, 1); assert.match(f[0].message, /gfx\/interface\/vanilla_icon\.dds/);
  const samePath = run(t => t.put('gfx/interface/vanilla_icon.dds', fs.readFileSync(path.join(t.game, 'gfx/interface/vanilla_icon.dds'))));
  assert.equal(find(samePath, 'VANILLA_COPY', 'gfx/interface/vanilla_icon.dds').length, 1);
});

test('Negative: a file that replaces a vanilla path with another shape is REPLACE_SHAPE', () => {
  const r = run(t => t.put('gfx/interface/vanilla_icon.dds', ddsOf(32, 32, 62)));
  const f = find(r, 'REPLACE_SHAPE', 'vanilla_icon.dds');
  assert.equal(f.length, 1); assert.match(f[0].message, /size 32x32 vs 64x64/);
  assert.equal(find(r, 'VANILLA_COPY').length, 0);
});

test('A file of the interface reskin manifest is held to the vanilla size only, not to its format or mip count', () => {
  const manifest = JSON.stringify({ files: [{ out: 'gfx/interface/vanilla_icon.dds', source: 'art/source/ui/reskin/x.png', sourceSha256: '0', sha256: '0' }] });
  const r = run(t => { t.put('art/source/reskin_manifest.json', manifest); t.put('gfx/interface/vanilla_icon.dds', ddsOf(32, 32, 62)); });
  const f = find(r, 'REPLACE_SHAPE', 'vanilla_icon.dds');
  assert.equal(f.length, 1); assert.match(f[0].message, /size 32x32 vs 64x64/); assert.doesNotMatch(f[0].message, /format|mips/);
});

test('Negative: a missing mesh, texture or animation file breaks the entity chain', () => {
  const model = 'gfx/models/units/zin/zin_test_unit';
  assert.equal(find(run(t => t.rm(`${model}/zin_test_unit.mesh`)), 'MESH_FILE_MISSING').length, 1);
  assert.equal(find(run(t => t.rm(`${model}/zin_test_unit_normal.dds`)), 'MESH_TEXTURE_MISSING').length, 1);
  assert.equal(find(run(t => t.rm(`${model}/zin_test_unit_move.anim`)), 'ANIMATION_FILE_MISSING').length, 1);
});

test('Negative: an animation type no entry defines is ANIMATION_UNDEFINED', () => {
  const r = run(t => t.edit('gfx/entities/zin_test_units.gfx', s => s.replace('zin_test_unit_move_animation', 'zin_test_unit_run_animation')));
  assert.equal(find(r, 'ANIMATION_UNDEFINED').length, 1);
});

test('Negative: an entity state that plays an animation its mesh lacks is STATE_ANIMATION_MISSING', () => {
  const r = run(t => t.edit('gfx/entities/zin_test_units.asset', s => s.replace('animation = "move"', 'animation = "run"')));
  assert.equal(find(r, 'STATE_ANIMATION_MISSING').length, 1);
});

test('Negative: an entity that names an unknown mesh or clone is flagged', () => {
  assert.equal(find(run(t => t.edit('gfx/entities/zin_test_units.asset', s => s.replace('pdxmesh = "zin_test_unit_mesh"', 'pdxmesh = "nothing_mesh"'))), 'ENTITY_MESH_UNDEFINED').length, 1);
  const clone = run(t => t.edit('gfx/entities/zin_test_units.asset', s => `${s}entity = { name = "zin_test_clone" clone = "NOPE_entity" }\n`));
  assert.equal(find(clone, 'ENTITY_CLONE_UNDEFINED').length, 1);
});

test('Negative: a graphical culture without its infantry entity is CULTURE_ENTITY_MISSING', () => {
  const r = run(t => t.edit('common/graphicalculturetype.txt', s => `${s}zin_lost_gfx\n`));
  assert.equal(find(r, 'CULTURE_ENTITY_MISSING').length, 1);
});

test('Negative: a sound effect no asset defines is SOUND_UNDEFINED', () => {
  const r = run(t => t.edit('gfx/entities/zin_test_units.asset', s => s.replace('infantry_move_animation', 'horn_that_does_not_exist')));
  assert.equal(find(r, 'SOUND_UNDEFINED').length, 1);
  assert.equal(find(run(t => t.edit('interface/test.gui', s => s.replace('click_default', 'click_missing'))), 'SOUND_UNDEFINED').length, 1);
});

test('Negative: a window font no bitmapfont defines is FONT_UNDEFINED', () => {
  const r = run(t => t.edit('interface/test.gui', s => s.replace('font = "hoi_18mbs"', 'font = "hoi_99"')));
  assert.equal(find(r, 'FONT_UNDEFINED').length, 1);
});

test('Negative: a window text key with no value is LOC_KEY_MISSING; a text icon with no sprite is TEXTICON_MISSING', () => {
  assert.equal(find(run(t => t.edit('interface/test.gui', s => s.replace('ZIN_TEST_TEXT', 'ZIN_NO_SUCH_KEY'))), 'LOC_KEY_MISSING').length, 1);
  const icon = run(t => t.put('localisation/english/zin_test_l_english.yml', yml([['ZIN_TEST_BUTTON', 'Open £zin_ghost_icon'], ['ZIN_TEST_TEXT', 'Text']])));
  assert.equal(find(icon, 'TEXTICON_MISSING').length, 1);
  assert.equal(find(run(t => t.put('localisation/english/zin_test_l_english.yml', yml([['ZIN_TEST_BUTTON', 'Open'], ['ZIN_TEST_TEXT', '']]))), 'LOC_EMPTY').length, 1);
});

test('A copied base window keeps the base game\'s placeholder texts: a text the base file carries in the same element under the same key is no LOC_KEY_MISSING; any other is', () => {
  const gui = texts => `guiTypes = {\n\tcontainerWindowType = {\n\t\tname = "copied_window"\n${texts.map(([n, k, t]) => `\t\tinstantTextboxType = {\n\t\t\tname = "${n}"\n\t\t\t${k} = "${t}"\n\t\t}\n`).join('')}\t}\n}\n`;
  const r = run(t => {
    t.putGame('interface/copied.gui', gui([['unit_name', 'text', 'Maus'], ['leader', 'text', 'Mr.']]));
    // the same placeholders where the base has them, one moved to another element, one under another key, and one new key
    t.put('interface/copied.gui', gui([['unit_name', 'text', 'Maus'], ['leader', 'text', 'Mr.'], ['other_name', 'text', 'Maus'], ['leader', 'pdx_tooltip', 'Mr.'], ['fresh', 'text', 'ZIN_NO_SUCH_KEY']]));
  });
  // the texts stand on lines 6, 10, 14, 18 and 22: the two base placeholders in their own elements (6, 10) pass, the rest are missing keys
  assert.deepEqual(find(r, 'LOC_KEY_MISSING', 'copied.gui').map(f => Number(f.message.match(/line (\d+)/)[1])).sort((a, b) => a - b), [14, 18, 22]);
});

test('Negative: a localisation file without a byte order mark is LOC_ENCODING', () => {
  const r = run(t => t.put('localisation/english/zin_test_l_english.yml', 'l_english:\n ZIN_TEST_BUTTON:0 "Open"\n ZIN_TEST_TEXT:0 "Text"\n'));
  assert.equal(find(r, 'LOC_ENCODING').length, 1);
});

test('Negative: a portrait of the wrong size is PORTRAIT_SIZE', () => {
  const r = run(t => t.put('gfx/leaders/zin/men_male_2.dds', ddsOf(100, 100, 8)));
  assert.equal(find(r, 'PORTRAIT_SIZE').length, 1);
});

test('Negative: a focus sharing an icon with its prerequisite, or one icon past the tree cap', () => {
  const pre = run(t => t.edit('common/national_focus/test_tree.txt', s => s.replace('GFX_focus_zin_test_b', 'GFX_focus_zin_test_a')));
  assert.equal(find(pre, 'UNIQ_ICON_PREREQUISITE').length, 1);
  const cap = run(t => t.edit('common/national_focus/test_tree.txt', s => s.replaceAll('GFX_focus_zin_test_b', 'GFX_focus_zin_test_a').replaceAll('GFX_focus_zin_test_c', 'GFX_focus_zin_test_a')));
  assert.equal(find(cap, 'UNIQ_ICON_TREE_CAP').length, 1);
  assert.equal(find(cap, 'UNIQ_ICON_TREE_CAP')[0].severity, 'error');
});

test('Negative: findings in interim and bridge files are warnings', () => {
  const r = run(t => { t.rm('common/national_focus/test_tree.txt'); t.put('common/national_focus/zz_zin_interim_tree.txt', 'focus_tree = { id = zin_interim focus = { id = a icon = GFX_focus_zin_test_a } focus = { id = b icon = GFX_focus_zin_test_a prerequisite = { focus = a } } focus = { id = c icon = GFX_focus_zin_test_a } }\n'); });
  const f = find(r, 'UNIQ_ICON_TREE_CAP');
  assert.equal(f.length, 1); assert.equal(f[0].severity, 'warning');
});

test('Negative: two events one step apart that share a picture are UNIQ_EVENT_CHAIN', () => {
  const r = run(t => t.edit('events/test_events.txt', s => s.replace('GFX_zin_evt_two', 'GFX_zin_evt_one')));
  assert.equal(find(r, 'UNIQ_EVENT_CHAIN').length, 1);
  // An event that fires itself is no chain: one event, one picture.
  const pulse = run(t => t.edit('events/test_events.txt', s => s.replace('name = zin_test.2.a', 'name = zin_test.2.a\n\t\tcountry_event = { id = zin_test.2 days = 7 }')));
  assert.equal(find(pulse, 'UNIQ_EVENT_CHAIN').length, 0);
});

test('Negative: one generic portrait twice in a country, or past the pool cap', () => {
  const twice = run(t => t.edit('common/characters/test_chars.txt', s => s.replace(/\}\s*$/, '\tY01_second = {\n\t\tname = Y01_second\n\t\tportraits = { civilian = { large = GFX_zin_portrait_men_male_1 } }\n\t}\n}\n')));
  assert.equal(find(twice, 'UNIQ_PORTRAIT_COUNTRY').length, 1);
  const extra = [3, 4, 5, 6, 7].map(n => `\tY0${n}_x = {\n\t\tname = Y0${n}_x\n\t\tportraits = { civilian = { large = GFX_zin_portrait_men_male_1 } }\n\t}\n`).join('');
  const pool = run(t => t.edit('common/characters/test_chars.txt', s => s.replace(/\}\s*$/, `${extra}}\n`)));
  const f = find(pool, 'UNIQ_PORTRAIT_POOL');
  assert.equal(f.length, 1); assert.match(f[0].message, /GFX_zin_portrait_men_male_1 serves 6 characters/);
  // Mechanic figures with no country tag (zin_<name>, recruited by script) are in no start roster; one character with two roles counts once.
  const figures = run(t => t.edit('common/characters/test_chars.txt', s => s.replace(/\}\s*$/, '\tzin_figure_a = {\n\t\tname = zin_figure_a\n\t\tportraits = { civilian = { large = GFX_zin_portrait_men_male_2 } army = { large = GFX_zin_portrait_men_male_2 } }\n\t}\n\tzin_figure_b = {\n\t\tname = zin_figure_b\n\t\tportraits = { civilian = { large = GFX_zin_portrait_men_male_2 } }\n\t}\n}\n')));
  assert.equal(find(figures, 'UNIQ_PORTRAIT_COUNTRY').length, 0);
});

test('Negative: a default.map that names a missing file is MAP_FILE_MISSING', () => {
  const r = run(t => t.put('map/default.map', 'provinces = "provinces_that_do_not_exist.bmp"\n'));
  assert.equal(find(r, 'MAP_FILE_MISSING').length, 1);
});

test('Without the installed game, vanilla references are skipped and a warning says so', () => {
  const r = run(() => {}, { noGame: true });
  assert.equal(find(r, 'VANILLA_ABSENT').length, 1);
  assert.equal(find(r, 'SPRITE_UNDEFINED').length, 0);
  assert.equal(find(r, 'VANILLA_COPY').length, 0);
});

// ------------------------------------------------------------------------------------------ baseline
test('The baseline accepts known errors that carry a reason and fails only new ones', () => {
  const why = { reasonOf: () => 'Needs new art: docs/plans/zin-art/pending_from_integration.md' };
  const clean = run();
  assert.deepEqual(newFindings(clean.report, baselineOf(clean.report, why)), []);
  const broken = run(t => t.edit('interface/test.gui', s => s.replace('GFX_idea_zin_test_a', 'GFX_nowhere_at_all')));
  const fresh = newFindings(broken.report, baselineOf(clean.report, why));
  assert.deepEqual(fresh.map(f => f.code), ['SPRITE_UNDEFINED']);
  assert.deepEqual(newFindings(broken.report, baselineOf(broken.report, why)), []);
  assert.deepEqual(fixedFindings(clean.report, baselineOf(broken.report, why)).map(f => f.code), ['SPRITE_UNDEFINED']);
  assert.equal(newFindings(broken.report, null).length, 1);
  const base = baselineOf(broken.report, why);
  assert(base.findings.every(f => f.severity === 'error' && f.reason));
  // Negative: an entry without a reason accepts nothing, and a regenerated baseline keeps the reasons it had.
  assert.equal(baselineOf(broken.report).findings.length, 0);
  const listed = { findings: base.findings.map(({ reason, ...f }) => f) };
  assert.deepEqual(newFindings(broken.report, listed).map(f => f.code), ['SPRITE_UNDEFINED']);
  assert.deepEqual(baselineOf(broken.report, { previous: base }).findings.map(f => f.reason), base.findings.map(f => f.reason));
  assert.match(summaryText(broken.report), /1 errors/);
});

test('The report is deterministic and sorted by severity, code and path', () => {
  const a = run(t => t.edit('interface/test.gui', s => s.replace('GFX_idea_zin_test_a', 'GFX_nowhere_at_all'))), b = run(t => t.edit('interface/test.gui', s => s.replace('GFX_idea_zin_test_a', 'GFX_nowhere_at_all')));
  assert.equal(JSON.stringify(a.report), JSON.stringify(b.report));
  const order = ['error', 'warning', 'info'];
  const keys = a.report.findings.map(f => order.indexOf(f.severity));
  assert.deepEqual(keys, [...keys].sort((x, y) => x - y));
});

// The portrait plan (data/world/portrait_pools.json, modules/portraits.mjs): coverage of the roster, the sources of every portrait,
// the assignment and the builder check (docs/plans/zin-art/portraits_handoff.md).
test('Portrait plan: every roster character is named, pooled or held exactly once', async () => {
  const P = await import('./modules/portraits.mjs'), { loadCharacterData } = await import('./modules/characters.mjs');
  const plan = P.loadPortraitPools();
  const roster = loadCharacterData().flatMap(r => [r.ruler, r.heir, ...r.advisors, ...r.commanders, ...(r.figures ?? [])]).filter(c => c?.id).map(c => c.id);
  // A held character with a fallback pool is listed in that pool too; only the held entries are counted here.
  const planned = [...plan.named.map(n => n.id), ...(plan.emblems ?? []).flatMap(e => e.characters), ...plan.pools.flatMap(p => p.characters.map(c => c.id)), ...plan.held.filter(h => h.status === 'held').flatMap(h => h.characters.map(c => c.id))];
  assert.equal(new Set(planned).size, planned.length, 'no character is planned twice');
  // Every roster character, the pre-built heirs of data/world/heirs.json included, is planned in a pool or as a named or held portrait.
  assert.deepEqual(roster.filter(id => !planned.includes(id)), [], 'every roster character is planned');
  // A mechanic figure (Kusven, recruited by the Zol slice) is planned here but not on the roster.
  const mechanic = plan.named.filter(n => n.mechanic).map(n => n.id);
  assert.deepEqual(planned.filter(id => !roster.includes(id) && !mechanic.includes(id)), [], 'every planned character is on the roster');
});

test('Portrait plan: every portrait has a source sheet under art/source/ and a valid cell; pool sizes match their members', async () => {
  const P = await import('./modules/portraits.mjs'), { ZIN } = await import('./lib/paths.mjs');
  const plan = P.loadPortraitPools();
  for (const n of plan.named) assert.ok(fs.existsSync(path.join(ZIN, n.source)), `${n.id} source ${n.source}`);
  for (const e of plan.emblems ?? []) assert.ok(fs.existsSync(path.join(ZIN, e.source)), `${e.id} source ${e.source}`);
  for (const p of plan.pools) {
    assert.equal(p.members.length, p.size, `${p.key} has one member per portrait`);
    assert.ok(p.characters.length >= p.size, `${p.key} has at least one character per portrait`);
    for (const m of p.members) {
      assert.ok(fs.existsSync(path.join(ZIN, m.source)), `${m.sprite} source ${m.source}`);
      // A sheet member names its cell; a redrawn single picture (art/source/portraits/v5/) has none.
      if (m.cell === null) assert.match(m.source, /^art\/source\/portraits\/v5\//, `${m.sprite} single picture ${m.source}`);
      else assert.ok(Number.isInteger(m.cell) && m.cell >= 0 && m.cell <= 3, `${m.sprite} cell ${m.cell}`);
    }
  }
  assert.equal(P.tablePortraits(plan).size, plan.named.length + (plan.emblems ?? []).length + plan.pools.reduce((n, p) => n + p.members.length, 0));
});

test('Portrait assignment: named figures keep their own portrait, pool characters a member of their pool, never twice in a realm, within the cap', async () => {
  const P = await import('./modules/portraits.mjs');
  const plan = P.loadPortraitPools(), assigned = P.assignPortraits(plan);
  for (const n of plan.named) assert.equal(assigned.get(n.id), n.sprite, n.id);
  for (const e of plan.emblems ?? []) for (const id of e.characters) assert.equal(assigned.get(id), e.sprite, id);
  const realmOf = new Map(), uses = new Map();
  for (const p of plan.pools) {
    const members = new Set(p.members.map(m => m.sprite));
    for (const c of p.characters) {
      const s = assigned.get(c.id);
      assert.ok(members.has(s), `${c.id} wears a portrait of ${p.key}`);
      const realm = realmOf.get(c.tag) ?? realmOf.set(c.tag, new Set()).get(c.tag);
      assert.ok(!realm.has(s), `${c.id}: ${c.tag} does not share ${s}`);
      realm.add(s); uses.set(s, (uses.get(s) ?? 0) + 1);
    }
    const served = p.characters.length, allowance = Math.min(P.SERVE_CAP, Math.ceil(served / p.size) + 1);
    for (const m of p.members) assert.ok((uses.get(m.sprite) ?? 0) <= allowance, `${m.sprite} serves at most ${allowance}`);
  }
  // Horos is story only (K56): no character, no pool portrait, no owner-pending portrait. Einar, Varner, Golbran and Aurevan wear their
  // named portraits (K43, K44, K126); Einar's later states are mechanic entries swapped by the journey (data/mech_journey_einar.json portraits).
  for (const id of ['zin_horos']) assert.ok(!plan.named.some(n => n.id === id) && !assigned.has(id), id);
  for (const id of ['zin_einar', 'zin_einar_armoured', 'zin_einar_maimed', 'zin_einar_crowned', 'zin_varner', 'zin_golbran', 'zin_aurevan']) assert.ok(plan.named.some(n => n.id === id), `${id} has a named portrait`);
  assert.deepEqual(plan.ownerPending, [], 'K126 answered the pending named portraits (Q-32)');
});

test('Portrait check: a realm sharing a portrait, a pool past its allowance and a realm holding a whole pool are caught', async () => {
  const P = await import('./modules/portraits.mjs');
  const member = (n, sprite) => ({ n, sprite, file: `gfx/leaders/zin/${sprite}.dds`, source: 'art/source/x.png', cell: 0 });
  const plan = {
    named: [{ id: 'zin_named', sprite: 'GFX_zin_portrait_zin_named', file: 'gfx/leaders/zin/lore/zin_named.dds', source: 'art/source/n.png' }],
    pools: [{ key: 'k.men.male', size: 2, characters: [{ id: 'a', tag: 'X' }, { id: 'b', tag: 'X' }, { id: 'c', tag: 'Y' }], members: [member(1, 'GFX_m_1'), member(2, 'GFX_m_2')] }],
  };
  const shared = P.portraitProblems(plan, [{ id: 'a', tag: 'X', sprite: 'GFX_m_1' }, { id: 'b', tag: 'X', sprite: 'GFX_m_1' }, { id: 'c', tag: 'Y', sprite: 'GFX_m_2' }]);
  assert.ok(shared.some(p => /share the portrait GFX_m_1/.test(p)), shared.join(' | '));
  assert.deepEqual(P.portraitProblems(plan, [{ id: 'a', tag: 'X', sprite: 'GFX_m_1' }, { id: 'c', tag: 'Y', sprite: 'GFX_m_2' }]), []);
  const crowd = Array.from({ length: 12 }, (_, i) => ({ id: `z${i}`, tag: `T${i}`, sprite: 'GFX_m_1' }));
  assert.ok(P.portraitProblems({ named: [], pools: [{ key: 'k.men.male', size: 1, characters: [], members: [member(1, 'GFX_m_1')] }] }, crowd).some(p => /allows 5/.test(p)));
  const whole = { named: [], pools: [{ key: 'k.men.male', size: 1, characters: [{ id: 'a', tag: 'X' }, { id: 'b', tag: 'X' }], members: [member(1, 'GFX_m_1')] }] };
  assert.throws(() => P.assignPortraits(whole), /no free portrait for b in realm X/);
});
