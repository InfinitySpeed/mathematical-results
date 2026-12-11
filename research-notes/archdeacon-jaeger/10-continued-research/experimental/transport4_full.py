from transport4 import *
from disk_search import T1,spectral
T=spectral(T1)
print('tree', [S.index(s) for s in sorted(T)])
Q2=list(Q.values())+[T]
bad=[]
for p in permutations(range(4)):
 for a,b in product(Q2,repeat=2):
  att={can(tuple((s[i][1],s[i][0]) for i in p)) for s in a}
  if not att&b:bad.append(p)
print('FULL',len(bad),'/',24*len(Q2)**2)
