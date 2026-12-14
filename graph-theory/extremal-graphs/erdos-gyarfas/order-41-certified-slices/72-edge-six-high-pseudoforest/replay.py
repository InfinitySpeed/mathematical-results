#!/usr/bin/env python3
from pathlib import Path
from itertools import combinations
import subprocess, tempfile
ROOT=Path(__file__).resolve().parent
LIMIT=[4,8,16,32]
edges=list(combinations(range(6),2))
ns=0
for ee in combinations(edges,8):
    ns+=1
    ne=[set() for _ in range(6)]
    for a,b in ee:
        ne[a].add(b); ne[b].add(a)
    assert any(len(ne[a]&ne[b])>=2 for a,b in edges)
assert ns==6435
with tempfile.TemporaryDirectory() as d:
    def run(file, ks, rev=False):
        target=Path(d)/'native'
        subprocess.run(['c++','-std=c++17','-O3',str(ROOT/file),'-o',str(target)],check=True)
        return [[int(x) for x in line.split()] for k in ks for line in
          subprocess.check_output([str(target),str(k)]+(['6','reverse'] if rev else []),text=True).splitlines()
          if line and not line.startswith(' witness')]
    def check(tag, rows, patterns):
        assert len(rows)==len(patterns)
        assert sorted(tuple(v[:-4]) for v in rows)==sorted(patterns)
        assert all(v[-4]>0 and v[-3:]==[0,0,0] for v in rows)
        print(tag,len(rows),sum(v[-4] for v in rows),0,0,0,flush=True)
    lengths=[k for k in range(14,30) if k not in LIMIT]
    p1=[(k,6,-1) for k in lengths]
    p2=[(k,6,g) for k in lengths for g in range(1,1+k//2)]
    check('one-hole-forward',run('ring1.cpp',lengths),p1)
    check('one-hole-reverse',run('ring1.cpp',lengths,True),p1)
    check('two-hole-forward',run('ring.cpp',lengths),p2)
    check('two-hole-reverse',run('ring.cpp',lengths,True),p2)
    p3=[(k,6,d,e) for k in range(18,30) for d,e in combinations(range(1,k),2)
        if (d,e-d,k-e)==min((d,e-d,k-e),(e-d,k-e,d),(k-e,d,e-d))]
    check('three-hole-forward',run('ring3.cpp',range(18,30)),p3)
    check('three-hole-reverse',run('ring3b.cpp',range(18,30)),p3)
    A=[k for k in range(3,14) if k not in LIMIT]
    # The graph certificate conservatively takes every non-dyadic cycle length 3..13.
    D=[(n,a,b,n+1-a-b) for n in range(23,30) for a,b in combinations(A,2) if a+b<=n]
    D += [(n,a,a,n+1-2*a) for n in range(23,30) for a in A if 2*a<=n]
    check('dumbbell-forward',run('dumb.cpp',range(23,30)),D)
    check('dumbbell-reverse',run('dumbb.cpp',range(23,30)),D)
