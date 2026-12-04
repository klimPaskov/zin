"""Puts the map look's ground tiles into the build's sources: python c2_sources.py STAGE LOOK
Copies STAGE/tile_NN.png (made by c1_build.py from the generated pictures of tiles.json) to art/source/map_look/LOOK/tiles/ and
appends to art/source/provenance.jsonl, for each slot, the generation line of its source picture (from the image tool's ledger
and the prompt file beside the picture) when the log has none, and the derived tile's line (its bytes, the source, the cut and
levels applied, the review). Lines already in the log with the same id and bytes are not written again."""
import hashlib, json, os, shutil, sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, '..', '..', '..', '..'))
STAGE, LOOK = sys.argv[1], sys.argv[2]
PROV = os.path.join(ROOT, 'art', 'source', 'provenance.jsonl')
OUT = f'art/source/map_look/{LOOK}/tiles'
REVIEW = ('Accepted by the map lane under the owner\'s delegation (K208, "make the design choices yourself"; K201 direction C, '
          'the owner\'s choice of 18 November 2026), after runs b31 to b33 showed the look in the game; the corrections are those of '
          'docs/plans/map_style/c1/README.md (C2, C3).')
sha = lambda p: hashlib.sha256(open(p, 'rb').read()).hexdigest()
have = {}
for line in open(PROV, encoding='utf-8'):
    line = line.strip()
    if line:
        try: d = json.loads(line); have[d.get('id')] = d.get('sha256')
        except ValueError: pass
gen = {}
for line in open(os.path.join(ROOT, '.hoi4-imagegen', 'ledger.jsonl'), encoding='utf-8'):
    if '"kind":"generated"' in line and ('map_look_k201.tile_' in line or 'map_look_k201.border_country_ink' in line):
        d = json.loads(line); gen[d['data']['path']] = d['data']
tiles = {int(k): v for k, v in json.load(open(os.path.join(HERE, 'tiles.json'), encoding='utf-8')).items()}
rep = json.load(open(os.path.join(STAGE, 'c1_report.json'), encoding='utf-8'))
os.makedirs(os.path.join(ROOT, *OUT.split('/')), exist_ok=True)
lines = []
for slot, src in sorted(tiles.items()):
    g = gen[src]; cid = g['candidate_id']
    if have.get(cid) != sha(os.path.join(ROOT, src)):
        md = os.path.join(ROOT, os.path.dirname(os.path.dirname(src)), 'prompts', os.path.basename(src)[:-4] + '.md')
        text = open(md, encoding='utf-8').read()
        prompt = text.split('## Prompt', 1)[1].strip() if '## Prompt' in text else text
        lines.append(dict(id=cid, out=src, sha256=sha(os.path.join(ROOT, src)), route='hoi4_imagegen', provider=g['provider'], model=g['model'], family=g['family'],
                          candidate_id=cid, plan_id=g['plan_id'], prompt=prompt, prompt_sha256=g['prompt_sha256'], provider_request_id=g.get('provider_request_id'),
                          idempotency_key=g.get('idempotency_key'), references=[r['path'] for r in g.get('references') or []], accepted=True,
                          note=f'A ground picture of the map look (K201 direction C), atlas slot {slot}.'))
    dst = os.path.join(ROOT, *OUT.split('/'), f'tile_{slot:02d}.png')
    shutil.copyfile(os.path.join(STAGE, f'tile_{slot:02d}.png'), dst)
    t = rep['tiles'][str(slot)]
    tid = f'map_look.{LOOK}.tile_{slot:02d}'
    if have.get(tid) != sha(dst):
        lines.append(dict(id=tid, out=f'{OUT}/tile_{slot:02d}.png', sha256=sha(dst), route='derived', source=src, source_sha256=sha(os.path.join(ROOT, src)),
                          generator='docs/plans/map_style/c1/c1_build.py', ops=[f'crop {t["crop"]} (the best-wrapping square), the edges cross-faded with the crop rolled by half, resized to 512',
                          f'colour strength {t["chroma"]}', *( [f'shapes larger than sigma {t["lowcut"]} px taken out'] if t.get('lowcut') else []),
                          *( [f'luminance above the {t["hiclip"]} quantile pressed to a third'] if t.get('hiclip') else []), f'luminance mean {t["mean"]}, spread {t["spread"]}'],
                          accepted=True, reviewer='map lane', kind='map_tile', note=REVIEW))
strip = os.path.join(STAGE, 'c3_border_strip.png')
if os.path.exists(strip):                           # the realm border strip (c3_border.py), with its source's generation line
    bj = json.load(open(os.path.join(STAGE, 'c3_border.json'), encoding='utf-8')); src = bj['source']; g = gen[src]; cid = g['candidate_id']
    if have.get(cid) != sha(os.path.join(ROOT, src)):
        md = os.path.join(ROOT, os.path.dirname(os.path.dirname(src)), 'prompts', os.path.basename(src)[:-4] + '.md')
        text = open(md, encoding='utf-8').read(); prompt = text.split('## Prompt', 1)[1].strip() if '## Prompt' in text else text
        lines.append(dict(id=cid, out=src, sha256=sha(os.path.join(ROOT, src)), route='hoi4_imagegen', provider=g['provider'], model=g['model'], family=g['family'],
                          candidate_id=cid, plan_id=g['plan_id'], prompt=prompt, prompt_sha256=g['prompt_sha256'], provider_request_id=g.get('provider_request_id'),
                          idempotency_key=g.get('idempotency_key'), references=[r['path'] for r in g.get('references') or []], accepted=True,
                          note='The realm border of the map look (K201 direction C, round 3): a dark sepia ink line.'))
    dst = os.path.join(ROOT, *f'art/source/map_look/{LOOK}/border_country.png'.split('/')); shutil.copyfile(strip, dst)
    if have.get(f'map_look.{LOOK}.border_country') != sha(dst):
        lines.append(dict(id=f'map_look.{LOOK}.border_country', out=f'art/source/map_look/{LOOK}/border_country.png', sha256=sha(dst), route='derived', source=src,
                          source_sha256=sha(os.path.join(ROOT, src)), generator='docs/plans/map_style/c1/c3_border.py',
                          ops=[f'crop {bj["crop"]} (the line at the game strip footprint, ends joined)', 'the light glow beside the ink faded to 0.30 alpha', 'resized to 256 x 128 with premultiplied alpha'],
                          accepted=True, reviewer='map lane', kind='map_border', note=REVIEW))
with open(PROV, 'a', encoding='utf-8', newline='\n') as f:
    for d in lines: f.write(json.dumps(d, ensure_ascii=False) + '\n')
print(f'{len(tiles)} tiles in {OUT}; {len(lines)} provenance lines added')
