// A host beyond its means and the hired companies (forces step 3; docs/plans/forces_manpower/plan.md sections 3.5 and 3.6,
// docs/specs/04_mechanics/manpower_and_forces.md section 7.3 and 7.4).
//
// A host beyond its means (Aenor, Goldoroth, Stabilo, the Klungori Guard): the dynamic modifier "A Host Beyond Its Means" costs political
// power and consumer goods for each division above what the realm's people keep at peace (modules/forces.mjs measures it). A variable counts
// the months of arrears; it grows on the realm's own on_monthly_<TAG> as its crisis variant says (data host.variants: the treasury cannot
// pay, the host is larger than its means, always, or while at war), and never in a month the host lives on occupied enemy land. At 6, 12
// and 18 months the Reckoning chain fires: the Captains' Petition, Mutiny in [state], the Reckoning. The decisions Pay the Host, Settle the
// Veterans and Disband the Host to Its Means, and the Klungori Guard's Sell the Company, answer it. Aenor pays its host from the Golden
// Court's treasury (zin_economy_add_gold) instead of political power.
//
// Hired companies (Blackton, Luthuus, Ostoroth, Saopon, Stabilo): each company is a division created at the start with an id of its own
// (create_unit id; delete_unit deletes it by that id), since no trigger tells a division's template. The dynamic modifier "Free Companies
// in Our Pay" costs political power for each company and gives weekly manpower while the contract runs. Loyalty (0 to 100) falls each
// month the contract has lapsed, faster when the realm is losing; the events The Companies Demand Their Wages, Desertion (one company
// leaves) and The Turncoat (one company goes over to the strongest enemy, which gets the template and the division) follow it. The
// decisions are Renew the Contracts, Hire a Free Company (its seller, if it exists, is paid) and Dismiss the Companies.
//
//   const out = await buildHostCrisis(staged, { hosts, hired })     build.mjs, after buildForces (its result's hosts and hired maps)
// Tuning is data/forces_situations.json `host` and `companies`. Writes:
//   common/script_constants/zin_host.txt       the upkeep rates
//   common/dynamic_modifiers/zin_host.txt      A Host Beyond Its Means, Free Companies in Our Pay, Veterans on the Land
//   common/opinion_modifiers/zin_host.txt      the seller's and the buyer's opinion
//   common/scripted_triggers/zin_host.txt, common/scripted_effects/zin_host.txt
//   common/on_actions/zin_host.txt             on_startup (the realms, the companies) and on_monthly_<TAG> of each realm
//   common/decisions/categories/zin_host.txt, common/decisions/zin_host.txt
//   events/zin_host.txt                        namespace zin_host: 1 to 4 the host, 11 to 14 the companies
//   localisation/english/zin_host_l_english.yml, interface/zz_zin_host.gfx
import { SITUATIONS } from '../lib/manpower.mjs';
import { assertModifiers } from '../lib/core.mjs';
import { Loc, hdr, format, list, blk, num, writeEvent, writeDecision, category, Sprites, loadCatalogKeys } from '../lib/mech_court_lib.mjs';

const MOD = 'host_crisis';
const SPEC = 'docs/specs/04_mechanics/manpower_and_forces.md';
export const FILES = {
  constants: 'common/script_constants/zin_host.txt',
  modifiers: 'common/dynamic_modifiers/zin_host.txt',
  opinions: 'common/opinion_modifiers/zin_host.txt',
  triggers: 'common/scripted_triggers/zin_host.txt',
  effects: 'common/scripted_effects/zin_host.txt',
  onActions: 'common/on_actions/zin_host.txt',
  categories: 'common/decisions/categories/zin_host.txt',
  decisions: 'common/decisions/zin_host.txt',
  events: 'events/zin_host.txt',
  loc: 'localisation/english/zin_host_l_english.yml',
  gfx: 'interface/zz_zin_host.gfx',
};
const K = key => `constant:zin_host.${key}`;
const GROWS = ['treasury', 'excess', 'always', 'war'];
const ifb = (cond, ...body) => blk('if', list(blk('limit', cond), ...body));
const q = s => `"${String(s).replace(/"/g, '\\"')}"`;

export function hostData() {
  const H = SITUATIONS.host, C = SITUATIONS.companies;
  if (!H || !C) throw new Error(`${MOD}: data/forces_situations.json lacks host or companies`);
  for (const [v, d] of Object.entries(H.variants)) if (!GROWS.includes(d.grows)) throw new Error(`${MOD}: variant ${v} grows by the unknown rule ${d.grows}`);
  if (!(H.petition.at < H.mutiny.at && H.mutiny.at < H.reckoning.at)) throw new Error(`${MOD}: the Reckoning's months must rise`);
  const L = C.loyalty;
  if (!(L.turncoat < L.desert && L.desert < L.demand && L.demand < L.start && L.start <= L.max)) throw new Error(`${MOD}: the loyalty thresholds must rise to the start`);
  return { H, C };
}

// the division_template effect that gives an enemy the company's template (the same block as the order of battle's)
const templateBlock = r => blk('division_template', list(`name = ${q(r.company)}`,
  blk('regiments', r.regiments.map(p => `${p.sub} = { x = ${p.x} y = ${p.y} }`).join('\n')),
  r.support.length ? blk('support', r.support.map((s, i) => `${s} = { x = 0 y = ${i} }`).join('\n')) : ''));
const companyUnit = (r, xp, owner, extra = '') => blk('create_unit', list(`division = "division_template = \\"${r.company.replace(/"/g, '')}\\" start_experience_factor = ${num(xp)} start_equipment_factor = 1"`, `owner = ${owner}`, extra));

export async function buildHostCrisis(staged, { hosts, hired }) {
  if (!hosts?.size || !hired?.size) throw new Error(`${MOD}: no hosts or hired companies from buildForces`);
  const { H, C } = hostData();
  const loc = new Loc();
  const sprites = new Sprites(await loadCatalogKeys());
  sprites.decisionPrefix = 'zin_host_';
  const hostRows = [...hosts].sort(([a], [b]) => a.localeCompare(b, 'en'));
  const hireRows = [...hired].sort(([a], [b]) => a.localeCompare(b, 'en'));
  for (const [tag, h] of hostRows) if (!H.variants[h.crisis.variant]) throw new Error(`${MOD}: ${h.name} (${tag}) has the unknown crisis ${h.crisis.variant}`);
  if (hostRows.some(([, h]) => h.crisis.treasury && h.crisis.treasury !== 'zin_aenor_gold')) throw new Error(`${MOD}: a treasury other than the Golden Court's`);
  if (!hosts.has(H.sell.tag)) throw new Error(`${MOD}: the seller of the company ${H.sell.tag} is not a host beyond its means`);
  const slots = new Map(hireRows.map(([tag, r], i) => [tag, { base: C.idBase + i * C.idStep, max: r.divisions.length + C.hire.max }]));
  for (const [tag, s] of slots) if (s.max >= C.idStep) throw new Error(`${MOD}: ${tag} has more company slots than its id block`);
  const U = H.upkeep, CU = C.upkeep, LY = C.loyalty;

  // ---- constants (the rates the monthly effects multiply by)
  const constants = { pp_per_excess: U.ppPerExcess, cg_per_excess: U.consumerGoodsPerExcess, gold_per_division: U.goldPerDivision, pp_per_company: CU.ppPerCompany, manpower_share: CU.weeklyManpowerShare };
  staged.text(FILES.constants, format(`${hdr(MOD, SPEC, 'Upkeep rates of a host beyond its means and of the hired companies (tools/content/data/forces_situations.json host, companies).')}\nzin_host = {\nschema = {\nany_key = yes\ndata = fixed_point\n}\n${Object.entries(constants).map(([k, v]) => `${k} = ${num(v)}`).join('\n')}\n}\n`));

  // ---- dynamic modifiers and opinions
  const dm = {
    zin_host_beyond_means: { political_power_gain: 'zin_host_pp', consumer_goods_factor: 'zin_host_cg' },
    zin_hire_in_our_pay: { political_power_gain: 'zin_hire_pp', weekly_manpower: 'zin_hire_mp' },
    zin_host_veterans: { monthly_population: num(H.settle.population), stability_factor: num(H.settle.stability) },
  };
  for (const [id, m] of Object.entries(dm)) await assertModifiers(id, m);
  const dmArt = { zin_host_beyond_means: H.icons.modifier, zin_hire_in_our_pay: C.icons.modifier, zin_host_veterans: H.icons.settle };
  for (const id of Object.keys(dm)) sprites.use(`GFX_modifiers_${id}`, dmArt[id]);
  staged.text(FILES.modifiers, format(`${hdr(MOD, SPEC, 'A host beyond its means and the companies in pay: their values are variables recomputed each month (zin_host_refresh, zin_hire_refresh); the settled veterans last a year.')}\n${Object.entries(dm).map(([id, m]) => blk(id, list(`icon = GFX_modifiers_${id}`, Object.entries(m).map(([k, v]) => `${k} = ${v}`)))).join('\n')}\n`));
  loc.set('zin_host_beyond_means', 'A Host Beyond Its Means');
  loc.set('zin_host_beyond_means_desc', 'Our host is larger than our people can keep, and its pay runs months behind. The captains count the arrears, and so do the men.');
  loc.set('zin_hire_in_our_pay', 'Free Companies in Our Pay');
  loc.set('zin_hire_in_our_pay_desc', 'Free companies fight under their own captains for our coin. While their contracts are paid they find their own recruits; when the pay is late, their loyalty goes with it.');
  loc.set('zin_host_veterans', 'Veterans on the Land');
  loc.set('zin_host_veterans_desc', 'Soldiers paid off with land take up the plough. Their farms fill the villages and their stories fill the taverns.');
  staged.text(FILES.opinions, format(`${hdr(MOD, SPEC, 'Opinion of a realm that paid well: the seller of a free company, the buyer of the Klungori company.')}\nopinion_modifiers = {\n${blk('zin_host_paid_well', list(`value = ${C.hire.sellerOpinion}`, 'decay = 1'))}\n}\n`));
  loc.set('zin_host_paid_well', 'Paid Well for Our Companies');

  // ---- triggers
  const growsBy = {
    treasury: 'has_country_flag = zin_host_unpaid_month',
    excess: 'check_variable = { zin_host_excess > 0 }',
    always: 'always = yes',
    war: 'has_war = yes',
  };
  const triggers = [
    blk('zin_host_on_enemy_land', list('# Scope: a realm. Its host lives on occupied enemy land this month: it controls a state of a country it is at war with.',
      blk('any_controlled_state', list('NOT = { is_owned_by = ROOT }', blk('owner', 'has_war_with = ROOT'))))),
    blk('zin_host_arrears_grow', list('# Scope: a host beyond its means (ROOT). The month adds to the arrears: by its crisis variant, never while it lives on enemy land.',
      'NOT = { zin_host_on_enemy_land = yes }',
      blk('OR', Object.entries(H.variants).map(([v, d]) => blk('AND', list(`has_country_flag = zin_host_${v}`, growsBy[d.grows]))).join('\n')))),
    blk('zin_hire_losing', list('# Scope: a realm with hired companies. The war goes against it.', `surrender_progress > ${num(LY.losingAt)}`)),
    blk('zin_host_buyer', list('# Scope: a country next to the Klungori Guard (ROOT). It is at war, not with ROOT, and could buy the company.',
      'has_war = yes', 'NOT = { has_war_with = ROOT }', 'NOT = { tag = ROOT }')),
  ];
  staged.text(FILES.triggers, `${hdr(MOD, SPEC, 'Triggers of a host beyond its means and of the hired companies (country scope).')}\n${format(triggers.join('\n'))}\n`);

  // ---- effects: the host
  const P = H.petition, M = H.mutiny, R = H.reckoning;
  const chainFlags = ['zin_host_petitioned', 'zin_host_mutinied', 'zin_host_reckoned'];
  const startupHost = hostRows.map(([tag, h]) => ifb(`country_exists = ${tag}`, blk(tag, list(
    `# ${h.name}: ${h.crisis.variant}, ${h.divisions} divisions, ${h.means} kept by its people at peace, ${h.crisis.arrears} months of arrears`,
    'set_country_flag = zin_host_crisis', `set_country_flag = zin_host_${h.crisis.variant}`,
    h.crisis.treasury ? 'set_country_flag = zin_host_paid_by_treasury' : '',
    `set_variable = { zin_host_means = ${h.means} }`, `set_variable = { zin_host_arrears = ${h.crisis.arrears} }`,
    'add_dynamic_modifier = { modifier = zin_host_beyond_means }', 'zin_host_refresh = yes'))));
  const disbandLoop = list(
    blk('while_loop_effect', list(blk('limit', list('check_variable = { zin_host_left > 0 }', 'num_divisions > 1')),
      blk('random_country_division', 'destroy_unit = yes'), 'subtract_from_temp_variable = { zin_host_left = 1 }')));
  const hostEffects = [
    blk('zin_host_startup', list('# on_startup: the hosts beyond their means, with what their people keep at peace (modules/forces.mjs) and their starting arrears.', ...startupHost)),
    blk('zin_host_refresh', list('# Scope: a host beyond its means. The divisions above its means and the modifier\'s costs (a realm paying from its treasury pays no political power).',
      'set_variable = { zin_host_excess = num_divisions }', 'subtract_from_variable = { zin_host_excess = zin_host_means }', 'clamp_variable = { var = zin_host_excess min = 0 }',
      'set_variable = { zin_host_pp = zin_host_excess }', `set_temp_variable = { zin_host_rate = ${K('pp_per_excess')} }`, 'multiply_variable = { zin_host_pp = zin_host_rate }',
      ifb('has_country_flag = zin_host_paid_by_treasury', 'set_variable = { zin_host_pp = 0 }'),
      'set_variable = { zin_host_cg = zin_host_excess }', `set_temp_variable = { zin_host_rate = ${K('cg_per_excess')} }`, 'multiply_variable = { zin_host_cg = zin_host_rate }',
      'force_update_dynamic_modifier = yes')),
    blk('zin_host_pay_treasury', list('# Scope: a host paid from the Golden Court\'s treasury. The month\'s pay of every division leaves the treasury when it can; otherwise the month goes unpaid.',
      'clr_country_flag = zin_host_unpaid_month',
      'set_temp_variable = { zin_host_wage = num_divisions }', `set_temp_variable = { zin_host_rate = ${K('gold_per_division')} }`, 'multiply_temp_variable = { zin_host_wage = zin_host_rate }',
      blk('if', list(blk('limit', 'check_variable = { var = zin_aenor_gold value = zin_host_wage compare = greater_than_or_equals }'),
        'set_temp_variable = { zin_arg_value = zin_host_wage }', 'multiply_temp_variable = { zin_arg_value = -1 }', 'zin_economy_add_gold = yes')),
      blk('else', 'set_country_flag = zin_host_unpaid_month'))),
    blk('zin_host_monthly', list('# on_monthly_<TAG> of a host beyond its means: the upkeep, the arrears and the Reckoning chain.',
      ifb('has_country_flag = zin_host_crisis', list(
        'zin_host_refresh = yes',
        ifb('has_country_flag = zin_host_paid_by_treasury', 'zin_host_pay_treasury = yes'),
        ifb('zin_host_arrears_grow = yes', 'add_to_variable = { zin_host_arrears = 1 }'),
        ifb(`check_variable = { zin_host_arrears < ${P.at} }`, ...chainFlags.map(f => `clr_country_flag = ${f}`)),
        blk('if', list(blk('limit', list(`check_variable = { zin_host_arrears > ${R.at - 1} }`, 'NOT = { has_country_flag = zin_host_reckoned }')), 'set_country_flag = zin_host_reckoned', 'country_event = { id = zin_host.3 }')),
        blk('else_if', list(blk('limit', list(`check_variable = { zin_host_arrears > ${M.at - 1} }`, 'NOT = { has_country_flag = zin_host_mutinied }')), 'set_country_flag = zin_host_mutinied', 'country_event = { id = zin_host.2 }')),
        blk('else_if', list(blk('limit', list(`check_variable = { zin_host_arrears > ${P.at - 1} }`, 'NOT = { has_country_flag = zin_host_petitioned }')), 'set_country_flag = zin_host_petitioned', 'country_event = { id = zin_host.1 }')))))),
    blk('zin_host_pay', list('# Scope: a host beyond its means. Input zin_arg_months: the months of arrears paid. Below the petition\'s months the chain can run again.',
      'subtract_from_variable = { zin_host_arrears = zin_arg_months }', 'clear_variable = zin_arg_months', 'clamp_variable = { var = zin_host_arrears min = 0 }',
      ifb(`check_variable = { zin_host_arrears < ${P.at} }`, ...chainFlags.map(f => `clr_country_flag = ${f}`)), 'custom_effect_tooltip = zin_host_pay_tt')),
    blk('zin_host_disband', list('# Scope: a realm. Input zin_arg_divisions: so many of its divisions leave the host, their men and arms with them; one always stays.',
      'set_temp_variable = { zin_host_left = zin_arg_divisions }', 'clear_variable = zin_arg_divisions', disbandLoop, 'zin_host_refresh = yes')),
    blk('zin_host_end', list('# Scope: a host beyond its means. The crisis ends: the arrears are settled and the modifier goes.',
      'clr_country_flag = zin_host_crisis', 'clr_country_flag = zin_host_unpaid_month', ...chainFlags.map(f => `clr_country_flag = ${f}`),
      'set_variable = { zin_host_arrears = 0 }', 'remove_dynamic_modifier = { modifier = zin_host_beyond_means }', 'custom_effect_tooltip = zin_host_end_tt')),
  ];

  // ---- effects: the companies
  const perTag = (fn) => hireRows.map(([tag, r], i) => blk(i ? 'else_if' : 'if', list(blk('limit', `tag = ${tag}`), fn(tag, r, slots.get(tag)))));
  const slotsOf = s => Array.from({ length: s.max }, (_, k) => k + 1);
  const startupHire = hireRows.map(([tag, r]) => {
    const s = slots.get(tag);
    return ifb(`country_exists = ${tag}`, blk(tag, list(
      `# ${r.name}: ${r.divisions.length} of ${r.company}, ${r.men} men a company${r.seller ? `, sold by ${r.seller}` : ''}; ids ${s.base + 1} to ${s.base + s.max}`,
      'set_country_flag = zin_hire_realm', `set_variable = { zin_hire_count = ${r.divisions.length} }`, `set_variable = { zin_hire_men = ${Math.round(r.men)} }`,
      `set_variable = { zin_hire_loyalty = ${LY.start} }`, `set_variable = { zin_hire_months = ${C.term} }`,
      ...r.divisions.map((d, k) => blk(String(d.state), companyUnit(r, d.xp, tag, `prioritize_location = ${d.province}\nid = ${s.base + k + 1}`))),
      'add_dynamic_modifier = { modifier = zin_hire_in_our_pay }', 'zin_hire_refresh = yes')));
  });
  // the company at slot zin_hire_count (the last hired) leaves; `to` is the effect that gives it to an enemy, or none
  const lastCompany = give => perTag((tag, r, s) => list(...slotsOf(s).map(k => ifb(`check_variable = { zin_hire_count = ${k} }`, `delete_unit = { id = ${s.base + k} }`)),
    give ? blk('event_target:zin_hire_turned_to', list(blk('if', list(blk('limit', `NOT = { has_template = ${q(r.company)} }`), templateBlock(r))), blk('capital_scope', companyUnit(r, C.hire.xp, 'PREV')))) : ''));
  const hireEffects = [
    blk('zin_hire_startup', list('# on_startup: each realm\'s companies are created with their ids where the order of battle placed them (modules/forces.mjs); the contract is new.', ...startupHire)),
    blk('zin_hire_refresh', list('# Scope: a realm with hired companies. Their political power cost and weekly recruits while the contract runs; nothing while it has lapsed.',
      'set_variable = { zin_hire_pp = 0 }', 'set_variable = { zin_hire_mp = 0 }',
      ifb('check_variable = { zin_hire_months > 0 }',
        'set_variable = { zin_hire_pp = zin_hire_count }', `set_temp_variable = { zin_hire_rate = ${K('pp_per_company')} }`, 'multiply_variable = { zin_hire_pp = zin_hire_rate }',
        'set_variable = { zin_hire_mp = zin_hire_count }', 'multiply_variable = { zin_hire_mp = zin_hire_men }', `set_temp_variable = { zin_hire_rate = ${K('manpower_share')} }`, 'multiply_variable = { zin_hire_mp = zin_hire_rate }', 'round_variable = zin_hire_mp'),
      'force_update_dynamic_modifier = yes')),
    blk('zin_hire_monthly', list('# on_monthly_<TAG> of a realm with hired companies: the contract runs down; a lapsed one costs loyalty, which the events follow.',
      ifb('check_variable = { zin_hire_count > 0 }', list(
        blk('if', list(blk('limit', 'check_variable = { zin_hire_months > 0 }'), 'subtract_from_variable = { zin_hire_months = 1 }')),
        blk('else', list(`subtract_from_variable = { zin_hire_loyalty = ${LY.late} }`, ifb('zin_hire_losing = yes', `subtract_from_variable = { zin_hire_loyalty = ${LY.losing} }`))),
        `clamp_variable = { var = zin_hire_loyalty min = 0 max = ${LY.max} }`,
        ifb(`check_variable = { zin_hire_loyalty > ${LY.demand - 1} }`, 'clr_country_flag = zin_hire_demanded'),
        blk('if', list(blk('limit', list(`check_variable = { zin_hire_loyalty < ${LY.turncoat} }`, 'has_war = yes')), 'country_event = { id = zin_host.13 }')),
        blk('else_if', list(blk('limit', `check_variable = { zin_hire_loyalty < ${LY.desert} }`), 'country_event = { id = zin_host.12 }')),
        blk('else_if', list(blk('limit', list(`check_variable = { zin_hire_loyalty < ${LY.demand} }`, 'NOT = { has_country_flag = zin_hire_demanded }')), 'set_country_flag = zin_hire_demanded', 'country_event = { id = zin_host.11 }')),
        'zin_hire_refresh = yes')))),
    blk('zin_hire_renew', list('# Scope: a realm with hired companies. The contracts run a new term and the companies\' loyalty rises.',
      `set_variable = { zin_hire_months = ${C.term} }`, `add_to_variable = { zin_hire_loyalty = ${LY.renew} }`, `clamp_variable = { var = zin_hire_loyalty min = 0 max = ${LY.max} }`,
      'clr_country_flag = zin_hire_demanded',
      // a seller that keeps the Book of Contracts (modules/forces_spirits.mjs) is paid for each renewed contract as for each hire
      ...perTag((tag, r) => r.seller ? ifb(`country_exists = ${r.seller}`, blk(r.seller, ifb('has_idea = zin_forces_book_of_contracts', `add_political_power = ${C.renew.sellerGain}`))) : ''),
      'zin_hire_refresh = yes', 'custom_effect_tooltip = zin_hire_renew_tt')),
    blk('zin_hire_add', list('# Scope: a realm with hired companies. One more company, at the next id, at the capital; its seller, if it exists, is paid.',
      'add_to_variable = { zin_hire_count = 1 }',
      ...perTag((tag, r, s) => list(...slotsOf(s).map(k => ifb(`check_variable = { zin_hire_count = ${k} }`, blk('capital_scope', companyUnit(r, C.hire.xp, 'PREV', `id = ${s.base + k}`)))),
        r.seller ? ifb(`country_exists = ${r.seller}`, blk(r.seller, list(`add_political_power = ${C.hire.sellerGain}`, 'add_opinion_modifier = { target = ROOT modifier = zin_host_paid_well }'))) : '')),
      'zin_hire_refresh = yes', 'custom_effect_tooltip = zin_hire_add_tt')),
    blk('zin_hire_desert', list('# Scope: a realm with hired companies. The last company hired leaves, men and arms.', lastCompany(false),
      'subtract_from_variable = { zin_hire_count = 1 }', `add_to_variable = { zin_hire_loyalty = ${C.desertion.loyalty} }`, 'zin_hire_refresh = yes', 'custom_effect_tooltip = zin_hire_desert_tt')),
    blk('zin_hire_turn', list('# Scope: a realm with hired companies, at war. The last company hired goes over to its strongest enemy (the event target zin_hire_turned_to).',
      lastCompany(true), 'subtract_from_variable = { zin_hire_count = 1 }', 'zin_hire_refresh = yes', 'custom_effect_tooltip = zin_hire_turn_tt')),
    blk('zin_hire_strongest_enemy', list('# Scope: a realm at war. Saves its enemy with the most divisions as zin_hire_turned_to.',
      'set_temp_variable = { zin_hire_best = -1 }',
      blk('every_enemy_country', list(blk('limit', 'check_variable = { num_divisions > zin_hire_best }'), 'set_temp_variable = { zin_hire_best = num_divisions }', 'save_event_target_as = zin_hire_turned_to')))),
    blk('zin_hire_dismiss', list('# Scope: a realm with hired companies. Every company goes home, the contracts end and the modifier goes.',
      ...perTag((tag, r, s) => list(...slotsOf(s).map(k => `delete_unit = { id = ${s.base + k} }`))),
      'set_variable = { zin_hire_count = 0 }', 'set_variable = { zin_hire_months = 0 }', 'clr_country_flag = zin_hire_demanded',
      'remove_dynamic_modifier = { modifier = zin_hire_in_our_pay }', 'custom_effect_tooltip = zin_hire_dismiss_tt')),
  ];
  staged.text(FILES.effects, `${hdr(MOD, SPEC, 'Effects of a host beyond its means and of the hired companies. Arguments are the temporary variables zin_arg_<name>.')}\n${format([...hostEffects, ...hireEffects].join('\n'))}\n`);

  // ---- on_actions: the start, and each realm's own month (no world-wide pulse)
  const monthly = new Map();
  for (const [tag] of hostRows) monthly.set(tag, ['zin_host_monthly = yes']);
  for (const [tag] of hireRows) monthly.set(tag, [...(monthly.get(tag) ?? []), 'zin_hire_monthly = yes']);
  const onActions = blk('on_actions', list(
    // on_startup gives no country scope (checks/engine_forms.mjs startup_scope): the effects name each realm themselves
    blk('on_startup', blk('effect', blk('random_country', list('zin_host_startup = yes', 'zin_hire_startup = yes')))),
    ...[...monthly].sort(([a], [b]) => a.localeCompare(b, 'en')).map(([tag, fx]) => blk(`on_monthly_${tag}`, blk('effect', list(fx))))));
  staged.text(FILES.onActions, `${hdr(MOD, SPEC, 'The hosts and the companies at the start, and each realm\'s own month.')}\n${format(onActions)}\n`);

  // ---- tooltips
  const tt = (k, v) => loc.set(k, v);
  tt('zin_host_pay_tt', 'The host\'s arrears fall: [?zin_host_arrears|0] months are still owed.');
  tt('zin_host_end_tt', 'The host is paid off: §YA Host Beyond Its Means§! ends, and no arrears are counted.');
  tt('zin_host_arrears_tt', 'The host is owed [?zin_host_arrears|0] months of pay.');
  tt('zin_host_excess_tt', 'Our host is larger than our people can keep at peace.');
  tt('zin_host_buyer_tt', 'A neighbour at war, not at war with us, would buy the company.');
  tt('zin_hire_renew_tt', `The contracts run for another ${C.term} months, and the companies' loyalty rises by ${LY.renew}.`);
  tt('zin_hire_add_tt', 'One more free company enters our pay at our capital.');
  tt('zin_hire_desert_tt', 'The last company we hired leaves our service, with its men and arms.');
  tt('zin_hire_turn_tt', 'The last company we hired goes over to [zin_hire_turned_to.GetNameDef], with its men and arms.');
  tt('zin_hire_dismiss_tt', 'Every free company leaves our service, and no contract is paid.');
  tt('zin_hire_lapsed_tt', 'The companies\' contracts have run out.');
  tt('zin_host_disband_n_tt', 'Divisions leave the host with their men and arms.');

  // ---- decisions: the host
  const HA = H.ai, I = H.icons;
  const n = v => num(v);
  const arrears = c => blk('custom_trigger_tooltip', list('tooltip = zin_host_arrears_tt', c));
  const disband = k => list(`set_temp_variable = { zin_arg_divisions = ${k} }`, 'zin_host_disband = yes');
  const hostDecisions = [
    writeDecision({ id: 'zin_host_pay', icon: I.pay, title: 'Pay the Host',
      desc: 'Every coin the crown can find goes to the paymasters. Three months of the arrears are paid out in the camps, and the captains stop counting for a while.',
      available: arrears('check_variable = { zin_host_arrears > 0 }'), cost: H.pay.cost, cooldown: H.pay.cooldown,
      effect: list(`set_temp_variable = { zin_arg_months = ${H.pay.clears} }`, 'zin_host_pay = yes'),
      ai: `base = ${HA.pay.base}\n${HA.pay.steps.map(s => `modifier = {\nadd = ${s.add}\ncheck_variable = { zin_host_arrears > ${s.above} }\n}`).join('\n')}\nmodifier = {\nfactor = ${n(HA.pay.lowPowerFactor)}\nhas_political_power < ${H.pay.cost * HA.pay.lowPowerMultiple}\n}` }, loc, sprites),
    writeDecision({ id: 'zin_host_settle', icon: I.settle, title: 'Settle the Veterans',
      desc: 'The oldest companies are paid with land instead of coin. They lay down their arms and take up the plough, and the villages fill again.',
      available: `num_divisions > ${H.settle.divisions + 1}`, cost: H.settle.cost, cooldown: H.settle.cooldown,
      effect: list(disband(H.settle.divisions), `add_dynamic_modifier = { modifier = zin_host_veterans days = ${H.settle.days} }`),
      ai: `base = ${HA.settle.base}\nmodifier = {\nadd = ${HA.settle.peaceAdd}\nhas_war = no\n}` }, loc, sprites),
    writeDecision({ id: 'zin_host_disband', icon: I.disband, title: 'Disband the Host to Its Means',
      desc: 'The host is cut to what our people can keep. The men sent home take their arms and their grievances with them, but the arrears end with the host that earned them.',
      visible: 'check_variable = { zin_host_excess > 0 }', available: blk('custom_trigger_tooltip', list('tooltip = zin_host_excess_tt', 'check_variable = { zin_host_excess > 0 }')), cost: H.disband.cost,
      effect: list('set_temp_variable = { zin_arg_divisions = zin_host_excess }', 'zin_host_disband = yes', 'custom_effect_tooltip = zin_host_disband_n_tt', 'zin_host_end = yes'),
      ai: `base = ${HA.disband.base}\nmodifier = {\nadd = ${HA.disband.peaceAdd}\nhas_war = no\ncheck_variable = { zin_host_arrears > ${HA.disband.arrearsAt - 1} }\n}` }, loc, sprites),
    writeDecision({ id: 'zin_host_sell', icon: I.sell, title: 'Sell the Company',
      desc: 'The Guard has not been paid since the crown stopped paying. A neighbour at war will pay for sworn men who know their work: the whole company marches under its banner, and the arrears go with it.',
      visible: `tag = ${H.sell.tag}`, available: blk('custom_trigger_tooltip', list('tooltip = zin_host_buyer_tt', blk('any_neighbor_country', 'zin_host_buyer = yes'))),
      effect: list(
        blk('random_neighbor_country', list(blk('limit', 'zin_host_buyer = yes'), 'save_event_target_as = zin_host_buyer')),
        blk('event_target:zin_host_buyer', list(`add_political_power = -${H.sell.price}`, 'add_opinion_modifier = { target = ROOT modifier = zin_host_paid_well }', 'country_event = { id = zin_host.4 }')),
        blk('event_target:zin_host_buyer', blk('ROOT', 'transfer_units_fraction = { target = PREV army_ratio = 1 navy_ratio = 0 air_ratio = 0 stockpile_ratio = 0 }')),
        `add_political_power = ${H.sell.gain}`, 'zin_host_end = yes'),
      ai: `base = ${HA.sell.base}` }, loc, sprites),
  ];
  // the Sell the Company decision is only for the Klungori Guard; its visible trigger keeps it out of every other host's list
  const hostCat = category('zin_host', { title: 'A Host Beyond Its Means', art: I.category, priority: H.categoryPriority,
    desc: 'Our host is owed [?zin_host_arrears|0] months of pay. At six months the captains petition, at twelve the camps mutiny, and at eighteen the host takes its pay one way or another.',
    allowed: 'always = yes', visible: 'has_country_flag = zin_host_crisis' }, loc, sprites);

  // ---- decisions: the companies
  const CA = C.ai, CI = C.icons;
  const hireDecisions = [
    writeDecision({ id: 'zin_hire_renew', icon: CI.renew, title: 'Renew the Contracts',
      desc: 'The captains are paid in full and sign for another season. A paid company finds its own recruits and keeps its word.',
      visible: 'check_variable = { zin_hire_count > 0 }', available: blk('custom_trigger_tooltip', list('tooltip = zin_hire_lapsed_tt', 'check_variable = { zin_hire_months < 1 }')),
      cost: C.renew.cost, effect: 'zin_hire_renew = yes',
      ai: `base = ${CA.renew.base}\nmodifier = {\nadd = ${CA.renew.atWar}\nhas_war = yes\n}\nmodifier = {\nadd = ${CA.renew.lowLoyaltyAdd}\ncheck_variable = { zin_hire_loyalty < ${CA.renew.lowLoyalty} }\n}` }, loc, sprites),
    writeDecision({ id: 'zin_hire_add', icon: CI.hire, title: 'Hire a Free Company',
      desc: 'Another company signs our contract and marches to the capital. Its captain asks only that the pay comes on time.',
      visible: 'has_country_flag = zin_hire_realm', available: list('check_variable = { zin_hire_months > 0 }',
        blk('custom_trigger_tooltip', list('tooltip = zin_hire_room_tt', blk('OR', hireRows.map(([tag]) => blk('AND', list(`tag = ${tag}`, `check_variable = { zin_hire_count < ${slots.get(tag).max} }`))).join('\n'))))),
      cost: C.hire.cost, effect: 'zin_hire_add = yes',
      ai: `base = ${CA.hire.base}\nmodifier = {\nadd = ${CA.hire.atWar}\nhas_war = yes\n}\nmodifier = {\nadd = ${CA.hire.losing}\nsurrender_progress > ${n(CA.hire.losingAt)}\n}` }, loc, sprites),
    writeDecision({ id: 'zin_hire_dismiss', icon: CI.dismiss, title: 'Dismiss the Companies',
      desc: 'The contracts are not renewed. The free companies march out under their own banners, to whoever pays next.',
      visible: 'check_variable = { zin_hire_count > 0 }', effect: 'zin_hire_dismiss = yes',
      ai: `base = ${CA.dismiss.base}\nmodifier = {\nadd = ${CA.dismiss.peaceLowLoyalty}\nhas_war = no\ncheck_variable = { zin_hire_loyalty < ${LY.demand} }\n}` }, loc, sprites),
  ];
  tt('zin_hire_room_tt', 'No more companies will sign with us than the captains we know can bring.');
  const hireCat = category('zin_hire', { title: 'Free Companies in Our Pay', art: CI.category, priority: C.categoryPriority,
    desc: '[?zin_hire_count|0] free companies serve us. Their contracts run [?zin_hire_months|0] more months, and their loyalty stands at [?zin_hire_loyalty|0] of 100.',
    allowed: 'always = yes', visible: 'has_country_flag = zin_hire_realm' }, loc, sprites);
  staged.text(FILES.categories, `${hdr(MOD, SPEC, 'The decision categories of a host beyond its means and of the hired companies.')}\n${format(`${hostCat}\n${hireCat}`)}\n`);
  staged.text(FILES.decisions, `${hdr(MOD, SPEC, 'Decisions of a host beyond its means (pay, settle, disband, sell) and of the hired companies (renew, hire, dismiss).')}\n${format(`${blk('zin_host', hostDecisions.join('\n'))}\n${blk('zin_hire', hireDecisions.join('\n'))}`)}\n`);

  // ---- events
  const variantDesc = (byVariant, fallback) => [
    ...Object.entries(byVariant).map(([v, text]) => ({ trigger: `has_country_flag = zin_host_${v}`, text })),
    { trigger: `NOT = { ${Object.keys(byVariant).map(v => `has_country_flag = zin_host_${v}`).join(' ')} }`, text: fallback }];
  const E = [];
  E.push(writeEvent('zin_host', { id: 1, kind: 'country', picture: H.picture.petition, title: 'The Captains\' Petition',
    desc: variantDesc({
      league_debt: 'The captains of the League\'s host come to the council with a petition and the war\'s accounts. Six months of pay are owed, and the League\'s debt grows faster than its victories. They ask politely, this once.',
      parade_army: 'The captains of the parade host come to the palace with a petition. The Golden Court\'s coffers paid for banners and triumphs, but not for six months of wages. They ask politely, this once.',
    }, 'The captains come to us with a petition. Six months of pay are owed, the men are selling their boots, and the camp followers have stopped extending credit. They ask politely, this once.'),
    options: [
      { key: 'a', text: 'Pay what we can.', ai: H.ai.petition.pay, effect: list(`add_political_power = -${P.payCost}`, `set_temp_variable = { zin_arg_months = ${P.payClears} }`, 'zin_host_pay = yes') },
      { key: 'b', text: 'Promise them the pay after the next victory.', ai: H.ai.petition.promise, effect: list(`add_stability = ${n(P.promiseStability)}`) },
      { key: 'c', text: 'Send two companies home unpaid.', ai: H.ai.petition.disband, effect: list(disband(P.disband), 'custom_effect_tooltip = zin_host_disband_n_tt') },
    ] }, loc));
  E.push(writeEvent('zin_host', { id: 2, kind: 'country', picture: H.picture.mutiny, title: 'Mutiny in [zin_host_mutiny_state.GetName]',
    immediate: blk('random_owned_controlled_state', list(blk('limit', 'is_capital = no'), 'save_event_target_as = zin_host_mutiny_state')) + '\n' + ifb('NOT = { has_event_target = zin_host_mutiny_state }', blk('capital_scope', 'save_event_target_as = zin_host_mutiny_state')),
    desc: variantDesc({
      league_debt: 'The League\'s soldiers in [zin_host_mutiny_state.GetName] have elected their own officers and locked the gates. A year of pay is owed for a war the League still borrows to fight, and the mutineers swear they will not march again until it is paid.',
    }, 'The soldiers in [zin_host_mutiny_state.GetName] have elected their own officers and locked the gates. A year of pay is owed. They hold the town, feed themselves from its markets, and swear they will not march again until they are paid.'),
    options: [
      { key: 'a', text: 'Pay them double to end it.', ai: H.ai.mutiny.pay, effect: list(`add_political_power = -${M.payCost}`, `set_temp_variable = { zin_arg_months = ${M.payClears} }`, 'zin_host_pay = yes') },
      { key: 'b', text: 'Hang the ringleaders.', ai: H.ai.mutiny.hang, effect: list(`add_war_support = ${n(M.hangWarSupport)}`, `army_experience = ${M.hangArmyXp}`) },
      { key: 'c', text: 'Let them go.', ai: H.ai.mutiny.letGo, effect: list(disband(M.letGoDisband), 'custom_effect_tooltip = zin_host_disband_n_tt') },
    ] }, loc));
  E.push(writeEvent('zin_host', { id: 3, kind: 'country', picture: H.picture.reckoning, title: 'The Reckoning',
    desc: variantDesc({
      league_debt: 'Eighteen months unpaid. The League\'s host no longer asks: its captains have drawn up the reckoning themselves. Either a third of the host goes home with what it can carry, or the host takes its pay from the League\'s own towns.',
      unpaid_company: 'Eighteen months unpaid, and more before them: the Guard\'s captains have drawn up the reckoning. Either a third of the company lays down its oath and goes home, or the company takes its pay from the farms below the pass.',
    }, 'Eighteen months unpaid. The host no longer asks: its captains have drawn up the reckoning themselves. Either a third of the host goes home with what it can carry, or the host takes its pay from the land.'),
    options: [
      { key: 'a', text: 'A third of the host goes home.', ai: H.ai.reckoning.disband, effect: list('set_temp_variable = { zin_arg_divisions = num_divisions }', `multiply_temp_variable = { zin_arg_divisions = ${n(R.disbandShare)} }`, 'round_temp_variable = zin_arg_divisions', 'zin_host_disband = yes', 'custom_effect_tooltip = zin_host_disband_n_tt', 'set_variable = { zin_host_arrears = 0 }', ...chainFlags.map(f => `clr_country_flag = ${f}`)) },
      { key: 'b', text: 'Let the host take its pay from the land.', ai: `base = ${H.ai.reckoning.plunder}\nmodifier = {\nfactor = ${H.ai.reckoning.plunderAtWar}\nhas_war = yes\n}`,
        effect: list(`add_stability = ${n(R.plunderStability)}`,
          blk('every_owned_state', list(blk('limit', 'is_controlled_by = ROOT'), `damage_building = { type = infrastructure damage = ${n(R.plunderInfrastructure)} }`)),
          blk('every_controlled_state', list(blk('limit', 'NOT = { is_owned_by = ROOT }'), `add_compliance = ${R.plunderCompliance}`)),
          'set_variable = { zin_host_arrears = 0 }', ...chainFlags.map(f => `clr_country_flag = ${f}`)) },
    ] }, loc));
  E.push(writeEvent('zin_host', { id: 4, kind: 'country', picture: H.picture.sold, title: 'The Company Comes to Us',
    desc: '[FROM.GetNameDefCap] has sold us its sworn company. The Guard marches under our orders now, with its captains, its oath and its long memory of the crown that stopped paying.',
    options: [{ key: 'a', text: 'Pay them on time.' }] }, loc));
  const LYd = LY;
  E.push(writeEvent('zin_host', { id: 11, kind: 'country', picture: C.picture.wages, title: 'The Companies Demand Their Wages',
    desc: 'The captains of the free companies come in a body. Their contracts have run out and their men have not been paid. They speak plainly: a company that is not paid finds someone who will pay it.',
    options: [
      { key: 'a', text: 'Pay them and sign again.', ai: C.ai.wages.pay, effect: list(`add_political_power = -${C.wages.payCost}`, 'zin_hire_renew = yes', `add_to_variable = { zin_hire_loyalty = ${C.wages.payLoyalty - LYd.renew} }`, `clamp_variable = { var = zin_hire_loyalty min = 0 max = ${LYd.max} }`) },
      { key: 'b', text: 'They will be paid when the treasury allows.', ai: C.ai.wages.refuse, effect: list(`add_to_variable = { zin_hire_loyalty = ${C.wages.refuseLoyalty} }`, 'custom_effect_tooltip = zin_hire_loyalty_falls_tt') },
    ] }, loc));
  tt('zin_hire_loyalty_falls_tt', `The companies' loyalty falls by ${-C.wages.refuseLoyalty}.`);
  E.push(writeEvent('zin_host', { id: 12, kind: 'country', picture: C.picture.desertion, title: 'Desertion',
    desc: 'In the night a whole company struck its tents and marched away with its arms, its wagons and its captain. The others watched it go, and they are counting their own arrears.',
    options: [{ key: 'a', text: 'Let them go.', effect: 'zin_hire_desert = yes' }] }, loc));
  E.push(writeEvent('zin_host', { id: 13, kind: 'country', picture: C.picture.turncoat, title: 'The Turncoat',
    immediate: 'zin_hire_strongest_enemy = yes',
    desc: 'A company we paid has crossed the lines. Its captain sold his men, his banner and our dispositions to [zin_hire_turned_to.GetNameDef], who pays on time.',
    options: [{ key: 'a', text: 'Curse his name.', effect: list(ifb('has_event_target = zin_hire_turned_to', 'zin_hire_turn = yes', blk('event_target:zin_hire_turned_to', 'country_event = { id = zin_host.14 }')), blk('else', 'zin_hire_desert = yes')) }] }, loc));
  E.push(writeEvent('zin_host', { id: 14, kind: 'country', picture: C.picture.crossing, title: 'A Company Crosses the Lines',
    desc: 'A free company in the pay of [FROM.GetNameDef] has come over to us, with its arms and everything its captain knows of their plans.',
    options: [{ key: 'a', text: 'Pay them on time.' }] }, loc));
  staged.text(FILES.events, `${hdr(MOD, SPEC, 'The Reckoning chain of a host beyond its means (1 to 3), the sold company (4), and the hired companies\' wages, desertion and turncoats (11 to 14).')}\n${format(`add_namespace = zin_host\n\n${E.map(e => e.text).join('\n\n')}`)}\n`);

  staged.add(FILES.loc, loc.bytes());
  staged.text(FILES.gfx, sprites.text(hdr(MOD, SPEC, 'Sprites of a host beyond its means and of the hired companies (the icon catalog\'s pictures).')));
  return { hosts: hosts.size, hired: hired.size, companies: hireRows.reduce((a, [, r]) => a + r.divisions.length, 0), decisions: hostDecisions.length + hireDecisions.length, events: E.length, loc: loc.size };
}
