// The Red Wake (owner decisions K107 and K109; docs/specs/perils_of_aoaz/perils_of_aoaz_spec_part_5_red_necromancers.md, sections 4.2,
// 4.4, 5.1, 5.2 and 9; data tools/content/data/mech_red_wake.json; docs/zin_red_necromancers.md, "The Red Wake mechanic").
//   await buildRedWake(staged, { countries })
// Writes, for the red necromancers' own lane (part 5, section 8):
//   - the commander traits every red necromancer commander carries (common/unit_leader/zin_red_wake_traits.txt), so this module runs
//     before buildCharacters, which refuses a commander trait that no staged file defines;
//   - the robes at the start: one Red Robe (the grant that lets a realm field one Red Necromancers company) per red necromancer serving
//     Puvulan, Khorvrath, Dolon, Nezer and Oxur, counted again from the courts (data/world/characters) so the data cannot drift;
//   - the Wake, Oxur's yearly event (namespace zin_red_wake): self-scheduling from on_startup, one year apart, in Oxur's own scope only;
//     no world pulse. A Wake kept in full gives Oxur and Puvulan a year of strength; at war with its hills occupied, Oxur keeps only a
//     lesser rite;
//   - Hold a Robing, Oxur's decision in the category The Red Wake: the next character of the Robing pool comes into play (the late
//     characters pass turns recruit_character into the move and the role), and the order gains one robe. The pool limits it, never a timer.
// Realms are resolved by roster name. The lair core, the minibosses, Send a Robe Abroad, grave-fields and grave-rot belong to the perils
// build and are not written here.
import { assertModifiers } from '../lib/core.mjs';
import { Loc, Sprites, loadJson, loadCatalogKeys, hdr, format, list, blk, writeEvent, writeDecision, category, wordProblems, notCp1252, num } from '../lib/mech_court_lib.mjs';
import { loadCharacterData } from './characters.mjs';
import { withSoldiers } from '../lib/manpower.mjs';

const SPEC = 'docs/specs/perils_of_aoaz/perils_of_aoaz_spec_part_5_red_necromancers.md';
const MOD = 'mech_red_wake';
export const CONSTANTS = 'zin_red_wake';

// The red necromancers serving a court at the start: its ruler with the Master's trait, its advisors with the red necromancer trait and
// its commanders with Robed in Red. Heirs and characters a focus, an event or a Robing brings in (`recruit`) do not serve yet.
export function redNecromancersAtStart(court, R) {
  const has = (c, t) => (c.traits ?? []).includes(t);
  const serving = c => c && !c.recruit;
  return [
    ...(serving(court.ruler) && has(court.ruler, R.rulerTrait) ? [court.ruler.id] : []),
    ...(court.advisors ?? []).filter(c => serving(c) && has(c, R.advisorTrait)).map(c => c.id),
    ...(court.commanders ?? []).filter(c => serving(c) && has(c, R.commanderTrait)).map(c => c.id),
  ];
}

export async function loadRedWakeData() { return loadJson('mech_red_wake.json'); }

export async function buildRedWake(staged, { countries, data, courts = loadCharacterData() }) {
  const D = data ?? await loadRedWakeData();
  const byName = new Map(countries.map(c => [c.name, c]));
  const need = n => { const c = byName.get(n); if (!c) throw new Error(`mech_red_wake: ${n} is not in the roster`); return c; };
  const OXU = need(D.realm).tag, PUV = need(D.dominion).tag;
  const loc = new Loc(), sprites = new Sprites(await loadCatalogKeys());
  sprites.decisionPrefix = 'zin_red_wake_';
  const problems = [];
  const W = D.wake, R = withSoldiers(D.robing), ROBE = D.robes;
  const NS = W.namespace;

  // ---------------------------------------------------------------------------------------------- the start robes, checked against the courts
  const courtOf = new Map(courts.map(r => [r.name, r]));
  const robes = [];
  for (const [name, count] of Object.entries(ROBE.start)) {
    const realm = need(name), court = courtOf.get(name);
    if (!court) { problems.push(`${name} has no court in data/world/characters`); continue; }
    const serving = redNecromancersAtStart(court, ROBE);
    if (serving.length !== count) problems.push(`${name}: the data gives ${count} robes at the start, the court has ${serving.length} red necromancers serving (${serving.join(', ')})`);
    robes.push({ tag: realm.tag, name, count });
  }
  // Every court with a red necromancer at the start receives its robes.
  for (const court of courts) if (redNecromancersAtStart(court, ROBE).length && !(court.name in ROBE.start)) problems.push(`${court.name} has red necromancers at the start but no robes in the data`);

  // ---------------------------------------------------------------------------------------------- the Robing pool, checked against Oxur's court
  const oxurCourt = courtOf.get(D.realm);
  const people = oxurCourt ? [...(oxurCourt.advisors ?? []).map(c => ['advisor', c]), ...(oxurCourt.commanders ?? []).map(c => ['commander', c])] : [];
  const pool = R.pool.map(p => {
    const hit = people.find(([, c]) => c.id === p.id);
    if (!hit) { problems.push(`Robing pool: ${p.id} is not an advisor or commander of ${D.realm}'s court`); return { ...p, name: p.id }; }
    if (hit[0] !== p.role) problems.push(`Robing pool: ${p.id} is a ${hit[0]} in the court, the data says ${p.role}`);
    if (!hit[1].recruit) problems.push(`Robing pool: ${p.id} is recruited at the start (no recruit note in the court)`);
    return { ...p, name: hit[1].name };
  });
  const captainsAtStart = oxurCourt ? (oxurCourt.commanders ?? []).filter(c => !c.recruit).length : 0;
  if (captainsAtStart !== R.startCaptains) problems.push(`${D.realm} has ${captainsAtStart} commanders at the start, the data says ${R.startCaptains}`);
  if (problems.length) throw new Error(`mech_red_wake data does not match the courts (${problems.length}):\n  ${problems.join('\n  ')}`);

  // ---------------------------------------------------------------------------------------------- script constants
  const C = { first_wake_days: W.firstDays, wake_year_days: W.yearDays, pool_size: pool.length, start_captains: R.startCaptains, hosts_per_captain: R.hostsPerCaptain };
  staged.text(`common/script_constants/zin_red_wake.txt`, `${hdr(MOD, SPEC, 'Tuning of the Red Wake read through constant: (tools/content/data/mech_red_wake.json). Integers.')}\n${CONSTANTS} = {\n\tschema = {\n\t\tany_key = yes\n\t\tdata = int\n\t}\n\n${Object.entries(C).map(([k, v]) => `\t${k} = ${v}`).join('\n')}\n}\n`);
  const K = k => `constant:${CONSTANTS}.${k}`;

  // ---------------------------------------------------------------------------------------------- commander traits
  const mods = o => Object.entries(o).map(([k, v]) => `${k} = ${num(v)}`).join('\n');
  for (const t of D.traits) {
    await assertModifiers(`trait ${t.id}`, t.modifier);
    loc.set(t.id, t.name); loc.set(`${t.id}_desc`, t.desc);
  }
  const traitText = D.traits.map(t => blk(t.id, list('type = land', `trait_type = ${t.kind}`, t.attackSkill ? `attack_skill = ${t.attackSkill}` : '', t.defenseSkill ? `defense_skill = ${t.defenseSkill}` : '', blk('modifier', mods(t.modifier))))).join('\n');
  staged.text('common/unit_leader/zin_red_wake_traits.txt', format(`${hdr(MOD, SPEC, 'The commander traits of the red necromancers (part 5, section 4.2). Values: data/mech_red_wake.json.')}\nleader_traits = {\n${traitText}\n}\n`));

  // ---------------------------------------------------------------------------------------------- ideas of the Wake
  const ideas = [W.full, W.lesser];
  for (const i of ideas) { await assertModifiers(i.id, i.modifier); loc.set(i.id, i.name); loc.set(`${i.id}_desc`, i.desc); }
  staged.text('common/ideas/zin_red_wake.txt', format(`${hdr(MOD, SPEC, 'The year of strength after the Wake (timed ideas of Oxur and Puvulan).')}\nideas = {\n\tcountry = {\n${ideas.map(i => blk(i.id, list(`picture = zin_${i.picture}`, 'allowed = { always = no }', 'allowed_civil_war = { always = yes }', 'removal_cost = -1', blk('modifier', mods(i.modifier))))).join('\n')}\n\t}\n}\n`));

  // ---------------------------------------------------------------------------------------------- scripted triggers and effects
  const triggers = {
    // The Wake cannot be kept in full: Oxur is at war and an enemy holds part of its hills (part 5, section 5.1).
    zin_red_wake_cannot_keep_wake: list('has_war = yes', blk('any_owned_state', 'NOT = { is_controlled_by = ROOT }')),
    // A novice of the Robing pool is still waiting.
    zin_red_wake_has_novices: `check_variable = { zin_red_wake_robings < ${K('pool_size')} }`,
    // The AI's reading of "the grave hosts are short of commanders": more hosts than the robed captains can lead.
    zin_red_wake_short_of_captains: 'check_variable = { num_divisions > zin_red_wake_host_room }',
  };
  const robeNext = pool.map((p, i) => {
    const key = `zin_red_wake_robed_${p.id.replace(/^zin_regional_oxur_/, '')}_tt`;
    loc.set(key, p.role === 'commander' ? `${p.name} takes the red robe and a binding-name, and leads a host of the dead for Oxur.` : `${p.name} takes the red robe and a binding-name, and may be called to Oxur's council.`);
    const body = list(`custom_effect_tooltip = ${key}`, blk('hidden_effect', list(`recruit_character = ${p.id}`, p.role === 'commander' ? 'add_to_variable = { zin_red_wake_captains = 1 }' : '')));
    return blk(i === 0 ? 'if' : 'else_if', list(`limit = { check_variable = { zin_red_wake_robings = ${i} } }`, body));
  });
  const effects = {
    // Oxur at the start: the captains it has, the hosts they can lead, and the first Wake.
    zin_red_wake_start: list(
      `set_variable = { zin_red_wake_captains = ${K('start_captains')} }`,
      'zin_red_wake_refresh_room = yes',
      `country_event = { id = ${NS}.1 days = ${K('first_wake_days')} }`),
    zin_red_wake_refresh_room: list('set_variable = { zin_red_wake_host_room = zin_red_wake_captains }', `multiply_variable = { zin_red_wake_host_room = ${K('hosts_per_captain')} }`),
    // One Robing: the next novice of the pool, in order, and the robe that lets the order field one more company. Scope: Oxur.
    zin_red_wake_robe_next: list(
      `add_equipment_to_stockpile = { type = ${ROBE.variant} amount = ${ROBE.perRobing} producer = ROOT }`,
      ...robeNext,
      'add_to_variable = { zin_red_wake_robings = 1 }',
      'zin_red_wake_refresh_room = yes'),
  };
  staged.text('common/scripted_triggers/zin_red_wake.txt', format(`${hdr(MOD, SPEC, 'Triggers of the Red Wake. Scope: Oxur.')}\n${Object.entries(triggers).map(([n, b]) => blk(n, b)).join('\n')}\n`));
  staged.text('common/scripted_effects/zin_red_wake.txt', format(`${hdr(MOD, SPEC, 'Effects of the Red Wake. Scope: Oxur. Variables: zin_red_wake_robings (Robings held), zin_red_wake_captains (robed commanders), zin_red_wake_host_room (hosts they can lead).')}\n${Object.entries(effects).map(([n, b]) => blk(n, b)).join('\n')}\n`));

  // ---------------------------------------------------------------------------------------------- the Wake
  const schedule = blk('hidden_effect', blk('if', list('limit = { exists = yes }', `country_event = { id = ${NS}.1 days = ${K('wake_year_days')} }`)));
  const ev = [
    { id: 1, kind: 'country', picture: W.picture, title: 'The Wake at Nazerun',
      desc: [
        { trigger: 'zin_red_wake_cannot_keep_wake = yes', text: 'It is Naisa, and the tower should be full. The roads of the hills are held by the enemy, so only a few of the robed have reached the hall, and the rest keep the night beside their hosts in the field. Vaelux speaks the formula to a hall that is mostly empty, and those who came answer it as loudly as they can, as though the others might hear them.' },
        { text: 'It is Naisa, and the robed have come home to the tower from every court of the Gate. They kneel round the empty chair in Elzon\'s hall, men and orcs and goblins beside spirits that have no knees to kneel on, and Vaelux speaks the first words of the formula. The hall answers it in the Rite-Tongue, as it has answered every year since the Master died: he will not rise.' },
      ],
      immediate: schedule,
      options: [
        { key: 'a', text: 'He will not rise. Let every robe go back to its host.', trigger: 'NOT = { zin_red_wake_cannot_keep_wake = yes }', ai: W.ai.full,
          effect: list(`add_timed_idea = { idea = ${W.full.id} days = ${W.ideaDays} }`, blk('if', list(`limit = { country_exists = ${PUV} }`, blk(PUV, list(`add_timed_idea = { idea = ${W.full.id} days = ${W.ideaDays} }`, `country_event = { id = ${NS}.2 }`))))) },
        { key: 'b', text: 'Those who came will carry it to those who could not.', trigger: 'zin_red_wake_cannot_keep_wake = yes', ai: W.ai.lesser,
          effect: list(`add_timed_idea = { idea = ${W.lesser.id} days = ${W.ideaDays} }`, blk('if', list(`limit = { country_exists = ${PUV} }`, blk(PUV, `country_event = { id = ${NS}.3 }`)))) },
      ] },
    { id: 2, kind: 'country', picture: W.reportPicture, title: 'Word from Nazerun',
      desc: 'A rider from the tower brings word to the Gate that the Red Wake has knelt at the empty chair and spoken the formula, every robe of it. The red necromancers of our own hosts came back from the hills quieter than they went, and the grave hosts stand straighter under them.',
      options: [{ key: 'a', text: 'The chair stays empty, and the Gate is served.' }] },
    { id: 3, kind: 'country', picture: W.thinPicture, title: 'A Thin Wake',
      desc: 'Word comes from Nazerun that the Wake was kept by only a few of the robed, because the enemy holds the roads of the hills. The red necromancers in our own hosts spoke the formula where they stood, by their fires, and went back to their work.',
      options: [{ key: 'a', text: 'Then the hills must be cleared before the next one.' }] },
  ];
  const written = ev.map(e => writeEvent(NS, e, loc));
  staged.text(`events/${NS}.txt`, format(`${hdr(MOD, SPEC, `Namespace ${NS}: the Wake (1, Oxur's yearly event, which schedules the next one a year later while Oxur exists) and Puvulan's reports (2 and 3).`)}\nadd_namespace = ${NS}\n${written.map(w => w.text).join('\n')}\n`));

  // ---------------------------------------------------------------------------------------------- Hold a Robing
  const cat = { [R.category]: { title: 'The Red Wake', desc: 'The order keeps Elzon\'s empty seat at Nazerun for the Gate of Nafeher. Its novices come to the tower from every people the Gate rules, and each one robed is one more who can keep the dead standing.', art: R.categoryArt, picture: R.categoryPicture, allowed: `original_tag = ${OXU}`, visible: `original_tag = ${OXU}` } };
  staged.text('common/decisions/categories/zin_red_wake.txt', format(`${hdr(MOD, SPEC, 'The Red Wake (Oxur only).')}\n${Object.entries(cat).map(([id, c]) => category(id, c, loc, sprites)).join('\n')}\n`));
  loc.set('zin_red_wake_has_novices_tt', 'A novice of the tower is still waiting to be robed');
  const decision = {
    id: R.decision, icon: R.icon, art: R.icon, title: 'Hold a Robing',
    desc: 'A novice kneels before the Gate of Nafeher, gives up the name they were born with and takes a binding-name in the Rite-Tongue, and the name is cut into the ring and filled with red. The order can robe only as many as it has dead to lend them, and the novices waiting at the tower are counted.',
    allowed: `original_tag = ${OXU}`,
    visible: `has_country_flag = ${R.visibleFlag}`,
    available: list('custom_trigger_tooltip = {', 'tooltip = zin_red_wake_has_novices_tt', 'zin_red_wake_has_novices = yes', '}', `has_manpower > ${R.manpower - 1}`),
    cost: R.politicalPower,
    effect: list(`add_manpower = -${R.manpower}`, 'zin_red_wake_robe_next = yes'),
    ai: list(`base = ${R.ai.base}`,
      blk('modifier', list('factor = 0', 'NOT = { zin_red_wake_short_of_captains = yes }')),
      blk('modifier', list('factor = 0', `NOT = { has_political_power > ${R.politicalPower + R.ai.reservePoliticalPower - 1} }`)),
      blk('modifier', list('factor = 0', `NOT = { has_manpower > ${R.manpower + R.ai.reserveManpower - 1} }`))),
  };
  const decisionText = writeDecision(decision, loc, sprites);
  staged.text('common/decisions/zin_red_wake.txt', format(`${hdr(MOD, SPEC, 'Hold a Robing (part 5, section 5.2): the next novice of the pool, in order; limited by the pool, never by a timer.')}\n${R.category} = {\n${decisionText}\n}\n`));

  // ---------------------------------------------------------------------------------------------- on_startup: the robes and Oxur's first Wake
  if (!robes.some(r => r.tag === OXU)) throw new Error(`mech_red_wake: ${D.realm} holds no robes at the start`);
  const giveRobes = robes.map(r => blk('if', list(`limit = { country_exists = ${r.tag} }`, blk(r.tag, list(`add_equipment_to_stockpile = { type = ${ROBE.variant} amount = ${r.count} producer = ${r.tag} }`, r.tag === OXU ? 'zin_red_wake_start = yes' : '')))));
  staged.text('common/on_actions/zin_red_wake.txt', format(`${hdr(MOD, SPEC, 'At the start: one Red Robe per red necromancer serving each realm, and Oxur\'s first Wake. The Wake schedules itself after that; there is no world pulse.')}\non_actions = {\non_startup = {\neffect = {\n${list(...giveRobes)}\n}\n}\n}\n`));

  // ---------------------------------------------------------------------------------------------- sprites and text
  staged.text('interface/zz_zin_red_wake.gfx', sprites.text(hdr(MOD, SPEC, 'Sprites of the Red Wake: the category and the Robing. Every texture is an icon of the catalog.')));
  const entries = loc.entries();
  const textProblems = [...await wordProblems(entries), ...notCp1252(entries)];
  if (textProblems.length) throw new Error(`mech_red_wake text breaks the rules (${textProblems.length}):\n  ${textProblems.join('\n  ')}`);
  staged.add('localisation/english/zin_red_wake_l_english.yml', loc.bytes());

  const defs = { traits: D.traits.map(t => t.id), ideas: ideas.map(i => i.id), triggers: Object.keys(triggers), effects: Object.keys(effects), events: ev.map(e => `${NS}.${e.id}`), decisions: [R.decision], categories: Object.keys(cat) };
  return { counts: { ...Object.fromEntries(Object.entries(defs).map(([k, v]) => [k, v.length])), robes: robes.reduce((a, r) => a + r.count, 0), pool: pool.length }, definitions: defs, robes, pool, tags: { oxur: OXU, puvulan: PUV }, loc: entries, constants: C };
}
