#!/usr/bin/env python3
"""Independent end-to-end checks; no dependency beyond Python and a SAT CLI."""
from itertools import combinations
from pathlib import Path
import random
import subprocess as sp
import sys
import tempfile

ROOT=Path(__file__).resolve().parent
KERNEL=str(ROOT/"conway")
SAT=sys.argv[1] if len(sys.argv)>1 else "kissat"

def pairs(d):
    return [(x,y) for x,y in combinations(range(1,d+1),2) if (x-1)//2!=(y-1)//2]

def literal_mini(mask):
    labels=pairs(4)
    a=[[False]*9 for _ in range(9)]
    ec=0
    for i,j in combinations(range(9),2):
        if i==0: v=(j<5)
        elif j<5: v=(i-1)//2==(j-1)//2
        elif i<5: v=i in labels[j-5]
        else:
            v=bool(mask>>ec&1);ec+=1
        a[i][j]=a[j][i]=v
    return all(sum(row)==4 for row in a) and all(
        sum(x and y for x,y in zip(a[i],a[j]))==2-a[i][j] for i,j in combinations(range(9),2))

def checked_small(w):
    base=w/"base";sp.run([KERNEL,"gen",str(base),"--mini","--target","0"],check=True,capture_output=True)
    header,*body=base.read_text().splitlines();_,_,nv,nc=header.split()
    q=w/"trial";accepted=0
    for mask in range(64):
        expected=literal_mini(mask)
        q.write_text(f"p cnf {nv} {int(nc)+6}\n"+"\n".join(body)+"\n"+"\n".join(
                        str((2+j)*(1 if mask>>j&1 else -1))+" 0" for j in range(6))+"\n")
        r=sp.run([SAT,"-q",str(q)],capture_output=True)
        assert r.returncode in (10,20)
        assert (r.returncode==10)==expected,mask
        if expected:
            model=w/"model";model.write_bytes(r.stdout)
            p=sp.run([KERNEL,"inspect",str(model),"--mini","--no-global"],capture_output=True)
            assert p.returncode==20 and b"grids 1" in p.stderr
            accepted+=1
    assert accepted==1
    return accepted

def synthetic_lazy(w):
    ids=list(combinations(range(84),2))
    model=w/"synthetic";seen=0;prismatic=0;profile=0
    rng=random.Random(606)
    for k in range(8):
        hops=set(rng.sample(range(1,42),6))
        vals=[1]+[i+2 if min(y-x,84-y+x) in hops else -(i+2)
                    for i,(x,y) in enumerate(ids)]
        model.write_text("s SATISFIABLE\n"+"".join("v "+" ".join(map(str,vals[i:i+24]))+" 0\n"
                          for i in range(0,len(vals),24)))
        r=sp.run([KERNEL,"inspect",str(model),"--diagnostic"],capture_output=True)
        assert r.returncode==10,(r.returncode,r.stderr)
        counts=r.stderr.decode().splitlines()[-1].split()
        profile+=r.stderr.count(b"slice-117 prism budget cut 1")
        prismatic+=int(counts[2].rstrip(","))
        for ln in r.stdout.splitlines():
            ints=list(map(int,ln.split()))
            assert ints[-1]==0 and all(vals[abs(t)-1]!=t for t in ints[:-1])
            seen+=1
    assert prismatic>0 and profile>0
    return seen,prismatic,profile

if __name__=="__main__":
    with tempfile.TemporaryDirectory() as p:
        p=Path(p)
        print("mini 64 literals, witnesses:",checked_small(p))
        print("synthetic lazy clauses (total, prism-partner, slice-117):",synthetic_lazy(p))
