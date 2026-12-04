// Elves: the Song of the Woods (docs/specs/04_mechanics/peoples/elves.md). Song grows in the elves' forests and creeps into the neighbours'
// woods; a sung wood may be asked home, and a wood refused twice rises; kin-memory lets houses join; wanderers serve abroad; the kin can
// be called once the Last Crowns begin. Reads, never duplicates, the Magical Lands mechanic (mech_elves.mjs: the Kinship and the Kindred).
import { People, ge, lt, gt, ifb, OR, tip, hidden, callv } from './kit.mjs';

export default function elves({ tagOf = () => null } = {}) {
  const p = new People('elves', { name: 'the elven realms', spec: 'docs/specs/04_mechanics/peoples/elves.md' });
  p.const({ memory_start: 60, song_month: 2, song_spread: 1, sing: 25, ripe: 60, awake: 100, wanderer_months: 36, wanderer_memory: 5, war_memory: -2, burn_memory: -10, join_memory: 10 });
  const memory = p.value({ id: 'memory', name: 'Kin-Memory', icon: 'elven_council', start: 'memory_start', centre: 50,
    desc: 'How near the realm stands to the old bonds of the elven houses. High memory makes the realm steady and patient; low memory makes it restless and alone.',
    mods: { stability_factor: 0.002, drift_defence_factor: 0.004 } });
  const song = p.stateValue({ id: 'song', name: 'The Song of the Woods', icon: 'forest_ancient', flagAt: [60, 100],
    desc: 'The elves have sung to this wood. It knows them: their hosts find food and shelter in it, and strangers lose their way.',
    mods: { local_supplies: 0.003, local_manpower: -0.002 } });
  p.dyn('awake_wood', { name: 'The Wood Is Awake', desc: 'The trees close behind every stranger. Armies that are not elven bleed in this wood.', icon: 'forest_ancient', state: true,
    enable: 'zin_state_has_controller = yes\nCONTROLLER = { NOT = { has_country_flag = zin_folk_elves } }',
    lines: [['attrition_for_controller', 0.1], ['army_speed_factor_for_controller', -0.1]] });
  // start memory by realm (the Magical Forest, Gala and the God Forest stand nearest the old bonds)
  const starts = [['Magical Forest', 80], ['Gala', 90], ['God Forest', 70]].map(([n, v]) => [tagOf(n), v]).filter(([t]) => t);
  if (starts.length) p.startup(...starts.map(([t, v]) => `if = { limit = { original_tag = ${t} } set_variable = { ${memory.var} = ${v} } ${memory.var}_refresh = yes }`));
  // Herrodon and Andos Enda keep their feud (the Magical Lands mechanic): they never join
  const feud = ['Herrodon', 'Andos Enda'].map(tagOf).filter(Boolean);
  p.trigger('feud_pair', feud.length === 2 ? `OR = {\nAND = { ROOT = { original_tag = ${feud[0]} } FROM = { original_tag = ${feud[1]} } }\nAND = { ROOT = { original_tag = ${feud[1]} } FROM = { original_tag = ${feud[0]} } }\n}` : 'always = no');

  p.category({ title: 'The Song of the Woods', icon: 'forest_ancient',
    desc: 'Our kin-memory stands at [?zin_pp_elves_memory|0] of a hundred. The elves do not take land: they sing to it. Every forest we hold grows in song each month of peace, and a deep song creeps on into the woods beyond the border. A foreign wood sung to sixty may be asked home; a wood at a hundred is awake, and a wood refused twice may rise.' });

  // ---- the pulse
  p.pulse('clear_array = zin_pp_elves_woods',
    'every_owned_state = {', 'limit = { has_state_flag = zin_pp_land_forest }', 'PREV = { add_to_array = { zin_pp_elves_woods = PREV } }',
    ifb('PREV = { has_war = no }', callv(song.add, p.c('song_month'))),
    // the spread of a deep song into the neighbours' forests
    ifb(ge(song.var, 50), 'every_neighbor_state = {', 'limit = { has_state_flag = zin_pp_land_forest NOT = { is_owned_by = event_target:zin_pp_self } impassable = no }', callv(song.add, p.c('song_spread')),
      ifb(`${ge(song.var, 100)}\nNOT = { has_dynamic_modifier = { modifier = zin_pp_elves_awake_wood } }`, 'add_dynamic_modifier = { modifier = zin_pp_elves_awake_wood }'), '}'),
    '}',
    // wild forest beside the realm that the song has filled is settled
    'every_owned_state = {', 'limit = { has_state_flag = zin_pp_land_forest }', 'every_neighbor_state = {', `limit = { zin_state_has_owner = no impassable = no has_state_flag = zin_pp_land_forest ${ge(song.var, 60)} }`, 'save_event_target_as = zin_pp_state', 'event_target:zin_pp_self = { zin_pp_settle = yes }', '}', '}',
    // war against elves dims the memory
    ifb('any_enemy_country = { OR = { has_country_flag = zin_folk_elves has_country_flag = zin_folk_sun_elves } }', callv(memory.add, p.c('war_memory'))),
    // a burned grove: an awake wood of ours held by an enemy opens the mission
    ifb('NOT = { has_country_flag = zin_pp_elves_grove_burning }\nany_owned_state = { has_state_flag = zin_pp_elves_song_100 NOT = { is_controlled_by = PREV } }', 'set_country_flag = zin_pp_elves_grove_burning', 'activate_mission = zin_pp_elves_grove_burns'));

  // ---- decisions
  p.decision({ id: 'sing', icon: 'forest_ancient', title: 'Sing the Grove', stateTarget: true, targetArray: 'zin_pp_elves_woods',
    desc: 'The eldest go into the grove and sing to it through the night. By morning the wood knows us better.',
    rootTrigger: 'has_country_flag = zin_folk_elves', target: `FROM = {\nis_owned_by = ROOT\nNOT = { has_state_flag = zin_pp_elves_sung_recently }\n${lt(song.var, 100)}\n}`, cost: 20,
    effect: [tip('zin_pp_elves_sing_tt'), hidden('FROM = {', callv(song.add, p.c('sing')), 'set_state_flag = { flag = zin_pp_elves_sung_recently days = 365 }', '}')].join('\n'),
    ai: 'base = 5\nmodifier = {\nadd = 10\nhas_war = no\n}\nmodifier = {\nadd = 10\nFROM = { any_neighbor_state = { NOT = { is_owned_by = ROOT } has_state_flag = zin_pp_land_forest } }\n}' });
  p.text({ zin_pp_elves_sing_tt: 'The song of [From.GetName] grows by 25; each grove can be sung once a year.' });

  p.decision({ id: 'ask_wood', icon: 'tree_silver', title: 'The Wood Remembers', stateTarget: true, targetArray: 'zin_pp_nbr',
    desc: 'A wood beyond the border has learned our song. Send to its owner and ask that it come home to us, for friendship and the old courtesy.',
    rootTrigger: 'has_country_flag = zin_folk_elves\nhas_war = no',
    target: ['FROM = {', 'has_state_flag = zin_pp_land_forest', 'zin_state_has_owner = yes', ge(song.var, 60), 'NOT = { has_state_flag = zin_pp_elves_asked }', 'OWNER = { zin_pp_fair_target = yes NOT = { has_war_with = ROOT } }', '}'].join('\n'),
    cost: 40,
    effect: [tip('zin_pp_elves_ask_tt'), hidden('FROM = { save_event_target_as = zin_pp_state set_state_flag = { flag = zin_pp_elves_asked days = 730 } }',
      'set_temp_variable = { zin_arg_chance = 25 }',
      `if = { limit = { FROM = { OWNER = { OR = { has_country_flag = zin_folk_elves has_country_flag = zin_folk_sun_elves } ${ge(memory.var, 70)} } } } set_temp_variable = { zin_arg_chance = 90 } }`,
      'else_if = { limit = { FROM = { OWNER = { has_country_flag = zin_folk_men } } } set_temp_variable = { zin_arg_chance = 15 } }',
      'if = { limit = { FROM = { OWNER = { has_opinion = { target = ROOT value > 49 } } } } add_to_temp_variable = { zin_arg_chance = 25 } }',
      'clamp_temp_variable = { var = zin_arg_chance min = 5 max = 95 }', 'zin_pp_cede_ask = yes')].join('\n'),
    ai: 'base = 10\nmodifier = {\nadd = 10\nFROM = { OWNER = { has_opinion = { target = ROOT value > 24 } } }\n}' });
  p.text({ zin_pp_elves_ask_tt: 'The owner of [From.GetName] is asked to let the wood come home to us. Elven kin of long memory say yes; realms of men seldom do; a refusal leaves us a claim, and a wood refused twice may rise.' });
  p.askText = 'Envoys of [zin_pp_asker.GetName] have come to us about the woods of [zin_pp_state.GetName]. They say the trees there have learned their song and wish to come home to them, and they offer friendship and the old courtesies for it. Our foresters say the woods have grown strange of late.';
  p.effect('on_refused', ['# A refused wood remembers the refusal. Scope: the elven asker (event_target:zin_pp_state is the wood).',
    'event_target:zin_pp_state = { if = { limit = { has_state_flag = zin_pp_elves_refused_once } set_state_flag = zin_pp_elves_refused_twice } else = { set_state_flag = zin_pp_elves_refused_once } }'].join('\n'));
  p.effect('on_ceded', '# A wood given home: its song is full. Scope: the elven realm.\nevent_target:zin_pp_state = {\nset_temp_variable = { zin_arg_value = 100 }\nzin_pp_elves_state_add_song = yes\n}');

  p.decision({ id: 'wood_rises', icon: 'forest_ancient', title: 'The Wood Rises', stateTarget: true, targetArray: 'zin_pp_nbr',
    desc: 'The wood has been refused to us twice, and it is awake. It will not wait a third time.',
    rootTrigger: 'has_country_flag = zin_folk_elves\nhas_war = no\nhas_border_war = no',
    target: ['FROM = {', 'has_state_flag = zin_pp_elves_refused_twice', 'has_state_flag = zin_pp_elves_song_100', 'zin_state_has_owner = yes', 'OWNER = { zin_pp_fair_target = yes has_border_war = no }', '}'].join('\n'), cost: 50,
    effect: [tip('zin_pp_elves_rises_tt'), hidden('FROM = {', 'save_event_target_as = zin_pp_state', 'random_neighbor_state = { limit = { is_owned_by = ROOT } save_event_target_as = zin_pp_from }', '}', 'if = { limit = { has_event_target = zin_pp_from } zin_pp_elves_border_war = yes }')].join('\n'),
    ai: 'base = 10' });
  p.text({ zin_pp_elves_rises_tt: 'A border war for [From.GetName] alone, with the awake wood fighting on our side; the wood is ours if we win.' });
  p.borderWar('border_war', { modifier: 0.2, win: p.ev(50), lose: p.ev(51), cancel: p.ev(52) });

  p.decision({ id: 'wanderer', icon: 'ranger_cloak', title: 'Send a Wanderer',
    desc: 'The Refusal forbids the elven realms to serve men, but it has never stopped one elf from walking out of the forest. Let one go and live among them for a while.',
    rootTrigger: 'has_country_flag = zin_folk_elves\nNOT = { has_country_flag = zin_pp_elves_wanderer_out }',
    target: 'FROM = {\nNOT = { tag = ROOT }\nNOT = { has_war_with = ROOT }\nNOT = { has_country_flag = zin_folk_demons }\nNOT = { has_country_flag = zin_folk_the_dead }\nNOT = { has_variable = zin_pp_elves_wanderer_by }\nOR = {\nis_neighbor_of = ROOT\nhas_opinion = { target = ROOT value > 24 }\n}\n}',
    cost: 30,
    effect: [tip('zin_pp_elves_wanderer_tt'), hidden('set_country_flag = zin_pp_elves_wanderer_out', 'save_event_target_as = zin_pp_holder', 'FROM = { save_event_target_as = zin_pp_realm }', callv('zin_pp_elves_tie_wanderer', 100),
      `FROM = { add_timed_idea = { idea = zin_pp_elves_wanderer_guest days = 1095 } add_opinion_modifier = { target = ROOT modifier = zin_pp_elves_wanderer_kind } country_event = { id = ${p.ev(10)} } }`)].join('\n'),
    ai: 'base = 5\nmodifier = {\nadd = 10\nFROM = { is_neighbor_of = ROOT }\n}' });
  p.tie({ id: 'wanderer', name: 'An Elven Wanderer' });
  p.idea('wanderer_guest', { name: 'An Elven Wanderer', desc: 'An elf of the forests lives at our court, teaching what the long-lived know and asking nothing for it.', picture: 'ranger_cloak',
    modifier: { research_speed_factor: 0.05, planning_speed: 0.1 } });
  p.opinion('wanderer_kind', { name: 'A wanderer among us', value: 20, decay: 0.25 });
  p.text({ zin_pp_elves_wanderer_tt: 'An elven wanderer lives at the court of [From.GetName] for three years: it learns faster and plans better, and thinks better of us. When the wanderer comes home our kin-memory rises by 5.' });
  p.onTied({ var: 'zin_pp_elves_wanderer' }, 'subtract_from_variable = { zin_pp_elves_wanderer = 3 }',
    ifb(lt('zin_pp_elves_wanderer', 1), 'var:zin_pp_elves_wanderer_by = {', 'clr_country_flag = zin_pp_elves_wanderer_out', callv(memory.add, p.c('wanderer_memory')), '}', 'clear_variable = zin_pp_elves_wanderer', 'clear_variable = zin_pp_elves_wanderer_by'));

  p.decision({ id: 'join', icon: 'elven_council', title: 'Join Houses',
    desc: 'Two houses that remember the old bonds may become one again: one council, one forest, the smaller house\'s lords seated beside ours.',
    rootTrigger: `has_country_flag = zin_folk_elves\n${ge(memory.var, 70)}\nhas_war = no\nzin_pp_open_course = yes`,
    target: ['FROM = {', 'has_country_flag = zin_folk_elves', 'NOT = { tag = ROOT }', ge(memory.var, 70), 'has_war = no', 'zin_pp_fair_target = yes', 'has_opinion = { target = ROOT value > 49 }',
      'set_temp_variable = { zin_t_s = ROOT.num_of_controlled_states }', 'check_variable = { num_of_controlled_states < zin_t_s }', 'is_subject = no', '}', 'NOT = { zin_pp_elves_feud_pair = yes }'].join('\n'),
    cost: 100,
    effect: [tip('zin_pp_elves_join_tt'), hidden('save_event_target_as = zin_pp_holder', `FROM = { country_event = { id = ${p.ev(11)} } }`)].join('\n'),
    ai: 'base = 10' });
  p.text({ zin_pp_elves_join_tt: '[From.GetName] is asked to join its house to ours. If it agrees, the two realms become one, and our kin-memory rises by 10.' });

  p.decision({ id: 'call_kin', icon: 'elven_bow', title: 'Call the Kin',
    desc: 'The Last Crowns are being fought, and the woods will burn if the elves stand apart. Call every elven house to stand together under one banner.',
    visible: 'has_country_flag = zin_folk_elves', available: `has_global_flag = zin_war_of_last_crowns\n${ge(memory.var, 60)}\nis_in_faction = no`, cost: 75, once: true,
    effect: [tip('zin_pp_elves_kin_tt'), hidden('create_faction = zin_pp_elves_kin_name', 'save_event_target_as = zin_pp_holder',
      `every_country = {\nlimit = {\nhas_country_flag = zin_folk_elves\nNOT = { tag = ROOT }\nis_in_faction = no\n${ge(memory.var, 40)}\n}\ncountry_event = { id = ${p.ev(12)} }\n}`)].join('\n'),
    ai: 'base = 30' });
  p.text({ zin_pp_elves_kin_tt: 'We found a league of the elven houses; every house not bound elsewhere is asked to join.', zin_pp_elves_kin_name: 'The Kin of the Woods' });

  p.decision({ id: 'grove_burns', icon: 'forest_ancient', title: 'The Grove Burns',
    desc: 'An awake grove of ours is in enemy hands, and they are cutting it. Take it back before its song is lost.',
    visible: 'has_country_flag = zin_folk_elves',
    mission: { days: 90, timeout: ['clr_country_flag = zin_pp_elves_grove_burning', 'every_owned_state = {', 'limit = { has_state_flag = zin_pp_elves_song_100 NOT = { is_controlled_by = PREV } }', callv(song.add, -100), '}', callv(memory.add, p.c('burn_memory'))].join('\n') },
    available: 'NOT = { any_owned_state = { has_state_flag = zin_pp_elves_song_100 NOT = { is_controlled_by = PREV } } }', effect: 'clr_country_flag = zin_pp_elves_grove_burning', ai: 'base = 1' });

  // ---- events
  p.event({ id: 10, kind: 'country', picture: 'gala_court', title: 'A Wanderer From the Forests', fired_by: 'zin_pp_elves_wanderer',
    desc: 'An elf of [zin_pp_holder.GetName] walked into our court this week, alone, and asked for a room and a table. The elf says nothing of the Refusal and asks for nothing, but answers whatever our scholars ask, and has been seen walking the walls at night looking at the stars.',
    options: [{ text: 'Give the wanderer the best room in the house.', ai: 1 }] });
  p.event({ id: 11, kind: 'country', picture: 'gala_court', title: 'Two Houses, One Council', fired_by: 'zin_pp_elves_join',
    desc: 'The council of [zin_pp_holder.GetName] has sent to ours with a proposal older than either of our crowns: that our two houses become one again, as they were before the ages divided them. Our lords would sit at their council; our woods would be sung by both.',
    options: [
      { text: 'Let the two houses be one.', ai: `base = 40\nmodifier = {\nadd = 30\n${ge(memory.var, 85)}\n}\nmodifier = {\nadd = -30\nnum_of_controlled_states > 5\n}`, tip: 'Our realm joins [zin_pp_holder.GetName].',
        effect: ['event_target:zin_pp_holder = {', callv(memory.add, p.c('join_memory')), 'annex_country = { target = PREV transfer_troops = yes }', '}'] },
      { text: 'Our house keeps its own council.', ai: 40, effect: ['add_opinion_modifier = { target = event_target:zin_pp_holder modifier = zin_pp_elves_wanderer_kind }'] },
    ] });
  p.event({ id: 12, kind: 'country', picture: 'gala_court', title: 'The Kin Are Called', fired_by: 'zin_pp_elves_call_kin',
    desc: 'Riders of [zin_pp_holder.GetName] have come with green branches: the elven houses are called to stand together while the Last Crowns are fought, as they once stood in the Grand Alliance.',
    options: [
      { text: 'Our house stands with the kin.', ai: `base = 50\nmodifier = {\nadd = 30\n${ge(memory.var, 70)}\n}`, tip: 'We join the Kin of the Woods.', effect: ['event_target:zin_pp_holder = { add_to_faction = PREV }', callv(memory.add, 5)] },
      { text: 'Our house will keep its own woods.', ai: 30, effect: [callv(memory.add, -5)] },
    ] });
  p.event({ id: 50, kind: 'country', picture: 'generic_wilds', title: 'The Wood Came Home', fired_by: 'zin_pp_elves_border_war (won)',
    desc: 'The trees closed around the garrison and the garrison went home. The wood that was refused to us is ours, and its song has never been louder.',
    options: [{ text: 'Sing it to sleep again.', ai: 1, effect: ['event_target:zin_pp_state = {', callv(song.add, 100), '}', callv(memory.add, 5)] }] });
  p.event({ id: 51, kind: 'country', picture: 'generic_wilds', title: 'The Wood Was Held Against Us', fired_by: 'zin_pp_elves_border_war (lost)',
    desc: 'Even an awake wood could not drive them out. They are cutting firebreaks through it now, and its song is thinning.',
    options: [{ text: 'We will remember this wood.', ai: 1, effect: ['event_target:zin_pp_state = {', callv(song.add, -50), '}'] }] });
  p.event({ id: 52, kind: 'country', picture: 'generic_wilds', title: 'The Wood Falls Quiet', fired_by: 'zin_pp_elves_border_war (cancelled)',
    desc: 'The rising of the wood has died down without an end. The trees are still, and both sides have left them.',
    options: [{ text: 'The song will wait.', ai: 1 }] });
  return p;
}
