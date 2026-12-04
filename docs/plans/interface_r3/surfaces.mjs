// Every surface a player can reach, and where it stands (owner K190; the lead, 17 November 2026): writes surfaces.md beside this file.
// One row per top-level window of every .gui file the game reads for a ZIN player (the installed game's, overridden or not, and ZIN's own),
// with its file, its owner, its state, when a player meets it and what a rule-based pass would do for it. Read-only over the installed game,
// the applied mod's interface folder, the lanes' data and git (the lanes' data as the nineteenth build had it). Rerun after every build:
//   node docs/plans/interface_r3/surfaces.mjs
// tools/content/surfaces.test.mjs fails when surfaces.md differs from what this writes.
import { readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath, pathToFileURL } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url)), ROOT = path.resolve(HERE, '../../..');
const { GAME } = await import(pathToFileURL(path.join(ROOT, 'tools/content/lib/paths.mjs')).href);
const { topWindows } = await import(pathToFileURL(path.join(ROOT, 'tools/content/modules/ui_dialogs.mjs')).href);
const { rimFor } = await import(pathToFileURL(path.join(ROOT, 'tools/content/lib/rim_lint.mjs')).href);
export const OUT = path.join(HERE, 'surfaces.md');
const B19 = 'd9b9b9207';   // the nineteenth build, the last one captured in the game
const read = p => readFileSync(p, 'latin1');
const walk = (d, base = d) => readdirSync(d).flatMap(f => { const p = path.join(d, f); return statSync(p).isDirectory() ? walk(p, base) : f.endsWith('.gui') ? [path.relative(base, p).replace(/\\/g, '/')] : []; }).sort();
const J = f => JSON.parse(readFileSync(path.join(ROOT, 'tools/content/data/ui', f), 'utf8'));
const jsonAt = (rev, f) => { try { return JSON.parse(execFileSync('git', ['-C', ROOT, 'show', `${rev}:tools/content/data/ui/${f}`], { encoding: 'utf8', maxBuffer: 1 << 28 })); } catch { return null; } };
const firstSeg = k => k.split('/')[0].split('#')[0];

// ---- hand data: the kit lane's windows changed since the nineteenth build, the lead's acceptances in words, what each capture shows
const KIT_SINCE = {
  ingamemenu_save: '0e0d211e9', ingamemenu_load: '0e0d211e9', MessageSettingWindow: 'c635cb8c0', default_confirmation_popup: '4c79a3ebb', default_info_popup_window: '4c79a3ebb',
  zin_chronicle_window: '3afc4b9ba, ef99a04fb', change_background: '3d09e920c', available_background: '3d09e920c', EventWindow: '8416ffa62, cef66775c',
  gamesetup_interesting_countries_window: '7f5409087, 6c014cccf', country_entry: '6c014cccf',
  confirmation_popup_window: 'd7853bf20', release_country_dialog: 'd7853bf20', peace_summary_popup_window: 'd7853bf20',
};
const ACCEPTED = {
  leadergroups: 'the tray, 16 Nov (K185)', confirmation_popup_window: 'the war declaration composition, 17 Nov', release_country_dialog: 'composition, 17 Nov', peace_summary_popup_window: 'composition, 17 Nov',
  zin_chronicle_window: '"one of ours now", 17 Nov (the four points followed)', ingamemenu_save: 'with three fixes, 17 Nov', ingamemenu_load: 'with three fixes, 17 Nov', ingamemenu: 'the pause menu "good" (b14 d25 review)',
};
const CAP = {   // capture/index.txt of the nineteenth build
  'frontendmainview.gui': { mainmenu_panel_upperleft: 'f1', mainmenu_panel_bottom: 'f1', mainmenu_panel_upperright: 'f1', change_background: 'f1 (button only)', mainmenu_single_player: 'f2' },
  'frontendgamesetupview.gui': { gamesetup_interesting_countries_window: 'f3', country_entry: 'f3', focus_entry: 'f3', country_filter: 'f3' },
  'eventwindow.gui': { EventWindow: 'd1, d27, d28' },
  'countrypoliticsview.gui': { countrypoliticsview: 'd2' }, 'nationalfocusview.gui': { nationalfocusview: 'd3' }, 'countrytechnologyview.gui': { countrytechnologyview: 'd4' },
  'countrydiplomacyview.gui': { countrydiplomacyview: 'd5' }, 'countrytradeview.gui': { countrytradeview: 'd6' }, 'countryconstructionsview.gui': { countryconstructionsview: 'd7' },
  'countryproductionlineview.gui': { countryproductionlineview: 'd8' }, 'countrydeploymentview.gui': { countrydeploymentview: 'd9' }, 'countrylogisticsview.gui': { countrylogisticsview: 'd10' },
  'countryarmyview.gui': { countryarmyview: 'd11' }, 'factions/countryfactionview.gui': { countryfactionview: 'd14' }, 'countrydecisionview.gui': { countrydecisionview: 'd15' },
  'countryintelligenceagencyview.gui': { countryintelligenceagencyview: 'd16' }, 'countryofficercorpview.gui': { countryofficercorpview: 'd17' },
  'zin_chronicle.gui': { zin_chronicle_window: 'd21' }, 'ingamemenu.gui': { ingamemenu: 'd25' }, 'settings.gui': { menu_settings_ingame: 'd26' },
  'mapmodes.gui': { mapmodes: 'd24, d29' }, 'topbar.gui': { topbar: 'd00' }, 'zin_aoaz_bar.gui': { zin_aoaz_bar_window: 'd00' },
  'zin_realm.gui': { zin_realm_window: 'd22 (the left roundel)' }, 'zin_aenor_court.gui': { zin_court_window: 'd23 (the right roundel: Aenor\'s panel)' }, 'leadergroups.gui': { leadergroups: 'd35' },
  'countrystateview.gui': { countrystateview: 'b19 d21 (a state opened by the drive)' },
};
const HIDDEN = /^(achievements|tutorialscreen|subscription_message_view|career_profile\/|nudge|ai_trace|frontendcreditview)/;
// Dead UI (the lead, 18 November 2026: marked hidden with the evidence, so the count is honest and nobody rebuilds it): a file whose windows
// the game does not open, by what was found; the evidence stands in the rows' Capture column.
const DEAD = {
  'msg_filters.gui': 'never opened: hoi4.exe does not name message_filters, message_filters_entry or msg_filters (air_selection_view and mini_map_interface, searched the same way, are named), 18 November 2026',
};
// Not proved dead, so it stays in the count (the lead, 18 November 2026: hidden is only for what the game provably never shows): a note in
// the rows' Capture column.
const NOTE = {
  'equipmentupgradedesignerwindow.gui': 'opens in ZIN: b27 d60 (Create Variant for the Plain Wagon Train, by the variant button of a craft line), in the base look, the 26th build being older than the layout; the next capture shows the layout (the lead, 18 November 2026)',
  'rightclickmenu.gui': 'no trigger found: hoi4.exe names rightClickMenu and its entries, but no control or input in play was found that shows it, 18 November 2026',
};
// When a player meets a file's windows in the first two hours of an ordinary game (from what the base game opens in play); first match wins.
const SEEN = [
  [/^msg_filters\.gui$/, 'never'],
  [/^(achievements|tutorialscreen|subscription_message_view|career_profile\/|nudge|ai_trace|frontendcreditview)/, 'never'],
  [/(^|\/)[A-Z]{3}_.*scripted_gui|_scripted_gui\.gui$/, 'never'],
  [/^(multiplayer|playerlobby|chat|matchmaking|ingamelobby|backend|browser|social|frontend_friends|frontendmultiplayer)/, 'rare'],
  [/^(topbar|alerts|eventwindow|countrypoliticsview|nationalfocusview|countrytechnologyview|countryproductionlineview|countryconstructionsview|countrydeploymentview|countrystateview|provinceview|mapicons|mapmodes|minimap|unitview|leadergroups|ingamemenu|settings|frontend|popupwindow|core|tooltip|countrytradeview|countrylogisticsview|divisiondesignerview|unitleaderwindow|zin_aoaz_bar|zin_realm|zin_chronicle|zin_aenor_court|zin_afrit_council|zin_mech_powers|zin_dark_panels|zin_zol_presence|statusbar|rightclickmenu|messagesettings|msg_filters)/, 'yes'],
  [/^(countrydiplomacyview|countrydecisionview|countryintelligenceagencyview|countryofficercorpview|factions\/|naviesview|airview|airselectionview|countryarmyview|worldtensionwindowpopup|international_market\/|landcombat|navalcombat|aircombat|battleplan|operativeleader|navyleaderview|zin_)/, 'likely'],
];
const seenOf = f => (SEEN.find(([re]) => re.test(f)) ?? [null, 'rare'])[1];
const SEEN_ORDER = ['yes', 'likely', 'rare', 'never'];

// ---- owners and rebuilt windows from the lanes' data
const owner = new Map(), named = new Map(), changedSince = new Map(), kitSwapped = new Set();
function laneData(lane, file) {
  const now = J(file), then = jsonAt(B19, file);
  for (const [rel, o] of Object.entries(now.overrides ?? {})) {
    owner.set(rel, lane);
    const set = named.get(rel) ?? new Set();
    for (const k of ['layout', 'set', 'setRaw', 'replace', 'raw']) for (const n of Object.keys(o[k] ?? {})) set.add(firstSeg(n));
    for (const i of o.insert ?? []) set.add(firstSeg(i.container));
    for (const n of o.owns ?? []) set.add(n);
    named.set(rel, set);
    for (const k of Object.keys(o.kitSwaps ?? {})) kitSwapped.add(k);
    const old = then?.overrides?.[rel] ?? {}, ch = changedSince.get(rel) ?? new Set();
    for (const k of ['layout', 'set', 'setRaw', 'replace', 'raw']) for (const [n, v] of Object.entries(o[k] ?? {})) if (JSON.stringify(old[k]?.[n]) !== JSON.stringify(v)) ch.add(firstSeg(n));
    for (const i of o.insert ?? []) if (!(old.insert ?? []).some(x => JSON.stringify(x) === JSON.stringify(i))) ch.add(firstSeg(i.container));
    changedSince.set(rel, ch);
  }
}
laneData('court', 'court_windows.json'); laneData('economy', 'economy_windows.json');
// the kit popups' windows, whether merged (overrides) or held after the twentieth build's crash (held): held, they are not the kit's in the build
const popupsKit = JSON.parse(readFileSync(path.join(ROOT, 'tools/content/data/ui/popups_kit.json'), 'utf8'));
const kitWindows = new Set(popupsKit.overrides?.['interface/popupwindow.gui']?.owns ?? []);
for (const f of ['eventwindow', 'worldtensionwindowpopup', 'settings', 'messagesettings', 'ingamemenu', 'frontendmainview', 'frontendgamesetupview', 'topbar', 'alerts', 'leadergroups',
  'navyleaderview', 'operativeleader', 'mapmodes', 'nationalfocusview', 'zin_chronicle', 'zin_aoaz_bar', 'zin_realm', 'zin_politics_realm', 'zin_aenor_court', 'zin_afrit_council', 'zin_mech_powers',
  'zin_dark_panels', 'zin_zol_presence', 'unitleaderwindow', 'divisiondesignerview']) owner.set(`interface/${f}.gui`, 'kit');
owner.set('interface/countrydiplomacyview.gui', owner.get('interface/countrydiplomacyview.gui') ?? 'none yet (chancery.json)');
// the economy lane's by the lead's word (18 November 2026), before their overrides stand in its own json: the air wing selection panel (handed
// over by the kit lane with its toolbar done), the intel ledger (the diplomacy window's Info tab), and the Great Fairs' popups and pickers
// (the trade family's next unowned windows; the Great Fairs window itself is the court lane's), with the value input widget those popups set; then Craft's upgrade window and Works' building roster
for (const f of ['airselectionview', 'countryintelledger', 'widgets/valueinputwidget', 'widgets/equipmentcategoryfilterswidget', 'equipmentupgradedesignerwindow', 'building_roster/building_roster', 'building_roster/building_roster_item', ...['addequipmenttomarketwindow', 'edit_market_stockpile_window', 'marketaccessoverviewwindow', 'marketequipmentstockpilewindow',
  'marketpurchasableequipmentwindow', 'marketpurchasedraftwindow', 'markettutorialhint', 'pricelevelswidgets'].map(n => `international_market/${n}`)]) owner.set(`interface/${f}.gui`, owner.get(`interface/${f}.gui`) ?? 'economy');
for (const f of ['doctrines/doctrines_view', 'countrystateview']) owner.set(`interface/${f}.gui`, owner.get(`interface/${f}.gui`) ?? 'none yet (military_ui.json)');

// ---- the reskin's classes: which sprites are chrome a rule can swap for a kit piece (frames, plates, buttons, checkboxes, scroll parts)
const reskin = J('reskin.json'), family = new Map((reskin.rows ?? reskin).map(r => [r.name, r.family]));
// chrome by the reskin's class, by a lane's kitSwaps, or by name (the reskin files much window chrome under its window's family): tiles,
// grounds, buttons, checkboxes, frames, headers, tabs, bars and scroll parts; an estimate, not a classification
const CHROME_NAME = /tiled|_bg\b|_bg_|background|button|btn|checkbox|frame|header|_tab|tab_|slider|scroll|progress|_bar\b|bar_|plate|divider|separator|highlight|glow|selected|hover|overlay/i;
// the kit's rule pass (kit.json `rules`): the textures it writes, and every base sprite that draws one of them
const KIT = J('kit.json'), INV = J('vanilla_inventory.json');
const ruleTex = new Set(INV.sprites.filter(s => (KIT.rules?.list ?? []).some(r => r.sprite === s.name)).map(s => s.texture?.toLowerCase()));
const ruleSprites = new Set(INV.sprites.filter(s => ruleTex.has(s.texture?.toLowerCase())).map(s => s.name));
const framedWindows = new Set(['military_ui.json', 'court_windows.json', 'economy_windows.json'].flatMap(f => Object.values(J(f).overrides ?? {}).flatMap(o => (o.frame ?? []).map(x => x.window))));
const stillOld = new Set(['military_ui.json', 'court_windows.json', 'economy_windows.json'].flatMap(f => Object.values(J(f).overrides ?? {}).flatMap(o => o.stillOld ?? [])));
const heldTex = new Set(INV.sprites.filter(s => (KIT.rules?.held ?? []).some(h => h.sprite === s.name)).map(s => s.texture?.toLowerCase()));
const heldSprites = new Set(INV.sprites.filter(s => heldTex.has(s.texture?.toLowerCase())).map(s => s.name));
const heldNamed = new Set((KIT.rules?.held ?? []).flatMap(h => h.windows ?? []));   // the window a held rule waits for, though its templates draw the sprite
const drawsHeld = text => [...text.matchAll(/"(GFX_[A-Za-z0-9_]+)"/g)].some(m => heldSprites.has(m[1]));
const turnedByRule = text => [...text.matchAll(/"(GFX_[A-Za-z0-9_]+)"/g)].some(m => ruleSprites.has(m[1]));
const isChrome = n => kitSwapped.has(n) || /^chrome_/.test(family.get(n) ?? '') || CHROME_NAME.test(n);
function rulePass(text) {
  const sprites = [...new Set([...text.matchAll(/"(GFX_[A-Za-z0-9_]+)"/g)].map(m => m[1]))];
  if (!sprites.length) return 'text only';
  return sprites.some(isChrome) ? 'chrome: kit by rule' : 'pictures only';
}

export function surfacesRows() {
  const rows = [];
  const baseFiles = walk(path.join(GAME, 'interface')), zinFiles = walk(path.join(ROOT, 'interface'));
  const cls = (base, mine) => { if (!mine) return null; if (mine === base) return 'same'; const strip = t => t.replace(/"GFX_[A-Za-z0-9_]+"/g, '"S"').replace(/\s+/g, ' '); return strip(mine) === strip(base) ? 'sprites' : 'layout'; };
  for (const f of baseFiles) {
    const rel = `interface/${f}`, base = read(path.join(GAME, rel)), zin = zinFiles.includes(f) ? read(path.join(ROOT, rel)) : null;
    const zw = zin ? new Map(topWindows(zin).map(w => [w.name, zin.slice(w.start, w.end)])) : new Map();
    const ws = topWindows(base), parent = ws[0]?.name;
    for (const w of ws) {
      const own = kitWindows.has(w.name) ? 'kit' : (owner.get(rel) ?? 'none yet');
      const diff = cls(base.slice(w.start, w.end), zw.get(w.name));
      let state = HIDDEN.test(f) || DEAD[f] ? 'hidden in ZIN' : diff === 'layout' || named.get(rel)?.has(w.name) || KIT_SINCE[w.name] ? 'rebuilt' : 'old look';
      const whole = CAP[f] ? Object.values(CAP[f])[0] : null, ownCap = CAP[f]?.[w.name] ?? null;
      const cap = DEAD[f] ?? NOTE[f] ?? ownCap ?? (state === 'rebuilt' && whole && !/popup|dialog/i.test(w.name) ? `part of the window in ${whole}` : null);
      if (state === 'rebuilt' && cap && !NOTE[f] && !KIT_SINCE[w.name]) state = 'captured';   // a note is not a capture
      // a window whose override only re-spaces a strip of it keeps the old look (an override's `stillOld`; the lead, 17 November 2026: the
      // air view's wing toolbar in even groups is not a real layout of the air view)
      if ((state === 'rebuilt' || state === 'captured') && stillOld.has(w.name)) state = 'old look';
      if (ACCEPTED[w.name] && state !== 'hidden in ZIN') state = 'accepted';
      // a window that draws a held rule's sprite is not whole (the lead, 17 November 2026): it never counts as turned
      // a base window put in the kit frame whole (an override's `frame`, modules/ui_layout.mjs frameWindow): the floor with a frame, its
      // children in the base arrangement (the lead, 17 November 2026: its own state, between turned by rule and rebuilt)
      if (state === 'old look' && framedWindows.has(w.name)) state = 'framed';
      if (state === 'old look' && !heldNamed.has(w.name) && !drawsHeld(zw.get(w.name) ?? base.slice(w.start, w.end)) && turnedByRule(zw.get(w.name) ?? base.slice(w.start, w.end))) state = 'turned by rule';
      rows.push({ file: rel, parent, window: w.name, owner: own, state, seen: seenOf(f), applied: diff ?? 'base file', capture: cap,
        since: KIT_SINCE[w.name] ?? (changedSince.get(rel)?.has(w.name) ? 'lane data' : null), accepted: ACCEPTED[w.name] ?? null,
        rule: state === 'old look' || state === 'turned by rule' ? rulePass((zw.get(w.name) ?? base.slice(w.start, w.end))) : null });
    }
  }
  for (const f of zinFiles.filter(f => !baseFiles.includes(f))) {
    const t = read(path.join(ROOT, 'interface', f)), kit = /GFX_zin_kit_/.test(t), ws = topWindows(t);
    for (const w of ws) {
      const own = owner.get(`interface/${f}`) ?? 'none yet (ZIN module)';
      const cap = CAP[f]?.[w.name] ?? null;
      rows.push({ file: `interface/${f}`, parent: ws[0]?.name, window: w.name, owner: own, state: ACCEPTED[w.name] ? 'accepted' : cap ? 'captured' : 'rebuilt', seen: seenOf(f),
        applied: kit ? 'ZIN window (kit)' : 'ZIN window', capture: cap, since: KIT_SINCE[w.name] ?? null, accepted: ACCEPTED[w.name] ?? null, rule: null });
    }
  }
  return rows;
}

const STATES = ['accepted', 'captured', 'rebuilt', 'framed', 'turned by rule', 'old look', 'hidden in ZIN'];
const by = (k, list) => list.reduce((m, r) => (m[r[k]] = (m[r[k]] ?? 0) + 1, m), {});
export function surfacesMarkdown(rows) {
  const L = [], st = by('state', rows), ow = by('owner', rows);
  L.push('# Every surface a player can reach, and where it stands (owner K190, the lead, 17 November 2026)', '');
  L.push('Generated by `surfaces.mjs` beside this file (`node docs/plans/interface_r3/surfaces.mjs`, rerun after every build; `tools/content/surfaces.test.mjs` fails when this file differs from it). Do not edit by hand.', '');
  L.push('The owner asked whether every surface will be fixed and cleaned at some point. This list gives that work an end and an order: one row for every top-level window of every `.gui` file the game reads for a ZIN player (each window, subwindow template, popup, list entry, tooltip window, map marker and counter, the frontend screens, the focus tree, the tech and doctrine screens, the designers, the peace conference, the ledger, the lobby), with its file, its owner, its state, when a player meets it, and what a rule-based pass would do for it.', '');
  L.push('**State** is measured from the applied files (the last build applied in this checkout), the lanes\' data and the capture index, not remembered:', '');
  L.push('- **old look**: the base game\'s layout, at most with its sprites reskinned (the applied ZIN file differs from the base one only in sprite names, or ZIN does not override the file).');
  L.push('- **rebuilt**: ZIN changed the window\'s layout (the applied file differs beyond sprite names, a lane\'s data lays the window out, or it is ZIN\'s own window), and no capture of the game shows it in that form.');
  L.push('- **captured**: rebuilt and shown in a capture of the nineteenth build (`d9b9b9207`; `capture/index.txt`), or a template drawn inside such a window; a window changed after that build ("Since b19") counts as rebuilt.');
  L.push("- **framed**: a base window put in the kit frame as a whole by an override's `frame` (the window grows by an inset, its content stands inside the frame's gilt bead), its children still in the base arrangement: the floor with a frame, not a real layout. Used only where the framed result passes the eye: a centred title plate, nothing on the frame's band that was meant for the body, no control within 8 px of the bead.");
  L.push('- **turned by rule**: the base game\'s layout, but at least one of its chrome sprites now draws a kit piece through the kit\'s rule pass (`kit.json` `rules`: textures written at the base paths); the rest of the window may still be old. A floor, not a composed screen; a held rule does not count (see "The rule pass" below).');
  L.push('- **accepted**: the lead accepted it in words (quoted in the column).');
  L.push('- **hidden in ZIN**: a screen ZIN does not open (achievements, the base tutorial, the subscription and career-profile screens, the developer nudge and AI trace, the credits view under ZIN\'s own credits), or dead UI: a window the game provably never opens (the message filters, which its binary does not name), with the evidence in its Capture column.', '');
  L.push('**Seen** is when a player meets the window in the first two hours of an ordinary game, by its file: **yes** (the top bar, the map\'s markers and counters, events, the windows of the bar\'s first buttons, the state view, the frontend, the pause menu and options), **likely** (the other window buttons, combat, the overviews, ZIN\'s own panels), **rare** (designers, the peace conference, the lobby and the rest), **never** (hidden screens, the base countries\' scripted windows). The rows are sorted by it.', '');
  L.push('**Rule pass** (old-look rows only): what swapping the base chrome sprites for kit pieces by rule would do, with no layout work, as the court lane did for its windows through `kitSwaps`: **chrome: kit by rule** (the window draws frames, plates, buttons, checkboxes or scroll parts: chrome by the reskin\'s class, a lane\'s `kitSwaps`, or the sprite\'s name; an estimate); **pictures only** (it draws only content pictures, whose look is the art lanes\'); **text only** (it draws no sprite). A rule pass changes the chrome, not the base layout\'s sizes and spacing.', '');
  // seen on these surfaces but not windows, so in no row below: noted by family (the lead, 18 November 2026)
  L.push('**Not windows** (seen on these surfaces, in no row below):', '', '- **Text icons:** the key caps the engine draws for a hotkey (the grey caps beside Supply, Resistance, Obedience and the other keyed rows of the map-mode list, and wherever a text names a key) are text icons in the base hand; the map-mode list itself is in the kit (kit.md, The map-mode column).', '');
  L.push('## Counts', '');
  L.push('| State | Windows |', '|---|---|'); for (const s of STATES) L.push(`| ${s} | ${st[s] ?? 0} |`); L.push(`| **all** | ${rows.length} |`, '');
  L.push('| Owner | Windows | ' + STATES.join(' | ') + ' |', '|---|---|' + STATES.map(() => '---').join('|') + '|');
  for (const [o, n] of Object.entries(ow).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))) { const s = by('state', rows.filter(r => r.owner === o)); L.push(`| ${o} | ${n} | ${STATES.map(x => s[x] ?? 0).join(' | ')} |`); }
  L.push('');
  L.push('| Seen | Windows | ' + STATES.join(' | ') + ' |', '|---|---|' + STATES.map(() => '---').join('|') + '|');
  for (const sn of SEEN_ORDER) { const rs = rows.filter(r => r.seen === sn), s = by('state', rs); L.push(`| ${sn} | ${rs.length} | ${STATES.map(x => s[x] ?? 0).join(' | ')} |`); }
  L.push('');
  // the work: the unowned old look, by parent screen, and what a rule pass would leave
  const un = rows.filter(r => (r.state === 'old look' || r.state === 'turned by rule') && r.owner === 'none yet'), parents = [...new Set(un.map(r => r.file))];
  const rp = by('rule', un), seenParents = sn => [...new Set(un.filter(r => r.seen === sn).map(r => r.file))].length;
  L.push('## The work left: the old look nobody owns yet', '');
  L.push(`${un.length} old-look windows belong to no lane. They are the templates, entries and popups of **${parents.length} parent screens** (one per \`.gui\` file): ${SEEN_ORDER.map(sn => `${seenParents(sn)} seen ${sn}`).join(', ')}.`, '');
  L.push(`A rule-based pass (the base chrome sprites swapped for kit pieces by rule, no layout) would turn **${rp['chrome: kit by rule'] ?? 0}** of them; **${rp['pictures only'] ?? 0}** draw only content pictures (the art lanes\' look) and **${rp['text only'] ?? 0}** only text, so nothing changes for them by rule. After the rule pass, the work left is layout: the base game\'s sizes and spacing (rule 6: labels at 16 px line height and up) in the parent screens a player sees, in this order:`, '');
  L.push('| Parent screen | Seen | Old-look windows | Turned by the rule | Pictures only | Text only |', '|---|---|---|---|---|---|');
  const pRows = parents.map(f => { const rs = un.filter(r => r.file === f), s = by('rule', rs); return { f, seen: rs[0].seen, n: rs.length, c: s['chrome: kit by rule'] ?? 0, p: s['pictures only'] ?? 0, t: s['text only'] ?? 0 }; })
    .sort((a, b) => SEEN_ORDER.indexOf(a.seen) - SEEN_ORDER.indexOf(b.seen) || b.n - a.n || a.f.localeCompare(b.f));
  for (const p of pRows) L.push(`| \`${p.f}\` | ${p.seen} | ${p.n} | ${p.c} | ${p.p} | ${p.t} |`);
  L.push('');
  // the rule pass's own ledger (the lead, 17 November 2026): the rules held back, and the windows no rim fits
  L.push('## The rule pass: held rules, and the windows that need a real layout', '');
  L.push('"Turned by rule" is a floor, not a composed screen: nothing of the base game\'s look is left in the chrome the rule writes, and the base arrangement stays. A rule stays in the build only where every window drawing its sprite is whole after it and passes the five rulings of 17 November (thin rim, no streaks, readouts as wells, thin small controls, no visible spacers); otherwise it is held and its windows keep the reskin, so they never count as turned.', '');
  L.push('**Held rules** (`kit.json` `rules.held`):', '');
  for (const h of KIT.rules?.held ?? []) L.push(`- \`${h.sprite}\`: ${h.why}`);
  L.push('');
  const fit = rimFor(KIT), lay = [...fit.values()].flatMap(f => f.layout);
  L.push(`**Windows for a real layout** (${lay.length}): a ground or body rule draws them, but a child comes within 4 px of the window's edge (or outside it), so no gilt rim fits and the rule lays the plain woad ground only (\`tools/content/lib/rim_lint.mjs\`; the base files' own positions):`, '');
  for (const [s, f] of [...fit].filter(([, f]) => f.layout.length).sort((a, b) => b[1].layout.length - a[1].layout.length || a[0].localeCompare(b[0])))
    L.push(`- \`${s}\` (${f.layout.length}): ${f.layout.map(w => `${w.window} (\`${w.file}\`, ${w.inset} px)`).join(', ')}`);
  L.push('');
  L.push('## Art debt under K152 (no round frames): ZIN\'s own pictures in rings', '');
  L.push('From `round_chrome_list.md` (the pictures drawn through script or the engine, which no `.gui` file names): 20 idea and spirit pictures (10 people emblems, `gfx/interface/ideas/zin_people_*`; 10 officer-corps spirits) and 55 other ZIN pictures in rings (18 `zin/round`, 12 autonomy, 10 faction miniatures, 7 research gates, 7 division counters, 1 technology picture), for the art lanes when they resume.', '');
  const notSeen = rows.filter(r => r.state === 'rebuilt').sort((a, b) => SEEN_ORDER.indexOf(a.seen) - SEEN_ORDER.indexOf(b.seen) || a.file.localeCompare(b.file));
  L.push(`## Rebuilt and not yet seen in the game (${notSeen.length})`, '', 'The next capture should show these first.', '');
  for (const f of [...new Set(notSeen.map(r => r.file))]) L.push(`- \`${f}\` (${notSeen.find(r => r.file === f).seen}): ${notSeen.filter(r => r.file === f).map(r => `${r.window}${r.since ? ` (${r.since})` : ''}`).join(', ')}`);
  L.push('', '## Every window, by when a player meets it, then by file', '');
  const files = [...new Set(rows.map(r => r.file))].sort((a, b) => SEEN_ORDER.indexOf(rows.find(r => r.file === a).seen) - SEEN_ORDER.indexOf(rows.find(r => r.file === b).seen) || a.localeCompare(b));
  for (const f of files) {
    const rs = rows.filter(r => r.file === f), s = by('state', rs);
    L.push(`### \`${f}\` (seen ${rs[0].seen}; ${rs.length}: ${STATES.filter(x => s[x]).map(x => `${s[x]} ${x}`).join(', ')})`, '');
    L.push('| Window | Owner | State | Applied file | Rule pass | Capture | Since b19 | Accepted |', '|---|---|---|---|---|---|---|---|');
    for (const r of rs) L.push(`| ${r.window} | ${r.owner} | ${r.state} | ${r.applied} | ${r.rule ?? ''} | ${r.capture ?? ''} | ${r.since ?? ''} | ${r.accepted ?? ''} |`);
    L.push('');
  }
  return L.join('\n') + '\n';
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const rows = surfacesRows();
  writeFileSync(OUT, surfacesMarkdown(rows), 'utf8');
  const s = by('state', rows);
  console.log(`surfaces.md: ${rows.length} windows; ${STATES.map(x => `${s[x] ?? 0} ${x}`).join(', ')}`);
}
