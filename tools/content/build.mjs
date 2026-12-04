// ZIN content builder. Deterministic: the same data always yields the same bytes.
//   node tools/content/build.mjs [stagedDir]     (default: <OS temp>/zin-content-staged, never inside the repository)
// The staged tree is applied to ZIN with tools/content/apply.mts in one atomic transaction. Paths: lib/paths.mjs.
import { existsSync } from 'node:fs';
import { readFile, readdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { Staged, yml } from './lib/core.mjs';
import { ZIN, GAME, stagingDir, provenanceFile } from './lib/paths.mjs';
import { buildPeoples } from './modules/peoples.mjs';
import { loadCountryTable, writeCountryTable, buildCountryPackage } from './modules/countries.mjs';
import { assignMapColours } from './lib/map_colours.mjs';
import { countryTable, loadRoster } from './lib/roster.mjs';
import { checkTags } from './lib/tags.mjs';
import { buildIdeologies } from './modules/ideologies.mjs';
import { buildCharacters } from './modules/characters.mjs';
import { buildRedWake } from './modules/mech_red_wake.mjs';
import { buildUi, buildAoazBar } from './modules/ui.mjs';
import { loadArt, stageArtSources, stageRealmFlags } from './modules/art.mjs';
import { stageLore } from './modules/lore.mjs';
import { buildChronicle } from './modules/chronicle.mjs';
import { PANEL_FLAGS } from './lib/mech_court_gui.mjs';
import { buildNames } from './modules/names.mjs';
import { buildPortraits } from './modules/portraits.mjs';
import { buildUnits3d } from './modules/units3d.mjs';
import { buildLandmarks3d } from './modules/landmarks3d.mjs';
import { buildPresentation } from './modules/presentation.mjs';
import { PEOPLES } from './modules/peoples.mjs';
import { buildVanillaRemoval, writeEngineFiles, writeLocalisation } from './modules/vanilla_removal.mjs';
import { computeBridges, writeBridgeFiles, scanStaged } from './modules/vanilla_bridges.mjs';
import { definitions } from './checks/vanilla_refs.mjs';
import { scriptText } from './lib/clausewitz.mjs';
import { buildSilenced } from './modules/vanilla_silence.mjs';
import { buildCalendar } from './modules/calendar.mjs';
import { buildDefines } from './modules/defines.mjs';
import { buildHighRoads } from './modules/high_roads.mjs';
import { buildFocusTrees, assertConditionSentences } from './modules/focus_compiler.mjs';
import { buildFocusKindsA } from './modules/focus_kinds_a.mjs';
import { buildFocusKindsB } from './modules/focus_kinds_b.mjs';
import { buildFocusKindsC } from './modules/focus_kinds_c.mjs';
import { buildFocusArt } from './modules/focus_art.mjs';
import { buildAssets } from './modules/assets.mjs';
import { buildCultures } from './modules/cultures.mjs';
import { buildDiplomacy } from './modules/diplomacy.mjs';
import { buildTechnologies } from './modules/technologies.mjs';
import { buildWarfare } from './modules/warfare.mjs';
import { buildForces } from './modules/forces.mjs';
import { buildEventsCrown } from './modules/events_crown.mjs';
import { buildEventsWorld } from './modules/events_world.mjs';
import { buildWorldTension } from './modules/world_tension.mjs';
import { buildHistoricalPath } from './modules/historical_path.mjs';
import { buildStoryAi } from './modules/story_ai.mjs';
import { buildBehaviour } from './modules/behaviour.mjs';
import { buildAdditionsContent } from './modules/additions_content.mjs';
import { buildWorldMagic } from './modules/world_magic.mjs';
import { buildSites } from './modules/sites.mjs';
import { buildStateOwner } from './modules/state_owner.mjs';
import { storyWiring, summariseStoryWiring, assertStoryWiring } from './checks/story_wiring.mjs';
import { buildAenor } from './modules/mech_aenor.mjs';
import { buildAenorRework } from './modules/aenor_rework.mjs';
import { buildMantleDisplay } from './modules/ui_mantle.mjs';
import { buildMirolonRework } from './modules/mirolon_rework.mjs';
import { buildAfrit } from './modules/mech_afrit.mjs';
import { buildZol } from './modules/mech_zol.mjs';
import { buildYeldenneGlo } from './modules/mech_yeldenne.mjs';
import { buildEinarJourney } from './modules/mech_einar.mjs';
import { buildWesternCrossing } from './modules/mech_crossing.mjs';
import { buildElves } from './modules/mech_elves.mjs';
import { buildLerendor } from './modules/mech_lerendor.mjs';
import { buildVolgan } from './modules/mech_volgan.mjs';
import { buildPowersUi } from './modules/mech_powers_ui.mjs';
import { stagePanelHeaders } from './modules/zin_panel_art.mjs';
import { buildMechCold } from './modules/mech_cold.mjs';
import { buildMechLongIce } from './modules/mech_long_ice.mjs';
import { buildColdorRework } from './modules/coldor_rework.mjs';
import { buildMechDark } from './modules/mech_dark.mjs';
import { buildMechEast } from './modules/mech_east.mjs';
import { buildNorisRework } from './modules/noris_rework.mjs';
import { buildMechSun } from './modules/mech_sun.mjs';
import { buildHoldings } from './modules/holdings.mjs';
import { buildEventsMechWar } from './modules/events_mech_war.mjs';
import { buildRules } from './modules/rules.mjs';
import { loadPending, resolvePending, writePendingStandIns } from './modules/pending_names.mjs';
import { buildDecisionsRegional } from './modules/decisions_regional.mjs';
import { buildFocusMajorC } from './modules/focus_major_c.mjs';
import { buildSharedBCompanion } from './modules/focus_shared_b.mjs';
import { buildEconomy } from './modules/economy.mjs';
import { buildInstitutions, requiredEnumEntries } from './modules/institutions.mjs';
import { buildTextSweep } from './modules/text_sweep.mjs';
import { runTextScan, writeScanReport, assertTextScan, summariseScan } from './checks/text_scan.mjs';
import { loadInventory } from './modules/ui_inventory.mjs';
import { loadReskin, loadSheets, buildReskin, publishUiData } from './modules/ui_reskin.mjs';
import { runUiChecks, scriptReferences, runDesignChecks, enforced as enforcedUiChecks, baselineDelta, loadBaseline, GATED_FROM } from './checks/ui_checks.mjs';
import { summariseRegistry, auditDrift } from './modules/icon_registry.mjs';
import { checkEngineForms, assertEngineForms } from './checks/engine_forms.mjs';
import { checkStartPowder, assertStartPowder } from './checks/start_powder.mjs';
import { checkUnownedStates, assertUnownedStates, unownedFromHistories, impassableFromHistories } from './checks/unowned_states.mjs';
import { checkEventGuards, assertEventGuards } from './checks/event_guards.mjs';
import { checkFocusTooltips, assertFocusTooltips, checkDecisionTooltips, assertDecisionTooltips } from './checks/focus_tooltips.mjs';
import { checkFocusSubstance, assertFocusSubstance } from './checks/focus_substance.mjs';
import { checkEventOptions, assertEventOptions } from './checks/event_options.mjs';
import { checkFlagSetters, assertFlagSetters, checkFocusRefs, assertFocusRefs } from './checks/flag_setters.mjs';
import { applyDecisionConditions, LOC_FILE as DECISION_CONDITIONS_LOC } from './modules/decision_conditions.mjs';
import { applyPanelCopies, panelCopyProblems } from './lib/ui_layers.mjs';
import { applyValueColours, valueColourProblems } from './lib/value_colours.mjs';
import { checkRetiredNames, assertRetiredNames } from './checks/retired_names.mjs';
import { stageEventRest } from './lib/event_rest.mjs';
import { applyLateCharacters } from './modules/late_characters.mjs';
import { applyPortraitWiring } from './modules/portrait_wiring.mjs';
import { createCollector } from './lib/collect_all.mjs';
// Collect-all mode (ZIN_COLLECT_ALL=1, lib/collect_all.mjs): the late module steps record a failure and go on; the staged tree is never written.
const C = createCollector();
if (C.on) process.on('uncaughtException', e => { C.failures.push({ step: 'outside a wrapped step', message: String(e?.stack ?? e), cascading: C.failures.length > 0 }); console.error(C.report().text); process.exit(1); });

const here = path.dirname(fileURLToPath(import.meta.url));
export { ZIN };
const out = stagingDir(process.argv[2]);

// The country table is the roster of Aoaz (tools/content/data/world/roster.json, read through lib/roster.mjs).
const countries = countryTable();
// The tag check (A-27, lib/tags.mjs): real tags, none vanilla, none twice, and the total with the dynamic tags below the crash limit.
const tagCheck = checkTags(countries.map(c => ({ tag: c.tag, name: c.name, former: c.formerLabels })), { dynamic: loadRoster().dynamicTags });
if (tagCheck.errors.length) throw new Error(`The tag check failed:\n  ${tagCheck.errors.map(e => e.message).join('\n  ')}`);
const { labels } = JSON.parse(await readFile(path.join(here, 'data/labels.json'), 'utf8'));
const staged = new Staged();

// The owner-editable country table drives peoples, ideologies and (via the politics step) ruling parties.
const table = await loadCountryTable(countries, `${ZIN}/docs/design/countries.csv`);
// The map colour of each realm: its banner, separated from its land neighbours and from every other realm (lib/map_colours.mjs).
const mapColours = assignMapColours(countries, { zin: ZIN });
const assignment = new Map([...table].map(([tag, t]) => [tag, t.people]));
writeCountryTable(staged, countries, table);
const lore = await stageLore(staged, ZIN);
buildIdeologies(staged);
// The emblems of the eight forms (modules/form_emblems.mjs): the reskin's four and the four drawn for the forms; one not drawn yet is declared pending.
{ const e = await (await import('./modules/form_emblems.mjs')).buildFormEmblems(staged); console.error(`form emblems: ${e.forms - e.pending.length} of ${e.forms}${e.pending.length ? `, pending art: ${e.pending.join(', ')}` : ''}`); }
// Every picture is image-generated; the build only slices and converts it (modules/art.mjs).
const art = await loadArt(countries);
await stageArtSources(staged, art);
const presentation = await buildPresentation(staged);
// Interface reskin (docs/design/stage2/ui_infrastructure.md): after presentation, which owns the loading chrome, the logo and the
// bookmark art. It builds only what an accepted raw sheet covers; every other row stays pending and the build does not fail.
const uiInventory = loadInventory(), uiReskin = loadReskin(), uiSheets = loadSheets();
const provenance = existsSync(provenanceFile()) ? (await readFile(provenanceFile(), 'utf8')).split('\n').filter(Boolean).map(l => JSON.parse(l)) : [];
const ui = await buildReskin(staged, { inventory: uiInventory, reskin: uiReskin, sheets: uiSheets, provenance });
publishUiData(staged, { reskin: uiReskin, sheets: uiSheets });
// Event, news, pause-menu, options and Gathering Dark windows (UI overhaul lane W5): own sprites and the .gui overrides of those windows.
const uiDialogs = await (await import('./modules/ui_dialogs.mjs')).buildDialogs(staged, { sheets: uiSheets, provenance });
// Frontend (UI lane W6, modules/frontend.mjs and modules/ui_frontend.mjs): the menu and difficulty text, the main-menu and country-selection layouts.
const frontendMod = await import('./modules/frontend.mjs');
const frontendText = await frontendMod.buildFrontendText(staged);
const uiFrontend = await (await import('./modules/ui_frontend.mjs')).buildUiFrontend(staged, { sheets: uiSheets, provenance });
// Politics, diplomacy, decisions, the peace conference and the diplomatic popup (UI overhaul lane W2): own Chancery sprites, the .gui
// sprite swaps of those windows, and the realm's roots and sign in the politics view.
const uiChancery = await (await import('./modules/ui_chancery.mjs')).buildChancery(staged, { countries, sheets: uiSheets, provenance });
// UI lane W4: the intelligence windows draw the Chancery sprites above (modules/ui_military.mjs).
const uiMilitary = await (await import('./modules/ui_military.mjs')).buildMilitaryUi(staged);
void uiChancery;
const peopleStartup = await buildPeoples(staged, countries, assignment, art);
// Cultures, faiths and the per-state culture data (docs/design/stage2/cultures.md): after buildPeoples, whose on_startup block it joins.
const cultures = await buildCultures(staged, { countries });
const pools = buildNames(staged, countries, labels);
buildPortraits(staged, countries, assignment, art);
// 3D land units from the kit's 3D pipeline job roots, one infantry entity per people (modules/units3d.mjs).
const units3d = await buildUnits3d(staged, ZIN, Object.keys(PEOPLES));
// The Castle of Yeldenne, the Golden Court of Parim and the galley of Aenor: model files, entities, buildings and sites resolved from the written map (modules/landmarks3d.mjs).
const landmarks3d = await buildLandmarks3d(staged, ZIN);

// Stage 2 slices. They run before vanilla removal, whose reference scan (C3) must see every file they stage.
// Order: diplomacy first (it owns common/technology_sharing); technologies after it (their sharing sync effect adds members
// to the diplomacy groups); warfare after buildNames (it draws names from the pools), before economy (script_enums.txt and the
// tokens file list the archetypes staged under common/units/equipment); economy; institutions last (it needs the name pools).
const diplomacy = await buildDiplomacy(staged, { countries });
const externalSharing = diplomacy.definitions.sharing.map(id => ({ id, template: `zin_faction_${id.replace(/^zin_research_/, '')}` }));
const technologies = await buildTechnologies(staged, { countries, assignment, externalSharing });
const warfare = await buildWarfare(staged, { countries, pools });
// Starting forces, AI templates and designs, generic AI strategies, designer pieces (docs/design/stage2/forces.md): after warfare (names) and technologies (start packages).
const forces = await buildForces(staged, { countries, assignment, table });
// The graded levy of the realms with no standing division (modules/graded_levy.mjs): after forces, which names them and their Levy Band.
const gradedLevy = await (await import('./modules/graded_levy.mjs')).buildGradedLevy(staged, { levy: forces.levy });
// A host beyond its means and the hired companies (modules/host_crisis.mjs): after forces, which measures the hosts and places the companies.
const hostCrisis = await (await import('./modules/host_crisis.mjs')).buildHostCrisis(staged, { hosts: forces.hosts, hired: forces.hired });
// The spirits of the levy bases and overlays, the sworn orders' refusal, the Oath of Peace and the contingents (modules/forces_spirits.mjs).
const forcesSpirits = await (await import('./modules/forces_spirits.mjs')).buildForcesSpirits(staged, { realms: forces.realms });
// Natural names for the states, victory points and strategic regions the map tool left with formula names (modules/world_names.mjs):
// after warfare, the last user of the shared name registry, so no earlier module's names move.
const worldNames = await (await import('./modules/world_names.mjs')).buildWorldNames(staged);
// script_enums.txt and the tokens file list the archetypes and types warfare staged; every equipment type the workshops of the
// institutions slice name must be among them (otherwise a workshop bonus is silently ignored).
const economy = await buildEconomy(staged, { countries });
{
  const listed = new Set(staged.files.get('common/script_enums.txt').toString('utf8').split('\n').map(l => l.replace(/#.*/, '').trim()));
  const missing = (await requiredEnumEntries()).filter(k => !listed.has(k));
  if (missing.length) throw new Error(`The institutions workshops name equipment that warfare does not define: ${missing.join(', ')}`);
}
const institutions = await buildInstitutions(staged, { countries, table, pools });
// The mechanic slices (docs/design/stage2/integration_r3.md): after institutions (the staged technology tags, flags and name pools),
// before the crown and world events that call their effects, and before vanilla removal and the focus compiler, whose reference scans (C3)
// must see every name they define. Order inside: the court first (Aenor, Afrit, Zol own the names the others read), the journey (Glo before
// Einar, whose hall rules call Glo; the crossing reads Einar's hosts), the powers (the UI reads the three kits, so it runs last of them),
// then the four regions.
// The rests of repeatable events (lib/event_rest.mjs): the constants the mechanic slices below read.
const eventRest = stageEventRest(staged);
void eventRest;
const mechAenor = await buildAenor(staged, { countries });
// Aenor's tree rework (docs/plans/aenor_rework/plan.md): the Crown's Hand, after the court module whose camps and fall category it reads.
const aenorRework = await buildAenorRework(staged);
// The Mantle of Aen's display (ui-d): the scripted GUI the rework's Mantle category names (data/aenor_rework.json mantle.display_gui).
const mantleDisplay = await buildMantleDisplay(staged);
void mantleDisplay;
const mechAfrit = await buildAfrit(staged, { countries, table });
const mechZol = await buildZol(staged, { countries });
const mechGlo = await buildYeldenneGlo(staged, { countries });
// No Host of Einar flag: the journey would recolour Selen's flag in code, which is new art, and the cosmetic tag that would show it is not
// shipped yet; the flag is listed in docs/plans/zin-art/pending_from_integration.md.
const mechEinar = await buildEinarJourney(staged, { countries, einar: { hostFlag: false } });
// The watch on Einar (K131, einar_watch.md): sight, the journey window and intervention; the journey's pulse and moves call into it.
const einarWatch = await (await import('./modules/mech_einar_watch.mjs')).buildEinarWatch(staged, { countries });
console.error(`einar watch: ${JSON.stringify(einarWatch.counts)}`);
// The Company of the heir (K133 addendum, C1): the companions who walk with him; the watch and the journey call into it.
const einarCompany = await (await import('./modules/mech_einar_company.mjs')).buildEinarCompany(staged);
console.error(`einar company: ${einarCompany.effects.length} effects`);
// The hunters on Einar's road (K138, K139): after the naming, a move may bring one of four kinds of hunters; the watch's move calls in.
await (await import('./modules/mech_einar_hunt.mjs')).buildEinarHunt(staged);
// Einar's uniting, the Oak Oath (T5 of Aenor's fall): the moot at the Oath-Oak, the sword, the union; the Return schedules it.
await (await import('./modules/mech_einar_moot.mjs')).buildEinarMoot(staged, { countries });
// The Stranger's Road (K133, C6): the watch's map window; it reads the watch's categories and the accepted road pictures (art/source/ui/road).
await (await import('./modules/mech_einar_watch_gui.mjs')).buildEinarWatchGui(staged, { data: JSON.parse((await import('node:fs')).readFileSync(new URL('./data/mech_watch.json', import.meta.url), 'utf8')) });
// The Host and Navy overviews' empty-list notices, shown by scripted GUIs only for a realm without divisions or ships (interface lane D).
await (await import('./modules/ui_empty_lists.mjs')).buildEmptyLists(staged);
const mechWest = await buildWesternCrossing(staged, { countries });
// The four wars of the first day (owner answer 26; 01_start_situation.md): declared at the start; the crossing's war-king peace ends the Grey Ford.
const firstWars = await (await import('./modules/first_wars.mjs')).buildFirstWars(staged, { countries });
console.error(`first wars: ${firstWars.wars.length} wars, ${firstWars.events.length} events`);
const powersElves = await buildElves(staged, { countries, table });
const powersLeren = await buildLerendor(staged, { countries, table });
const powersVolgan = await buildVolgan(staged, { countries });
// Mirolon's tree rework (modules/mirolon_rework.mjs): the Long Fire, the Warden's Council and the rework's decisions, beside the Volgan mechanic.
const mirolonRework = await buildMirolonRework(staged);
await buildPowersUi(staged, { countries });
await stagePanelHeaders(staged);   // the header pictures of the ZIN panels (UI lane W7)
const mechCold = await buildMechCold(staged, { countries });
// Coldor's holds and the Long Ice crossings (owner decisions K113 and K115, docs/specs/04_mechanics/cold_lands.md sections 10 and 11).
const mechLongIce = await buildMechLongIce(staged, { countries });
// Coldor's tree rework (modules/coldor_rework.mjs): the Frost-Hall, the Relighting and the rework's decisions, beside the Cold Lands and the holds.
const coldorRework = await buildColdorRework(staged);
const mechDark = await buildMechDark(staged, { countries, assignment });
const mechEast = await buildMechEast(staged, { countries });
// Noris's tree rework (modules/noris_rework.mjs): the Gourd and the Lance, the Oath of the Wells, the Under-Channels and the rework's decisions, beside the East.
const norisRework = await buildNorisRework(staged);
const mechSun = await buildMechSun(staged, { countries, assignment });
// The overseas holdings of K101: ports, claims and the tree touchpoints' zin_holding_reinforce (before the focus compiler, which reads it).
const holdings = await buildHoldings(staged, { countries });
// Every state's main province (its highest victory-point province), set once at the start: a focus reward builds its one supply node
// there (modules/state_main_province.mjs; the lead, 28 November 2026).
const stateMainProvince = (await import('./modules/state_main_province.mjs')).buildStateMainProvince(staged);
console.error(`state main provinces: ${stateMainProvince.states} states`);
// The war-side story events the mechanic slices fire (Zol and Kusven, Volgan, Lerendor, Lorien's ride): after the slices whose effects they call.
const warEvents = await buildEventsMechWar(staged, { countries });
// The deep past (owner decision K64, docs/specs/04_mechanics/deep_past.md): the six fallen realms' loops, relics, restorations and events;
// zin_story_tick calls its monthly block (storyBlocks 'deep' below).
const deepPast = await (await import('./modules/deep_past.mjs')).buildDeepPast(staged, { countries });
void deepPast;
// Achievement icons (lane I11, modules/achievement_art.mjs): the processed completed, grey and not-eligible DDS of each deep-past achievement.
const achievementArt = await (await import('./modules/achievement_art.mjs')).applyAchievementArt(staged, { warn: msg => console.error(`achievement art: ${msg}`) });
console.error(`achievement art: ${achievementArt.staged} of 27 achievement DDS staged`);
// The achievements of Aoaz (owner answer 230; modules/achievements.mjs, docs/achievements.md): one registry under unique_id zin_aoaz, the
// deep past's nine merged in unchanged. Their conditions are checked against the finished tree after the decision conditions below.
const achievementsMod = await import('./modules/achievements.mjs');
const achievements = await achievementsMod.buildAchievements(staged, { countries });
console.error(`achievements: ${achievements.ids.length + achievements.deepIds.length} in the registry (${Object.entries(achievements.byTier).map(([t, n]) => `${n} ${t}`).join(', ')})`);
// The Red Wake (K107, modules/mech_red_wake.mjs): its commander traits must be staged before the courts that carry them.
const redWake = await buildRedWake(staged, { countries });
console.error(`red wake: ${JSON.stringify(redWake.counts)}`);
// The courts of the realms (data/world/characters): after the mechanic slices, whose own characters they leave to them.
const characters = await buildCharacters(staged, { countries });
// The country package (tags, country files, histories, names, the bookmark) and the realms' flags: after the courts (recruits), the
// diplomacy slice (the start leagues) and the technologies (start packages).
// The histories recruit the courts and the chiefs of the Council of Captains (institutions): the game recruits a character only in history.
const recruits = new Map([...characters.recruits].map(([t, ids]) => [t, [...ids]]));
for (const [t, ids] of institutions.recruits) recruits.set(t, [...(recruits.get(t) ?? []), ...ids]);
// Realm life (G1 to G9) and the start variety (V1 to V13) of docs/design/alternate_history.md: the named heirs are recruited in the
// histories after the courts (the first recruited leader rules), and zin_story_tick calls the realm pulse (storyBlocks 'realm' below).
// The peoples' systems are gated (lead, 28 November 2026): off unless ZIN_PEOPLES=1, until their AI weights pass the probability audit and the owner
// has seen them. Off, nothing of them is staged: no module files, no pulse line in realm life's batch, no story block.
const peoplesOn = process.env.ZIN_PEOPLES === '1';
const realmLife = await (await import('./modules/realm_life.mjs')).buildRealmLife(staged, { countries, skipped: characters.skipped, peoples: peoplesOn });
for (const [t, ids] of realmLife.heirRecruits) recruits.set(t, [...(recruits.get(t) ?? []), ...ids]);
const startVariety = await (await import('./modules/start_variety.mjs')).buildStartVariety(staged, { countries });
// The peoples' systems (docs/specs/04_mechanics/peoples/; owner answers 273 to 275, 284): every realm's folk flag, the land kind of every state,
// and each built people's values, decisions, missions and events. Realm life's weekly batch calls zin_pp_pulse; story block 'peoples' below.
if (peoplesOn) {
  const peoplesSystems = await (await import('./modules/peoples_systems.mjs')).buildPeoplesSystems(staged, { countries });
  console.error(`peoples' systems: ${peoplesSystems.built.length} built, ${peoplesSystems.waiting.length} waiting, ${JSON.stringify(peoplesSystems.counts)}`);
} else console.error("peoples' systems: off (ZIN_PEOPLES=1 turns them on)");
void startVariety;
const countryPackage = buildCountryPackage(staged, { countries, table, recruits, variants: forces.variants, factions: diplomacy.factions, firstWarHistory: firstWars.history, starts: JSON.parse(staged.files.get('docs/design/technology/start_packages.json').toString('utf8')), cultures: cultures.model.world.cultures, mapColours });
const flags = await stageRealmFlags(staged, countries);
// The per-form flags not drawn yet (owner answer 402): the realm flies its start flag, each listed as pending in docs/design/form_flags_pending.csv.
{ const f = (await import('./modules/form_flags.mjs')).writeFormFlagsPending(staged, countries, table, { root: ZIN }); console.error(`form flags: ${f.pending} pending on the start flag (${Object.entries(f.byForm).map(([k, n]) => `${k} ${n}`).join(', ')}; ${f.noStartFlag} with no start flag either)`); }
// The foundation's game rules and their wrapper triggers (05_defines_and_rules.md section 2): after the slices whose own rule files
// (Lerendor, the West, Einar) the generated branch triggers read.
const rules = await buildRules(staged);
// The world story events (docs/design/stage2/events_world.md): the Einar narrative, the War of the Last Crowns and the lore events.
const world = await buildEventsWorld(staged, { countries });
// The crown events (docs/design/stage2/events_crown.md): after presentation (picture keys), before vanilla removal and the text sweep. It owns
// common/scripted_effects/zin_story.txt, whose zin_story_tick calls the runner block of every story namespace (convention C6).
// The world tick of world_tension.mjs calls zin_story_tick (step 9), so the crown module writes no every-country on_monthly scheduler.
const crown = await buildEventsCrown(staged, { countries, storyBlocks: ['reign', 'lastwar', 'ending', 'lore', 'realm', 'deep', ...(peoplesOn ? ['peoples'] : [])], scheduler: false });
// The story framework (docs/design/alternate_history.md): the Gathering Dark, the War of the Last Crowns, the endings and the world tick
// (world_tension.mjs), then the checkpoints, the measure and the roles (historical_path.mjs). After the mechanic slices, the rules and the
// world and crown events, whose flags, triggers and effects they read and call.
// The story AI (strategy plans, the tier rules, the paced MTTH, the interface refresh of the tick's step 10) and the world layer of magic
// (potent magic, the interventions, dragons, the Wall, the storms, the weekly magic tick): before the world tension module, whose tick calls
// zin_ui_refresh once it is staged.
// The Aoaz bar (modules/ui.mjs, UI lane W1) comes first: the story module's monthly interface refresh calls zin_aoaz_bar_refresh once staged.
// The Chronicle of Aoaz (modules/chronicle.mjs, UI lane W9) comes before the bar, whose age opens it once zin_chr_toggle is staged.
const chronicle = await buildChronicle(staged, { provenance, panelFlags: PANEL_FLAGS });
console.error(`Chronicle: ${JSON.stringify(chronicle)}`);
const aoazBar = await buildAoazBar(staged, { provenance });
const storyAi = await buildStoryAi(staged, { countries });
const behaviour = await buildBehaviour(staged, { countries });
// The text of the creature kinds and, through lib/roster.mjs, the content a roster addition carries when it becomes a realm (wave W5).
const additionsContent = buildAdditionsContent(staged);
// The key sites (modules/sites.mjs, decision E7): every zin_is_site_* and zin_is_region_* trigger from the resolved snapshot.
const sites = await buildSites(staged);
console.error(`Sites: ${JSON.stringify(sites)}`);
// The owner tests that need no owner scope (modules/state_owner.mjs): zin_state_has_owner and zin_state_has_controller from the histories.
const stateOwner = await buildStateOwner(staged);
console.error(`State owner tests: ${stateOwner.wild} wild states`);
const worldMagic = await buildWorldMagic(staged, { countries });
const worldTension = await buildWorldTension(staged, { countries });
const historicalPath = await buildHistoricalPath(staged, { countries });
// The narrative events the mechanic slices fire and no module wrote (events_mech.mjs, SL-28): after every other event module, whose
// ids it must not take again.
const mechEvents = await (await import('./modules/events_mech.mjs')).buildEventsMech(staged, { countries });
void mechEvents;
// The super events of K52 (docs/specs/06_events/06_super_events.md): the window, pictures, songs and texts here; the calls into the moments are
// hooked over the finished tree below (hookSuperEvents), after every module that sets a hook flag has staged its files.
const superEventsModule = await import('./modules/super_events.mjs');
const superEvents = await superEventsModule.buildSuperEvents(staged);
// ZIN's music station "Songs of Aoaz" (docs/music_station.md): the songs, their weights by game state, the faceplate and the album art.
const musicStation = await (await import('./modules/music_station.mjs')).buildMusicStation(staged);
console.error(`music station: ${musicStation.songs} songs ${JSON.stringify(musicStation.groups)}`);
// Buldor's company books (regional decisions) come after the compiler; the focus companions (dynamic modifiers of Noris and Stabilo,
// Triton's opinion modifiers) write what the compiler cannot, so they run before it.
const focusMajorC = await buildFocusMajorC(staged);
const focusSharedB = await buildSharedBCompanion(staged);

// Startup: apply each country's people once, when a campaign begins.
const uiStartup = buildUi(staged, art);
// ZIN's own fonts (K130, K136; modules/ui_fonts.mjs): each generated face's glyph table at its vanilla path, its atlas under a ZIN name, so the
// vanilla font definitions draw ZIN's glyphs and no .gfx file redefines a font.
{
  const fonts = (await import('./modules/ui_fonts.mjs')).buildFonts(staged);
  console.error(`fonts: ${fonts.faces} faces, ${fonts.files} files`);
}
staged.text('common/on_actions/zin_startup.txt', `# Generated by the ZIN content builder.\non_actions = {\n\ton_startup = {\n\t\teffect = {\n${peopleStartup}\n${cultures.startup}\n${uiStartup}\n\t\t}\n\t}\n}\n`);

// Vanilla removal (stage 1): replace_path lines, ZIN replacements, interim stubs, overrides, engine hooks, and the
// bridges check C3 asks for. It runs last because the reference scan reads everything staged above.
// The generated councillors serve only the courts that have no named advisors.
const vr = await buildVanillaRemoval(staged, { zin: ZIN, countries, councilCountries: countries.filter(c => !characters.withAdvisors.has(c.tag)) });
const silenced = await buildSilenced(staged);
const calendar = await buildCalendar(staged, { countries });
const defines = await buildDefines(staged, { countries });
// High Roads (K100, modules/high_roads.mjs): the unseen entity, the graphics defines and the road textures; the train database is warfare's.
const highRoads = await buildHighRoads(staged);
// Map textures derived from the map files (K130; data/map_derived.json): the minimap, the fog and sea-sparkle map, and the colour grade
// boxes on Aoaz's regions instead of Earth's. They read the map files of the checkout, so they follow every map write.
const minimap = await (await import('./modules/ui_minimap.mjs')).buildMinimap(staged);
// The landscape strips of the province and state view (K130; data/ui/terrain_strips.json), cut from one generated sheet.
const terrainStrips = await (await import('./modules/ui_terrain_strips.mjs')).buildTerrainStrips(staged);
console.error(`terrain strips: ${terrainStrips.strips.length} pictures from ${terrainStrips.sheet}`);
// The K156 top bar (data/ui/topbar_k156.json): the bar, its carved end, the window buttons and the divider, cut from four generated sheets.
const topbar = await (await import('./modules/ui_topbar.mjs')).buildTopbar(staged);
console.error(`top bar: ${topbar.textures.length} textures`);
// The event window, layout C (K156): its carved body (modules/ui_event_window.mjs); the layout is modules/ui_dialogs.mjs EVENT_WINDOW.
const eventWindow = await (await import('./modules/ui_event_window.mjs')).buildEventWindow(staged);
console.error(`event window: ${eventWindow.textures.length} texture, ${eventWindow.sprites.join(', ')}`);
// The ZIN window kit (data/ui/kit.json; docs/plans/interface_r3/kit.md): the pieces every window is built from; a piece not drawn yet points at its stand-in texture.
const kit = await (await import('./modules/ui_kit.mjs')).buildKit(staged);
console.error(`window kit: ${kit.shipped.length} pieces cut from their art, ${kit.standin.length} on stand-ins (${kit.standin.join(', ') || 'none'})`);
// The error mascot (owner answer 233): ZIN's own GFX_dog, the goblin scribe above the debug error count; GFX_default stays the game's.
{ const m = await (await import('./modules/ui_error_mascot.mjs')).buildErrorMascot(staged); console.error(`error mascot: ${m.sprite} on ${m.texture}`); }
// The kit pieces the economy windows draw at sizes of their own (an icon takes no size): copies of the kit's definitions with those sizes.
{ const eg = (await import('./modules/ui_layout.mjs')).buildEconomyGfx(staged); console.error(`economy windows: ${eg.sprites} sized kit sprites`); }
// The solid plates the windows name (GFX_zin_plate_<w>x<h>): one texture and one sprite per size, cut from the kit frame's sheet at one scale.
{ const pl = await (await import('./modules/ui_plates.mjs')).buildPlates(staged); console.error(`solid plates: ${pl.plates}`); }
// The seal of an empty sub-doctrine slot on the doctrine window's track cards (the chosen subdoctrine's medallion covers it).
{ const ds = await (await import('./modules/ui_doctrine_slot.mjs')).buildDoctrineSlot(staged); console.error(`doctrine slot: ${ds.sprites} sprite from ${ds.source}`); }
const fow = (await import('./modules/map_fow.mjs')).buildFow(staged);
const posteffect = (await import('./modules/posteffect_volumes.mjs')).buildPosteffectVolumes(staged);
console.error(`map derived: ${minimap.file} ${minimap.size.join(' x ')}, ${fow.file} ${fow.width} x ${fow.height} with ${fow.mips} mips, ${posteffect.boxes} colour boxes on ${posteffect.regions} regions`);
// The map's look (K201, data/map_look.json): ground tiles, grade tables named in the volumes just staged, the night side, the
// demilitarized outline. Off until the game has shown the active look (map_look.json `enabled`).
{ const look = await (await import('./modules/map_look.mjs')).buildMapLook(staged); console.error(look.enabled ? `map look ${look.look}: ${look.tiles} ground tiles, grades ${look.tables.join(', ')}, night ${look.night ? 'patched' : 'as the game'}, ${look.defines.length} defines` : `map look: off (data/map_look.json)`); }
const ENGINE_FILES = ['common/scripted_triggers/00_zin_engine_hooks.txt', 'common/scripted_effects/00_zin_engine.txt', 'common/dynamic_modifiers/zin_dynamic_modifiers.txt'];
writeEngineFiles(staged, vr.engine, { triggers: [], effects: [], dynamicModifiers: [] });
const bridges = await computeBridges(vr.disp, staged, { deferZin: true });
for (const f of ENGINE_FILES) staged.files.delete(f);
writeEngineFiles(staged, vr.engine, bridges);
await writeBridgeFiles(staged, bridges, vr.loc);
writeLocalisation(staged, vr.loc);
// Text sweep (docs/design/stage2/text_sweep.md): after every module has staged its text, so it leaves alone any key another module wrote.
const textSweep = await C.step('textSweep', async () => buildTextSweep(staged));
const rescan = await C.step('rescan', async () => scanStaged(vr.disp, staged));
await C.step('duplicate definitions', async () => {
  // No scripted definition may exist twice in the ZIN files (two slices writing the same id).
  const twice = [];
  for (const [cat, names] of definitions(rescan.loaded.filter(f => f.source === 'mod'))) if (!['constant', 'opinion_modifier'].includes(cat)) for (const [name, fl] of names) if (new Set(fl).size > 1) twice.push(`${cat} ${name} (${[...new Set(fl)].join(', ')})`);
  if (twice.length) throw new Error(`Defined in more than one ZIN file:\n  ${twice.join('\n  ')}`);
});
await C.step('C3 bridged names', async () => {
  // Every name a kept vanilla file uses is bridged; the ZIN names are held to the final pass below (a mechanic file may name a tree focus).
  const vanillaLeft = rescan.dangling.filter(g => g.gameFiles.size);
  if (vanillaLeft.length) throw new Error(`C3: ${vanillaLeft.length} names still dangle after bridging: ${vanillaLeft.map(g => `${g.cat} ${g.name}`).join(', ')}`);
});
const bridgeCounts = Object.fromEntries([...bridges.triggers.map(b => 'trigger'), ...bridges.effects.map(() => 'effect'), ...bridges.dynamicModifiers.map(() => 'dynamic_modifier'), ...bridges.other.map(b => b.cat)].reduce((m, c) => m.set(c, (m.get(c) ?? 0) + 1), new Map()));

// Focus trees (docs/design/focus/*.json): compiled last, so the checks see every name the other modules stage.
const focusTrees = await C.step('focusTrees', async () => buildFocusTrees(staged, { countries, deferArt: true }));
// Decisions and art-subject checks of the shared trees of the creature kinds, lane W4a (the trees are docs/design/focus/shared_<kind>.json).
const focusKindsA = await C.step('focusKindsA', async () => buildFocusKindsA(staged));
// Shared trees of the creature kinds, lane W4b (docs/design/focus_kinds_b/): they bind realms by kind, roster additions included.
const focusKindsB = await C.step('focusKindsB', async () => buildFocusKindsB(staged));
// Shared trees of the creature kinds, lane W4c (docs/design/focus_kinds_c/): they bind realms by kind, roster additions included, and bring their decisions; before the idea and decision art passes below.
const focusKindsC = await C.step('focusKindsC', async () => buildFocusKindsC(staged));
// The kinds compile their trees outside buildFocusTrees: a condition of theirs with no sentence stops the build here.
await C.step('condition sentences', () => assertConditionSentences());
// Focus plates (lane I4): after the last tree is compiled, so the sprite files define every plate a tree names, the kind trees' included.
await C.step('focus art', () => buildFocusArt(staged, { warn: m => console.error(`focus art: ${m}`) }));
// Regional decisions come after the compiler: they name spirits the Buldor tree writes, which the C3 scan above cannot see.
const decisionsRegional = await C.step('decisionsRegional', async () => buildDecisionsRegional(staged, { countries }));
// Idea pictures (lane I5, modules/idea_art.mjs): after every idea writer, so each accepted national spirit names its own picture.
const ideaArt = await C.step('ideaArt', async () => (await import('./modules/idea_art.mjs')).applyIdeaArt(staged, { warn: msg => console.error(`idea art: ${msg}`) }));
// Decision seals (lane I11, modules/decision_art.mjs): after every decision writer, so each accepted decision sprite names its own 32 × 32 seal.
const decisionArt = await C.step('decisionArt', async () => (await import('./modules/decision_art.mjs')).applyDecisionArt(staged, { warn: msg => console.error(`decision art: ${msg}`) }));
console.error(`decision art: ${decisionArt.rewritten} decision sprites on their own seals, ${decisionArt.seals} seals shipped, ${decisionArt.unsealed.length} decision sprites keep their listed texture`);
// Own sprites (sprites content lane, modules/own_sprites.mjs): after the seals and idea art, so each new sprite copies the texture its entry shows, and before
// the sprite art, so an accepted picture can target a decision name's, category's or commander trait's own sprite.
const ownSprites = await C.step('ownSprites', async () => (await import('./modules/own_sprites.mjs')).applyOwnSprites(staged, { warn: msg => console.error(`own sprites: ${msg}`) }));
console.error(`own sprites: ${ownSprites.counts.decision.sprites} decision names (${ownSprites.counts.decision.new} new), ${ownSprites.counts.decision_category_icon.sprites} categories (${ownSprites.counts.decision_category_icon.new} new), ${ownSprites.counts.commander_trait.sprites} commander traits (${ownSprites.counts.commander_trait.new} new), ${ownSprites.counts.state_modifier.sprites} state modifiers (${ownSprites.counts.state_modifier.new} new, ${ownSprites.counts.state_modifier.hidden ?? 0} hidden), ${ownSprites.counts.bop_side.sprites} balance sides (${ownSprites.counts.bop_side.new} new), ${ownSprites.declared} sprites declared`);
// Sprite art (art-debt lane, modules/sprite_art.mjs): after every writer of the sprites it lists, each accepted sprite draws its own picture.
const spriteArt = await C.step('spriteArt', async () => (await import('./modules/sprite_art.mjs')).applySpriteArt(staged));
console.error(`sprite art: ${spriteArt.rewritten} sprites on their own pictures, ${spriteArt.planned} planned`);
// Law slot pictures by law key (modules/ui_court.mjs).
const laws = await C.step('law slot pictures', async () => (await import('./modules/ui_court.mjs')).lawSlotPictures(staged));
console.error(`law slot pictures: ${laws.shadowed} base textures shadowed, ${laws.added} sprites added`);
// Decision sprites still on a 65 x 67 idea picture take it at the 32 px seal size (modules/decision_art.mjs); after every pass that sets a texture.
const shrunk = await C.step('decision sprite sizes', async () => (await import('./modules/decision_art.mjs')).shrinkIdeaDecisionSprites(staged));
console.error(`decision sprite sizes: ${shrunk.sprites} sprites on ${shrunk.pictures} pictures resized to the seal size`);
// The bookmark (modules/frontend.mjs): after the compiled trees and every startup spirit, which its entries name and the build checks.
const bookmark = await C.step('bookmark', async () => frontendMod.buildBookmark(staged, { countries, table }));
console.error(`bookmark: ${bookmark.great} great realms, ${bookmark.minors} in the list, ${bookmark.labels} lands`);
// Characters brought into play during play (modules/late_characters.mjs): over the finished script tree, before the final reference pass.
// The game recruits a character only in history, so each waits there without a role in its home realm, and the effect that brings it in
// moves it (set_nationality), gives it its roles and sets its flag of entry, which every presence test also asks.
// News reach (owner decision K61): world news only for what the whole world would learn; every other news event goes to the lands
// where it happens and the realms it involves (modules/news_reach.mjs, data/news_reach.json). Before the late characters, so their
// presence rewrite covers the audiences too.
const newsReach = await C.step('newsReach', async () => (await import('./modules/news_reach.mjs')).applyNewsReach(staged, { countries }));
console.error(`news reach: ${newsReach.counts.world} world, ${newsReach.counts.owned} owned, ${newsReach.counts.regional} regional news events`);
// The bulk redraw's event pictures (modules/event_bulk_art.mjs): after every event writer, each accepted picture repoints its events.
await C.step('event bulk art', async () => { const r = await (await import('./modules/event_bulk_art.mjs')).applyEventBulkArt(staged); console.error(`event bulk art: ${r.shipped} pictures${r.held.length ? `; held: ${r.held.join('; ')}` : ''}`); });
const lateCharacters = await C.step('lateCharacters', async () => applyLateCharacters(staged, { countries }));
// Portrait wiring (modules/portrait_wiring.mjs): over the finished characters, every one the portrait plan lists wears the plan's sprite (the mechanic writers'
// own names are replaced) and each of the chiefs of the Council of Captains gets a portrait block from his realm's culture pool, within the serving cap.
const portraitWiring = await C.step('portraitWiring', () => applyPortraitWiring(staged, { chiefs: institutions.chiefPlan, served: characters.served }));
console.error(`portrait wiring: ${portraitWiring.overridden.length} portrait lines moved to the plan's sprite, ${portraitWiring.chiefs} chiefs given portraits (${portraitWiring.chiefsFromPool} from their culture pool, ${portraitWiring.chiefsGeneric} from the generic portraits of their people), ${portraitWiring.withoutPortrait.length} characters without a portrait block`);
// Super-event hooks: one call after every place that sets a super event's hook flag; a hook flag nothing sets stops the build.
const superEventSites = await C.step('superEventSites', () => superEventsModule.hookSuperEvents(staged, superEvents.data));
console.error(`super events: ${superEvents.counts.superEvents} registered, ${Object.values(superEventSites).flat().length} hook sites`);
// Decision requirements the player can read (modules/decision_conditions.mjs; CLAUDE.md section 2 rule 7): after every module that writes or
// rewrites a decision file (the regional decisions and the late characters' in-play flags included: zin-build's build of 23 November 2026
// stopped on three conditions they wrote after the pass), every flag, variable and scripted trigger of an available block is wrapped.
const decisionConditions = await C.step('decisionConditions', () => applyDecisionConditions(staged));
await C.step('decision conditions check', () => { if (decisionConditions.missing.length) throw new Error(`Decision conditions without a sentence (${decisionConditions.missing.length}), add them to data/decision_conditions.json:\n  ${decisionConditions.missing.join('\n  ')}`); });
staged.add(DECISION_CONDITIONS_LOC, yml(Object.fromEntries(decisionConditions.keys)));
console.error(`decision conditions: ${decisionConditions.wrapped} wrapped in ${decisionConditions.changed} files, ${decisionConditions.keys.size} sentences`);
// Achievement conditions (modules/achievements.mjs): every flag, focus, decision, idea, tag, scripted trigger, variable and event target
// they read must be set or defined somewhere in the finished tree, or the build stops (a renamed hook would leave an achievement unearnable).
// Owner answer 241: each also asks for a deed of the player's own (a hands-off run earns none) and, about Einar, for what the realm knows.
await C.step('achievement conditions', async () => { const d = achievementsMod.loadAchievements(); const p = [...achievementsMod.checkAchievementRefs(staged.files, d), ...achievementsMod.deedProblems(d, achievementsMod.deedIndex(staged.files)), ...achievementsMod.figureProblems(d)]; if (p.length) throw new Error(`Achievement conditions (${p.length}):\n  ${p.join('\n  ')}`); });
// ZIN's panels as main windows (lib/ui_layers.mjs rule 2, owner answer 180): every panel's scripted GUI gets one copy per main-window
// token, so a panel opened over a base screen draws above it in the same place; a panel missing a copy stops the build.
const panelCopies = await C.step('panelCopies', () => applyPanelCopies(staged));
await C.step('panel copies check', async () => { const p = panelCopyProblems(staged.files); if (p.length) throw new Error(`ZIN panels without their main-window copies:\n  ${p.join('\n  ')}`); });
console.error(`panel copies: ${panelCopies}`);
console.error(`late characters: ${lateCharacters.calls} recruit_character calls during play are moves; ${lateCharacters.waiting} characters wait in their home realm`);
// Final reference pass (C3) over the finished tree: the compiled trees, their helpers and the regional decisions included. A name that
// dangles stops the build unless tools/content/data/pending_names.json declares it with the owner that will define it; each declared name
// gets an inert stand-in (modules/pending_names.mjs). A declared name that a module now defines, or that nothing uses, stops the build too.
const pending = await loadPending();
let pendingCounts;
await C.step('pending names', async () => {
  const scan = await scanStaged(vr.disp, staged);
  const zinDefs = definitions(scan.loaded.filter(f => f.source === 'mod'));
  const r = resolvePending(pending, scan.dangling, (cat, name) => zinDefs.get(cat)?.has(name));
  const list = gs => gs.map(g => `${g.cat} ${g.name} (${[...(g.modFiles ?? []), ...(g.gameFiles ?? [])].slice(0, 2).join(', ') || g.owner})`).join('\n  ');
  const errors = [];
  if (r.undeclared.length) errors.push(`C3: ${r.undeclared.length} names dangle in the finished tree and no pending owner is declared for them:\n  ${list(r.undeclared)}`);
  if (r.landed.length) errors.push(`${r.landed.length} pending names are defined now; remove them from data/pending_names.json:\n  ${list(r.landed)}`);
  if (r.unused.length) errors.push(`${r.unused.length} pending names are used by no ZIN file; remove them from data/pending_names.json:\n  ${list(r.unused)}`);
  if (errors.length) throw new Error(errors.join('\n'));
  pendingCounts = writePendingStandIns(staged, r.used, pending);
  const after = await scanStaged(vr.disp, staged);
  if (after.dangling.length) throw new Error(`C3: ${after.dangling.length} names dangle after the pending stand-ins:\n  ${list(after.dangling)}`);
  // No scripted definition may exist twice in the ZIN files (two slices, or a slice and a stand-in, writing the same id).
  const twice = [];
  for (const [cat, names] of definitions(after.loaded.filter(f => f.source === 'mod'))) if (!['constant', 'opinion_modifier'].includes(cat)) for (const [name, fl] of names) if (new Set(fl).size > 1) twice.push(`${cat} ${name} (${[...new Set(fl)].join(', ')})`);
  if (twice.length) throw new Error(`Defined in more than one ZIN file:\n  ${twice.join('\n  ')}`);
});
// Story wiring (checks/story_wiring.mjs, SL-28 to SL-30) over the finished tree: fired events defined, read flags set, flag scopes,
// triggers tested as flags, per-power rules through their wrappers. Only the owners data/story_wiring.json enforces fail the build.
let storyWiringCounts;
await C.step('story wiring', async () => {
  const rulesData = JSON.parse(await readFile(path.join(here, 'data/game_rules.json'), 'utf8'));
  const perPowerRules = [...rulesData.rules.filter(r => r.perPower).map(r => r.id), ...(rulesData.ownerRules ?? []).map(r => r.id)];
  const design = JSON.parse(await readFile(`${ZIN}/docs/design/alternate_history.json`, 'utf8'));
  const report = storyWiring(staged.files, { design, perPowerRules });
  staged.add('docs/design/validation/story_wiring_report.json', Buffer.from(JSON.stringify({ enforced: report.enforced, counts: report.counts, failures: report.failures, byOwner: report.byOwner }, null, 1) + '\n'));
  console.error(summariseStoryWiring(report));
  assertStoryWiring(report);
  storyWiringCounts = report.counts;
});
// Values in text carry a colour (lib/value_colours.mjs, owner answer 194): after every module has written its text and before the text
// scan and the language copies, every bare [?variable] in prose takes the neutral gold; a mechanic's warning and crisis words carry
// their tone from its own data (val(text, tone)). On vellum the ink faces draw the same codes in ink.
const valueColours = await C.step('valueColours', () => applyValueColours(staged));
console.error(`value colours: ${valueColours.wrapped} values in ${valueColours.keys} keys of ${valueColours.files} files given the neutral code`);
// Text scan (X1 to X15) over the finished staged tree; the report is staged beside the other validation data.
// zin_chr_empty: the Chronicle's blank text for an empty list slot or link (modules/chronicle.mjs)
const textScan = await C.step('textScan', async () => runTextScan(staged, { emptyOk: ['zin_chr_empty', 'zin_road_blank'] }));
writeScanReport(staged, textScan);
console.error(summariseScan(textScan));
await C.step('text scan', () => assertTextScan(textScan));
// The event descriptions padded to the vellum's line count (data/ui/event_window_c.json descriptionPad; modules/event_text_pad.mjs), so the
// engine puts the event window's picture and options in one place for every text; after the text scan (the pad adds only line breaks),
// before the language copies (which copy the padded English)
await C.step('event descriptions', async () => {
  const EW = JSON.parse(await readFile(path.join(here, 'data/ui/event_window_c.json'), 'utf8'));
  if (EW.descriptionPad?.on === true) {
    const { padEventDescriptions } = await import('./modules/event_text_pad.mjs');
    const { loadFont } = await import('./lib/fontmetrics.mjs');
    const pad = padEventDescriptions(staged, { font: await loadFont(EW.description.font, ZIN), width: EW.vellum.textWidth, lines: EW.descriptionPad.lines });
    console.error(`event descriptions: ${pad.keys} named, ${pad.padded} padded to ${EW.descriptionPad.lines} lines, ${pad.full} at or over it`);
    // a description that is scripted localisation, or text another check reports missing, has no English line to pad
    if (pad.unmeasured.length) console.error(`event descriptions with no English line to pad: ${pad.unmeasured.length} (${pad.unmeasured.slice(0, 10).join(', ')})`);
  }
});
// ZIN is English only (K136; modules/language_copies.mjs): the nine other languages carry ZIN's English text and the installed English value of
// every vanilla key the game can still show, so no vanilla wording shows in any language.
await C.step('language copies', async () => {
  const { buildLanguageCopies, checkLanguageCopies } = await import('./modules/language_copies.mjs');
  const lc = buildLanguageCopies(staged, { scan: textScan });
  console.error(`language copies: ${lc.sources} English files copied ${lc.copies} times, ${lc.vanilla} reachable vanilla keys in English, ${lc.skipped.length} files with copies of their own`);
  // X13 over every copy (generated here, never edited by hand)
  const x13 = checkLanguageCopies(staged, { result: lc, scan: textScan });
  if (x13.length) throw new Error(`text scan X13 (language copies): ${x13.slice(0, 5).map(f => `${f.file} ${f.key} ${f.detail}`).join('; ')}`);
});
// The value colour gate: no bare value in the English localisation once every module and pass has run (a module writing text after the
// value pass would leave its figures in the prose colour).
await C.step('value colour gate', async () => { const p = valueColourProblems(staged.files); if (p.length) throw new Error(`Values without a colour (lib/value_colours.mjs; owner answer 194), ${p.length}:\n  ${p.slice(0, 20).join('\n  ')}`); });
// Interface reskin checks (ui_infrastructure.md, section 1): every module has staged its files, so the checks read them all.
const uiTexts = [...staged.files].filter(([k]) => /^(common|events|history|interface|localisation)\//.test(k)).map(([, v]) => v.toString('utf8'));
const uiReport = await C.step('uiReport', async () => runUiChecks({ inventory: uiInventory, reskin: uiReskin, sheets: uiSheets, files: staged.files, game: GAME, provenance, scriptRefs: scriptReferences(uiTexts, uiInventory) }));
// The full result is published. Check 4 (reachability) is reported and not enforced yet: with the stage 2 slices staged, ZIN script and
// text name hundreds of vanilla sprites that the plan files as unreachable (U/H), and some of the hits are identifiers that merely
// equal a sprite name (weather, research). The plan (lib/ui_plan.mjs) must promote the true ones to R first; see docs/specs/INTEGRATION_DECISIONS.md, "Stage 2 integration".
// Design-system checks 10 to 18 (docs/specs/07_interface/07_design_system.md §9) with the icon registry (modules/icon_registry.mjs): reported
// in every build against the baseline in data/ui/check_baseline.json, enforced only in a release build (ZIN_RELEASE=1).
const release = process.env.ZIN_RELEASE === '1';
const designUi = await C.step('designUi', async () => runDesignChecks({ inventory: uiInventory, reskin: uiReskin, files: staged.files, game: GAME }));
console.error(summariseRegistry(designUi.registry));
{ const drift = auditDrift(designUi.registry); console.error(drift.length ? `icon registry: drift from the 31 October audit: ${drift.map(d => `${d.family}.${d.field} ${d.audit} -> ${d.now}`).join('; ')}` : 'icon registry: the 31 October audit counts reproduce'); }
console.error(`design checks${release ? ' (release, enforced)' : ' (reported)'}: ${baselineDelta(designUi.checks, loadBaseline()).map(d => `${d.id} ${d.name} ${d.problems}${d.delta === null ? '' : d.delta ? ` (${d.delta > 0 ? '+' : ''}${d.delta} on the baseline)` : ' (baseline)'}`).join('; ')}`);
const uiChecksAll = [...uiReport.checks, ...designUi.checks];
// Checks 10 to 18 can have thousands of findings: the report keeps the first 100 of each, with the full count.
staged.add('docs/design/ui/check_report.json', Buffer.from(JSON.stringify({ ok: uiReport.ok, pending: uiReport.pending, release, checks: uiChecksAll.map(c => ({ id: c.id, name: c.name, status: c.status, problemCount: c.problems.length, problems: c.id >= GATED_FROM ? c.problems.slice(0, 100) : c.problems, pending: c.pending.length, notes: c.notes })), iconRegistry: Object.fromEntries(Object.entries(designUi.registry.families).map(([k, v]) => [k, { concepts: v.concepts, textures: v.textures, onShared: v.onShared, max: v.max }])) }, null, 1) + '\n'));
const uiEnforced = enforcedUiChecks(uiChecksAll, release);
// The last gates (the interface checks, the engine forms, the asset check) all run before the build stops, and their failures are reported
// together: a build that stops at the first one hides the next, and each hidden one costs a whole build (16 November 2026: four tries).
const lateGates = [];
if (uiEnforced.length) lateGates.push(uiEnforced.map(c => `ui check ${c.id} ${c.name}: ${c.problems.slice(0, 20).map(p => p.message).join('; ')}${c.problems.length > 20 ? `; and ${c.problems.length - 20} more` : ''}`).join('\n'));
// Engine-form checks (checks/engine_forms.mjs): forms the game rejects, from the error log of the first integrated run. Over the finished
// script tree, the pending stand-ins included.
// The state histories are world-owned (not staged); the fleet-port rule reads their naval bases from the repository.
const engineFiles = new Map(staged.files);
for (const f of (await readdir(path.join(ZIN, 'history/states'))).filter(n => n.endsWith('.txt'))) if (!engineFiles.has(`history/states/${f}`)) engineFiles.set(`history/states/${f}`, await readFile(path.join(ZIN, 'history/states', f)));
const engineForms = checkEngineForms(engineFiles);
console.error(`engine forms: ${engineForms.errors.length} problems; reported, not enforced: state_trigger on an AI strategy type that reads none in ${engineForms.reported.strategy_state_trigger.length} places (${engineForms.reported.strategy_state_trigger.join(", ") || "none"})`);
try { assertEngineForms(engineForms); } catch (e) { lateGates.push(e.message); }
// Unowned states (checks/unowned_states.mjs, the lead's ruling of 22 November 2026 for roster v2's wild land): no effect iterator, state-id
// block or state target can reach a state without an owner unguarded. The owners come from the state histories read above.
const unownedIds = unownedFromHistories(engineFiles);
// Impassable states have no owner or controller at run time either: no owner or controller scope may open on one (owner_scope).
const impassableIds = impassableFromHistories(engineFiles);
const unownedStates = checkUnownedStates(staged.files, unownedIds, impassableIds);
console.error(`unowned states: ${unownedIds.size} states without an owner, ${impassableIds.size} impassable; ${unownedStates.iterators} effect iterators over states (${unownedStates.guarded} test the owner, ${unownedStates.fixed} name owned states, ${unownedStates.book} only keep book); ${unownedStates.problems.length} problems`);
try { assertUnownedStates(unownedStates); } catch (e) { lateGates.push(e.message); }
// Black powder at the start (checks/start_powder.mjs, owner decision K222): no country history, starting template or stockpile holds powder.
const startPowder = checkStartPowder(staged.files);
console.error(`start powder: ${startPowder.errors.length} problems over ${startPowder.sets.technologies.length} powder technologies, ${startPowder.sets.subunits.length} sub-units and ${startPowder.sets.equipment.length} equipment keys`);
try { assertStartPowder(startPowder); } catch (e) { lateGates.push(e.message); }
// Repeatable events (checks/event_guards.mjs, owner ruling of 21 November 2026): every visible event that fires by its mean time has
// fire_only_once, a seen flag or a rest.
const eventGuards = checkEventGuards(staged.files);
console.error(`event guards: ${eventGuards.repeatable} repeatable events, ${eventGuards.guarded} guarded, ${eventGuards.errors.length} problems`);
try { assertEventGuards(eventGuards); } catch (e) { lateGates.push(e.message); }
// Unavailable focuses say why (checks/focus_tooltips.mjs, owner ruling of 21 November 2026; CLAUDE.md section 2 rule 7): no raw flag,
// variable or scripted trigger in a focus's available or bypass block outside a custom tooltip.
const focusTooltips = checkFocusTooltips(staged.files);
console.error(`focus tooltips: ${focusTooltips.blocks} available and bypass blocks, ${focusTooltips.errors.length} problems`);
try { assertFocusTooltips(focusTooltips); } catch (e) { lateGates.push(e.message); }
// Every focus does something real (checks/focus_substance.mjs, owner answers 273 and 274 of 27 November 2026): a generic-only focus fails
// the build in the trees data/focus_substance.json enforces; the other trees are reported while their rework is under way.
const focusSubstance = checkFocusSubstance(staged.files);
{ const f = focusSubstance.trees.reduce((a, t) => a + t.focuses, 0), s = focusSubstance.trees.reduce((a, t) => a + t.substantive, 0); console.error(`focus substance: ${s} of ${f} focuses do something real, ${focusSubstance.enforced.length} trees enforced, ${focusSubstance.errors.length} problems`); }
try { assertFocusSubstance(focusSubstance); } catch (e) { lateGates.push(e.message); }
// No event shows more than five options at once (checks/event_options.mjs; ui-b's finding, the lead's ruling of 28 November 2026).
const eventOptions = checkEventOptions(staged.files);
console.error(`event options: ${eventOptions.events} events, ${eventOptions.errors.length} show more than five options`);
try { assertEventOptions(eventOptions); } catch (e) { lateGates.push(e.message); }
// No flag is read that nothing sets (checks/flag_setters.mjs; the lead's ruling of 28 November 2026): a rework that drops a flag's
// setter cannot silently cut the thread another system reads. Known gaps of data/flag_setters.json `open` are named, not failed.
const flagSetters = checkFlagSetters(staged.files);
console.error(`flag setters: ${flagSetters.reads} flags read, ${flagSetters.errors.length} with no setter${flagSetters.open.length ? `; open gaps: ${flagSetters.open.join(', ')}` : ''}`);
try { assertFlagSetters(flagSetters); } catch (e) { lateGates.push(e.message); }
// No script names a focus that no tree defines (the same check for focuses: a cut or renamed focus leaves its readers pointing at nothing).
const focusRefs = checkFocusRefs(staged.files);
console.error(`focus references: ${focusRefs.refs} focuses named, ${focusRefs.errors.length} that no tree defines`);
try { assertFocusRefs(focusRefs); } catch (e) { lateGates.push(e.message); }
const decisionTooltips = checkDecisionTooltips(staged.files);
console.error(`decision tooltips: ${decisionTooltips.blocks} available blocks, ${decisionTooltips.errors.length} problems`);
try { assertDecisionTooltips(decisionTooltips); } catch (e) { lateGates.push(e.message); }
// Retired names (checks/retired_names.mjs, owner rulings of 21 November 2026): no name borrowed from other fiction, no replaced label and no
// overruled sentence (the Lost Cause, the unnamed Golden King) in built player text.
const retiredNames = checkRetiredNames(staged.files);
console.error(`retired names: ${retiredNames.counts.values} localisation values and ${retiredNames.counts.strings} script strings, ${retiredNames.errors.length} problems`);
try { assertRetiredNames(retiredNames); } catch (e) { lateGates.push(e.message); }
// Engine script shape (checks/script_shape.mjs; the 1.20.1 boot of 27 November 2026): map building rows keep their show_on_map,
// no trigger iterator holds a limit, and every province building is built in a province (the 1.20.1 playtest of 28 November 2026).
{
  const { checkMapBuildingRows, checkIteratorLimits, checkProvinceBuildings, assertScriptShape } = await import('./checks/script_shape.mjs');
  const shape = { rows: checkMapBuildingRows(staged.files), limits: checkIteratorLimits(staged.files), provinces: checkProvinceBuildings(staged.files) };
  console.error(`script shape: ${shape.rows.counts.rowKinds} kinds of map building rows, ${shape.limits.counts.files} script files, ${shape.provinces.counts.builds} building constructions, ${shape.rows.errors.length + shape.limits.errors.length + shape.provinces.errors.length} problems`);
  try { assertScriptShape(shape); } catch (e) { lateGates.push(e.message); }
}
// The Waking (checks/waking.mjs, owner answers 25 and 49 of 21 November 2026): rising thresholds, the host bound until the Waking, a
// great starting host of the dead with bonds no factory makes, a working feed, and no text that says what the dead are to Zol.
const { checkWaking, assertWaking } = await import('./checks/waking.mjs');
const waking = checkWaking(staged.files, JSON.parse(await readFile(new URL('./data/mech_waking.json', import.meta.url), 'utf8')), mechZol.tags.zol);
console.error(`waking: ${waking.errors.length} problems`);
try { assertWaking(waking); } catch (e) { lateGates.push(e.message); }
// Asset manifest and completeness check (docs/specs/08_art_and_assets/05_asset_manifest.md): the very last step, so it
// sees every staged file. It reports everything and fails only on errors that docs/design/validation/asset_baseline.json
// does not list.
let assets;
try { assets = await buildAssets(staged); } catch (e) { lateGates.push(e.message); }
if (C.on) { const r = C.report(lateGates); console.error(r.text); process.exit(r.count ? 1 : 0); }
if (lateGates.length) throw new Error(`${lateGates.length} of the last gates failed:\n${lateGates.join('\n')}`);
await staged.write(out);
const counts = {}; for (const rel of staged.files.keys()) { const top = rel.split('/').slice(0, 2).join('/'); counts[top] = (counts[top] ?? 0) + 1; }
console.log(JSON.stringify({ staged: out, files: staged.files.size, lore, units3d, landmarks3d, counts, presentation: presentation.counts, focusTrees, focusKindsB, focusKindsC, assets: assets.summary, calendar, defines, highRoads: { entity: highRoads.entity, textures: highRoads.textures.map(t => t.file), pending: highRoads.pending }, cultures: cultures.counts, warfare, forces, gradedLevy, hostCrisis, forcesSpirits, pendingStandIns: pendingCounts, rules: rules.counts, world, mechanics: { aenor: mechAenor.counts, afrit: mechAfrit.counts, zol: mechZol.counts, glo: mechGlo.counts, einar: mechEinar.counts, west: mechWest.counts, elves: powersElves.counts, lerendor: powersLeren.counts, volgan: powersVolgan.counts, cold: mechCold.counts, longIce: { ...mechLongIce.counts, geography: mechLongIce.geography }, dark: mechDark.counts, east: mechEast.counts, sun: mechSun.counts }, crown: crown.counts, story: { behaviour, additionsContent, world: worldTension.counts, path: historicalPath.counts, ai: storyAi.counts, magic: worldMagic.counts, wiring: storyWiringCounts }, tags: tagCheck.stats, characters: characters.counts, countryPackage, flags: { kept: flags.kept.length, none: flags.none.map(f => f.tag) }, decisionsRegional, focusMajorC, focusSharedB, diplomacy: diplomacy.counts, technologies, economy, institutions, textSweep, textScan: textScan.counts, ui: { ...ui.counts, checks: uiChecksAll.map(c => `${c.id}:${c.status}`) }, vanillaRemoval: { silenced: silenced.silenced, replacePaths: vr.disp.rows.filter(r => r.action === 'replace' && r.kind === 'folder' && r.stage <= vr.disp.currentStage).length, theaters: vr.theaters, bridges: bridgeCounts }, peoples: Object.fromEntries([...assignment.values()].reduce((m, p) => m.set(p, (m.get(p) ?? 0) + 1), new Map())), stances: Object.fromEntries([...table.values()].reduce((m, t) => m.set(t.stance, (m.get(t.stance) ?? 0) + 1), new Map())) }));
