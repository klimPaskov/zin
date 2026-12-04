import json, re, collections, math
R='C:/Users/klimp/OneDrive/Documents/Paradox Interactive/Hearts of Iron IV/mod/zin/'
S=json.load(open(R+'tools/content/data/geography/import/aoaz.sheets.json',encoding='utf-8'))['sheets']
L=json.load(open(R+'docs/generation/name_assignments.json',encoding='utf-8'))
G=json.load(open(R+'tools/content/data/geography/import/aoaz.geography.json',encoding='utf-8'))
N=json.load(open(R+'tools/content/data/geography/import/aoaz.names.json',encoding='utf-8'))['names']
def norm(s):
    s=s.lower().replace("'",'').replace('’','')
    s=re.sub(r'[^a-z0-9 ]',' ',s); s=re.sub(r'\s+',' ',s).strip()
    s=re.sub(r'^the ','',s); return s
# map-coord named entries
M={}
def add(name,pt):
    if name: M.setdefault(norm(name),[]).append(pt)
for k in ['sites','places','volcanoes','passes']:
    for e in G.get(k,[]):
        if 'at' in e: add(e['name'],e['at']); add(e.get('formerLabel'),e['at'])
for e in N:
    if 'at' in e: add(e.get('name'),e['at']); add(e.get('formerLabel'),e['at'])
def inbox(p,b): return b[0]<=p['x']<=b[2] and b[1]<=p['y']<=b[3]
def sheet_of(p):
    hits=[s for s in S if inbox(p,s['box'])]
    if hits: return hits[0]['id']
    best=min(S,key=lambda s:(((s['box'][0]+s['box'][2])/2-p['x'])**2+((s['box'][1]+s['box'][3])/2-p['y'])**2))
    return best['id']
def apply(sh,p):
    x,y=p['x'],p['y']
    if sh['id']=='sun' and sh.get('affine'):
        a,b,c,d,e,f=sh['affine']
        return [a*x+c*y+e, b*x+d*y+f]
    if not sh.get('anchor'): return None
    ax,ay=sh['anchor']; tx,ty=sh['target']; sx,sy=sh['scale']
    return [tx+(x-ax)*sx, ty+(y-ay)*sy]
import sys
HEAD={'map_heading','region_title'}
sys.stdout.reconfigure(encoding='utf-8')
if __name__=='__main__':
    cnt=collections.Counter(sheet_of(x['sourcePosition']) for x in L)
    print('labels per sheet', dict(cnt))
    pairs=collections.defaultdict(list)
    for x in L:
        if x['type'] in HEAD: continue
        for m in M.get(norm(x['name']),[]):
            pairs[sheet_of(x['sourcePosition'])].append((x['name'],x['sourcePosition'],m))
    HEAD={'map_heading','region_title'}
    print('named pairs total', sum(len(v) for v in pairs.values()))
    for sid,pl in pairs.items():
        sh=next(s for s in S if s['id']==sid)
        res=[]
        for nm,p,m in pl:
            q=apply(sh,p)
            if q: res.append((math.hypot(q[0]-m[0],q[1]-m[1]),nm,round(q[0],4),round(q[1],4),m))
        res.sort()
        print(sid, 'pairs',len(pl), 'formula residual median(px@5120)', round(sorted(r[0] for r in res)[len(res)//2]*5120,1) if res else None)
        for r in res[-3:]: print('   worst',r[1],round(r[0]*5120,1),'px pred',r[2],r[3],'map',r[4])
