"""Check integer constants in PLANAR_UNIT_DISTANCE.md, not the cited n=24 proof."""
from math import comb
from fractions import Fraction
def deletion_bound(n, prev):
    return int(Fraction(n * prev, n - 2))
def old_chain(n=30):
    u = {24: 68}
    for k in range(25, n + 1):
        u[k] = deletion_bound(k, u[k - 1])
    return u
a = old_chain()
assert [a[n] for n in range(25,31)] == [73,79,85,91,97,103]
n,m=27,85
d=m-a[n-1]
h=2*m-n*d
l=n-h
assert d==6 and l==19 and h==8
assert m-2*d+1>a[n-2] and l*d>2*m-l*d
a[27]=m-1
n=28
m=deletion_bound(n,a[n-1])
d=m-a[n-1]
h=2*m-n*d
l=n-h
assert m==90 and d==6 and h==12 and l==16
assert m-3*d+2>a[n-3]
assert l*comb(d-1,2)>2*comb(h,2)
a[28]=m-1
for n in (29,30): a[n]=deletion_bound(n,a[n-1])
assert [a[n] for n in range(27,31)] == [84,89,95,101]
print('Checked arithmetic for the degree and codegree contradictions and the deletion consequences.')
