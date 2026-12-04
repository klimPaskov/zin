"""Fetch real flags, banners and standards from Wikimedia Commons as the models for the banner field (owner answer 200: every source a real flag,
copied closely, with only the charge changed to the people's own form).

  python docs/plans/flags_v2/scripts/real_flags.py <root> <flag_sources.json> people=File:Exact title.jpg ...

Each named file is fetched as the API's standard thumbnail (500 px, or 330 px for narrower files; Wikimedia refuses full-size downloads to
scripts) into docs/assets/flags_v2_prod/real_flags/<people>.jpg, outside git, and its page, licence, artist and SHA-256 are written into the
people's entry of flag_sources.json (an entry already there is replaced). Read every saved image before use and fill in its cut, divisions,
fringe, colours and charge drawing by eye.
"""
import hashlib
import json
import os
import sys
import time
import urllib.error
import urllib.parse
import urllib.request

root, table = sys.argv[1:3]
pick = dict(a.split('=', 1) for a in sys.argv[3:])
UA = {'User-Agent': 'zin-flag-research/1.0 (real flag study)'}
API = 'https://commons.wikimedia.org/w/api.php?'
D = f'{root}/docs/assets/flags_v2_prod/real_flags'
os.makedirs(D, exist_ok=True)


def fetch(url):
    for wait in (4, 25, 70, 150):
        time.sleep(wait)
        try:
            return urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=60).read()
        except urllib.error.HTTPError as e:
            if e.code != 429:
                raise
    raise RuntimeError('rate-limited: ' + url)


def info(title, width):
    r = json.loads(fetch(API + urllib.parse.urlencode({'action': 'query', 'titles': title, 'prop': 'imageinfo', 'iiprop': 'url|extmetadata', 'iiurlwidth': width, 'format': 'json'})))
    p = list(r['query']['pages'].values())[0]
    ii = p['imageinfo'][0]
    em = ii.get('extmetadata', {})
    return ii, em


T = json.load(open(table, encoding='utf-8'))
by = {str(e['id']): e for e in T['people']}
for pid, title in pick.items():
    for w in (500, 330, 250):  # a file narrower than the width comes back as its original, which scripts may not fetch
        ii, em = info(title, w)
        if '/thumb/' in ii.get('thumburl', ''):
            break
    else:
        print(pid, '| no standard thumbnail for', title, flush=True)
        continue
    data = fetch(ii['thumburl'].split('?')[0])
    f = f'{D}/{pid}.jpg'
    open(f, 'wb').write(data)
    e = by.get(pid, {'id': pid})
    e.update({'file': title, 'page': ii.get('descriptionurl'), 'licence': em.get('LicenseShortName', {}).get('value', ''),
              'artist': em.get('Artist', {}).get('value', '')[:200], 'local': os.path.relpath(f, root).replace('\\', '/'),
              'sha256': hashlib.sha256(data).hexdigest(), 'fetched_by': 'scripts/real_flags.py'})
    by[pid] = e
    print(pid, '|', title, '|', e['licence'], flush=True)
    T['people'] = list(by.values())
    json.dump(T, open(table, 'w', encoding='utf-8', newline='\n'), ensure_ascii=False, indent=1)
