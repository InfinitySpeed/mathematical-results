#!/usr/bin/env python3
"""Independent witness check: reconstruct cell sets; no transfer code used."""
from pathlib import Path
import sys

height=13
def inspect(columns):
    S={(i,j) for j,m in enumerate(columns) for i in range(height) if m>>i&1}
    def nbr(i,j):
        return [(u,v) for u,v in [(i+1,j),(i-1,j),(i,j-1),(i,j+1)] if (u,v) in S]
    seen={}
    last=len(columns)-1
    labels=[]
    degree={}
    for x in S:
        degree[x]=len(nbr(*x))
        assert degree[x]<=2,(columns,x)
    for x in S:
        if x in seen:
            continue
        new=len(labels)
        stack=[x]
        seen[x]=new
        vertices=[];twice_edges=0
        while stack:
            y=stack.pop()
            vertices.append(y)
            twice_edges+=degree[y]
            for z in nbr(*y):
                if z not in seen:
                    seen[z]=new;stack.append(z)
        assert twice_edges==2*(len(vertices)-1)
        labels.append(tuple(sorted(y[0] for y in vertices if y[1]==last and degree[y]<2)))
    interface=(tuple((i,degree[i,last]) for i in range(height) if (i,last) in S),tuple(sorted(labels)))
    return len(S),len(labels),interface

def verify(columns,n,target):
    assert len(columns)==n
    assert all(1<=x<1<<height for x in columns)
    assert inspect(columns)[:2]==(target,1)
    seams=[(0,None)]
    for j in range(1,n):
        s,k,i=inspect(columns[:j])
        assert all(i[1])
        seams.append((s,i))
    candidate=[j for j in range(1,n-6) if seams[j][1]==seams[j+6][1] and seams[j+6][0]-seams[j][0]==48]
    if not candidate:
        return None
    j=candidate[0];A,B,C=columns[:j],columns[j:j+6],columns[j+6:]
    for k in (0,1,2,4,8):
        result=A+B*k+C
        assert inspect(result)[:2]==(target+48*(k-1),1)
    return j

file=Path(sys.argv[1]) if len(sys.argv)>1 else Path(__file__).with_name("witnesses.txt")
seen=set()
for line in file.read_text().splitlines():
    if not line.startswith("W "): continue
    n,area,*word=map(int,line.split()[1:])
    assert area==8*n+3+(n%6 in (0,4,5))
    i=verify(word,n,area)
    assert i is not None,("no period-6 interface",n)
    print(f"PASS width={n} area={area} pump_after_column={i} period=6 gain=48")
    seen.add(n%6)
assert seen==set(range(6))
