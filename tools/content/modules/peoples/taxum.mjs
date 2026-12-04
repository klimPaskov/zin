// Taxum, the Quiet School: Readers in Every Court (docs/specs/04_mechanics/peoples/taxum.md). The school places readers as physicians and
// archivists in courts that shelter it; a reader of five years asks for a library (a cession); the school keeps quiet graves on battlefields.
// The shared tree keeps the school's cover. Nothing here says what the dead are to Zol.
import { People, ge, lt, gt, ifb, OR, tip, hidden, callv } from './kit.mjs';

export default function taxum() {
  const p = new People('taxum', { name: 'the Quiet School', spec: 'docs/specs/04_mechanics/peoples/taxum.md' });
  p.const({ reader_years: 5, graves: 25 });
  const reader = p.tie({ id: 'reader', name: 'A Reader of the School' });
  p.idea('reader', { name: 'A Reader at Court', desc: 'A grey scholar of the Quiet School keeps our archives and our ruler\'s health.', picture: 'book_lore', modifier: { research_speed_factor: 0.04, political_power_gain: 0.05 } });
  const graves = p.stateValue({ id: 'graves', name: 'Quiet Graves', icon: 'book_lore', flagAt: [50],
    desc: 'The Quiet School has laid the dead of this land in tidy graves. The living sleep better for it.', mods: { local_manpower: 0.001 } });

  p.category({ title: 'The Quiet School', icon: 'book_lore',
    desc: 'We send readers to the courts that shelter us, as physicians and archivists: their rulers live longer and their archives grow, and we learn what they have forgotten. A reader who has served five years may ask for a library. We keep quiet graves wherever the dead lie thick.' });

  p.onTied(reader, `add_to_variable = { ${reader.var} = 0.0834 }`, 'if = { limit = { has_variable = zin_ruler_vigour } add_to_variable = { zin_ruler_vigour = 0.03 } }');

  p.decision({ id: 'send', icon: 'book_lore', title: 'Send a Reader',
    desc: 'A court at peace with us may take a reader of the school.', rootTrigger: 'has_country_flag = zin_folk_taxum',
    target: 'FROM = {\nNOT = { tag = ROOT }\nNOT = { has_war_with = ROOT }\nhas_opinion = { target = ROOT value > -1 }\nNOT = { has_variable = zin_pp_taxum_reader_by }\nOR = {\nis_neighbor_of = ROOT\nzin_pp_same_land = yes\n}\n}', cost: 20,
    effect: [tip('zin_pp_taxum_send_tt'), hidden('save_event_target_as = zin_pp_holder', 'FROM = { save_event_target_as = zin_pp_realm add_ideas = zin_pp_taxum_reader }', callv(reader.add, 0.01), 'add_tech_bonus = { bonus = 0.25 uses = 1 category = zin_cat_scholarship }')].join('\n'), ai: 'base = 15' });
  p.text({ zin_pp_taxum_send_tt: 'A reader goes to [From.GetName]: it learns faster and its ruler lives longer; we gain a bonus to our next work of scholarship.' });
  p.decision({ id: 'library', icon: 'university_hall', title: 'Ask for a School',
    desc: 'Our reader has served five years. Ask the court for a quiet land to keep a library in.', rootTrigger: 'has_country_flag = zin_folk_taxum',
    target: `FROM = {\n${reader.heldByRoot}\ncheck_variable = { zin_pp_taxum_reader > ${p.constants.reader_years - 0.1} }\nany_owned_state = { is_capital = no any_neighbor_state = { is_owned_by = ROOT } }\nNOT = { has_country_flag = zin_pp_taxum_asked }\n}`, cost: 30,
    effect: [tip('zin_pp_taxum_library_tt'), hidden('FROM = { set_country_flag = { flag = zin_pp_taxum_asked days = 1825 } random_owned_state = { limit = { is_capital = no any_neighbor_state = { is_owned_by = ROOT } } save_event_target_as = zin_pp_state } }', 'set_temp_variable = { zin_arg_chance = 55 }', 'zin_pp_cede_ask = yes')].join('\n'), ai: 'base = 20' });
  p.text({ zin_pp_taxum_library_tt: '[From.GetName] is asked to grant a border land to the school for a library; a refusal leaves us a claim.' });
  p.askText = 'Our reader of the Quiet School has served the court for five years without a fault. The school of [zin_pp_asker.GetName] asks, very politely, for the quiet land of [zin_pp_state.GetName] to keep a library in.';
  p.decision({ id: 'graves', icon: 'grave_field', title: 'Keep the Graves', stateTarget: true, targetArray: 'zin_pp_nbr',
    desc: 'The dead of the last fighting lie unburied beyond the border. Lay them properly.', rootTrigger: 'has_country_flag = zin_folk_taxum',
    target: `FROM = {\n${lt(graves.var, 100)}\nNOT = { has_state_flag = zin_pp_taxum_kept }\n}`, cost: 10,
    effect: [tip('zin_pp_taxum_graves_tt'), hidden('FROM = {', callv(graves.add, p.c('graves')), 'set_state_flag = { flag = zin_pp_taxum_kept days = 180 }', 'if = { limit = { has_variable = zin_pp_dead_blight } set_temp_variable = { zin_arg_value = -15 } zin_pp_dead_state_add_blight = yes }', 'if = { limit = { zin_state_has_owner = yes } OWNER = { add_opinion_modifier = { target = ROOT modifier = zin_pp_taxum_laid } } }', '}')].join('\n'), ai: 'base = 10' });
  p.opinion('laid', { name: 'Laid our dead to rest', value: 15, decay: 0.5 });
  p.text({ zin_pp_taxum_graves_tt: 'The dead of [From.GetName] are laid in quiet graves: its owner thanks us, and any grey blight there thins.' });
  return p;
}
