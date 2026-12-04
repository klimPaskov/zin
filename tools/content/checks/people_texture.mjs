// The people-texture measure (owner review of 5 November 2026: men's names must not sound elven, nor the reverse). A name is read as a
// character-trigram profile and compared with the inventories of languages.json: the word forms of a tongue (elements, bound stems and
// place suffixes). A name of men is right when it is closer to its own tongue's inventory than to the pooled elvish inventories, and a
// name of elves is right when it is closer to its own tongue than to the pooled human inventories.
export const ELVISH = Object.freeze(['sylvan', 'galic', 'sunhot']);
export const HUMAN = Object.freeze(['aenoran', 'ainic', 'leren', 'dondric', 'mirolic', 'grave_rite', 'coldic', 'gunwaithic', 'tritonic', 'noric', 'stabilic', 'alerhic', 'orran', 'yonic']);

const trigrams = word => { const s = `^${String(word).toLowerCase().replace(/[^a-z]/g, '')}$`, out = []; for (let i = 0; i + 3 <= s.length; i++) out.push(s.slice(i, i + 3)); return out; };
export const profileOf = words => { const m = new Map(); for (const w of words) for (const g of trigrams(w)) m.set(g, (m.get(g) ?? 0) + 1); return m; };
const norm = m => Math.sqrt([...m.values()].reduce((a, b) => a + b * b, 0));
export const similarity = (a, b) => { let dot = 0; for (const [g, v] of a) if (b.has(g)) dot += v * b.get(g); return dot / (norm(a) * norm(b) || 1); };

export function inventoryOf(language) {
  const words = [];
  for (const e of Object.values(language.elements)) { words.push(e.form); if (e.bound && e.bound !== e.form) words.push(e.bound); }
  for (const list of Object.values(language.suffixes ?? {})) for (const s of list) words.push(s.form);
  return words;
}

export function buildProfiles(languages) {
  const own = Object.fromEntries([...HUMAN, ...ELVISH].map(id => [id, profileOf(inventoryOf(languages[id]))]));
  return { own, human: profileOf(HUMAN.flatMap(id => inventoryOf(languages[id]))), elvish: profileOf(ELVISH.flatMap(id => inventoryOf(languages[id]))) };
}

// True when the name is closer to the inventory of its own tongue than to the pooled inventories of the other people.
export function soundsLikeItsOwn(profiles, language, name) {
  const p = profileOf([name]);
  const other = ELVISH.includes(language) ? profiles.human : profiles.elvish;
  return similarity(p, profiles.own[language]) > similarity(p, other);
}

// The words shared by a human tongue and an elvish tongue: [{ word, human: [tongues], elvish: [tongues] }].
export function sharedWords(languages) {
  const where = ids => {
    const m = new Map();
    for (const id of ids) {
      const l = languages[id], add = w => { if (!m.has(w)) m.set(w, new Set()); m.get(w).add(id); };
      inventoryOf(l).forEach(add);
      for (const sex of ['male', 'female']) for (const part of ['stems', 'endings']) l.person[sex][part].forEach(add);
      (l.person.house?.stems ?? []).forEach(add); (l.person.house?.suffixes ?? []).forEach(add);
      (l.person.epithets ?? []).forEach(e => add(e[0])); (l.person.patronymic?.forms ?? []).forEach(add);
    }
    return m;
  };
  const human = where(HUMAN), elvish = where(ELVISH);
  return [...human.keys()].filter(w => elvish.has(w)).sort().map(word => ({ word, human: [...human.get(word)], elvish: [...elvish.get(word)] }));
}
