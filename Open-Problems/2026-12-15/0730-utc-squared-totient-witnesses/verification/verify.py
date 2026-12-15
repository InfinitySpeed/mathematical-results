"""Validate contiguous raw scans and sparse replacements.
Run small_scanner on the documented interval or pass the already generated scan paths.
"""
import base64,gzip,sys
from pathlib import Path
from smooth import factor_batch,prime,phi
CAP=2_000_000
def linear_phi(C):
    p=[0]*(C+1);p[1]=1;P=[]
    for i in range(2,C+1):
        a=p[i]
        if not a:
            P.append(i);a=p[i]=i-1
        for q in P:
            v=i*q
            if v>C:break
            if i%q==0:p[v]=q*a;break
            p[v]=(q-1)*a
    return p
def run(patch, *raw):
    if patch.endswith('.b64'):
        blob=gzip.decompress(base64.b64decode(Path(patch).read_bytes()))
    else:blob=Path(patch).read_bytes()
    pairs=[tuple(map(int,l.split())) for l in blob.splitlines()]
    assert pairs==sorted(pairs) and len({n for n,m in pairs})==len(pairs)
    P=linear_phi(CAP)
    F=factor_batch([m for n,m in pairs])
    approx={}
    for (n,m),(x,fs) in zip(pairs,F,strict=True):
        assert x==m and m>CAP
        assert all(prime(q) for q in set(fs))
        q=m
        for z in set(fs):q=q//z*(z-1)
        assert P[n]==phi(n)
        assert (P[n]**2+q*q)%(n+m)==0
        approx[n]=m
    prev=482254;small=0;heavy=0;maxm=0;above=[]
    for file in raw:
        for l in open(file):
            n,m=map(int,l.split())
            assert n==prev+1;prev=n
            if m:
                assert 1<=m<=CAP and n not in approx and (P[n]*P[n]+P[m]*P[m])%(n+m)==0
                small+=1
            else:
                m=approx.pop(n);heavy+=1
            if m>n*n:above.append(n)
            maxm=max(maxm,m)
    assert not approx and heavy==len(pairs)
    return dict(frontier=prev,direct=small,sparse=heavy,maximum=maxm,above=len(above),first_above=min(above,default=None),first_above_n=above[:20])
if __name__=='__main__':print(run(*sys.argv[1:]))
