// The behaviour code of one roster row (docs/zin_creature_behaviour.md, "How a realm gets its code"): the pure part of modules/behaviour.mjs,
// kept apart so the roster loader and the additions content (lib/additions_content.mjs) can read it without a cycle.
//   kindKeyOf(row, D)    the kind key of data/behaviour.json a row's `kind` names (aliases applied), or null for a row with no kind
//   baseCodeOf(row, D)   H, R, T, V or X: the row's `behaviour` code, else V for a subject of an automatic type, else its kind's code; null for none
const slug = s => String(s).toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '');

export const kindKeyOf = (row, D) => {
  if (!row.kind) return null;
  const s = slug(row.kind), k = D.kindAlias[s] ?? s;
  if (!D.kinds[k]) throw new Error(`behaviour: ${row.key} has the kind ${JSON.stringify(row.kind)}, which data/behaviour.json does not know`);
  return k;
};

export function baseCodeOf(row, D) {
  const m = row.behaviour ? /^(?:(H|R|T|X)|V ([A-Z0-9]{3})( then X)?)$/.exec(row.behaviour) : null;
  const kind = kindKeyOf(row, D), K = kind ? D.kinds[kind] : null;
  let code = null;
  if (m) code = m[1] ?? 'V';
  else if (row.overlord && D.subjectTypes[row.subjectType]?.auto) code = 'V';
  else if (K) code = K.code;
  if (code === 'X') return row.overlord ? 'V' : 'H';
  return code;
}
