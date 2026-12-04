// The achievements of Aoaz (owner answer 230 of 27 November 2026: "This is a total conversion mod, it should have tons of achievements";
// system page docs/achievements.md; skills hoi4-feature-planning section 3.7 and hoi4-feature-assets references/achievement-icons.md).
//
// One registry file, one unique_id (zin_aoaz): common/achievements/zin_achievements.txt holds the deep past's nine (written by
// modules/deep_past.mjs into its own staged file and merged here, unchanged) and every achievement of tools/content/data/achievements.json,
// grouped by section. Each achievement has a name and a description (<id>_NAME, <id>_DESC in zin_achievements_l_english.yml), a
// difficulty, the realm or people it belongs to, and the three icons the engine reads by id (gfx/achievements/<id>.dds, _grey,
// _not_eligible; no spriteType: the engine builds the path from the id). The icons arrive through modules/achievement_art.mjs.
//
//   buildAchievements(staged, { countries })   build.mjs, after the deep past: writes the registry and the text, drops the deep past's file
//   checkAchievementRefs(files, D, opts)       every flag, focus, decision, idea, tag, scripted trigger and variable a condition reads must
//                                              exist in the given script files (build.mjs runs it over the finished staged tree)
//   achievementText(D, countries)              the registry text of the data's achievements (no unique_id line)
//
// Conditions are written in the data as script lines in the player's country scope. Every achievement is possible only from the start of
// 4A 1748 and only for the realms it names: "for" is a list of tags, { "people": [...] } (every realm of those peoples on the roster), or
// "any". The roster is read at build time, so a realm added to a people is eligible without an edit here. No state id is ever written: the
// map import renumbers states, so places are read through the site triggers (zin_is_site_*, zin_is_region_*) and capitals.
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { hdr, format } from '../lib/mech_court_lib.mjs';
import { yml } from '../lib/core.mjs';

const MOD = 'achievements';
const SPEC = 'docs/achievements.md';
const here = path.dirname(fileURLToPath(import.meta.url));
export const DATA_FILE = path.join(here, '..', 'data', 'achievements.json');
export const FILES = {
  registry: 'common/achievements/zin_achievements.txt',
  deepPast: 'common/achievements/zin_deep_past.txt',
  loc: 'localisation/english/zin_achievements_l_english.yml',
  triggers: 'common/scripted_triggers/zin_achievements.txt',
};
export const TIERS = ['easy', 'medium', 'hard', 'very_hard', 'legendary'];
export const ICON_SUFFIXES = ['', '_grey', '_not_eligible'];

export const loadAchievements = (file = DATA_FILE) => JSON.parse(readFileSync(file, 'utf8'));
export const allAchievements = D => D.sections.flatMap(s => s.items.map(a => ({ ...a, section: s.key })));

// The tags a "for" field names, from the roster table (countries: [{ tag, people, ... }]).
export function eligibleTags(forField, countries) {
  if (forField === 'any') return null;
  if (Array.isArray(forField)) return forField;
  if (forField && Array.isArray(forField.people)) {
    const peoples = new Set(forField.people);
    return countries.filter(c => peoples.has(c.people)).map(c => c.tag).sort();
  }
  throw new Error(`achievement "for" must be "any", a tag list or { people: [...] }: ${JSON.stringify(forField)}`);
}

const tagCheck = tags => {
  if (!tags) return [];
  if (tags.length === 1) return [`original_tag = ${tags[0]}`];
  return ['OR = {', ...tags.map(t => `original_tag = ${t}`), '}'];
};

export function achievementBlock(a, D, countries) {
  const tags = eligibleTags(a.for, countries);
  if (tags && !tags.length) throw new Error(`${a.id}: no realm on the roster is eligible`);
  const possible = [`has_start_date < ${D.startBefore}`, ...tagCheck(tags), ...(a.possible ?? [])];
  const lines = [`${a.id} = {`];
  if (a.hidden) lines.push('hidden = yes');
  lines.push('possible = {', ...possible, '}', 'happened = {', ...a.happened, '}', '}');
  return lines.join('\n');
}

export function achievementText(D, countries) {
  return D.sections.map(s => [`# ${s.title}: ${s.note}`, ...s.items.map(a => achievementBlock(a, D, countries))].join('\n')).join('\n\n');
}

// The data's own consistency: ids, tiers, texts and icon subjects.
export function dataProblems(D) {
  const out = [], seen = new Set();
  for (const a of allAchievements(D)) {
    if (!/^zin_ach_[a-z0-9_]+$/.test(a.id)) out.push(`${a.id}: the id must be zin_ach_<snake_case>`);
    if (seen.has(a.id)) out.push(`${a.id}: duplicate id`);
    seen.add(a.id);
    if (!TIERS.includes(a.tier)) out.push(`${a.id}: unknown tier ${a.tier}`);
    for (const k of ['name', 'desc', 'realm', 'icon']) if (!a[k] || !String(a[k]).trim()) out.push(`${a.id}: no ${k}`);
    if (!Array.isArray(a.happened) || !a.happened.length) out.push(`${a.id}: no happened condition`);
    if (/[§£]/.test(`${a.name}${a.desc}`)) out.push(`${a.id}: format characters in the text`);
  }
  return out;
}

// ------------------------------------------------------------------------------------------------ references
// What a condition reads, by kind. Each finder returns the names a line refers to.
const REF_PATTERNS = {
  globalFlag: /\bhas_global_flag = ([a-z0-9_]+)/g,
  countryFlag: /\bhas_country_flag = ([a-z0-9_]+)/g,
  focus: /\bhas_completed_focus = ([a-z0-9_]+)/g,
  idea: /\bhas_idea = ([a-z0-9_]+)/g,
  decision: /\bhas_decision = ([a-z0-9_]+)/g,
  tag: /\b(?:original_tag|tag|country_exists|is_subject_of|is_in_faction_with|has_war_with|has_defensive_war_with|has_offensive_war_with|is_puppet_of) = ([A-Z][A-Z0-9]{2})\b/g,
  tagScope: /(?:^|\s)([A-Z][A-Z0-9]{2}) = \{/g,
  cosmeticTag: /\bhas_cosmetic_tag = ([A-Za-z0-9_]+)/g,
  globalVar: /\bglobal\.([a-z0-9_]+)/g,
  scriptedTrigger: /\b(zin_[a-z0-9_]+) = (?:yes|no)\b/g,
  eventTarget: /\b(?:event_target:|has_event_target = )([a-z0-9_]+)/g,
};

// Everything a script tree defines or sets, gathered from the files (a Map of path to Buffer or string).
export function scriptIndex(files) {
  const ix = { globalFlag: new Set(), countryFlag: new Set(), focus: new Set(), idea: new Set(), decision: new Set(), tag: new Set(), cosmeticTag: new Set(), globalVar: new Set(), scriptedTrigger: new Set(), eventTarget: new Set() };
  const text = v => (Buffer.isBuffer(v) ? v.toString('latin1') : String(v));
  for (const [rel, v] of files) {
    if (!rel.endsWith('.txt')) continue;
    const t = text(v).replace(/#.*$/gm, '');
    for (const m of t.matchAll(/\bset_global_flag = (?:\{\s*flag = )?([a-z0-9_]+)/g)) ix.globalFlag.add(m[1]);
    for (const m of t.matchAll(/\bset_country_flag = (?:\{\s*flag = )?([a-z0-9_]+)/g)) ix.countryFlag.add(m[1]);
    for (const m of t.matchAll(/\bset_global_variable = \{\s*(?:var = )?([a-z0-9_]+)/g)) ix.globalVar.add(m[1]);
    for (const m of t.matchAll(/\b(?:set|add_to|subtract_from|multiply|divide|clamp)_variable = \{\s*(?:var = )?global\.([a-z0-9_]+)/g)) ix.globalVar.add(m[1]);
    if (rel.startsWith('common/national_focus/') || rel.startsWith('common/continuous_focus/')) for (const m of t.matchAll(/\bid = ([a-z0-9_]+)/g)) ix.focus.add(m[1]);
    if (rel.startsWith('common/ideas/')) for (const m of t.matchAll(/^\t\t([a-z0-9_]+) = \{/gm)) ix.idea.add(m[1]);
    if (rel.startsWith('common/decisions/') && !rel.includes('/categories/')) for (const m of t.matchAll(/^\t([a-z0-9_]+) = \{/gm)) ix.decision.add(m[1]);
    if (rel.startsWith('common/country_tags/')) for (const m of t.matchAll(/^([A-Z][A-Z0-9]{2}) = /gm)) ix.tag.add(m[1]);
    if (rel.startsWith('common/scripted_triggers/')) for (const m of t.matchAll(/^([a-z0-9_]+) = \{/gm)) ix.scriptedTrigger.add(m[1]);
    for (const m of t.matchAll(/\bset_cosmetic_tag = ([A-Za-z0-9_]+)/g)) ix.cosmeticTag.add(m[1]);
    for (const m of t.matchAll(/\bsave_(?:global_)?event_target_as = ([a-z0-9_]+)/g)) ix.eventTarget.add(m[1]);
  }
  return ix;
}

// ------------------------------------------------------------------------------------------------ deeds (owner answer 241)
// "achievements should be meaningful and not that you get tons of them by not doing anything": every achievement needs at least one
// condition that only the player's own act can make true. A hands-off run (no focus taken, no decision, every event left to its first
// option, no war declared) can then earn none.
//
// The flags and cosmetic tags a realm gets only by its own act: set in a focus or a decision, in a scripted effect such a block calls
// (followed three calls deep), in an event option that is not the first (a left event takes its first option), or on declaring a war.
export function deedIndex(files) {
  const text = v => (Buffer.isBuffer(v) ? v.toString('latin1') : String(v));
  const flagRe = /\bset_country_flag = (?:\{\s*flag = )?([a-z0-9_]+)/g, cosRe = /\bset_cosmetic_tag = ([A-Za-z0-9_]+)/g;
  const callRe = /\b(zin_[a-z0-9_]+) = yes\b/g;
  const flags = new Set(), cosmetic = new Set();
  const take = body => { for (const m of body.matchAll(flagRe)) flags.add(m[1]); for (const m of body.matchAll(cosRe)) cosmetic.add(m[1]); };
  // Top-level blocks of a file: [name, body].
  const blocks = t => {
    const out = []; let i = 0;
    while (i < t.length) {
      const m = /([A-Za-z0-9_.]+)\s*=\s*\{/g; m.lastIndex = i; const r = m.exec(t); if (!r) break;
      let d = 0, j = r.index + r[0].length - 1;
      for (; j < t.length; j++) { if (t[j] === '{') d++; else if (t[j] === '}' && --d === 0) break; }
      out.push([r[1], t.slice(r.index + r[0].length, j)]); i = j + 1;
    }
    return out;
  };
  const effects = new Map(), calls = new Set();
  for (const [rel, v] of files) {
    if (!rel.endsWith('.txt')) continue;
    const t = text(v).replace(/#.*$/gm, '');
    if (rel.startsWith('common/scripted_effects/')) for (const [name, body] of blocks(t)) effects.set(name, body);
    else if (rel.startsWith('common/national_focus/') || (rel.startsWith('common/decisions/') && !rel.includes('/categories/'))) {
      take(t); for (const m of t.matchAll(callRe)) calls.add(m[1]);
    } else if (rel.startsWith('events/')) {
      for (const [, ev] of blocks(t)) blocks(ev).filter(([k]) => k === 'option').slice(1).forEach(([, o]) => { take(o); for (const m of o.matchAll(callRe)) calls.add(m[1]); });
    } else if (rel.startsWith('common/on_actions/')) {
      for (const m of t.matchAll(/on_declare_war = \{/g)) {
        let d = 0, j = m.index + m[0].length - 1; for (; j < t.length; j++) { if (t[j] === '{') d++; else if (t[j] === '}' && --d === 0) break; }
        take(t.slice(m.index, j));
      }
    }
  }
  let frontier = [...calls];
  for (let depth = 0; depth < 3 && frontier.length; depth++) {
    const next = [];
    for (const name of frontier) {
      const body = effects.get(name); if (!body) continue;
      take(body);
      for (const m of body.matchAll(callRe)) if (!calls.has(m[1])) { calls.add(m[1]); next.push(m[1]); }
    }
    frontier = next;
  }
  return { flags, cosmetic };
}

// Whether one top-level happened line is a deed, given the achievement's possible lines (the start it guards).
export function isDeedLine(line, a, deeds) {
  const l = line.trim();
  if (/^has_completed_focus = /.test(l)) return true;
  let m;
  if ((m = l.match(/^has_country_flag = ([a-z0-9_]+)$/))) return deeds.flags.has(m[1]);
  if ((m = l.match(/^has_cosmetic_tag = ([A-Za-z0-9_]+)$/))) return deeds.cosmetic.has(m[1]);
  if (/^event_target:zin_afrit_slayer = \{ tag = ROOT \}$/.test(l)) return true;
  const possible = (a.possible ?? []).join('\n');
  // A place taken: a site the realm did not hold at the start, or another realm's seat.
  if ((m = l.match(/^any_controlled_state = \{ (zin_is_site_[a-z0-9_]+) = yes \}$/))) return possible.includes(`NOT = { any_controlled_state = { ${m[1]} = yes } }`);
  if (/^all_state = \{ limit = \{ (zin_is_site_[a-z0-9_]+) = yes \} is_controlled_by = ROOT \}$/.test(l)) return /NOT = \{ any_controlled_state = \{ zin_is_site_/.test(possible);
  if ((m = l.match(/^([A-Z][A-Z0-9]{2}) = \{ capital_scope = \{ is_controlled_by = ROOT \} \}$/))) return Array.isArray(a.for) && !a.for.includes(m[1]);
  // Growth from a small start.
  if ((m = l.match(/^check_variable = \{ num_owned_states > (\d+) \}$/))) { const s = possible.match(/check_variable = \{ num_owned_states < (\d+) \}/); return !!s && Number(s[1]) <= Number(m[1]); }
  if ((m = l.match(/^OR = \{ (.*) \}$/))) {
    const parts = m[1].match(/(?:has_completed_focus|has_country_flag) = [a-z0-9_]+/g) ?? [];
    return parts.length > 0 && parts.join(' ') === m[1].trim() && parts.every(p => isDeedLine(p, a, deeds));
  }
  return false;
}

export function deedProblems(D, deeds) {
  return allAchievements(D).filter(a => !a.happened.some(l => isDeedLine(l, a, deeds))).map(a => `${a.id}: no condition asks for a deed of the player's own (a focus, a decision, a choice, a conquest or growth)`);
}

// Figures and secrets (owner answer 241): "you shouldn't get einar achievements if you don't even know about him in a campaign". An
// achievement that reads Einar, his company or the watch must also ask the knowledge trigger of data.knowledge.
export const FIGURE_HOOKS = /zin_einar|zin_watch_|zin_co_[a-z]+_(?:with|fallen|missing|parted)|zin_aenor_einar|zin_hirolon_stood_with_einar|_companies_with_einar|_the_heir\b|_heirs_gate|_to_the_heir|_with_the_heir|follows_the_heir|keep_him_hidden|the_man_who_walked_from_the_ice|houseless_king|provisions_for_the_stranger/;
export function figureProblems(D) {
  return allAchievements(D).filter(a => FIGURE_HOOKS.test(a.happened.join('\n')) && !a.happened.includes('zin_ach_knows_einar = yes')).map(a => `${a.id}: reads Einar or the watch but does not ask zin_ach_knows_einar`);
}

export function knowledgeText(D) {
  return Object.entries(D.knowledge ?? {}).map(([name, k]) => [`# ${name} (country scope): ${k.note}`, `${name} = {`, 'OR = {', ...k.any, '}', '}'].join('\n')).join('\n\n');
}

// The problems of the data's conditions against a script index: one line per reference that nothing defines or sets.
export function checkAchievementRefs(files, D, { index = scriptIndex(files), extraTags = [] } = {}) {
  const out = [];
  const tags = new Set([...index.tag, ...extraTags]);
  const scopeWords = new Set(['AND', 'NOT', 'NOR', 'NAND', 'OR']);
  for (const name of Object.keys(D.knowledge ?? {})) index.scriptedTrigger.add(name);
  const knowledge = Object.entries(D.knowledge ?? {}).map(([name, k]) => ({ id: name, happened: k.any }));
  for (const a of [...allAchievements(D), ...knowledge]) {
    const body = [...(a.possible ?? []), ...a.happened].join('\n');
    const need = (kind, set, name) => { if (!set.has(name)) out.push(`${a.id}: ${kind} ${name} is never defined or set`); };
    for (const m of body.matchAll(REF_PATTERNS.globalFlag)) need('global flag', index.globalFlag, m[1]);
    for (const m of body.matchAll(REF_PATTERNS.countryFlag)) need('country flag', index.countryFlag, m[1]);
    for (const m of body.matchAll(REF_PATTERNS.focus)) need('focus', index.focus, m[1]);
    for (const m of body.matchAll(REF_PATTERNS.idea)) need('idea', index.idea, m[1]);
    for (const m of body.matchAll(REF_PATTERNS.decision)) need('decision', index.decision, m[1]);
    for (const m of body.matchAll(REF_PATTERNS.cosmeticTag)) need('cosmetic tag', index.cosmeticTag, m[1]);
    for (const m of body.matchAll(REF_PATTERNS.globalVar)) need('global variable', index.globalVar, m[1]);
    for (const m of body.matchAll(REF_PATTERNS.scriptedTrigger)) need('scripted trigger', index.scriptedTrigger, m[1]);
    for (const m of body.matchAll(REF_PATTERNS.eventTarget)) need('event target', index.eventTarget, m[1]);
    for (const m of body.matchAll(REF_PATTERNS.tag)) need('tag', tags, m[1]);
    for (const m of body.matchAll(REF_PATTERNS.tagScope)) if (!scopeWords.has(m[1])) need('tag', tags, m[1]);
    for (const t of Array.isArray(a.for) ? a.for : []) need('tag', tags, t);
  }
  return out;
}

// ------------------------------------------------------------------------------------------------ build
export async function buildAchievements(staged, { countries, data = loadAchievements() } = {}) {
  const problems = dataProblems(data);
  if (problems.length) throw new Error(`achievements data:\n  ${problems.join('\n  ')}`);
  // The deep past's nine, merged unchanged under the one unique_id.
  const deep = staged.files.get(FILES.deepPast);
  let deepText = '', deepIds = [];
  if (deep) {
    const t = deep.toString('utf8');
    if (!new RegExp(`^unique_id = ${data.uniqueId}$`, 'm').test(t)) throw new Error(`${FILES.deepPast}: its unique_id is not ${data.uniqueId}`);
    deepText = t.split('\n').filter(l => !l.startsWith('#') && !/^unique_id = /.test(l)).join('\n').trim();
    deepIds = [...deepText.matchAll(/^(zin_ach_[a-z0-9_]+) = \{/gm)].map(m => m[1]);
    staged.files.delete(FILES.deepPast);
  }
  const items = allAchievements(data);
  for (const a of items) if (deepIds.includes(a.id)) throw new Error(`${a.id}: already an achievement of the deep past`);
  const body = [
    hdr(MOD, SPEC, `Every achievement of Aoaz under one unique_id (${data.uniqueId}): the deep past's nine (modules/deep_past.mjs, merged unchanged) and the\n${items.length} of tools/content/data/achievements.json by section. Possible only from the start of 4A 1748 and only for the realms each names.`),
    `unique_id = ${data.uniqueId}`,
    deepText ? `# The deep past (docs/specs/04_mechanics/deep_past.md section 7)\n${deepText}` : '',
    achievementText(data, countries),
  ].filter(Boolean).join('\n\n');
  staged.text(FILES.registry, format(body));
  const loc = {};
  for (const a of items) { loc[`${a.id}_NAME`] = a.name; loc[`${a.id}_DESC`] = a.desc; }
  staged.add(FILES.loc, yml(loc));
  if (data.knowledge) staged.text(FILES.triggers, format(`${hdr(MOD, SPEC, 'What a realm must know before an achievement about a figure or a secret can be earned (owner answer 241).')}
${knowledgeText(data)}
`));
  const byTier = Object.fromEntries(TIERS.map(t => [t, items.filter(a => a.tier === t).length]));
  return { ids: items.map(a => a.id), deepIds, byTier, sections: data.sections.map(s => [s.key, s.items.length]) };
}
