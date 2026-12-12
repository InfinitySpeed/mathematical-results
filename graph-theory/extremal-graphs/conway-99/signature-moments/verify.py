#!/usr/bin/env python3
"""Replay the exact certificates. Only Python's standard library is needed."""
from fractions import Fraction as Q
from itertools import combinations, product
from pathlib import Path
import json

CELLS = list(combinations(range(7), 2))

def kernel(F):
    # Independent rational reduced-row-echelon implementation.
    M=[[Q(v in e) for e in F] for v in range(7)]
    piv=[];k=0
    for j in range(len(F)):
        chosen=next((i for i in range(k,7) if M[i][j]),None)
        if chosen is None:
            continue
        M[k],M[chosen]=M[chosen],M[k]
        lead=M[k][j]
        M[k]=[x/lead for x in M[k]]
        for i in range(7):
            if k!=i and M[i][j]:
                lead=M[i][j]
                M[i]=[x-lead*y for x,y in zip(M[i],M[k])]
        piv.append(j);k+=1
    free=[j for j in range(len(F)) if j not in piv]
    return piv,free,M

def domains(profile):
    assert len(profile)==21 and set(profile)<=set('01')
    F=[e for i,e in enumerate(CELLS) if profile[i]=='0']
    axes=[set(e) for e in F]
    piv,free,M=kernel(F)
    assert len(free)<=6
    U=[]
    for f in CELLS:
        I=[]
        for e,E in zip(F,axes):
            if e==f:
                I.append(range(0,3))
            elif E.intersection(f):
                I.append(range(-4,1) if f in F else range(0,1))
            else:
                I.append(range(-3,2))
        points=[]
        for V in product(*(I[j] for j in free)):
            y=[0]*len(F)
            for j,x in zip(free,V):
                y[j]=x
            for i,j in enumerate(piv):
                y[j]=-sum(M[i][k]*y[k] for k in free)
            if all(x.denominator==1 and int(x) in a for x,a in zip(map(Q,y),I)):
                w=tuple(map(int,y))
                # Direct original incidence equations, not just echelon rows.
                assert all(sum(x for e,x in zip(F,w) if v in e)==0 for v in range(7))
                points.append(w)
        U.append(points)
    return F,free,U

def matrix(profile):
    F,free,dom=domains(profile)
    meta=[(i,r,z) for i in range(21) for r in range(4) for z in dom[i]]
    rows=[]; rhs=[]; tags=[]
    def add(key, coefficients, b=0, omit=False):
        a={j:x for j,x in coefficients if x}
        if omit and not a and not b:
            return
        rows.append(a);rhs.append(b);tags.append(key)
    for i in range(21):
        for r in range(4):
            add('one signature',((j,1) for j,(f,t,z) in enumerate(meta) if (f,t)==(i,r)),1)
    def row(key,fn):
        add(key,((j,fn(f,t,z)) for j,(f,t,z) in enumerate(meta)),omit=True)
    for a in range(7):
        for b in (0,1):
            for j in free:
                def coef(f,t,z):
                    u,v=CELLS[f]
                    return z[j] if ((u==a and t//2==b) or (v==a and t%2==b)) else 0
                row('signed near balance',coef)
    for f,E in enumerate(CELLS):
        if E not in F:
            for j in free:
                row('full cell balance',lambda c,t,z:z[j] if c==f else 0)
    for i,E in enumerate(F):
        fi=CELLS.index(E)
        for j in range(i,len(F)):
            fj=CELLS.index(F[j])
            row('Gram moment',lambda f,t,z:z[i]*z[j]-7*(z[i] if f==fj else 0))
            if i!=j:
                row('signed mass symmetry',lambda f,t,z:(z[i] if f==fj else 0)-(z[j] if f==fi else 0))
    nextcol=len(meta)
    shape=((0,0,4),(0,2,2),(0,4,0),(1,2,1))
    for j,e in enumerate(F):
        f=CELLS.index(e)
        ids=list(range(nextcol,nextcol+4));nextcol+=4
        add('one internal shape',((i,1) for i in ids),1)
        for x in (0,1,2):
            a=[(i,1) for i,(c,t,z) in enumerate(meta) if c==f and z[j]==x]
            a.extend((I,-shape[k][x]) for k,I in enumerate(ids))
            add('internal degrees',a)
    return rows,rhs,tags,nextcol

def verify(c):
    A,b,tags,n=matrix(c['profile'])
    y=c['y'];assert len(y)==len(A) and all(type(z) is int for z in y)
    cols=[0]*n
    for z,row in zip(y,A):
        for j,x in row.items():
            cols[j]+=z*x
    val=sum(z*x for z,x in zip(y,b))
    assert min(cols)>=0 and val<0
    assert min(cols)==c['min_column'] and val==c['rhs']
    return val,{tag for z,tag in zip(y,tags) if z}

if __name__=='__main__':
    root=Path(__file__).parent
    L=json.loads((root/'certificates.json').read_text())
    claimed=(root/'profils-testes.txt').read_text().split()
    assert len(claimed)==68 and len(set(claimed))==68
    assert len(L)==15 and len(set(c['profile'] for c in L))==15
    for c in L:
        assert c['profile'] in claimed
        val,tags=verify(c)
        print(c['profile'],val,','.join(sorted(tags)))
    print('15 exact profile exclusions verified')
