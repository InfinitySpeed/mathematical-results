#!/usr/bin/env python3
"""Compact (unsigned-cell) certificate checker, no third-party packages."""
from pathlib import Path
import json
from verify import CELLS, domains

def model(profile):
    F,_,U=domains(profile)
    meta=[(i,z) for i in range(21) for z in U[i]]
    rows=[]; rhs=[]; tags=[]
    def add(key, coefficients, b=0, omit=False):
        a={j:x for j,x in coefficients if x}
        if omit and not a and not b:
            return
        rows.append(a);rhs.append(b);tags.append(key)
    for i in range(21):
        add(('cell size', CELLS[i]),((j,1) for j,(f,z) in enumerate(meta) if f==i),4)
    def row(key,fn):
        add(key,((j,fn(f,z)) for j,(f,z) in enumerate(meta)),omit=True)
    for i,E in enumerate(F):
        fi=CELLS.index(E)
        for j in range(i,len(F)):
            fj=CELLS.index(F[j])
            row(('Gram',E,F[j]),lambda f,z:z[i]*z[j]-7*(z[i] if f==fj else 0))
            if i!=j:
                row(('symmetry',E,F[j]),lambda f,z:(z[i] if f==fj else 0)-(z[j] if f==fi else 0))
    nextcol=len(meta)
    shape=((0,0,4),(0,2,2),(0,4,0),(1,2,1))
    for j,e in enumerate(F):
        f=CELLS.index(e)
        ids=list(range(nextcol,nextcol+4));nextcol+=4
        add(('one shape',e),((i,1) for i in ids),1)
        for x in (0,1,2):
            a=[(i,1) for i,(c,z) in enumerate(meta) if c==f and z[j]==x]
            a.extend((I,-shape[k][x]) for k,I in enumerate(ids))
            add(('degrees',e,x),a)
    return rows,rhs,tags,nextcol

def verify_certificate(c):
    A,b,t,n=model(c['profile'])
    y=c['y'];assert len(y)==len(A) and all(type(z) is int for z in y)
    cols=[0]*n
    for z,row in zip(y,A):
        for j,x in row.items():
            cols[j]+=z*x
    val=sum(z*x for z,x in zip(y,b))
    assert min(cols)>=0 and val<0
    assert min(cols)==c['min_column'] and val==c['rhs']
    return val,[ (t[i],v) for i,v in enumerate(y) if v ]

if __name__=='__main__':
    root=Path(__file__).parent
    L=json.loads((root/'certificats-compacts.json').read_text())
    claimed=(root/'profils-testes.txt').read_text().split()
    assert len(claimed)==68 and len(set(claimed))==68
    assert len(L)==15 and len(set(c['profile'] for c in L))==15
    for c in L:
        assert c['profile'] in claimed
        val,tags=verify_certificate(c)
        print(c['profile'], val, len(tags))
    print('15 exact profile exclusions verified (unsigned cells)')
