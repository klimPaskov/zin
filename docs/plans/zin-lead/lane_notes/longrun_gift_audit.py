"""Audit: for every compiled focus tree, every add_equipment_to_stockpile archetype gift against the start technologies of the
realms that load the tree (history/countries set_technology). A gift whose archetype no start or later... is reported when none
of the archetype's variants is enabled by a start technology of a realm that uses the tree."""
import os, re, glob, collections
R = 'C:/Users/klimp/OneDrive/Documents/Paradox Interactive/Hearts of Iron IV/mod/zin/'
enable = collections.defaultdict(set)   # equipment variant -> techs
for f in glob.glob(R + 'common/technologies/*.txt'):
    t = open(f, encoding='utf-8-sig', errors='replace').read()
    for m in re.finditer(r'^\t([a-z0-9_]+) = \{(.*?)^\t\}', t, re.S | re.M):
        for e in re.finditer(r'enable_equipments = \{([^}]*)\}', m.group(2)):
            for v in e.group(1).split():
                enable[v].add(m.group(1))
arche = collections.defaultdict(set)    # archetype -> variants
for f in glob.glob(R + 'common/units/equipment/*.txt'):
    t = open(f, encoding='utf-8-sig', errors='replace').read()
    for m in re.finditer(r'^\t([a-z0-9_]+) = \{(.*?)^\t\}', t, re.S | re.M):
        a = re.search(r'\barchetype = ([a-z0-9_]+)', m.group(2))
        if a:
            arche[a.group(1)].add(m.group(1))
start = {}                               # tag -> techs, focus tree
for f in glob.glob(R + 'history/countries/*.txt'):
    tag = os.path.basename(f)[:3]
    t = open(f, encoding='utf-8-sig', errors='replace').read()
    techs = set()
    for b in re.finditer(r'set_technology = \{([^}]*)\}', t):
        techs |= set(re.findall(r'([a-z0-9_]+) = 1', b.group(1)))
    start[tag] = techs
trees = {}
for f in glob.glob(R + 'common/national_focus/*.txt'):
    t = open(f, encoding='utf-8-sig', errors='replace').read()
    tid = re.search(r'\bid = ([a-z0-9_]+)', t)
    gifts = set(re.findall(r'add_equipment_to_stockpile = \{\s*type = ([a-z0-9_]+)\s*amount = \d', t))
    cb = re.search(r'country = \{(.*?)\n\t\}', t, re.S)
    tags = re.findall(r'(?:original_)?tag = ([A-Z0-9]{3})', cb.group(1)) if cb else []
    trees[os.path.basename(f)] = (tid.group(1) if tid else None, gifts, tags)
# which tree each realm loads
load = collections.defaultdict(list)
for f in glob.glob(R + 'history/countries/*.txt'):
    t = open(f, encoding='utf-8-sig', errors='replace').read()
    m = re.search(r'load_focus_tree = \{?\s*(?:tree = )?([a-z0-9_]+)', t)
    if m:
        load[m.group(1)].append(os.path.basename(f)[:3])
bad = []
for fname, (tid, gifts, tags) in sorted(trees.items()):
    for g in sorted(gifts):
        if g not in arche:
            continue  # a variant, not an archetype
        techs = set().union(*(enable[v] for v in arche[g])) if arche[g] else set()
        for tag in tags:
            if not (start.get(tag, set()) & techs):
                bad.append((fname, g, tag))
by = collections.defaultdict(list)
for f, g, tag in bad:
    by[(f, g)].append(tag)
for (f, g), tags in sorted(by.items()):
    print(f, g, ' '.join(sorted(tags)))
print('trees with tags:', sum(1 for t in trees.values() if t[2]), 'of', len(trees))
