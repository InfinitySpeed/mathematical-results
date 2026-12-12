import re,bz2,gzip,json,sys
from itertools import product
from fractions import Fraction
from collections import defaultdict
def expected(n,k,m):return {(i,z,z,j,j,i):1 for i in range(n) for z in range(k) for j in range(m)}
def expand(t):
    s=defaultdict(int)
    for u,v,w in t:
        for (i,k,a),(l,j,b),(h,g,c) in product(u,v,w):
            s[i,k,l,j,h,g]+=a*b*c
    return {k:v for k,v in s.items() if v}
def maple_verify(path,dimensions,rank):
    n,k,m=dimensions
    raw=bz2.open(path,'rt').read().split('Tensor:=',1)[1]
    shapes=[(n,k),(k,m),(m,n)]; out=[]
    for src in raw.split('Triad([')[1:]:
        rr=re.findall(r'Matrix\((\d+),\s*(\d+),\s*\[\[(.*?)\]\]\)',src,re.S)
        assert [(int(a),int(b)) for a,b,_ in rr]==shapes
        g=[]
        for a,b,d in rr:
            rows=[[Fraction(x) for x in l.split(',')] for l in re.split(r'\],\s*\[',d)]
            assert len(rows)==int(a) and all(len(l)==int(b) for l in rows)
            g.append([(i,j,v) for i,row in enumerate(rows) for j,v in enumerate(row) if v])
        out.append(g)
    assert len(out)==rank and expand(out)==expected(*dimensions)
    print(path,dimensions,rank,"exact",flush=True)
def json_verify(path):
    j=json.load(gzip.open(path,'rt')); n,k,p=j['n']; r=j['m']
    assert (n,k,p,r)==(7,24,30,3042)
    for f,w in [('u',n*k),('v',k*p),('w',p*n)]:assert len(j[f])==r and all(len(row)==w for row in j[f])
    e=expected(n,k,p)
    for transpose_w in (True,False):
        def terms():
            for u,v,w in zip(j['u'],j['v'],j['w']):
                yield ([(a//k,a%k,c) for a,c in enumerate(u) if c],[(a//p,a%p,c) for a,c in enumerate(v) if c],
                [((a%p if transpose_w else a//n),(a//p if transpose_w else a%n),c) for a,c in enumerate(w) if c])
        if expand(terms())==e:break
    else: raise AssertionError('Zortex scheme')
    print(path,(n,k,p),r,'exact',flush=True)
maple_verify('3x3x6_tensor.mpl.bz2',(3,3,6),40)
maple_verify('2x4x8_tensor.mpl.bz2',(2,4,8),51)
json_verify(sys.argv[1])
print('Construction over Q: (40*51)+6488+3042 =',40*51+6488+3042)
