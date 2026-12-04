"""Bulk asset redraw (owner answer 170): one review page per family of the first-ten round.

Reads docs/plans/assets_bulk/first_ten_families.json and the cut files of each family (one directory per family id, files named by
item key), and writes docs/plans/assets_bulk/first_ten/family_<id>.jpg with the family named and each picture labelled.

    python -B tools/content/assets_bulk/first_ten_pages.py <cutRoot> [family ...]
"""
import json
import os
import subprocess
import sys

SPEC = 'docs/plans/assets_bulk/first_ten_families.json'
NAMES = {
    'decision': 'Decision icons', 'decision_category_icon': 'Decision category icons', 'decision_category_picture': 'Decision category pictures',
    'state_modifier': 'State and realm modifier icons', 'operation_icon': 'Covert operation icons', 'operation_picture': 'Covert operation phase pictures',
    'agency_upgrade': 'Spy service upgrades (cut to a round vignette at install)', 'agency_logo': 'Spy service emblems', 'special_project_icon': 'Rites and great works (redrawn as pale line art at install)',
    'mio_department': 'Great workshops (guild emblems)', 'mio_policy': 'Workshop policies', 'technology': 'Technologies (free-standing, no round frame)',
    'doctrine': 'Doctrines (black figures, warm accents)', 'commander_trait': 'Commander traits', 'personal_trait': 'Scholar traits',
    'officer_corps_spirit': 'Council of Captains customs', 'counter': 'Unit counters (silhouettes; drawn in the green counter material at install)',
    'raid': 'Raids (recoloured on the gold ramp at install)', 'bop_side': 'Balance of power sides', 'medal': "Unit medals (ZIN's own; names proposed)",
}


def main(root, only):
    spec = json.load(open(SPEC, encoding='utf-8'))
    os.makedirs('docs/plans/assets_bulk/first_ten', exist_ok=True)
    for f in spec['families']:
        if only and f['id'] not in only:
            continue
        d = os.path.join(root, f['id'])
        items = [(it['label'], os.path.join(d, it['key'] + '.png')) for it in f['items']]
        if not all(os.path.exists(p) for _, p in items):
            print('skip', f['id'], '(cut files missing)')
            continue
        w, h = f['canvas']
        title = f"{NAMES.get(f['id'], f['id'])}: first {len(items)}, at the game's size ({w} x {h}) and enlarged."
        subprocess.run([sys.executable, '-B', 'tools/content/assets_bulk/review_sheet.py', 'auto',
                        f"docs/plans/assets_bulk/first_ten/family_{f['id']}.jpg", title, *[f'{l}|{p}' for l, p in items]], check=True)


if __name__ == '__main__':
    main(sys.argv[1], set(sys.argv[2:]))
