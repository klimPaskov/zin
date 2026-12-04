// The forms of rule of Aoaz (owner answers 385 and 386, direction D; docs/plans/ideology_redesign/plan.md). Eight ideology groups with ZIN's
// own keys: five common forms every realm can take (crown, council, temple, wild, shadow) and three bound forms only some peoples can
// reach (kinship, warhost, grave). The engine's four vanilla groups are gone; the only vanilla names kept are the AI's four
// temperaments (ai_democratic, ai_fascist, ai_communist, ai_neutral), which hoi4.exe alone knows, so every form borrows one.
// Each form's stances are the engine's ideology types (leader ideologies).
import { cw, yml } from '../lib/core.mjs';

export const FORMS = {
  crown: { name: 'Crown', noun: 'the Crown', desc: 'Rule of a Crown', colour: [178, 132, 46], ai: 'ai_fascist', stances: {
    zin_crown_high: ['High Crown', 'A hereditary crown rules by right and by arms.'],
    zin_crown_court: ['Golden Court', 'A court of gold, favour and sold offices.'],
    zin_crown_warlord: ['Warlordship', 'The strongest captain rules while he stays strongest.'],
    zin_crown_conquest: ['Conquering Host', 'A realm organised for endless expansion.'] } },
  council: { name: 'Council', noun: 'the Council', desc: 'Rule of a Council', colour: [196, 214, 236], ai: 'ai_democratic', stances: {
    zin_council_free: ['Free Council', 'Rule by an elected council of free folk.'],
    zin_council_wardens: ['Warden Host', 'Rule by those sworn to guard the land and its people.'] } },
  temple: { name: 'Temple', noun: 'the Temple', desc: 'Rule in a God\'s Name', colour: [232, 220, 178], ai: 'ai_democratic', stances: {
    zin_temple_sanctuary: ['Sanctuary', 'A peaceful realm of a god that fights only to shelter others.'],
    zin_temple_twelve: ['Temple of the Twelve', 'The priests of the twelve gods rule their lands in the gods\' name.'] } },
  wild: { name: 'Wild', noun: 'the Wild', desc: 'Rule of the Wild', colour: [112, 128, 104], ai: 'ai_neutral', stances: {
    zin_wild_clans: ['Clan Moot', 'Clans meet to settle feuds and choose a war-leader.'],
    zin_wild_seclusion: ['Seclusion', 'A hidden folk that wants only to be left alone.'],
    zin_wild_freeholds: ['Freeholds', 'Independent lords and towns bound by custom.'],
    zin_wild_tribes: ['Tribal Chieftaincy', 'A chieftain rules a warband and its kin.'] } },
  shadow: { name: 'Shadow', noun: 'the Shadow', desc: 'Rule of the Shadow', colour: [92, 40, 96], ai: 'ai_communist', stances: {
    zin_shadow_dread: ['Dread Lordship', 'An ancient dark lord rules by terror and sorcery.'],
    zin_shadow_worship: ['Worship-Cult', 'Power flows from worship, bargains and corruption.'],
    zin_shadow_horde: ['Devouring Horde', 'A host that lives only to consume.'] } },
  kinship: { name: 'Kinship', noun: 'the Kinship', desc: 'Rule of the Eldest', colour: [120, 176, 168], ai: 'ai_neutral', bound: true, stances: {
    zin_kinship_elder: ['Elder Kinship', 'Rule by the eldest and wisest of a deathless kin.'],
    zin_kinship_grove: ['Grove Kinship', 'The oldest trees and the spirits of the grove keep the land.'] } },
  warhost: { name: 'Warhost', noun: 'the Warhost', desc: 'Rule of the War-Band', colour: [156, 62, 40], ai: 'ai_fascist', bound: true, stances: {
    zin_warhost_chief: ['War-Chief\'s Host', 'The war-chief who wins the most battles rules the host.'],
    zin_warhost_raiders: ['Raider Host', 'A host that lives by the raid and shares the plunder.'],
    zin_warhost_sellswords: ['Sellsword Lordship', 'A company of hired swords rules the land that pays it.'] } },
  grave: { name: 'Grave', noun: 'the Grave', desc: 'Rule of the Dead', colour: [58, 70, 64], ai: 'ai_communist', bound: true, stances: {
    zin_grave_dominion: ['Grave Dominion', 'The dead rule the dead.'],
    zin_grave_barrow: ['Barrow Lordship', 'A dead lord holds his hills and the living who serve him.'] } },
};
// Kept for the modules that name the groups by this export.
export const IDEOLOGIES = FORMS;
export const FORM_KEYS = Object.keys(FORMS);
export const COMMON_FORMS = FORM_KEYS.filter(k => !FORMS[k].bound);
export const BOUND_FORMS = FORM_KEYS.filter(k => FORMS[k].bound);
export const stanceIdeology = Object.fromEntries(Object.entries(FORMS).flatMap(([id, d]) => Object.keys(d.stances).map(s => [s, id])));

// The stances of the four old groups, by their new names. Data written before answer 385 (and lanes still in flight) may name the old
// keys; normStance reads them as the new ones, so no old key reaches the game.
export const STANCE_RENAME = {
  zin_light_council: 'zin_council_free', zin_light_wardens: 'zin_council_wardens', zin_light_kinship: 'zin_kinship_elder', zin_light_sanctuary: 'zin_temple_sanctuary',
  zin_dom_crown: 'zin_crown_high', zin_dom_court: 'zin_crown_court', zin_dom_warlord: 'zin_crown_warlord', zin_dom_conquest: 'zin_crown_conquest',
  zin_shadow_grave: 'zin_grave_dominion',
  // The Moot of answer 385 is the Wild of answer 386: data written between the two may name these.
  zin_moot_clans: 'zin_wild_clans', zin_moot_seclusion: 'zin_wild_seclusion', zin_moot_freeholds: 'zin_wild_freeholds', zin_moot_tribes: 'zin_wild_tribes',
};
export const normStance = s => (s == null ? s : STANCE_RENAME[s] ?? s);
// The four retired engine groups. Nothing the builder writes may name them (forms.test.mjs); OLD_GROUP_FORM is the form each meant by
// default, for rekeying the vanilla files the mod keeps (modules/vanilla_removal.mjs). A module that meant Light as the Deliverer's
// public sanctuary names temple itself.
export const OLD_GROUPS = ['democratic', 'fascism', 'communism', 'neutrality'];
export const OLD_GROUP_FORM = { democratic: 'council', fascism: 'crown', communism: 'shadow', neutrality: 'wild' };

// The three kinds of rule the stories test (scripted triggers zin_rules_by_<kind>): by consent, faith or kin; by might; by the dark.
// The Wild stands alone (has_government = wild). Each retired group's meaning is one of these, so a script that tested an old group
// tests the kind (OLD_GROUP_TEST).
export const FORM_KINDS = { consent: ['council', 'temple', 'kinship'], might: ['crown', 'warhost'], dark: ['shadow', 'grave'] };
export const kindTrigger = kind => `zin_rules_by_${kind}`;
export const OLD_GROUP_TEST = { democratic: `${kindTrigger('consent')} = yes`, fascism: `${kindTrigger('might')} = yes`, communism: `${kindTrigger('dark')} = yes`, neutrality: 'has_government = wild' };
// The trigger body that a realm has one of the given forms.
export const anyForm = forms => (forms.length === 1 ? `has_government = ${forms[0]}` : `OR = {\n${forms.map(f => `\thas_government = ${f}`).join('\n')}\n}`);

// Who can reach a bound form: the realm's game people (lib/roster.mjs KIT_PEOPLE, with the peoples that borrow those kits), and any
// realm that starts in the form. Every realm reaches the five common forms.
export const BOUND_REACH = { kinship: ['elves', 'sun_elves', 'ents'], warhost: ['orcs', 'trolls', 'giants'], grave: ['the_dead'] };
export const reachOf = (people, startForm) => [...COMMON_FORMS, ...BOUND_FORMS.filter(f => BOUND_REACH[f].includes(people) || f === startForm)];
// The country flag a realm carries for each bound form it can reach; scripts that change a government test it.
export const reachFlag = form => `zin_reach_${form}`;

// Popular support at the start by ruling form (percent; each row sums to 100). Support that would fall on a form the realm cannot
// reach goes to the ruling form instead (startSupport).
export const START_SUPPORT = {
  crown: { crown: 55, wild: 20, temple: 15, council: 10 },
  council: { council: 55, wild: 20, crown: 15, temple: 10 },
  temple: { temple: 60, council: 15, wild: 15, crown: 10 },
  wild: { wild: 55, crown: 20, council: 15, temple: 10 },
  shadow: { shadow: 60, crown: 25, wild: 15 },
  kinship: { kinship: 60, council: 20, wild: 15, temple: 5 },
  warhost: { warhost: 60, wild: 25, crown: 15 },
  grave: { grave: 100 },
};
export function startSupport(form, reach) {
  const row = START_SUPPORT[form], out = { [form]: 0 };
  for (const [k, v] of Object.entries(row)) { if (reach.includes(k)) out[k] = (out[k] ?? 0) + v; else out[form] += v; }
  return out;
}

const VANILLA_FREE_RULES = { can_create_collaboration_government: false, can_declare_war_on_same_ideology: false, can_force_government: true, can_send_volunteers: true, can_puppet: false, can_lower_tension: true, can_only_justify_war_on_threat_country: true, can_guarantee_other_ideologies: true };
// Engine rules per form. Crown, Council, Wild and Shadow keep the values the old Dominion, Light, Wild and Shadow groups had.
const RULES = {
  crown: { rules: { can_force_government: true, can_send_volunteers: true, can_puppet: true }, can_collaborate: true, war_impact_on_world_tension: 0.75, faction_impact_on_world_tension: 0.6, modifiers: { justify_war_goal_when_in_major_war_time: -0.5 }, ai_ideology_wanted_units_factor: 1.5, ai_give_core_state_control_threshold: 10000 },
  council: { rules: VANILLA_FREE_RULES, can_host_government_in_exile: true, war_impact_on_world_tension: 0.25, faction_impact_on_world_tension: 0.1, modifiers: { generate_wargoal_tension: 1, join_faction_tension: 0.6, guarantee_tension: 0.25 }, faction_modifiers: { faction_trade_opinion_factor: 0.5 }, ai_ideology_wanted_units_factor: 1.1, ai_give_core_state_control_threshold: 0 },
  // A god's realm may carry its faith to another land (no threat needed), but never takes subjects or fights another temple.
  temple: { rules: { ...VANILLA_FREE_RULES, can_only_justify_war_on_threat_country: false }, can_host_government_in_exile: true, war_impact_on_world_tension: 0.4, faction_impact_on_world_tension: 0.2, modifiers: { generate_wargoal_tension: 0.75, join_faction_tension: 0.5, guarantee_tension: 0.25, drift_defence_factor: 0.25 }, ai_ideology_wanted_units_factor: 1.2, ai_give_core_state_control_threshold: 0 },
  wild: { rules: { can_force_government: true, can_puppet: true, can_send_volunteers: false }, war_impact_on_world_tension: 0.25, faction_impact_on_world_tension: 0.1, modifiers: { generate_wargoal_tension: 0.5, join_faction_tension: 0.4, guarantee_tension: 0.4, drift_defence_factor: -0.3 }, ai_ideology_wanted_units_factor: 1.15, ai_give_core_state_control_threshold: 10000 },
  shadow: { rules: { can_force_government: true, can_send_volunteers: true, can_puppet: true, can_declare_war_on_same_ideology: true }, can_collaborate: true, war_impact_on_world_tension: 1.0, faction_impact_on_world_tension: 1.0, modifiers: { justify_war_goal_when_in_major_war_time: -0.8 }, ai_ideology_wanted_units_factor: 1.7, ai_give_core_state_control_threshold: 10000 },
  // The deathless are slow to change and slower to war: no subjects, no volunteers, war only on a threat.
  kinship: { rules: { can_force_government: false, can_send_volunteers: false, can_puppet: false, can_declare_war_on_same_ideology: false, can_only_justify_war_on_threat_country: true, can_guarantee_other_ideologies: true }, can_host_government_in_exile: true, war_impact_on_world_tension: 0.1, faction_impact_on_world_tension: 0.05, modifiers: { generate_wargoal_tension: 1, join_faction_tension: 0.8, drift_defence_factor: 0.5 }, ai_ideology_wanted_units_factor: 1.0, ai_give_core_state_control_threshold: 10000 },
  warhost: { rules: { can_force_government: true, can_send_volunteers: true, can_puppet: true, can_declare_war_on_same_ideology: true }, can_collaborate: true, war_impact_on_world_tension: 0.75, faction_impact_on_world_tension: 0.6, modifiers: { justify_war_goal_when_in_major_war_time: -0.5 }, ai_ideology_wanted_units_factor: 1.6, ai_give_core_state_control_threshold: 10000 },
  grave: { rules: { can_force_government: true, can_send_volunteers: false, can_puppet: true, can_declare_war_on_same_ideology: true }, can_collaborate: true, war_impact_on_world_tension: 1.0, faction_impact_on_world_tension: 1.0, modifiers: { justify_war_goal_when_in_major_war_time: -0.8, drift_defence_factor: 0.5 }, ai_ideology_wanted_units_factor: 1.7, ai_give_core_state_control_threshold: 10000 },
};
const FACTION_NAMES = {
  crown: ['Crown Alliance', 'Pact of Sceptres', 'Oath of Crowns', 'Iron Accord'],
  council: ['League of Free Realms', 'Alliance of the Dawn', 'Covenant of Wardens', 'Concord of Councils'],
  temple: ['Covenant of the Twelve', 'Holy League', 'Pact of Altars', 'Sworn Temples'],
  wild: ['Wild Moot', 'League of Clans', 'Freehold Compact', 'Pact of the Wilds'],
  shadow: ['Pact of Shadow', 'Black Covenant', 'Host of Night', 'Circle of Ash'],
  kinship: ['Elder Concord', 'Circle of the Deathless', 'Accord of Houses', 'Long Covenant'],
  warhost: ['Blood Pact', 'Pact of Spears', 'Red Muster', 'Host of Hosts'],
  grave: ['Pact of the Barrow', 'Silent Host', 'Covenant of Bones', 'League of the Unburied'],
};
export const formIcon = k => `GFX_ideology_${k}_group`;
// The emblem of each form (its texture and the gfx file) is written by modules/form_emblems.mjs; an emblem not drawn yet is declared pending.

export function buildIdeologies(staged) {
  const blocks = {}, loc = {};
  for (const [id, d] of Object.entries(FORMS)) {
    const types = {};
    for (const s of Object.keys(d.stances)) types[s] = {};
    blocks[id] = { types, dynamic_faction_names: FACTION_NAMES[id].map((_, i) => `ZIN_FACTION_${id.toUpperCase()}_${i + 1}`), color: d.colour, ...RULES[id], [d.ai]: true };
    loc[id] = d.name; loc[`${id}_noun`] = d.noun; loc[`${id}_desc`] = d.desc;
    for (const [s, [n, desc]] of Object.entries(d.stances)) { loc[s] = n; loc[`${s}_desc`] = desc; }
    FACTION_NAMES[id].forEach((n, i) => { loc[`ZIN_FACTION_${id.toUpperCase()}_${i + 1}`] = n; });
  }
  staged.text('common/ideologies/00_ideologies.txt', `# Generated by the ZIN content builder (modules/ideologies.mjs): the forms of rule of Aoaz (owner answer 385).\n# Five common forms and three bound forms; each borrows one of the engine's four AI temperaments.\nideologies = {\n${cw(blocks, 1)}}\n`);
  staged.add('localisation/replace/zin_ideologies_l_english.yml', yml(loc));
  // The kinds of rule and the reach of the bound forms, for every script that tests a government or changes one.
  const T = [...Object.entries(FORM_KINDS).map(([kind, forms]) => `# Scope: country. The realm rules by ${kind}: ${forms.join(', ')}.\n${kindTrigger(kind)} = {\n${anyForm(forms).replace(/^/gm, '\t')}\n}`),
    ...BOUND_FORMS.map(f => `# Scope: country. The realm can take the bound form ${f} (its people or its start; set in its history).\nzin_can_reach_${f} = {\n\thas_country_flag = ${reachFlag(f)}\n}`)];
  staged.text('common/scripted_triggers/zin_forms.txt', `# Generated by the ZIN content builder (modules/ideologies.mjs): the kinds of rule of the forms of Aoaz and the reach of the bound forms.\n${T.join('\n')}\n`);
}
