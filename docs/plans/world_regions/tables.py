"""Markdown tables for README.md from the proposals (worker 6, 22 November 2026). Run after propose.py; prints to stdout."""
import os, sys, json
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
import regions as R
import propose as P
T = json.load(open(P.TARGETS, encoding='utf-8'))
roster = json.load(open(os.path.join(R.ROOT, 'tools', 'content', 'data', 'world', 'roster.json'), encoding='utf-8'))
realm = {r['tag']: r for r in roster['realms'] if r.get('tag')}
props = {o: json.load(open(os.path.join(R.WORK, f'proposal_{o}.json'))) for o in P.OPTIONS}
C = json.load(open(os.path.join(R.WORK, 'cent.json')))
nst = {}
for s, v in C['states'].items(): nst[v['owner']] = nst.get(v['owner'], 0) + 1
N = R.NAMES
def pop(t): return T['realms'].get(t, {}).get('total', 0)
def m(v): return f'{v / 1e6:.2f} M' if v >= 1e5 else f'{v:,}'
base = props['hardtmuth']
se_tags = set()
for o, Pr in props.items():
    for t, r in Pr['realms'].items():
        if r in ('south_lands', 'east_lands') and realm.get(t, {}).get('region') in ('south_lands', 'east_lands'): se_tags.add(t)
print('### Realms that change region under every option\n')
print('| Realm | Tag | Today | Proposed | States | People | Why |')
print('| --- | --- | --- | --- | ---: | ---: | --- |')
for t, r in sorted(base['realms'].items(), key=lambda kv: (N[realm[kv[0]]['region']], realm[kv[0]]['name'])):
    if t in se_tags: continue
    print(f"| {realm[t]['name']} | {t} | {N[realm[t]['region']]} | {N[r]} | {nst.get(t, 0)} | {m(pop(t))} | {base['why'][t].split(': ', 1)[1]} |")
print('\n### South and East: the realms each option moves\n')
print('| Realm | Tag | Today | ' + ' | '.join(P.OPTIONS[o]['title'].split(': ')[1] for o in P.OPTIONS) + ' | States | People |')
print('| --- | --- | --- | ' + ' | '.join('---' for _ in P.OPTIONS) + ' | ---: | ---: |')
for t in sorted(se_tags, key=lambda t: realm[t]['name']):
    cells = [N[props[o]['realms'].get(t, realm[t]['region'])] for o in P.OPTIONS]
    print(f"| {realm[t]['name']} | {t} | {N[realm[t]['region']]} | " + ' | '.join(cells) + f" | {nst.get(t, 0)} | {m(pop(t))} |")
print('\n### The demography\'s region totals (each realm keeps its people)\n')
print('| Region | Reviewed (K116) | ' + ' | '.join(P.OPTIONS[o]['title'] for o in P.OPTIONS) + ' |')
print('| --- | ---: | ' + ' | '.join('---:' for _ in P.OPTIONS) + ' |')
old = base['population_old']
for r in sorted(set(old) | set(base['population_new']), key=lambda r: -old.get(r, 0)):
    print(f"| {N[r]} | {m(old.get(r, 0))} | " + ' | '.join(m(props[o]['population_new'].get(r, 0)) for o in P.OPTIONS) + ' |')
print('\n### Realms with land on both sides of a line (pass 13 draws their borders on it)\n')
print('| Realm | Tag | Line | Region | Land on each side (px) |')
print('| --- | --- | --- | --- | --- |')
seen = set()
for o, Pr in props.items():
    for t, v in Pr['split'].items():
        k = (t, v['line'])
        if k in seen: continue
        seen.add(k)
        print(f"| {v['name']} | {t} | {v['line']} | {N[v['realm_region']]} | " + ', '.join(f'{N[a]} {b:,}' for a, b in v['px'].items()) + ' |')
print('\n### The edge strips\n')
edge = {}
for s, r in base['states'].items():
    if r == 'edge':
        o = C['states'][s]['owner']; edge.setdefault(o, []).append(int(s))
print('| Owner today | Tag | Its region | Edge | States |')
print('| --- | --- | --- | --- | --- |')
for o, ss in sorted(edge.items(), key=lambda kv: str(kv[0])):
    side = '/'.join(sorted({'west' if C['states'][str(s)]['x'] < 2560 else 'east' for s in ss}))
    print(f"| {realm.get(o, {}).get('name', 'none')} | {o} | {N.get(realm.get(o, {}).get('region'), '-')} | {side} | {', '.join(map(str, sorted(ss)))} |")
