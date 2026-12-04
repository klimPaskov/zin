// Retired names (owner rulings of 21 November 2026: brief section 9, answers 13, 15 and 18; owner lore of 10 November 2026; K27).
// Names borrowed from other fiction or real myth, labels the owner replaced, and sentences the owner overruled must not reach the
// player. Over the staged tree, this check fails when any of them stands in built player text:
//   localisation   a value of localisation/english/*.yml (keys, [scripted] references, £icons£ and $nested$ keys are not text)
//   script         a quoted string of common/, events/, history/ or interface/ that is a name or a sentence (has a capital or a space),
//                  such as a ship, host or code name; snake_case identifiers and comments are not text
// The replacements are recorded in docs/lore/vault/09 - Development/Names and Retcons.md and in roster.json `formerLabels`.
// Internal identifiers (zin_lost_cause_*, tritons_islands, regional_isengard, gunwaithic and the like) are not player text and stay
// until a planned identifier rename (docs/retired_names.md lists them).
//
// Wonderland is not retired: the owner restored it (answers 116, 158) and kept it (answer 294).
// RETIRED: { id, re, use, source }. `re` is tested against one text; `use` is the name or wording that replaces it.
// ALLOW: { key | rel, re, reason }: a text the rule must not flag (a real title quoted in a credit). Keep it short and give the reason.

export const RETIRED = [
  { id: 'isengard', re: /\bIsengard/, use: 'Melkgard', source: 'answer 15; brief section 9' },
  { id: 'gondolin', re: /\bGondoll?in/, use: 'Naamis', source: 'answer 15; brief section 9' },
  { id: 'asgard', re: /\bAsgard/, use: 'Aenoro', source: 'answer 15' },
  { id: 'titanos', re: /\bTitanos/, use: 'Nivaros', source: 'answer 15' },
  { id: 'waith', re: /[A-Za-z]waith/i, use: 'Gunwyn, Vindael, or a new name in the same tongue', source: 'answer 15; K27' },
  { id: 'avalon', re: /\bAvalon/, use: 'Rhachia', source: 'answer 15' },
  { id: 'godland', re: /\bGodland/, use: 'Tor Luni', source: 'answer 15' },
  { id: 'heaven', re: /\bHeaven\b/, use: 'Yeni Alang (the realm) or Lao (the realm of the gods)', source: 'answer 15; owner lore of 10 November 2026' },
  { id: 'hiloron', re: /\bHiloron/, use: 'Hirolon', source: 'answer 15' },
  { id: 'shire', re: /\b[Tt]he Shire\b/, use: 'Tirlan', source: 'answer 15' },
  { id: 'easterling', re: /\bEasterling/, use: 'the peoples of the East Lands', source: 'answer 15' },
  { id: 'lorien', re: /\bLorien/, use: 'Lerion', source: 'answer 15' },
  { id: 'triton', re: /\bTriton/, use: "Maelwen's Isles, the Sea of Maelwen, Margic", source: 'answer 13' },
  { id: 'lost_cause', re: /\bLost Cause\b/i, use: 'the Golden Cause', source: 'brief section 6' },
  { id: 'cause_founder', re: /Golden King[^.]{0,60}\bfound(ed|er|s)\b[^.]{0,40}\bCause\b|\bCause\b[^.]{0,40}\bfounded by the Golden King/, use: 'sworn when Parim fell; the king took its mastership', source: 'brief section 6; answer 17' },
  { id: 'king_unnamed', re: /No chronicle (gives|tells|records) his (own|personal) name/, use: 'King Edranel the Golden', source: 'answer 18' },
  { id: 'aurevan_new_god', re: /\bNew God of (Deliverance|Men)\b/, use: 'the Deliverer, prophet of the one god', source: 'K140, K141' },
  { id: 'reckoning_calendar', re: /\bReckoning of the Twelve\b/, use: 'the Taveron', source: "lead, 21 November 2026: the Reckoning is the end Aurevan's creed foretells (brief section 8)" },
  { id: 'elzon_catastrophe', re: /\bcatastrophe (came|broke)[^.]{0,40}\b(death|land)|\bshielded (the )?people from (it|the catastrophe)/, use: "no catastrophe at Elzon's death; his followers believe the Deliverer saved the world (the First Coming)", source: 'brief section 8' },
  { id: 'real_religion', re: /\b(Jesus|Christ)\b/, use: 'no real-world faith in Aoaz', source: 'brief section 9' },
];

export const ALLOW = [
  { key: /^zin_se_afrit_dead/, re: /Jesus/, reason: 'the music credit quotes the real title of Bach\'s cantata BWV 147, which the super-event plays' },
];

const text = buf => (typeof buf === 'string' ? buf : buf.toString('utf8')).replace(/^﻿/, '');
// The words of a localisation value: scripted references, icons, nested keys and colour codes removed.
export const valueWords = v => v.replace(/\[[^\]]*\]/g, ' ').replace(/£[^£\s]*£?/g, ' ').replace(/\$[^$\s]*\$/g, ' ').replace(/§[A-Za-z!]/g, '');
// A script string is text when it has a capital or a space and is not an identifier or a path (GFX_focus_x, gfx/a/b.dds).
const isName = s => /[A-Z ]/.test(s) && !(/^[A-Za-z0-9_.:@/\-]+$/.test(s) && /[_/.]/.test(s));

// The first rule a text breaks, or null; `key` is the localisation key or the file (for the allow list).
export function retiredIn(t, where = {}) {
  for (const r of RETIRED) {
    if (!r.re.test(t)) continue;
    if (ALLOW.some(a => a.re.test(t) && (a.key ? a.key.test(where.key ?? '') : a.rel ? a.rel.test(where.rel ?? '') : false))) continue;
    return r;
  }
  return null;
}
// A generated proper name (ship, host, code name) that carries a retired name or ending.
export const isRetiredName = name => RETIRED.some(r => r.re.test(name));

export function checkRetiredNames(files) {
  const errors = [], counts = { values: 0, strings: 0 };
  for (const [rel, buf] of files) {
    if (/^localisation\/english\/.*\.yml$/.test(rel)) {
      text(buf).split(/\r?\n/).forEach((line, i) => {
        const m = /^\s*([A-Za-z0-9_.\-]+):\d*\s*"(.*)"\s*(#.*)?$/.exec(line);
        if (!m) return;
        counts.values++;
        const r = retiredIn(valueWords(m[2]), { key: m[1], rel });
        if (r) errors.push({ rule: r.id, rel, line: i + 1, key: m[1], use: r.use, text: m[2].slice(0, 160) });
      });
    } else if (/^(common|events|history|interface)\/.*\.(txt|gui|gfx)$/.test(rel)) {
      text(buf).split(/\r?\n/).forEach((line, i) => {
        for (const m of line.matchAll(/"([^"\n]*)"|#.*$/g)) {
          if (m[0].startsWith('#')) break;
          const s = m[1];
          if (!s || !isName(s)) continue;
          counts.strings++;
          const r = retiredIn(s, { rel });
          if (r) errors.push({ rule: r.id, rel, line: i + 1, key: null, use: r.use, text: s.slice(0, 160) });
        }
      });
    }
  }
  return { errors, counts };
}

export function assertRetiredNames(result) {
  if (!result.errors.length) return;
  throw new Error(`Retired names in player text (owner rulings of 21 November 2026): ${result.errors.length} problems\n  ${result.errors.slice(0, 30).map(e => `${e.rule} ${e.rel}:${e.line}${e.key ? ` ${e.key}` : ''} "${e.text}" (use ${e.use})`).join('\n  ')}`);
}
