import sys, math, json, collections, pickle
sys.stdout.reconfigure(encoding='utf-8')
sys.path.insert(0,'C:/Users/klimp/AppData/Local/Temp/claude/76ef99b422e6b5ef/4664847b-5392-4158-95c8-c2b4b286c15c/scratchpad/labels')
from fit import L, S, M, HEAD, norm, sheet_of, apply
from lsq import fit_affine, ev
from world import RZ, W, H, Prov
P=Prov()
pairs=collections.defaultdict(list)
for x in L:
    if x['type'] in HEAD or x['type'] in ('sea','ocean','lake','river','route_annotation','sea_or_land_annotation','desert','swamp','forest','hills','uplands','grassland'): continue
    for m in M.get(norm(x['name']),[]):
        pairs[sheet_of(x['sourcePosition'])].append((x['name'],x['sourcePosition'],m))
def dpx(a,b): return math.hypot((a[0]-b[0])*W,(a[1]-b[1])*H)
def med(v):
    v=sorted(v); return v[len(v)//2] if v else None
SH={s['id']:s for s in S}
TR={}
for sid,sh in SH.items():
    PL=pairs.get(sid,[])
    anchored=bool(sh.get('anchor'))
    formula_err=[dpx(apply(sh,p),m) for _,p,m in PL] if anchored else []
    entry=dict(method=None,n=len(PL),inliers=len(PL),formula_median_px=med(formula_err),median_px=med(formula_err),rms_px=None,cx=None,cy=None)
    if len(PL)>=6:
        keep=list(range(len(PL)))
        for it in range(4):
            cx,cy=fit_affine([((PL[i][1]['x'],PL[i][1]['y']),(PL[i][2][0],PL[i][2][1])) for i in keep])
            res=[dpx((ev(cx,p['x'],p['y']),ev(cy,p['x'],p['y'])),m) for _,p,m in PL]
            md=med([res[i] for i in keep])
            new=[i for i in range(len(PL)) if res[i]<=max(60.0,2.5*md)]
            if len(new)<5 or new==keep: break
            keep=new
        inl=[res[i] for i in keep]
        fit=dict(cx=cx,cy=cy,inliers=len(keep),median_px=med(inl),rms_px=math.sqrt(sum(v*v for v in inl)/len(inl)))
        if entry['formula_median_px'] is None or fit['median_px']<entry['formula_median_px']:
            entry.update(method='affine_fit',cx=cx,cy=cy,inliers=fit['inliers'],median_px=round(fit['median_px'],1),rms_px=round(fit['rms_px'],1))
    if entry['method'] is None:
        entry['method']='sun_affine_unverified' if sid=='sun' else ('formula' if anchored else 'none')
        if sid=='sun':
            entry['median_px']=None
    TR[sid]=entry
def to_map(sid,p):
    t=TR[sid]
    if t['method']=='affine_fit':
        return (ev(t['cx'],p['x'],p['y']),ev(t['cy'],p['x'],p['y']))
    if sid=='sun':
        a,b,c,d,e,f=SH['sun']['affine']
        return (a*p['x']+c*p['y']+e,b*p['x']+d*p['y']+f)
    return apply(SH[sid],p)
R2=json.load(open(RZ+'docs/world/roster/roster_v2.json',encoding='utf-8'))
R1=json.load(open(RZ+'tools/content/data/world/roster.json',encoding='utf-8'))
own=json.load(open(RZ+'tools/content/data/world/ownership_v2.json',encoding='utf-8'))
realm={r['key']:r for r in R2['realms']}
onmap={k for k,r in realm.items() if r.get('onMap')}
namekey=collections.defaultdict(set)
for r in R2['realms']:
    if r.get('onMap'):
        namekey[norm(r['name'])].add(r['key'])
        b=r.get('before')
        if isinstance(b,str): namekey[norm(b)].add(r['key'])
for r in R1['realms']:
    if r['key'] in onmap:
        for fl in r.get('formerLabels') or []: namekey[norm(fl.split(' (')[0])].add(r['key'])
        namekey[norm(r['name'])].add(r['key'])
st={s['id']:s for s in own['states']}
holder_count=collections.Counter(s['holder'] for s in own['states'] if s['holder']!='wild')
def hname(k):
    if k=='wild': return 'wild'
    return realm[k]['name'] if k in realm else k
def lookup(px,py):
    x,y=int(round(px)),int(round(py))
    pid=P.pid_at(x,y)
    return P.prov_type.get(pid), P.prov_state.get(pid)
def near_land(px,py,r=15):
    for dx in range(-r,r+1):
        for dy in range(-r,r+1):
            if dx*dx+dy*dy<=r*r and lookup(px+dx,py+dy)[0]=='land': return True
    return False
rows=[]
ISLE={'island','islands','island_group'}
REG={'region','land_region'}
for x in L:
    sid=sheet_of(x['sourcePosition'])
    mx,my=to_map(sid,x['sourcePosition'])
    px,py=mx*W,my*H
    ptype,stid=lookup(px,py)
    note=[]
    if stid is None and ptype=='land':
        pass
    if ptype!='land':
        found=None
        for r in range(1,16):
            for dx in range(-r,r+1):
                for dy in range(-r,r+1):
                    if max(abs(dx),abs(dy))!=r or found: continue
                    t,s2=lookup(px+dx,py+dy)
                    if t=='land' and s2 is not None: found=s2
            if found: break
        if found is not None:
            stid=found; note.append('state_from_nearest_land_within_15px')
    on_land=(ptype=='land')
    if ptype is None: note.append('off_bitmap')
    if x.get('insideMosaic') is False: note.append('outside_mosaic_box')
    hk=st[stid]['holder'] if stid in st else 'wild'
    cand=namekey.get(norm(x['name']),set())
    hs=holder_count.get(hk,0) if hk!='wild' else 0
    if cand:
        carried='realm'; note.append('realm_key='+','.join(sorted(cand)))
    elif x['type'] in ISLE:
        carried='isle_present' if (on_land or near_land(px,py)) else 'isle_missing'
    elif x['type'] in REG:
        if hk!='wild' and hk in realm:
            carried='inside'; note.append('inside_realm_'+hk+'_states='+str(hs))
        else:
            carried='uncarried'; note.append('wild_land' if (on_land and hk=='wild') else ('sea' if not on_land else 'holder_not_realm'))
    else:
        carried='place'
    if not on_land and x['type'] not in ISLE and carried!='place': note.append('label_on_sea')
    if x.get('note'): note.append('scan_note: '+x['note'])
    rows.append(dict(scan=x['scan'],name=x['name'],type=x['type'],confidence=x['confidence'],map_x=round(mx,5),map_y=round(my,5),
        px=round(px),py=round(py),on_land='yes' if on_land else 'no',state_id=stid if stid is not None else '',
        holder=hk,holder_name=hname(hk),carried=carried,sheet=sid,transform=TR[sid]['method'],note='; '.join(note)))
pickle.dump(dict(rows=rows,TR=TR,holder_count=dict(holder_count),realm_names={k:v['name'] for k,v in realm.items()}),open('rows.pkl','wb'))
print('rows',len(rows))
print(collections.Counter(r['carried'] for r in rows))
for k,v in TR.items(): print(k,v['method'],'n',v['n'],'inl',v['inliers'],'med',v['median_px'],'formula_med',v['formula_median_px'],'rms',v['rms_px'])
