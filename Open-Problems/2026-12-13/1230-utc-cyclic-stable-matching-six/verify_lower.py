import json,itertools,sys
D=json.load(open("certificates.json"))
P=list(itertools.permutations(range(7)))
def match(i):
    p,q=P[i//5040],P[i%5040]
    pinv={x:i for i,x in enumerate(p)}
    qinv={x:i for i,x in enumerate(q)}
    return tuple(p)+tuple(q[pinv[i]] for i in range(7))+tuple(qinv[i] for i in range(7))
def blockers(R,M):
    for a,b,c in itertools.product(range(7),repeat=3):
        v=(a,7+b,14+c);offer=(b,c,a)
        if all(R[i][j]<R[i][M[i]] for i,j in zip(v,offer)):
            yield a*49+b*7+c,tuple((i,R[i][j]+1) for i,j in zip(v,offer))
def sat(w,keep):
    return any(s&keep==s for s in w)
def minimize(a):
    s=set(a)
    return sorted(v for v in s if not any(w!=v and v&w==w for w in s))

for label,a in D.items():
    R=[{k:j for j,k in enumerate(row)} for row in a['lists']]
    forced=a['forced']
    assert len(forced)==21 and sum(forced) in (101,103)
    assert set(i for i,_,_ in a['lower'])==set(i for i,x in enumerate(forced) if x)
    for i,idx,t in a['lower']:
        b=list(blockers(R,match(idx)))
        assert len(b)==1 and b[0][0]==t and (i,forced[i]) in b[0][1]
    lev={};j=0;add=tuple()
    for i,f in enumerate(forced):
        for k in range(f+1,7):
            lev[i,k]=1<<j;j+=1;add+=((i,k),)
    C=[]
    for idx,*cur in a['clauses']:
        b=list(blockers(R,match(idx)))
        opts=[sum(lev[i,k] for i,l in z for k in range(forced[i]+1,l+1)) for t,z in b]
        assert opts and 0 not in opts
        assert sorted(cur)==minimize(opts)
        C.append(cur)
    delta=105-sum(forced)
    for h in range(delta):
        for support in itertools.combinations(range(j),h):
            keep=sum(1<<p for p in support)
            assert not all(sat(w,keep) for w in C),(label,keep)
    upper=a['upper']
    assert sum(upper)==105 and all(u>=f for f,u in zip(forced,upper))
    keep=sum(1<<q for q,(i,k) in enumerate(add) if k<=upper[i])
    assert all(sat(w,keep) for w in C)
    print(label,'independent lower bound 105 verified; concrete upper vector has 105 entries.')
