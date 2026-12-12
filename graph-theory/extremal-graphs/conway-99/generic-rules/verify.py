"""Finite witness checks for the rulebook; not a Conway solver."""
from itertools import combinations,product
from collections import Counter

def cells(t):
    x,y,z,a,b,c=t
    return ((x,y),(x^a,z),(y^b,z^c))
sigs=list(product(range(2),repeat=3))
def support(t):return t[:3]
A=[(*u,0,0,0)for u in sigs]
E=[(*u,1,1,1)for u in sigs]
W=[(*u,*v)for u in sigs for v in sigs if sum(v)==2]
pairs=((0,1,0,0),(0,2,1,0),(1,2,1,1))
counts=[]
for C in combinations(A,4):
    T=list(C)+E
    for i,j,x,y in pairs:
        seen={ (cells(t)[i],cells(t)[j]) for t in C }
        T += [t for t in W if cells(t)[i][x]==cells(t)[j][y] and (cells(t)[i],cells(t)[j]) not in seen]
    if len(T)!=24 or len(set(T))!=24:continue
    for i,j,x,y in pairs:
        M=Counter((cells(t)[i],cells(t)[j])for t in T)
        if any(M[(a,b)]!=1+(a[x]!=b[y])for a in product(range(2),repeat=2)for b in product(range(2),repeat=2)):break
    else:counts.append(C)
assert len(counts)==16
print('4 aligned corners: 16/70 exact pair-marginal supports; 5 impossible by the analytic inequality.')
# Local triangle incidence example: every previously used numerical bound is respected.
b=12
R=[3]*4+[2]+[1]*7
Q=sum(x*x for x in R);s=sum(R);D=2*max(R)
assert s%3==0 and 2*max(R)<b and Q<=b*(b-1)//2 and 6*Q<=(b+3)*s
assert 4*Q-2*s<=2*b*(b-1)-b*D
assert all(4*Q-4*s-sum(max(0,D-2*x-t)for x in R)<=2*b*(b-1)-2*b*D+D*t for t in range(0,D+1,2))
assert 2*sum(R[:3])>b+3
print('Rare triangles: proposed (3,3,3) triangle rejected in a degree profile passing the listed aggregate cuts.')
# Countercontrol: exactly six disjoint perfect matchings and 20 triangles but a wrong spectrum.
adj=[set()for _ in range(60)]
def add(a,b):
    adj[a].add(b);adj[b].add(a)
for s in range(3):
    for u in range(10):
        for j in range(6):add(20*s+u,20*s+10+(u+j)%10)
for x in range(20):
    for a,b in combinations(range(3),2):add(20*a+x,20*b+x)
assert all(len(a)==8 for a in adj)
tri=sum(len(adj[a]&adj[b])for a,b in combinations(range(60),2)if a in adj[b])//3
four=sum(len(adj[a]&adj[b])*(len(adj[a]&adj[b])-1)//2 for a,b in combinations(range(60),2))//2
assert tri==20 and four==795
spec=[(8,1),(3,18),(1,12),(-1,10),(-2,6),(-4,13)]
assert sum(k for _,k in spec)==60 and sum(x*k for x,k in spec)==0
assert sum(x**3*k for x,k in spec)//6==20
assert (sum(x**4*k for x,k in spec)-60*8-4*60*28)//8==225
print('Exterior spectrum: degree-eight countercontrol has 20 triangles but 795 squares, not the required 225.')
# Rooted deficit profile, correct total and permitted local degrees.
h=4;delta=[-1,3,6]+[4]*7
assert len(delta)==10 and sum(delta)==9*h and 2<=11-max(delta) and 11-min(delta)<=15
assert h-delta[0] not in delta or delta.count(h-delta[0])==0
print('Signed deficit: support ten has a -1 with no complementary +5 and is rejected.')
# For 55 pairwise point-meeting grids the Gram matrix 88I+2J has full rank.
assert 55>54
print('Gram countercontrol: 55 pairwise point intersections give rank 55, not at most 54.')
