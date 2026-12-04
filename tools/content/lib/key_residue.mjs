// Key cleanup and the key-residue gate for pictures cut from a magenta key sheet (focus badges, idea pictures and the other
// free-standing icon families of the bulk redraw, owner answers 169 and 182). A painted shadow or glow mixes with the key and
// leaves pink or purple at the edges, which no cut removes; the cleanup clears the soft edge pixels that carry the key's hue, and
// the gate fails a picture whose visible pixels still hold more than KEY_RESIDUE of key-tinted colour (a drawing fault).
// Code here only keys pixels (CLAUDE.md: code may only slice, resize and convert generated images).
//
//   keyTinted(buf, i)    whether the RGBA pixel at byte offset i carries the key's hue
//   keyCleanup(buf)      clears soft key-tinted edge pixels in place; returns how many
//   keyResidue(buf)      the share of visible pixels that are key-tinted (0 when nothing is visible)
//   keySpecks(buf)       the count of visible key-tinted pixels (the gate fails a picture over KEY_SPECKS)
export const KEY_EDGE = 200, KEY_RESIDUE = 0.01;

// Magenta, purple and pale pink (the key's own hue), and at a soft edge a warm colour pulled toward the key (blue above green
// where red leads: a glow or shadow blended with magenta).
export function keyTinted(buf, i) {
  const r = buf[i], g = buf[i + 1], b = buf[i + 2], a = buf[i + 3];
  return (r > 90 && b > 90 && r - g > 35 && b - g > 35) || (a < 200 && r - g > 60 && b - g >= 15);
}

// The key itself: magenta strong enough that no permitted paint has it (the briefs ban every key hue). An opaque pixel like this
// is ground the outer key did not reach, a gap enclosed between leaves or rope (b004 of 23 November 2026: 1 to 17 such pixels in
// most badges, seen as pink dots at the game's size).
export function keyStrong(buf, i) {
  const r = buf[i], g = buf[i + 1], b = buf[i + 2];
  return r > 150 && b > 150 && r - g > 70 && b - g > 70;
}

// Clears the soft edge pixels (alpha under KEY_EDGE) that carry the key's hue and every pixel of the key itself (keyStrong),
// whatever its alpha. Opaque key-tinted paint that is not the key is left for the gate.
export function keyCleanup(buf) {
  let n = 0;
  for (let i = 0; i < buf.length; i += 4) {
    if (buf[i + 3] === 0) continue;
    if (keyStrong(buf, i) || (buf[i + 3] < KEY_EDGE && keyTinted(buf, i))) { buf[i + 3] = 0; n++; }
  }
  return n;
}

// Clears key-tinted pixels of any alpha that touch the transparent ground (an 8-neighbour under alpha 40, or the canvas edge),
// peeling up to `passes` layers. The key blended into an opaque outline survives keyCleanup's alpha test and shows as pink dots
// along thin silhouettes (b043 of 23 November 2026: Smelting Halls' wheat ears kept 14 such pixels, under KEY_SPECKS but visible).
// Only the silhouette's rim is touched; key-tinted paint inside the picture is left for the gate. Returns how many were cleared.
export function keyEdgeCleanup(buf, w, passes = 2) {
  const h = buf.length / 4 / w;
  let n = keyNearRim(buf, w);
  for (let pass = 0; pass < passes; pass++) {
    const clear = [];
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const i = (y * w + x) * 4;
      if (buf[i + 3] === 0 || !(keyTinted(buf, i) || keyDark(buf, i))) continue;
      let open = false;
      for (let dy = -1; dy <= 1 && !open; dy++) for (let dx = -1; dx <= 1 && !open; dx++) {
        const nx = x + dx, ny = y + dy;
        open = nx < 0 || ny < 0 || nx >= w || ny >= h || buf[(ny * w + nx) * 4 + 3] < 40;
      }
      if (open) clear.push(i);
    }
    if (!clear.length) break;
    for (const i of clear) buf[i + 3] = 0;
    n += clear.length;
  }
  return n;
}

// Deep key: magenta with almost no green, (176, 2, 145) or (108, 1, 91), which keyStrong's bright test misses. Inside a dark outline
// it survives the rim peel as a pink streak along a banner pole, a thorn ring or a cloth's hem (b052, b048 and b060 of 23 November
// 2026). keyNearRim clears it within KEY_RIM pixels of the transparent ground only, so a field painted purple stays whole.
export const KEY_RIM = 3;
export function keyDeep(buf, i) {
  const r = buf[i], g = buf[i + 1], b = buf[i + 2];
  return r - g > 70 && b - g > 50 && g < 40 && b > 0.55 * r && r > 0.55 * b;
}
export function keyNearRim(buf, w, rim = KEY_RIM) {
  const h = buf.length / 4 / w, dist = new Int16Array(w * h).fill(-1), queue = [];
  for (let p = 0; p < w * h; p++) if (buf[p * 4 + 3] < 40) { dist[p] = 0; queue.push(p); }
  // The canvas edge counts as ground.
  for (let x = 0; x < w; x++) for (const y of [0, h - 1]) { const p = y * w + x; if (dist[p] < 0) { dist[p] = 1; queue.push(p); } }
  for (let y = 0; y < h; y++) for (const x of [0, w - 1]) { const p = y * w + x; if (dist[p] < 0) { dist[p] = 1; queue.push(p); } }
  for (let q = 0; q < queue.length; q++) {
    const p = queue[q], d = dist[p]; if (d >= rim) continue;
    const x = p % w, y = (p - x) / w;
    for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
      const nx = x + dx, ny = y + dy; if (nx < 0 || ny < 0 || nx >= w || ny >= h) continue;
      const np = ny * w + nx; if (dist[np] < 0) { dist[np] = d + 1; queue.push(np); }
    }
  }
  let n = 0;
  for (let p = 0; p < w * h; p++) if (dist[p] > 0 && buf[p * 4 + 3] > 0 && keyDeep(buf, p * 4)) { buf[p * 4 + 3] = 0; n++; }
  return n;
}

// Dark key: magenta darkened by the painting's own shading, (63, 14, 65) and the like, which keyTinted's bright test misses
// (b008 of 23 November 2026: The Fleet in Being's purple rigging passed at 0.7 per cent bright tint and 3.6 per cent dark).
export function keyDark(buf, i) {
  const r = buf[i], g = buf[i + 1], b = buf[i + 2];
  return b - g > 30 && r - g > 25 && Math.max(r, b) > 55 && b > r * 0.6;
}

// The count of visible pixels in the key's hue. The share gate lets a large picture carry a few dozen such pixels, and a few
// dozen are a scatter of pink dots at the game's size (b029 of 23 November 2026: Andos Enda's leaf frames grew purple berries,
// 16 to 35 pixels a badge, all under KEY_RESIDUE); the gate also fails a picture over KEY_SPECKS of them.
export const KEY_SPECKS = 15;
export function keySpecks(buf) {
  let n = 0;
  for (let i = 0; i < buf.length; i += 4) if (buf[i + 3] >= 40 && (keyTinted(buf, i) || keyDark(buf, i))) n++;
  return n;
}

// The share of visible pixels in the key's hue, bright or dark; the gate fails a picture over KEY_RESIDUE.
export function keyResidue(buf) {
  let vis = 0, bad = 0;
  for (let i = 0; i < buf.length; i += 4) { if (buf[i + 3] < 40) continue; vis++; if (keyTinted(buf, i) || keyDark(buf, i)) bad++; }
  return vis ? bad / vis : 0;
}
