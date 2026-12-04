// The spirits, the orders, the oath and the contingents (forces step 4; docs/plans/forces_manpower/plan.md sections 3.4 and 3.8,
// docs/specs/04_mechanics/manpower_and_forces.md section 7.4).
//
// Spirits: each levy basis and overlay that names a spirit in data/forces_situations.json (bases, overlays `spirit`) gives its realms that
// national spirit on the first day. A spirit is a static idea; where the plan ties part of it to a condition (the Ride restless at peace,
// the Free Muster unwilling in an offensive war, the Oath of Peace held in a defensive war) that part is a dynamic modifier whose enable
// trigger is the condition, removed with the idea.
//
// The order's refusal: a sworn-order realm whose order has divisions (modules/forces.mjs: the order's template under its own name) hears
// the order when it declares a war. It pays the order's price in political power, or marches without it: for sixty days the order's
// divisions lose organisation every ten days (damage_units by the order's template name; no trigger tells a division apart otherwise).
//
// The Oath of Peace keeps the three highest laws of the ladder closed while it stands, unless the realm is defending (the laws'
// `available`, modules/vanilla_removal.mjs, reads data spirits.oath.laws). Break the Oath ends it: stability falls and every neighbour
// thinks less of the realm. Summon the Contingent: an overlord calls a subject that owes a contingent (the contingent overlay); the subject
// musters for 180 days, the overlord pays political power and the subject's autonomy grows.
//
// The Book of Contracts (sellswords): a seller with the Book is paid political power when its company's contract is renewed as well as
// when one is hired (modules/host_crisis.mjs zin_hire_renew).
//
//   const out = await buildForcesSpirits(staged, { realms })     build.mjs, after buildForces (its result's realms map)
// Tuning is data/forces_situations.json `spirits`. Writes:
//   common/ideas/zin_forces.txt                the seven spirits and the summoned contingent
//   common/dynamic_modifiers/zin_forces.txt    the conditional parts of three spirits
//   common/opinion_modifiers/zin_forces.txt    the broken oath
//   common/scripted_effects/zin_forces.txt     the startup and the order's lost organisation
//   common/on_actions/zin_forces.txt           on_startup and on_declare_war
//   common/decisions/categories/zin_forces.txt, common/decisions/zin_forces.txt
//   events/zin_forces.txt                      namespace zin_forces: 1 the refusal, 2 the order stays out (hidden), 3 the contingent summoned
//   localisation/english/zin_forces_l_english.yml, interface/zz_zin_forces.gfx
import { SITUATIONS, soldiers } from '../lib/manpower.mjs';
import { assertModifiers } from '../lib/core.mjs';
import { knownIcons } from '../lib/mech_kit.mjs';
import { Loc, hdr, format, list, blk, num, writeEvent, writeDecision, category, Sprites, loadCatalogKeys } from '../lib/mech_court_lib.mjs';

const MOD = 'forces_spirits';
const SPEC = 'docs/specs/04_mechanics/manpower_and_forces.md';
export const FILES = {
  ideas: 'common/ideas/zin_forces.txt',
  modifiers: 'common/dynamic_modifiers/zin_forces.txt',
  opinions: 'common/opinion_modifiers/zin_forces.txt',
  effects: 'common/scripted_effects/zin_forces.txt',
  onActions: 'common/on_actions/zin_forces.txt',
  categories: 'common/decisions/categories/zin_forces.txt',
  decisions: 'common/decisions/zin_forces.txt',
  events: 'events/zin_forces.txt',
  loc: 'localisation/english/zin_forces_l_english.yml',
  gfx: 'interface/zz_zin_forces.gfx',
};
const ifb = (cond, ...body) => blk('if', list(blk('limit', cond), ...body));
const q = s => `"${String(s).replace(/"/g, '')}"`;

// The condition a spirit's dynamic part is enabled by.
export const CONDITIONS = {
  peace: { trigger: 'has_war = no', suffix: 'restless' },
  offensive: { trigger: 'has_offensive_war = yes', suffix: 'abroad' },
  defensive: { trigger: 'has_defensive_war = yes', suffix: 'defended' },
};
// The clause the Oath of Peace adds to the `available` of the laws it closes (modules/vanilla_removal.mjs).
export const OATH_LAW_CLAUSE = 'OR = { NOT = { has_idea = zin_forces_oath_of_peace } has_defensive_war = yes }';

const TEXT = {
  zin_forces_watch: ['The Watch Never Sleeps', 'Our borders are a line of towers and beacons, and every village between them keeps a watchman awake. The levy knows its own hills and does not wait for orders to defend them.'],
  zin_forces_ride: ['The Ride', 'Our host is the people on horseback: it moves fast and lives from what it carries. Riders kept too long at home grow restless, and their chiefs talk of where to ride next.'],
  zin_forces_free_muster: ['The Free Muster', 'Every clan sends its own to the muster, and they fight hardest on their own ground. They come quickly and learn quickly, but they will not gladly march off to another realm\'s war.'],
  zin_forces_oath_of_peace: ['Oath of Peace', 'Our people have sworn to keep the peace and to raise no hand except in defence. The oath steadies the realm, but it binds the crown: the heaviest levies are not ours to call while it stands, unless we are attacked.'],
  zin_forces_wardens_of_the_line: ['Wardens of the Line', 'A line of forts guards our borders, and its wardens know every wall and gate of it. They build and mend fortifications faster than anyone, and hold them stubbornly.'],
  zin_forces_sworn_brethren: ['The Sworn Brethren', 'An order of sworn brethren serves our realm. Novices and pilgrims come from abroad to take its oath, and its veterans teach the rest of the host.'],
  zin_forces_book_of_contracts: ['The Book of Contracts', 'Our captains hire out their companies and keep a careful book of every contract. Each paid contract brings coin and favour home, and each campaign teaches the companies something new.'],
  zin_forces_contingent_summoned: ['The Contingent Summoned', 'Our overlord has called the contingent we owe. The levy is mustered faster and more men are sent, for as long as the summons lasts.'],
};
const WHEN_TEXT = {
  zin_forces_ride: ['The Ride: Restless at Home', 'The riders have been at home too long and want to ride.'],
  zin_forces_free_muster: ['The Free Muster: Far From Home', 'The clans have been led into another realm\'s war, and they resent it.'],
  zin_forces_oath_of_peace: ['Oath of Peace: The Oath Defended', 'We were attacked. The oath that bound us now unites us against the attacker.'],
};

export function spiritData() {
  const S = SITUATIONS.spirits;
  if (!S) throw new Error(`${MOD}: data/forces_situations.json lacks spirits`);
  const named = [...Object.values(SITUATIONS.bases), ...Object.values(SITUATIONS.overlays)].map(b => b.spirit).filter(Boolean);
  for (const id of named) if (!S.ideas[id]) throw new Error(`${MOD}: the spirit ${id} named by a basis or overlay has no data`);
  for (const id of Object.keys(S.ideas)) if (!named.includes(id)) throw new Error(`${MOD}: the spirit ${id} is given by no basis or overlay`);
  for (const [id, i] of Object.entries(S.ideas)) {
    if (!TEXT[id]) throw new Error(`${MOD}: the spirit ${id} has no name`);
    if (i.when && (!CONDITIONS[i.when.condition] || !WHEN_TEXT[id])) throw new Error(`${MOD}: the spirit ${id} has an unknown condition or no name for it`);
  }
  if (!S.oath.laws.length) throw new Error(`${MOD}: the Oath of Peace closes no law`);
  return S;
}
// The spirits a realm's basis and overlays give it.
export const spiritsOf = r => [r.basis, ...r.overlays].map(k => SITUATIONS.bases[k]?.spirit ?? SITUATIONS.overlays[k]?.spirit).filter(Boolean);
// A spirit's modifier as written: weekly manpower is men before the battalion scale.
const scaled = m => Object.fromEntries(Object.entries(m).map(([k, v]) => [k, k === 'weekly_manpower' ? soldiers(v) : v]));
const whenId = (id, i) => `${id}_${CONDITIONS[i.when.condition].suffix}`;

export async function buildForcesSpirits(staged, { realms }) {
  if (!realms?.size) throw new Error(`${MOD}: no realms from buildForces`);
  const S = spiritData();
  const loc = new Loc();
  const sprites = new Sprites(await loadCatalogKeys());
  sprites.decisionPrefix = 'zin_forces_';
  const rows = [...realms].sort(([a], [b]) => a.localeCompare(b, 'en'));
  const orders = rows.filter(([, r]) => r.order);
  const contingents = rows.filter(([, r]) => r.overlays.includes('contingent')).map(([tag]) => tag);
  if (!orders.length || !contingents.length) throw new Error(`${MOD}: no order with divisions or no contingent`);
  const R = S.refusal, O = S.oath, C = S.contingent;

  // ---- ideas (the catalog's pictures; applyIdeaArt rewrites the line when a picture of the idea's own is accepted)
  const ideaRows = [...Object.entries(S.ideas).map(([id, i]) => ({ id, art: i.art, modifier: scaled(i.modifier) })), { id: C.idea, art: C.art, modifier: C.modifier }];
  const icons = await knownIcons();
  for (const i of ideaRows) {
    if (!icons.has(`GFX_idea_zin_${i.art}`)) throw new Error(`${MOD}: ${i.id}'s picture ${i.art} is not in the icon catalog`);
    await assertModifiers(`idea ${i.id}`, Object.fromEntries(Object.entries(i.modifier).filter(([k]) => !/^production_speed_\w+_factor$/.test(k))));
    loc.set(i.id, TEXT[i.id][0]); loc.set(`${i.id}_desc`, TEXT[i.id][1]);
  }
  // production_speed_<building>_factor is generated by the engine for each building type: the type must be one
  for (const i of ideaRows) for (const k of Object.keys(i.modifier)) { const m = /^production_speed_(\w+)_factor$/.exec(k); if (m && m[1] !== 'bunker') throw new Error(`${MOD}: ${i.id} speeds the unexpected building ${m[1]}`); }
  staged.text(FILES.ideas, `${hdr(MOD, SPEC, 'The national spirits of the levy bases and overlays, and the contingent an overlord summons.')}\n${format(`ideas = {\n${blk('country', ideaRows.map(i => blk(i.id, list(`picture = zin_${i.art}`, 'allowed = { always = no }', 'allowed_civil_war = { always = yes }', 'removal_cost = -1',
    blk('modifier', Object.entries(i.modifier).map(([k, v]) => `${k} = ${num(v)}`).join('\n'))))).join('\n'))}\n}`)}\n`);

  // ---- the conditional parts
  const whens = Object.entries(S.ideas).filter(([, i]) => i.when);
  const dm = whens.map(([id, i]) => ({ id: whenId(id, i), idea: id, art: i.art, trigger: CONDITIONS[i.when.condition].trigger, modifier: i.when.modifier }));
  for (const m of dm) { await assertModifiers(m.id, m.modifier); sprites.use(`GFX_modifiers_${m.id}`, m.art); loc.set(m.id, WHEN_TEXT[m.idea][0]); loc.set(`${m.id}_desc`, WHEN_TEXT[m.idea][1]); }
  staged.text(FILES.modifiers, `${hdr(MOD, SPEC, 'The parts of three spirits that hold only under a condition (enable), each removed with its spirit.')}\n${format(dm.map(m => blk(m.id, list(`icon = GFX_modifiers_${m.id}`,
    blk('enable', m.trigger), blk('remove_trigger', `NOT = { has_idea = ${m.idea} }`), Object.entries(m.modifier).map(([k, v]) => `${k} = ${num(v)}`)))).join('\n'))}\n`);

  // ---- opinion
  staged.text(FILES.opinions, `${hdr(MOD, SPEC, 'A neighbour\'s opinion of a realm that broke its Oath of Peace.')}\n${format(`opinion_modifiers = {\n${blk('zin_forces_oath_broken', list(`value = ${O.neighbourOpinion}`, `decay = ${num(O.opinionDecay)}`))}\n}`)}\n`);
  loc.set('zin_forces_oath_broken', 'Broke Its Oath of Peace');

  // ---- effects
  const startupRows = rows.map(([tag, r]) => {
    const spirits = spiritsOf(r), body = [];
    if (spirits.length) body.push(`add_ideas = { ${spirits.join(' ')} }`, ...spirits.filter(id => S.ideas[id].when).map(id => `add_dynamic_modifier = { modifier = ${whenId(id, S.ideas[id])} }`));
    if (r.order) body.push('set_country_flag = zin_forces_order');
    if (r.overlays.includes('contingent')) body.push('set_country_flag = zin_forces_contingent');
    if (!body.length) return '';
    return ifb(`country_exists = ${tag}`, blk(tag, list(`# ${r.name}: ${[r.basis, ...r.overlays].join(', ')}${r.order ? `; ${r.order}, ${r.orderDivisions} division(s)` : ''}`, ...body)));
  }).filter(Boolean);
  const drain = orders.map(([tag, r], k) => blk(k ? 'else_if' : 'if', list(blk('limit', `tag = ${tag}`),
    blk('damage_units', list(`template = ${q(r.order)}`, blk('limit', `tag = ${tag}`), `org_damage = ${num(R.orgDamage)}`, 'ratio = yes', 'army = yes')))));
  const effects = [
    blk('zin_forces_startup', list('# on_startup: the spirits of each realm\'s levy basis and overlays (with their conditional parts), the realms whose order has divisions, and the realms that owe a contingent.', ...startupRows)),
    blk('zin_forces_order_drain', list('# Scope: a sworn-order realm whose order refuses its war. The order\'s divisions (its template by name) lose organisation.', ...drain)),
  ];
  staged.text(FILES.effects, `${hdr(MOD, SPEC, 'Effects of the spirits and of the sworn orders.')}\n${format(effects.join('\n'))}\n`);

  // ---- on_actions: the start and the declaration (the declarer is ROOT, the war's target FROM)
  const onActions = blk('on_actions', list(
    blk('on_startup', blk('effect', blk('random_country', 'zin_forces_startup = yes'))),
    blk('on_declare_war', blk('effect', ifb(list('has_country_flag = zin_forces_order', 'NOT = { has_country_flag = zin_forces_order_refusing }'),
      blk('FROM', 'save_event_target_as = zin_forces_war_target'), 'country_event = { id = zin_forces.1 }')))));
  staged.text(FILES.onActions, `${hdr(MOD, SPEC, 'The spirits at the start, and the sworn order\'s word when its realm declares a war.')}\n${format(onActions)}\n`);

  // ---- tooltips
  const tt = (k, v) => loc.set(k, v);
  tt('zin_forces_order_out_tt', `For ${R.pulses * R.everyDays} days the order's divisions lose ${Math.round(R.orgDamage * 100)}% of their organisation every ${R.everyDays} days.`);
  tt('zin_forces_laws_open_tt', 'The heaviest levies can be called again.');
  tt('zin_forces_contingent_autonomy', 'The contingent was summoned');
  tt('zin_forces_contingent_tt', `[FROM.GetNameDefCap] musters its contingent for ${C.days} days, and its autonomy grows.`);

  // ---- decisions
  const breakOath = writeDecision({ id: 'zin_forces_break_oath', icon: O.icon, title: 'Break the Oath',
    desc: 'The crown declares the Oath of Peace void. The heaviest levies can be called, but the people who swore the oath and every neighbour who trusted it will remember.',
    visible: 'has_idea = zin_forces_oath_of_peace', cost: O.cost,
    effect: list('remove_ideas = zin_forces_oath_of_peace', `remove_dynamic_modifier = { modifier = ${whenId('zin_forces_oath_of_peace', S.ideas.zin_forces_oath_of_peace)} }`, `add_stability = ${num(O.breakStability)}`,
      blk('every_neighbor_country', 'add_opinion_modifier = { target = ROOT modifier = zin_forces_oath_broken }'), 'custom_effect_tooltip = zin_forces_laws_open_tt'),
    ai: `base = ${O.ai.base}\nmodifier = {\nadd = ${O.ai.losing}\nhas_defensive_war = yes\nsurrender_progress > ${num(O.ai.losingAt)}\n}` }, loc, sprites);
  const summon = writeDecision({ id: 'zin_forces_summon_contingent', icon: C.icon, title: 'Summon the Contingent',
    desc: '[FROM.GetNameDefCap] owes us a contingent in time of need. We call it now: its levy musters for our war, and it will expect to be repaid with a freer hand at home.',
    targets: contingents, target: blk('FROM', list('is_subject_of = ROOT', 'has_country_flag = zin_forces_contingent', `NOT = { has_idea = ${C.idea} }`)),
    visible: blk('any_subject_country', 'has_country_flag = zin_forces_contingent'), cost: C.cost,
    effect: list(blk('FROM', list(`add_timed_idea = { idea = ${C.idea} days = ${C.days} }`, `add_autonomy_ratio = { value = ${num(C.autonomy)} localization = zin_forces_contingent_autonomy }`, 'country_event = { id = zin_forces.3 }')), 'custom_effect_tooltip = zin_forces_contingent_tt'),
    ai: `base = ${C.ai.base}\nmodifier = {\nadd = ${C.ai.atWar}\nhas_war = yes\n}\nmodifier = {\nadd = ${C.ai.losing}\nsurrender_progress > ${num(C.ai.losingAt)}\n}` }, loc, sprites);
  const cat = category('zin_forces', { title: 'Oaths and Contingents', art: S.categoryIcon, priority: S.categoryPriority,
    desc: 'The oaths our people have sworn and the contingents our vassals owe us.',
    allowed: 'always = yes', visible: blk('OR', list('has_idea = zin_forces_oath_of_peace', blk('any_subject_country', 'has_country_flag = zin_forces_contingent'))) }, loc, sprites);
  staged.text(FILES.categories, `${hdr(MOD, SPEC, 'The decision category of the oaths and the contingents.')}\n${format(cat)}\n`);
  staged.text(FILES.decisions, `${hdr(MOD, SPEC, 'Break the Oath (a realm under the Oath of Peace) and Summon the Contingent (an overlord, aimed at a subject that owes one).')}\n${format(blk('zin_forces', `${breakOath}\n${summon}`))}\n`);

  // ---- events
  const E = [];
  const orderDesc = orders.map(([tag, r]) => ({ trigger: `tag = ${tag}`, text: tag === 'NRS'
    ? 'The Gourd-Bearers have heard of our war against [zin_forces_war_target.GetNameDef], and they do not think it just. They will not fill the gourd for it. Unless the crown pays their price, they will stay in camp while the rest of the host marches.'
    : `${r.order} have heard of our war against [zin_forces_war_target.GetNameDef], and their masters are not sure it is just. Their oath is to the realm's defence, not to every war its crown declares. Unless the crown pays their price, they will stay in camp while the rest of the host marches.` }));
  E.push(writeEvent('zin_forces', { id: 1, kind: 'country', picture: R.picture, title: 'The Order Will Not March',
    desc: [...orderDesc, { trigger: `NOT = { ${orders.map(([tag]) => `tag = ${tag}`).join(' ')} }`, text: 'The sworn order has heard of our war against [zin_forces_war_target.GetNameDef], and its masters are not sure it is just. Unless the crown pays their price, they will stay in camp while the rest of the host marches.' }],
    options: [
      { key: 'a', text: 'Pay the order its price.', ai: R.ai.pay, effect: `add_political_power = -${R.cost}` },
      { key: 'b', text: 'We march without them.', ai: R.ai.refuse, effect: list(`set_variable = { zin_forces_refusal_pulses = ${R.pulses} }`, `set_country_flag = { flag = zin_forces_order_refusing value = 1 days = ${R.pulses * R.everyDays} }`,
        'zin_forces_order_drain = yes', 'subtract_from_variable = { zin_forces_refusal_pulses = 1 }', `country_event = { id = zin_forces.2 days = ${R.everyDays} }`, 'custom_effect_tooltip = zin_forces_order_out_tt') },
    ] }, loc));
  E.push(writeEvent('zin_forces', { id: 2, kind: 'hidden', title: '', desc: '',
    options: [{ key: 'a', text: 'The order stays in camp.', effect: list(
      blk('if', list(blk('limit', 'check_variable = { zin_forces_refusal_pulses > 0 }'), 'zin_forces_order_drain = yes', 'subtract_from_variable = { zin_forces_refusal_pulses = 1 }', `country_event = { id = zin_forces.2 days = ${R.everyDays} }`)),
      blk('else', list('clear_variable = zin_forces_refusal_pulses', 'clr_country_flag = zin_forces_order_refusing'))) }] }, loc));
  E.push(writeEvent('zin_forces', { id: 3, kind: 'country', picture: C.picture, title: 'The Contingent Is Summoned',
    desc: '[FROM.GetNameDefCap] has called the contingent we owe. The levy musters under our own captains and marches to our overlord\'s war. We have paid our due, and we will remember that we paid it.',
    options: [{ key: 'a', text: 'We keep our oath.' }] }, loc));
  staged.text(FILES.events, `${hdr(MOD, SPEC, 'The sworn order\'s refusal (1, 2) and the summoned contingent (3).')}\n${format(`add_namespace = zin_forces\n\n${E.map(e => e.text).join('\n\n')}`)}\n`);

  staged.add(FILES.loc, loc.bytes());
  staged.text(FILES.gfx, sprites.text(hdr(MOD, SPEC, 'Sprites of the oaths and contingents and of the spirits\' conditional parts (the icon catalog\'s pictures).')));
  return { spirits: Object.keys(S.ideas).length, realms: startupRows.length, orders: orders.length, contingents: contingents.length, decisions: 2, events: E.length, loc: loc.size };
}
