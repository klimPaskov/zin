// The Fifth Age stage of every people's system (docs/specs/04_mechanics/peoples/00_framework.md section 7; each people's spec, "Fifth Age";
// docs/specs/02_lore/fifth_age_proposal.md). Every verb here shows only once zin_pp_fifth_age is set (an ending, or 1760.3.1 at the story
// pace). The stages are proposals (answer 275: lanes propose, the owner approves): nothing forces them; they are choices a realm may take,
// and their AI weights are leans. Cosmetic names (the Gathered Holds, the Stone Road, the Bridge-King and the like) are cosmetic tags with
// their own flags (peoples/cosmetic.mjs); the flag zin_pp_<key>_<name>_named is set beside each.
// Scope conventions as in kit.mjs: a state-targeted decision has FROM the state; a country-targeted one FROM the realm.
import { ge, lt, gt, ifb, OR, tip, hidden, callv } from './kit.mjs';
import { named, namedWords } from './cosmetic.mjs';

const FA = 'zin_pp_fifth_age = yes';
const folkOf = p => (p.folks.length === 1 ? `has_country_flag = zin_folk_${p.folks[0]}` : OR(...p.folks.map(f => `has_country_flag = zin_folk_${f}`)));

// A Fifth Age decision: hidden until the age turns; marked for the tests (fifth: true).
function fa(p, def) {
  const gate = `${FA}\n${def.answer ? '' : folkOf(p)}`.trim();
  const d = { icon: p.cat.icon, ...def, fifth: true, visible: def.visible ? `${gate}\n${def.visible}` : gate };
  if (d.stateTarget || d.target) d.rootTrigger = d.rootTrigger ? `${FA}\n${d.rootTrigger}` : (def.answer ? FA : `${FA}\n${folkOf(p)}`);
  return p.decision(d);
}
// At least n realms carry tie t held by ROOT (a collection count; inclusive, so value > n - 1 means n or more), in plain words.
function held(p, t, n, key, words) {
  p.text({ [key]: words, [`${key}_c`]: words });
  return `custom_trigger_tooltip = {\ntooltip = ${key}\ncollection_size = {\ninput = {\ninput = game:all_countries\noperators = { limit = { has_variable = ${t.var}_by var:${t.var}_by = { tag = ROOT } } }\nname = ${key}_c\n}\nvalue > ${n - 1}\n}\n}`;
}
// At least n states pass the state trigger body (a collection count over every state), in plain words.
function states(p, body, n, key, words) {
  p.text({ [key]: words, [`${key}_c`]: words });
  return `custom_trigger_tooltip = {\ntooltip = ${key}\ncollection_size = {\ninput = {\ninput = game:all_states\noperators = { limit = { ${body} } }\nname = ${key}_c\n}\nvalue > ${n - 1}\n}\n}`;
}
// A literal tuning number kept in the people's constants table (for the fields that take no constant: counts, costs, days).
const N = (p, name, v) => { p.tune(name, v); return p.constants[name]; };
// A league of the people: found it (or use the one ROOT leads) and invite every realm the limit names (THIS = the invited realm).
const league = (name, limit, chance) => list2('if = { limit = { is_in_faction = no } create_faction = ' + name + ' }',
  `if = {\nlimit = { is_faction_leader = yes }\nevery_country = {\nlimit = {\nNOT = { tag = ROOT }\n${limit}\n}\nsave_event_target_as = zin_pp_realm\nROOT = {\nset_temp_variable = { zin_arg_chance = ${chance} }\nzin_pp_league_invite = yes\n}\n}\n}`);
const offer = (limit, chance) => `every_country = {\nlimit = {\nNOT = { tag = ROOT }\n${limit}\n}\nsave_event_target_as = zin_pp_realm\nROOT = {\nset_temp_variable = { zin_arg_chance = ${chance} }\nzin_pp_subject_offer = yes\n}\n}`;
const list2 = (...a) => a.filter(Boolean).join('\n');
const tieHeld = t => `has_variable = ${t.var}_by\nvar:${t.var}_by = { tag = ROOT }`;
const V = (p, id) => p.values.find(v => v.id === id) && { var: p.K(id), add: `zin_pp_${p.key}_add_${id}` };
const S = (p, id) => p.stateValues.find(v => v.id === id) && { var: p.K(id), add: `zin_pp_${p.key}_state_add_${id}` };
const Ti = (p, id) => p.ties.find(v => v.id === id) && { var: p.K(id), add: `zin_pp_${p.key}_tie_${id}` };
const need = (x, what) => { if (!x) throw new Error(`fifth.mjs: ${what} is missing`); return x; };
// a state-value spread on FROM with a settle of wild land and a cession ask of owned land once the value is full (the common Fifth Age shape)
function spreadDecision(p, { id, title, desc, sv, add, ask, target, words, chance = 30, cost = 30, cooldown, ai = 'base = 10\nmodifier = {\nfactor = 0\nhas_war = yes\n}', array = 'zin_pp_nbr' }) {
  const amount = p.tune(`fa_${id}_add`, add), askAt = p.tune(`fa_${id}_ask`, ask);
  fa(p, { id, title, desc, stateTarget: true, targetArray: array, cost, cooldown,
    target: `FROM = {\nimpassable = no\nNOT = { has_state_flag = zin_pp_${p.key}_fa_${id}_done }\n${target}\n}`,
    effect: [tip(`zin_pp_${p.key}_${id}_tt`), hidden('FROM = {', callv(sv.add, amount), `set_state_flag = { flag = zin_pp_${p.key}_fa_${id}_done days = ${N(p, `fa_${id}_days`, 365)} }`,
      'save_event_target_as = zin_pp_state', '}',
      ifb(`FROM = { zin_state_has_owner = no }`, 'zin_pp_settle = yes'),
      `else_if = {\nlimit = {\nFROM = {\nNOT = { check_variable = { ${sv.var} < ${askAt} } }\nOWNER = { zin_pp_fair_target = yes NOT = { has_war_with = ROOT } }\n}\n}\nset_temp_variable = { zin_arg_chance = ${chance} }\nzin_pp_cede_ask = yes\n}`)].join('\n'), ai });
  p.text({ [`zin_pp_${p.key}_${id}_tt`]: words });
}

const STAGES = {
  // ------------------------------------------------------------------ men: the Crown's Inheritance and the Charter of Free Towns
  men(p, { tagOf }) {
    const fealty = need(V(p, 'fealty'), 'men fealty');
    fa(p, { id: 'fa_inherit', title: 'The Crown\'s Inheritance', stateTarget: true, targetArray: 'zin_pp_nbr', cost: 40,
      desc: 'The old crown lands of the Middle Lands lie in pieces among lesser lords. Our blood, our charters and our swords all say part of them is ours.',
      rootTrigger: `${FA}\nhas_country_flag = zin_folk_men\nhas_war = no\n${ge(fealty.var, p.tune('fa_inherit_fealty', 50))}`,
      target: 'FROM = {\nzin_is_region_middle_lands = yes\nzin_pp_old_front = yes\nzin_state_has_owner = yes\nNOT = { is_claimed_by = ROOT }\nNOT = { has_state_flag = zin_pp_men_inherit_asked }\nOWNER = { has_country_flag = zin_folk_men zin_pp_fair_target = yes NOT = { has_war_with = ROOT } }\n}',
      effect: [tip('zin_pp_men_fa_inherit_tt'), hidden('FROM = { add_claim_by = ROOT save_event_target_as = zin_pp_state set_state_flag = { flag = zin_pp_men_inherit_asked days = 1825 } }',
        `set_temp_variable = { zin_arg_chance = ${N(p, 'fa_inherit_chance', 20)} }`,
        'if = { limit = { FROM = { OWNER = { has_opinion = { target = ROOT value > 49 } } } } add_to_temp_variable = { zin_arg_chance = 25 } }', 'zin_pp_cede_ask = yes')].join('\n'),
      ai: 'base = 8\nmodifier = {\nadd = 8\nFROM = { is_core_of = ROOT }\n}' });
    p.text({ zin_pp_men_fa_inherit_tt: 'We claim [From.GetName] by the old crown\'s inheritance, and ask its lord to give it up by charter; a refusal leaves the claim for the sword.' });
    fa(p, { id: 'fa_charter', title: 'The Charter of Free Towns', once: true, cost: 100,
      desc: 'Our lords have kept faith with the crown for a generation. Let them sit as a council of free towns and rule with us, not under us.',
      available: `has_war = no\n${ge(fealty.var, N(p, 'fa_charter_fealty', 90))}`,
      effect: [tip('zin_pp_men_fa_charter_tt'), hidden('add_ideas = zin_pp_men_free_towns', named(p, 'free_towns'))].join('\n'),
      ai: 'base = 20' });
    p.idea('free_towns', { name: 'The Charter of Free Towns', desc: 'The lords of the realm sit as one council of free towns. The crown speaks for them; they answer to their towns.', picture: p.cat.icon,
      modifier: { stability_factor: 0.1, political_power_gain: 0.2, industrial_capacity_factory: 0.05 } });
    p.text({ zin_pp_men_fa_charter_tt: 'Our lords become a council of free towns: more calm, more authority, and better workshops.' + namedWords('free_towns') });
  },
  // ------------------------------------------------------------------ elves: the Re-greening and the Ending of the Refusal
  elves(p) {
    const song = need(S(p, 'song'), 'elves song'), memory = need(V(p, 'memory'), 'elves memory');
    spreadDecision(p, { id: 'fa_regreen', title: 'Sing the Burned Wood Back', sv: song, add: 30, ask: 100, chance: 40,
      desc: 'Beside us lies land the war burned and emptied. No forest grows there now, but the song remembers one.',
      target: 'zin_is_region_middle_lands = yes\nOR = {\nzin_pp_old_front = yes\nzin_state_has_owner = no\n}\nindustrial_complex < 1',
      words: 'The song of [From.GetName] grows by 30, whether it was a forest or not; wild land is settled, and a sung land at a hundred is asked to come home.' });
    fa(p, { id: 'fa_refusal', icon: 'elven_council', title: 'End the Refusal', once: true, cost: 75,
      desc: 'Since Edran no elven house has sworn an open bond with men. One realm of men has never wounded a wood. Let the bond be offered to it.',
      rootTrigger: `${FA}\nhas_country_flag = zin_folk_elves\n${ge(memory.var, p.tune('fa_refusal_memory', 90))}`,
      target: 'FROM = {\nhas_country_flag = zin_folk_men\nNOT = { has_war_with = ROOT }\nhas_opinion = { target = ROOT value > 49 }\nNOT = { has_country_flag = zin_pp_elves_wood_wounder }\n}',
      effect: [tip('zin_pp_elves_fa_refusal_tt'), hidden('save_event_target_as = zin_pp_holder', `FROM = { country_event = { id = ${p.ev(90)} } }`)].join('\n'), ai: 'base = 15' });
    p.text({ zin_pp_elves_fa_refusal_tt: '[From.GetName] is offered the first open bond since Edran: a pact, and our wisdom at its court for ten years, if it accepts.' });
    // a realm of men that holds a sung wood at war wounds it (the elves' pulse marks it)
    p.pulse(ifb(FA, `every_enemy_country = { limit = { has_country_flag = zin_folk_men } set_country_flag = zin_pp_elves_wood_wounder }`));
    p.event({ id: 90, kind: 'country', picture: 'gala_court', title: 'The Elves Offer a Bond', fired_by: 'zin_pp_elves_fa_refusal',
      desc: 'An embassy of [zin_pp_holder.GetName] has come to our court in grey cloaks, the first in an age. They say the Refusal is ended for us alone, because we have never cut a wood they sang, and they ask for a bond in the open.',
      options: [
        { text: 'Take the bond, and keep the woods.', ai: 'base = 80', tip: 'A pact with [zin_pp_holder.GetName], and an elven counsellor at our court for ten years.',
          effect: ['diplomatic_relation = { country = event_target:zin_pp_holder relation = non_aggression_pact active = yes }', 'add_timed_idea = { idea = zin_pp_elves_wanderer_guest days = 3650 }',
            'event_target:zin_pp_holder = {', callv(memory.add, 10), 'add_opinion_modifier = { target = PREV modifier = zin_pp_land_given }', '}'] },
        { text: 'We will not bind ourselves to the old folk.', ai: 'base = 20', effect: ['event_target:zin_pp_holder = {', callv(memory.add, -10), '}'] },
      ] });
  },
  // ------------------------------------------------------------------ orcs: the Long Gathering
  orcs(p) {
    const standing = need(V(p, 'standing'), 'orcs standing'), hunger = need(V(p, 'hunger'), 'orcs hunger'), trib = need(Ti(p, 'tribute'), 'orcs tribute');
    fa(p, { id: 'fa_holds', icon: 'banner_league', title: 'Swear the Gathered Holds', once: true, cost: 100,
      desc: 'The Gathering has held through the hard years. Let every hold that pays us tribute put out its own fire and sit at ours, as one realm of the holds.',
      available: list2('has_idea = zin_pp_orcs_gathered', ge(standing.var, N(p, 'fa_holds_standing', 80)), held(p, trib, N(p, 'fa_holds_bound', 2), 'zin_pp_orcs_fa_holds_n_tt', 'At least two holds pay us tribute')),
      effect: [tip('zin_pp_orcs_fa_holds_tt'), hidden(named(p, 'gathered_holds'), 'add_ideas = zin_pp_orcs_holds_sworn',
        `every_country = {\nlimit = {\n${tieHeld(trib)}\nhas_country_flag = zin_folk_orcs\n}\nROOT = { annex_country = { target = PREV transfer_troops = yes } }\n}`)].join('\n'), ai: 'base = 40' });
    p.idea('holds_sworn', { name: 'The Gathered Holds', desc: 'The holds that paid us tribute sit at one fire now. Their blades are ours, and so is their hunger.', picture: 'banner_league',
      modifier: { army_attack_factor: 0.05, conscription_factor: 0.05, stability_factor: -0.05 } });
    p.text({ zin_pp_orcs_fa_holds_tt: 'Every orc hold that pays us tribute joins our realm, with its hosts.' + namedWords('gathered_holds') });
    // the broken Middle Lands draw hungry holds west: an old front beside us feeds the hunger
    p.pulse(ifb(`${FA}\nany_owned_state = { any_neighbor_state = { zin_pp_old_front = yes NOT = { is_owned_by = event_target:zin_pp_self } } }`, callv(hunger.add, p.tune('fa_west_hunger', 1))));
  },
  // ------------------------------------------------------------------ goblins: the Under-Kingdom
  goblins(p) {
    const warren = need(S(p, 'warren'), 'goblins warren'), brood = need(V(p, 'brood'), 'goblins brood');
    const deep = p.tune('fa_under_warren', 80);
    fa(p, { id: 'fa_under', icon: p.cat.icon, title: 'Claim the Under-Kingdom', once: true, cost: 75,
      desc: 'Our warrens run under the lands of a dozen lords who have never seen us. Everything above a deep warren is ours by right of the dark.',
      available: states(p, `NOT = { is_owned_by = ROOT } check_variable = { var = ${warren.var} value = ${deep} compare = greater_than_or_equals }`, N(p, 'fa_under_states', 8), 'zin_pp_goblins_fa_under_n_tt', 'Deep warrens (80 or more) run under at least eight lands of other realms'),
      effect: [tip('zin_pp_goblins_fa_under_tt'), hidden(named(p, 'under_kingdom'),
        `every_state = {\nlimit = {\nNOT = { is_owned_by = ROOT }\nzin_state_has_owner = yes\ncheck_variable = { var = ${warren.var} value = ${deep} compare = greater_than_or_equals }\n}\nadd_claim_by = ROOT\n}`)].join('\n'), ai: 'base = 40' });
    p.text({ zin_pp_goblins_fa_under_tt: 'We claim every land of another realm with a deep warren under it.' + namedWords('under_kingdom') });
    p.pulse(ifb(`${FA}\nany_owned_state = { any_neighbor_state = { zin_pp_old_front = yes NOT = { is_owned_by = event_target:zin_pp_self } } }`, callv(brood.add, p.tune('fa_west_brood', 1))));
  },
  // ------------------------------------------------------------------ dwarves: the Stone Road Remade
  dwarves(p) {
    fa(p, { id: 'fa_road', icon: 'roads_paved', title: 'The Stone Road Remade', once: true, cost: 100,
      desc: 'Every hold of our land is on the Road again, as in the days before the fall. Let the eldest hold proclaim it, and let the holds that wish it swear to one crown under the mountain.',
      available: list2('has_country_flag = zin_pp_dwarves_road_leader', 'is_faction_leader = yes',
        `custom_trigger_tooltip = {\ntooltip = zin_pp_dwarves_fa_road_all_tt\nNOT = { any_country = { has_country_flag = zin_folk_dwarves zin_pp_shares_land_with_root = yes NOT = { tag = ROOT } NOT = { is_in_faction_with = ROOT } } }\n}`),
      effect: [tip('zin_pp_dwarves_fa_road_tt'), hidden(named(p, 'stone_road'), 'add_ideas = zin_pp_dwarves_road_remade',
        offer('has_country_flag = zin_folk_dwarves\nis_in_faction_with = ROOT', N(p, 'fa_road_oath', 50)))].join('\n'), ai: 'base = 40' });
    p.idea('road_remade', { name: 'The Stone Road Remade', desc: 'The halls of our land are joined again under the mountains. Iron, ale and hosts move between them unseen.', picture: 'roads_paved',
      modifier: { supply_consumption_factor: -0.1, production_speed_buildings_factor: 0.1, army_org_factor: 0.05 } });
    p.text({ zin_pp_dwarves_fa_road_tt: 'We proclaim the Stone Road; every hold on it is asked to swear to us as a sworn realm, and each chooses for itself.' + namedWords('stone_road'),
      zin_pp_dwarves_fa_road_all_tt: 'Every dwarven hold of our land stands on our Stone Road' });
  },
  // ------------------------------------------------------------------ demons: the Rim Burns and the Court of Pacts
  demons(p, { tagOf }) {
    const burning = need(S(p, 'burning'), 'demons burning'), prec = need(V(p, 'precedence'), 'demons precedence'), pact = need(Ti(p, 'pact'), 'demons pact');
    spreadDecision(p, { id: 'fa_rim', title: 'Carry the Burning North', sv: burning, add: 40, ask: 100, chance: 15,
      desc: 'The march on the Line of Sun has opened the deserts of the South Lands to us. The sand there takes fire as readily as the Ember Lands\' own.',
      target: 'zin_is_region_south_lands = yes\nhas_state_flag = zin_pp_land_desert',
      words: 'The burning of [From.GetName] grows by 40, twice the rate of other land; a wild desert is taken, and a desert burned through is demanded.' });
    const nether = tagOf('Nether') ?? tagOf('the Nether');
    fa(p, { id: 'fa_court', icon: 'black_compact', title: 'Hold the Court of Pacts', once: true, cost: 100,
      desc: 'Let every thrall that holds a pact of ours kneel at once, in one court, under one seal.',
      visible: nether ? `original_tag = ${nether}` : 'always = no',
      available: list2(ge(prec.var, N(p, 'fa_court_precedence', 80)), held(p, pact, N(p, 'fa_court_pacts', 2), 'zin_pp_demons_fa_court_n_tt', 'At least two realms hold a pact of ours')),
      effect: [tip('zin_pp_demons_fa_court_tt'), hidden(league('zin_pp_demons_court_name', tieHeld(pact), N(p, 'fa_court_chance', 85)))].join('\n'), ai: 'base = 40' });
    p.text({ zin_pp_demons_fa_court_tt: 'We found the Court of Pacts; every realm that holds a pact of ours is called to it.', zin_pp_demons_court_name: 'The Court of Pacts' });
  },
  // ------------------------------------------------------------------ the dead: the Grey Tide, or the Long Healing for the living
  dead(p) {
    const blight = need(S(p, 'blight'), 'dead blight');
    spreadDecision(p, { id: 'fa_tide', title: 'The Grey Tide', sv: blight, add: 30, ask: 100, chance: 10,
      desc: 'The old fronts of the great war are full of the unburied. The grey runs along them like water along a ditch.',
      target: 'zin_pp_old_front = yes', words: 'The blight of [From.GetName] grows by 30 along the old front; wild land is taken, and grey land at a hundred is demanded of its owner.' });
    fa(p, { id: 'fa_heal', answer: true, icon: 'healer_herbs', title: 'The Long Healing', cost: 50, cooldown: N(p, 'fa_heal_days', 365),
      desc: 'With the dark in retreat, the grey can be driven from our land field by field. It will take years.',
      visible: 'NOT = { has_country_flag = zin_folk_the_dead }\nany_owned_state = { has_variable = zin_pp_dead_blight }', available: 'zin_has_potent_magic = yes',
      effect: [tip('zin_pp_dead_fa_heal_tt'), hidden('every_owned_state = {', 'limit = { has_variable = zin_pp_dead_blight }', callv(blight.add, p.tune('fa_heal', -20)), '}')].join('\n'),
      ai: 'base = 20' });
    p.text({ zin_pp_dead_fa_heal_tt: 'The blight falls by 20 in every land of ours; the healing can be done once a year.' });
  },
  // ------------------------------------------------------------------ sun elves: the Noon Charter
  sun(p) {
    const restraint = need(V(p, 'restraint'), 'sun restraint'), sanct = need(Ti(p, 'sanctuary'), 'sun sanctuary');
    fa(p, { id: 'fa_noon', icon: 'gala_sun', title: 'The Noon Charter', once: true, cost: 100,
      desc: 'Three realms live under our sanctuary and none of them has been made to kneel. Let the protected and the protectors sit as one council at noon.',
      available: list2(ge(restraint.var, N(p, 'fa_noon_restraint', 90)), held(p, sanct, N(p, 'fa_noon_sanct', 3), 'zin_pp_sun_fa_noon_n_tt', 'At least three realms live under our sanctuary')),
      effect: [tip('zin_pp_sun_fa_noon_tt'), hidden(league('zin_pp_sun_noon_name', tieHeld(sanct), N(p, 'fa_noon_chance', 75)))].join('\n'), ai: 'base = 40' });
    p.text({ zin_pp_sun_fa_noon_tt: 'We found the Noon Council; every realm under our sanctuary is asked to sit in it.', zin_pp_sun_noon_name: 'The Noon Council' });
  },
  // ------------------------------------------------------------------ giants: the Moot of Stones
  giants(p) {
    const name = need(V(p, 'name'), 'giants name');
    const at = N(p, 'fa_moot_name', 60);
    fa(p, { id: 'fa_moot', icon: p.cat.icon, title: 'The Moot of Stones', cost: 75,
      desc: 'Every giant realm stands tall in its own name. Let the three meet once and set one border-stone against all the small folk of the world.',
      visible: 'NOT = { has_global_flag = zin_pp_giants_moot_held }',
      available: list2(ge(name.var, at), `custom_trigger_tooltip = {\ntooltip = zin_pp_giants_fa_moot_all_tt\nNOT = { any_country = { has_country_flag = zin_folk_giants NOT = { tag = ROOT } check_variable = { ${name.var} < ${at} } } }\n}`),
      effect: [tip('zin_pp_giants_fa_moot_tt'), hidden('set_global_flag = zin_pp_giants_moot_held', league('zin_pp_giants_moot_name', 'has_country_flag = zin_folk_giants', N(p, 'fa_moot_chance', 80)))].join('\n'), ai: 'base = 40' });
    p.text({ zin_pp_giants_fa_moot_tt: 'We set the border-stone; every giant realm is asked to stand behind it as one league.', zin_pp_giants_moot_name: 'The Moot of Stones',
      zin_pp_giants_fa_moot_all_tt: 'Every giant realm stands at a name of 60 or more' });
  },
  // ------------------------------------------------------------------ trolls: the Bridge-King
  trolls(p) {
    const toll = need(Ti(p, 'toll'), 'trolls toll');
    fa(p, { id: 'fa_bridge', title: 'Name the Bridge-King', once: true, cost: 75,
      desc: 'Five crossings of our land pay us toll. Whoever sits under that many bridges is the Bridge-King, and every road of the land pays.',
      available: held(p, toll, N(p, 'fa_bridge_tolls', 5), 'zin_pp_trolls_fa_bridge_n_tt', 'At least five realms pay us toll'),
      effect: [tip('zin_pp_trolls_fa_bridge_tt'), hidden(named(p, 'bridge_king'), 'add_ideas = zin_pp_trolls_bridge_king', 'save_event_target_as = zin_pp_holder',
        `every_country = {\nlimit = {\nNOT = { tag = ROOT }\nzin_pp_shares_land_with_root = yes\nis_neighbor_of = ROOT\n}\nsave_event_target_as = zin_pp_realm\nROOT = { ${callv(toll.add, p.tune('fa_bridge_toll', 20)).replace('\n', ' ')} }\n}`)].join('\n'), ai: 'base = 40' });
    p.idea('bridge_king', { name: 'The Bridge-King', desc: 'Every crossing of the land is ours to open or shut, and every trader knows our name.', picture: p.cat.icon,
      modifier: { political_power_gain: 0.15, trade_opinion_factor: 0.1 } });
    p.text({ zin_pp_trolls_fa_bridge_tt: 'We are the Bridge-King: more authority and trade, and every neighbour of our land pays us toll.' + namedWords('bridge_king') });
  },
  // ------------------------------------------------------------------ yeti: the Great Cold Walk
  yeti(p) {
    const range = need(S(p, 'range'), 'yeti range');
    fa(p, { id: 'fa_walk', icon: p.cat.icon, title: 'The Great Cold Walk', cost: 50, cooldown: N(p, 'fa_walk_days', 1825),
      desc: 'This winter is the hardest in living memory. The herds go south on the ice, and the range goes with them.',
      available: 'has_global_flag = zin_cold_winter_season',
      effect: [tip('zin_pp_yeti_fa_walk_tt'), hidden('every_owned_state = {', 'every_neighbor_state = {', 'limit = { NOT = { is_owned_by = ROOT } impassable = no }', callv(range.add, p.tune('fa_walk', 30)), '}', '}')].join('\n'),
      ai: 'base = 30' });
    p.text({ zin_pp_yeti_fa_walk_tt: 'Our range grows by 30 in every land beside ours; it can be walked once in five years, in a deep winter.' });
  },
  // ------------------------------------------------------------------ harpies: the Sky-Roads
  venkir(p) {
    const tithe = need(Ti(p, 'tithe'), 'venkir tithe');
    fa(p, { id: 'fa_sky', icon: p.cat.icon, title: 'Open the Sky-Roads', once: true, cost: 75,
      desc: 'Our roosts run across the water from shore to shore. Let every realm that pays us tithe fly under one league of the sky.',
      available: list2(states(p, 'is_owned_by = ROOT is_coastal = yes', N(p, 'fa_sky_roosts', 4), 'zin_pp_venkir_fa_sky_n_tt', 'We hold at least four roosts on the coast'), held(p, tithe, N(p, 'fa_sky_tithe', 2), 'zin_pp_venkir_fa_sky_t_tt', 'At least two realms pay us tithe')),
      effect: [tip('zin_pp_venkir_fa_sky_tt'), hidden(league('zin_pp_venkir_sky_name', `OR = {\n${tieHeld(tithe)}\nhas_country_flag = zin_folk_venkir\n}`, N(p, 'fa_sky_chance', 60)))].join('\n'), ai: 'base = 30' });
    p.text({ zin_pp_venkir_fa_sky_tt: 'We found the Sky-Roads; every harpy realm and every realm that pays us tithe is asked to join.', zin_pp_venkir_sky_name: 'The Sky-Roads' });
  },
  // ------------------------------------------------------------------ tritons of the tide halls: the Tide-League
  streimai(p) {
    const due = need(Ti(p, 'due'), 'streimai due');
    fa(p, { id: 'fa_tide', icon: p.cat.icon, title: 'Call the Tide-League', once: true, cost: 75,
      desc: 'The ships of three realms pay our due and sail by our pilots. Let the tide halls and their payers keep one sea-law together.',
      available: held(p, due, N(p, 'fa_tide_due', 3), 'zin_pp_streimai_fa_tide_n_tt', 'At least three realms pay our due'),
      effect: [tip('zin_pp_streimai_fa_tide_tt'), hidden(league('zin_pp_streimai_tide_name', `OR = {\n${tieHeld(due)}\nhas_country_flag = zin_folk_streimai\n}`, N(p, 'fa_tide_chance', 60)))].join('\n'), ai: 'base = 30' });
    p.text({ zin_pp_streimai_fa_tide_tt: 'We found the Tide-League; the tide halls and every realm that pays our due are asked to join.', zin_pp_streimai_tide_name: 'The Tide-League' });
  },
  // ------------------------------------------------------------------ well-keepers: the Healing of the Waters
  chalgwyn(p) {
    const kept = need(S(p, 'kept'), 'chalgwyn kept');
    fa(p, { id: 'fa_heal', icon: p.cat.icon, title: 'Heal the Waters', stateTarget: true, targetArray: 'zin_pp_nbr', cost: 30,
      desc: 'The war fouled every spring along the old front. We know how to make them run clean again, and the land with them.',
      target: 'FROM = {\nzin_pp_old_front = yes\nzin_state_has_owner = yes\nOWNER = { NOT = { has_war_with = ROOT } }\n}',
      effect: [tip('zin_pp_chalgwyn_fa_heal_tt'), hidden('FROM = {', callv(kept.add, p.tune('fa_heal_kept', 30)), 'clr_state_flag = zin_pp_war_field', 'add_building_construction = { type = infrastructure level = 1 instant_build = yes }', 'OWNER = { add_opinion_modifier = { target = ROOT modifier = zin_pp_land_given } }', '}')].join('\n'),
      ai: 'base = 10\nmodifier = {\nfactor = 0\nhas_war = yes\n}' });
    p.text({ zin_pp_chalgwyn_fa_heal_tt: 'The springs of [From.GetName] are healed: the war\'s mark leaves it, its roads mend, its owner thanks us, and we keep its springs (30).' });
  },
  // ------------------------------------------------------------------ barrow-kings: the Old Realm Restored
  kuthar(p) {
    const oath = need(Ti(p, 'oath'), 'kuthar oath');
    fa(p, { id: 'fa_realm', icon: p.cat.icon, title: 'Sit as King Again', once: true, cost: 100,
      desc: 'The crowns sworn to our barrow hold the land the old king held. Let them swear to him as a king once more.',
      available: held(p, oath, N(p, 'fa_realm_oaths', 3), 'zin_pp_kuthar_fa_realm_n_tt', 'At least three living crowns are oath-sworn to us'),
      effect: [tip('zin_pp_kuthar_fa_realm_tt'), hidden('add_ideas = zin_pp_kuthar_crowned', offer(tieHeld(oath), N(p, 'fa_realm_chance', 40)))].join('\n'), ai: 'base = 40' });
    p.idea('crowned', { name: 'The Barrow-King Crowned', desc: 'The old king sits in his hall again, and the living kneel before a throne of cold stone.', picture: p.cat.icon,
      modifier: { political_power_gain: 0.2, war_support_factor: 0.05 } });
    p.text({ zin_pp_kuthar_fa_realm_tt: 'The barrow-king is crowned (more authority and will to war); every oath-sworn crown is asked to swear to us as a sworn realm.' });
  },
  // ------------------------------------------------------------------ fen-healers: the Physicians of the Fen
  gwyrrith(p) {
    const cure = need(Ti(p, 'cure'), 'gwyrrith cure');
    fa(p, { id: 'fa_guild', icon: p.cat.icon, title: 'Found the Physicians of the Fen', once: true, cost: 75,
      desc: 'Our cure-houses stand in three courts already. Let them be one guild, with a house in every court that will have one.',
      available: held(p, cure, N(p, 'fa_guild_cures', 3), 'zin_pp_gwyrrith_fa_guild_n_tt', 'At least three realms take our cures'),
      effect: [tip('zin_pp_gwyrrith_fa_guild_tt'), hidden('add_ideas = zin_pp_gwyrrith_guild', `every_country = {\nlimit = {\n${tieHeld(cure)}\n}\nadd_timed_idea = { idea = zin_pp_gwyrrith_cured days = ${N(p, 'fa_guild_days', 1825)} }\nadd_opinion_modifier = { target = ROOT modifier = zin_pp_land_given }\n}`)].join('\n'), ai: 'base = 40' });
    p.idea('guild', { name: 'The Physicians of the Fen', desc: 'A guild of our cure-houses keeps a house in every court that pays. The courts need us, and they know it.', picture: p.cat.icon,
      modifier: { political_power_gain: 0.15, trade_opinion_factor: 0.15 } });
    p.text({ zin_pp_gwyrrith_fa_guild_tt: 'The guild is founded: more authority and trade, and every realm that takes our cures is cured for five years and thinks well of us.' });
  },
  // ------------------------------------------------------------------ salamanders: the Ash Wastes Peopled
  nurioth(p) {
    const warmth = need(S(p, 'warmth'), 'nurioth warmth');
    spreadDecision(p, { id: 'fa_ash', title: 'Settle the Ash Wastes', sv: warmth, add: 40, ask: 80, chance: 35,
      desc: 'The great war burned the land beside us to the rock. It is warm enough now for our kind.',
      target: 'zin_pp_old_front = yes', words: 'The warmth of [From.GetName] grows by 40; wild ash is settled, and warm ash at eighty is asked of its owner.' });
  },
  // ------------------------------------------------------------------ deer-folk: the Great Herd
  selaar(p) {
    const crown = need(V(p, 'crown'), 'selaar crown');
    fa(p, { id: 'fa_herd', icon: p.cat.icon, title: 'Call the Great Herd', once: true, cost: 75,
      desc: 'Our crown stands above every other herd\'s. Let the herds come under one crown of antlers.',
      available: ge(crown.var, N(p, 'fa_herd_crown', 90)),
      effect: [tip('zin_pp_selaar_fa_herd_tt'), hidden(offer(`has_country_flag = zin_folk_selaar\ncheck_variable = { ${crown.var} < ROOT.${crown.var} }`, N(p, 'fa_herd_chance', 45)))].join('\n'), ai: 'base = 40' });
    p.text({ zin_pp_selaar_fa_herd_tt: 'Every herd whose crown stands lower than ours is asked to swear to us as a sworn realm.' });
  },
  // ------------------------------------------------------------------ ice trolls: the Endless Winter
  koldrok(p) {
    const rime = need(V(p, 'rime'), 'koldrok rime');
    fa(p, { id: 'fa_winter', icon: p.cat.icon, title: 'The Endless Winter', cost: 75, cooldown: N(p, 'fa_winter_days', 1825),
      desc: 'The Long Winters have come back, and the summer does not drive us home. Every realm south of the ice is ours to take before the thaw that will not come.',
      available: `has_global_flag = zin_cold_winter_season\n${ge(rime.var, N(p, 'fa_winter_rime', 80))}`,
      effect: [tip('zin_pp_koldrok_fa_winter_tt'), hidden(`add_timed_idea = { idea = zin_pp_koldrok_endless days = ${N(p, 'fa_winter_idea', 365)} }`,
        `every_neighbor_country = {\nlimit = { NOT = { has_country_flag = zin_folk_koldrok } zin_pp_fair_target = yes }\nROOT = { add_dynamic_modifier = { modifier = zin_pp_cause scope = PREV days = ${N(p, 'fa_winter_cause', 365)} } }\n}`)].join('\n'), ai: 'base = 30' });
    p.idea('endless', { name: 'The Endless Winter', desc: 'The thaw has not come. Our hosts walk on ice that should have broken months ago.', picture: p.cat.icon,
      modifier: { army_attack_factor: 0.1, attrition: -0.1 } });
    p.text({ zin_pp_koldrok_fa_winter_tt: 'For a year our hosts fight harder and suffer less, and we may justify a war against every neighbour.' });
  },
  // ------------------------------------------------------------------ wolf-cursed: the Moon Kingdom
  ulvkarn(p) {
    const curse = need(S(p, 'curse'), 'ulvkarn curse');
    const deep = p.tune('fa_moon_curse', 80), far = p.tune('fa_moon_far', 40);
    fa(p, { id: 'fa_moon', icon: p.cat.icon, title: 'Call the Moon Kingdom', once: true, cost: 75,
      desc: 'Three lands of ours were bitten and came home to us. The cursed of the whole land hear the same moon. Call them.',
      available: states(p, `is_owned_by = ROOT check_variable = { var = ${curse.var} value = ${deep} compare = greater_than_or_equals }`, N(p, 'fa_moon_states', 3), 'zin_pp_ulvkarn_fa_moon_n_tt', 'At least three lands of ours are deep in the curse (80 or more)'),
      effect: [tip('zin_pp_ulvkarn_fa_moon_tt'), hidden(named(p, 'moon_kingdom'),
        `every_state = {\nlimit = {\nNOT = { is_owned_by = ROOT }\nzin_state_has_owner = yes\ncheck_variable = { var = ${curse.var} value = ${far} compare = greater_than_or_equals }\n}\nadd_claim_by = ROOT\n}`)].join('\n'), ai: 'base = 40' });
    p.text({ zin_pp_ulvkarn_fa_moon_tt: 'We claim every land of another realm where the curse runs at 40 or more.' + namedWords('moon_kingdom') });
  },
  // ------------------------------------------------------------------ blood houses: the Night Court Over the Crowns
  rudthel(p) {
    const mask = need(Ti(p, 'mask'), 'rudthel mask');
    fa(p, { id: 'fa_night', icon: 'mask_veiled', title: 'Call the Night Court', once: true, cost: 75,
      desc: 'Three crowns wear our masks at their own courts. Let them come to ours, by night, and sit as one league.',
      available: held(p, mask, N(p, 'fa_night_masks', 3), 'zin_pp_rudthel_fa_night_n_tt', 'At least three crowns wear our masks'),
      effect: [tip('zin_pp_rudthel_fa_night_tt'), hidden(league('zin_pp_rudthel_night_name', tieHeld(mask), N(p, 'fa_night_chance', 80)))].join('\n'), ai: 'base = 40' });
    p.text({ zin_pp_rudthel_fa_night_tt: 'We call the Night Court; every masked crown is asked to sit in it.', zin_pp_rudthel_night_name: 'The Night Court' });
  },
  // ------------------------------------------------------------------ horse-lords: the Open Plain
  esiroth(p) {
    fa(p, { id: 'fa_plain', icon: p.cat.icon, title: 'Ride the Open Plain', once: true, cost: 75,
      desc: 'The grass of the whole land is ours to graze. Let no lord fence it.',
      available: states(p, 'is_owned_by = ROOT has_state_flag = zin_pp_land_plains', N(p, 'fa_plain_states', 6), 'zin_pp_esiroth_fa_plain_n_tt', 'We hold at least six lands of open plain'),
      effect: [tip('zin_pp_esiroth_fa_plain_tt'), hidden(named(p, 'open_plain'), 'add_ideas = zin_pp_esiroth_plain',
        'every_owned_state = {\nevery_neighbor_state = {\nlimit = {\nhas_state_flag = zin_pp_land_plains\nzin_state_has_owner = yes\nNOT = { is_owned_by = ROOT }\nhas_dynamic_modifier = { modifier = zin_pp_esiroth_pasture }\n}\nadd_claim_by = ROOT\n}\n}')].join('\n'), ai: 'base = 40' });
    p.idea('plain', { name: 'The Open Plain', desc: 'The great grazing of a whole grassland is ours. Our horses are never short of grass.', picture: p.cat.icon,
      modifier: { army_speed_factor: 0.1, supply_consumption_factor: -0.05 } });
    p.text({ zin_pp_esiroth_fa_plain_tt: 'Our hosts ride faster and eat less, and we claim every plain beside us where our herds graze.' + namedWords('open_plain') });
  },
  // ------------------------------------------------------------------ revel-folk: the Long Revel
  chorwyn(p) {
    const revel = need(S(p, 'revel'), 'chorwyn revel');
    const at = p.tune('fa_revel_at', 80);
    fa(p, { id: 'fa_revel', icon: p.cat.icon, title: 'The Long Revel', once: true, cost: 75,
      desc: 'The valleys beside us have been dancing for years and their lords cannot stop them. Let the hills be free of lords altogether.',
      available: states(p, `NOT = { is_owned_by = ROOT } check_variable = { var = ${revel.var} value = ${at} compare = greater_than_or_equals }`, N(p, 'fa_revel_states', 4), 'zin_pp_chorwyn_fa_revel_n_tt', 'At least four valleys of other realms revel at 80 or more'),
      effect: [tip('zin_pp_chorwyn_fa_revel_tt'), hidden('set_country_flag = zin_pp_chorwyn_long_revel_named', 'add_stability = 0.1',
        `every_state = {\nlimit = {\nNOT = { is_owned_by = ROOT }\nzin_state_has_owner = yes\ncheck_variable = { var = ${revel.var} value = ${at} compare = greater_than_or_equals }\n}\nadd_claim_by = ROOT\n}`)].join('\n'), ai: 'base = 40' });
    p.text({ zin_pp_chorwyn_fa_revel_tt: 'Our calm grows, and we claim every valley of another realm that revels at 80 or more.' });
  },
  // ------------------------------------------------------------------ frost giants: the Keepers of All Roads
  tiruun(p) {
    const toll = need(Ti(p, 'toll'), 'tiruun toll');
    fa(p, { id: 'fa_roads', icon: p.cat.icon, title: 'Keep All the High Roads', once: true, cost: 75,
      desc: 'Every pass of the range pays us. Let us be the wardens of the High Roads, and let the roads be safe for those who pay.',
      available: held(p, toll, N(p, 'fa_roads_tolls', 3), 'zin_pp_tiruun_fa_roads_n_tt', 'At least three realms pay our toll'),
      effect: [tip('zin_pp_tiruun_fa_roads_tt'), hidden('add_ideas = zin_pp_tiruun_wardens', 'save_event_target_as = zin_pp_holder',
        `every_country = {\nlimit = {\n${tieHeld(toll)}\n}\nsave_event_target_as = zin_pp_realm\nadd_opinion_modifier = { target = ROOT modifier = zin_pp_land_given }\nROOT = { ${callv(toll.add, p.tune('fa_roads_toll', 20)).replace('\n', ' ')} }\n}`)].join('\n'), ai: 'base = 40' });
    p.idea('wardens', { name: 'Wardens of the High Roads', desc: 'We keep every pass of the range. The traders pay and come through safe.', picture: p.cat.icon,
      modifier: { political_power_gain: 0.1, trade_opinion_factor: 0.2 } });
    p.text({ zin_pp_tiruun_fa_roads_tt: 'We are the wardens of the High Roads: more authority and trade, and every realm that pays our toll pays more and thinks better of us.' });
  },
  // ------------------------------------------------------------------ glass-folk: the Glass Desert
  hoolshiin(p) {
    const glass = need(S(p, 'glass'), 'hoolshiin glass');
    spreadDecision(p, { id: 'fa_glass', title: 'Spread the Glass Desert', sv: glass, add: 40, ask: 90, chance: 25,
      desc: 'The fires of the war turned the sand to glass along the old fronts. It sings to us.',
      target: 'OR = {\nzin_pp_old_front = yes\nhas_state_flag = zin_pp_land_desert\n}', words: 'The glass of [From.GetName] grows by 40; wild sand is settled, and glass at ninety is asked of its owner.' });
  },
  // ------------------------------------------------------------------ dune nomads: the Masters of the Dune Roads
  suunaq(p) {
    const pass = need(Ti(p, 'passage'), 'suunaq passage');
    fa(p, { id: 'fa_roads', icon: p.cat.icon, title: 'Master the Dune Roads', once: true, cost: 75,
      desc: 'Three realms already pay our passage. Every desert road of the land should pay one toll, and it should be ours.',
      available: held(p, pass, N(p, 'fa_roads_pass', 3), 'zin_pp_suunaq_fa_roads_n_tt', 'At least three realms pay our passage'),
      effect: [tip('zin_pp_suunaq_fa_roads_tt'), hidden('add_ideas = zin_pp_suunaq_masters', 'save_event_target_as = zin_pp_holder',
        `every_country = {\nlimit = {\nNOT = { tag = ROOT }\nzin_pp_shares_land_with_root = yes\nany_owned_state = { has_state_flag = zin_pp_land_desert }\nNOT = { has_war_with = ROOT }\n}\nsave_event_target_as = zin_pp_realm\nROOT = { ${callv(pass.add, p.tune('fa_roads_add', 30)).replace('\n', ' ')} }\n}`)].join('\n'), ai: 'base = 40' });
    p.idea('masters', { name: 'Masters of the Dune Roads', desc: 'Every desert road of the land pays our toll. The caravans travel by our moon.', picture: p.cat.icon,
      modifier: { political_power_gain: 0.15, army_speed_factor: 0.05 } });
    p.text({ zin_pp_suunaq_fa_roads_tt: 'We master the dune roads: more authority, faster hosts, and every desert realm of our land pays our passage.' });
  },
  // ------------------------------------------------------------------ giant smiths: the Great Commission
  dunorar(p) {
    const owed = need(Ti(p, 'owed'), 'dunorar owed');
    fa(p, { id: 'fa_commission', icon: 'forge_anvil', title: 'Take the Great Commission', cost: 50, cooldown: N(p, 'fa_commission_days', 1825),
      desc: 'A whole league wants giant blades at once. The forges will not cool for a year, and the league will owe us for ten.',
      rootTrigger: `${FA}\nhas_country_flag = zin_folk_dunorar`,
      target: 'FROM = {\nNOT = { tag = ROOT }\nis_faction_leader = yes\nNOT = { has_war_with = ROOT }\nhas_opinion = { target = ROOT value > 0 }\n}',
      effect: [tip('zin_pp_dunorar_fa_commission_tt'), hidden('save_event_target_as = zin_pp_holder', `add_political_power = ${N(p, 'fa_commission_pp', 50)}`,
        `every_country = {\nlimit = { is_in_faction_with = FROM }\nadd_equipment_to_stockpile = { type = zin_arms_equipment amount = ${N(p, 'fa_commission_arms', 400)} }\nsave_event_target_as = zin_pp_realm\nROOT = { ${callv(owed.add, p.tune('fa_commission_owed', 40)).replace('\n', ' ')} }\n}`)].join('\n'),
      ai: 'base = 15\nmodifier = {\nadd = 15\nFROM = { has_war = yes }\n}' });
    p.text({ zin_pp_dunorar_fa_commission_tt: 'Every realm of [From.GetName]\'s league gets arms from our forges and owes us for them; we gain 50 authority.' });
  },
  // ------------------------------------------------------------------ griffin-folk: the High Watch
  baazir(p) {
    fa(p, { id: 'fa_watch', icon: 'griffin_rider', title: 'Keep the High Watch', once: true, cost: 75,
      desc: 'Our eyries stand on every peak of the range. Nothing moves below that we do not see.',
      available: states(p, 'has_dynamic_modifier = { modifier = zin_pp_baazir_eyrie }', N(p, 'fa_watch_eyries', 4), 'zin_pp_baazir_fa_watch_n_tt', 'At least four eyries of ours stand on the peaks'),
      effect: [tip('zin_pp_baazir_fa_watch_tt'), hidden('add_ideas = zin_pp_baazir_watch',
        'every_owned_state = {\nevery_neighbor_state = {\nlimit = {\nzin_pp_land_highland = yes\nNOT = { has_dynamic_modifier = { modifier = zin_pp_baazir_eyrie } }\n}\nadd_dynamic_modifier = { modifier = zin_pp_baazir_eyrie }\n}\n}')].join('\n'), ai: 'base = 40' });
    p.idea('watch', { name: 'The High Watch', desc: 'Our eyes are on every peak of the range. Every host below is counted before it marches.', picture: 'griffin_rider',
      modifier: { planning_speed: 0.15, army_defence_factor: 0.05 } });
    p.text({ zin_pp_baazir_fa_watch_tt: 'We plan faster and defend better, and an eyrie rises on every high land beside ours.' });
  },
  // ------------------------------------------------------------------ the reading school: the Archive of the Age
  taxum(p) {
    const reader = need(Ti(p, 'reader'), 'taxum reader');
    fa(p, { id: 'fa_archive', icon: 'book_lore', title: 'Write the Archive of the Age', once: true, cost: 100,
      desc: 'The Fourth Age is over. Someone must write down what it was before the witnesses die. Our readers saw most of it.',
      available: held(p, reader, N(p, 'fa_archive_readers', 2), 'zin_pp_taxum_fa_archive_n_tt', 'Our readers sit at two courts or more'),
      effect: [tip('zin_pp_taxum_fa_archive_tt'), hidden('add_ideas = zin_pp_taxum_archive', `every_country = {\nlimit = {\n${tieHeld(reader)}\n}\nadd_timed_idea = { idea = zin_pp_taxum_reader days = ${N(p, 'fa_archive_days', 1825)} }\n}`)].join('\n'), ai: 'base = 40' });
    p.idea('archive', { name: 'The Archive of the Age', desc: 'The school keeps the record of the Fourth Age. The courts send to us for what happened, and we decide what they read.', picture: 'book_lore',
      modifier: { research_speed_factor: 0.1, political_power_gain: 0.1 } });
    p.text({ zin_pp_taxum_fa_archive_tt: 'We learn faster and gain authority, and every court with our reader keeps one for five more years.' });
  },
  // ------------------------------------------------------------------ moth-herders: the Red Silk Road
  nuurlen(p) {
    const buyer = need(Ti(p, 'buyer'), 'nuurlen buyer'), silk = need(S(p, 'silk'), 'nuurlen silk');
    fa(p, { id: 'fa_silk', icon: p.cat.icon, title: 'Open the Red Silk Road', once: true, cost: 75,
      desc: 'Three realms buy our silk every season. Let one road carry it across the whole land.',
      available: held(p, buyer, N(p, 'fa_silk_buyers', 3), 'zin_pp_nuurlen_fa_silk_n_tt', 'At least three realms buy our silk'),
      effect: [tip('zin_pp_nuurlen_fa_silk_tt'), hidden('add_ideas = zin_pp_nuurlen_silk_road', 'every_owned_state = {', callv(silk.add, p.tune('fa_silk_add', 20)), '}',
        `every_country = {\nlimit = {\n${tieHeld(buyer)}\n}\nadd_opinion_modifier = { target = ROOT modifier = zin_pp_land_given }\n}`)].join('\n'), ai: 'base = 40' });
    p.idea('silk_road', { name: 'The Red Silk Road', desc: 'Our silk travels one road across the land, and every court on it wears red.', picture: p.cat.icon,
      modifier: { trade_opinion_factor: 0.2, consumer_goods_factor: -0.03 } });
    p.text({ zin_pp_nuurlen_fa_silk_tt: 'Our silk sells further (trade, fewer goods for the people), every silk-forest of ours grows by 20, and our buyers think well of us.' });
  },
  // ------------------------------------------------------------------ the tomb-sphinxes: the Opened Tomb
  shemaar(p) {
    fa(p, { id: 'fa_tomb', title: 'Answer the Opened Tomb', once: true, cost: 50,
      desc: 'The seal of the oldest tomb we watch has broken from the inside. Something asks a riddle of us now.',
      effect: `country_event = { id = ${p.ev(90)} }`, ai: 'base = 40' });
    p.event({ id: 90, kind: 'country', picture: 'hermitage', title: 'The Opened Tomb', fired_by: 'zin_pp_shemaar_fa_tomb',
      desc: 'The riddle came up out of the dark of the tomb in our own tongue, and our eldest knew the answer. Whether to speak it is another question. The tomb was sealed for a reason no one remembers.',
      options: [
        { text: 'Speak the answer.', ai: 'base = 40', tip: 'The tomb gives us its wings: our hosts fight harder for five years, and our calm falls.', effect: ['add_timed_idea = { idea = zin_pp_shemaar_wings days = 1825 }', 'add_stability = -0.05'] },
        { text: 'Seal it again, and keep the watch.', ai: 'base = 60', tip: 'Our calm and authority grow; the realms around trust our watch.', effect: ['add_stability = 0.1', 'add_political_power = 50', 'every_neighbor_country = { add_opinion_modifier = { target = ROOT modifier = zin_pp_land_given } }'] },
      ] });
  },
  // ------------------------------------------------------------------ ents: the Re-wooding of the Middle Lands
  ents(p) {
    const saplings = need(S(p, 'saplings'), 'ents saplings');
    spreadDecision(p, { id: 'fa_rewood', title: 'Re-wood the Middle Lands', sv: saplings, add: 40, ask: 100, chance: 35,
      desc: 'The war emptied the land beside the forest. Saplings will take there, if they are planted by those who know how.',
      target: 'zin_is_region_middle_lands = yes\nOR = {\nzin_pp_old_front = yes\nzin_state_has_owner = no\n}\nindustrial_complex < 1',
      words: 'The saplings of [From.GetName] grow by 40; wild land is settled, and a grown wood is asked of its owner.' });
  },
  // ------------------------------------------------------------------ tree-folk: the Walking Forest
  baelim(p) {
    const roots = need(S(p, 'roots'), 'baelim roots'), walking = need(V(p, 'walking'), 'baelim walking');
    spreadDecision(p, { id: 'fa_walk', title: 'Root the Walking Forest', sv: roots, add: 50, ask: 100, chance: 30,
      desc: 'Three groves walk together. Where they stop, a forest stands. The old Vale is empty now, and waiting.',
      target: `zin_is_region_middle_lands = yes\nOR = {\nzin_pp_old_front = yes\nzin_state_has_owner = no\n}\nROOT = { ${ge(walking.var, p.tune('fa_walk_walking', 3))} }`,
      words: 'The roots of [From.GetName] grow by 50 while all three of our groves walk; wild land is settled, and rooted land is asked of its owner.' });
  },
  // ------------------------------------------------------------------ the veiled mothers: the Memory of the Low Country
  tzorrin(p) {
    const fear = need(S(p, 'fear'), 'tzorrin fear');
    fa(p, { id: 'fa_memory', icon: 'sun_veiled', title: 'The Memory of the Low Country', once: true, cost: 50,
      desc: 'The mothers remember the names of every village of the low country. The age has turned, and they ask what the names are for.',
      effect: `country_event = { id = ${p.ev(90)} }`, ai: 'base = 40' });
    p.event({ id: 90, kind: 'country', picture: 'hermitage', title: 'The Names of the Low Country', fired_by: 'zin_pp_tzorrin_fa_memory',
      desc: 'The eldest mother has read the names aloud, all of them, for three nights. The low country beyond the hills has forgotten most of them. We can give them back, or keep them, and keep the fear that goes with them.',
      options: [
        { text: 'Give the names back.', ai: 'base = 50', tip: 'The fear of every land of ours falls by 30; every neighbour thinks well of us.', effect: ['every_owned_state = {', callv(fear.add, -30), '}', 'every_neighbor_country = { add_opinion_modifier = { target = ROOT modifier = zin_pp_land_given } }'] },
        { text: 'Keep them, and the fear.', ai: 'base = 50', tip: 'The fear of every land beside ours grows by 30.', effect: ['every_owned_state = { every_neighbor_state = {', callv(fear.add, 30), '} }'] },
      ] });
  },
  // ------------------------------------------------------------------ Roka's people: the Envoy of the Abyss (proposal F10)
  roka(p, { tagOf }) {
    const aenor = tagOf('Aenor');
    if (!aenor) throw new Error('fifth.mjs: Aenor is not in the roster (Roka\'s envoy goes to its court)');
    fa(p, { id: 'fa_envoy', icon: 'abyss_stair', title: 'Send the Envoy of the Abyss', once: true, cost: 75,
      desc: 'For the first time in the Ages, one of us will climb all the way out of the Abyss. The necklace that was stolen from Roka is in the hands of a king of men.',
      available: `country_exists = ${aenor}`,
      effect: [tip('zin_pp_roka_fa_envoy_tt'), hidden('save_event_target_as = zin_pp_holder', `${aenor} = { country_event = { id = ${p.ev(90)} } }`)].join('\n'), ai: 'base = 40' });
    p.text({ zin_pp_roka_fa_envoy_tt: 'Our envoy goes to the court that holds the necklace and asks for it back.' });
    p.event({ id: 90, kind: 'country', picture: 'generic_court', title: 'The Envoy of the Abyss', fired_by: 'zin_pp_roka_fa_envoy',
      desc: 'A creature none of our court had seen before stood in the throne room this morning, covered in the dust of a very long stair. It asked, politely, for Roka\'s necklace. It did not say what would happen if we said no.',
      options: [
        { text: 'Promise it back, when the age allows.', ai: 'base = 70', tip: '[zin_pp_holder.GetName] is not quite satisfied, and not quite angry.', effect: ['event_target:zin_pp_holder = { add_opinion_modifier = { target = PREV modifier = zin_pp_land_given } add_political_power = 25 }'] },
        { text: 'The necklace stays here.', ai: 'base = 30', tip: '[zin_pp_holder.GetName] may justify a war against us.', effect: ['event_target:zin_pp_holder = { add_dynamic_modifier = { modifier = zin_pp_cause scope = PREV days = 1825 } }'] },
      ] });
  },
  // ------------------------------------------------------------------ warders: the Warded League
  arcanists(p) {
    const ward = need(Ti(p, 'ward'), 'arcanists ward');
    fa(p, { id: 'fa_league', icon: 'staff_arcane', title: 'Found the Warded League', once: true, cost: 75,
      desc: 'Three realms sleep behind our wards. Let them stand behind one ward together, and let the warders hold its key.',
      available: held(p, ward, N(p, 'fa_league_wards', 3), 'zin_pp_arcanists_fa_league_n_tt', 'At least three realms are under our wards'),
      effect: [tip('zin_pp_arcanists_fa_league_tt'), hidden(league('zin_pp_arcanists_league_name', tieHeld(ward), N(p, 'fa_league_chance', 70)))].join('\n'), ai: 'base = 30' });
    p.text({ zin_pp_arcanists_fa_league_tt: 'We found the Warded League; every realm under our wards is asked to join.', zin_pp_arcanists_league_name: 'The Warded League' });
  },
  // ------------------------------------------------------------------ the drowned: the Lost Lands Remembered
  nyelith(p) {
    const still = need(S(p, 'still'), 'nyelith still');
    fa(p, { id: 'fa_lost', icon: 'lantern_chain', title: 'Remember the Lost Lands', once: true, cost: 50,
      desc: 'The drowned of the naval battles have come down to us, and they remember lands above the water that the living have forgotten.',
      effect: `country_event = { id = ${p.ev(90)} }`, ai: 'base = 40' });
    p.event({ id: 90, kind: 'country', picture: 'generic_sea', title: 'The Lost Lands', fired_by: 'zin_pp_nyelith_fa_lost',
      desc: 'Every lamp on the shore has been lit for a month, and the drowned stand at the edge of the water every night, looking inland. They are waiting to be told whether to go home.',
      options: [
        { text: 'Let them walk.', ai: 'base = 50', tip: 'The still shore grows by 30 in every coastal land beside ours.', effect: ['every_owned_state = { every_neighbor_state = { limit = { is_coastal = yes }', callv(still.add, 30), '} }'] },
        { text: 'Let them lie.', ai: 'base = 50', tip: 'Our calm grows.', effect: ['add_stability = 0.1'] },
      ] });
  },
  // ------------------------------------------------------------------ the devil of Ergos: the Skull War (for whoever holds the caldera)
  devil(p, { countries }) {
    const thrall = need(Ti(p, 'thrall'), 'devil thrall');
    const caldera = countries?.find(c => c.name === 'Ergos')?.capitalState;
    if (!caldera) return;
    p.answer({ title: 'The Skull of the Caldera', icon: 'demon_horn', visible: `${FA}\nNOT = { has_country_flag = zin_folk_devils }\nowns_state = ${caldera}\nNOT = { any_country = { has_country_flag = zin_folk_devils } }`,
      desc: 'The devil of Ergos is dead, and its skull lies in the caldera we hold. The thralls say it must be given to the lava; others say a skull like that is a weapon.' });
    fa(p, { id: 'fa_skull_rite', answer: true, icon: 'ember_desert', title: 'Give the Skull to the Lava', once: true, cost: 50,
      desc: 'The thralls know the rite. Let the skull go back to the fire it came from, and the thralls go free.', visible: `owns_state = ${caldera}`,
      effect: [tip('zin_pp_devil_fa_rite_tt'), hidden('set_global_flag = zin_pp_devil_skull_given', `every_country = {\nlimit = { has_variable = ${thrall.var}_by }\nclear_variable = ${thrall.var}\nclear_variable = ${thrall.var}_by\nadd_opinion_modifier = { target = ROOT modifier = zin_pp_land_given }\n}`, 'add_stability = 0.1')].join('\n'), ai: 'base = 60' });
    fa(p, { id: 'fa_skull_keep', answer: true, icon: 'demon_horn', title: 'Keep the Skull', once: true, cost: 50,
      desc: 'A skull that still breathes heat is a weapon. Let it hang over our gate.', visible: `owns_state = ${caldera}\nNOT = { has_global_flag = zin_pp_devil_skull_given }`,
      effect: [tip('zin_pp_devil_fa_keep_tt'), hidden('set_global_flag = zin_pp_devil_skull_kept', 'add_ideas = zin_pp_devil_skull', `every_country = {\nlimit = { has_variable = ${thrall.var}_by }\nadd_dynamic_modifier = { modifier = zin_pp_cause scope = ROOT days = 1825 }\n}`)].join('\n'), ai: 'base = 40' });
    p.idea('skull', { name: 'The Skull of the Caldera', desc: 'The devil\'s skull hangs over our gate and still breathes heat. Our enemies dream of it.', picture: 'demon_horn', modifier: { army_attack_factor: 0.1, stability_factor: -0.05 } });
    p.text({ zin_pp_devil_fa_rite_tt: 'The skull goes to the lava: every thrall of the caldera goes free and thanks us, and our calm grows.',
      zin_pp_devil_fa_keep_tt: 'We keep the skull: our hosts fight harder and our calm falls; every former thrall may justify a war against us.' });
  },
  // ------------------------------------------------------------------ the web-spinners: the Web Across the Jungle
  ushkaal(p) {
    const strand = need(S(p, 'strand'), 'ushkaal strand');
    spreadDecision(p, { id: 'fa_web', title: 'String the Web Across the Jungle', sv: strand, add: 40, ask: 90, chance: 25,
      desc: 'The canopy beside us is quiet. One strand more and the whole jungle hums with our web.',
      target: 'OR = {\nhas_state_flag = zin_pp_land_forest\nhas_state_flag = zin_pp_land_marsh\n}', words: 'Our strands in [From.GetName] grow by 40; a wild jungle is taken, and a webbed one at ninety is asked of its owner.' });
  },
  // ------------------------------------------------------------------ the dark elves of the weir: the Weir Overflows or Runs Dry
  nuril(p) {
    const shadow = need(V(p, 'shadow'), 'nuril shadow'), remnant = need(V(p, 'remnant'), 'nuril remnant'), turning = need(Ti(p, 'turning'), 'nuril turning');
    fa(p, { id: 'fa_overflow', icon: 'elven_council', title: 'The Weir Overflows', once: true, cost: 75,
      desc: 'The shadow behind the weir has risen past the old mark. It runs out over the lake and into the houses on the far shore.',
      available: ge(shadow.var, N(p, 'fa_overflow_shadow', 80)),
      effect: [tip('zin_pp_nuril_fa_overflow_tt'), hidden('save_event_target_as = zin_pp_holder',
        `every_country = {\nlimit = { has_country_flag = zin_folk_elves zin_pp_shares_land_with_root = yes }\nsave_event_target_as = zin_pp_realm\nROOT = { ${callv(turning.add, p.tune('fa_overflow_turn', 30)).replace('\n', ' ')} }\n}`)].join('\n'), ai: 'base = 40' });
    fa(p, { id: 'fa_dry', icon: 'elven_council', title: 'The Weir Runs Dry', once: true, cost: 50,
      desc: 'The shadow behind the weir is gone. What is left of us must live in the light, or not at all.',
      available: lt(shadow.var, N(p, 'fa_dry_shadow', 20)),
      effect: [tip('zin_pp_nuril_fa_dry_tt'), hidden(callv(remnant.add, p.tune('fa_dry_remnant', 30)), 'add_stability = 0.1')].join('\n'), ai: 'base = 40' });
    p.text({ zin_pp_nuril_fa_overflow_tt: 'Every elven house of our land is turned toward us by 30.', zin_pp_nuril_fa_dry_tt: 'Our remnant grows by 30 and our calm with it.' });
  },
  // ------------------------------------------------------------------ the fungal rings: the Rot of the Old Fronts
  mycids(p) {
    const web = need(S(p, 'web'), 'mycids web');
    spreadDecision(p, { id: 'fa_rot', title: 'Thread the Old Fronts', sv: web, add: 40, ask: 100, chance: 15,
      desc: 'The great war buried more dead along the old fronts than any field has ever held. The web grows fat on them.',
      target: 'zin_pp_old_front = yes', words: 'The web under [From.GetName] grows by 40; wild land is taken, and land full of the web is asked of its owner.' });
  },
  // ------------------------------------------------------------------ gnomes: the Workings Fair
  gnomes(p) {
    const workings = need(V(p, 'workings'), 'gnomes workings'), right = need(Ti(p, 'right'), 'gnomes right');
    fa(p, { id: 'fa_fair', icon: 'workshop_tools', title: 'Hold the Workings Fair', cost: 50, cooldown: N(p, 'fa_fair_days', 1825),
      desc: 'Every five years the realms around come to see what the gnomes have made. They leave poorer, and glad of it.',
      available: list2('has_war = no', ge(workings.var, N(p, 'fa_fair_workings', 10))),
      effect: [tip('zin_pp_gnomes_fa_fair_tt'), hidden('save_event_target_as = zin_pp_holder', `add_political_power = ${N(p, 'fa_fair_pp', 50)}`, callv(workings.add, p.tune('fa_fair_add', 5)),
        `every_neighbor_country = {\nlimit = { NOT = { has_war_with = ROOT } }\nadd_opinion_modifier = { target = ROOT modifier = zin_pp_land_given }\nsave_event_target_as = zin_pp_realm\nROOT = { ${callv(right.add, p.tune('fa_fair_right', 10)).replace('\n', ' ')} }\n}`)].join('\n'),
      ai: 'base = 30' });
    p.text({ zin_pp_gnomes_fa_fair_tt: 'We gain 50 authority and our workings grow by 5; every neighbour at peace with us thinks well of us and grants us more hill-right.' });
  },
  // ------------------------------------------------------------------ dwarf-goblins: the Slag-Towns
  dgob(p) {
    const old = `has_state_flag = zin_pp_dgob_squat NOT = { is_core_of = ROOT } check_variable = { var = zin_pp_dgob_years value = ${p.tune('fa_towns_years', 10)} compare = greater_than_or_equals }`;
    fa(p, { id: 'fa_towns', icon: p.cat.icon, title: 'Raise the Slag-Towns', cost: 50, cooldown: N(p, 'fa_towns_days', 1825),
      desc: 'The squats have stood for ten years. Nobody calls them squats any more. They are towns, and they are ours.',
      available: `custom_trigger_tooltip = {\ntooltip = zin_pp_dgob_fa_towns_n_tt\nany_owned_state = { any_neighbor_state = { ${old} } }\n}`,
      effect: [tip('zin_pp_dgob_fa_towns_tt'), hidden(`every_owned_state = { every_neighbor_state = { limit = { ${old} } add_core_of = ROOT } }`)].join('\n'), ai: 'base = 30' });
    p.text({ zin_pp_dgob_fa_towns_tt: 'Every squat of ten years beside our land becomes a core of ours.', zin_pp_dgob_fa_towns_n_tt: 'A squat of ours beside our land has stood for ten years' });
  },
  // ------------------------------------------------------------------ small folk: the Long Peace of the Hedges
  small(p) {
    const hedge = need(S(p, 'hedge'), 'small hedge');
    spreadDecision(p, { id: 'fa_hedges', title: 'Hedge the Empty Fields', sv: hedge, add: 40, ask: 80, chance: 45,
      desc: 'The war emptied good farmland beside us. Somebody should plant it before the weeds do.',
      target: 'zin_is_region_middle_lands = yes\nOR = {\nzin_pp_old_front = yes\nzin_state_has_owner = no\n}\nhas_state_flag = zin_pp_land_plains',
      words: 'Our hedges in [From.GetName] grow by 40; wild farmland is settled, and hedged farmland at eighty is bought from its owner.' });
  },
};

// Adds the Fifth Age stage of a people to its system (called by peoples_systems.mjs loadPeople). Every built people has one.
export function addFifthAge(p, ctx = {}) {
  const stage = STAGES[p.key];
  if (!stage) throw new Error(`fifth.mjs: no Fifth Age stage for ${p.key}`);
  stage(p, { tagOf: () => null, ...ctx });
  return p;
}
export const FIFTH_KEYS = Object.keys(STAGES);
