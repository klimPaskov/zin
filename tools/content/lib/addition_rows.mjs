// The roster rows that came from the additions of 8 November 2026 (K94, K96), wherever they stand in roster.json: in `additions` while they
// wait, in `realms` once tools/migrations/promote_additions.mjs has moved them. Generators of the additions' own data (flag designs, banners)
// read them through here, so a row's move does not empty them. An addition row names its decision and plan (K94) or its drawn region (K96)
// in `source`; the realms of the first 155 name a dossier and section.
export const isAdditionRow = r => Boolean(r?.source?.plan || r?.source?.drawnRegion);
export const additionRowsOf = roster => [...(roster.additions ?? []), ...(roster.realms ?? []).filter(isAdditionRow)];
