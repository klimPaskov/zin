"""Read the realm tables of the world bible chapters (docs/world/regions/*.md).

The second pass of the chapters (22 November 2026) gives each land a full realm table; this module finds those
tables by their section headings and returns one row per realm with the columns named by the chapter.
Headings and column names are matched loosely, so a chapter may reword them; when a required table is not
found the build stops and names the chapter and heading.
"""
import re, os

REGIONS = "docs/world/regions"


def read(fname):
    with open(os.path.join(REGIONS, fname), encoding="utf-8") as fh:
        return fh.read().split("\n")


def clean(cell):
    cell = cell.strip()
    cell = re.sub(r"\*\*(.+?)\*\*", r"\1", cell)
    cell = re.sub(r"`([^`]*)`", r"\1", cell)
    return cell.strip()


def tables(fname):
    """Every table of a chapter: (line number, heading, header, rows) with rows as dicts."""
    lines = read(fname)
    out, head, i = [], "", 0
    while i < len(lines):
        l = lines[i]
        if l.startswith("#"):
            head = l.lstrip("#").strip()
        if l.startswith("|") and i + 1 < len(lines) and re.match(r"^\|\s*:?-{3}", lines[i + 1]):
            header = [clean(c) for c in l.strip().strip("|").split("|")]
            rows, j = [], i + 2
            while j < len(lines) and lines[j].startswith("|"):
                cells = [clean(c) for c in lines[j].strip().strip("|").split("|")]
                cells += [""] * (len(header) - len(cells))
                rows.append(dict(zip(header, cells)) | {"_line": j + 1, "_cells": cells})
                j += 1
            out.append((i + 1, head, header, rows))
            i = j
            continue
        i += 1
    return out


def find_table(fname, heading_re, first_col_re=r"^Realm$", need=None):
    found = [t for t in tables(fname) if re.search(heading_re, t[1], re.I) and re.match(first_col_re, t[2][0], re.I)
             and (need is None or any(re.search(need, h, re.I) for h in t[2]))]
    if not found:
        raise SystemExit(f"{fname}: no table under a heading matching {heading_re!r} (first column {first_col_re!r}, needs {need!r})")
    return found[0]


def section_lines(fname, heading_re):
    """(line number, text) of every line in the first section whose heading matches, up to the next heading of the same or higher level."""
    lines = read(fname)
    for i, l in enumerate(lines):
        m = re.match(r"^(#+)\s+(.*)", l)
        if m and re.search(heading_re, m.group(2), re.I):
            lvl, out = len(m.group(1)), []
            for j in range(i + 1, len(lines)):
                m2 = re.match(r"^(#+)\s", lines[j])
                if m2 and len(m2.group(1)) <= lvl:
                    break
                out.append((j + 1, lines[j]))
            return out
    return []


def bullet_flags(fname, heading_re):
    """'- **Name:** text' bullets of a flag section."""
    out = {}
    for n, l in section_lines(fname, heading_re):
        m = re.match(r"^- \*\*(.+?):?\*\*:?\s*(.*)", l)
        if m:
            out[re.sub(r"\s*\(.*\)$", "", m.group(1).rstrip(":").strip())] = (re.sub(r"\s*\[[^\]]*\]\s*$", "", m.group(2)).strip(), n)
    return out


def block_fields(fname, field="Flag"):
    """Prose realm blocks ('**Name.**' or '**Name, ...**' followed by 'Field: ...' lines)."""
    out, cur = {}, None
    for n, l in enumerate(read(fname), 1):
        m = re.match(r"^\*\*([^*]+?)[.,:]?\*\*\s*$", l.strip()) or re.match(r"^\*\*([^*]+?)(?:,[^*]*)?\.\*\*", l.strip())
        if m:
            cur = re.sub(r"\s*\(.*\)$", "", m.group(1).split(",")[0].strip())
            continue
        if cur and l.startswith(field + ":"):
            out.setdefault(cur, (re.sub(r"\s*\[[^\]]*\]\s*$", "", l[len(field) + 1:]).strip(), n))
    return out


def number(s):
    """'85 → 61' -> (85, 61); '12' -> (None, 12); '3,450,000' -> 3450000; 'about 5' -> 5."""
    if s is None:
        return None
    s = s.replace(" ", "").replace(",", "")
    nums = re.findall(r"\d+(?:\.\d+)?", s)
    return [float(x) if "." in x else int(x) for x in nums]


def states_pair(s):
    s = s or ""
    m = re.search(r"(\d+|new|none|—|-)\s*(?:→|->)\s*(?:about\s*)?(\d+)", s)
    if m:
        a = m.group(1)
        return (int(a) if a.isdigit() else 0, int(m.group(2)))
    n = number(s)
    return (None, n[0]) if n else (None, None)


def millions(s, unit="M"):
    """People cells: '44.0' (millions), '560,000', 'about 1,500'."""
    if not s:
        return None
    t = s.replace(",", "")
    m = re.search(r"(\d+(?:\.\d+)?)", t)
    if not m:
        return None
    v = float(m.group(1))
    if unit == "abs" or v >= 1000:
        return round(v / 1e6, 6)
    return v
