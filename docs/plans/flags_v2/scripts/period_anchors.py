"""Fetch one period source per people of the banner-language table (owner answers 187 and 188) from Wikimedia Commons, for the review pages and
as style anchors for drawing manner only.

  python docs/plans/flags_v2/scripts/period_anchors.py <root> <banner_language.json> [id=File:Exact title.jpg ...]

For each people, the table's "commons" search term is searched in the File namespace; the first image whose licence is public domain or CC0
(then CC BY or CC BY-SA) is fetched as the API's 500 px thumbnail (Wikimedia refuses full-size downloads to scripts and serves only its
standard thumbnail widths) into docs/assets/flags_v2_prod/period_anchors/<id>.jpg, outside git. Overrides name an exact file for a people.
The page, licence, artist, thumbnail URL and SHA-256 are written back into the table under each people's "anchor". Read every fetched
image before use: a search can return a modern photograph or the wrong object.
"""
import hashlib
import json
import os
import sys
import time
import urllib.parse
import urllib.error
import urllib.request
import re

root, table = sys.argv[1:3]
over = dict(a.split('=', 1) for a in sys.argv[3:])
UA = {'User-Agent': 'zin-flag-research/1.0 (period style study)'}
API = 'https://commons.wikimedia.org/w/api.php?'
D = f'{root}/docs/assets/flags_v2_prod/period_anchors'
os.makedirs(D, exist_ok=True)


def fetch(url):
    for wait in (0, 20, 60, 120):
        time.sleep(wait + 3)
        try:
            return urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=60).read()
        except urllib.error.HTTPError as e:
            if e.code != 429:
                raise
    raise RuntimeError('rate-limited four times: ' + url)


def get(params):
    return json.loads(fetch(API + urllib.parse.urlencode(params)))


def info(titles):
    r = get({'action': 'query', 'titles': '|'.join(titles), 'prop': 'imageinfo', 'iiprop': 'url|extmetadata|mime', 'iiurlwidth': 500, 'format': 'json'})
    out = {}
    for p in r['query']['pages'].values():
        ii = (p.get('imageinfo') or [{}])[0]
        em = ii.get('extmetadata', {})
        out[p['title']] = {'thumb': (ii.get('thumburl') or '').split('?')[0], 'mime': ii.get('mime'), 'page': ii.get('descriptionurl'),
                           'licence': em.get('LicenseShortName', {}).get('value', ''), 'artist': em.get('Artist', {}).get('value', '')[:200]}
    return out


T = json.load(open(table, encoding='utf-8'))
for p in T['peoples']:
    if p['id'] not in over and p.get('anchor', {}).get('sha256'):
        continue
    if p['id'] in over:
        cands = [over[p['id']]]
    else:
        r = get({'action': 'query', 'list': 'search', 'srsearch': p['commons'], 'srnamespace': 6, 'srlimit': 10, 'format': 'json'})
        cands = [h['title'] for h in r['query']['search'] if h['title'].lower().endswith(('.jpg', '.jpeg', '.png'))]
    if not cands:
        print(p['id'], 'no image found')
        continue
    meta = info(cands)
    rank = lambda t: (0 if re.search(r'public domain|pd|cc0', meta[t]['licence'], re.I) else 1 if 'cc' in meta[t]['licence'].lower() else 9)
    best = sorted([t for t in cands if t in meta and meta[t]['thumb']], key=rank)
    if not best or rank(best[0]) > 1:
        print(p['id'], 'no free licence among', cands[:3])
        continue
    t = best[0]
    if '/thumb/' not in meta[t]['thumb']:  # narrower than 500 px: the API hands back the original, which scripts may not fetch
        r = get({'action': 'query', 'titles': t, 'prop': 'imageinfo', 'iiprop': 'url', 'iiurlwidth': 330, 'format': 'json'})
        meta[t]['thumb'] = list(r['query']['pages'].values())[0]['imageinfo'][0]['thumburl'].split('?')[0]
    data = fetch(meta[t]['thumb'])
    f = f"{D}/{p['id']}.jpg"
    open(f, 'wb').write(data)
    p['anchor'] = {'file': t, 'page': meta[t]['page'], 'licence': meta[t]['licence'], 'artist': meta[t]['artist'], 'thumb': meta[t]['thumb'],
                   'local': os.path.relpath(f, root).replace('\\', '/'), 'sha256': hashlib.sha256(data).hexdigest()}
    print(p['id'], '|', t, '|', meta[t]['licence'], flush=True)
    json.dump(T, open(table, 'w', encoding='utf-8', newline='\n'), ensure_ascii=False, indent=1)
