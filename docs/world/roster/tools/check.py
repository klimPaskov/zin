"""Checks over docs/world/roster/roster_v2.json and the chapters; prints the material for the README findings.
Run from the repository root after build.py (PYTHONIOENCODING=utf-8 on Windows).
"""
import json, re, collections, itertools, unicodedata, glob, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from names import MYTH_AND_FICTION, RETIRED_LABELS, GENERIC_WORDS, OWNER_RULED
RULED = {w.lower().removeprefix('the ') for w in OWNER_RULED}

D = json.load(open("docs/world/roster/roster_v2.json", encoding="utf-8"))
R = D["realms"]
LANG = json.load(open("tools/content/data/world/languages.json", encoding="utf-8"))
REG = {"tritons_islands": "maelwens_isles", "zols_mistake": "umbravel"}
lands = list(D["lands"])
onmap = [r for r in R if r["onMap"] and r["kind"] != "unowned wilderness block"]
wild = {r["land"]: r["states"]["target"] for r in R if r["kind"] == "unowned wilderness block"}
behind = [r for r in R if not r["onMap"]]
CH = {f: open(f, encoding="utf-8").read().split("\n") for f in sorted(glob.glob("docs/world/regions/*.md"))}

def h(t): print("\n== " + t)

h("1 counts")
today = collections.Counter(); today_on = collections.Counter(); today_states = collections.Counter()
for x in D["todayRoster"]:
    l = REG.get(x["region"], x["region"]); today[l] += 1; today_states[l] += x["statesToday"]
    if x["statesToday"]: today_on[l] += 1
after = collections.Counter(r["land"] for r in onmap)
beh = collections.Counter(r["land"] for r in behind)
for l in lands:
    print(f"{l:22} today {today[l]:3} ({today_on[l]:3} on map, {today_states[l]:4} states) -> on map {after[l]:3}; behind {beh[l]:3}; wild {wild.get(l, 0)}")
print("TOTAL today", sum(today.values()), "on map", sum(today_on.values()), "-> on map", len(onmap), "behind", len(behind), "wild", sum(wild.values()))
print("kinds on map", collections.Counter(r["kind"] for r in onmap), "behind", collections.Counter(r["kind"] for r in behind))
dupe_on_behind = sorted({r["name"] for r in behind} & {r["name"] for r in onmap})
print("on the map and still listed behind it:", dupe_on_behind)

h("2 accounting")
assign = json.load(open("tools/content/data/world/state_assignment.json", encoding="utf-8"))
roster = json.load(open("tools/content/data/world/roster.json", encoding="utf-8"))
key2tag = {r["key"]: r["tag"] for r in roster["realms"]}
owner = {s["id"]: s["owner"] for s in assign["states"]}
for u in assign["unowned"]: owner[u["id"]] = "unowned"
ids = {int(k): [h for h in v if not re.search(r"\blane\b|^to |^the Magical Lands$|^the Middle Lands$", h[1])] for k, v in D["stateIdsHandedOut"].items()}
ids = {k: v for k, v in ids.items() if v}
for sid, hs in sorted(ids.items()):
    if len(hs) > 1: print("  STATE ID TWICE", sid, hs)
rows = D["handOutRows"]
for l in lands:
    rl = [r for r in rows if r["land"] == l]
    if not rl: continue
    bad = [f"{r['row']} ({r['stated']} stated, {r['handedOut']} handed out, line {r['line']})" for r in rl if r["stated"] is not None and r["handedOut"] != r["stated"]]
    first = [r["row"] for r in rl if r["tag"] and r["stated"] is not None and r["today"] is not None and r["stated"] != r["today"]]
    print(f"  {l}: {len(rl)} rows, stated total {sum(r['stated'] or 0 for r in rl)}; rows not adding up: {bad}; rows keyed by a size other than today's: {len(first)} {first[:12]}")
covered = collections.Counter()
for sid, hs in ids.items(): covered[owner.get(sid, "?")] += 1
first_keyed = {r["land"] for r in rows if (r["tag"] and r["stated"] is not None and r["today"] is not None and r["stated"] != r["today"]) or r.get("newRealm")}
id_lands = collections.defaultdict(set)
for sid, hs in ids.items():
    for ld, hd in hs: id_lands[owner.get(sid, "?")].add(ld)
for x in D["todayRoster"]:
    covered[x["tag"]] += sum(n for (ld, hd, n) in x["handedOutByCount"] if not hd.startswith("elsewhere") and ld not in first_keyed and ld not in id_lands[x["tag"]])
first_tags = {x["tag"] for x in D["todayRoster"] if (x["region"] if x["region"] != "tritons_islands" else "maelwens_isles") in first_keyed}
miss, over = [], []
for x in D["todayRoster"]:
    c = covered.get(x["tag"], 0)
    if x["tag"] in first_tags: continue
    if c < x["statesToday"]: miss.append(f"{x['tag']} {x['name']} {c}/{x['statesToday']}")
    if c > x["statesToday"]: over.append(f"{x['tag']} {x['name']} {c}/{x['statesToday']}")
print("  lands whose hand-out table starts from the first pass's realms, not today's:", sorted(first_keyed))
print("  today's realms whose states are not all handed out (by id or by a row keyed to today's size):", len(miss), miss)
print("  handed out more than once:", over)
print("  today's unowned states handed out:", sum(1 for sid in ids if owner.get(sid) == "unowned"), "of", len(assign["unowned"]))
for x in D["todayRoster"]:
    if len(x["continuedBy"]) > 1: print("  CONTINUED TWICE", x["tag"], x["name"], x["continuedBy"])

h("3 strange")
for r in onmap:
    if r["strangeKind"]: print(f"  {r['land']:22} {r['name']:20} {r['strangeKind']:34} {r['kind']:14} states {r['states']['target']}")
sk = collections.Counter(r["strangeKind"] for r in onmap if r["strangeKind"])
print("  kinds twice", [k for k, c in sk.items() if c > 1])
per = collections.Counter(r["land"] for r in onmap if r["strangeKind"])
print("  per land", {l: per[l] for l in lands})

h("4 names")
def norm(s): return unicodedata.normalize("NFKD", s).encode("ascii", "ignore").decode().lower().removeprefix("the ").strip()
names = collections.defaultdict(set)
for r in R:
    if r["kind"] == "unowned wilderness block": continue
    names[norm(r["name"])].add(("realm" if r["onMap"] else "behind", r["key"], r["land"]))
    if r.get("seat") and not re.match(r"none", r["seat"], re.I):
        names[norm(re.sub(r"\s*\(.*\)", "", r["seat"]))].add(("seat", r["key"], r["land"]))
for n, s in sorted(names.items()):
    on = {k for role, k, ld in s if role in ("realm", "seat")}
    if len(on) > 1: print("  SAME NAME", n, sorted(s))
def lev(a, b):
    if abs(len(a) - len(b)) > 1: return 9
    prev = list(range(len(b) + 1))
    for i, ca in enumerate(a, 1):
        cur = [i]
        for j, cb in enumerate(b, 1): cur.append(min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (ca != cb)))
        prev = cur
    return prev[-1]
nm = sorted(n for n, s in names.items() if len(n) >= 4)
for a, b in itertools.combinations(nm, 2):
    if lev(a, b) == 1 and {k for _, k, _ in names[a]} != {k for _, k, _ in names[b]}:
        print("  ONE LETTER", a, sorted(names[a])[0][1:], "|", b, sorted(names[b])[0][1:])
unc = set()
for line in open("docs/name_table.md", encoding="utf-8"):
    p = [x.strip() for x in line.split("|")]
    if len(p) > 6 and p[5] == "uncertain": unc.add(norm(p[1]))
for n in names:
    if n in unc: print("  UNCERTAIN READING AS NAME", n, sorted(names[n])[:2])
def find_ban(o):
    if isinstance(o, dict):
        for k, v in o.items():
            if k == "banned_substrings": return v
            f = find_ban(v)
            if f: return f
for n in names:
    if n in RULED: continue
    for b in find_ban(LANG):
        if b in n.replace(" ", "").replace("-", ""): print("  BANNED SUBSTRING", b, "in", n)
bad = re.compile(r"(sh|th|kh|tz|kk)|(ast|arn|esh|oth|ekod|pael|dil|ath)$")
for r in R:
    if r["land"] != "middle_lands" or r["kind"] == "unowned wilderness block": continue
    if r["onMap"] and r.get("people") and not r["people"].lower().startswith("men"): continue
    for role, v in (("realm", r["name"]), ("seat", r.get("seat"))):
        for w in re.findall(r"[A-Za-z'-]+", v or ""):
            if w[0].isupper() and bad.search(w.lower()) and w not in ("Freshon", "The"): print("  ML SOUND RULE", role, w, r["source"])

h("4b names from real myth or other fiction, anywhere in the chapters")
print("  owner-ruled, not flagged:", "; ".join(f"{k} ({v})" for k, v in OWNER_RULED.items()))
for word, what in MYTH_AND_FICTION.items():
    if word.lower() in RULED: continue
    pat = re.compile(r"(?<![\w-])" + re.escape(word) + r"(?![\w-])")
    hits = [f"{os.path.basename(f)}:{i}" for f, ls in CH.items() for i, l in enumerate(ls, 1) if pat.search(l)]
    if hits: print(f"  {word} ({what}): {len(hits)} lines: {', '.join(hits[:8])}")
h("4c the owner's retired borrowed labels still in the chapters")
for word in RETIRED_LABELS:
    pat = re.compile(r"(?<![\w-])" + re.escape(word) + r"(?![\w-])" if not word.startswith("-") else r"\b\w+" + re.escape(word[1:]) + r"\b")
    for f, ls in CH.items():
        for i, l in enumerate(ls, 1):
            for m in pat.finditer(l):
                ctx = l[max(0, m.start() - 60): m.end() + 60]
                print(f"  {m.group(0)}: {os.path.basename(f)}:{i}: ...{ctx}...")
h("4d plain-English or generic realm and seat names")
for r in R:
    if r["kind"] == "unowned wilderness block": continue
    for role, v in (("realm", r["name"]), ("seat", r.get("seat"))):
        if not v: continue
        words = [w.lower() for w in re.findall(r"[A-Za-z]+", v) if w.lower() not in ("the", "of", "and", "a")]
        if v.lower().removeprefix("the ") in RULED: continue
        if words and all(w in GENERIC_WORDS for w in words):
            print(f"  {role:6} {v:32} {r['land']:20} {r['source']}")

h("5 rules")
for r in onmap:
    p = (r.get("people") or "").lower()
    if p and not p.startswith("men") and (r["states"]["target"] or 0) > 5 and r["name"] != "Umbravel":
        print(f"  NICHE? {r['land']:20} {r['name']:22} {p[:40]:40} {r['states']['target']:3} states, {r['populationMillions']} M")
print("  Oath:", sorted(r["name"] for r in onmap if re.search(r"Oath", r.get("standing") or "") and not re.search(r"not (in|of) the Oath|outside the Oath", r.get("standing") or "")))
for r in onmap:
    if r["firstDayWar"]: print("  WAR", r["land"], r["name"], ":", r["firstDayWar"][:110])

h("7 states and people")
for l in lands:
    tgt = sum((r["states"]["target"] or 0) for r in onmap if r["land"] == l)
    print(f"  {l:22} realms {tgt:4} + wild {wild.get(l, 0):4} = {tgt + wild.get(l, 0):4}  (today's region {today_states[l]:4})")
print("  ALL realms+wild", sum((r["states"]["target"] or 0) for r in onmap) + sum(wild.values()), "today's map", 2620)
pops = collections.defaultdict(float); miss = collections.defaultdict(list)
for r in onmap:
    if r["populationMillions"] is not None: pops[r["land"]] += r["populationMillions"]
    elif not r.get("populationNote"): miss[r["land"]].append(r["name"])
print("  population by land", {k: round(v, 2) for k, v in pops.items()}, "TOTAL", round(sum(pops.values()), 1))
print("  missing population", dict(miss))
print("  counted outside the living:", [(r["name"], r["populationNote"]) for r in onmap if r.get("populationNote")])
top = sorted(onmap, key=lambda r: -(r["populationMillions"] or 0))[:6]
print("  largest", [(r["name"], r["populationMillions"]) for r in top])

h("8 missing")
for f in ("ruler", "seat", "tongue", "flag", "reason", "populationMillions"):
    m = [r["name"] for r in onmap if not r.get(f) and not (f == "populationMillions" and r.get("populationNote"))]
    print(f"  no {f}: {len(m)} {m[:30]}")
print("  no language family:", [(r["name"], r["tongue"]) for r in onmap if r.get("tongue") and not r.get("languageFamily")])
