// Canon prompt check: flags image prompts that ask for something the canon forbids (a built Great Wall, crosses, rails,
// real-world church objects, an orc Goldoroth, dark-skinned elves, dark yetis, furred giants and the other rules in
// data/canon_prompt_rules.json). It is the root-cause fix of the canon-art audit (docs/plans/canon_art_audit/findings.md
// section 10): several shipped pictures were wrong because their prompts asked for the wrong thing. Run it on a prompt
// before any image generation; a negated mention ("no crosses", "never a built wall") is not a hit.
//   node tools/content/checks/canon_prompts.mjs "a prompt"          check one prompt (exit 1 on an error hit)
//   node tools/content/checks/canon_prompts.mjs --file prompt.md    check a file's text
//   node tools/content/checks/canon_prompts.mjs --provenance [--all] audit the accepted generations in art/source/provenance.jsonl
//                                                                    (--all also lists the review-level hits)
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
export const RULES_FILE = path.join(here, '../data/canon_prompt_rules.json');
const NEGATION = /\b(no|not|never|without|nothing|neither|nor|none|avoid|forbid(den)?|instead of|rather than|replac(e|es|ed|ing))\b/i;

export function loadRules(file = RULES_FILE) {
  const raw = JSON.parse(readFileSync(file, 'utf8'));
  return raw.rules.map(r => ({
    ...r,
    res: r.patterns.map(p => new RegExp(p, 'gi')),
    withRes: (r.with ?? []).map(p => new RegExp(p, 'i')),
    unlessRes: (r.unless ?? []).map(p => new RegExp(p, 'i')),
  }));
}

// A mention is negated when a negation word stands before it in the same sentence, either in its own clause, within ten
// words of it ("no cross, cross-shaped or four-armed ornament"), or before a colon that opens a list of what to avoid.
function clauseBefore(text, index) {
  const head = text.slice(0, index);
  let cut = Math.max(...['.', ';', ':', ',', '(', ')', '!', '?', '\n'].map(c => head.lastIndexOf(c)));
  for (const m of head.matchAll(/\s(and|but|while|with)\s/gi)) cut = Math.max(cut, m.index + m[0].length - 1);
  return head.slice(cut + 1);
}

function sentenceBefore(text, index) {
  const head = text.slice(0, index);
  return head.slice(Math.max(...['.', '!', '?', '\n'].map(c => head.lastIndexOf(c))) + 1);
}

export function isNegated(text, index) {
  if (NEGATION.test(clauseBefore(text, index))) return true;
  const sentence = sentenceBefore(text, index), words = sentence.trim().split(/\s+/);
  if (NEGATION.test(words.slice(-10).join(' '))) return true;
  const m = sentence.match(new RegExp(NEGATION.source + '[^]*:', 'i'));
  return Boolean(m);
}

// The subject a rule needs ('with') must stand in the same item as the match: the stretch between sentence ends and
// semicolons, so one subject of an asset sheet does not drag in the next.
function itemAround(text, index) {
  const marks = ['.', '!', '?', ';', '\n'];
  const start = Math.max(...marks.map(c => text.lastIndexOf(c, index - 1))) + 1;
  const ends = marks.map(c => text.indexOf(c, index)).filter(i => i >= 0);
  return text.slice(start, ends.length ? Math.min(...ends) : text.length);
}

// Hits of every rule on one prompt: { rule, severity, match, at, canon }.
export function checkPrompt(text, rules = loadRules()) {
  const hits = [];
  for (const r of rules) {
    if (r.withRes.length && !r.withRes.some(re => re.test(text))) continue;
    if (r.unlessRes.some(re => re.test(text))) continue;
    for (const re of r.res) {
      re.lastIndex = 0;
      for (let m; (m = re.exec(text));) {
        if (m[0] === '') { re.lastIndex++; continue; }
        if (isNegated(text, m.index)) continue;
        if (r.withRes.length && !r.withRes.some(re => re.test(itemAround(text, m.index)))) continue;
        hits.push({ rule: r.id, severity: r.severity, match: m[0], at: m.index, canon: r.canon });
      }
    }
  }
  return hits.sort((a, b) => a.at - b.at);
}

export const errorsOf = hits => hits.filter(h => h.severity === 'error');

function report(label, hits) {
  if (!hits.length) return;
  console.log(label);
  const seen = new Set();
  for (const h of hits) {
    const k = `${h.rule}:${h.match.toLowerCase()}`;
    if (seen.has(k)) continue;
    seen.add(k);
    console.log(`  ${h.severity.padEnd(6)} ${h.rule}: "${h.match}"`);
  }
}

function auditProvenance(all) {
  const file = path.join(here, '../../../art/source/provenance.jsonl');
  const byId = new Map();
  for (const line of readFileSync(file, 'utf8').split('\n')) {
    if (!line.trim()) continue;
    let r; try { r = JSON.parse(line); } catch { continue; }
    if (typeof r.prompt === 'string') byId.set(r.id, r.prompt);    // the last prompt of an id is the one that stands
  }
  const rules = loadRules();
  let n = 0;
  for (const [id, prompt] of byId) {
    const hits = checkPrompt(prompt, rules), shown = all ? hits : errorsOf(hits);
    if (shown.length) { n++; report(id, shown); }
  }
  console.log(`${n} of ${byId.size} prompt ids with ${all ? '' : 'error '}hits`);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const args = process.argv.slice(2);
  if (args[0] === '--provenance') auditProvenance(args.includes('--all'));
  else {
    const text = args[0] === '--file' ? readFileSync(args[1], 'utf8') : args.join(' ');
    if (!text.trim()) { console.error('usage: canon_prompts.mjs "<prompt>" | --file <path> | --provenance [--all]'); process.exit(2); }
    const hits = checkPrompt(text);
    report('canon prompt check', hits);
    const errors = errorsOf(hits).length;
    console.log(errors ? `${errors} error hit(s): fix the prompt before generating` : `no error hits${hits.length ? ` (${hits.length} to review)` : ''}`);
    process.exit(errors ? 1 : 0);
  }
}
