import math,collections,itertools
from fractions import Fraction as F
k=9
def parts(n,m=3):
    if not n: yield ();return
    if n>=m and n!=4: yield (n,)
    for a in range(m,n//2+1):
        if a!=4:
            for s in parts(n-a,a): yield (a,)+s
def admissible(a,L):
    div=[b for b in sorted(set(L)) if a%b==0 and b<a and a//b<=k]
    mul=[b//a for b in L if b%a==0 and b//a<=k]
    U=[set() for _ in range(k+1)];U[0].add(0)
    for q in mul:
        W=[set(s) for s in U]
        for j in range(k+1):
            for t in range(1,(k-j)//q+1):
                for d in U[j]:
                    v=d+q*t*(t-1)
                    if v<=a-3:W[j+q*t].add(v)
        U=W
    def dp(i,S,d):
        if a-3-d in U[k-len(S)]:return True
        for j in range(i,len(div)):
            b=div[j];x=a//b-1
            if x+d<=a-3 and len(S)<k and all(math.lcm(b,s)==a for s in S):
                if dp(j+1,S+[b],d+x):return True
        return False
    return dp(0,[],0)
def opts(a,b,m):
    if b%a==0:
        r=b//a
        def rec(js,x,left,u,d):
            if x==0:yield ((left,)+js,u,d)
            else:
                for s in range(left+1):
                    uu=u+s*r*x;dd=d+s*r*x*(x-1)
                    if uu<=k and dd<=a-3:yield from rec((s,)+js,x-1,left-s,uu,dd)
        return list(rec((),k//r,m,0,0))
    if a%b==0 and a//b<=k:
        z=a//b
        return [((m,)+(0,)*z,0,0),((m-1,)+(0,)*(z-1)+(1,),1,z-1)]
    return [((m,),0,0)]
def types(a,L):
    for p in itertools.product(*(opts(a,b,m) for b,m in L)):
        if sum(o[1] for o in p)!=k or sum(o[2] for o in p)!=a-3:continue
        S=[b for (b,m),o in zip(L,p) if b<a and o[1]>0]
        if all(math.lcm(x,y)==a for x,y in itertools.combinations(S,2)):yield tuple(o[0] for o in p)
def comps(m,d):
    if d==1:yield (m,);return
    for a in range(m+1):
        for t in comps(m-a,d-1):yield (a,)+t
def census(P):
    L=sorted(collections.Counter(P).items());D=len(L)
    T=[list(types(a,L)) for a,m in L]
    assert min(map(len,T))>=1
    def tag(rows):return tuple(sorted((a,b,v,c) for (a,b,v),c in rows.items() if c))
    valid=set()
    for C in itertools.product(*(comps(m,len(t)) for (a,m),t in zip(L,T))):
        col=[0]*D;gram=[[F(0)]*D for _ in L];hist=collections.defaultdict(int)
        for (a,m),typ,pops in zip(L,T,C):
            for t,pop in zip(typ,pops):
                if not pop:continue
                V=[sum(v*c for v,c in enumerate(tj)) for tj in t]
                for j,(b,n) in enumerate(L):
                    col[j]+=pop*V[j]
                    for v,c in enumerate(t[j]):
                        if v and c:hist[a,b,v]+=pop*c
                U=[F(b,a)*V[j] for j,(b,n) in enumerate(L)]
                for j in range(D):
                    for l in range(D):gram[j][l]+=pop*a*U[j]*U[l]
        if any(col[j]!=n*k for j,(b,n) in enumerate(L)):continue
        if any(gram[j][l]!=a*m*b*n+(k-3)*a*m*(j==l) for j,(a,m) in enumerate(L) for l,(b,n) in enumerate(L)):continue
        valid.add(tag(hist))
    for h in valid:
        assert all(b*v%a==0 for a,b,v,c in h)
        if tag({(b,a,b*v//a):c for a,b,v,c in h}) in valid:return True
    return False
eligible=[L for L in parts(75) if all(admissible(a,L) for a in set(L))]
assert len(eligible)==33
R=[L for L in eligible if census(L)]
assert R==[(75,),(3,)*25,(3,)+(9,)*8,(5,)*15,(5,35,35),(15,)*5]
for L in R:print(sorted(collections.Counter(L).items()))
