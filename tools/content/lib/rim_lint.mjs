// The rim lint of the kit's rule pass (the lead's ruling of 17 November 2026: "a child overlapping the body's border slice is a fault").
// For every base window whose background is a ground or body rule of kit.json `rules` (the woad ground under the well's thin rim), it reads
// the window's direct children from the installed game's interface files and measures how close each comes to the window's edge. A rule's
// rim must be no wider than the smallest inset of every window that draws it; a sprite with a window whose children come within 4 px of the
// edge takes no rim (the plain ground), and that window is listed for a real layout. Positions are read as written (top-left origin); a
// child placed from another orientation, or without a size, is counted as unchecked on that side, not as clear.
// A rule's ground never replaces a base texture that is mostly clear (the lead, 18 November 2026, after the twenty-second build's d36: the
// division designer's model button, GFX_division_3d_bg, 20% drawn, became an opaque well over the engine's 3D model). Such a texture is a
// rim, a mark or an overlay laid over something; it takes a hollow piece (`hollow`, its middle left out) or stays clear. CLEAR_BELOW is
// the share of the base texture's area drawn under which a rule must be hollow (modules/ui_kit.test.mjs, from vanilla_inventory.json
// `coverage`).
export const CLEAR_BELOW = 0.5;
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { GAME } from './paths.mjs';

// a small reader of the Clausewitz interface files: blocks become { key, items }, values strings
export function parseGui(text) {
  const toks = text.replace(/#[^\n]*/g, '').match(/"[^"]*"|[{}=]|[^\s{}="]+/g) ?? [];
  let i = 0;
  const block = () => {
    const items = [];
    while (i < toks.length && toks[i] !== '}') {
      const k = toks[i++];
      if (toks[i] === '=') { i++; if (toks[i] === '{') { i++; items.push({ key: k, items: block() }); i++; } else items.push({ key: k, value: (toks[i++] ?? '').replace(/"/g, '') }); }
      else items.push({ key: k, value: null });
    }
    return items;
  };
  return block();
}
const get = (b, k) => b?.items?.find(x => x.key.toLowerCase() === k.toLowerCase());
const num = (b, ...ks) => { for (const k of ks) { const v = Number(get(b, k)?.value); if (!Number.isNaN(v) && get(b, k)) return v; } return NaN; };
const walk = d => readdirSync(d, { withFileTypes: true }).flatMap(e => e.isDirectory() ? walk(`${d}/${e.name}`) : e.name.endsWith('.gui') ? [`${d}/${e.name}`] : []);

// One row per base window drawn by a ground or body rule: its file, name, sprite, size and the smallest inset of a child (Infinity: none
// measured), with the children closer than 4 px.
export function rimWindows(kit, game = GAME) {
  const grounds = new Set((kit.rules?.list ?? []).filter(r => r.piece === 'well' || r.body).map(r => r.sprite));
  const dir = `${game}/interface`, out = [];
  if (!existsSync(dir)) return out;
  const visit = (file, b) => {
    for (const c of b.items ?? []) {
      if (!c.items) continue;
      if (/^containerWindowType$/i.test(c.key)) {
        const bg = get(c, 'background'), spr = get(bg, 'spriteType')?.value ?? get(bg, 'quadTextureSprite')?.value;
        if (spr && grounds.has(spr)) {
          const W = num(get(c, 'size'), 'width', 'x'), H = num(get(c, 'size'), 'height', 'y');
          let min = Infinity; const near = [];
          for (const ch of c.items) {
            if (!ch.items || /^background$/i.test(ch.key)) continue;
            const pos = get(ch, 'position'), o = (get(ch, 'orientation')?.value ?? 'upper_left').toLowerCase();
            if (!pos || o !== 'upper_left') continue;
            const x = num(pos, 'x'), y = num(pos, 'y');
            if (Number.isNaN(x) || Number.isNaN(y)) continue;
            const w = num(get(ch, 'size'), 'width', 'x'), h = num(get(ch, 'size'), 'height', 'y');
            const ins = Math.min(x, y, ...(W > 0 && w > 0 ? [W - x - w] : []), ...(H > 0 && h > 0 ? [H - y - h] : []));
            min = Math.min(min, ins);
            if (ins < 4) near.push(`${get(ch, 'name')?.value ?? ch.key} (${ins} px)`);
          }
          out.push({ file: file.slice(dir.length + 1), window: get(c, 'name')?.value ?? '?', sprite: spr, size: [W, H], inset: min, near });
        }
      }
      visit(file, c);
    }
  };
  for (const f of walk(dir)) visit(f, { items: parseGui(readFileSync(f, 'latin1')) });
  return out;
}

// The rim each ground or body sprite can take: at most `max` (kit.json rules.rim), none under 4 px; with the windows that hold it back.
export function rimFor(kit, game = GAME) {
  const max = kit.rules?.rim ?? [6, 6], per = new Map();
  for (const w of rimWindows(kit, game)) { const p = per.get(w.sprite) ?? { inset: Infinity, windows: [] }; p.inset = Math.min(p.inset, w.inset); p.windows.push(w); per.set(w.sprite, p); }
  const out = new Map();
  for (const [s, p] of per) out.set(s, { rim: p.inset < 4 ? 0 : Math.min(max[0], p.inset), inset: p.inset, layout: p.windows.filter(w => w.inset < 4) });
  return out;
}
