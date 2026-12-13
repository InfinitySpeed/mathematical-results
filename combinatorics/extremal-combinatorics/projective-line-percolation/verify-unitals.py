"""Finite check of the Hermitian tangents; the proof covers all square orders."""
from itertools import product

for p in (2, 3, 5, 7):
    f = list(product(range(p), repeat=2))
    one, zero = (1, 0), (0, 0)
    # Represent GF(p²) as GF(p)[a] with a²=a+1 for p=2, or a²=d nonsquare.
    d = 1 if p == 2 else next(j for j in range(1, p) if not any(x*x%p == j for x in range(p)))
    def add(a, b):
        return ((a[0]+b[0])%p, (a[1]+b[1])%p)
    def mul(a, b):
        return ((a[0]*b[0]+d*a[1]*b[1])%p,
                (a[0]*b[1]+a[1]*b[0]+(p==2)*a[1]*b[1])%p)
    def conj(a):
        return ((a[0]+(p==2)*a[1])%p, -a[1]%p)
    def hermitian(a, b):
        x,y,z = a
        u,v,w = b
        a1,a2=mul(conj(x),u)
        return add(add(mul(conj(y),w),mul(conj(z),v)),(-a1%p,-a2%p))
    points = [(x,y,one) for x,y in product(f, repeat=2)]
    points += [(x,one,zero) for x in f] + [(one,zero,zero)]
    U = [x for x in points if hermitian(x,x)==zero]
    assert len(U)==p**3+1
    assert all((hermitian(x,y)==zero)==(x==y) for x,y in product(U,repeat=2))
    print(p*p,len(points),len(U))
