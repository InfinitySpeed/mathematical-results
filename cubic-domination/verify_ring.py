"""Reconstruct the module from published H(1); check all subsets and transfer states."""
from itertools import product

edges=[]
def edge(u,v):
    assert u!=v and (u,v) not in edges and (v,u) not in edges
    edges.append((u,v))
for i in range(1,4):
    for j in (1,2):
        edge(f'a{j}',f'u{i},0')
        edge(f'b{j}',f'z{i}')
    edge(f'u{i},0',f'u{i},1')
    edge('m1',f'u{i},1')
    edge(f'u{i},1',f'u{i},2')
    edge(f'v{i}',f'z{i}')
for a,b,c in [('u1,2','u2,2','v1'),('u3,2','v2','v3')]:
    edge(a,b);edge(b,c);edge(c,a)
names=sorted({v for e in edges for v in e}-{'v1','z1'})+['v1','z1']
assert len(names)==20 and len(edges)==30
idx={n:i for i,n in enumerate(names)}
H1=[(idx[a],idx[b]) for a,b in edges]
port_edge=(18,19)
assert port_edge in H1
ALL=(1<<20)-1
def adj(e):
    m=[0]*20
    for a,b in e:m[a]|=1<<b;m[b]|=1<<a
    return m
def connected(neighborhoods):
    reached=1
    while True:
        updated=reached
        for i,v in enumerate(neighborhoods):
            if reached>>i&1:updated|=v
        if updated==reached:return reached==ALL
        reached=updated
assert all(v.bit_count()==3 for v in adj(H1))
assert all(connected(adj([e for e in H1 if e!=omit])) for omit in H1)
ns=adj([e for e in H1 if e!=port_edge])
assert [v.bit_count() for v in ns]==[3]*18+[2,2]
C=[[-1]*4 for _ in range(4)]
D=[[21]*4 for _ in range(4)]
for m in range(1<<20):
    cyc=dom=True
    for i,neighbors in enumerate(ns[:-2]):
        d=(m&neighbors).bit_count(); on=(m>>i)&1
        if on and d!=2:cyc=False
        if d<1+on:dom=False
        if not (cyc or dom):break
    if not (cyc or dom):continue
    u=(m>>18)&1;v=(m>>19)&1
    du=(m&ns[18]).bit_count();dv=(m&ns[19]).bit_count()
    size=m.bit_count()
    for prev,next in product((0,1),repeat=2):
        a,b=prev+2*u,v+2*next
        if cyc and (not u or du+prev==2) and (not v or dv+next==2):
            C[a][b]=max(size,C[a][b])
        if dom and du+prev>=1+u and dv+next>=1+v:
            D[a][b]=min(size,D[a][b])
assert C==[[12,11,12,-1],[12,11,12,-1],[12,11,12,-1],[-1,-1,-1,12]]
assert D==[[13,14,13,13],[11,13,11,12],[13,14,13,13],[12,13,12,13]]
assert C[0][0]==12 and max(map(max,C))==12
pot=[-4,0,-4,-2]
assert all(3*D[a][b]-37>=pot[b]-pot[a] for a,b in product(range(4),repeat=2))
assert D[1][0]+D[0][3]+D[3][1]==37
print('All 30 edge deletions of H(1) checked connected.')
print('Complete module enumeration (2^20 subsets) yields C =', C, 'and D =', D)
print('All 16 potential inequalities checked; equality via the length-three cycle.')
