import sys, math, collections
sys.path.insert(0,'.')
from fit import *
from lsq import *
class _N:
    @staticmethod
    def median(a):
        a=sorted(a); n=len(a)
        return a[n//2] if n%2 else (a[n//2-1]+a[n//2])/2
np=_N
sys.stdout.reconfigure(encoding='utf-8')
pairs=collections.defaultdict(list)
for x in L:
    if x['type'] in HEAD: continue
    for m in M.get(norm(x['name']),[]):
        pairs[sheet_of(x['sourcePosition'])].append((x['name'],x['sourcePosition'],m))
def robust_affine(P):
    keep=list(range(len(P)))
    for it in range(4):
        cx,cy=fit_affine([((P[i][1]['x'],P[i][1]['y']),(P[i][2][0],P[i][2][1])) for i in keep])
        res=[math.hypot(ev(cx,p['x'],p['y'])-m[0],ev(cy,p['x'],p['y'])-m[1])*5120 for _,p,m in P]
        if len(P)<=3 or cx is None: break
        thr=max(60.0, 2.5*np.median([res[i] for i in keep]))
        new=[i for i in keep if res[i]<=thr]
        if len(new)<3 or len(new)==len(keep): break
        keep=new
    return cx,cy,keep,res
out={}
for sid in [s['id'] for s in S]:
    P=pairs.get(sid,[])
    if len(P)>=4 and len(set((round(p['x'],3),round(p['y'],3)) for _,p,_ in P))>=3:
        cx,cy,keep,res=robust_affine(P)
        inl=[res[i] for i in keep]
        out[sid]=dict(cx=cx,cy=cy,n=len(P),inliers=len(keep),med=float(np.median(inl)),mx=float(max(inl)))
        print(sid,'n',len(P),'inliers',len(keep),'median px',round(np.median(inl),1),'max',round(max(inl),1))
    else:
        print(sid,'n',len(P),'too few pairs for affine fit')
# formula residuals
for sid in [s['id'] for s in S]:
    sh=next(s for s in S if s['id']==sid)
    P=pairs.get(sid,[])
    if sid=='sun':
        a,b,c,d,e,f=sh['affine']
        for name,fn in [('svg',lambda x,y:(a*x+c*y+e,b*x+d*y+f)),('row',lambda x,y:(a*x+b*y+c,d*x+e*y+f))]:
            r=[math.hypot(fn(p['x'],p['y'])[0]-m[0],fn(p['x'],p['y'])[1]-m[1])*5120 for _,p,m in P]
            print('sun affine',name,'median px',round(float(np.median(r)),1) if r else None, 'n',len(r))
    elif P:
        r=[]
        for _,p,m in P:
            q=apply(sh,p); r.append(math.hypot(q[0]-m[0],q[1]-m[1])*5120)
        print(sid,'formula median px',round(float(np.median(r)),1),'n',len(r))
import json; json.dump(out,open('affine_fits.json','w'),indent=1)
