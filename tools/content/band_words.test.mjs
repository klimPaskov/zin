// The band words of the mechanics' scripted localisation carry the tone of their band (owner answer 194; lib/value_colours.mjs, docs/plans/interface_r3/kit.md,
// "Values in text"): §Y for a safe or neutral band, §O for a warning band, §R for a crisis band, written in the word's own localisation key and never in the
// scripted_localisation file. Each module's bands are the ones its spec defines. Interface round 3, lane C.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { Staged } from './lib/core.mjs';
import { ZIN } from './lib/paths.mjs';
import { countryTable } from './lib/roster.mjs';
import { makeRoster } from './lib/mech_journey_lib.mjs';
import { buildWorldTension } from './modules/world_tension.mjs';
import { buildEinarWatchGui } from './modules/mech_einar_watch_gui.mjs';
import { buildElves } from './modules/mech_elves.mjs';
import { buildLerendor } from './modules/mech_lerendor.mjs';
import { buildVolgan } from './modules/mech_volgan.mjs';
import { buildPowersUi } from './modules/mech_powers_ui.mjs';
import { zolGui } from './lib/mech_court_gui.mjs';

// the text of a localisation key in a set of staged yml files (the first file that has it)
const yml = staged => { const all = [...staged.files].filter(([p]) => /\.yml$/.test(p)).map(([, b]) => b.toString('utf8')); return key => { for (const t of all) { const m = new RegExp(`^ ${key}:[0-9]* "(.*)"\\s*$`, 'm').exec(t); if (m) return m[1]; } throw new Error(`no localisation key ${key}`); }; };
// the text is wholly one tone's span, or starts with it (a band word with its sentence after)
const tone = (text, code, label) => assert.match(text, new RegExp(`^§${code}[^§]+§!`), `${label} starts with §${code}: ${text}`);
const bands = (get, rows) => { for (const [key, code] of rows) tone(get(key), code, key); };

test('the Dark Lands: the border band (Quiet, Uneasy, Bloody, On the brink) and a hold\'s sway band (Free, Courted, Pressed, Under the Yoke)', () => {
  const loc = JSON.parse(readFileSync(new URL('./data/mech_regions_dark.json', import.meta.url), 'utf8')).text;
  // docs/specs/04_mechanics/dark_lands.md section 2: Uneasy is the ordinary armed peace, Bloody lets border clashes happen, On the brink gives each raid a casus belli;
  // section 5: sway under 50 is no yoke, Pressed (50 to 79) is the yoke's threshold, Under the Yoke is the tributary
  bands(k => loc[k], [['zin_dark_band_quiet', 'Y'], ['zin_dark_band_uneasy', 'Y'], ['zin_dark_band_bloody', 'O'], ['zin_dark_band_brink', 'R'],
    ['zin_dark_sway_free', 'Y'], ['zin_dark_sway_courted', 'Y'], ['zin_dark_sway_pressed', 'O'], ['zin_dark_sway_yoked', 'R']]);
});

test('Zol\'s Mistake: the Presence\'s band word is amber when Faint and gold in the other three bands', () => {
  const loc = new Map();
  zolGui.scriptedLoc(undefined, loc);
  const get = k => { assert.ok(loc.has(k), `${k} is written`); return loc.get(k); };
  bands(get, [['ZIN_MISTAKE_BAND_FAINT', 'O'], ['ZIN_MISTAKE_BAND_STIRRING', 'Y'], ['ZIN_MISTAKE_BAND_WAKING', 'Y'], ['ZIN_MISTAKE_BAND_GATHERED', 'Y']]);
});

test('the Gathering Dark: the tier names are gold, gold, amber (the last but one) and red (the last), as the Aoaz bar draws its value', async () => {
  const staged = new Staged();
  await buildWorldTension(staged, { countries: countryTable() });
  const get = yml(staged);
  bands(get, [['zin_world_gd_tier_1_name', 'Y'], ['zin_world_gd_tier_2_name', 'Y'], ['zin_world_gd_tier_3_name', 'O'], ['zin_world_gd_tier_4_name', 'R']]);
});

test('the Stranger\'s Road: Dark is red, Faint amber and Clear, Bright and Certain gold; the clarity value draws an ink face on its vellum', async () => {
  const data = JSON.parse(readFileSync(new URL('./data/mech_watch.json', import.meta.url), 'utf8'));
  const staged = new Staged();
  await buildEinarWatchGui(staged, { data });
  const get = yml(staged);
  bands(get, [['zin_road_clarity_dark', 'R'], ['zin_road_clarity_faint', 'O'], ['zin_road_clarity_clear', 'Y'], ['zin_road_clarity_bright', 'Y'], ['zin_road_clarity_certain', 'Y']]);
  const gui = staged.files.get('interface/zin_road.gui').toString();
  const at = gui.indexOf('name = "zin_road_clarity_value"');
  assert.ok(at >= 0 && /font = "zin_ink_18mbs"/.test(gui.slice(at, at + 400)), 'the clarity value box draws zin_ink_18mbs');
});

test('the Narrow Strait: the treaty standing words are gold (Trusted), gold (Strained) and red (Broken faith); the six holds\' leans are gold, a stance', async () => {
  const countries = countryTable();
  const staged = new Staged();
  await buildElves(staged, { countries, wards: true });
  await buildLerendor(staged, { countries });
  await buildVolgan(staged, { countries });
  await buildPowersUi(staged, { countries });
  const get = yml(staged);
  bands(get, [['ZIN_STRAIT_BAND_TRUSTED', 'Y'], ['ZIN_STRAIT_BAND_STRAINED', 'Y'], ['ZIN_STRAIT_BAND_BROKEN', 'R']]);
  for (const hold of ['EEKEDOR', 'TOLVAEL', 'MOLOT', 'REN', 'MINA', 'HOLD']) for (let i = 1; i <= 5; i++) tone(get(`ZIN_STRAIT_LEAN_${hold}_${i}`), 'Y', `ZIN_STRAIT_LEAN_${hold}_${i}`);
});
