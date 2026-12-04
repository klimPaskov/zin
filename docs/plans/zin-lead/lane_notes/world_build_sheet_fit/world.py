import json, re, os, struct, glob, collections
RZ='C:/Users/klimp/OneDrive/Documents/Paradox Interactive/Hearts of Iron IV/mod/zin/'
ZP='C:/zpilot/mods/zinpilot/'
W,H=5120,2560
def load_bmp(path):
    b=open(path,'rb').read()
    off=struct.unpack('<I',b[10:14])[0]
    return b,off
class Prov:
    def __init__(self):
        self.b,self.off=load_bmp(ZP+'map/provinces.bmp')
        self.rowb=W*3
        self.defs={}
        for line in open(ZP+'map/definition.csv',encoding='utf-8',errors='replace'):
            p=line.strip().split(';')
            if len(p)>=5 and p[0].isdigit():
                self.defs[(int(p[1]),int(p[2]),int(p[3]))]=(int(p[0]),p[4])
        self.prov_type={v[0]:v[1] for v in self.defs.values()}
        self.prov_state={}
        for f in glob.glob(ZP+'history/states/*.txt'):
            t=open(f,encoding='utf-8',errors='replace').read()
            m=re.search(r'\bid\s*=\s*(\d+)',t)
            pm=re.search(r'provinces\s*=\s*\{([^}]*)\}',t)
            if m and pm:
                for p in re.findall(r'\d+',pm.group(1)): self.prov_state[int(p)]=int(m.group(1))
    def rgb_at(self,x,y,top_down=True):
        x=min(max(int(x),0),W-1); y=min(max(int(y),0),H-1)
        row = H-1-y   # bmp rows are bottom-up in the file
        o=self.off+row*self.rowb+x*3
        bb,gg,rr=self.b[o],self.b[o+1],self.b[o+2]
        return (rr,gg,bb)
    def pid_at(self,x,y,td=True):
        return self.defs.get(self.rgb_at(x,y,td),(None,None))[0]
