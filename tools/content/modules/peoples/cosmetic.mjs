// The cosmetic names the peoples' systems give a realm in play (docs/peoples_systems.md; each people's spec). Each one is a cosmetic tag
// with its own flag, drawn by the flags v3 pipeline (dd590d6e6, worker 7: gfx/flags/<tag>.tga, medium/ and small/). A realm takes the name
// by set_cosmetic_tag; the flag `zin_pp_<people>_<id>_named` stays beside it for the focus lane's hooks.
//
// Engine note (hoi4_wiki/cosmetic_tag_modding.md, Flag): a plain <cosmetic>.tga does not win over a realm's own TAG_<ideology>.tga, so a
// realm whose government has its own flag keeps that flag under the new name until the four <cosmetic>_<ideology>.tga copies exist. The
// names have no such limit: no realm has TAG_<ideology> name keys.

// id: [cosmetic tag, name, adjective]. The Tzurkan's Great Maze (ZIN_PP_GREAT_MAZE) left with its people (answer 338); its drawn flags stay unused.
export const COSMETIC = {
  free_towns: ['ZIN_PP_FREE_TOWNS', 'The Free Towns', 'Free Town'],
  branded: ['ZIN_PP_BRANDED', 'The Branded', 'Branded'],
  gathered_holds: ['ZIN_PP_GATHERED_HOLDS', 'The Gathered Holds', 'Gathered'],
  under_kingdom: ['ZIN_PP_UNDER_KINGDOM', 'The Under-Kingdom', 'Under-Kingdom'],
  stone_road: ['ZIN_PP_STONE_ROAD', 'The Stone Road', 'Stone Road'],
  bridge_king: ['ZIN_PP_BRIDGE_KING', 'The Bridge-Kingdom', 'Bridge-Kingdom'],
  moon_kingdom: ['ZIN_PP_MOON_KINGDOM', 'The Moon Kingdom', 'Moon Kingdom'],
  open_plain: ['ZIN_PP_OPEN_PLAIN', 'The Open Plain', 'Open Plain'],
};

const defOf = name => name.replace(/^The /, 'the ');

// The effect lines that give ROOT the name (and keep the people's flag), with the name's localisation registered on the people.
export function named(p, id) {
  const c = COSMETIC[id];
  if (!c) throw new Error(`peoples/cosmetic.mjs: no cosmetic name ${id}`);
  const [tag, name, adj] = c;
  p.text({ [tag]: name, [`${tag}_DEF`]: defOf(name), [`${tag}_ADJ`]: adj });
  return `set_country_flag = zin_pp_${p.key}_${id}_named\nset_cosmetic_tag = ${tag}`;
}

// The tooltip sentence that says which name the realm takes.
export const namedWords = id => ` Our realm takes the name of ${defOf(COSMETIC[id][1])}.`;
