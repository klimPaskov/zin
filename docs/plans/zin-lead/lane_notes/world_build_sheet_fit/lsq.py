def solve3(A,b):
    M=[row[:]+[b[i]] for i,row in enumerate(A)]
    n=3
    for c in range(n):
        p=max(range(c,n),key=lambda r:abs(M[r][c])); M[c],M[p]=M[p],M[c]
        if abs(M[c][c])<1e-15: return None
        for r in range(n):
            if r!=c:
                f=M[r][c]/M[c][c]
                for k in range(c,n+1): M[r][k]-=f*M[c][k]
    return [M[i][n]/M[i][i] for i in range(n)]
def fit_affine(pts):
    # pts: list of ((x,y),(u,v)); returns (cx,cy) with u=cx0*x+cx1*y+cx2
    A=[[0.0]*3 for _ in range(3)]; bu=[0.0]*3; bv=[0.0]*3
    for (x,y),(u,v) in pts:
        f=[x,y,1.0]
        for i in range(3):
            for j in range(3): A[i][j]+=f[i]*f[j]
            bu[i]+=f[i]*u; bv[i]+=f[i]*v
    return solve3(A,bu), solve3(A,bv)
def ev(c,x,y): return c[0]*x+c[1]*y+c[2]
