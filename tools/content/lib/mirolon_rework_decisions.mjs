// Mirolon's tree rework: decisions, missions and the Herons' operations (docs/plans/mirolon_rework/plan.md section 15). A focus opens each
// one with the country flag zin_mirolon_open_<id>. Rows that need a realm or place of data/mirolon_places.json are written once the entry
// is filled (the Beacon-Silver of Luminor, the Green Coast levy, Gelon Sworn, Seize Gelon's Granaries, Man Valimon's Wall, Turn a Knight,
// the Horn raid).
//   const d = mirolonDecisions(D, ctx)   ctx = { tagOf, places, loc (Map), sprites, fireEv }  ->  { categories, decisions, events, operations, ids }
import { blk, list, num, call, writeDecision, writeEvent, category } from './mech_court_lib.mjs';
import { withSoldiers, soldiers } from './manpower.mjs';
import { NS } from './mirolon_rework_mech.mjs';

const opened = id => `has_country_flag = zin_mirolon_open_${id}`;
const hasPP = v => `has_political_power > ${num(v - 1)}`;
const hasArms = v => `has_equipment = { zin_arms_equipment > ${num(v - 1)} }`;
const fmt = n => Number(n).toLocaleString('en-GB');

export function mirolonDecisions(D, { tagOf, places, loc, sprites, fireEv }) {
  D = withSoldiers(D);   // soldier counts by the company (lib/manpower.mjs): the data stays in men
  const T = D.decisions, F = D.fire, W = D.watch_year, dec = {}, events = [];
  const MIR = tagOf('Mirolon'), PUV = tagOf('Puvulan'), HER = tagOf('Herez'), NLR = tagOf('Nolorim'), KRT = tagOf('Krittik'), GAA = tagOf('Gala');
  const realm = k => places.realms[k]?.tag ?? null;
  const add = (cat, d) => { (dec[cat] ??= []).push(d); };
  const ev = e => { const w = writeEvent(NS, e, loc); events.push(w.text); return w.id; };
  const mir = `original_tag = ${MIR}`;
  const passState = 'zin_is_site_mirolon_passes = yes';
  const lakeState = 'is_owned_by = ROOT\nNOT = { zin_is_site_mirolon_passes = yes }';

  const cats = {
    zin_mirolon_cat_fire: { title: 'The Long Fire', desc: 'The beacon line runs from Luminor\'s lamps over Miherta, the East Pass and Herez to Parim. Lit, it calls the Oath; each false lighting makes the next one harder to believe.', art: 'beacon', visible: `${mir}\nhas_country_flag = zin_mirolon_fire_open` },
    zin_mirolon_cat_council: { title: 'The Warden\'s Council', desc: 'The pass-lords and the lake towns sit together in the Wardens\' Hall. Every seat given and every charter granted moves the Hall toward one side or the other.', art: 'council_table', visible: `${mir}\nhas_country_flag = zin_mirolon_open_council` },
    zin_mirolon_cat_march: { title: 'The March of the Watch', desc: 'The lords of the march: the lamp-keepers, the outer watch, the granaries, the crown-lords, the warrens under the passes. Each is won, bought or made to kneel.', art: 'war_council_map', visible: `${mir}\nhas_country_flag = zin_mirolon_open_march` },
    zin_mirolon_cat_price: { title: 'The Old Price', desc: 'The reed-serpents of Mohelin hid Mirolon once, at a price no chronicle names. The price, the paths and the swamp\'s edge.', art: 'island_shrine', visible: `${mir}\nOR = {\n\t${opened('swamp_gifts')}\n\t${opened('walk_reed_paths')}\n\thas_country_flag = zin_mirolon_old_bargain\n\thas_country_flag = zin_mirolon_never_swamp\n}` },
    zin_mirolon_cat_bent: { title: 'The Bent Crown', desc: 'Mirolon keeps the toll-gate for its master and pays the grave-tithe in its young, and counts every name it gives.', art: 'toll_house', visible: `${mir}\nhas_country_flag = zin_mirolon_bent_crown` },
    zin_mirolon_cat_hidden: { title: 'The Hidden Mirolon', desc: 'Under the Dominion\'s garrisons the Watch still keeps its beacons, its herons and its young.', art: 'mask_veiled', visible: `${mir}\nhas_country_flag = zin_mirolon_open_hidden` },
  };
  const categories = Object.entries(cats).map(([id, c]) => category(id, { ...c, allowed: 'always = yes' }, loc, sprites)).join('\n');

  // ---------------------------------------------------------------------------------------------- the Watch on the Passes (15.1)
  {
    const S = T.season_veil;
    add('zin_dominion_mirolon_watch', { id: 'zin_mirolon_season_behind_veil', icon: 'scout_lantern', title: 'A Season Behind the Veil', desc: `Scouts go south behind the Veil of Storms for ${S.days} days and come back with what they saw, if they come back.`,
      allowed: mir, visible: opened('season_veil'), activation: 'always = no', available: 'always = no', selectable: true, isGood: true, missionDays: S.days, cooldown: S.cooldown,
      costTrigger: list(hasPP(S.pp), `has_manpower > ${S.manpower - 1}`, `${PUV} = { check_variable = { zin_volgan_veil < ${S.veil_below} } }`), costText: `${S.pp} £pol_power , ${fmt(S.manpower)} men`,
      timeoutEffect: list(blk('if', list(blk('limit', `${PUV} = { check_variable = { zin_volgan_veil < ${S.veil_return} } }`), call('zin_mirolon_add_proof', { value: S.proof }), `${PUV} = { ${call('zin_volgan_add_veil', { value: S.veil }).replace(/\n/g, ' ')} }`)),
        blk('else', list(call('zin_mirolon_add_proof', { value: S.fail_proof }), `add_manpower = -${S.manpower}`, 'custom_effect_tooltip = zin_mirolon_scouts_lost_tt'))), ai: 'base = 2\nmodifier = {\n\tfactor = 0\n\tcheck_variable = { zin_mirolon_proof > 59 }\n}' });
    const L = T.send_ledger;
    const ledger = ev({ id: 10, title: 'The Ledger of Warnings', desc: 'Mirolon\'s riders have brought us its ledger: every sighting of the Dominion\'s musters for ten years, signed by the scouts who saw them. It asks what we will do about it.', picture: 'generic_court',
      options: [
        { key: 'a', text: 'Send arms to the passes.', ai: 'base = 30\nmodifier = {\n\tfactor = 2\n\tzin_mirolon_believed = yes\n}', effect: list(`send_equipment = { equipment = zin_arms_equipment amount = ${L.arms} target = ${MIR} }`, call('zin_mirolon_add_belief', { value: L.belief })) },
        { key: 'b', text: 'Guarantee Mirolon for a year.', ai: 'base = 20\nmodifier = {\n\tfactor = 2\n\tzin_mirolon_believed = yes\n}', effect: list(`give_guarantee = ${MIR}`, call('zin_mirolon_add_belief', { value: L.belief })) },
        { key: 'c', text: 'Set it aside.', ai: 50, effect: call('zin_mirolon_add_belief', { value: L.belief }) },
      ] });
    add('zin_dominion_mirolon_watch', { id: 'zin_mirolon_send_ledger', icon: 'scroll_sealed', title: 'Send the Ledger to [FROM.GetName]', desc: 'A copy of the Ledger of Warnings, carried by a rider who has seen the musters himself.',
      allowed: mir, visible: opened('send_ledger'), targets: [HER, NLR, tagOf('Aenor'), tagOf('Selen'), tagOf('Kingson'), GAA], rootTrigger: opened('send_ledger'), target: `FROM = {\n\texists = yes\n\tNOT = { has_war_with = ROOT }\n}`, cost: L.pp, cooldown: L.cooldown,
      effect: `FROM = { country_event = { id = ${ledger} } }`, ai: 'base = 2' });
    const R = T.root_out;
    add('zin_dominion_mirolon_watch', { id: 'zin_mirolon_root_out', icon: 'mask_veiled', title: 'Root Out Nafeher\'s Friends in [FROM.GetName]', desc: 'The Herons name the men who meet in the back rooms and take the southern gold. The Hall\'s guards do the rest.',
      allowed: mir, visible: opened('root_out'), stateTarget: 'any', target: 'FROM = {\n\tis_owned_by = ROOT\n\thas_state_flag = zin_volgan_plot\n}', cost: R.pp, cooldown: R.cooldown,
      effect: list('FROM = {\n\tclr_state_flag = zin_volgan_plot\n\tremove_dynamic_modifier = { modifier = zin_volgan_plot_modifier }\n\tadd_compliance = 10\n}', `${PUV} = { ${call('zin_volgan_add_veil', { value: R.veil }).replace(/\n/g, ' ')} }`), ai: 'base = 5' });
  }

  // ---------------------------------------------------------------------------------------------- the Long Fire (15.2)
  {
    const cost = list(
      blk('if', list(blk('limit', 'zin_warden_council_unbending = yes'), `add_political_power = -${F.cost / 2}`)),
      blk('else_if', list(blk('limit', 'zin_warden_council_quiet = yes'), `add_political_power = -${F.cost * 2}`)),
      blk('else_if', list(blk('limit', 'has_country_flag = zin_mirolon_assembly'), 'add_stability = -0.03', call('zin_warden_council_hall_tool'))),
      blk('else_if', list(blk('limit', 'has_country_flag = zin_mirolon_warden_seal'), `add_political_power = -${F.cost - F.seal_less}`)),
      blk('else_if', list(blk('limit', 'has_country_flag = zin_mirolon_light_early'), `add_political_power = -${F.cost - D.restructure.fire_turn.early_less}`)),
      blk('else', `add_political_power = -${F.cost}`));
    loc.set('zin_mirolon_light_fire_cost_tt', `${F.cost} £pol_power  (half in the Unbending Hall, double in the Quiet Hall, less when the towers are lit early; the Assembly pays in calm)`);
    loc.set('zin_mirolon_light_fire_cost_tt_blocked', `§R${F.cost} £pol_power §!`);
    add('zin_mirolon_cat_fire', { id: 'zin_mirolon_light_fire', icon: 'beacon', title: 'Light the Long Fire', desc: 'Light the beacon above Miherta and send the Fire north. Every realm along the line must answer. If no host comes in half a year, the lamp is false, and the Oath will believe the next one less.',
      allowed: mir, visible: opened('light_fire'), available: `NOT = { has_war_with = ${PUV} }\nNOT = { has_country_flag = zin_mirolon_fire_testing }\nOR = {\n\tNOT = { has_country_flag = zin_mirolon_fire_dark }\n\tcheck_variable = { zin_mirolon_fire_proof > ${D.restructure.fire_turn.dark_proof - 1} }\n}`, cooldown: F.cooldown,
      costTrigger: `OR = {\n\thas_country_flag = zin_mirolon_assembly\n\t${hasPP(F.cost * 2)}\n\tAND = {\n\t\tNOT = { zin_warden_council_quiet = yes }\n\t\t${hasPP(F.cost)}\n\t}\n}`, costText: `${F.cost} £pol_power`,
      effect: list(cost, blk('if', list(blk('limit', 'has_country_flag = zin_mirolon_fire_fast'), 'custom_effect_tooltip = zin_mirolon_fire_fast_tt')), 'zin_mirolon_fire_light = yes'),
      ai: 'base = 0\nmodifier = {\n\tadd = 3\n\tcheck_variable = { zin_mirolon_proof > 59 }\n\tPUV = { check_variable = { zin_volgan_dominion_strength > 59 } }\n}'.replace('PUV', PUV) });
    loc.set('zin_mirolon_fire_fast_tt', 'Two lamps to every tower: the Fire runs the line in a day.');
    for (const t of D.towers) {
      add('zin_mirolon_cat_fire', { id: `zin_mirolon_relight_${t.key}`, icon: 'lantern_chain', title: `Relight ${t.name}`, desc: `${t.name} has gone dark. A keeper, pitch and a mason can light it again, if its lords allow it.`,
        allowed: mir, visible: list(opened('relight'), `check_variable = { global.zin_fire_tower_${t.n} < 1 }`), cost: F.relight_cost, cooldown: F.relight_cooldown,
        available: t.key === 'miherta' ? 'any_owned_state = { zin_is_site_mirolon_seat = yes is_controlled_by = ROOT }' : t.key === 'herez' ? `country_exists = ${HER}\n${HER} = { NOT = { has_war_with = ROOT } }` : t.key === 'east_pass' ? `country_exists = ${NLR}\n${NLR} = { NOT = { has_war_with = ROOT } }` : 'always = yes',
        effect: `set_variable = { global.zin_fire_tower_${t.n} = 2 }`, ai: 'base = 5' });
    }
    const S = T.strike_silver;
    add('zin_mirolon_cat_fire', { id: 'zin_mirolon_strike_silver', icon: 'coin_chest', title: 'Strike the Beacon-Silver', desc: 'Mirolon pays the keepers of Herez and Luminor out of its own mint for a year, so that no tower waits on Parim\'s purse.',
      allowed: mir, visible: opened('strike_silver'), cost: S.pp, cooldown: S.cooldown, effect: list('set_variable = { global.zin_fire_tower_4 = 2 }', 'set_variable = { global.zin_fire_tower_1 = 2 }', 'set_country_flag = { flag = zin_mirolon_silver_struck days = 365 value = 1 }'),
      ai: 'base = 1\nmodifier = {\n\tadd = 3\n\thas_country_flag = zin_mirolon_parim_laughed\n}' });
    const K = T.keep_beacon;
    add('zin_mirolon_cat_fire', { id: 'zin_mirolon_keep_beacon', icon: 'lighthouse', title: 'Keep a Beacon Lit', desc: 'In the occupied land one tower is kept burning in secret, by keepers who sleep by day. The chain still reaches past Miherta.',
      allowed: mir, visible: opened('keep_beacon'), available: `zin_mirolon_occupied = yes\nhas_manpower > ${K.manpower - 1}`, cost: K.pp, cooldown: K.cooldown, effect: list(`add_manpower = -${K.manpower}`, 'set_variable = { global.zin_fire_tower_2 = 1 }'), ai: 'base = 3' });
  }

  // ---------------------------------------------------------------------------------------------- the Warden's Council (15.3)
  {
    const P = T.pass_seat;
    add('zin_mirolon_cat_council', { id: 'zin_mirolon_pass_seat', icon: 'pass_fort', title: 'Give the Lord of [FROM.GetName] a Seat', desc: 'A pass-lord sits in the Hall beside the High Warden, and his mountain is a lordship of the Watch.',
      allowed: mir, visible: opened('pass_seat'), stateTarget: 'any', target: `FROM = {\n\tis_owned_by = ROOT\n\t${passState}\n\tNOT = { has_state_flag = zin_mirolon_lordship }\n}`, cost: P.pp, cooldown: P.cooldown,
      effect: list('FROM = { set_state_flag = zin_mirolon_lordship add_compliance = 5 }', call('zin_mirolon_add_passes', { value: P.passes }), call('zin_warden_council_pass_tool')), ai: 'base = 2\nmodifier = {\n\tfactor = 2\n\tzin_warden_council_pass = yes\n}' });
    const L = T.lake_charter;
    add('zin_mirolon_cat_council', { id: 'zin_mirolon_lake_charter', icon: 'charter_free', title: 'Charter the Town of [FROM.GetName]', desc: 'A lake town takes its own charter: its market open, its levy owed when the storm comes.',
      allowed: mir, visible: opened('lake_charter'), stateTarget: 'any', target: `FROM = {\n\t${lakeState}\n\tNOT = { has_state_flag = zin_mirolon_chartered }\n}`, cost: L.pp, cooldown: L.cooldown,
      effect: list('FROM = { set_state_flag = zin_mirolon_chartered add_building_construction = { type = industrial_complex level = 1 instant_build = yes } }', blk('if', list(blk('limit', 'has_country_flag = zin_mirolon_assembly'), call('zin_warden_council_lake_focus_small'))), blk('else', call('zin_warden_council_lake_tool'))), ai: 'base = 2\nmodifier = {\n\tfactor = 2\n\tzin_warden_council_lake = yes\n}' });
    for (const k of Object.keys(W.levels)) {
      add('zin_mirolon_cat_council', { id: `zin_mirolon_watch_${k}_law`, icon: 'beacon', title: { kept: 'Keep the Watch-Year', shortened: 'Shorten the Watch-Year', doubled: 'Double the Watch-Year' }[k], desc: { kept: 'Every free man and woman serves a year on the beacons, as the Charter says.', shortened: 'A season on the beacons, the rest of the year at work. The beacons are thinner.', doubled: 'Two years under arms for every free man and woman. The realm is a garrison.' }[k],
        allowed: mir, visible: list(opened('watch_year'), `NOT = { has_idea = zin_mirolon_watch_${k} }`), available: k === 'doubled' ? `OR = {\n\thas_war = yes\n\tcheck_variable = { zin_mirolon_proof > ${W.doubled_proof - 1} }\n}` : 'always = yes', cost: W.cost, cooldown: W.cooldown,
        effect: list(`zin_mirolon_watch_set_${k} = yes`, k === 'shortened' ? list(call('zin_warden_council_lake_tool'), call('zin_mirolon_add_belief', { value: W.levels.shortened.belief })) : k === 'doubled' ? call('zin_warden_council_pass_tool') : ''),
        ai: k === 'doubled' ? 'base = 0\nmodifier = {\n\tadd = 5\n\thas_war = yes\n}' : 'base = 0' });
    }
    const C = T.pass_companies;
    add('zin_mirolon_cat_council', { id: 'zin_mirolon_pass_companies', icon: 'spear_levy', title: 'Raise the Pass Companies', desc: 'Two companies of pass-wardens, raised in the mountains they guard.',
      allowed: mir, visible: opened('pass_companies'), available: list(`has_manpower > ${C.manpower - 1}`, hasArms(C.arms), `NOT = { check_variable = { zin_mirolon_companies_raised > ${C.times - 1} } }`), cooldown: C.cooldown,
      costTrigger: list(`has_manpower > ${C.manpower - 1}`, hasArms(C.arms)), costText: `${fmt(C.manpower)} men, ${C.arms} arms`,
      effect: list(`add_manpower = -${C.manpower}`, `add_equipment_to_stockpile = { type = zin_arms_equipment amount = -${C.arms} }`, 'zin_mirolon_raise_pass_companies = yes', 'add_to_variable = { zin_mirolon_companies_raised = 1 }', call('zin_warden_council_pass_tool')),
      ai: `base = 0\nmodifier = {\n\tadd = 4\n\t${PUV} = { check_variable = { zin_volgan_dominion_strength > 59 } }\n}` });
    add('zin_mirolon_cat_council', { id: 'zin_mirolon_call_march', icon: 'war_drums', title: 'Call the March', desc: 'The march lordships answer the High Warden\'s call: their armies join Mirolon\'s war.',
      allowed: mir, visible: opened('call_march'), available: `has_war_with = ${PUV}`, cost: T.call_march.pp,
      effect: blk('every_subject_country', list(blk('limit', `has_country_flag = zin_mirolon_march_lord\nNOT = { has_war_with = ${PUV} }`), `add_to_war = { targeted_alliance = ${MIR} enemy = ${PUV} }`)),
      ai: 'base = 10' });
    const B = T.prepare_bridges;
    add('zin_mirolon_cat_council', { id: 'zin_mirolon_prepare_bridges', icon: 'bridge_oaths', title: 'Prepare the Bridges', desc: 'Every bridge on the pass roads is cut ready to fall. When a pass is lost, its roads go with it.',
      allowed: mir, visible: list(opened('prepare_bridges'), 'NOT = { has_country_flag = zin_mirolon_bridges_ready }'), cost: B.pp, effect: list('set_country_flag = zin_mirolon_bridges_ready', 'custom_effect_tooltip = zin_mirolon_bridges_tt'), ai: 'base = 3' });
    loc.set('zin_mirolon_bridges_tt', 'When the Dominion takes a pass state, its roads fall at once.');
    add('zin_mirolon_cat_council', { id: 'zin_mirolon_silent_toll', icon: 'toll_house', title: 'Pay the Silent Toll', desc: `Halia pays the Dominion's galleys and its coast is left alone. Mirolon can pay the same, ${T.silent_toll.pp_monthly} £pol_power  a month, until the storm comes.`,
      allowed: mir, visible: list(opened('silent_toll'), 'NOT = { has_country_flag = zin_mirolon_silent_toll }', 'NOT = { has_global_flag = zin_mirolon_never_bent }'), available: `NOT = { has_war_with = ${PUV} }`,
      effect: list('set_country_flag = zin_mirolon_silent_toll', 'custom_effect_tooltip = zin_mirolon_silent_toll_tt'), ai: 'base = 1\nmodifier = {\n\tfactor = 0\n\tzin_rules_is_historical = yes\n}' });
    loc.set('zin_mirolon_silent_toll_tt', 'The Dominion\'s galleys keep off Mirolon\'s coast while the toll is paid.');
    const E = T.send_envoy;
    add('zin_mirolon_cat_council', { id: 'zin_mirolon_send_envoy', icon: 'envoy', title: 'Send an Envoy to [FROM.GetName]', desc: 'An envoy of the Watch rides north or south with the Hall\'s greeting and the Ledger\'s latest page.',
      allowed: mir, visible: opened('send_envoy'), targets: [HER, NLR, tagOf('Aenor'), tagOf('Selen'), tagOf('Olen'), tagOf('Halia'), tagOf('Mohelin'), GAA], rootTrigger: opened('send_envoy'), target: 'FROM = {\n\texists = yes\n\tNOT = { has_war_with = ROOT }\n}', cost: E.pp, cooldown: E.cooldown,
      effect: list(`FROM = { add_opinion_modifier = { target = ROOT modifier = zin_mirolon_opinion_envoy } }`, blk('if', list(blk('limit', `FROM = { OR = { original_tag = ${HER} original_tag = ${NLR} zin_aenor_is_realm = yes } }`), call('zin_mirolon_add_belief', { value: E.belief })))), ai: 'base = 2' });
  }

  // ---------------------------------------------------------------------------------------------- the March of the Watch (15.4)
  {
    const H = T.hunt_warrens;
    const win = ev({ id: 11, title: 'The Warrens Flooded', desc: 'The pass-lords opened the sluices of the mountain lakes into the warrens. Krittik\'s tunnels under the passes are full of black water, and the land above them is the Watch\'s.', picture: 'mirolon_passes', options: [{ key: 'a', text: 'The passes are ours, above and below.', effect: call('zin_mirolon_add_passes', { value: H.passes }) }] });
    const lose = ev({ id: 12, title: 'The Hunt Fails', desc: 'The goblins fought in the dark where the pass-lords could not. Krittik keeps its warrens, and it will remember who came for them.', picture: 'mirolon_passes', options: [{ key: 'a', text: 'Then the tunnels must be watched.', effect: 'set_country_flag = zin_mirolon_warrens_hostile' }] });
    const cancel = ev({ id: 13, title: 'The Hunt Called Off', desc: 'The hunt in the warrens is over without a winner. Both sides go back to their tunnels.', picture: 'mirolon_passes', options: [{ key: 'a', text: 'So be it.' }] });
    add('zin_mirolon_cat_march', { id: 'zin_mirolon_hunt_warrens', icon: 'wild_hunt', title: 'Hunt the Warrens', desc: 'The pass-lords go down into Krittik\'s tunnels with torches and the mountain lakes behind them.',
      allowed: mir, visible: opened('hunt_warrens'), available: `NOT = { has_war = yes }\ncountry_exists = ${KRT}\n${KRT} = { NOT = { is_subject_of = ROOT } }\nany_owned_state = { any_neighbor_state = { is_owned_by = ${KRT} } }\nhas_army_experience > ${H.xp - 1}`,
      effect: list(`army_experience = -${H.xp}`,
        `random_owned_state = {\n\tlimit = { any_neighbor_state = { is_owned_by = ${KRT} } }\n\tsave_event_target_as = zin_mirolon_hunt_from\n\trandom_neighbor_state = {\n\t\tlimit = { is_owned_by = ${KRT} }\n\t\tsave_event_target_as = zin_mirolon_hunt_to\n\t}\n}`,
        `start_border_war = {\n\tchange_state_after_war = yes\n\tcombat_width = 40\n\tminimum_duration_in_days = 21\n\tattacker = {\n\t\tstate = event_target:zin_mirolon_hunt_from\n\t\tnum_provinces = 3\n\t\ton_win = ${win}\n\t\ton_lose = ${lose}\n\t\ton_cancel = ${cancel}\n\t}\n\tdefender = {\n\t\tstate = event_target:zin_mirolon_hunt_to\n\t\tnum_provinces = 3\n\t\ton_win = ${lose}\n\t\ton_lose = ${win}\n\t\ton_cancel = ${cancel}\n\t}\n}`),
      ai: 'base = 0\nmodifier = {\n\tadd = 2\n\tNOT = { zin_rules_is_historical = yes }\n\tzin_warden_council_unbending = yes\n}' });
    const gialven = realm('gialven');
    if (gialven) {
      const P = T.petrel_fleet;
      add('zin_mirolon_cat_march', { id: 'zin_mirolon_petrel_fleet', icon: 'sea_charts', title: 'Guide a Fleet Through the Belt', desc: `Gialven's wayfinders take one fleet through the storm belt for ${P.days} days without loss.`,
        allowed: mir, visible: opened('petrel_fleet'), available: `country_exists = ${gialven}\n${gialven} = { NOT = { has_war_with = ROOT } }\nhas_navy_experience > ${P.navy_xp - 1}`, cooldown: P.cooldown,
        effect: list(`navy_experience = -${P.navy_xp}`, `add_timed_idea = { idea = zin_mirolon_petrel_guides days = ${P.days} }`), ai: 'base = 0\nmodifier = {\n\tadd = 3\n\thas_war = yes\n}' });
    }
  }

  // ---------------------------------------------------------------------------------------------- the Hidden Mirolon (15.5)
  {
    const R = T.raise_towns, N = T.herons_night, S = T.smuggle_young, P = T.petition_host;
    const occ = `FROM = {\n\tis_core_of = ROOT\n\tNOT = { is_controlled_by = ROOT }\n}`;
    add('zin_mirolon_cat_hidden', { id: 'zin_mirolon_raise_towns', icon: 'banner_plain', title: 'Raise [FROM.GetName]', desc: 'The lake town rises against its garrison at the Herons\' signal.',
      allowed: mir, visible: opened('hidden'), stateTarget: 'any', target: occ, cost: R.pp, cooldown: R.cooldown, effect: `FROM = { add_resistance = ${R.resistance} add_compliance = ${R.compliance} }`, ai: 'base = 5' });
    add('zin_mirolon_cat_hidden', { id: 'zin_mirolon_herons_night', icon: 'mask_veiled', title: 'The Herons\' Night in [FROM.GetName]', desc: 'The Herons come out of the swamp at night and fall on the garrison while it sleeps.',
      allowed: mir, visible: opened('herons_night'), stateTarget: 'any', target: occ, available: `has_manpower > ${N.manpower - 1}`, cost: N.pp, cooldown: N.cooldown,
      effect: list(`add_manpower = -${N.manpower}`, `FROM = { add_resistance = ${N.resistance} damage_units = { ratio = yes org = ${N.damage} str = ${N.damage} } }`), ai: 'base = 5' });
    add('zin_mirolon_cat_hidden', { id: 'zin_mirolon_smuggle_young', icon: 'courier_pilgrim', title: 'Smuggle Out the Young', desc: 'The young of the occupied towns are taken north through the swamp, to fight again.',
      allowed: mir, visible: opened('hidden'), available: 'zin_mirolon_occupied = yes', cost: S.pp, cooldown: S.cooldown, effect: `add_manpower = ${S.manpower}`, ai: 'base = 5' });
    const host = ev({ id: 14, title: 'The Watch in Exile Asks', desc: 'Mirolon\'s court in exile asks our help: men who will volunteer, or arms for one more company of the Watch.', picture: 'generic_court',
      options: [
        { key: 'a', text: 'Arm a company of the Watch.', ai: 60, effect: `send_equipment = { equipment = zin_arms_equipment amount = ${P.arms} target = ${MIR} }` },
        { key: 'b', text: 'We have nothing to spare.', ai: 40 },
      ] });
    add('zin_mirolon_cat_hidden', { id: 'zin_mirolon_petition_host', icon: 'exile_court', title: 'Petition the Host', desc: 'The court in exile asks the realm that shelters it for arms.',
      allowed: mir, visible: opened('petition_host'), available: 'is_government_in_exile = yes', cost: P.pp, cooldown: P.cooldown,
      effect: 'random_country = {\n\tlimit = { is_hosting_exile = ROOT }\n\tcountry_event = { id = ' + host + ' }\n}', ai: 'base = 5' });
  }

  // ---------------------------------------------------------------------------------------------- missions (15.7)
  {
    const R = T.ready_storm;
    add('zin_dominion_mirolon_watch', { id: 'zin_mirolon_ready_storm', icon: 'fort_wall', title: 'Ready Before the Storm', desc: `The gates must be finished before the storm: passes at ${R.passes} before the year 1754.`,
      allowed: mir, activation: 'always = no', available: `check_variable = { zin_mirolon_passes > ${R.passes - 1} }`, missionDays: 2190, cancel: `date > ${R.date}`,
      effect: list('set_country_flag = zin_mirolon_ready', 'custom_effect_tooltip = zin_mirolon_ready_tt'), ai: 'base = 1' });
    loc.set('zin_mirolon_ready_tt', 'Mirolon will not be caught unready: the Dominion\'s surprise fails.');
    const H = T.hold_stone;
    add('zin_dominion_mirolon_watch', { id: 'zin_mirolon_hold_stone', icon: 'pass_fort', title: 'Hold Every Stone', desc: `For ${H.days} days no pass state may be lost.`,
      allowed: mir, activation: 'always = no', available: 'always = no', isGood: true, missionDays: H.days,
      cancel: 'any_owned_state = {\n\tzin_is_site_mirolon_passes = yes\n\tNOT = { is_controlled_by = ROOT }\n}', timeoutEffect: list('set_country_flag = zin_mirolon_holds', 'custom_effect_tooltip = zin_mirolon_holds_tt'), ai: 'base = 1' });
    loc.set('zin_mirolon_holds_tt', 'The passes held for a year: the Dominion\'s march stalls.');
    const G = T.fill_granaries;
    add('zin_dominion_mirolon_watch', { id: 'zin_mirolon_fill_granaries', icon: 'granary', title: 'Fill the Granaries', desc: 'The siege granaries of Miherta and the passes are filled, a year\'s work.',
      allowed: mir, activation: 'always = no', available: hasPP(G.cost_pp), missionDays: G.days, effect: list(`add_political_power = -${G.cost_pp}`, 'set_country_flag = zin_mirolon_granaries_full', 'custom_effect_tooltip = zin_mirolon_granaries_tt'), ai: 'base = 1' });
    loc.set('zin_mirolon_granaries_tt', 'At war, the pass states and Miherta keep their supply for half a year.');
    const P = T.repay_houses;
    add('zin_dominion_mirolon_watch', { id: 'zin_mirolon_repay_houses', icon: 'ledger_coins', title: 'Repay the Houses', desc: `Parim's bankers want their silver back: ${P.pp} £pol_power  within two years.`,
      allowed: mir, activation: 'always = no', available: hasPP(P.pp), missionDays: P.days, effect: `add_political_power = -${P.pp}`,
      timeoutEffect: list(call('zin_mirolon_add_belief', { value: P.fail_belief }), call('zin_afrit_add_footholds', { value: 1 })), ai: 'base = 1' });
    const S = T.guard_salt;
    add('zin_dominion_mirolon_watch', { id: 'zin_mirolon_guard_salt', icon: 'warship_sail', title: 'Guard the Salt Coast', desc: `A fleet off Halia's coast for ${S.days} days, until the galleys stop coming.`,
      allowed: mir, activation: 'always = no', available: 'always = no', isGood: true, missionDays: S.days,
      timeoutEffect: list('set_global_flag = zin_mirolon_salt_coast_safe', 'custom_effect_tooltip = zin_mirolon_salt_coast_tt'), ai: 'base = 1' });
    loc.set('zin_mirolon_salt_coast_tt', 'The galley raids on Halia end.');
  }

  // ---------------------------------------------------------------------------------------------- the Herons' operations (15.6)
  const op = (id, name, desc, phase, effect, visible) => {
    loc.set(`operation_${id}`, name); loc.set(`operation_${id}_desc`, desc); loc.set(`zin_mirolon_tt_op_${id}`, desc);
    return blk(`operation_${id}`, list(`icon = GFX_zin_op_watch_shadow`, `map_icon = GFX_zin_op_watch_shadow_map`, `name = operation_${id}`, `desc = operation_${id}_desc`, 'priority = 10', 'days = 30', 'network_strength = 20', 'operatives = 1',
      blk('allowed', 'has_dlc = "La Resistance"'), blk('visible', list(`original_tag = ${MIR}`, visible, `FROM = { original_tag = ${PUV} }`)), blk('available', 'always = yes'), blk('requirements', `FROM = { original_tag = ${PUV} }`),
      'risk_chance = 0.1', 'experience = 1', 'risk_modifiers = { operation_risk }', 'outcome_modifiers = { operation_outcome }', 'cost_modifiers = { operation_cost }',
      blk('outcome_potential', `ROOT = { custom_effect_tooltip = zin_mirolon_tt_op_${id} }`), blk('outcome_execute', blk('ROOT', effect)),
      blk('phases', list('zin_ph_in_border = { base = 50 }', 'zin_ph_in_ship = { base = 50 }')), blk('phases', `${phase} = { base = 100 }`), blk('phases', 'zin_ph_out_border = { base = 100 }')));
  };
  const operations = [
    op('zin_mirolon_pierce_veil', 'Pierce the Veil', 'The Herons go south under the storms and come back with the shape of the Dominion\'s musters.', 'zin_ph_res_birds',
      list(call('zin_mirolon_add_proof', { value: 8 }), `${PUV} = { ${call('zin_volgan_add_veil', { value: -10 }).replace(/\n/g, ' ')} }`), 'has_country_flag = zin_mirolon_herons_ops'),
    op('zin_mirolon_count_musters', 'Count the Musters', 'The Herons count every company in the Dominion\'s camps and send the count to every court of the beacon line.', 'zin_ph_strike_scout',
      list(call('zin_mirolon_add_proof', { value: 10 }), call('zin_mirolon_add_belief', { value: 5 })), 'has_country_flag = zin_mirolon_herons_ops'),
  ].join('\n');

  // ---------------------------------------------------------------------------------------------- the restructure (restructure_addendum.md section 7)
  // R1's tower actions, R5's march steps (the free march's compact is the free-march autonomy: the march stands beside the Hall as allies
  // with roads open both ways), R7's price chain and R12's tithe actions. Each opens with its focus (zin_mirolon_open_<id>).
  const X = D.restructure, MOH = tagOf('Mohelin');
  const lum = realm('luminor'), gia = realm('gialven');
  add('zin_mirolon_cat_fire', { id: 'zin_mirolon_pay_keepers', icon: 'coin_chest', title: 'Pay the Tower-Keepers', desc: 'The keepers of every tower are paid in silver for the season, and the towers are kept full.',
    allowed: mir, visible: opened('pay_keepers'), cost: X.pay_keepers.pp, cooldown: X.pay_keepers.cooldown,
    effect: list('zin_mirolon_fire_refresh = yes', call('zin_mirolon_add_belief', { value: X.pay_keepers.belief })), ai: 'base = 2' });
  add('zin_mirolon_cat_fire', { id: 'zin_mirolon_drill_lighting', icon: 'beacon', title: 'Drill the Lighting', desc: 'Every tower lights and darkens in turn on a winter night, so that the keepers know the drill and the north sees the line is kept.',
    allowed: mir, visible: opened('drill_lighting'), available: 'NOT = { has_country_flag = zin_mirolon_fire_testing }', cost: X.drill_lighting.pp, cooldown: X.drill_lighting.cooldown,
    effect: call('zin_mirolon_add_belief', { value: X.drill_lighting.belief }), ai: 'base = 1' });
  add('zin_mirolon_cat_fire', { id: 'zin_mirolon_keep_hill_towers', icon: 'lighthouse', title: 'Keep the Hill Towers Full', desc: 'Miherta\'s and Parim\'s towers are kept burning full through the year.',
    allowed: mir, visible: opened('keep_hill_towers'), cost: X.keep_hill_towers.pp, cooldown: X.keep_hill_towers.cooldown,
    effect: list(call('zin_mirolon_tower_set', { tower: 2, level: 2 }), call('zin_mirolon_tower_set', { tower: 5, level: 2 })), ai: 'base = 1' });
  const marchTags = [lum, gia].filter(Boolean);
  if (marchTags.length) add('zin_mirolon_cat_march', { id: 'zin_mirolon_free_march_compact', icon: 'handshake_oath', title: 'Renew the Free March\'s Compact', desc: 'The free march stands beside the Hall as allies: its roads open to the Watch, the Watch\'s to it, and the Hall\'s guarantee over both.',
    allowed: mir, visible: 'has_country_flag = zin_mirolon_free_march', cost: X.free_march_compact.pp, cooldown: X.free_march_compact.cooldown,
    effect: marchTags.map(t => blk('if', list(blk('limit', `country_exists = ${t}\nNOT = { has_war_with = ${t} }`), `give_guarantee = ${t}`, `${t} = { give_military_access = ROOT }`, `give_military_access = ${t}`))).join('\n'), ai: 'base = 3' });
  add('zin_mirolon_cat_march', { id: 'zin_mirolon_march_council', icon: 'council_table', title: 'Sit the Council of the March', desc: 'The march\'s lords sit with the Hall\'s speakers and settle the year\'s watch between them.',
    allowed: mir, visible: 'has_country_flag = zin_mirolon_free_march', cost: X.march_council.pp, cooldown: X.march_council.cooldown,
    effect: list('zin_warden_council_lake_tool = yes', `add_stability = ${num(X.march_council.stability)}`), ai: 'base = 1' });
  add('zin_mirolon_cat_march', { id: 'zin_mirolon_march_levies', icon: 'levy_muster', title: 'Muster the March Levies', desc: 'The bound march sends its levies to the passes for the season.',
    allowed: mir, visible: opened('march_levies'), cost: X.march_levies.pp, cooldown: X.march_levies.cooldown,
    effect: list(call('zin_mirolon_add_passes', { value: X.march_levies.passes }), 'zin_warden_council_pass_tool = yes'), ai: 'base = 1' });
  add('zin_mirolon_cat_price', { id: 'zin_mirolon_swamp_gifts', icon: 'tribute_chest', title: 'Send Gifts into the Swamp', desc: 'Salt, iron and lamp-tallow go into the Great Swamp by the reed paths. The serpents take them without a word.',
    allowed: mir, visible: opened('swamp_gifts'), available: `country_exists = ${MOH}`, cost: X.swamp_gifts.pp, cooldown: X.swamp_gifts.cooldown,
    effect: list(`${MOH} = { add_opinion_modifier = { target = ROOT modifier = zin_mirolon_opinion_envoy } }`, call('zin_mirolon_add_belief', { value: X.swamp_gifts.belief })), ai: 'base = 1' });
  add('zin_mirolon_cat_price', { id: 'zin_mirolon_serpents_tithe', icon: 'censer', title: 'Pay the Serpents\' Tithe', desc: 'At the first flood the year\'s part of the old price goes into the swamp. The refuge holds while it is paid.',
    allowed: mir, visible: 'has_country_flag = zin_mirolon_old_bargain', available: `country_exists = ${MOH}`, cost: X.serpents_tithe.pp, cooldown: X.serpents_tithe.cooldown,
    effect: list(`add_stability = ${num(X.serpents_tithe.stability)}`, `${MOH} = { add_opinion_modifier = { target = ROOT modifier = zin_mirolon_opinion_envoy } }`, `set_country_flag = { flag = zin_mirolon_tithe_paid days = ${X.serpents_tithe.cooldown} value = 1 }`), ai: 'base = 3' });
  add('zin_mirolon_cat_price', { id: 'zin_mirolon_walk_reed_paths', icon: 'footprints_snow', title: 'Walk the Reed Paths', desc: 'The Herons and the pass companies walk the swamp\'s paths with serpent guides, so that they know them when they are needed.',
    allowed: mir, visible: opened('walk_reed_paths'), cost: X.walk_reed_paths.pp, cooldown: X.walk_reed_paths.cooldown,
    effect: list(`army_experience = ${X.walk_reed_paths.army_xp}`, 'zin_warden_council_lake_tool = yes'), ai: 'base = 1' });
  add('zin_mirolon_cat_price', { id: 'zin_mirolon_watch_swamp_edge', icon: 'scout_lantern', title: 'Watch the Swamp\'s Edge', desc: 'The swamp is closed. Its edge is watched like the passes, post by post.',
    allowed: mir, visible: 'has_country_flag = zin_mirolon_never_swamp', cost: X.watch_swamp_edge.pp, cooldown: X.watch_swamp_edge.cooldown,
    effect: list(call('zin_mirolon_add_passes', { value: X.watch_swamp_edge.passes }), 'zin_warden_council_pass_tool = yes'), ai: 'base = 1' });
  add('zin_mirolon_cat_bent', { id: 'zin_mirolon_hide_tithe_roll', icon: 'scroll_sealed', title: 'Hide a Name from the Tithe-Roll', desc: 'A copy of the tithe-roll goes to the master\'s collectors one name short in every ten.',
    allowed: mir, visible: 'has_country_flag = zin_mirolon_bent_crown', cost: X.hide_tithe_roll.pp, cooldown: X.hide_tithe_roll.cooldown,
    effect: call('zin_mirolon_add_belief', { value: X.hide_tithe_roll.belief }), ai: 'base = 2' });
  add('zin_mirolon_cat_bent', { id: 'zin_mirolon_pay_tithe_in_full', icon: 'grave_host', title: 'Pay the Grave-Tithe in Full', desc: 'The tithe is paid to the last name, and the master\'s collectors leave the lake towns in peace for a year.',
    allowed: mir, visible: 'has_country_flag = zin_mirolon_bent_crown', cost: X.pay_tithe_in_full.pp, cooldown: X.pay_tithe_in_full.cooldown,
    effect: list(`add_stability = ${num(X.pay_tithe_in_full.stability)}`, 'zin_warden_council_lake_tool = yes'), ai: 'base = 2' });
  add('zin_mirolon_cat_bent', { id: 'zin_mirolon_count_bent_lords', icon: 'heir_rolls', title: 'Count the Bent Lords', desc: 'The Hall counts the lords who bent willingly and those who bent because they had to.',
    allowed: mir, visible: list('has_country_flag = zin_mirolon_bent_crown', opened('count_bent_lords')), cost: X.count_bent_lords.pp, cooldown: X.count_bent_lords.cooldown,
    effect: 'zin_warden_council_pass_tool = yes', ai: 'base = 1' });
  add('zin_mirolon_cat_bent', { id: 'zin_mirolon_heron_to_nafeher', icon: 'eye_watchful', title: 'Send a Heron to Nafeher', desc: 'A Heron takes service in the master\'s household and writes home in a cook\'s accounts.',
    allowed: mir, visible: list('has_country_flag = zin_mirolon_bent_crown', opened('heron_to_nafeher')), cost: X.heron_to_nafeher.pp, cooldown: X.heron_to_nafeher.cooldown,
    effect: list(call('zin_mirolon_add_belief', { value: X.heron_to_nafeher.belief }), call('zin_mirolon_add_proof', { value: X.heron_to_nafeher.proof })), ai: 'base = 1' });

  const order = ['zin_dominion_mirolon_watch', 'zin_mirolon_cat_fire', 'zin_mirolon_cat_council', 'zin_mirolon_cat_march', 'zin_mirolon_cat_price', 'zin_mirolon_cat_bent', 'zin_mirolon_cat_hidden'];
  const decisions = order.filter(c => dec[c]).map(c => blk(c, dec[c].map(d => writeDecision(d, loc, sprites)).join('\n'))).join('\n');
  return { categories, decisions, events, operations, ids: Object.values(dec).flat().map(d => d.id) };
}
