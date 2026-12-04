// UI overhaul lane W9: the Chronicle of Aoaz (docs/specs/07_interface/04_chronicle_codex.md sections 6, 12 and Acceptance 1 to 13).
// The data checks, the secrecy checks with a negative test per rule, the unlock language, and the structure of the emitted window.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { loadChronicle, chronicleProblems, emitChronicle, chronicleGui, indexVault, vaultFilesFrom, sectionOf, secrecyFindings, knowledgeRules, CHR_LAYOUT, LIMITS, VELLUM_RIM } from './modules/chronicle.mjs';
import { parseCond, condTrigger, implies, compileAxioms } from './lib/condlang.mjs';

const clone = o => JSON.parse(JSON.stringify(o));
const vault = indexVault(vaultFilesFrom(null));
const base = loadChronicle();
const NAMES = { hubTrigger: 'zin_afrit_is_hub', hostTrigger: 'zin_einar_is_host', panelFlags: ['zin_realm_open'] };
const GATES = { low_country: 'has_country_flag = x', two_shores: 'always = no', kalioth: 'always = no', sea_doors: 'always = no', sea_roads: 'always = no', ice: 'always = no' };
const read = rel => readFileSync(fileURLToPath(new URL(rel, import.meta.url)), 'utf8');

// A planted entry in a copy of the data, checked alone.
async function planted(entry, extra = {}) {
  const d = clone(base);
  d.entries.push({ id: 199, key: 'planted', title: 'A Planted Entry', short: null, title_after: null, subtitle: 'Before the Ages · Test', plate: null, unlock: 'start', related: [], secrets: [], category: 'order', file: 'test', ...entry });
  Object.assign(d, extra);
  return chronicleProblems(d, { vault, only: e => e.key === 'planted' });
}
const para = (text, src = [{ note: '01 - Cosmology/The Fading.md', section: 'Established effect' }]) => ({ text, status: 'established', sources: src });

test('Chronicle: the data holds every category with at least five entries, unique ids and keys, and passes every builder check', async () => {
  const { errors, warnings } = await chronicleProblems(clone(base), { vault });
  assert.deepEqual(errors, []);
  const authored = base.entries.filter(e => !e.generated);
  assert.ok(authored.length >= 120 && authored.length <= 400, `${authored.length} authored entries`);
  assert.equal(base.categories.length, 14);
  for (const c of base.categories) assert.ok(base.entries.filter(e => e.category === c.key).length >= 5, c.key);
  assert.equal(new Set(base.entries.map(e => e.id)).size, base.entries.length);
  assert.equal(new Set(base.entries.map(e => e.key)).size, base.entries.length);
  // every realm of the regional histories has its Roots and Signs entry
  // the second edition: every realm of roster v2 on the map and its formables, ancient cultures, landless and event realms
  assert.ok(base.entries.filter(e => e.category === 'realms').length >= 320);
  assert.deepEqual(base.realmMissing, []);
  // the End of the Age has nothing open at the start, the open categories have
  assert.equal(base.entries.filter(e => e.category === 'last_crowns' && e.unlock === 'start').length, 0);
  // every in-scope vault section is cited or excluded with a reason
  assert.equal(warnings.filter(w => w.startsWith('coverage:')).length, 0);
});

test('Chronicle: every flag an entry reads is a shared-contract flag', () => {
  const contract = read('../../docs/specs/04_mechanics/00_shared_contract.md') + read('../../docs/specs/04_mechanics/00_contract_additions.md');
  const flags = new Set();
  for (const e of base.entries) for (const c of [e.unlock, ...e.parts.map(p => p.when), e.title_after?.when, ...(e.plate_after ?? []).map(p => p.when)].filter(Boolean)) for (const m of c.matchAll(/F:([a-z0-9_]+)/g)) flags.add(m[1]);
  const unknown = [...flags].filter(f => !contract.includes(`\`${f}\``));
  assert.deepEqual(unknown, []);
});

test('Chronicle: the unlock language parses, compiles and decides implication with the axioms', () => {
  const ax = compileAxioms(base.axioms);
  assert.equal(condTrigger(parseCond('rev')), 'has_global_flag = zin_afrit_revealed');
  assert.match(condTrigger(parseCond('F:zin_horos_dead, S>=8')), /AND = \{\n\thas_global_flag = zin_horos_dead\n\tcheck_variable = \{ global\.zin_einar_stage > 7 \}\n\}/);
  assert.match(condTrigger(parseCond('rev | hub')), /OR = \{\n\thas_global_flag = zin_afrit_revealed\n\tzin_chr_viewer_is_hub = yes\n\}/);
  assert.ok(implies(parseCond('rev, F:zin_afrit_dead'), parseCond('rev | hub'), ax));
  assert.ok(!implies(parseCond('F:zin_einar_awake'), parseCond('heir'), ax));
  assert.ok(implies(parseCond('F:zin_einar_returned'), parseCond('heir'), ax), 'stage 9 implies the heir is known');
  assert.ok(implies(parseCond('S>=8'), parseCond('S>=5'), ax));
  assert.ok(!implies(parseCond('S>=5'), parseCond('S>=8'), ax));
  assert.throws(() => parseCond('F:zin_x, '));
  assert.throws(() => parseCond('Q:zin_x'));
});

test('Chronicle: each secrecy rule fails a planted entry (spec section 12, negative tests)', async () => {
  const one = async (entry, pattern) => { const { errors } = await planted(entry); assert.ok(errors.some(e => pattern.test(e)), `${pattern}: ${errors.join(' | ')}`); };
  await one({ parts: [{ when: 'start', paragraphs: [para('The temples say Afrit kept the grain rolls.')] }] }, /"Afrit" needs rev \| hub/);
  await one({ unlock: 'F:zin_einar_awake', parts: [{ when: 'F:zin_einar_awake', paragraphs: [para('Einar walked south from the ice.')] }] }, /"Einar" needs heir/);
  await one({ parts: [{ when: 'start', paragraphs: [para('Glo, the heart of the castle, glows green.')] }] }, /Glo called a heart/);
  await one({ parts: [{ when: 'start', paragraphs: [para('The tale of the War of the Last Crowns is told in every hall.')] }] }, /open at the start/);
  await one({ parts: [{ when: 'start', paragraphs: [para('Muzerar sank beneath the sea.')] }] }, /"Muzerar" needs D:low_country/);
  await one({ parts: [{ when: 'start', paragraphs: [para('The Deliverer is a demon who wears a mask.')] }] }, /"demon" beside the Deliverer/);
  await one({ parts: [{ when: 'start', paragraphs: [para('Servants sustain Zol in the black north.')] }] }, /kl_sealed_015/);
  await one({ parts: [{ when: 'start', paragraphs: [para('Šodolōro lies in the north.')] }] }, /not a Windows-1252 character/);
  await one({ parts: [{ when: 'start', paragraphs: [para('The game remembers this.')] }] }, /meta word/);
  await one({ parts: [{ when: 'start', paragraphs: [para('Merchants bought rifles in the market.')] }] }, /banned word/);
  await one({ parts: [{ when: 'start', paragraphs: [para('It was said, "they came".')] }] }, /forbidden character/);
  await one({ parts: [{ when: 'start', paragraphs: [para('A people stood 3,000 years before Aen.')] }] }, /years before Aen/);
});

test('Chronicle: structure failures of a planted entry (page fit, links, conditions, sources, hashes)', async () => {
  const long = Array.from({ length: 40 }, (_, i) => `The ${i + 1}th sentence of an overlong paragraph runs on.`).join(' ');
  const errorsOf = async e => (await planted(e)).errors.join(' | ');
  assert.match(await errorsOf({ parts: [{ when: 'start', paragraphs: [para(long)] }] }), /a paragraph of \d+ lines/);
  assert.match(await errorsOf({ related: ['no_such_entry'], parts: [{ when: 'start', paragraphs: [para('A plain line.')] }] }), /related no_such_entry does not exist/);
  assert.match(await errorsOf({ parts: [{ when: 'start', paragraphs: [para('A plain line.')] }, { when: 'Q:bad', paragraphs: [para('More.')] }] }), /unknown atom kind/);
  assert.match(await errorsOf({ unlock: 'rev', parts: [{ when: 'rev', paragraphs: [para('A plain line.')] }, { when: 'heir', paragraphs: [para('More.')] }] }), /does not imply the unlock/);
  assert.match(await errorsOf({ parts: [{ when: 'start', paragraphs: [para('A plain line.', [{ note: '01 - Cosmology/Nowhere.md', section: 'X' }])] }] }), /the vault has no note/);
  const { warnings } = await planted({ parts: [{ when: 'start', paragraphs: [para('A plain line.', [{ note: '01 - Cosmology/The Fading.md', section: 'Established effect', sha256: '0'.repeat(64) }])] }] });
  assert.ok(warnings.some(w => /stale/.test(w)), 'a stale hash is reported');
  assert.match(await errorsOf({ title: 'An Extraordinarily Long Title That Cannot Fit The Page Box At All', parts: [{ when: 'start', paragraphs: [para('A plain line.')] }] }), /the title is \d+ px wide/);
});

test('Chronicle: the knowledge-layer register lets open questions and attributed claims pass, and still catches answers', () => {
  const kl = knowledgeRules(), ctx = { axioms: compileAxioms(base.axioms), futureTerms: base.futureTerms, kl };
  assert.deepEqual(secrecyFindings('Whether the Gala are kin to the Sunhot elves, no chronicle of men can say.', parseCond('start'), ctx), []);
  assert.ok(secrecyFindings('The Gala are kin to the Sunhot elves.', parseCond('start'), ctx).some(f => /kl_mystery_017/.test(f)));
  assert.deepEqual(secrecyFindings('The King of Demons rules the Nether.', parseCond('start'), ctx), []);
  // the King of Demons' name is open since 23 November 2026 (kl_mystery_005 retired); what Golbran is stays a mystery
  assert.deepEqual(secrecyFindings('The demons call him Ulgoch.', parseCond('start'), ctx), []);
  assert.ok(secrecyFindings('Golbran is a lesser spirit of the hills.', parseCond('start'), ctx).some(f => /kl_mystery_016/.test(f)));
  // the name of Roka's people is a mystery (V4): a whole invented name is caught in either apostrophe and either order, the plain wording passes
  for (const s of ["Roka's people, the Varrok, dwell in the Abyss.", 'Roka’s kin, called the Varrok, keep the ledges.', 'The Varrok, the people of Roka, keep the galleries.'])
    assert.ok(secrecyFindings(s, parseCond('start'), ctx).some(f => /kl_mystery_014/.test(f)), s);
  assert.deepEqual(secrecyFindings("Roka's people keep apart on the ledges of the Abyss.", parseCond('start'), ctx), []);
});

test('Chronicle: the four entries that name Ulgoch pass the knowledge register (owner answer 121, kl_mystery_005 retired)', () => {
  const kl = knowledgeRules(), ctx = { axioms: compileAxioms(base.axioms), futureTerms: base.futureTerms, kl };
  assert.ok(!kl.some(r => r.id === 'kl_mystery_005'), 'kl_mystery_005 is retired');
  const naming = base.entries.filter(e => !e.generated && e.parts.some(p => p.paragraphs.some(q => /\bUlgoch\b/.test(q.text))));
  assert.deepEqual(naming.map(e => e.key).sort(), ['angels_demons', 'king_of_demons', 'nether', 'open_gates']);
  for (const e of naming) for (const p of e.parts) for (const q of p.paragraphs.filter(q => /\bUlgoch\b/.test(q.text)))
    assert.deepEqual(secrecyFindings(q.text, parseCond(p.when), ctx), [], `${e.key} (${p.when})`);
});

test('Chronicle: the open text at the start names no secret, and the hub reads its own record without the heir', async () => {
  const d = clone(base); await chronicleProblems(d, { vault });
  const open = d.entries.filter(e => e.unlock === 'start');
  const text = open.flatMap(e => [e.title, e.short ?? '', e.subtitle, ...e.parts.filter(p => p.when === 'start').flatMap(p => p.paragraphs.map(q => q.text))]).join('\n');
  for (const re of [/\bAfrit\b/, /Hidden Council/, /Kingdom Behind the Throne/, /\bEinar\b/, /Man from the Ice/, /\bSevrin\b/, /Ring of Doors/]) assert.ok(!re.test(text), `${re} in open text`);
  for (const s of text.split(/(?<=[.!?])\s+/)) assert.ok(!(/\bGlo\b/.test(s) && /\bheart\b/.test(s)), `Glo and heart: ${s}`);
  const hub = d.entries.filter(e => e.unlock === 'rev | hub');
  assert.ok(hub.length >= 10, `${hub.length} hub entries`);
  for (const e of hub) for (const p of e.parts.filter(p => p.when === 'rev | hub')) for (const q of p.paragraphs) assert.ok(!/\bEinar\b/.test(q.text), `${e.key} names Einar`);
});

test('Chronicle: the emitted window wires every control, every text key and every trigger, the AI never uses it, and two emits are identical', async () => {
  const d = clone(base); await chronicleProblems(d, { vault });
  const a = await emitChronicle(d, { names: NAMES, deepGates: GATES, plateOf: () => null });
  const b = await emitChronicle(clone(d), { names: NAMES, deepGates: GATES, plateOf: () => null });
  for (const k of ['triggers', 'effects', 'sloc', 'sgui']) assert.equal(a[k], b[k], `${k} is not deterministic`);
  assert.deepEqual(a.loc, b.loc);
  const gui = chronicleGui(d);
  assert.equal(gui, chronicleGui(clone(d)));
  const elements = new Set([...gui.matchAll(/name = "([a-z0-9_]+)"/g)].map(m => m[1]));
  assert.ok(elements.has('zin_chronicle_window'));
  for (let i = 1; i <= d.categories.length; i++) assert.ok(elements.has(`zin_chr_cat_${i}`));
  for (let k = 1; k <= CHR_LAYOUT.slots; k++) assert.ok(elements.has(`zin_chr_slot_${k}`) && elements.has(`zin_chr_slot_${k}_new`));
  for (let k = 1; k <= LIMITS.links; k++) assert.ok(elements.has(`zin_chr_link_${k}`));
  assert.match(gui, /shortcut = "ESCAPE"/);
  assert.match(a.sgui, /ai_enabled = \{ always = no \}/);
  assert.match(a.sgui, /context_type = player_context/);
  assert.match(a.sgui, /dirty = zin_ui_tick/);
  // every click and visibility key names an element of the window
  for (const m of a.sgui.matchAll(/^\t{3}([a-z0-9_]+?)(_click|_click_enabled|_visible) = \{/gm)) assert.ok(elements.has(m[1]), `${m[1]}${m[2]} has no element`);
  // every click effect calls only Chronicle effects (the window shows, it never decides)
  const effects = new Set([...a.effects.matchAll(/^([a-z0-9_]+) = \{/gm)].map(m => m[1]));
  for (const m of a.sgui.matchAll(/_click = \{\n([\s\S]*?)\n\t{3}\}/g)) for (const call of m[1].matchAll(/([a-z0-9_]+) = yes/g)) assert.ok(effects.has(call[1]), `${call[1]} is not a Chronicle effect`);
  assert.ok(!/add_political_power|add_stability|set_global_flag|country_event|news_event|add_ideas/.test(a.effects), 'the Chronicle changes no mechanic');
  // every localisation key a scripted text can return exists
  // The engine reads localization_key (vanilla spelling); localisation_key is an unexpected token and the line is lost.
  assert.ok(!/localisation_key/.test(a.sloc), 'scripted localisation uses localization_key');
  for (const m of a.sloc.matchAll(/localization_key = ([A-Za-z0-9_]+)/g)) assert.ok(a.loc[m[1]] !== undefined, `${m[1]} has no text`);
  for (const m of gui.matchAll(/text = "([A-Za-z0-9_]+)"/g)) assert.ok(a.loc[m[1]] !== undefined, `${m[1]} has no text`);
  // every trigger the scripts read is written
  const trig = new Set([...a.triggers.matchAll(/^([a-z0-9_]+) = \{/gm)].map(m => m[1]));
  for (const m of [...a.effects.matchAll(/\b(zin_chr_(?:unlocked|unread|part|cat|deep)_[a-z0-9_]+) = yes/g), ...a.sgui.matchAll(/\b(zin_chr_(?:unlocked|unread|part|cat|deep)_[a-z0-9_]+) = yes/g)]) assert.ok(trig.has(m[1]), `${m[1]} is not written`);
  // the open entries' first pages hold no secret word (the compiled text, not only the data)
  for (const e of d.entries.filter(x => x.unlock === 'start')) {
    const keys = [`zin_chr_${e.id}_title`, `zin_chr_${e.id}_short`, `zin_chr_${e.id}_sub`, ...Object.keys(a.loc).filter(k => k.startsWith(`zin_chr_${e.id}_p`))];
    for (const k of keys) assert.ok(!/\b(Afrit|Einar|Hidden Council|Sevrin)\b|Man from the Ice/.test(a.loc[k]), `${k}`);
  }
  // script files are ASCII
  for (const k of ['triggers', 'effects', 'sloc', 'sgui']) assert.ok(!/[^\x00-\x7f]/.test(a[k]), `${k} has a non-ASCII character`);
});

// The window in the kit (the lead, 17 November 2026): it ends at the foot of a 1280 x 720 screen, its columns stand inside the frame's
// gilt bead, every row inside its well, the paging under the last row, the page's parts inside the vellum, and the window draws no
// piece of the old Chronicle chrome (the stone frame, the red cloth, the slate insets and rows).
test('Chronicle: the kit window fits 720 px, its columns inside the bead, rows inside their wells, the page inside its vellum', async () => {
  const L = CHR_LAYOUT, inside = (a, b, what) => assert.ok(a.x >= b.x && a.y >= b.y && a.x + (a.w ?? 0) <= b.x + b.w && a.y + (a.h ?? 0) <= b.y + b.h, what);
  assert.ok(L.y + L.h <= 720 && L.w <= 1280, `${L.w} x ${L.h} at y ${L.y}`);
  const inner = { x: L.bead.side + L.pad, y: L.bead.end + L.pad, w: L.w - 2 * (L.bead.side + L.pad), h: L.h - 2 * (L.bead.end + L.pad) };
  for (const k of ['cats', 'list', 'page']) inside(L[k], inner, `${k} inside the bead`);
  for (let i = 0; i < base.categories.length; i++) inside({ ...L.catBtn, y: L.catBtn.y + i * L.catBtn.pitch }, L.cats, `category ${i + 1} in its well`);
  inside(L.footer, L.cats, 'the read line in the categories\' well');
  assert.ok(L.catBtn.y + 12 * L.catBtn.pitch + L.catBtn.h <= L.footer.y, 'the read line under the last category');
  for (let k = 0; k < L.slots; k++) inside({ ...L.slot, y: L.slot.y + k * L.slot.pitch }, L.list, `slot ${k + 1} in the list's well`);
  assert.ok(L.slot.y + (L.slots - 1) * L.slot.pitch + L.slot.h <= L.listNav.prev.y, 'the list paging under the last slot');
  assert.ok(L.slot.w >= LIMITS.shortPx + 8 + 24, 'a slot holds the longest list title and the unread mark');
  for (const k of ['plateFrame', 'pTitle', 'pSub', 'body', 'seeAlso']) inside(L[k], L.page, `${k} on the vellum`);
  const paper = { x: L.page.x + VELLUM_RIM, y: L.page.y + VELLUM_RIM, w: L.page.w - 2 * VELLUM_RIM, h: L.page.h - 2 * VELLUM_RIM };
  for (const p of L.links) inside({ ...p, ...L.link }, paper, 'a link wholly on the vellum\'s paper, clear of its rim');
  assert.equal(L.seeAlso.y + L.seeAlso.h, L.pageNav.label.y + L.pageNav.label.h, '"See also" and the page counter on one baseline');
  inside(L.plate, L.plateFrame, 'the plate in its well');
  assert.ok(L.body.y + L.body.h <= L.pageNav.prev.y && L.pageNav.prev.y + 20 <= L.links[0].y, 'body, paging and links one under the other');
  const gui = chronicleGui(base);
  assert.doesNotMatch(gui, /GFX_zin_frame_chronicle|GFX_zin_chr_(?:title_cloth|inset|page|plate_frame|category|row|link)"|GFX_closebutton/);
  assert.match(gui, /quadTextureSprite = "GFX_zin_kit_frame"/);
  assert.equal((gui.match(/frame = 3/g) ?? []).length, base.categories.length + L.slots, 'every category and slot shows its selection as the kit row\'s third frame');
  // the pager on the kit's chevrons; the unread mark small and shown only for an unread row
  assert.doesNotMatch(gui, /GFX_zin_chr_arrow_(?:prev|next)/);
  assert.equal((gui.match(/GFX_zin_kit_scroll_(?:left|right)/g) ?? []).length, 4);
  assert.equal((gui.match(/spriteType = "GFX_zin_chr_new"\s*position = \{[^}]*\}\s*alwaystransparent = yes\s*scale = 0\.75/g) ?? []).length, L.slots);
  const { sgui } = await emitChronicle(base, { names: NAMES, deepGates: GATES, plateOf: () => null });
  for (let k = 1; k <= L.slots; k++) assert.match(sgui, new RegExp(`zin_chr_slot_${k}_new_visible = \\{\\s*check_variable = \\{ zin_chr_list\\^num > ${k - 1} \\}\\s*check_variable = \\{ zin_chr_list_new\\^${k - 1} = 1 \\}`), `slot ${k}'s mark only when unread`);
});

// The category signs without rings (the lead, 17 November 2026): every category's sign is cut from the accepted sigil sheets at 24 x 24,
// the Order of Being and Peoples from the redrawn sheet, and the build keeps no ringed sigil.
test('Chronicle: the fourteen category signs come from the ring-free sheets at 24 px, the Order and Peoples from the redraw', async () => {
  const { ringFreeSigils } = await import('./modules/chronicle.mjs');
  const { rawFile, provenanceFile } = await import('./lib/paths.mjs');
  const { acceptance } = await import('./modules/presentation.mjs');
  const lines = readFileSync(provenanceFile(), 'utf8').split('\n').filter(Boolean).map(l => JSON.parse(l));
  const chrome = { sprites: base.categories.map(c => ({ name: `GFX_zin_chr_sigil_${c.key}`, img: null })) };
  const added = new Map(), staged = { add: (p, b) => added.set(p, b) };
  const cut = await ringFreeSigils(chrome, staged, lines, { rawFile, acceptance });
  assert.equal(cut.size, 14);
  assert.equal(cut.get('faiths').sheet, 'ui/chronicle/chronicle_sigils_c.png');
  for (const s of chrome.sprites) assert.deepEqual([s.img?.w, s.img?.h], [24, 24], s.name);
  assert.equal(cut.get('order').sheet, 'ui/chronicle/chronicle_sigils_b.png');
  assert.equal(cut.get('peoples').sheet, 'ui/chronicle/chronicle_sigils_b.png');
  assert.equal(cut.get('relics').sheet, 'ui/chronicle/chronicle_sigils_a.png');
  assert.ok(added.has('art/source/ui/chronicle/chronicle_sigils_a.png') && added.has('art/source/ui/chronicle/chronicle_sigils_b.png'));
});

test('A numbered heading of a note is cited by its title, so a renumbering keeps the citation and a heading that disappears still fails', () => {
  const at = md => indexVault(new Map([['Novel/outline.md', md]])).get('Novel/outline.md');
  const before = at('# Outline\n### 8. Leaving\nShe leaves.\n### 9. The snowline fair\nThe fair.\n### 10. Twice\na\n### 11. Twice\nb\n');
  const after = at('# Outline\n### 8. The snowline fair\nThe fair.\n### 9. Leaving\nShe leaves.\n');
  assert.equal(sectionOf(before, { section: 'Leaving' }), '8. Leaving');
  assert.equal(sectionOf(after, { section: 'Leaving' }), '9. Leaving');
  assert.equal(after.sections.get(sectionOf(after, { section: 'Leaving' })).sha256, before.sections.get('8. Leaving').sha256);
  // the full heading still resolves; a title that is gone, or held by two headings, does not
  assert.equal(sectionOf(after, { section: '9. Leaving' }), '9. Leaving');
  assert.equal(after.sections.has(sectionOf(after, { section: 'Kaerila' })), false);
  assert.equal(before.sections.has(sectionOf(before, { section: 'Twice' })), false);
  // the aliases never enter the sections, which the coverage check walks
  assert.equal([...after.sections.keys()].join('|'), 'Outline|8. The snowline fair|9. Leaving');
  // a citation still written with the old number finds the heading that now carries its title
  assert.equal(sectionOf(after, { section: '8. Leaving' }), '9. Leaving');
  assert.equal(after.sections.has(sectionOf(after, { section: '6. Kaerila' })), false);
});

test('A numbered citation whose number moved resolves by its title and the check warns; a title that is gone fails', () => {
  const vault = indexVault(new Map([['Novel/outline.md', '### 9. Leaving\nShe leaves.\n']]));
  const note = vault.get('Novel/outline.md');
  assert.equal(sectionOf(note, { section: '8. Leaving' }), '9. Leaving');
  assert.equal(sectionOf(note, { section: 'Leaving' }), '9. Leaving');
  assert.equal(note.sections.has(sectionOf(note, { section: '8. Gone' })), false);
  assert.match(readFileSync(new URL('./modules/chronicle.mjs', import.meta.url), 'utf8'), /is now numbered .* \(renumbered; cite it by its title\)/);
});

test('Every citation of a Novel/ or World/ file names its section by the heading title, not its number, unless the title is not unique', () => {
  const data = loadChronicle(), vault = indexVault(vaultFilesFrom(null));
  const numbered = [];
  for (const e of data.entries) for (const p of e.parts ?? []) for (const q of p.paragraphs ?? []) for (const s of q.sources ?? []) {
    const m = /^\d+(?:\.\d+)*\.?\s+(.+)$/.exec(s.section ?? '');
    if (!/^(Novel|World)\//.test(s.note ?? '') || !m) continue;
    const note = vault.get(s.note);
    if (note && sectionOf(note, { section: m[1] }) === s.section) numbered.push(`${e.id} ${s.note} ${s.section}`);
  }
  assert.deepEqual(numbered, []);
});

// The novel lane renames and renumbers docs/novel/outline.md (the lead, 23 November 2026): every heading a Chronicle entry cites in a
// Novel/ file must still exist under that title and carry text of its own (a part heading such as "Part One: The Waste" has none).
// docs/novel/check_chronicle_citations.mjs runs the same check from the novel side after each rename.
test('Every Novel/ heading the Chronicle cites still exists after the outline is renamed, and has text of its own', () => {
  const data = loadChronicle(), vault = indexVault(vaultFilesFrom(null));
  const EMPTY = 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855';
  const broken = [];
  for (const e of data.entries) for (const p of e.parts ?? []) for (const q of p.paragraphs ?? []) for (const s of q.sources ?? []) {
    if (!/^Novel\//.test(s.note ?? '')) continue;
    const note = vault.get(s.note), key = note && sectionOf(note, s), sec = note?.sections.get(key);
    if (!note) broken.push(`${e.id}: ${s.note} is gone`);
    else if (!sec) broken.push(`${e.id}: ${s.note} has no heading "${s.section}"`);
    else if (sec.sha256 === EMPTY) broken.push(`${e.id}: ${s.note} "${key}" has no text of its own`);
  }
  assert.deepEqual(broken, []);
});
