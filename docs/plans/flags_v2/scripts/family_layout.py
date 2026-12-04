"""Make the review layouts of one family under answers 134 to 137: each realm as Wild, Light, Dominion and Shadow, its start flag cut from the
sheet its accepted arms were drawn on (the plain-arms column), the other three from the family's production sheets.

  python docs/plans/flags_v2/scripts/family_layout.py <briefs.json> <starts.json> <raw dir> <version> <out prefix> <realms per page> <title>

starts.json maps a tag to {"name", "start", "sheet": raw file stem, "row", "rows"} for the accepted arms (column 0 of a four-column sheet),
or {"name", "start", "path": a flag file}. Writes <out prefix>_N.json layouts for scripts/pilot2_sheet.py.
"""
import json
import sys

briefs_path, starts_path, raw_dir, ver, prefix, per_page, title = sys.argv[1:8]
briefs = json.load(open(briefs_path, encoding='utf-8'))
starts = json.load(open(starts_path, encoding='utf-8'))
cells = {}
for s in briefs:
    for k, c in enumerate(s['cells']):
        cells[(c['tag'], c['group'])] = {'path': f"{raw_dir}/prod_{s['number']}-{ver}.png", 'row': k // s['cols'], 'col': k % s['cols'], 'rows': s['rows'], 'cols': s['cols']}
rows = []
for tag, st in starts.items():
    start_src = {'path': st['path']} if 'path' in st else {'path': f"{raw_dir}/{st['sheet']}.png", 'row': st['row'], 'col': 0, 'rows': st['rows'], 'cols': 4}
    row = {'name': st['name'], 'tag': tag, 'start': st['start'], 'cells': {}}
    for g in ['neutrality', 'democratic', 'fascism', 'communism']:
        row['cells'][g] = start_src if g == st['start'] else cells[(tag, g)]
    rows.append(row)
per = int(per_page)
for i in range(0, len(rows), per):
    n = i // per + 1
    json.dump({'title': f"{title} ({n})", 'rows': rows[i:i + per]}, open(f"{prefix}_{n}.json", 'w', encoding='utf-8'), indent=1)
    print(f"{prefix}_{n}.json", len(rows[i:i + per]))
