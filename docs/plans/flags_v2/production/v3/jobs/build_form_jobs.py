"""Builds the flags v3 job files of a form of rule from its facts file.

Run from the repository root:
  python docs/plans/flags_v2/production/v3/jobs/build_form_jobs.py temple
Reads  docs/plans/flags_v2/production/v3/jobs/forms_<form>_facts.json  (written by gen_<form>_facts.py)
Writes docs/plans/flags_v2/production/v3/jobs/forms_<form>_01.json and onward, about 30 jobs each, in the v3 job shape flagrun.mjs reads
(asset <TAG>_<form>, gov <form>, idempotency key flags_v3-<asset>-<ver> formed by the runner).
The brief keeps the sentence structure of the v3 briefs: the period manner, "Reference 1 is a real banner...", the flat-colour sentence,
"The flag:" with the exact arms and the form's setting, and the field sentence.  Only the temple form is defined so far; a new form adds
its setting function to FORMS.  The rules come from docs/plans/ideology_redesign/flag_briefs.md ("The manner of each form").
"""
import json, math, re, sys

V = 'docs/plans/flags_v2/production/v3/jobs/'
PER_FILE = 30
MAX_BRIEF = 4000

TAIL = (" is a real banner: follow its field, colours and the way its charge sits, as a full rectangle without its cut, pole or setting. "
        "The other references are more real banners and period art: follow their drawing manner, how figures, crowns, crosses and buildings are stylised "
        "and the richness of their colours; never copy their arms, parchment, texture or aged colour. "
        "Paint flat, even colours exactly as named, edge to edge: no glow, halo, light rays or vignette, no darkening toward the edges, "
        "and no black where the flag names another colour. ")
BANNED = re.compile(r"\b(birds?|eagles?|ravens?|owls?|fish|crescents?|pure white|white field|hands?|(?<!horse-)tails?|swallowtail|pennon|fleur)\b", re.I)


def temple(r, facts):
    """Temple (rule by the keepers of a faith): the realm's own banner kept whole, its colours and charge unchanged, with the sign of this
    realm's own faith set in the layout chosen for the realm in the facts (chief, canton, within, above, border or foot)."""
    arms = r['arms'].rstrip('.')
    sign, lay = r['faith_sign'], r['layout']
    keep = "In the Temple form this banner is kept whole, its colours and its main charge unchanged"
    end = ", in pale gold, with no lettering or script anywhere"
    if lay == 'chief':
        return "%s. %s, with across the top a broad pale-cream sanctuary chief carrying %s%s" % (arms, keep, sign, end)
    if lay == 'canton':
        return "%s. %s, with in the upper corner at the hoist a pale-cream square canton carrying %s%s" % (arms, keep, sign, end)
    if lay == 'within':
        return "%s. %s, and the main charge is set within %s%s" % (arms, keep, r['faith_frame'], end)
    if lay == 'above':
        return "%s. %s, and above the main charge, drawn straight on the field with no dividing line and no chief, stands %s%s" % (arms, keep, sign, end)
    if lay == 'border':
        return "%s. %s, with round the whole edge a broad pale-gold border made of %s repeated evenly%s" % (arms, keep, r['faith_repeat'], end)
    if lay == 'foot':
        return "%s. %s, with along the foot a broad pale-cream sanctuary band carrying %s%s" % (arms, keep, sign, end)
    raise ValueError(lay)


FORMS = {'temple': ('Temple', temple)}


def why(r):
    basis = {'realm': "the realm's own faith", 'people': "no faith of its own on record, so its people's faith", 'none': 'no faith on record for the realm or its people, so a bare sanctuary arch'}[r['faith_basis']]
    if r['faith_basis'] == 'none':
        return 'No faith on record for the realm or its people, so a bare sanctuary arch: %s. Layout %s: %s.' % (r['faith_sign'], r['layout'], r['layout_why'])
    return '%s: %s (%s). Layout %s: %s.' % (r['faith'], r['faith_sign'], basis, r['layout'], r['layout_why'])


def main(form):
    title_form, setting = FORMS[form]
    facts = json.load(open(V + 'forms_%s_facts.json' % form, encoding='utf8'))
    jobs, bad = [], []
    for tag, r in facts['realms'].items():
        if not r['arms']:
            bad.append('%s: no arms' % tag)
            continue
        if BANNED.search(r['faith_sign']):
            bad.append('%s: banned word in sign' % tag)
        if not r['keep_banned_charge'] and BANNED.search(r['arms']):
            bad.append('%s: banned word in arms (%s)' % (tag, BANNED.search(r['arms']).group(0)))
        arms_form = setting(r, facts)
        field = re.split(r'[;.]', r['arms'])[0].strip()
        brief = ('One national flag for a medieval-fantasy strategy game: the %s flag of %s, a realm of %s, painted in the manner of %s. Reference 1%sThe flag: %s. '
                 'Its field is exactly as named, flat and even out to every edge: %s.') % (title_form, r['name'], r['people_title'], r['manner'], TAIL, arms_form, field)
        if len(brief) > MAX_BRIEF:
            bad.append('%s: brief %d long' % (tag, len(brief)))
        jobs.append({
            'asset': '%s_%s' % (tag, form), 'tag': tag, 'gov': form, 'start': r['start_form'], 'people': r['people_id'], 'cell': '%s-%s' % (tag, form),
            'kind': 'faith', 'layout': r['layout'], 'why': why(r), 'proposed': False, 'library': r['library'], 'faith': r['faith_id'], 'faith_basis': r['faith_basis'],
            'refs_note': r['refs_note'], 'brief': brief, 'references': r['references']})
    if bad:
        print('\n'.join(bad))
        sys.exit(1)
    n = math.ceil(len(jobs) / PER_FILE)
    size = math.ceil(len(jobs) / n)
    for i in range(n):
        part = jobs[i * size:(i + 1) * size]
        with open(V + 'forms_%s_%02d.json' % (form, i + 1), 'w', encoding='utf8', newline='\n') as f:
            json.dump(part, f, indent=1, ensure_ascii=False)
            f.write('\n')
    print('%d jobs in %d files of up to %d' % (len(jobs), n, size))


main(sys.argv[1] if len(sys.argv) > 1 else 'temple')
