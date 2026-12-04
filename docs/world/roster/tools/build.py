"""Join the world bible chapters into docs/world/roster/roster_v2.json.

Run from the repository root:
    python docs/world/roster/tools/build.py
    python docs/world/roster/tools/check.py        (set PYTHONIOENCODING=utf-8 on Windows)

The second pass of the chapters (22 November 2026) gives every land a full realm table, a ruler table or columns,
a flag list and a table that hands out today's states. This builder reads those tables (chapters.py), joins them
with tools/content/data/world/roster.json and state_assignment.json, and writes the JSON. The few judgements a
table cannot carry (which realms are strange and of what kind, which are wild, which old realm a renamed realm
continues) are in judgements.py, each with its chapter source.
"""
import json, re, sys, os, collections, subprocess
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from chapters import tables, find_table, section_lines, bullet_flags, block_fields, states_pair, millions, clean
from judgements import STRANGE, WILD_REALMS, CONTINUES, FAMILY, LAND_FILES, MASTER, RULERS, POP_TABLES, FLAGS, HANDOUT, BEHIND, STATUS_DEFAULT, ID_TABLES, UNOWNED_OVERRIDES, UNOWNED_WILD_LAND, LAND

roster = json.load(open("tools/content/data/world/roster.json", encoding="utf-8"))
assign = json.load(open("tools/content/data/world/state_assignment.json", encoding="utf-8"))
OLD = {r["tag"]: r for r in roster["realms"]}
OLD_BY_NAME = {r["name"].lower().removeprefix("the "): r["tag"] for r in roster["realms"]}
OLD_STATES = {r["tag"]: next((x["states"] for x in assign["realms"] if x["realm"] == r["key"]), 0) for r in roster["realms"]}
STATE_OWNER = {s["id"]: OLD.get(s["owner"], {}).get("tag", s["owner"]) for s in assign["states"]}
for u in assign["unowned"]:
    STATE_OWNER[u["id"]] = "unowned"

# the previous table (for statuses the owner gave in the first pass)
try:
    prev = json.loads(subprocess.run(["git", "show", "8a0af156a:docs/world/roster/roster_v2.json"], capture_output=True, text=True, encoding="utf-8").stdout)
    PREV = {r["name"]: r for r in prev["realms"]}
except Exception:
    PREV = {}
# the Cold Lands' restored names (answer 404) continue the first pass's records of the names they replace
for new_, old_ in (("Wonderland", "Austklev"), ("The North Yeti Lands", "Ghaahu"), ("Portogalor", "Zhagrask"), ("Titanos", "Nivaros")):
    if old_ in PREV: PREV.setdefault(new_, PREV[old_])

REGION_OF = {}
def norm(n):
    n = re.sub(r"\s*\((strange|wild)\)\s*$", "", n.strip())
    m = re.match(r"^(.*?)\s*\((?:the region:\s*)?((?:the |The )?[A-Z][^()]*)\)$", n)
    if m:  # "Ghaumbhu (the region: the Yeti Lands)": the realm's name, the owner's label kept as the region's
        REGION_OF[m.group(1)] = m.group(2)
        n = m.group(1)
    return n

# realms the chapters renamed after their keys were in use (answers 126, 250): the key stays, because ownership_v2.json, the courts and
# the size targets name it
# answer 404 (116, 294): the Cold Lands' four restored names keep the keys of the names they replace
STABLE_KEYS = {"The Mushroom Forest": "the_heart_ring", "Lunifaen": "the_pale_ring", "Ihuj": "hol", "Wonderland": "austklev",
               "The North Yeti Lands": "ghaahu", "Portogalor": "zhagrask", "Titanos": "nivaros"}

def key_of(name):
    if name in STABLE_KEYS:
        return STABLE_KEYS[name]
    return re.sub(r"[^a-z0-9]+", "_", name.lower().replace("'", "")).strip("_")

def family_of(tongue):
    if not tongue:
        return None
    fams = []
    for word, fam in FAMILY:
        if re.search(word, tongue, re.I) and fam not in fams:
            fams.append(fam)
    return " and ".join(fams) if fams else None

def col(row, *names):
    for n in names:
        for k in row:
            if k.lower() == n.lower():
                return row[k]
    return ""

records, problems = [], []
master_names = {}
for land, fname in LAND_FILES.items():
    heading, need = MASTER[land]
    ln, head, hdr, rows = find_table(fname, heading, need=need)
    rulers = {}
    if land in RULERS:
        _, _, _, rrows = find_table(fname, RULERS[land], need="Ruler")
        rulers = {norm(r["Realm"]): r for r in rrows}
    pops = {}
    if land in POP_TABLES:
        _, _, phdr, prows = find_table(fname, POP_TABLES[land], need="People")
        for r in prows:
            cells = r["_cells"]  # Realm | People | Realm | People
            for a, b in ((0, 1), (2, 3)):
                if a < len(cells) and cells[a]:
                    pops[norm(re.sub(r"\s*\(.*\)", "", cells[a]))] = millions(cells[b], "abs")
    flags = {}
    for kind, where in FLAGS.get(land, []):
        if kind == "table":
            _, _, _, frows = find_table(fname, where, need="Flag")
            got = {norm(r["Realm"]): (r["Flag"], r["_line"]) for r in frows}
        elif kind == "bullets":
            got = bullet_flags(fname, where)
        else:
            got = block_fields(fname, "Flag")
        for k, v in got.items():
            flags.setdefault(k, v)
    reasons = block_fields(fname, "Why it exists")
    for t in tables(fname):
        if t[2][0] == "Realm" and any(h in ("Why it exists", "Reason to exist") for h in t[2]):
            for r0 in t[3]:
                reasons.setdefault(norm(r0["Realm"]), (col(r0, "Why it exists", "Reason to exist"), r0["_line"]))
    for r in rows:
        name = norm(r["Realm"])
        if re.match(r"^(All|Total)\b", name) or "Hushed Cape" in name:
            continue  # summary rows; the Hushed Cape is Umbravel's land, counted in its chapter
        region = REGION_OF.get(name)
        rr = rulers.get(name) or (rulers.get(region) or rulers.get(region.removeprefix("the ").capitalize()) or rulers.get("The " + region.removeprefix("the ")) if region else None) or {}
        pc = col(r, "People and culture", "People, culture, tongue", "Who")
        parts = [p.strip() for p in pc.split(";")]
        people = parts[0] if parts else None
        culture = parts[1] if len(parts) > 1 else None
        tongue_in_cell = None
        if col(r, "People, culture, tongue"):
            if len(parts) == 2:
                culture, tongue_in_cell = None, parts[1]
            elif len(parts) >= 3:
                tongue_in_cell = parts[-1]
        tongue = col(r, "Tongue") or col(rr, "Tongue") or tongue_in_cell
        ruler_cell = col(r, "Ruler", "Ruler and house") or col(rr, "Ruler", "Ruler in 4A 1748")
        house = col(r, "House") or col(rr, "House or line") or None
        st = states_pair(col(r, "States", "States today → proposed"))
        popm = None
        pop_note = None
        if re.match(r"^\s*[—–-]", col(r, "People (millions)", "People (M)")):
            pop_note = col(r, "People (millions)", "People (M)")  # counted outside the living totals
        elif col(r, "People (millions)", "People (M)"):
            popm = millions(col(r, "People (millions)", "People (M)"))
        elif name in pops:
            popm = pops[name]
        elif col(rr, "People (about)"):
            popm = millions(col(rr, "People (about)"), "abs")
        standing = col(r, "Standing", "Free or subject", "Free or whose", "Free or subject; first day", "Free or subject; first-day war", "Free or subject; Oath")
        before = col(r, "Before", "What it was", "Was")
        fl = flags.get(name) or flags.get("The " + name) or flags.get(name.removeprefix("The ")) or (flags.get(region) or flags.get(region.removeprefix("the ")) or flags.get("The " + region.removeprefix("the ")) if region else None)
        if not fl:  # flag column in the master table
            f2 = col(r, "Flag (one line)")
            fl = (f2, r["_line"]) if f2 else None
        tag = CONTINUES.get((land, name))
        if tag is None:
            m = re.search(r"renamed from ([A-Z][\w'’ -]+?)(?:\s*\(|;|,|$)", before or "")
            if m and m.group(1).strip().lower().removeprefix("the ") in OLD_BY_NAME:
                tag = OLD_BY_NAME[m.group(1).strip().lower().removeprefix("the ")]
            elif name.lower().removeprefix("the ") in OLD_BY_NAME and not re.search(r"^\s*new", before or "", re.I):
                tag = OLD_BY_NAME[name.lower().removeprefix("the ")]
        if tag == "new":
            tag = None
        oldname = OLD[tag]["name"] if tag else None
        if oldname:
            if not rr:
                rr = rulers.get(oldname) or rulers.get("The " + oldname) or {}
                if rr:
                    ruler_cell = ruler_cell or col(rr, "Ruler", "Ruler in 4A 1748"); house = house or col(rr, "House or line") or None
                    tongue = tongue or col(rr, "Tongue")
                    if popm is None and not pop_note and col(rr, "People (about)"):
                        popm = millions(col(rr, "People (about)"), "abs")
            if not fl:
                fl = flags.get(oldname) or flags.get("The " + oldname)
            if popm is None and not pop_note:
                popm = pops.get(oldname)
        sk = STRANGE.get(name)
        rec = {
            "key": key_of(name), "name": name, "region": REGION_OF.get(name), "land": land, "onMap": True,
            "kind": "wild realm" if name in WILD_REALMS else ("strange realm" if sk else "ordinary realm"),
            "strangeKind": sk[0] if sk else None,
            "people": people or None, "culture": culture, "tongue": tongue or None, "languageFamily": family_of(tongue),
            "seat": (col(r, "Seat").split(",")[0].strip() or None),
            "states": {"today": OLD_STATES[tag] if tag else (st[0] if st[0] is not None else 0), "target": st[1]},
            "today": {"tag": tag, "name": OLD[tag]["name"], "region": OLD[tag]["region"], "states": OLD_STATES[tag]} if tag else "new",
            "before": before or None,
            "standing": standing or None,
            "firstDayWar": standing if re.search(r"at war|war:|Pulled Stone|Hearth-Iron|Seven Wells|Runaways", standing or "", re.I) and not re.search(r"at war with nobody|outside the war|not at war", standing or "", re.I) else None,
            "ruler": ruler_cell or None, "house": house,
            "populationMillions": popm,
            "populationNote": pop_note,
            "reason": col(r, "Why it exists", "Reason to exist") or reasons.get(name, (None,))[0] or reasons.get("The " + name, (None,))[0] or (reasons.get(oldname, (None,))[0] if oldname else None),
            "flag": fl[0] if fl else None,
            "status": PREV.get(name, {}).get("status") or STATUS_DEFAULT.get(land, "lane proposal"),
            "pass": col(r, "Pass") or ("first" if name in PREV else "second"),
            "source": f"{fname}:{r['_line']}",
        }
        records.append(rec)

# wild/unowned counts per land, from the hand-out tables
wild_counts = {}
handout = collections.defaultdict(list)     # old tag -> [(land, holder, n)]
state_ids = collections.defaultdict(list)   # state id -> [(land, holder)]
rowsums = []
names_by_land = collections.defaultdict(set)
for r in records:
    names_by_land[r["land"]].add(r["name"].lower().removeprefix("the "))
for land, (heading, form) in HANDOUT.items():
    fname = LAND_FILES[land]
    hdr_first = {"by_old": r"^(Holder before|Today's realm)", "by_new": r"^Holder$", "by_new_tags": r"^Holder$", "by_new_counts": r"^Realm after"}[form]
    _, _, hdr, rows = find_table(fname, heading, first_col_re=hdr_first)
    w = 0
    for r in rows:
        first = clean(list(r.values())[0])
        if re.match(r"^(All|Total)\b|^\d+$", first):
            continue
        if form == "by_new_counts":  # Realm after the second pass | States | Held in the first pass by
            n = int(col(r, "States")) if col(r, "States").isdigit() else 0
            rowsums.append({"land": land, "row": first, "tag": None, "stated": n, "today": None,
                            "handedOut": sum(int(x) for x in re.findall(r"\s(\d+)(?:,|$)", " " + col(r, "Held in the first pass by"))), "line": r["_line"], "newRealm": True})
            if re.match(r"^\(?(wild|unowned)", first, re.I):
                w += n
            continue
        if form == "by_old":
            m = re.match(r"^(.+?)\s*\((\w{3}|\d+)\)", first)
            oldname = (m.group(1) if m else first).strip()
            tag = (m.group(2) if m and not m.group(2).isdigit() else None) or OLD_BY_NAME.get(oldname.lower().removeprefix("the "))
            dest = col(r, "Where they go", "Goes to")
            stated = col(r, "States")
            stated = int(stated) if stated.strip().isdigit() else (int(m.group(2)) if m and m.group(2).isdigit() else None)
            dsum = sum(int(x) for x in re.findall(r"\s(\d+)(?:\s*\([^)]*\))?(?:,|$)", " " + dest))
            rowsums.append({"land": land, "row": oldname, "tag": tag, "stated": stated, "today": OLD_STATES.get(tag) if tag else None, "handedOut": dsum, "line": r["_line"]})
            for part in re.split(r",\s*(?![^()]*\))", dest):
                mm = re.match(r"^(.*?)\s+(\d+)\s*(\(.*\))?$", part.strip())
                if not mm:
                    continue
                d, n = mm.group(1).strip(), int(mm.group(2))
                dl = d.lower().removeprefix("the ")
                if re.match(r"^(wild|unowned)", dl):
                    w += n
                    handout[tag or oldname].append((land, "wild", n))
                elif dl in names_by_land[land]:
                    handout[tag or oldname].append((land, d, n))
                else:
                    handout[tag or oldname].append((land, "elsewhere: " + d, n))
        else:
            holder = first
            cell = col(r, "Today's states, by today's holder") if form == "by_new_tags" else col(r, "States")
            if form == "by_new_tags":
                for grp in cell.split(";"):
                    mm = re.match(r"^\s*(\w{3})\s+(.*)", grp.strip())
                    if not mm:
                        continue
                    for sid in re.findall(r"\d+", mm.group(2)):
                        state_ids[int(sid)].append((land, holder))
            else:
                for sid in re.findall(r"(?:^|;)\s*(\d+)\s+[^;]+", cell):
                    state_ids[int(sid)].append((land, holder))
            if re.search(r"\blane\b", holder):
                continue
            if re.match(r"^(wild|unowned|the wild)", holder, re.I):
                w += int(col(r, "Count") or col(r, "States") or 0) if (col(r, "Count") or col(r, "States") or "0").isdigit() else 0
    wild_counts[land] = w

# tables that hand out single states by id inside a count-based chapter (judgements.ID_TABLES)
for land, heading, holder_cols in ID_TABLES:
    _, _, hdr, rows = find_table(LAND_FILES[land], heading, first_col_re=r"^State$")
    for r in rows:
        m = re.match(r"^(\d+)", col(r, "State"))
        holder = next((col(r, c) for c in holder_cols if col(r, c)), "")
        if m and holder and not re.search(r"^\s*(refused|no\b|rejected)", col(r, "Verdict"), re.I):
            state_ids[int(m.group(1))].append((land, holder.strip()))

# today's 22 unowned states: a chapter's hand-out wins; otherwise the accepted proposal of docs/world/roster/unowned_22.md
UNOWNED_TAKEN = []
try:
    import chapters as _ch
    _ch_regions = _ch.REGIONS
    _ch.REGIONS = "docs/world/roster"
    for ln, head, hdr, rows in _ch.tables("unowned_22.md"):
        if hdr[0] == "State" and any("Proposal" in h for h in hdr):
            for r in rows:
                m = re.match(r"^(\d+)", r["State"])
                prop = re.sub(r"[*]", "", col(r, "Proposal")).strip()
                sid = int(m.group(1))
                prop = UNOWNED_OVERRIDES.get(sid, prop)
                if m and sid not in state_ids:
                    holder = "wild" if prop.lower().startswith("wild") else prop
                    land = "?"
                    for lname, rs in names_by_land.items():
                        if holder.lower().removeprefix("the ") in rs:
                            land = lname
                    state_ids[sid].append((land if holder != "wild" else UNOWNED_WILD_LAND.get(sid, "?"), holder))
                    UNOWNED_TAKEN.append({"state": sid, "holder": holder, "source": f"docs/world/roster/unowned_22.md:{r['_line']}"})
    _ch.REGIONS = _ch_regions
except FileNotFoundError:
    pass

for land, n in wild_counts.items():
    records.append({"key": f"wild_{land}", "name": f"Unowned land of the {land.replace('_', ' ')}", "land": land, "onMap": True,
                    "kind": "unowned wilderness block", "strangeKind": None, "states": {"today": None, "target": n}, "today": "new",
                    "status": "lane proposal", "source": f"{LAND_FILES[land]} (state hand-out table)"})

# behind the map
for land, specs in BEHIND.items():
    fname = LAND_FILES[land]
    for spec in specs:
        if spec[0] == "table":
            _, heading = spec[:2]
            _, _, hdr, rows = find_table(fname, heading)
            for r in rows:
                name = norm(r["Realm"])
                text = " ".join(str(v) for k, v in r.items() if k != "_line")
                kind = "formable" if re.search(r"formable", text, re.I) else ("ancient culture" if re.search(r"culture|not a releasable|never a realm", text, re.I) else ("event chain" if "event chain" in text else "releasable"))
                records.append({"key": key_of(name) + "_behind", "name": name, "land": land, "onMap": False, "kind": kind,
                                "whatItWas": col(r, "What it was") or None,
                                "releasedFrom": col(r, "Released from", "Who holds its land", "Who can raise it", "How it returns") or None,
                                "claimant": col(r, "Claimant at the start", "Who claims it") or None,
                                "today": "new", "status": "lane proposal", "source": f"{fname}:{r['_line']}"})
        elif spec[0] == "bullets":
            for n, l in section_lines(fname, spec[1]):
                m = re.match(r"^- \*\*(.+?)\*\*[,:.]?\s*(.*)", l)
                if not m:
                    continue
                for name in re.split(r"\*\* and \*\*", m.group(1)):
                    name = name.strip()
                    text = m.group(2)
                    kind = "formable" if re.search(r"formable", text, re.I) else ("landless at start" if re.search(r"landless", text, re.I) else "releasable")
                    records.append({"key": key_of(name) + "_behind", "name": name, "land": land, "onMap": False, "kind": kind,
                                    "whatItWas": text[:300] or None, "today": "new", "status": "lane proposal", "source": f"{fname}:{n}"})
        elif spec[0] == "fall":
            for ln, head, hdr, rows in tables(fname):
                if not re.match(spec[1], head):
                    continue
                crown = re.sub(r"^4\.\d+\s+", "", head)
                for r in rows:
                    name = norm(r["Realm"])
                    oldc = re.search(r"old crown|revived crown", col(r, "Kind"))
                    tag = OLD_BY_NAME.get(name.lower()) if oldc else None
                    if name == "Torenor":
                        tag = "IFO"
                    records.append({"key": key_of(name) + "_behind", "name": name, "land": land, "onMap": False, "kind": "releasable",
                                    "whatItWas": f"{col(r, 'Kind')} ({crown})", "releasedFrom": "Aenor", "occasion": "Aenor's fall",
                                    "ruler": col(r, "Ruler", "Ruler or house") or None, "follows": col(r, "Follows") or None,
                                    "flag": col(r, "Mark") or None, "crown": crown,
                                    "today": {"tag": tag, "name": OLD[tag]["name"], "region": OLD[tag]["region"], "states": OLD_STATES[tag]} if tag else "new",
                                    "status": col(r, "Status") or "lane proposal", "source": f"{fname}:{r['_line']}"})
            # Aenoro, released as one realm (middle_lands.md 3.11)
            records.append({"key": "aenoro_behind", "name": "Aenoro", "land": land, "onMap": False, "kind": "releasable",
                            "whatItWas": "crown land under the Warden of the Isle", "releasedFrom": "Aenor", "occasion": "Aenor's fall",
                            "today": {"tag": "ORH", "name": "Aenoro", "region": "middle_lands", "states": OLD_STATES["ORH"]},
                            "status": "owner fact (K128); lane proposal", "source": "middle_lands.md 3.11"})

# the realms of today that return (owner answers 240, 247, 252): docs/world/roster/returning.json, written by
# tools/migrations/roster_v2_returning.py; each keeps its tag, its name and its land of today, with an allowed people where its own was
# barred by the owner's rules on peoples
RETURNING = "docs/world/roster/returning.json"
if os.path.exists(RETURNING):
    have = {r["key"] for r in records}
    for x in json.load(open(RETURNING, encoding="utf-8"))["realms"]:
        if x["key"] in have:
            continue
        o = OLD[x["tag"]]
        records.append({
            "key": x["key"], "name": x["name"], "region": None, "land": x["land"], "onMap": x["onMap"],
            "kind": "ordinary realm", "strangeKind": None,
            "people": x["people"] if x["people"] != "as today" else None, "culture": None, "tongue": None, "languageFamily": None,
            "seat": None,
            "states": {"today": OLD_STATES[x["tag"]], "target": None},
            "today": {"tag": x["tag"], "name": o["name"], "region": o["region"], "states": OLD_STATES[x["tag"]]},
            "before": f"returns (owner answer {x['answer']}, {x['group']})" + (f"; {x['barred']} replaced by {x['people']}" if x.get("barred") else ""),
            "standing": x.get("standing") or "free", "firstDayWar": None, "ruler": None, "house": None,
            "populationMillions": None, "populationNote": None, "reason": None, "flag": None,
            "status": f"owner answer {x['answer']}", "pass": "14", "source": RETURNING,
            **({"standingByAnswer": True} if x.get("standing") else {}),
        })

# the realms of the owner's map labels that enter the roster (answer 268): docs/world/roster/labelled.json, written by
# tools/migrations/roster_v2_labelled.py from the lead-approved rows of docs/plans/world_build/label_realms.json; each is a new realm
LABELLED = "docs/world/roster/labelled.json"
if os.path.exists(LABELLED):
    have = {r["key"] for r in records}
    for x in json.load(open(LABELLED, encoding="utf-8"))["realms"]:
        if x["key"] in have:
            continue
        records.append({
            "key": x["key"], "name": x["name"], "region": None, "land": x["land"], "onMap": x["onMap"],
            "kind": "ordinary realm", "strangeKind": None,
            "people": x["people"], "culture": None, "tongue": x.get("tongue"), "languageFamily": None,
            "seat": x.get("seat"),
            "states": {"today": 0, "target": x.get("target")},
            "today": "new",
            "before": x.get("why") or f"a realm of the owner's map labels (answer {x['answer']})",
            "standing": x.get("standing") or "free", "firstDayWar": None, "ruler": x.get("ruler"), "house": None,
            "populationMillions": None, "populationNote": None, "reason": None, "flag": None,
            "status": f"owner answer {x['answer']}; the lead approved the row", "pass": "14", "source": LABELLED,
        })

# the owner's names over the chapters' (keys stay, so ownership, courts and targets keep working): answer 126 named the Heart Ring the
# Mushroom Forest and the Pale Ring Lunifaen; answer 250 spells the IHU realm Ihuj, so it keeps today's name rather than the chapter's Hol
OWNER_NAMES = {"the_heart_ring": ("Mushroom Forest", 126), "the_pale_ring": ("Lunifaen", 126), "hol": ("Ihuj", 250)}
for r in records:
    if r["key"] in OWNER_NAMES:
        nm, ans = OWNER_NAMES[r["key"]]
        if r["name"] != nm:
            r["before"] = f"{r.get('before') or ''}; named {nm} by the owner (answer {ans}), not the chapter's {r['name']}".lstrip("; ")
            r["chapterName"] = r["name"]   # the chapters' tables still name it so (roster_v2_ownership.mjs resolves either)
            r["name"] = nm

# accounting of today's 312
acc = collections.defaultdict(list)
for r in records:
    if isinstance(r.get("today"), dict) and r["today"].get("tag"):
        acc[r["today"]["tag"]].append({"becomes": r["name"], "land": r["land"], "onMap": r["onMap"]})
todayAccount = []
for o in roster["realms"]:
    t = o["tag"]
    given = sum(n for (_, h, n) in handout.get(t, []) if not h.startswith("elsewhere"))
    given_ids = sum(1 for sid, hs in state_ids.items() if STATE_OWNER.get(sid) == t)
    todayAccount.append({"tag": t, "name": o["name"], "region": o["region"], "statesToday": OLD_STATES[t],
                         "continuedBy": acc.get(t, []), "handedOutByCount": handout.get(t, []), "handedOutByStateId": given_ids,
                         "statesAccounted": given + given_ids})

out = {
    "schema": 2,
    "date": "2026-11-22",
    "status": "Lane table joining the fourteen world bible chapters after their second pass; not canon. Each record carries its status and its chapter line.",
    "sources": ["docs/world/regions/*.md at commit " + subprocess.run(["git", "log", "-1", "--format=%h", "--", "docs/world/regions"], capture_output=True, text=True).stdout.strip(),
                "tools/content/data/world/roster.json", "tools/content/data/world/state_assignment.json"],
    "readme": "docs/world/roster/README.md",
    "lands": {k: v for k, v in [("middle_lands", "Middle Lands"), ("west_lands", "West Lands"), ("maelwens_isles", "Maelwen's Isles"), ("cold_lands", "Cold Lands"), ("north_lands", "North Lands"), ("dark_lands", "Dark Lands"), ("umbravel", "Umbravel (the Dead Lands)"), ("magical_lands", "Magical Lands"), ("ember_lands", "Ember Lands"), ("east_lands", "East Lands"), ("south_lands", "South Lands"), ("islands_of_the_south", "Islands of the South"), ("lands_of_the_sun", "Lands of the Sun")]},
    "fieldNotes": "states.today is the continued realm's state count today (or the chapter's own 'before' figure for a new realm); states.target is the chapter's figure. populationMillions comes from the chapter's realm, ruler or population table. standing is the chapter's free-or-subject cell, firstDayWar the same cell when it names a war. today is the continued roster realm or 'new'. pass is first or second.",
    "realms": records,
    "stateIdsHandedOut": {str(k): v for k, v in sorted(state_ids.items())},
    "handOutRows": rowsums,
    "unownedTaken": UNOWNED_TAKEN,
    "todayRoster": todayAccount,
}
keys = collections.Counter(r["key"] for r in records)
for k, c in keys.items():
    if c > 1:
        n = 0
        for r in records:
            if r["key"] == k:
                n += 1
                if n > 1:
                    r["key"] = f"{k}_{r['land']}" if n == 2 else f"{k}_{n}"
# owner answer 133: a realm's land by the region rules (judgements.LAND), after every join, so its rows are read in the chapter it is
# written in; chapterLand keeps that chapter's land for the tools that read its text
for r in records:
    if r["key"] in LAND and LAND[r["key"]] != r["land"]:
        r["chapterLand"] = r["land"]
        r["land"] = LAND[r["key"]]
missing = sorted(set(LAND) - {r["key"] for r in records})
if missing:
    raise SystemExit(f"judgements.LAND names realms that are not in the chapters: {missing}")
os.makedirs("docs/world/roster", exist_ok=True)
text = json.dumps(out, ensure_ascii=False, indent=1) + "\n"
import time
for attempt in range(10):  # OneDrive can hold the file briefly; retry
    try:
        with open("docs/world/roster/roster_v2.json", "w", encoding="utf-8", newline="\n") as fh:
            fh.write(text)
        break
    except OSError:
        time.sleep(1.5)
else:
    raise SystemExit("could not write docs/world/roster/roster_v2.json")
print("records", len(records), "on map", sum(1 for r in records if r["onMap"] and r["kind"] != "unowned wilderness block"), "behind", sum(1 for r in records if not r["onMap"]))
