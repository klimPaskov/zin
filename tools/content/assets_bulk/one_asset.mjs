// Owner answer 232 (27 November 2026): "please don't bulk generate anything, like getting four images from one generation, like
// asking for 4 different portraits in one generation. Lots of detail and hallucinations can happen from this."
// Every asset of every family is drawn one per request at its family's canvas. The planners (icon_batches.mjs, icon_repairs.mjs,
// focus_repairs.mjs, repair_sheets.mjs) plan one item per sheet, and batch.mjs's request() refuses any sheet with more than one,
// whatever its method. Sheets the owner already passed stay accepted; only drawing new requests is refused.
export const ONE_ASSET_RULE = 'owner answer 232: one asset per request';

// Throws unless a sheet (or any request) holds exactly one asset.
export function assertOneAsset(name, count) {
  if (count !== 1) throw new Error(`${name} holds ${count} assets: ${ONE_ASSET_RULE}; plan it as ${count} single sheets (one item each)`);
}

// A list of items as single-item groups, the only grouping a planner may produce.
export const singles = items => items.map(item => [item]);
