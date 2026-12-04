// K143 and K150 (owner, 14 November 2026): the peoples of the Oath who are not men, and Perlona, are not Aenor's subjects. From the
// start of the game they are free realms that belong to the faction Aenor leads, and nothing more. This migration:
//   - clears overlord and subjectType on their roster rows (tools/content/data/world/roster.json), so Aenor's history no longer gives
//     them an autonomy state;
//   - lists them as extra members of the Oath's league (tools/content/data/diplomacy.json, faction "concord", "alsoMembers"), so the
//     history still adds them to the faction;
//   - drops their dominion rows from the Golden Court mechanic (tools/content/data/mech_aenor.json) and records the lead's working
//     rule that the Oath's charter-seats belong to Aenor's subjects only (Kunhrim's and Kilinti's four seats lapse: 22 seats).
// Text-preserving JSON edits; idempotent (a second run changes nothing).
//   node tools/migrations/k143_pact_peoples.mjs [--apply]
import { readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
export const PACT = ['Kunhrim', 'Kilinti', 'Brekund', 'Talsel', 'Sulbael', 'Perlona'];
const apply = process.argv.includes('--apply');
const log = [];
const rd = rel => readFileSync(path.join(ROOT, rel), 'utf8');
const wr = (rel, text) => { JSON.parse(text); if (apply) writeFileSync(path.join(ROOT, rel), text); };

// ---- roster: overlord and subjectType cleared (the keys stay, with null, as on the free realms)
{
  const rel = 'tools/content/data/world/roster.json';
  let t = rd(rel);
  const d = JSON.parse(t);
  for (const name of PACT) {
    const row = d.realms.find(r => r.name === name);
    if (!row) throw new Error(`${name} is not in the roster`);
    if (row.overlord === null && row.subjectType === null) continue;
    // the row's own text: find its "key" and edit the two fields inside its object
    const at = t.indexOf(`"key": "${row.key}"`);
    if (at < 0) throw new Error(`${name}: key not found`);
    const end = t.indexOf('\n  }', at) > 0 ? Math.min(...[t.indexOf('\n  }', at), t.indexOf('\n    }', at)].filter(i => i > 0)) : -1;
    const seg = t.slice(at, end);
    const next = seg.replace(/"overlord": "aenor"/, '"overlord": null').replace(/"subjectType": "chartered dominion"/, '"subjectType": null');
    if (next === seg) throw new Error(`${name}: overlord or subject type not found in its row`);
    t = t.slice(0, at) + next + t.slice(end);
    log.push(`roster: ${name} is free (was a chartered dominion of Aenor)`);
  }
  // an addition row's explicit behaviour "V AEN" (a vassal of Aenor) goes: the realm takes its kind's default (modules/behaviour.mjs)
  for (const name of PACT) {
    const row = JSON.parse(t).realms.find(r => r.name === name);
    if (typeof row.behaviour !== 'string' || !/^V AEN\b/.test(row.behaviour)) continue;
    const at = t.indexOf(`"key": "${row.key}"`);
    const i = t.indexOf(`"behaviour": ${JSON.stringify(row.behaviour)}`, at);
    if (i < 0) throw new Error(`${name}: behaviour not found`);
    t = t.slice(0, i) + '"behaviour": null' + t.slice(i + `"behaviour": ${JSON.stringify(row.behaviour)}`.length);
    log.push(`roster: ${name}'s behaviour ${row.behaviour} cleared (its kind's default applies)`);
  }
  const check = JSON.parse(t);
  for (const name of PACT) { const r = check.realms.find(x => x.name === name); if (r.overlord !== null || r.subjectType !== null) throw new Error(`${name} still a subject`); }
  wr(rel, t);
}

// ---- the Oath's league keeps them as members
{
  const rel = 'tools/content/data/diplomacy.json';
  let t = rd(rel);
  const d = JSON.parse(t);
  const f = d.factions.find(x => x.key === 'concord');
  if (!f.alsoMembers) {
    const a = '      "members": "subjects",\n';
    const i = t.indexOf(a, t.indexOf('"key": "concord"'));
    if (i < 0) throw new Error('concord members not found');
    t = t.slice(0, i + a.length) + `      "alsoMembers": ${JSON.stringify(PACT)},\n      "alsoMembersNote": "K143, K150: free realms in the faction Aenor leads from the start, not its subjects.",\n` + t.slice(i + a.length);
    log.push(`diplomacy: the Oath's league lists ${PACT.join(', ')} as members`);
  }
  wr(rel, t);
}

// ---- the Golden Court mechanic: no dominion row for them; the charter-seats rule as data
{
  const rel = 'tools/content/data/mech_aenor.json';
  let t = rd(rel);
  for (const name of PACT) {
    const m = new RegExp(`\\n    \\{ "name": "${name}", [^\\n]*\\},?`).exec(t);
    if (!m) continue;
    t = t.slice(0, m.index) + t.slice(m.index + m[0].length);
    log.push(`mech_aenor: ${name}'s dominion row dropped`);
  }
  // a dropped last row leaves a trailing comma before the closing bracket
  t = t.replace(/\},\n  \],\n  "fall"/, '}\n  ],\n  "fall"').replace(/\},\n  \],\n  "charters"/, '}\n  ],\n  "charters"');
  if (!t.includes('"oathSeats"')) {
    const a = '  "dominions": [';
    t = t.replace(a, `  "oathSeats": { "holders": "subjects", "total": 22, "pact": ${JSON.stringify(PACT)}, "note": "Working decision of the lead (14 November 2026, not the owner's): the Oath's charter-seats belong to Aenor's subjects only; Kunhrim's and Kilinti's four seats lapse with K143, so the Oath has 22. The pact peoples sit in the faction with no seat." },\n${a}`);
    log.push('mech_aenor: oathSeats (22, subjects only)');
  }
  // Perlona is no crown of the fall (K150)
  t = t.replace('"crowns": {"realms": ["Leimon", "Infous", "Perlona", "Eronola"]', '"crowns": {"realms": ["Leimon", "Infous", "Eronola"]');
  const d = JSON.parse(t);
  const seats = d.dominions.reduce((n, x) => n + x.seats, 0);
  if (seats !== d.oathSeats.total) throw new Error(`seats ${seats} != ${d.oathSeats.total}`);
  for (const name of PACT) if (d.dominions.some(x => x.name === name)) throw new Error(`${name} row left`);
  wr(rel, t);
}

console.log(JSON.stringify({ mode: apply ? 'apply' : 'dry-run', changes: log }, null, 1));
