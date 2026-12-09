"""Verify a directory of submitted .pck witnesses with integers only."""
from pathlib import Path
from decimal import Decimal
import sys
S=10**30
def fixed(s):
    num,den=Decimal(s).as_integer_ratio()
    scaled=num*S
    assert scaled%den==0, ('too many decimal digits',s)
    return scaled//den
def verify(p):
    radius, credits, *lines=p.read_text().splitlines()
    R=fixed(radius)
    dim={'sspn':3,'ccin':2}[p.stem[:4]]
    n=int(p.stem[4:])
    assert len(lines)==n and credits.strip()
    data=[tuple(map(fixed,l.split())) for l in lines]
    for i,(*u,r) in enumerate(data,1):
        assert len(u)==dim and 0<r<=S
        assert r*n==R*i, (p, 'radius proportion',i)
        assert sum(t*t for t in u)<=(S-r)**2, (p, 'outside',i)
        for j in range(i-1):
            *v,s=data[j]
            assert sum((a-b)**2 for a,b in zip(u,v))>=(r+s)**2, (p,'overlap',i,j+1)
    return n,dim
if __name__=='__main__':
    files=sorted(Path(sys.argv[1]).glob('*.pck'))
    assert files
    tests=list(map(verify,files))
    print(f'{len(tests)} witnesses checked; {sum(t[0] for t in tests)} containment checks and {sum(n*(n-1)//2 for n,_ in tests)} pairwise checks passed (exact integers).')
