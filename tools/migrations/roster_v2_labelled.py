"""Roster v2: the realms of the owner's map labels that enter the roster (answer 268), written as the world bible's labelled list and as
rulings on their states. Only the label realms whose rows the lead has approved come in; the rest of docs/plans/world_build/label_realms.json
waits for the owner's look at the re-cut pictures (answer 286). Deterministic; run from the repository root:

    python -B tools/migrations/roster_v2_labelled.py            dry run: the summary
    python -B tools/migrations/roster_v2_labelled.py --apply    writes docs/world/roster/labelled.json and the labelled entries of
                                                                tools/content/data/world/ownership_v2_rulings.json

The approved rows (the lead, 28 November 2026: zin-lore's tier B plan docs/plans/tier_b/mp_e.md counts on them):
  - Mp'E, the wardens of the hall at Castle Yeldenne: the castle's state (2519), cut from Pertolor's land as the realm file says
    (docs/world/realms/cold_lands.md, Mp'E and open point 5);
  - Mp'Eadomar, the pass-wardens of the vale's one pass: the pass state below the castle (2514, the Yeldenne Heights Foothills), cut
    from Coldor's heights;
  - Perloja, the goblins under Dragon Mountain's south flank: Glimzig (1347), Burrikkrit's state nearest the owner's label;
  - Geelon, a brood of the Ember Broods at the Mushroom Forest's spore-edge: Glimhollow (1779), Brogmar's state nearest the owner's
    label (the label lies about 150 px further south, on land the map gives Selmoth today; the re-cut seeds it at the label)."""
import json, os, sys

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
rd = lambda p: json.load(open(os.path.join(ROOT, p), encoding='utf-8'))

APPROVED = {
    'mpe': dict(name="Mp'E", land='cold_lands', people="men of the Winter Crown, the wardens of Mp'E", seat='Castle Yeldenne', tongue='Coldic, crown speech', culture='winter_crown',
                ruler="the Warden of Mp'E", standing='free; under no crown', target=1, states=[2519],
                source="docs/world/realms/cold_lands.md (Mp'E); docs/plans/tier_b/mp_e.md"),
    'mpeadomar': dict(name="Mp'Eadomar", land='cold_lands', people="men of the Winter Crown, the pass-wardens of the vale's one pass",
                      seat='the pass-hall', tongue='Coldic, crown speech', culture='winter_crown', ruler='Pass-Reeve Ostim', standing='free', target=1, states=[2514],
                      source="docs/world/realms/cold_lands.md (Mp'Eadomar); docs/plans/tier_b/mp_e.md"),
    # the lead, 28 November 2026: zin-lore's Rolls of the Camps plan (docs/plans/tier_b/rolls_of_the_camps.md) counts on both
    'perloja': dict(name='Perloja', land='magical_lands', people='goblins of the warren that refused both crown and moot', seat='Perloja',
                    tongue='Goblin cant', culture='goblin_warrens', ruler='Boss Skrikkit', standing='free', target=1, states=[1347],
                    source="docs/world/realms/magical_lands.md (Perloja); docs/plans/tier_b/rolls_of_the_camps.md"),
    'geelon': dict(name='Geelon', land='magical_lands', people='orcs, a brood of the Ember Broods', seat='Geelon',
                   tongue='Orcish, Camp Speech', culture='iron_clans', ruler='Gera Mugrak', standing='free', target=1, states=[1779],
                   source="docs/world/realms/magical_lands.md (Geelon); docs/plans/tier_b/rolls_of_the_camps.md"),
}

def main():
    apply_ = '--apply' in sys.argv
    labels = {c['key']: c for c in rd('docs/plans/world_build/label_realms.json')['candidates']}
    tags = {t['key']: t['tag'] for t in rd('docs/plans/roster_v2_build/new_tags_draft.json')['tags']}
    sts = {s['id']: s for s in rd('tools/content/data/world/ownership_v2.json')['states']}
    realms, rulings, problems = [], [], []
    for key, a in APPROVED.items():
        c = labels.get(key)
        # once in roster v2, label_realms.py reads the row as carried by itself ("roster v2 realm <key>")
        if not c or not (c['status'] in ('new', 'on_map') or (c['status'] == 'carried' and c.get('why') == f'roster v2 realm {key}')):
            problems.append(f'{key}: not a new label realm in label_realms.json'); continue
        if key not in tags: problems.append(f'{key}: no tag in new_tags_draft.json')
        realms.append(dict(key=key, name=a['name'], land=a['land'], onMap=True, people=a['people'], seat=a['seat'], tongue=a['tongue'], culture=a['culture'], ruler=a['ruler'],
                           standing=a['standing'], target=a['target'], at=c['at'], answer=268, source=a['source']))
        for sid in a['states']:
            if sid not in sts: problems.append(f'{key}: state {sid} is not on the map'); continue
            rulings.append(dict(id=sid, holder=key, answer=268, group='labelled', why=f"{a['name']}, a realm of the owner's map labels, on its state ({a['source']})"))
    # realms cut from a roster realm by an answer (docs/plans/world_build/split_realms.json; answer 299: the Bloodsap Wood): no label, their
    # own point and states
    for a in rd('docs/plans/world_build/split_realms.json')['realms']:
        key = a['key']
        if key not in tags: problems.append(f'{key}: no tag in new_tags_draft.json')
        realms.append(dict(key=key, name=a['name'], land=a['land'], onMap=True, people=a['people'], seat=a['seat'], tongue=a['tongue'], culture=a['culture'], ruler=a['ruler'],
                           standing=a['standing'], target=a['target'], at=a['at'], answer=a['answer'], cutFrom=a['cutFrom'], why=a['why'], source=a['source']))
        for sid in a['states']:
            if sid not in sts: problems.append(f'{key}: state {sid} is not on the map'); continue
            rulings.append(dict(id=sid, holder=key, answer=a['answer'], group='labelled', why=f"{a['name']}, cut from {a['cutFrom']} ({a['why']})"))
    print(f'labelled realms {len(realms)}, state rulings {len(rulings)}, problems {len(problems)}')
    for p in problems: print('  ' + p)
    if apply_ and not problems:
        doc = dict(schema=1, owner='tools/migrations/roster_v2_labelled.py; regenerate, never by hand',
                   note="The realms of the owner's map labels that enter roster v2 (answer 268), and the realms an answer cuts from a roster realm (split_realms.json; answer 299), read by docs/world/roster/tools/build.py; only the rows the lead approved.",
                   realms=realms)
        json.dump(doc, open(os.path.join(ROOT, 'docs/world/roster/labelled.json'), 'w', encoding='utf-8', newline='\n'), ensure_ascii=False, indent=1)
        p = os.path.join(ROOT, 'tools/content/data/world/ownership_v2_rulings.json')
        rul = json.load(open(p, encoding='utf-8'))
        rul['states'] = [r for r in rul['states'] if r.get('group') != 'labelled'] + rulings
        json.dump(rul, open(p, 'w', encoding='utf-8', newline='\n'), ensure_ascii=False, indent=1)
        print('written')

if __name__ == '__main__':
    main()
