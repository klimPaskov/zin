"""Check a history/states file against what the mod's own state files meet (measured on the tree's 2 620 files, 22 November 2026).

check_state(rel, data, provinces=None) -> list of problems (empty when the file is good):
  - plain UTF-8 with no BOM (the game's parser reads a BOM as part of the first token: "Unexpected token: \ufeffstate")
  - LF line endings only, ending in a newline, and starting "state = {" as every tree file does
  - parses as one top-level `state = { ... }` block with balanced braces and only key = value pairs
  - keys only those the tree uses: id, name, manpower, state_category, impassable, force_link_ownership_to, resources, history, provinces
  - id an integer equal to the file name's number; name a quoted string; manpower a non-negative integer
  - state_category one the game defines (common/state_category in the mod or the installed game)
  - provinces a non-empty list of integers, and (when `provinces` is given) exactly those provinces in that order
"""
import os, re

ROOT = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', '..', '..'))
GAME = r'C:/Program Files (x86)/Steam/steamapps/common/Hearts of Iron IV'
KEYS = {'id', 'name', 'manpower', 'state_category', 'impassable', 'force_link_ownership_to', 'resources', 'history', 'provinces'}
CATEGORIES = {os.path.splitext(f)[0] for d in (os.path.join(GAME, 'common', 'state_category'), os.path.join(ROOT, 'common', 'state_category'))
              if os.path.isdir(d) for f in os.listdir(d) if f.endswith('.txt')}
TOKEN = re.compile(r'\s*(?:(#[^\n]*)|("(?:[^"\\]|\\.)*")|([{}=])|([^\s{}=#"]+))')


def tokens(text):
    out, i = [], 0
    while i < len(text):
        m = TOKEN.match(text, i)
        if not m or m.end() == i:
            if text[i:].strip() == '': break
            raise ValueError(f'unreadable text at {i}: {text[i:i + 20]!r}')
        i = m.end()
        if m.group(1): continue
        out.append(m.group(2) or m.group(3) or m.group(4))
    return out


def parse(toks, i=0, depth=0):
    """A block's contents -> list of (key, value) or bare values; value is a str or a list."""
    items = []
    while i < len(toks):
        t = toks[i]
        if t == '}':
            if depth == 0: raise ValueError('a closing brace with no block open')
            return items, i + 1
        if t == '{':
            v, i = parse(toks, i + 1, depth + 1); items.append((None, v)); continue
        if i + 1 < len(toks) and toks[i + 1] == '=':
            if i + 2 >= len(toks): raise ValueError(f'{t} = with no value')
            if toks[i + 2] == '{':
                v, i = parse(toks, i + 3, depth + 1); items.append((t, v))
            else:
                items.append((t, toks[i + 2])); i += 3
            continue
        items.append((None, t)); i += 1
    if depth: raise ValueError('a block is not closed')
    return items, i


def check_state(rel, data, provinces=None):
    p = []
    if data.startswith(b'\xef\xbb\xbf'): p.append('starts with a UTF-8 BOM')
    try: text = data.decode('utf-8')
    except UnicodeDecodeError as e: return p + [f'not UTF-8: {e}']
    if '\r' in text: p.append('has CR line endings')
    if not text.endswith('\n'): p.append('does not end in a newline')
    if not text.lstrip('\ufeff').startswith('state = {'): p.append('does not start "state = {"')
    try: top, _ = parse(tokens(text.lstrip('\ufeff')))
    except ValueError as e: return p + [f'does not parse: {e}']
    if len(top) != 1 or top[0][0] != 'state' or not isinstance(top[0][1], list): return p + ['is not one top-level state = { } block']
    body = top[0][1]; keys = [k for k, _ in body]
    if None in keys: p.append('holds a bare value in the state block')
    for k in sorted(set(k for k in keys if k) - KEYS): p.append(f'unknown key {k}')
    for k in ('id', 'name', 'manpower', 'state_category', 'provinces'):
        if keys.count(k) != 1: p.append(f'{k} appears {keys.count(k)} times')
    d = {k: v for k, v in body if k}
    m = re.match(r'(\d+)-', os.path.basename(rel))
    if not (isinstance(d.get('id'), str) and d['id'].isdigit()) or (m and d.get('id') != m.group(1)): p.append(f"id {d.get('id')!r} does not match the file name")
    if not (isinstance(d.get('name'), str) and d['name'].startswith('"')): p.append('name is not a quoted string')
    if not (isinstance(d.get('manpower'), str) and d['manpower'].isdigit()): p.append(f"manpower {d.get('manpower')!r} is not a non-negative integer")
    if d.get('state_category') not in CATEGORIES: p.append(f"state_category {d.get('state_category')!r} is not defined")
    pr = d.get('provinces')
    if not isinstance(pr, list) or not pr or not all(k is None and isinstance(v, str) and v.isdigit() for k, v in pr): p.append('provinces is not a non-empty list of integers')
    elif provinces is not None and [int(v) for _, v in pr] != list(provinces): p.append('provinces differ from the source state')
    if 'impassable' in d and d['impassable'] not in ('yes', 'no'): p.append(f"impassable {d['impassable']!r}")
    if 'history' in d and not isinstance(d['history'], list): p.append('history is not a block')
    return p
