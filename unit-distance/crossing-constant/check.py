from fractions import Fraction as Q
from math import comb
A0=Q(17689,2592)
A1=Q('26.41971')/4
D0=4*A0
d0=Q('7.39')
rows=[(d0,D0),(Q(20),Q('26.584')),(Q(772),4*A1)]
# The published comparison is cube root of 29/4.
assert Q(3,2)**3 < A1 < A0 < Q(29,4)
for A in (A0,A1):
    assert A*64 >= d0**3
    for n in range(1,64):
        e=0
        while e<comb(n,2):
            r,k=divmod(2*(e+1),n)
            c=lambda x: x*(x-1)//2
            if (n-k)*c(r)+k*c(r+1)>n*(n-1):break
            e+=1
        assert e**3<=A*n**4
for (_,D),(d,_) in zip(rows,rows[1:]):
    lhs=4*A1/D + A1*(2/d-1/d**2)
    assert lhs>=1
    print('bridge to density',d,'excess',lhs-1)
assert A0 < Q('1.896806')**3 and A1 < Q('1.876245')**3
print('published-input coefficient < 1.896806; preprint-dependent coefficient < 1.876245')
