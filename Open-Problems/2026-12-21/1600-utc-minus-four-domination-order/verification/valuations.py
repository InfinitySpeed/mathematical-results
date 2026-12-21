from verify import graphs,setup,cover
from collections import defaultdict
M=defaultdict(dict)
for n,E in graphs('atlas.txt'):
    F=(1<<n)-1;dom=[S.bit_count() for S,val in enumerate(cover(setup(n,E))) if val==F]
    for r,p in [(4,3),(6,5),(8,7),(10,3)]:
        d=sum((-r)**k for k in dom);assert d
        v=0
        while d%p==0:d//=p;v+=1
        if v>M[r].get(n,-1):M[r][n]=v
for r,v in M.items():print(r,sorted(v.items()))
