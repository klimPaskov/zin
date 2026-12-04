// The K172 top bar grid (owner decision K172; interface round 3, docs/plans/interface_r3/05_topbar_rebuild.md): every position of
// interface/topbar.gui and interface/alerts.gui computed from the numbers of data/ui/topbar_k156.json `layout` and `flag`, so the bar has
// one grid in one place. The sprites are cut by modules/ui_topbar.mjs.
//
//   topbarCells(data)      -> [{ row, name, cell: {x, y, w, h}, drawn: {x, y, w, h} }]: every cell of the bar and what is drawn in it, in
//                             the top bar window frame (screen = frame + layout.origin); right-anchored rows count x from the right edge
//   topbarOverrides(data)  -> { 'interface/topbar.gui': override, 'interface/alerts.gui': override } in the form of data/ui/military_ui.json
//
// The rows (K172):
//   the banner     a ZIN masked flag exactly the niche's measured opening (GFX_zin_tb_flag, its mask the opening's own shape)
//   values         the cloth row: one cell per value (an icon box of one size, each icon fitted and centred in it, the figure at one offset,
//                  the figure box as wide as the value's widest real figure), groups parted by a carved divider, the ratio bars under
//                  their figures
//   buttons        the rail row: the fourteen window buttons in one cell size at one pitch, four groups parted by a gap
//   right cells    the music list and the achievements on rail cells of the same size just before the end piece
//   speed          the speed arrows and candles in one row of cells under the date plate
//   alerts         under the bar, right of the age strip, on the base game's alert cells (interface/alerts.gui)
import { DATA, BASE } from './ui_topbar.mjs';
import { X10, X10_ON, x10Geometry, labelSprite, alertTierGeometry } from './ui_topbar_x10.mjs';

const pos = (x, y) => `{ x = ${x} y = ${y} }`;
const OFF = pos(-9000, -9000);
const rect = (x, y, w, h) => ({ x, y, w, h });
// a picture of w x h fitted to a square box (scaled to its longer side) and centred in it; positions to whole pixels
export const fitInBox = (box, w, h) => { const s = Math.min(box / w, box / h); return { s: Math.round(s * 1000) / 1000, w: w * s, h: h * s, dx: Math.round((box - w * s) / 2), dy: Math.round((box - h * s) / 2) }; };

/** Every cell of the bar, by row, and what is drawn in it. */
export function topbarCells(data = DATA) {
  const L = data.layout, out = [];
  // the banner
  const o = data.flag.opening;
  out.push({ row: 'flag', name: 'player_flag', cell: rect(o.x, o.y, o.w, o.h), drawn: rect(o.x, o.y, o.w, o.h) });
  // the values
  // K188: placed on the ink. x runs along the ink: each icon's box is set so its ink starts at x, its figure so the figure's ink starts
  // inkGap after the icon's ink; the next value's icon ink starts gap after the widest figure's ink, a divider stands groupGap after it
  const V = L.values;
  let x = null;
  const dividers = [];
  for (const [g, group] of V.groups.entries()) {
    for (const [i, v] of group.entries()) {
      const ix = v.iconInk, fx = v.figureInk, f = fitInBox(V.box, v.size[0], v.size[1]);
      if (x === null) x = V.x + ix[0];
      const bx = x - ix[0], tx = bx + ix[1] + V.inkGap - fx[0], end = tx + fx[1];
      out.push({ row: 'values', name: v.key, group: g, icon: v.icon, scale: f.s, cell: rect(bx, V.boxTop, tx + v.figure - bx, V.box), box: rect(bx, V.boxTop, V.box, V.box),
        drawn: rect(bx + f.dx, V.boxTop + f.dy, f.w, f.h), text: rect(tx, V.textY, v.figure, V.textHeight), ink: { icon: [bx + ix[0], bx + ix[1]], figure: [tx + fx[0], end] }, item: v });
      x = end + (i < group.length - 1 ? V.gap : 0);
    }
    if (g < V.groups.length - 1) { dividers.push(x + V.groupGap); x += V.groupGap * 2 + V.divider; }
  }
  for (const [i, dx] of dividers.entries()) out.push({ row: 'dividers', name: `zin_tb_divider_${i + 1}`, cell: rect(dx, Math.round((L.rows.cloth[0] + L.rows.cloth[1]) / 2 - data.divider.height / 2), V.divider, data.divider.height) });
  // the window buttons
  const B = L.buttons, [CW, CH] = B.cell;
  let k = 0;
  for (const [g, group] of B.groups.entries()) for (const key of group) {
    // a pitch may be fractional (the concept's 53.42, owner answer 208): each cell at its rounded place, so the pitches differ by 1 px at most
    const cx = Math.round(B.x + k * B.pitch + g * B.groupGap);
    out.push({ row: 'buttons', name: key, group: g, index: k, cell: rect(cx, B.y, CW, CH), drawn: rect(cx + Math.round((CW - B.emblem) / 2), B.y + Math.round((CH - B.emblem) / 2), B.emblem, B.emblem) });
    k++;
  }
  // the speed control (x in the end piece)
  const S = L.speed, start = S.plateCentre - (7 * S.pitch + 2 * S.gap) / 2;
  const speed = [['button_speeddown', S.arrow], ...[1, 2, 3, 4, 5].map(n => [`button_speedstep${n}`, S.candle]), ['button_speedup', S.arrow]];
  for (const [i, [name, [w, h]]] of speed.entries()) {
    const cx = start + i * S.pitch + (i > 0 ? S.gap : 0) + (i > 5 ? S.gap : 0);
    // every control stands on the row's baseline (its foot), centred across its cell
    out.push({ row: 'speed', name, cell: rect(cx, S.baseline - S.height, S.pitch, S.height), drawn: rect(cx + Math.floor((S.pitch - w) / 2), S.baseline - h, w, h), inEnd: true });
  }
  // the round buttons on the end piece's carved finial, in columns of one cell size (x from the right edge), each scaled to the cell
  const E = L.end, EB = E.buttons;
  for (const col of EB.columns) for (const [i, name] of col.names.entries()) {
    const [cw, ch] = EB.size ?? [EB.cell, EB.cell], cell = rect(col.x, col.rows[i], cw, ch);
    out.push({ row: 'scroll', name, column: col.x, cell, drawn: cell, scale: Math.round(EB.cell / EB.native[name] * 1000) / 1000, fromRight: true });
  }
  // the alerts (screen positions): the first row of cells from the start to the end position
  const A = L.alerts;
  for (let i = 0, ax = A.x; ax + A.cell[0] <= L.reference[0] - A.endFromRight; i++, ax += A.pitch[0]) out.push({ row: 'alerts', name: `alert_${i + 1}`, cell: rect(ax, A.y, A.cell[0], A.cell[1]), screen: true });
  return out;
}

/** The top bar and alerts overrides (the form of data/ui/military_ui.json `overrides`). */
export function topbarOverrides(data = DATA) {
  const L = data.layout, cells = topbarCells(data), [CW, CH] = L.buttons.cell, TW = L.end.width, H = data.bar.height;
  const by = (row, name) => cells.find(c => c.row === row && c.name === name);
  const replace = {
    background: { spriteType: 'GFX_zin_tb_bar' },
    player_flag: { quadTextureSprite: 'GFX_zin_tb_flag' },
    land_xp_bg: { quadTextureSprite: 'GFX_tiled_window_transparent' }, navy_xp_bg: { quadTextureSprite: 'GFX_tiled_window_transparent' },
    air_xp_bg: { quadTextureSprite: 'GFX_tiled_window_transparent' }, cp_bg: { quadTextureSprite: 'GFX_tiled_window_transparent' },
    threat_button: { Orientation: 'UPPER_LEFT' }, threat_icon_glow: { Orientation: 'UPPER_LEFT' }, threat_value_button: { Orientation: 'UPPER_RIGHT', spriteType: 'GFX_zin_tb_gd_plaque', quadTextureSprite: 'GFX_zin_tb_gd_plaque' }, threat_value: { Orientation: 'UPPER_LEFT' }, DateText: { font: L.end.dateFont },
    button_speeddown: { quadTextureSprite: 'GFX_zin_tb_speed_down' }, button_speedup: { quadTextureSprite: 'GFX_zin_tb_speed_up' },
  };
  for (const [key, el] of Object.entries(L.buttons.elements)) replace[el.name] = { quadTextureSprite: `GFX_zin_tb_${key}`, ...(el.origin === 0 ? { Orientation: 'UPPER_LEFT' } : {}) };
  // an alert light of the bar's own (data.alertGlows) in place of the base game's halo
  for (const el of Object.values(L.buttons.elements)) if (el.glow?.sprite) replace[el.glow.name] = { spriteType: el.glow.sprite };
  // the finial buttons in the bar's own lozenges (data.finial) in place of the base game's round ones
  for (const b of data.finial?.buttons ?? []) replace[b.name] = { quadTextureSprite: `GFX_zin_tb_${b.key}` };
  for (let n = 1; n <= 5; n++) replace[`button_speedstep${n}`] = { quadTextureSprite: `GFX_zin_tb_speed_${n}` };
  const raw = {}, setRaw = {};

  // the banner: the opening exactly, no scale (a masked flag draws at its mask's size); the observer's eye centred on it
  const flag = by('flag', 'player_flag').drawn;
  raw.player_flag = { position: pos(flag.x, flag.y) };
  const eye = L.observerEye;
  raw.observer_flag_overlay = { position: pos(Math.round(flag.x + (flag.w - eye[0]) / 2), Math.round(flag.y + (flag.h - eye[1]) / 2)) };

  // the values
  const V = L.values, cloth = L.rows.cloth;
  for (const c of cells.filter(c => c.row === 'values')) {
    const v = c.item, figure = { format: 'left', maxWidth: String(v.figure), maxHeight: String(V.textHeight) };
    replace[v.key] = { ...(replace[v.key] ?? {}), font: V.figureFace };
    // an icon the bar cuts at the box's own size (the experience icons, modules/ui_topbar.mjs xpIcons)
    if (v.sprite) replace[v.icon] = { spriteType: v.sprite };
    if (v.window) {
      // the experience values sit in small windows of their own: the window is the cell, its children count from it
      raw[v.window] = { position: pos(c.cell.x, cloth[0]), size: `{ width=${c.cell.w} height=${cloth[1] - cloth[0]} }` };
      raw[v.icon] = { position: pos(c.drawn.x - c.cell.x, c.drawn.y - cloth[0]) };
      raw[v.key] = { position: pos(c.text.x - c.cell.x, V.textY - cloth[0]), ...figure };
    } else {
      raw[v.icon] = { position: pos(c.drawn.x, c.drawn.y) };
      raw[v.key] = { position: pos(c.text.x, c.text.y), ...figure };
    }
    setRaw[v.icon] = { scale: String(c.scale) };
    if (v.glow) { raw[v.glow] = { position: pos(Math.round(c.drawn.x - v.glowPad * c.scale), Math.round(c.drawn.y - v.glowPad * c.scale)) }; setRaw[v.glow] = { scale: String(c.scale) }; }
    if (v.button) raw[v.button] = { position: pos(c.text.x, c.text.y) };
    // the ratio bar: ZIN's thin bar (GFX_zin_tb_value_bar, the kit's bar trough and fill, modules/ui_topbar.mjs) under its figure, inside the figure box
    if (v.bar) { raw[v.bar] = { position: pos(c.text.x, V.barY) }; replace[v.bar] = { spriteType: 'GFX_zin_tb_value_bar' }; }
  }
  for (const n of [...L.parked, ...L.parkedCounters]) raw[n] = { position: OFF };

  // the window buttons: the menu window starts at the first cell; each button counts from its container's origin
  const Bt = L.buttons;
  raw.country_menu_window = { position: pos(Bt.x, Bt.y), size: `{ width=100%% height=${CH} }` };
  raw.faction_button_container = { position: pos(0, 0), size: `{ width=${CW} height=${CH} }` };
  const slot = key => by('buttons', key).cell.x - Bt.x;
  for (const [key, el] of Object.entries(Bt.elements)) {
    // faction_button is the first cell itself (the base game sets it 1 px above its container, which would leave it)
    raw[el.name] = { position: el.name === 'faction_button' ? pos(0, 0) : pos(slot(key) - el.origin, 0) };
    // a glow (the base game's 55 x 41 halo) centred on its cell
    if (el.glow) raw[el.glow.name] = { position: pos(Math.round(slot(key) - el.origin + (CW - el.glow.size[0]) / 2), Math.round((CH - el.glow.size[1]) / 2)) };
    // one counter per button, at the cell's upper right
    for (const badge of el.badges ?? []) {
      const y = Bt.badge.y;
      if (badge.bg) raw[badge.bg] = { position: pos(slot(key) - el.origin + CW - Bt.badge.dx, y) };
      if (badge.figure) raw[badge.figure] = { position: pos(slot(key) - el.origin + CW - Bt.badge.figureDx, y) };
    }
  }
  // the faction's initiative at the faction cell's upper right, inside the cell (its 30 x 24 box is centre-anchored to the 52 x 30
  // container, which clips what leaves it)
  raw.initiative_text = { position: pos(CW - 30 - CW / 2, -CH / 2) };

  // the music commands slide out under the bar, at the right, below the music list on the end piece
  raw.toggle_music_commands_win = { position: pos(L.end.musicX, H), show_position: pos(L.end.musicX, H) };

  // the end piece: the date on its plate, the speed row under it, the round buttons on its scroll
  const E = L.end;
  raw.time_control_window = { position: pos(-TW, 0), size: `{ width=${TW} height=${H} }` };
  // the Gathering Dark's plaque (K186): the engine's tension button wears it, right-anchored like the carved end, gap before it; ZIN's meter
  // shows on it through the Aoaz bar's scripted window (modules/ui.mjs). The engine's own icon, glow and figure are parked (layout.parked).
  raw.threat_value_button = { position: pos(-(TW + data.gd.gap + data.gd.size[0]), data.gd.y), size: `{ x=${data.gd.size[0]} y=${data.gd.size[1]} }` };
  // the meter's tooltip on the button (its lantern and figure, laid over it by the strip's window, are click-through): the engine may set
  // its own tension tooltip from code over this one; the next capture shows which
  setRaw.threat_value_button = { pdx_tooltip: '"ZIN_AOAZ_GD_TT"' };
  // the pause plate (K186): the paused band is the kit's crimson (kit.json engine, date_pause_button.dds) at the base file's scale; while the
  // game runs the button keeps its place and its click (and Space) but draws nothing: the clear tile at the band's drawn size
  for (const n of ['pause_button_date', 'pause_button_date_paused']) raw[n] = { position: pos(E.plate.x - TW, E.plate.y) };
  setRaw.pause_button_date_paused = { scale: String(E.plate.scale) };
  replace.pause_button_date = { quadTextureSprite: 'GFX_tiled_window_transparent' };
  setRaw.pause_button_date = { size: `{ x=${Math.round(206 * E.plate.scale)} y=${Math.round(28 * E.plate.scale)} }` };
  raw.DateText = { position: pos(E.date.x - TW, E.date.y), format: 'centre', maxWidth: String(E.date.w), maxHeight: String(E.date.h) };
  for (const c of cells.filter(c => c.row === 'speed' || c.row === 'scroll')) raw[c.name] = { position: pos(c.drawn.x, c.drawn.y) };
  for (const c of cells.filter(c => c.row === 'scroll')) setRaw[c.name] = { scale: String(c.scale) };

  const dividers = cells.filter(c => c.row === 'dividers');
  const lines = ['\t\ticonType = {', '\t\t\tname = "zin_tb_bar_end"', '\t\t\tspriteType = "GFX_zin_tb_bar_end"', `\t\t\tposition = { x = ${-TW} y = 0 }`, '\t\t\tOrientation = "UPPER_RIGHT"', '\t\t\talwaystransparent = yes', '\t\t}'];
  for (const d of dividers) lines.push('\t\ticonType = {', `\t\t\tname = "${d.name}"`, '\t\t\tspriteType = "GFX_zin_tb_divider"', `\t\t\tposition = ${pos(d.cell.x, d.cell.y)}`, '\t\t\talwaystransparent = yes', '\t\t}');

  // x10 (data/ui/topbar_x10.json, off until the owner has seen it; ui_topbar_x10.mjs x10Geometry): the watched values on pale labels in
  // dark ink, each sign outside at its label's left end and overlapping it, the three groups on plaques anchored left, centre and right
  // over the beam; the lesser values on pale labels in the second row, right-anchored before the corner; the corner drawn to its full depth
  // with the date on a woad well over its plate
  const x10Names = [];
  if (X10_ON) {
    const XL = X10.layout, PQ = XL.plaque, U = XL.upper, LS = XL.lesser, sized = (piece, w, h) => `GFX_econ_${piece}_${w}x${h}`;
    const icon = (name, sprite, x, y, orient = 'UPPER_LEFT', key = 'quadTextureSprite') => { x10Names.push(name); lines.push('\t\ticonType = {', `\t\t\tname = "${name}"`, `\t\t\t${key} = "${sprite}"`, `\t\t\tposition = ${pos(x, y)}`, `\t\t\tOrientation = "${orient}"`, '\t\t\talwaystransparent = yes', '\t\t}'); };
    const X = x10Geometry(data, BASE), orientText = (name, o) => { setRaw[name] = { ...(setRaw[name] ?? {}), Orientation: `"${o}"` }; };
    // b13: the flag housing is its own sprite, deeper than the bar, laid first so the flag stands over it (ui_topbar_x10.mjs housing.sprite)
    // the alert tier's left end (X10.alertTier), laid before the housing so the housing's carved base stands over it
    const AG = alertTierGeometry();
    if (AG) icon('zin_tb_alert_cap_left', 'GFX_zin_tb_alert_cap_left', L.alerts.x + AG.leftCapX, L.alerts.y + X10.alertTier.y, 'UPPER_LEFT', 'spriteType');
    if (X10.housing.sprite) icon('zin_tb_x10_housing', 'GFX_zin_tb_housing', 0, 0, 'UPPER_LEFT', 'spriteType');
    for (const [gi, g] of X.upper.entries()) {
      // b1 has no plaques: its labels stand on the bare walnut of the upper tier (plaque.piece null)
      if (PQ.piece) icon(`zin_tb_x10_plaque_${gi + 1}`, sized(PQ.piece, g.w, PQ.height), g.X0, PQ.y, g.orient);
      for (const c of g.vals) {
        const v = c.v, [lx, ly, lw, lh] = c.label;
        icon(`zin_tb_x10_label_${v.key}`, labelSprite(lw, lh), g.X0 + lx, ly, g.orient, 'spriteType');
        replace[v.icon] = { ...(replace[v.icon] ?? {}), Orientation: g.orient };
        // the sign at the upper row's sign size (b1: smaller than the icon box, to sit in its label's well), centred in that square
        // concept mode (owner answer 208): the sign at the concept's own size
        const signPx = X10.concept ? X10.concept.sign : U.sign;
        if (signPx !== V.box) { const f = fitInBox(signPx, v.size[0], v.size[1]); setRaw[v.icon] = { scale: String(f.s) }; raw[v.icon] = { position: pos(g.X0 + c.sign[0] + f.dx, c.sign[1] + f.dy) }; }
        else raw[v.icon] = { position: pos(g.X0 + c.sign[0], c.sign[1]) };
        replace[v.key] = { ...(replace[v.key] ?? {}), font: U.face };
        raw[v.key] = { position: pos(g.X0 + c.text[0], c.text[1]), format: 'centre', maxWidth: String(c.text[2]), maxHeight: String(V.textHeight) };
        orientText(v.key, g.orient);
        // the ratio bar under its pill's foot, not over the pill (concept mode: the pill row's top and height; the bar's 4 px end in the rail)
        if (v.bar) { raw[v.bar] = { position: pos(g.X0 + c.text[0], X10.concept ? X10.concept.valueRow.top + X10.concept.valueRow.h + 1 : V.barY) }; orientText(v.bar, g.orient); }
      }
    }
    raw.time_control_window.size = `{ width=${TW} height=${XL.cornerHeight} }`;
    // a bar in tiers (b1, b13): the bar's window at the screen's corner, not the base game's (-4, -1), so the bar's foot is the window line
    // (modules/ui_layout.mjs WINDOW_TOP, the tiers' sum) on the screen and every x of its data is a screen x (the owner's seam, 22 November
    // 2026: the base game's y -1 left a line of map between the bar's foot and every window)
    if (X10.tiers) raw.topbar = { position: pos(0, 0) };
    const DW = XL.dateWell;
    // b1's corner art holds its own woad date well (dateWell null)
    if (DW) icon('zin_tb_x10_date_well', sized(DW.piece, DW.at[2], DW.at[3]), -(TW - DW.at[0]), DW.at[1], 'UPPER_RIGHT');
    const all = BASE.layout.values.groups.flat(), LO = LS.anchor === 'left' ? 'UPPER_LEFT' : 'UPPER_RIGHT';
    for (const c of X.lesser) {
      const v = all.find(x => x.key === c.key), s = String(Math.round((X10.concept ? X10.concept.lesserSign : LS.sign) / V.box * 1000) / 1000), [lx, ly, lw, lh] = c.label;
      const figure = { format: 'centre', maxWidth: String(c.text[2]), maxHeight: String(LS.textHeight) };
      icon(`zin_tb_x10_label_${c.key}`, labelSprite(lw, lh), lx, ly, LO, 'spriteType');
      replace[v.key] = { ...(replace[v.key] ?? {}), font: LS.face };
      // the value's own sign (the bar's value icons, cut at the icon box's size), not the base game's
      if (v.sprite) replace[v.icon] = { ...(replace[v.icon] ?? {}), spriteType: v.sprite };
      setRaw[v.icon] = { scale: s };
      if (v.window) {
        // the experience values sit in small windows of their own: the window spans the sign and the label, its children count from it
        // a window takes the orientation unquoted, as the base game's time_control_window writes it (quoted, the game refuses it: b33
        // error log, "Not a valid orientation", and the window falls back to the screen's left, off screen with its sign and figure)
        const wx = c.sign[0], wy = ly;
        raw[v.window] = { position: pos(wx, wy), size: `{ width=${lx + lw - wx} height=${lh} }`, Orientation: LO };
        raw[v.icon] = { position: pos(0, c.sign[1] - wy) };
        raw[v.key] = { position: pos(c.text[0] - wx, c.text[1] - wy), ...figure };
      } else {
        replace[v.icon] = { ...(replace[v.icon] ?? {}), Orientation: LO };
        orientText(v.key, LO);
        raw[v.icon] = { position: pos(c.sign[0], c.sign[1]) };
        raw[v.key] = { position: pos(c.text[0], c.text[1]), ...figure };
        if (v.bar) raw[v.bar] = { position: OFF };
      }
    }
  }

  // the alerts: interface/alerts.gui places its first alert at screen = position + (-1, +1)
  const A = L.alerts, first = pos(A.x + 1, A.y - 1);
  return {
    'interface/topbar.gui': {
      min: 0,
      windows: [],
      note: 'The K174 top bar on the K172 grid (interface round 3; docs/plans/interface_r3/05_topbar_rebuild.md): generated by modules/ui_topbar_layout.mjs from data/ui/topbar_k156.json `layout`, laid for 1600 x 900 at the top bar height of the kit (data/ui/kit.json screen.topBarHeight, 92 px since K174: the windows open under it). One carved bar in levels (modules/ui_topbar.mjs) with its carved end at the right edge. The banner fills the niche opening exactly. The cloth row holds one cell per value (one icon box, the figure at one offset, the cell as wide as the widest real figure), groups parted by carved dividers, then world tension; the rail row holds the fourteen window buttons in one cell size at one pitch in four groups (realm, study and envoys, craft, host), each lit across its cell when its window is open, with their counters at the cell\'s upper right; the music list and the achievements sit with the menu, help and dismissed-alerts buttons in two columns of 17 px cells on the carved finial of the end piece. The date sits on the plate of the carved end, the speed arrows and candles in one row of cells under it, the round buttons on its finial. The alerts hang under the bar (interface/alerts.gui). Every element name the engine needs is kept; the old value cells, the nuke counter and the army tray are parked off screen as the base game parks unused elements.',
      replace,
      setRaw,
      raw,
      insertAfter: [{ after: 'background', names: ['zin_tb_bar_end', ...dividers.map(d => d.name), ...x10Names], lines }],
    },
    'interface/alerts.gui': {
      min: 0,
      windows: [],
      note: 'The alerts under the K156 top bar, right of the age strip, on the base game\'s alert cells (K172; generated by modules/ui_topbar_layout.mjs from data/ui/topbar_k156.json `layout.alerts`). The base game starts them on its own bar at x 662 or 718; ZIN hangs them under its bar and ends them before the right-hand windows.',
      raw: { alerticon_startposition: { position: first }, alerticon_startposition_extended: { position: first },
        alerticon_offset: { position: pos(A.pitch[0], A.pitch[1]) }, alerticon_endposition: { position: pos(A.endFromRight, 0) } },
      // the alert counter's figure is filled by the engine; its placeholder "n" is not a localisation key
      placeholderTexts: ['n'],
      // the alert tier (X10.alertTier; map chrome option 2): every alert and diplomatic request window draws its plank and the carved end
      // past it, first so its own cell stands over them, unclipped so the end shows outside the window
      ...(X10_ON && alertTierGeometry() ? (() => {
        const AT = X10.alertTier, AG = alertTierGeometry(), plank = (w) => [`\t\ticonType = {`, `\t\t\tname = "zin_alert_plank"`, `\t\t\tspriteType = "GFX_zin_tb_alert_plank"`, `\t\t\tposition = ${pos(AT.x, AT.y)}`, `\t\t\talwaystransparent = yes`, `\t\t}`,
          `\t\ticonType = {`, `\t\t\tname = "zin_alert_end"`, `\t\t\tspriteType = "GFX_zin_tb_alert_cap"`, `\t\t\tposition = ${pos(AG.capX, AT.y)}`, `\t\t\talwaystransparent = yes`, `\t\t}`];
        const wins = ['global_alerticon_window', 'global_diplorequesticon_window'];
        return { insert: wins.map(w => ({ container: w, names: ['zin_alert_plank', 'zin_alert_end'], lines: plank(w) })), setRaw: Object.fromEntries(wins.map(w => [w, { clipping: 'no' }])) };
      })() : {}),
    },
  };
}
