"""Integer replay of periodic denominator cycles and explicit witnesses."""

def step(x, r):
    d = next(d for d in (-1, 0, 1, 2) if (x + r*d) % 4 == 0)
    return (x + r*d)//4, d

def check(r):
    lo = -(r//3)
    I = list(range(lo, lo+r))
    assert sorted(step(x,r)[0] for x in I) == I
    x, p, power, odd = 1, 0, 1, 0
    j=0
    while True:
        y,d=step(x,r)
        assert x+r*d == 4*y
        odd += d%2
        p += d*power
        power *= 4
        j += 1
        assert 1+r*p == power*y
        x=y
        if x==1: break
        assert j<=r
    assert odd>0
    for k in (1, 2, 5, 11):
        sigma = (-1)**((k+1).bit_length()-1)
        xi = (4-r*sigma)*4**k
        assert xi//4**k % 2 == 1
        for i in range(1,k+1):
            assert xi % 4**i == 0
        assert xi+r*sigma*4**k == 4**(k+1)
    return j

if __name__=="__main__":
    total=sum(check(r) for r in range(3,2000,2))
    print("999 odd denominators;", total, "exact cycle steps")
