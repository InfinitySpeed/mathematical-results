"""Finite planar unit-distance bounds; dependence on the cited u(24) <= 68."""
from math import comb
BASE={24:68,25:73,26:79,27:84,28:89}
N=51

def possibility(n,m,U):
    d=m-U[n-1]
    ell=n-(2*m-n*d)
    if d<1 or ell<2:return True,None
    # Fix any ell degree-d vertices; there can be more than ell.
    h=n-ell
    ldeg=d
    max_edges=ell*d//2
    for s in range(2,min(ell,n-24)+1):
        q=U[n-s]-m+s*d
        if q<0:return False,(d,ell,s,'impossible deletion',q)
        if q<s-1:ldeg=min(ldeg,q)
        max_edges=min(max_edges,q*comb(ell,2)//comb(s,2))
    min_cross=max(ell*(d-ldeg),ell*d-2*max_edges)
    assert 0<=min_cross<=ell*d
    if min_cross>2*m-ell*d:return False,(d,ell,None,'edge ends',min_cross)
    r,k=divmod(min_cross,ell)
    pairs=(ell-k)*comb(r,2)+k*comb(r+1,2)
    if pairs>2*comb(h,2):return False,(d,ell,None,'common pairs',(pairs,2*comb(h,2)))
    return True,None

def solve(nmax=N):
    u=dict(BASE);old={24:68};pure={30:101}; reasons=[]
    for n in range(25,nmax+1):old[n]=n*old[n-1]//(n-2)
    for n in range(31,nmax+1):pure[n]=n*pure[n-1]//(n-2)
    for n in range(29,nmax+1):
        m=n*u[n-1]//(n-2)
        while True:
            possible,reason=possibility(n,m,u)
            if possible:break
            reasons.append((n,m,reason))
            m-=1
        u[n]=m
    return u,old,pure,reasons

if __name__=='__main__':
    u,old,pure,reasons=solve()
    for n,m,reason in reasons:print(f'# n={n}, m={m}: {reason}')
    print('| Points | Deletion from published u(24) | Deletion from our u(30) | Global common-neighbor count | New bound |')
    print('|---:|---:|---:|---:|---:|')
    for n in range(31,N+1):
        m=comb(n,2)
        while True:
            r,k=divmod(2*m,n)
            if (n-k)*comb(r,2)+k*comb(r+1,2)<=2*comb(n,2):break
            m-=1
        assert u[n]<min(m,old[n])
        print(f'| {n} | {old[n]} | {pure[n]} | {m} | {u[n]} |')

