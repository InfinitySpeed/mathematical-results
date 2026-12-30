from math import gcd
P=[(3,5,7,9,13,1,15,11),(13,3,15,11,7,1,5,9),
   (3,11,7,9,13,5,15,1),(1,3,15,13,7,11,5,9),
   (3,1,7,9,15,11,13,5),(11,3,15,1,7,13,5,9)]
M=3*5*7*11*13
def val(p,i,l):return p[2*i+l] if i<4 else 4*i+1+2*l
def fixed(p):
    assert sorted(p)==list(range(1,16,2))
    return all(gcd(val(p,i,0),val(p,i,1))==1 and
               gcd(val(p,i,0),val(p,i+1,0))==1 and
               gcd(val(p,i,1),val(p,i+4,1))==1 for i in range(4))
def wrap(p,n):
    return gcd(val(p,n-1,0),val(p,0,0))==1 and all(
           gcd(val(p,n-4+j,1),val(p,j,1))==1 for j in range(4))
assert all(map(fixed,P))
for r in range(M):
    n=r+M
    p=next(p for p in P if wrap(p,n))
    assert fixed(p) and wrap(p,n)
print('All',M,'residues covered')
