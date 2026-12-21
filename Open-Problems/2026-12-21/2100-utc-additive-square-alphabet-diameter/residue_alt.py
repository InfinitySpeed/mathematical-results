from experiment import *
from pathlib import Path
import from_paper as fp
rules=fp.tables(str(next(Path('.').glob('four-*/paper/tables.tex'))))
T={(m,n):(-sum(z),*z) for m,n in product((-1,0,1),repeat=2) if m or n
   for z in [plus(U,V,m,n)]}
s=inspect.getsource(fp.inverse)
old="""    for m, n in product(SMALL, repeat=2):
        if m or n:
            z = tuple(m*a+n*b for a, b in zip(U, V))
            for record in lift(K, z, all_k, all_k, all_k):
                hits += 1
                mid.add(record)"""
new="""    for z in chosen:
        for record in lift(K, z, all_k, all_k, all_k):
            hits += 1
            mid.add(record)"""
assert old in s
s=s.replace(old,new)
s="\n".join(x for x in s.splitlines() if not any(k in x for k in ('len(mid) == 5640','stats == (14432')))
ns=dict(vars(fp));exec(s,ns)
I=ns['inverse']
wh={}
allr=defaultdict(set)
for mn,z in T.items():
 ns['chosen']=[z]; wh[mn]=I(rules[-1])
 for k,v in wh[mn].items():allr[k]|=v
# Independent forward implementation from typeset data.
ff=fp.forward(allr,*rules[:-1])
for mn,ws in wh.items():
 bad={r for r in range(11)
          if any(v&ff.get((*k[:3],(k[3]+r)%11),set()) for k,v in ws.items())}
 print('ALT',mn,sorted(bad),flush=True)
