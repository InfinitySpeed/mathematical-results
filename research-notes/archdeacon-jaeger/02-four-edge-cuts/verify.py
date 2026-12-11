#!/usr/bin/env python3
"""Independent witness verifier: no search-engine code or positional root arithmetic."""
import collections, itertools, pathlib, subprocess, sys
P = list(itertools.permutations(range(5), 2))
RV = [(tuple((i==a)-(i==b) for i in range(5))) for a,b in P]
S = set(RV)
def canonical(t):
    m={}; out=[]
    for a,b in t:
        if a not in m:m[a]=len(m)
        if b not in m:m[b]=len(m)
        out.append(P.index((m[a],m[b])))
    return tuple(out)
classes = sorted({canonical(t) for t in itertools.product(P,repeat=4)
                  if all(sum(RV[P.index(ab)][j] for ab in t)==0 for j in range(5))})
assert len(classes)==24
def decode(g):
    n=ord(g[0])-63
    e=[(i,j) for k,(i,j) in enumerate((i,j) for j in range(1,n) for i in range(j))
       if (ord(g[1+k//6])-63)&(32>>(k%6))]
    A=[set() for _ in range(n)]
    for i,j in e:A[i].add(j);A[j].add(i)
    p=[i for i in range(n) if len(A[i])==2]
    assert len(p)==4 and all(2<=len(z)<=3 for z in A)
    assert all(not A[i]&A[j] for i,j in e)
    assert all(len(A[i]&A[j])<=1 for i in range(n) for j in range(i))
    return n,e,A,p
def bad(n,e,A,x):
    H={j for j in range(n) if x>>j&1}
    m=sum(a in H and b in H for a,b in e)
    assert len(H)>=3 and H!=set(range(n))
    assert m>=len(H) and 3*len(H)-2*m<=3
    F={min(H)}
    while True:
        K=F|set.union(*(A[i]&H for i in F))
        if F==K:break
        F=K
    assert H==F
def capcheck(n,e,p,fields):
    i,j,*t=map(int,fields)
    assert i==0 and 1<=j<=3
    needed=[k for k,T in enumerate(classes) if tuple(a+b for a,b in zip(RV[T[i]],RV[T[j]])) in S]
    assert len(needed)==8 and len(t)==8*(len(e)+1)
    for k in needed:
        assert k==t[0]
        u,t=t[1:1+len(e)],t[1+len(e):]
        assert all(0<=c<20 for c in u)
        v=[[0]*5 for _ in range(n)]
        for (a,b),c in zip(e,u):
            for d,r in enumerate(RV[c]):v[a][d]+=r;v[b][d]-=r
        for a,c in zip(p,classes[k]):
            for d,r in enumerate(RV[c]):v[a][d]+=r
        assert not any(any(row) for row in v)
def main():
    geng, *names=sys.argv[1:]
    rows={}
    for name in names:
        for line in pathlib.Path(name).read_text().splitlines():
            g,*s=line.split()
            assert g not in rows
            rows[g]=s
    N=sorted({ord(g[0])-63 for g in rows})
    assert N==list(range(8,max(N)+1,2))
    ncount=collections.Counter()
    for n in N:
        proc=subprocess.Popen([geng,'-ctfq','-d2','-D3',str(n),str((3*n-4)//2)],stdout=subprocess.PIPE,text=True)
        for g in proc.stdout:
            g=g.strip();s=rows.pop(g);nn,e,A,p=decode(g)
            assert nn==n
            if s[0]=='CUT':
                assert len(s)==2
                bad(n,e,A,int(s[1]));ncount[n,'cut']+=1
            else:
                capcheck(n,e,p,s);ncount[n,'cap']+=1
        assert proc.wait()==0
        print(n,ncount[n,'cap'],ncount[n,'cut'],flush=True)
    for n in (2,4,6):
        assert n==2 or not subprocess.check_output([geng,'-ctfq','-d2','-D3',str(n),str((3*n-4)//2)])
    assert not rows
    print('PASS: exhaustive graph list; independent integer-vector witness checks')
if __name__=='__main__':main()
