from random import Random
from itertools import permutations
rng=Random(464991)
def read(s):
 n=ord(s[0])-63
 a=[(i,j) for j in range(n) for i in range(j)]
 return n,[e for q,e in enumerate(a) if (ord(s[1+q//6])-63)>>(5-q%6)&1]
def write(n,E):
 E={tuple(sorted(e)) for e in E}
 bits=[int((i,j) in E) for j in range(n) for i in range(j)]
 bits += [0]*(-len(bits)%6)
 return chr(n+63)+''.join(chr(63+sum(b<<(5-k) for k,b in enumerate(bits[i:i+6]))) for i in range(0,len(bits),6))
def N(E,v):
 return [y if x==v else x for x,y in E if v in (x,y)]
def two_sum(A,B):
 n,E=A;m,F=B
 e=rng.choice(E); f=rng.choice(F)
 if rng.randrange(2): f=f[::-1]; ref=f[::-1]
 else:ref=f
 edge1=[x for x in E if x!=e]
 edge2=[(x+n,y+n) for x,y in F if (x,y)!=ref]
 return n+m,edge1+edge2+[(e[i],f[i]+n) for i in range(2)]
def three_sum(A,B):
 n,E=A;m,F=B
 u=rng.randrange(n);v=rng.randrange(m)
 nu=N(E,u);nv=N(F,v);rng.shuffle(nv)
 edges=[e for e in E if u not in e]+[(a+n,b+n) for a,b in F if v not in (a,b)]+[(a,b+n) for a,b in zip(nu,nv)]
 labels={u:i for i,u in enumerate(j for j in range(n+m) if j not in {u,n+v})}
 return n+m-2,[(labels[a],labels[b]) for a,b in edges]
bases=[read(line.strip()) for f in ('w10.g6','w18.g6','w20.g6') for line in open(f) if not line.startswith('>')]
cases=set()
for k in range(120):
 A=rng.choice(bases);B=rng.choice(bases)
 for factory in (two_sum,three_sum):
  a=factory(A,B); cases.add(write(*a))
  n,E=a;assert(all(len(N(E,v))==3 for v in range(n)))
print('\n'.join(sorted(cases)))
