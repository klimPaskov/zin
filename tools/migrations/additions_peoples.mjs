// Wave W1 of the roster additions (docs/plans/owner_review_20261105/additions_content_plan.md): merges the peoples, tongues and
// lore of tools/migrations/additions/ into the world data, deterministically and idempotently.
//
//   1. Languages: every file of additions/languages/ into data/world/languages.json (`languages`, the isolates family) with the
//      default pattern table, and a number in data/cultures_game.json `language_ids`.
//   2. Cultures and faiths of additions/peoples.mjs into data/world/cultures.json (the bible rows) and data/cultures_game.json
//      (spirits, modifiers, mappings; numbers after the last), with an `unused` note while no realm holds the culture yet, and
//      the kinds without a tongue of their own in `no_language_cultures`.
//   3. The addition rows of data/world/roster.json: people (the seven drawn realms that change), kind, culture, second culture,
//      tongue, faith and calendar, and the roots and sign of additions/lore/<region>.json (K67, labelled proposed).
//
//   node tools/migrations/additions_peoples.mjs            dry run: prints the counts and the new vocabulary sizes
//   node tools/migrations/additions_peoples.mjs --apply    writes the four data files
//
// cultures_game.json is laid out by hand, so its entries are written as text in its own layout; the other files are plain JSON.
// lib/roster.mjs GAME_PEOPLE and checks/cultures_check.mjs SPEC_COUNTS are kept by hand from the dry run's report.
import { readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { CULTURES, FAITHS, KITS, PEOPLE_CULTURE, ROWS } from './additions/peoples.mjs';
import { LANGUAGE_DIR, specFiles } from './additions/languages.mjs';
import { loadLore } from './additions/lore_check.mjs';
import { carryW1 } from './roster_additions.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const DATA = path.join(here, '../content/data');
const FILES = { roster: path.join(DATA, 'world/roster.json'), world: path.join(DATA, 'world/cultures.json'), languages: path.join(DATA, 'world/languages.json'), game: path.join(DATA, 'cultures_game.json') };
const readJson = f => JSON.parse(readFileSync(f, 'utf8'));
const indentOf = text => /\n( +)"/u.exec(text)?.[1]?.length ?? 1;
const OWN = 'its own faith, outside the twelve';
const PEOPLE_DECISION = 'W1 (K84; lead decisions of 8 November 2026)';

// ------------------------------------------------------------------------------------------------ cultures_game.json as text
const q = v => JSON.stringify(v);
const inline = o => `{ ${Object.entries(o).map(([k, v]) => `${q(k)}: ${Array.isArray(v) ? `[${v.map(q).join(', ')}]` : q(v)}`).join(', ')} }`;
function cultureBlock(key, g) {
  const lines = [
    `${q('id')}: ${g.id}, ${q('adjective')}: ${q(g.adjective)}, ${q('icon')}: ${q(g.icon)}, ${q('magic')}: ${q(g.magic)},`,
    `${q('spirit')}: ${q(g.spirit)},`, `${q('spirit_desc')}: ${q(g.spirit_desc)},`, `${q('text')}: ${q(g.text)},`,
    `${q('modifier')}: ${inline(g.modifier)},`,
    `${q('flag')}: ${inline(g.flag)}, ${q('building')}: ${q(g.building)}, ${q('music')}: ${q(g.music)}, ${q('unit_group')}: ${q(g.unit_group)}${g.unused ? ',' : ''}`,
    ...(g.unused ? [`${q('unused')}: ${q(g.unused)}`] : []),
  ];
  return `    ${q(key)}: {\n${lines.map(l => `      ${l}`).join('\n')}\n    }`;
}
function faithBlock(key, f) {
  const fest = `[${f.festivals.map(x => inline(x)).join(', ')}]`;
  const lines = [
    `${q('id')}: ${f.id}, ${q('icon')}: ${q(f.icon)}, ${q('clergy')}: ${q(f.clergy)},`,
    `${q('spirit_desc')}: ${q(f.spirit_desc)},`, `${q('text')}: ${q(f.text)},`,
    `${q('modifier')}: ${inline(f.modifier)},`, `${q('festivals')}: ${fest},`, `${q('holy_sites')}: ${q(f.holy_sites)}`,
  ];
  return `    ${q(key)}: {\n${lines.map(l => `      ${l}`).join('\n')}\n    }`;
}
// Replace an entry of a two-space-indented object member, or append it before the object's closing brace.
function upsertBlock(text, sectionKey, key, block) {
  const start = text.indexOf(`\n  ${q(sectionKey)}: {`);
  if (start < 0) throw new Error(`cultures_game.json has no ${sectionKey}`);
  const end = text.indexOf('\n  }', start + 1);
  const at = text.indexOf(`\n    ${q(key)}: {`, start);
  if (at > start && at < end) {
    const close = text.indexOf('\n    }', at + 1) + '\n    }'.length;
    return text.slice(0, at + 1) + block + text.slice(close);
  }
  return `${text.slice(0, end)},\n${block}${text.slice(end)}`;
}
function setLine(text, key, value) {
  const re = new RegExp(`\\n  ${q(key)}: \\[[^\\]]*\\]`, 'u');
  if (!re.test(text)) throw new Error(`cultures_game.json has no ${key} line`);
  return text.replace(re, `\n  ${q(key)}: ${q(value).replace(/","/gu, '", "')}`);
}
function setLanguageIds(text, ids) {
  const start = text.indexOf(`\n  ${q('language_ids')}: {`), end = text.indexOf('\n  }', start + 1);
  const entries = Object.entries(ids).map(([k, v]) => `${q(k)}: ${v}`), rows = [];
  for (let i = 0; i < entries.length; i += 8) rows.push(`    ${entries.slice(i, i + 8).join(', ')}`);
  return `${text.slice(0, start)}\n  ${q('language_ids')}: {\n${rows.join(',\n')}${text.slice(end)}`;
}

// ------------------------------------------------------------------------------------------------------------ the merge
export function mergePeoples({ roster = readJson(FILES.roster), world = readJson(FILES.world), languages = readJson(FILES.languages), gameText = readFileSync(FILES.game, 'utf8') } = {}) {
  const game = JSON.parse(gameText), report = { languages: [], cultures: [], faiths: [], rows: 0, lore: 0, peopleChanged: [], problems: [] };
  // 1. languages
  const specs = specFiles().map(f => JSON.parse(readFileSync(path.join(LANGUAGE_DIR, f), 'utf8')));
  const ids = { ...game.language_ids };
  let nextLanguage = Math.max(...Object.values(ids)) + 1;
  for (const lang of specs) {
    const { samples, measured_capacity: capacity, place_patterns: patterns, ...rest } = lang;
    const out = { ...rest, place_patterns: patterns ?? languages.generator.default_patterns, samples: samples ?? { places: [], persons: [] }, measured_capacity: capacity ?? null };
    // the field order of the existing entries
    const order = Object.keys(languages.languages.yetic);
    languages.languages[lang.id] = Object.fromEntries([...order.filter(k => k in out), ...Object.keys(out).filter(k => !order.includes(k))].map(k => [k, out[k]]));
    if (!languages.families.isolates.members.includes(lang.id)) languages.families.isolates.members.push(lang.id);
    if (!(lang.id in ids)) ids[lang.id] = nextLanguage++;
    report.languages.push(lang.id);
  }
  // 2. faiths and cultures
  let nextFaith = Math.max(...Object.values(game.faiths).map(f => f.id)) + 1;
  for (const f of FAITHS) {
    world.faiths[f.key] = { name: f.name, short: f.short, kind: f.kind, belief: f.belief, sites: f.sites, clergy: f.clergy ?? 'None.', festivals: f.festivals.length ? f.festivals.map(x => (x.month ? `${x.name} (${x.month})` : x.name)).join(', ') : 'None.' };
    const g = { id: game.faiths[f.key]?.id ?? nextFaith++, icon: f.icon, clergy: f.clergy, spirit_desc: f.spirit_desc, text: f.text, modifier: f.modifier, festivals: f.festivals, holy_sites: [] };
    gameText = upsertBlock(gameText, 'faiths', f.key, faithBlock(f.key, g));
    game.faiths[f.key] = g;
    report.faiths.push(f.key);
  }
  const holders = key => roster.additions.filter(a => cultureOfRow(a) === key).map(a => a.name);
  let nextCulture = Math.max(...Object.values(game.cultures).map(c => c.id)) + 1;
  for (const c of CULTURES) {
    world.cultures[c.key] = {
      id: c.key, name: c.name, people: c.people, language: c.language, dialect: c.dialect, faith: c.faith, faith_secondary: null, tier: c.tier,
      minor_people: false, secret: false, palette: c.palette, heraldry_and_look: c.look, government: c.government, kinship: c.kinship, calendar: c.calendar,
      supersedes: null, status: 'P', countries: [], secondary_countries: [],
    };
    const g = { id: game.cultures[c.key]?.id ?? nextCulture++, adjective: c.adjective, ...c.game };
    g.unused = `Held only by roster additions that are not built yet (${holders(c.key).join(', ')}); the note goes when the first of them moves to the realms.`;
    gameText = upsertBlock(gameText, 'cultures', c.key, cultureBlock(c.key, g));
    game.cultures[c.key] = g;
    report.cultures.push(c.key);
  }
  const noLanguage = [...new Set([...game.no_language_cultures, ...CULTURES.filter(c => c.language === null).map(c => c.key)])];
  gameText = setLine(gameText, 'no_language_cultures', noLanguage);
  gameText = setLanguageIds(gameText, ids);
  // 3. the addition rows
  const faithOf = id => {
    const known = roster.realms.find(r => r.faith?.id === id)?.faith;
    if (known) return { ...known };
    if (id === 'none') return { id: 'none', name: '(none written)', pantheon: 'none', follows: 'none recorded' };
    return { id, name: world.faiths[id].name, pantheon: 'own', follows: OWN };
  };
  const calendarOf = key => CULTURES.find(c => c.key === key)?.calendar ?? roster.realms.find(r => r.culture === key)?.calendar ?? world.cultures[key]?.calendar ?? 'season_count';
  const lore = Object.assign({}, ...Object.values(loadLore()));
  const w1 = roster.additions.map(a => {
    const o = ROWS[a.key] ?? {}, people = o.people ?? a.people, culture = cultureOfRow(a);
    if (!world.cultures[culture]) { report.problems.push(`${a.name}: culture ${culture} does not exist`); return a; }
    if (o.people && o.people !== a.people) report.peopleChanged.push(`${a.name}: ${a.people} -> ${people}`);
    const row = {
      ...a, people, kind: o.kind ?? a.kind, culture, cultureSecondary: o.cultureSecondary ?? null,
      language: o.language !== undefined ? o.language : world.cultures[culture].language, faith: faithOf(world.cultures[culture].faith), calendar: calendarOf(culture),
    };
    if (o.people) row.source = { ...a.source, peopleDecision: PEOPLE_DECISION };
    if (lore[a.key]) { row.roots = lore[a.key].roots; row.sign = lore[a.key].sign; report.lore++; }
    report.rows++;
    return row;
  });
  roster.additions = carryW1(roster.additions.map(a => ({ ...a, people: ROWS[a.key]?.people ?? a.people })), w1);
  // vocabulary sizes for SPEC_COUNTS
  const vocab = f => new Set(Object.values(game.cultures).map(c => c[f])).size;
  report.counts = { cultures: Object.keys(game.cultures).length, faiths: Object.keys(game.faiths).length, languages: Object.keys(languages.languages).length, building_styles: vocab('building'), music_moods: vocab('music'), unit_groups: vocab('unit_group') };
  report.kits = Object.keys(KITS).length;
  return { roster, world, languages, gameText, report };
}
function cultureOfRow(a) {
  const o = ROWS[a.key] ?? {};
  return o.culture ?? PEOPLE_CULTURE[o.people ?? a.people];
}

// ------------------------------------------------------------------------------------------------------- the vault notes
// Two proposed notes of the lore vault, written from the same data so they never drift from it: the new peoples, and the
// roots and signs of the new realms by region. Both say what is proposed and what stays open (Canon Policy).
export const VAULT_PEOPLES = path.join(here, '../../docs/lore/vault/04 - Peoples/Peoples of the New Realms (proposed).md');
export const VAULT_ROOTS = path.join(here, '../../docs/lore/vault/07 - History/Roots of the New Realms (proposed).md');
const REGION_NAMES = { middle_lands: 'the Middle Lands', north_lands: 'the North Lands', cold_lands: 'the Cold Lands', west_lands: 'the West Lands', dark_lands: 'the Dark Lands', ember_lands: 'the Ember Lands', magical_lands: 'the Magical Lands', east_lands: 'the East Lands', south_lands: 'the South Lands', lands_of_the_sun: 'the Lands of the Sun', islands_of_the_south: 'the Islands of the South', tritons_islands: 'Triton\'s Islands' };
const FRONT = date => `---\ntype: lore\nstatus: proposed\nupdated: ${date}\n---\n\n`;
const firstSentences = (text, n = 2) => (text.match(/[^.!?]+[.!?]+(\s|$)/gu) ?? [text]).slice(0, n).join('').trim();
export function vaultNotes({ roster, world, languages }, date) {
  const tongue = id => (id ? languages.languages[id]?.name ?? id : null);
  let peoples = `${FRONT(date)}# Peoples of the New Realms (proposed)\n\n> **Status: proposed.** Written for wave W1 of the roster additions (decisions K84, K94 and K96, November 2026). Nothing here is adopted; the [[Canon Policy]] applies. The data of record is \`tools/migrations/additions/peoples.mjs\`, merged into the world data by \`tools/migrations/additions_peoples.mjs\`, which also writes this note.\n\n`;
  peoples += `## What stays open\n\nThese peoples are described as their neighbours meet them. Their formal rank, their mortality and their origin are not settled by this note (see [[Peoples of Aoaz]]). In particular it leaves open what the arcanists of the Zhen Hills are, the name and history of Roka's people, whether golems are made beings, bound spirits or a people, who performs a devil's lava rite, and why the ghosts of the Lost Lands are held back from [[Zol]].\n\n`;
  peoples += `## The peoples\n\n`;
  for (const c of CULTURES) {
    const realms = roster.additions.filter(a => a.culture === c.key).map(a => a.name);
    const f = world.faiths[c.faith], own = FAITHS.find(x => x.key === c.faith);
    const speech = c.language ? `They speak ${tongue(c.language)}${languages.languages[c.language]?.endonym ? ` (${languages.languages[c.language].endonym})` : ''}.` : /tongue/u.test(c.game.text) ? '' : 'They have no tongue of their own and speak the tongue of their land.';
    const faith = c.faith === 'none' ? 'No faith of theirs is recorded.' : `Their faith is ${f.name.replace(/^The /u, 'the ')}.${own ? ` ${own.belief}` : ''}`;
    peoples += `### ${c.name} (${c.adjective})\n\n${[c.game.text, c.game.spirit_desc, speech, faith].filter(Boolean).join(' ')}\n\n*Realms:* ${realms.join(', ') || 'none yet'}.\n\n`;
  }
  let roots = `${FRONT(date)}# Roots of the New Realms (proposed)\n\n> **Status: proposed.** The roots and signs of the 139 realms added to the roster in November 2026 (decisions K67, K94 and K96), written in wave W1. Nothing here is adopted; the [[Canon Policy]] applies. The text of record is the \`roots\` and \`sign\` of each row of \`tools/content/data/world/roster.json\` \`additions\`; this note gives each realm's sign and the opening of its roots, and is written by \`tools/migrations/additions_peoples.mjs\`. The roots of the older realms are in the regional notes such as [[Roots of the Middle Lands]].\n\n`;
  roots += `## What stays open\n\nThese roots keep every open question of the regional notes open, and add none of their own answers: no being is given an age, the fate of the Kalioth provinces beyond the Melty Pass stays unknown, and whether Daldar is related to [[Battle of Dardan|Dardan]] is not said.\n\n`;
  for (const [region, label] of Object.entries(REGION_NAMES)) {
    const rows = roster.additions.filter(a => a.region === region);
    if (!rows.length) continue;
    roots += `## ${label[0].toUpperCase()}${label.slice(1)}\n\n`;
    for (const a of rows) roots += a.roots ? `- **${a.name}** (${world.cultures[a.culture]?.name ?? a.people}). *Sign:* ${a.sign.device} ${firstSentences(a.roots.story)}\n` : `- **${a.name}** (${world.cultures[a.culture]?.name ?? a.people}). Roots and sign to write.\n`;
    roots += '\n';
  }
  return { peoples: peoples.replace(/\n+$/u, '\n'), roots: roots.replace(/\n+$/u, '\n') };
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const texts = Object.fromEntries(Object.entries(FILES).map(([k, f]) => [k, readFileSync(f, 'utf8')]));
  const out = mergePeoples({ roster: JSON.parse(texts.roster), world: JSON.parse(texts.world), languages: JSON.parse(texts.languages), gameText: texts.game });
  const { report } = out;
  console.log(JSON.stringify({ ...report, languages: report.languages.length, cultures: report.cultures.length, faiths: report.faiths.length }, null, 1));
  if (report.problems.length) { process.exitCode = 1; }
  else if (process.argv.includes('--apply')) {
    for (const k of ['roster', 'world', 'languages']) writeFileSync(FILES[k], `${JSON.stringify(out[k], null, indentOf(texts[k]))}\n`);
    JSON.parse(out.gameText); // the hand layout must still be JSON
    writeFileSync(FILES.game, out.gameText);
    const notes = vaultNotes(out, process.env.W1_DATE ?? '2026-11-09');
    writeFileSync(VAULT_PEOPLES, notes.peoples);
    writeFileSync(VAULT_ROOTS, notes.roots);
  }
}
