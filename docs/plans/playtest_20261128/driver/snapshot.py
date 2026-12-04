"""Back up and restore the owner's HOI4 user-folder files a ZIN playtest night may change.

usage: python snapshot.py take BACKUP_DIR      copy the files below into BACKUP_DIR with their SHA-256
       python snapshot.py check BACKUP_DIR     list every file that differs from the backup, and new saves
       python snapshot.py restore BACKUP_DIR   put the backed-up bytes back and move new autosaves aside
                                               (into BACKUP_DIR/after_run/), never deleting anything

The playtest never edits these files itself; the game writes settings.txt, pdx_settings.txt, continue_game.json and
the monthly autosave on its own, so they are restored byte for byte after the run. Saves named hoi4live_* are the
run's own and are reported, not restored.
"""
import hashlib
import json
import os
import pathlib
import shutil
import sys

USER = pathlib.Path(os.environ['USERPROFILE']) / 'OneDrive' / 'Documents' / 'Paradox Interactive' / 'Hearts of Iron IV'
FILES = ['settings.txt', 'pdx_settings.txt', 'gameplaysettings.txt', 'dlc_load.json', 'continue_game.json',
         'launcher-v2.sqlite', 'dlc_signature', 'game_data.json']
SAVES = USER / 'save games'


def sha(p):
    return hashlib.sha256(p.read_bytes()).hexdigest()


def saves():
    return {p.name: sha(p) for p in SAVES.glob('*.hoi4')} if SAVES.exists() else {}


def take(bk):
    bk.mkdir(parents=True, exist_ok=False)
    man = {'files': {}, 'saves': saves()}
    for f in FILES:
        p = USER / f
        if p.exists():
            shutil.copy2(p, bk / f)
            man['files'][f] = sha(p)
    for name in man['saves']:
        if not name.startswith('hoi4live_'):
            (bk / 'saves').mkdir(exist_ok=True)
            shutil.copy2(SAVES / name, bk / 'saves' / name)
    (bk / 'manifest.json').write_text(json.dumps(man, indent=1))
    print(json.dumps(man, indent=1))


def diff(bk):
    man = json.loads((bk / 'manifest.json').read_text())
    changed = [f for f, h in man['files'].items() if not (USER / f).exists() or sha(USER / f) != h]
    now = saves()
    new = sorted(set(now) - set(man['saves']))
    touched = sorted(n for n in man['saves'] if n in now and now[n] != man['saves'][n])
    gone = sorted(set(man['saves']) - set(now))
    return man, changed, new, touched, gone


def check(bk):
    _, changed, new, touched, gone = diff(bk)
    print(json.dumps({'changed_files': changed, 'new_saves': new, 'changed_saves': touched, 'missing_saves': gone}, indent=1))


def restore(bk):
    man, changed, new, touched, gone = diff(bk)
    after = bk / 'after_run'
    after.mkdir(exist_ok=True)
    for f in changed:
        if (USER / f).exists():
            shutil.copy2(USER / f, after / f)
        shutil.copy2(bk / f, USER / f)
    for n in touched + gone:
        if n.startswith('hoi4live_'):
            continue
        if (SAVES / n).exists():
            shutil.move(str(SAVES / n), str(after / n))
        shutil.copy2(bk / 'saves' / n, SAVES / n)
    for n in new:
        if not n.startswith('hoi4live_'):
            shutil.move(str(SAVES / n), str(after / n))
    print('restored files', changed, 'restored saves', touched + gone,
          'moved aside', [n for n in new if not n.startswith('hoi4live_')])
    check(bk)


if __name__ == '__main__':
    {'take': take, 'check': check, 'restore': restore}[sys.argv[1]](pathlib.Path(sys.argv[2]))
