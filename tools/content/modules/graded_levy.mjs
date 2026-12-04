// The graded levy (forces step 2; docs/plans/forces_manpower/plan.md section 3.7, docs/specs/04_mechanics/manpower_and_forces.md). A realm
// under the floor of the standing army (data/forces_situations.json world.floorPeople) keeps no standing division: modules/forces.mjs gives
// it a "Levy Band" template and the arms of its first call. When its land is threatened it raises the levy in steps, after Tyrol's
// Landlibell of 1511 (docs/plans/forces_manpower/research_manpower.md section 11): the first call (the Great Levy and a few bands), the
// whole force (the Writ and more bands), and the alarm bell (Every Hand to Arms for a season, then back to the Writ). At peace it sends
// the levy home: the bands disband, their men and arms return, and the law falls back to the Lord's Levy. "The Beacons Are Lit" offers
// the first call or the whole force to a levy realm a war is declared on, and to a levy realm already at war on the first day.
//   const out = await buildGradedLevy(staged, { levy })      build.mjs, after buildForces (levy: its result's tag -> { name, people, bandMen, template })
// Tuning and each people's words are data/forces_situations.json `levy`. Writes:
//   common/script_constants/zin_levy.txt               the calls' band caps
//   common/scripted_triggers/zin_levy.txt              zin_levy_threatened, zin_levy_law_below_<law>
//   common/scripted_effects/zin_levy.txt               the startup, the calls, raising bands, sending the levy home
//   common/scripted_localisation/zin_levy.txt          each people's words for the calls
//   common/on_actions/zin_levy.txt                     on_startup (the levy realms) and on_declare_war (the beacons)
//   common/decisions/categories/zin_levy.txt, common/decisions/zin_levy.txt
//   events/zin_levy.txt                                namespace zin_levy: 1 The Beacons Are Lit
//   localisation/english/zin_levy_l_english.yml, interface/zz_zin_levy.gfx
import { SITUATIONS } from '../lib/manpower.mjs';
import { PEOPLES } from './peoples.mjs';
import { Loc, hdr, format, list, blk, num, writeEvent, writeDecision, category, Sprites, loadCatalogKeys } from '../lib/mech_court_lib.mjs';

const MOD = 'graded_levy';
const SPEC = 'docs/specs/04_mechanics/manpower_and_forces.md';
export const FILES = {
  constants: 'common/script_constants/zin_levy.txt',
  triggers: 'common/scripted_triggers/zin_levy.txt',
  effects: 'common/scripted_effects/zin_levy.txt',
  scriptedLoc: 'common/scripted_localisation/zin_levy.txt',
  onActions: 'common/on_actions/zin_levy.txt',
  categories: 'common/decisions/categories/zin_levy.txt',
  decisions: 'common/decisions/zin_levy.txt',
  events: 'events/zin_levy.txt',
  loc: 'localisation/english/zin_levy_l_english.yml',
  gfx: 'interface/zz_zin_levy.gfx',
};
const K = key => `constant:zin_levy.${key}`;
const CALLS = ['first', 'whole', 'bell'];
// each call's scripted localisation (the title of its decision and of the event option), and the category's and the event's
const WORD_LOC = { first: 'GetLevyFirstCall', whole: 'GetLevyWholeCall', bell: 'GetLevyBell', home: 'GetLevyHome', event: 'GetLevyBeacons', category: 'GetLevyCategory' };

export function levyData() {
  const L = SITUATIONS.levy;
  if (!L) throw new Error(`${MOD}: data/forces_situations.json has no levy section`);
  const ladder = Object.keys(SITUATIONS.laws);
  for (const c of CALLS) if (!ladder.includes(L.calls[c].law)) throw new Error(`${MOD}: the ${c} call's law ${L.calls[c].law} is not on the ladder`);
  for (const l of [L.home.law, L.calls.bell.after]) if (!ladder.includes(l)) throw new Error(`${MOD}: ${l} is not on the ladder`);
  for (let i = 1; i < CALLS.length; i++) if (ladder.indexOf(L.calls[CALLS[i]].law) <= ladder.indexOf(L.calls[CALLS[i - 1]].law)) throw new Error(`${MOD}: each call raises the law above the last`);
  for (const [p, w] of Object.entries(L.words)) {
    if (p !== 'default' && !PEOPLES[p]) throw new Error(`${MOD}: words for the unknown people ${p}`);
    for (const k of Object.keys(WORD_LOC)) if (!w[k]) throw new Error(`${MOD}: the words of ${p} lack ${k}`);
  }
  return { L, ladder };
}

// A law raised only upward: true when the realm's mobilisation law is below `law` on the ladder.
const below = (ladder, law) => blk(`zin_levy_law_below_${law}`, list(`# The realm's mobilisation law is below ${law}.`, blk('OR', ladder.slice(0, ladder.indexOf(law)).map(l => `has_idea = ${l}`).join('\n'))));
const createBand = (template, factor) => `capital_scope = {\ncreate_unit = {\ndivision = "division_template = \\"${template}\\" start_experience_factor = ${num(SITUATIONS.levy.band.xp)} start_equipment_factor = ${num(SITUATIONS.levy.band.equipment)}${factor ? ` start_manpower_factor = ${num(factor)}` : ''}"\nowner = PREV\n}\n}`;

export async function buildGradedLevy(staged, { levy }) {
  if (!levy?.size) throw new Error(`${MOD}: no levy realms from buildForces`);
  const { L, ladder } = levyData();
  const loc = new Loc();
  const sprites = new Sprites(await loadCatalogKeys());
  sprites.decisionPrefix = 'zin_levy_';
  const templates = new Set([...levy.values()].map(r => r.template));
  if (templates.size !== 1) throw new Error(`${MOD}: the levy realms' band templates differ (${[...templates].join(', ')})`);
  const TEMPLATE = [...templates][0];
  for (const [tag, r] of levy) {
    if (!(r.bandMen > 0)) throw new Error(`${MOD}: ${r.name} (${tag}) has no men in its Levy Band`);
  }

  // ---- constants
  const constants = { first_bands: L.calls.first.bands, whole_bands: L.calls.whole.bands, bell_bands: L.calls.bell.bands, bell_stability: L.calls.bell.stability };
  staged.text(FILES.constants, format(`${hdr(MOD, SPEC, 'Tuning of the graded levy (tools/content/data/forces_situations.json levy): the Levy Bands each call may raise, the alarm bell\'s stability cost.')}\nzin_levy = {\nschema = {\nany_key = yes\ndata = fixed_point\n}\n${Object.entries(constants).map(([k, v]) => `${k} = ${num(v)}`).join('\n')}\n}\n`));

  // ---- triggers
  const lawsUsed = [...new Set([...CALLS.map(c => L.calls[c].law), L.calls.bell.after])];
  const triggers = [
    blk('zin_levy_threatened', list('# Scope: a levy realm. Its land is in danger: it is at war, a neighbour holds a war goal against it, or a neighbour at war borders it.',
      blk('OR', list('has_war = yes', blk('any_neighbor_country', 'has_wargoal_against = PREV'), blk('any_neighbor_country', 'has_war = yes'))))),
    ...lawsUsed.map(l => below(ladder, l)),
  ];
  staged.text(FILES.triggers, `${hdr(MOD, SPEC, 'Triggers of the graded levy (country scope).')}\n${format(triggers.join('\n'))}\n`);

  // ---- effects
  const [u1, u2, u3] = L.band.understrength;
  const raiseLaw = law => blk('if', list(blk('limit', `zin_levy_law_below_${law} = yes`), `add_ideas = ${law}`));
  const raiseCall = (c, understrength) => list(
    raiseLaw(L.calls[c].law),
    `set_temp_variable = { zin_arg_cap = ${K(`${c}_bands`)} }`,
    understrength ? 'set_country_flag = zin_levy_understrength' : '',
    blk('hidden_effect', 'zin_levy_raise_bands = yes'),
    understrength ? 'clr_country_flag = zin_levy_understrength' : '',
    `custom_effect_tooltip = zin_levy_raise_${c}_tt`);
  const startupRows = [...levy].sort(([a], [b]) => a.localeCompare(b, 'en')).map(([tag, r]) => {
    const firstDay = blk('if', list(blk('limit', 'has_war = yes'), `set_country_flag = { flag = zin_levy_first_day days = ${L.event.timeout} }`, 'country_event = { id = zin_levy.1 days = 1 }'));
    const body = blk(tag, list(`# ${r.name}, ${r.people}: a band of ${r.bandMen} men`, 'set_country_flag = zin_levy_realm', `set_variable = { zin_levy_band_men = ${r.bandMen} }`, firstDay));
    return blk('if', list(blk('limit', `country_exists = ${tag}`), body));
  });
  // A band's arms leave the stockpile with it (disband = yes on sending home returns them): realms with the same arms share one branch.
  const armsGroups = new Map();
  for (const [tag, r] of [...levy].sort(([a], [b]) => a.localeCompare(b, 'en'))) {
    const key = JSON.stringify(r.arms ?? []);
    if (!(r.arms ?? []).length) throw new Error(`${MOD}: ${r.name} (${tag}) has a Levy Band with no arms`);
    (armsGroups.get(key) ?? armsGroups.set(key, []).get(key)).push(tag);
  }
  const armsBranches = [...armsGroups].map(([key, tags], i) => blk(i ? 'else_if' : 'if', list(blk('limit', blk('OR', list(...tags.map(t => `tag = ${t}`)))),
    ...JSON.parse(key).map(a => `add_equipment_to_stockpile = { type = ${a.type} amount = -${a.amount} }`))));
  const draw = factor => list('zin_levy_band_arms = yes', 'set_temp_variable = { zin_levy_draw = zin_levy_band_men }', `multiply_temp_variable = { zin_levy_draw = ${num(-factor)} }`, 'add_manpower = zin_levy_draw', 'add_to_temp_variable = { zin_levy_raised = 1 }');
  const wholeBands = blk('while_loop_effect', list(
    blk('limit', list('check_variable = { zin_levy_left > 0 }', 'check_variable = { var = zin_levy_pool value = zin_levy_band_men compare = greater_than_or_equals }')),
    createBand(TEMPLATE), draw(1),
    'subtract_from_temp_variable = { zin_levy_pool = zin_levy_band_men }', 'subtract_from_temp_variable = { zin_levy_left = 1 }'));
  const tiers = [u1, u2, u3].map((f, i) => blk(i ? 'else_if' : 'if', list(
    blk('limit', `check_variable = { var = zin_levy_share value = ${num(f)} compare = greater_than_or_equals }`), createBand(TEMPLATE, f), draw(f))));
  const lastBand = blk('if', list(blk('limit', list('has_country_flag = zin_levy_understrength', 'check_variable = { zin_levy_raised = 0 }')),
    'set_temp_variable = { zin_levy_share = zin_levy_pool }', 'divide_temp_variable = { zin_levy_share = zin_levy_band_men }', ...tiers));
  const effects = [
    blk('zin_levy_startup', list('# on_startup: marks each realm under the floor of the standing army as a levy realm, with the men of its Levy Band; a levy realm at war on the first day hears the beacons.',
      ...startupRows)),
    blk('zin_levy_raise_bands', list('# Scope: a levy realm. Input: zin_arg_cap, the most Levy Bands the call raises. Each band is drawn whole from the men in the pool',
      '# (zin_levy_band_men a band); with none to be had and the flag zin_levy_understrength set (the alarm bell), one band as large as the pool allows.',
      'set_temp_variable = { zin_levy_left = zin_arg_cap }', 'clear_variable = zin_arg_cap',
      'set_temp_variable = { zin_levy_pool = manpower_k }', 'multiply_temp_variable = { zin_levy_pool = 1000 }', 'set_temp_variable = { zin_levy_raised = 0 }',
      blk('if', list(blk('limit', `has_template = "${TEMPLATE}"`), wholeBands, lastBand)))),
    blk('zin_levy_band_arms', list('# Scope: a levy realm raising one band: the band arms leave the stockpile (a band of a stockpile without them brings its own).', ...armsBranches)),
    blk('zin_levy_call_first', list('# Scope: a levy realm. The first call: the Great Levy and its first bands.', 'set_country_flag = zin_levy_called', raiseCall('first', false))),
    blk('zin_levy_call_whole', list('# Scope: a levy realm. The whole force: the Writ and more bands (the first call is made with it when it was not).',
      'set_country_flag = zin_levy_called', 'set_country_flag = zin_levy_whole', raiseCall('whole', false))),
    blk('zin_levy_ring_bell', list('# Scope: a levy realm at war. The alarm bell: every able hand for a season (the decision\'s days), and a last band even from a pool too small for a whole one.',
      `set_temp_variable = { zin_levy_stability = ${K('bell_stability')} }`, 'add_stability = zin_levy_stability', raiseCall('bell', true))),
    blk('zin_levy_bell_ends', list('# Scope: a levy realm. The season of the bell is over: Every Hand to Arms gives way to the Writ.',
      blk('if', list(blk('limit', `has_idea = ${L.calls.bell.law}`), `add_ideas = ${L.calls.bell.after}`)))),
    blk('zin_levy_send_home', list('# Scope: a levy realm at peace. The bands disband (their men and arms return to the pool) and the law falls back to the Lord\'s Levy.',
      blk('hidden_effect', `delete_unit = { division_template = "${TEMPLATE}" disband = yes }`), 'custom_effect_tooltip = zin_levy_send_home_tt',
      blk('if', list(blk('limit', `NOT = { has_idea = ${L.home.law} }`), `add_ideas = ${L.home.law}`)),
      'clr_country_flag = zin_levy_called', 'clr_country_flag = zin_levy_whole')),
  ];
  staged.text(FILES.effects, `${hdr(MOD, SPEC, 'Effects of the graded levy. Arguments are the temporary variables zin_arg_<name>.')}\n${format(effects.join('\n'))}\n`);

  // ---- each people's words
  const peoples = Object.keys(L.words).filter(p => p !== 'default');
  for (const [p, w] of Object.entries(L.words)) for (const k of Object.keys(WORD_LOC)) loc.set(`zin_levy_${k}_${p}`, w[k]);
  const scriptedLoc = Object.entries(WORD_LOC).map(([k, name]) => blk('defined_text', list(`name = ${name}`,
    ...peoples.map(p => blk('text', list(blk('trigger', `has_country_flag = zin_people_${p}`), `localization_key = zin_levy_${k}_${p}`))),
    blk('text', `localization_key = zin_levy_${k}_default`))));
  staged.text(FILES.scriptedLoc, `${hdr(MOD, SPEC, "Each people's words for the levy's calls (data/forces_situations.json levy.words); scope: the levy realm.")}\n${format(scriptedLoc.join('\n'))}\n`);

  // ---- on_actions
  const onActions = blk('on_actions', list(
    // on_startup gives no country scope (checks/engine_forms.mjs startup_scope): the effect names each realm itself
    blk('on_startup', blk('effect', blk('random_country', 'zin_levy_startup = yes'))),
    blk('on_declare_war', list('# ROOT declares war on FROM: a levy realm that has not called its levy hears the beacons.',
      blk('effect', blk('FROM', blk('if', list(blk('limit', 'has_country_flag = zin_levy_realm\nNOT = { has_country_flag = zin_levy_called }'), 'country_event = { id = zin_levy.1 }'))))))));
  staged.text(FILES.onActions, `${hdr(MOD, SPEC, 'The graded levy: the levy realms at the start, and the beacons when a war is declared on one.')}\n${format(onActions)}\n`);

  // ---- localisation of the calls
  const bandsTip = (c, extra = '') => `Raises up to ${L.calls[c].bands} Levy Bands from the men in our pool, [?zin_levy_band_men|0] men a band${extra}. The bands bring their own arms.`;
  loc.set('zin_levy_raise_first_tt', bandsTip('first'));
  loc.set('zin_levy_raise_whole_tt', bandsTip('whole'));
  loc.set('zin_levy_raise_bell_tt', bandsTip('bell', '; if the pool cannot fill one, every hand left makes one last band'));
  loc.set('zin_levy_send_home_tt', 'Every Levy Band goes home: its men and arms return to the pool.');
  loc.set('zin_levy_threatened_tt', 'Our land is threatened: we are at war, a neighbour holds a war goal against us, or a neighbour at war borders us.');

  // ---- decisions
  const threatened = blk('custom_trigger_tooltip', list('tooltip = zin_levy_threatened_tt', 'zin_levy_threatened = yes'));
  const I = L.icons, A = L.ai;
  const decisions = [
    writeDecision({ id: 'zin_levy_first', icon: I.first, title: `[ROOT.${WORD_LOC.first}]`,
      desc: 'The first call goes out to every steading: the men the land can spare without leaving the fields bare. The levy serves within our borders and goes home when the danger passes.',
      visible: 'NOT = { has_country_flag = zin_levy_called }', available: threatened, cost: L.calls.first.cost, effect: 'zin_levy_call_first = yes',
      ai: `base = 0\nmodifier = {\nadd = ${A.first.atWar}\nhas_war = yes\n}\nmodifier = {\nadd = ${A.first.threatened}\nhas_war = no\n}` }, loc, sprites),
    writeDecision({ id: 'zin_levy_whole', icon: I.whole, title: `[ROOT.${WORD_LOC.whole}]`,
      desc: 'Every household sends its fighting men: the whole force of the land takes the field. The fields will be thin this season, and the realm will feel it if the war is long.',
      visible: 'has_country_flag = zin_levy_called\nNOT = { has_country_flag = zin_levy_whole }', available: threatened, cost: L.calls.whole.cost, effect: 'zin_levy_call_whole = yes',
      ai: `base = 0\nmodifier = {\nadd = ${A.whole.atWar}\nhas_war = yes\n}\nmodifier = {\nfactor = ${A.whole.losingFactor}\nsurrender_progress > ${num(A.whole.losing)}\n}` }, loc, sprites),
    writeDecision({ id: 'zin_levy_bell', icon: I.bell, title: `[ROOT.${WORD_LOC.bell}]`,
      desc: 'The last call: every hand that can bear arms, servants, labourers and craftsmen with the rest, until the danger is past. No land can keep this for more than a season, and the people will remember the cost.',
      visible: 'has_country_flag = zin_levy_whole', available: 'has_war = yes', cost: L.calls.bell.cost, days: L.calls.bell.days, cooldown: L.calls.bell.cooldown,
      effect: 'zin_levy_ring_bell = yes', remove: 'zin_levy_bell_ends = yes',
      ai: `base = 0\nmodifier = {\nadd = ${A.bell.losing}\nsurrender_progress > ${num(A.bell.losingAt)}\n}\nmodifier = {\nadd = ${A.bell.capital}\ncapital_scope = { NOT = { is_controlled_by = ROOT } }\n}` }, loc, sprites),
    writeDecision({ id: 'zin_levy_home', icon: I.home, title: `[ROOT.${WORD_LOC.home}]`,
      desc: 'The danger is past. The bands go home to their fields and crafts, and the land keeps only its lords\' own men until it is threatened again.',
      visible: 'has_country_flag = zin_levy_called', available: 'has_war = no', effect: 'zin_levy_send_home = yes',
      ai: `base = ${A.home.base}\nmodifier = {\nfactor = ${num(A.home.threatenedFactor)}\nzin_levy_threatened = yes\n}` }, loc, sprites),
  ];
  const cat = category('zin_levy', { title: `[ROOT.${WORD_LOC.category}] of [ROOT.GetNameDef]`, art: I.category, priority: L.categoryPriority,
    desc: 'We keep no standing host. When war comes, the levy is raised in steps: the first call, the whole force, and at the last every hand that can bear arms, for a season at most. The levy serves within our land and goes home at peace.',
    allowed: 'always = yes', visible: 'has_country_flag = zin_levy_realm' }, loc, sprites);
  staged.text(FILES.categories, `${hdr(MOD, SPEC, 'The decision category of the graded levy.')}\n${format(cat)}\n`);
  staged.text(FILES.decisions, `${hdr(MOD, SPEC, 'Decisions of the graded levy: the first call, the whole force, the alarm bell, sending the levy home.')}\n${format(blk('zin_levy', decisions.join('\n')))}\n`);

  // ---- the event
  const E = L.event;
  const ev = writeEvent('zin_levy', {
    id: 1, kind: 'country', picture: E.picture, title: `[ROOT.${WORD_LOC.event}]`, timeout: E.timeout,
    desc: [
      { trigger: 'has_country_flag = zin_levy_first_day', text: 'The year opens on war, and we keep no standing host. Our strength is the levy of our people, raised in steps: the first call, then the whole force, and at the last every hand that can bear arms. How far do we call now?' },
      { trigger: 'NOT = { has_country_flag = zin_levy_first_day }', text: '[FROM.GetNameDefCap] has declared war on us, and we keep no standing host. Our strength is the levy of our people, raised in steps: the first call, then the whole force, and at the last every hand that can bear arms. How far do we call now?' },
    ],
    options: [
      { key: 'a', text: `[ROOT.${WORD_LOC.first}]: the first call.`, ai: E.ai.first, effect: 'zin_levy_call_first = yes' },
      { key: 'b', text: `[ROOT.${WORD_LOC.whole}]: the whole force at once.`, ai: `base = ${E.ai.whole}\nmodifier = {\nfactor = ${E.ai.strongFactor}\n# on the first day no realm declared the war: FROM is read only for a declared one\nif = {\nlimit = { has_country_flag = zin_levy_first_day }\nalways = no\n}\nelse = {\nFROM = { num_divisions > ${E.ai.strongDivisions} }\n}\n}`, effect: 'zin_levy_call_whole = yes' },
      { key: 'c', text: 'The lords\' own men will hold for now.', ai: E.ai.none },
    ],
  }, loc);
  staged.text(FILES.events, `${hdr(MOD, SPEC, 'The beacons: a levy realm a war reaches chooses how far to call its levy.')}\n${format(`add_namespace = zin_levy\n\n${ev.text}`)}\n`);

  staged.add(FILES.loc, loc.bytes());
  staged.text(FILES.gfx, sprites.text(hdr(MOD, SPEC, 'Sprites of the graded levy (the icon catalog\'s pictures).')));
  return { realms: levy.size, decisions: decisions.length, loc: loc.size, template: TEMPLATE };
}
