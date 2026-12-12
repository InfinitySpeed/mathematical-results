#!/usr/bin/env python3
"""Independent rooted support, SAT adder and lazy clause checks."""
from fractions import Fraction
from itertools import combinations, permutations
from pathlib import Path
import math
import gzip
import hashlib
import random
import subprocess as sp
import tempfile
import sys
K=str(Path(__file__).with_name('conway').absolute())
S=sys.argv[1] if len(sys.argv)>1 else 'kissat'
E=list(combinations(range(7),2)); INDEX={e:i for i,e in enumerate(E)}

def burnside():
    totals=[0]*22
    for p in permutations(range(7)):
        move=[INDEX[tuple(sorted((p[u],p[v])))] for u,v in E]
        visited=set();counts=[1]+[0]*21
        for x in range(21):
            if x in visited:continue
            k=0
            while x not in visited:
                visited.add(x);k+=1;x=move[x]
            for j in range(21,k-1,-1):counts[j]+=counts[j-k]
        totals=[x+y for x,y in zip(totals,counts)]
    rows=sp.check_output([K,'catalogue'],text=True).splitlines()[1:]
    result=[list(map(int,l.split(','))) for l in rows]
    assert all(v%5040==0 for v in totals)
    assert [r[1] for r in result]==[v//5040 for v in totals]
    assert [r[2] for r in result]==[math.comb(21,k) for k in range(22)]
    return sum(v//5040 for v in totals)

def rank(edges):
    mat=[[Fraction(int(v in e)) for e in edges] for v in range(7)]
    r=0
    for j in range(len(edges)):
        pivot=next((x for x in range(r,7) if mat[x][j]),None)
        if pivot is None:continue
        mat[r],mat[pivot]=mat[pivot],mat[r]
        for x in range(r+1,7):
            a=mat[x][j]/mat[r][j]
            if a:
                for k in range(j,len(edges)):mat[x][k]-=a*mat[r][k]
        r+=1
    return r

def plan(atlas=None):
    rows=sp.check_output([K,'plan','117'],text=True).splitlines()
    canon=[]
    for p in permutations(range(7)):
        canon.append([INDEX[tuple(sorted((p[u],p[v])))] for u,v in E])
    seen=set()
    for line in rows:
        k,s=line.split();p=[i for i,x in enumerate(s) if x=='1']
        F=[e for i,e in enumerate(E) if s[i]=='0']
        r=rank(F)
        assert 11<=int(k)<=15 and len(p)==int(k) and s[0]=='1'
        assert len(F)-r>=2 and all(rank(F[:i]+F[i+1:])==r for i in range(len(F)))
        assert sum(sum(v in e for e in F)==0 for v in range(7))<=2
        m=sum(1<<j for j in p)
        orb={sum(1<<row[j] for j in p) for row in canon}
        assert m==min(x for x in orb if x&1)
        assert not (seen&orb);seen.update(orb)
    assert len(rows)==102
    if atlas is not None:
        text=gzip.open(atlas,'rt').read()
        independent=set();count=0;near_survive=0
        for line in text.split('GRAPH ')[1:]:
            a=line.splitlines()
            if a[1]!='NODES 7':continue
            count+=1
            q={tuple(map(int,f.split())) for f in a[2:] if f.strip()}
            if len(q)<11 or len(q)>15:continue
            F=[e for e in E if e not in q]
            if sum(all(v not in e for e in F) for v in range(7))>2:continue
            r=rank(F)
            if any(rank(F[:i]+F[i+1:])!=r for i in range(len(F))):continue
            near_survive+=1
            if len(F)-r==1:continue
            mask=min(sum(1<<p[INDEX[e]] for e in q) for p in canon if any(p[INDEX[e]]==0 for e in q))
            independent.add(mask)
        assert count==1044 and near_survive==107
        published={sum(1<<i for i,x in enumerate(l.split()[1]) if x=='1') for l in rows}
        assert independent==published
        print('independent Graph Atlas support filter: 1044 -> 107 ->',len(independent),
              'atlas sha256',hashlib.sha256(Path(atlas).read_bytes()).hexdigest())
    return len(rows),sum(x&1 for x in seen)

def cnf_lits(w):
    count=0
    for n in range(7):
        for k in range(n+2):
            f=w/'base';t=w/'trial'
            sp.run([K,'counter',str(f),str(n),str(k)],check=True)
            head,*lines=f.read_text().splitlines();_,_,nv,nc=head.split()
            for l in range(1<<n):
                unit=[((i+2) if l>>i&1 else -(i+2)) for i in range(n)]
                t.write_text(f'p cnf {nv} {int(nc)+n}\n'+'\n'.join(lines+[str(x)+' 0' for x in unit])+'\n')
                q=sp.run([S,'-q',str(t)],capture_output=True)
                assert q.returncode in (10,20)
                assert (q.returncode==10)==(l.bit_count()>=k),(n,k,l,q.stdout)
                count+=1
    return count

def model(n,mask,w):
    d=4 if n==9 else 14
    labels=[(a,b) for a,b in combinations(range(1,d+1),2) if (a-1)//2!=(b-1)//2]
    a=[[False]*n for _ in range(n)];v=[1];e=[[-1]*n for _ in range(n)]
    ix=0
    for i,j in combinations(range(n),2):
        if i==0: z=(j<=d)
        elif j<=d:z=(i-1)//2==(j-1)//2
        elif i<=d:z=(i in labels[j-d-1])
        else:
            z=bool(mask>>ix&1);e[i][j]=e[j][i]=ix+2
            v.append(ix+2 if z else -(ix+2));ix+=1
        a[i][j]=a[j][i]=z
        if j<=d or i<=d:e[i][j]=e[j][i]=1 if z else -1
    w.write_text('s SATISFIABLE\n'+'\n'.join('v '+' '.join(map(str,v[i:i+24]))+' 0' for i in range(0,len(v),24))+'\n')
    return a,e,v

def least_reason(a,e,i,j):
    n=len(a)
    k=1 if a[i][j] else 2
    share=[x for x in range(n) if a[i][x] and a[j][x]]
    if len(share)==k:return None
    r={-e[i][j] if a[i][j] else e[i][j]}
    if len(share)>k:
        for x in share[:k+1]:r|={-e[i][x],-e[j][x]}
    else:
        for x in range(n):
            if x in (i,j) or x in share:continue
            absent={e[z][x] for z in (i,j) if not a[z][x]}
            r.add(-1 if -1 in absent else (e[i][x] if not a[i][x] else e[j][x]))
    return tuple(sorted(r-{-1}))

def lazy(w):
    p=w/'model';r=random.Random(606)
    tests=[]
    for h in range(8):
        hops=set(r.sample(range(1,42),6))
        m=sum(1<<i for i,(a,b) in enumerate(combinations(range(84),2)) if min(b-a,84-b+a) in hops)
        tests.append((99,m))
    small=[m for m in range(64) if all(sum(bool(m>>i&1) for i,e in enumerate(combinations(range(4),2)) if v in e)==2 for v in range(4))]
    good=[]
    for m in small:
        a,e,v=model(9,m,p)
        if all(least_reason(a,e,i,j) is None for i,j in combinations(range(9),2)):good.append(v)
        tests.append((9,m))
    assert len(good)==1
    cut_count=0
    for n,mask in tests:
        a,e,v=model(n,mask,p)
        expected=[q for i,j in combinations(range(n),2) if (q:=least_reason(a,e,i,j)) is not None][:4096]
        args=[K,'inspect',str(p),'--diagnostic','--no-rules','--target','0']
        if n==9:args.append('--mini')
        q=sp.run(args,capture_output=True,check=False,text=True)
        assert q.returncode in (10,20),q.stderr
        actual=[tuple(map(int,l.split()[:-1])) for l in q.stdout.splitlines()]
        assert actual==expected,(n,mask,len(actual),len(expected))
        if n==9:
            for c in actual:assert any(good[0][abs(x)-1]==x for x in c),c
        cut_count+=len(actual)
    return len(tests),cut_count

if __name__=='__main__':
    with tempfile.TemporaryDirectory() as w:
        w=Path(w)
        print('independent Burnside count',burnside())
        print('117 representatives, labelled with root edge fixed',plan(sys.argv[2] if len(sys.argv)>2 else None))
        print('exact adder comparisons',cnf_lits(w))
        print('exact independent codegree reason controls',lazy(w))
