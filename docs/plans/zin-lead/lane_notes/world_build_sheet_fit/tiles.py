import sys, pickle, json, math
sys.stdout.reconfigure(encoding='utf-8')
sys.path.insert(0,'.')
from fit import S, apply
from lsq import ev
D=pickle.load(open('rows.pkl','rb')); TR=D['TR']
MW,MH=17520,12720
SH={s['id']:s for s in S}
def to_game(sid,nx,ny):
    t=TR[sid]
    if t['method']=='affine_fit':
        return (ev(t['cx'],nx,ny)*5120, ev(t['cy'],nx,ny)*2560)
    if sid=='sun':
        a,b,c,d,e,f=SH['sun']['affine']; return ((a*nx+c*ny+e)*5120,(b*nx+d*ny+f)*2560)
    x,y=apply(SH[sid],{'x':nx,'y':ny}); return (x*5120,y*2560)
tiles=[]; T=2500
for sh in S:
    bx=sh['box']; x0=bx[0]*MW; y0=bx[1]*MH; x1=bx[2]*MW; y1=bx[3]*MH
    nx=int(math.ceil((x1-x0)/T)); ny=int(math.ceil((y1-y0)/T))
    for j in range(ny):
        for i in range(nx):
            ax=x0+i*(x1-x0)/nx; ay=y0+j*(y1-y0)/ny; bxx=x0+(i+1)*(x1-x0)/nx; byy=y0+(j+1)*(y1-y0)/ny
            pts=[to_game(sh['id'],px/MW,py/MH) for px,py in [(ax,ay),(bxx,ay),(ax,byy),(bxx,byy)]]
            gx0=min(p[0] for p in pts); gx1=max(p[0] for p in pts); gy0=min(p[1] for p in pts); gy1=max(p[1] for p in pts)
            tiles.append(dict(id=f"{sh['id']}_{j}_{i}",sheet=sh['id'],sx=round(ax),sy=round(ay),sw=round(bxx-ax),sh=round(byy-ay),gx=round(gx0),gy=round(gy0),gw=round(gx1-gx0),gh=round(gy1-gy0)))
json.dump(tiles,open('tiles.json','w'),indent=0)
print('tiles',len(tiles))
for t in tiles: print(t['id'],t['sw'],t['sh'],'game',t['gx'],t['gy'],t['gw'],t['gh'])
