// The layer rule of ZIN's own panels (owner's brief of 21 November 2026, section 11: "Some windows open behind larger windows that are
// already active"; audit docs/plans/audit_20261121/interface.md section 3; docs/plans/ui_fixes/README.md).
//
// Engine facts this rule rests on (installed common/scripted_guis/_documentation.md lines 24 to 36; hoi4_wiki/scripted_gui_modding.md,
// Parent window):
// - a scripted GUI with no parent is its own container and draws "on top of most other UI elements", so a base screen opened later
//   (politics, the focus tree, research, decisions, the economy screens, the state view) opens under it;
// - `parent_window_token = top_bar` draws the window directly above the top bar's own elements, which is "lower in the drawing order than
//   most pop-up menus": every base screen, popup, event and tooltip opened later draws over it; the top bar container covers the whole
//   screen, so nothing is clipped;
// - no script effect can close a base screen and no trigger can read whether one is open, so "the newest window on top" can only be
//   reached by putting ZIN's panels in the base screens' own layer and out of their way.
//
// The rule:
// 1. Every ZIN panel (the windows the Aoaz bar, the Chronicle effect and the Road decision open) is parented to `top_bar`, the layer of
//    the Aoaz bar that opens it. A base screen or popup opened while a panel is open is drawn over it, never under it.
// 2. Every ZIN panel is a main window in the base game's sense (owner answer 180, 23 November 2026: "do like its in vanilla? Like the
//    main ui that is open gets closed when another main ui shows up?"): it stands where the base screens open, at the screen's left
//    edge with its top on the window line (WINDOW_TOP, the top bar's foot), so a base screen opened later draws over it in the same
//    place and it reads as replaced. No effect can close a base screen and no trigger can see one, so the other direction is drawn:
//    applyPanelCopies gives every panel one copy per main-window token (MAIN_TOKENS), parented to that window, which shows only while
//    that window is open and draws directly above it, so a panel opened over a base screen covers it in the same place. The gap the
//    engine leaves (the lead's acceptance, 23 November 2026): a panel covered by a base screen stays open under it and shows again when
//    that screen closes; a window with no token (the intelligence court, the overviews, the league) hosts no copy, so a panel opened
//    over one of them stays under it. On the smallest screen (1280 x 720) a panel ends on the screen when it is at most MAX_PANEL_H
//    tall (interface audit of 21 November 2026, finding 27); lists page at ROWS rows (lib/mech_court_gui.mjs) so that no list makes a
//    panel taller. A panel is at least MIN_PANEL_W wide, politics' width, the widest base screen at that place, so a panel opened over
//    any base screen covers it whole and none of it shows beside the panel (ui-b's court panels at 840, 23 November 2026).
// 3. The panels are mutually exclusive: opening one closes every other (closeOtherPanels), whichever button, effect or decision opens it.
// 4. The super-event window stays independent and on top: it fills the screen and is closed by its own button.
// 5. Windows that belong to a base screen (the realm part of politics) take that screen's token and live and die with it.

// Every ZIN panel's open flag and window: the one list the Aoaz bar, the panel builders, the Chronicle and the Road read.
import { WINDOW_TOP } from '../modules/ui_layout.mjs';
import { statements } from '../modules/decision_conditions.mjs';

export const PANELS = [
  { flag: 'zin_realm_open', window: 'zin_realm_window' },
  { flag: 'zin_ui_court_open', window: 'zin_court_window' },
  { flag: 'zin_ui_council_open', window: 'zin_council_window' },
  { flag: 'zin_ui_mistake_open', window: 'zin_mistake_window' },
  { flag: 'zin_ui_dominion_open', window: 'zin_dominion_window' },
  { flag: 'zin_ui_watch_open', window: 'zin_watch_window' },
  { flag: 'zin_ui_strait_open', window: 'zin_strait_window' },
  { flag: 'zin_ui_horde_open', window: 'zin_horde_window' },
  { flag: 'zin_ui_accord_open', window: 'zin_accord_window' },
  { flag: 'zin_chr_open', window: 'zin_chronicle_window' },
  { flag: 'zin_ui_road_open', window: 'zin_road_window' },
];
export const PANEL_FLAGS = PANELS.map(p => p.flag);
// Windows that are deliberately independent (rule 4) or tied to a base screen (rule 5).
export const ON_TOP = ['zin_super_event_window'];
export const BASE_PARENTED = { zin_politics_realm_window: 'politics_tab', zin_politics_realm_page_window: 'politics_tab' };

export const LAYER = {
  token: 'top_bar',
  orientation: 'upper_left',
  // where the base screens open: the screen's left edge, the top on the window line (modules/ui_layout.mjs WINDOW_TOP)
  left: 0,
  top: WINDOW_TOP,
  // the smallest screen's height (1280 x 720)
  minScreenH: 720,
};
// The main windows a scripted GUI can be parented to (common/scripted_guis/_documentation.md, parent_window_token): the screens the top
// bar's buttons open at the left edge. A panel gets one copy per token (applyPanelCopies).
export const MAIN_TOKENS = ['politics_tab', 'national_focus', 'technology_tab', 'diplomacy_tab', 'trade_tab', 'construction_tab', 'production_tab', 'deployment_tab', 'logistics_tab', 'decision_tab'];
export const copyName = (gui, token) => `${gui}_over_${token}`;
// The tallest panel that ends on the smallest screen.
export const MAX_PANEL_H = LAYER.minScreenH - LAYER.top;
// the widest base screen at the panel place: politics (interface/countrypoliticsview.gui, 840 wide)
export const MIN_PANEL_W = 840;
// The kit frame's band under a panel's last content (lib/mech_court_gui.mjs LAYOUT: gap 12 and the bead taken as 56).
export const PANEL_FOOT = 68;

// The scripted GUI line that puts a panel in the base screens' layer.
export const panelParent = () => `parent_window_token = ${LAYER.token}`;
// Position and orientation of a panel w x h: the base screens' place, the left edge and the window line, at every resolution.
export const panelPlacement = (w, h) => ({ orientation: LAYER.orientation, x: LAYER.left, y: LAYER.top, w, h });
// The effect lines that close every panel but the one opening.
export const closeOtherPanels = flag => PANEL_FLAGS.filter(f => f !== flag).map(f => `clr_country_flag = ${f}`);

// Checks over built text (used by tests/ui_layers.test.mjs): every player_context scripted GUI that shows one of the PANELS windows is
// parented to top_bar; every window of PANELS uses the placement; every effect that sets a panel flag clears every other panel flag
// in the same block.
export function layerProblems(files) {
  const out = [];
  const windows = new Map(PANELS.map(p => [p.window, p.flag]));
  for (const [path, text] of files) {
    if (path.startsWith('common/scripted_guis/')) {
      for (const m of text.matchAll(/window_name = "([^"]+)"/g)) {
        const at = m.index, start = text.lastIndexOf('context_type', at), next = text.indexOf('context_type', at);
        const head = text.slice(start, next < 0 ? undefined : next);
        const parent = /parent_window_(?:token|name) = "?([A-Za-z0-9_]+)/.exec(head.slice(0, head.indexOf('visible') < 0 ? undefined : head.indexOf('visible')))?.[1] ?? null;
        const w = m[1];
        // a panel's copy over a main window (rule 2) is parented to that window's token: the scripted GUI's own name says which
        const guiName = [...text.slice(0, at).matchAll(/([A-Za-z0-9_]+)\s*=\s*\{\s*\n\s*context_type/g)].pop()?.[1] ?? '';
        const copyOf = /_over_([a-z_]+)$/.exec(guiName);
        if (windows.has(w) && copyOf && MAIN_TOKENS.includes(copyOf[1]) && parent === copyOf[1]) continue;
        if (windows.has(w) && parent !== LAYER.token) out.push(`${path}: ${w} is not parented to ${LAYER.token} (${parent ?? 'no parent'})`);
        if (BASE_PARENTED[w] && parent !== BASE_PARENTED[w]) out.push(`${path}: ${w} is not parented to ${BASE_PARENTED[w]}`);
        if (!windows.has(w) && !ON_TOP.includes(w) && !BASE_PARENTED[w] && !parent && /context_type = player_context/.test(head)) out.push(`${path}: ${w} is an independent window outside the layer rule`);
      }
    }
    if (path.startsWith('interface/')) {
      for (const [w] of windows) {
        const at = text.indexOf(`name = "${w}"`);
        if (at < 0) continue;
        const head = text.slice(at, text.indexOf('{', text.indexOf('background', at)) + 1 || at + 400);
        const size = /size = \{ width = (\d+) height = (\d+) \}/.exec(head), pos = /position = \{ x = (-?\d+) y = (-?\d+) \}/.exec(head);
        const want = size && panelPlacement(Number(size[1]), Number(size[2]));
        if (!want || !new RegExp(`orientation = ${want.orientation}\\b`).test(head) || Number(pos?.[1]) !== want.x || Number(pos?.[2]) !== want.y) out.push(`${path}: ${w} does not stand at the panel place (${want ? `${want.orientation} ${want.x} ${want.y}` : 'no size'})`);
        if (size && Number(size[2]) > MAX_PANEL_H) out.push(`${path}: ${w} (${size[2]} px tall) runs past the foot of a ${LAYER.minScreenH} px screen (at most ${MAX_PANEL_H})`);
        if (size && Number(size[1]) < MIN_PANEL_W) out.push(`${path}: ${w} (${size[1]} px wide) leaves a base screen showing beside it (at least ${MIN_PANEL_W}, politics' width)`);
      }
    }
    // every block that sets a panel flag clears the others
    for (const flag of PANEL_FLAGS) {
      for (const m of text.matchAll(new RegExp(`set_country_flag = ${flag}\\b`, 'g'))) {
        const open = text.lastIndexOf('{', m.index), body = text.slice(open, m.index);
        const missing = PANEL_FLAGS.filter(f => f !== flag && !body.includes(`clr_country_flag = ${f}`));
        if (missing.length) out.push(`${path}: opening ${flag} leaves ${missing.join(', ')} open`);
      }
    }
  }
  return out;
}

// The copies (rule 2): after every module has staged its scripted GUIs, each panel's scripted GUI parented to top_bar gets one copy per
// main-window token, the same definition under the name <gui>_over_<token> with that token as its parent, in the same scripted_gui
// block. Returns the number of copies; a panel that ends with a missing copy is a build error (panelCopyProblems).
export function applyPanelCopies(staged) {
  const windows = new Set(PANELS.map(p => p.window));
  let copies = 0;
  for (const [rel, buf] of [...staged.files]) {
    if (!/^common\/scripted_guis\/.*\.txt$/.test(rel)) continue;
    const src = buf.toString('utf8');
    const parts = [];
    let at = 0, changed = false;
    for (const top of statements(src)) {
      if (top.key !== 'scripted_gui' || !top.block) continue;
      const add = [];
      for (const g of statements(src, ...top.block)) {
        if (!g.block || g.key.includes('_over_')) continue;
        const body = src.slice(g.start, g.end);
        const w = /window_name\s*=\s*"([^"]+)"/.exec(body)?.[1];
        if (!windows.has(w) || !/parent_window_token\s*=\s*top_bar\b/.test(body)) continue;
        for (const token of MAIN_TOKENS) if (!src.includes(`${copyName(g.key, token)} =`)) add.push(body.replace(g.key, copyName(g.key, token)).replace(/parent_window_token\s*=\s*top_bar\b/, `parent_window_token = ${token}`));
      }
      if (!add.length) continue;
      parts.push(src.slice(at, top.block[1]), add.map(t => `\t${t}\n`).join(''));
      at = top.block[1];
      copies += add.length; changed = true;
    }
    if (!changed) continue;
    parts.push(src.slice(at));
    staged.files.set(rel, Buffer.from(parts.join(''), 'utf8'));
  }
  return copies;
}
// Every panel window has its top_bar scripted GUI and one copy per main-window token, each parented to its token.
export function panelCopyProblems(files) {
  const out = [];
  const seen = new Map(PANELS.map(p => [p.window, new Set()]));
  for (const [rel, buf] of files) {
    if (!/^common\/scripted_guis\/.*\.txt$/.test(rel)) continue;
    const src = typeof buf === 'string' ? buf : buf.toString('utf8');
    for (const top of statements(src)) if (top.key === 'scripted_gui' && top.block) for (const g of statements(src, ...top.block)) {
      if (!g.block) continue;
      const body = src.slice(g.start, g.end), w = /window_name\s*=\s*"([^"]+)"/.exec(body)?.[1];
      if (!seen.has(w)) continue;
      const parent = /parent_window_token\s*=\s*([A-Za-z0-9_]+)/.exec(body)?.[1];
      seen.get(w).add(parent);
    }
  }
  for (const [w, parents] of seen) {
    if (!parents.size) continue;
    const missing = [LAYER.token, ...MAIN_TOKENS].filter(t => !parents.has(t));
    if (missing.length) out.push(`${w}: no scripted GUI parented to ${missing.join(', ')}`);
  }
  return out;
}
