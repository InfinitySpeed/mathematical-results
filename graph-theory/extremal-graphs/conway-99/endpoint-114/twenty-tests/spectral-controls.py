"""Exact controls for T15–T20. These are not a full Conway graph search."""
from itertools import product
from fractions import Fraction as Q
def dot(i,j):
    if i==j:return 4
    a,b=sorted((i,j))
    if a==0:return 1 if b==13 else -2
    if b==13:return -2 if a%2 else 1
    return -2 if (a-1)//2==(b-1)//2 else 1
vec=[-1]+[1,-1]*6+[4]
assert sum(vec[i]*vec[j]*dot(i,j) for i in range(14) for j in range(14))==-12
assert 2*(2**2+5)-2*2*5==-2
assert 4-Q(1,4)-4*Q(3,4)==Q(3,4)
assert 16*7*Q(3,4)==84<12*4+57==105
# Three 3-by-3 rook grids through one root, opposite cells joined by
# perfect matchings fixing two adjacent tracks, with a possible flip on the others.
for mask in range(8):
    n=25
    g=[set() for _ in range(n)]
    def edge(a,b):
        g[a].add(b);g[b].add(a)
    for z in range(3):
        q=[0]+[1+8*z+j for j in range(8)]
        for a,b in product(range(9),repeat=2):
            if a<b and (a//3==b//3 or a%3==b%3):edge(q[a],q[b])
    F=[4,5,7,8]
    for i,(l,r) in enumerate(((0,1),(0,2),(1,2))):
        q=F[:]
        if mask>>i&1:q[2],q[3]=q[3],q[2]
        for a,b in zip(F,q):edge(8*l+a,8*r+b)
    bad=sum(len(g[a]&g[b])>(1 if b in g[a] else 2) for a in range(n) for b in range(a))
    assert bad==(6 if mask.bit_count()%2 else 0),(mask,bad)
slices=[
 (98,0,0,32,1),(98,1,0,33,4),(99,0,0,30,0),(99,0,0,31,0),(99,0,0,32,0),
 (99,0,0,32,3),(99,0,0,33,3),(99,1,0,32,3),(99,1,0,33,4),(99,1,0,34,5),(99,1,2,34,6)]
gaps=[12*R-228-R*((37-R+n)//2) for _,_,_,R,n in slices]
assert gaps==[60,36,42,51,92,28,69,28,36,44,44]
assert 303*112<=34155<303*113
print('Gram=-12, star=-2, all eight flip masks and endpoint margins replayed:',gaps)
