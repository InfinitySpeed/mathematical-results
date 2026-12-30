from math import gcd
from pathlib import Path
from math import gcd
import hashlib
p=Path(__file__).with_name("gp3-certificates.txt")
raw=p.read_bytes()
assert hashlib.sha256(raw).hexdigest()=="9bacced914bab14e4fdac51659cc918e30acb284092c8616563d3f5aefd89196"
expected=iter(range(7,110,2))
count=edges=0
for ln in raw.decode().splitlines():
    n,s=ln.split(":"); n=int(n)
    assert n==next(expected)
    a=list(map(int,s.split(",")))
    assert sorted(a)==list(range(1,4*n,2))
    for i in range(n):
        assert gcd(a[i],a[(i+1)%n])==1
        assert gcd(a[n+i],a[n+(i+3)%n])==1
        assert gcd(a[i],a[n+i])==1
    count+=1;edges+=3*n
assert (count,edges)==(52,9048)
print("52 GP(n,3) certificates; 9,048 edges checked")
