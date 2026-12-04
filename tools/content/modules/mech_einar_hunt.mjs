// The hunters on Einar's road (owner decisions K138 and K139: Aurevan must unite men himself, so Einar must die, and there are constant
// assassins and ambushes on his journey, by four kinds of hunters; design: docs/plans/einar_watch/k138_hunters.md, proposed). After the
// naming (K133: no one hunts him before it) and before the Return, each move (zin_watch_new_leg) may bring a hunt: one kind by weight,
// each kind at most per_kind times, never two within cooldown days. His host answers the kind's first event; the answer pays its cost and
// rolls once: foiled (foil, plus the host's guard, plus what the Company brings against this kind), wounded (the watch's wound) or a
// companion fallen (the watch's victim choice, so the protected companions stay safe). The hunters never take or kill him. The outcome
// event follows outcome_days later. Nothing here iterates over countries.
//
//   const r = await buildEinarHunt(staged);   // data: tools/content/data/mech_hunt.json, the roster: mech_company.json
import { L, render, fileText, comment, readJson } from '../lib/mech_journey_lib.mjs';

export const NS = 'zin_hunt';

export function huntScripts({ data, company }) {
  const C = data.constants, K = data.kinds;
  const k = name => { if (!(name in C)) throw new Error(`Unknown hunt constant ${name}`); return `constant:${NS}.${name}`; };
  const effects = [];
  const E = (name, ...body) => effects.push({ name, body });
  const withHim = part => company.roster.filter(e => e.part === part).map(e => `zin_co_${e.key}_with`);
  for (const part of ['blade', 'guide', 'wizard']) if (!withHim(part).length) throw new Error(`The hunt needs a ${part} in the roster`);
  const addPer = (flags, c) => flags.map(f => L('if', `limit = { has_global_flag = ${f} }`, `add_to_temp_variable = { zin_hunt_foil = ${k(c)} }`));
  // What the Company brings against each kind (K138 addendum: the Company's parts matter).
  const against = {
    blade: () => addPer(withHim('blade'), 'blade'),
    guide: () => addPer(withHim('guide'), 'guide'),
    wizard: () => [...addPer(withHim('wizard'), 'wizard'), L('if', 'limit = { has_global_flag = zin_einar_spirit_lore }', `add_to_temp_variable = { zin_hunt_foil = ${k('lore')} }`)],
    bands: () => ['zin_following_road_count = yes', `multiply_temp_variable = { zin_fo_road = ${k('band')} }`, 'add_to_temp_variable = { zin_hunt_foil = zin_fo_road }',
      'set_temp_variable = { zin_hunt_env = global.zin_watch_envoys^num }', `multiply_temp_variable = { zin_hunt_env = ${k('envoy')} }`, 'add_to_temp_variable = { zin_hunt_foil = zin_hunt_env }'],
  };
  for (const x of K) if (!against[x.against]) throw new Error(`Unknown hunt counter ${x.against}`);
  const byKind = fn => K.map((x, i) => L(i === 0 ? 'if' : 'else_if', `limit = { check_variable = { global.zin_hunt_kind = ${x.id} } }`, ...fn(x)));

  E('zin_einar_hunt_on_leg', '# At each move: after the naming and before the Return, with a host, not a captive and past the cooldown, a hunt comes by chance.',
    L('if', `limit = { has_global_flag = zin_einar_named check_variable = { global.zin_einar_stage < ${k('last_stage')} } zin_einar_has_host = yes NOT = { has_global_flag = zin_watch_captive } NOT = { check_variable = { global.zin_hunt_next > global.zin_einar_clock } } }`,
      'set_temp_variable = { zin_hunt_roll = random }', 'multiply_temp_variable = { zin_hunt_roll = 100 }',
      L('if', `limit = { check_variable = { zin_hunt_roll < ${k('chance')} } }`,
        'set_temp_variable = { zin_hunt_sum = 0 }',
        ...K.flatMap(x => [`set_temp_variable = { zin_hw_${x.key} = ${x.weight} }`,
          L('if', `limit = { has_variable = global.zin_hunt_n_${x.key} NOT = { check_variable = { global.zin_hunt_n_${x.key} < ${k('per_kind')} } } }`, `set_temp_variable = { zin_hw_${x.key} = 0 }`),
          `add_to_temp_variable = { zin_hunt_sum = zin_hw_${x.key} }`]),
        L('if', 'limit = { check_variable = { zin_hunt_sum > 0 } }',
          L('random_list', ...K.map(x => L(`zin_hw_${x.key}`, `set_variable = { global.zin_hunt_kind = ${x.id} }`, `add_to_variable = { global.zin_hunt_n_${x.key} = 1 }`,
            L('var:global.zin_einar_host', `country_event = { id = zin_einar.${x.first} }`)))),
          'set_variable = { global.zin_hunt_next = global.zin_einar_clock }', `add_to_variable = { global.zin_hunt_next = ${k('cooldown')} }`))));
  E('zin_einar_hunt_answer', '# The host has answered (zin_arg_guard: what its answer adds to foiling the hunt). One roll; the outcome event follows.',
    L('hidden_effect',
      `set_temp_variable = { zin_hunt_foil = ${k('foil')} }`, 'add_to_temp_variable = { zin_hunt_foil = zin_arg_guard }',
      ...byKind(x => against[x.against]()),
      // K142: what Gektor bottled and sold to a House arms its knives and the things it calls out of the Nether.
      ...(K.some(x => x.bottled) ? [L('if', `limit = { has_global_flag = zin_gektor_sold_houses OR = { ${K.filter(x => x.bottled).map(x => `check_variable = { global.zin_hunt_kind = ${x.id} }`).join(' ')} } }`, `subtract_from_temp_variable = { zin_hunt_foil = ${k('bottled')} }`)] : []),
      L('if', 'limit = { check_variable = { zin_hunt_foil < 1 } }', 'set_temp_variable = { zin_hunt_foil = 1 }'),
      `set_temp_variable = { zin_hunt_wound = ${k('wound')} }`, 'set_temp_variable = { zin_hunt_comp = 0 }',
      L('if', 'limit = { check_variable = { global.zin_watch_companions > 0 } }', `set_temp_variable = { zin_hunt_comp = ${k('companion')} }`),
      L('random_list',
        L('zin_hunt_foil', 'set_variable = { global.zin_hunt_result = 1 }'),
        L('zin_hunt_wound', 'set_variable = { global.zin_hunt_result = 2 }', 'zin_watch_wound_him = yes'),
        L('zin_hunt_comp', 'set_variable = { global.zin_hunt_result = 3 }', 'zin_watch_lose_companion = yes')),
      // country_event days takes a number, so the constant's value is written in
      ...byKind(x => [L('country_event', `id = zin_einar.${x.outcome}`, `days = ${C.outcome_days}`)]),
      'set_temp_variable = { zin_arg_guard = 0 }'));
  // The answers the event options call: the cost shows, the roll is hidden. Costs are written from the data (the effects take a number).
  E('zin_einar_hunt_guard', '# Guard him with our own.', `add_political_power = -${C.guard_cost}`, `set_temp_variable = { zin_arg_guard = ${k('guard')} }`, 'zin_einar_hunt_answer = yes');
  E('zin_einar_hunt_company', '# Leave it to his Company.', 'set_temp_variable = { zin_arg_guard = 0 }', 'zin_einar_hunt_answer = yes');
  E('zin_einar_hunt_bait', '# Let him be the bait (the knives): harder to foil; a foiled knife is taken alive (.231).',
    L('hidden_effect', 'set_global_flag = zin_hunt_bait'), `set_temp_variable = { zin_arg_guard = ${k('bait')} }`, 'zin_einar_hunt_answer = yes');
  E('zin_einar_hunt_pay_lord', '# Pay the lord to look away (the bought lords).', `add_political_power = -${C.pay_lord_cost}`, `set_temp_variable = { zin_arg_guard = ${k('pay_lord')} }`, 'zin_einar_hunt_answer = yes');
  E('zin_einar_hunt_hedge_wise', '# Send for the hedge-wise (the pact creatures).', `add_political_power = -${C.hedge_wise_cost}`, `set_temp_variable = { zin_arg_guard = ${k('hedge_wise')} }`, 'zin_einar_hunt_answer = yes');
  E('zin_einar_hunt_scatter', '# Scatter the crowd with soldiers (the faithful): the town remembers, and so does he.',
    `add_stability = -${C.scatter_stability}`, `set_temp_variable = { zin_arg_value = -${C.scatter_regard} }`, 'zin_einar_add_regard = yes',
    `set_temp_variable = { zin_arg_guard = ${k('scatter')} }`, 'zin_einar_hunt_answer = yes');
  return { effects };
}

export async function buildEinarHunt(staged, ctx = {}) {
  const data = ctx.huntData ?? await readJson('mech_hunt.json');
  const company = ctx.companyData ?? await readJson('mech_company.json');
  const S = huntScripts({ data, company });
  const files = [];
  const put = (rel, text) => { staged.text(rel, text); files.push(rel); };
  put(`common/script_constants/${NS}.txt`, fileText(comment('Tuning of the hunters on Einar\'s road (tools/content/data/mech_hunt.json).'),
    render(L(NS, L('schema', 'any_key = yes', 'data = fixed_point'), ...Object.entries(data.constants).map(([key, v]) => `${key} = ${v}`)))));
  put(`common/scripted_effects/${NS}.txt`, fileText(comment('Effects of the hunters on Einar\'s road. Arguments are temporary variables zin_arg_<name> set just before the call.'), ...S.effects.map(d => render(L(d.name, ...d.body)))));
  return { files, effects: S.effects.map(e => e.name) };
}
