import json,sys
from fractions import Fraction as Q
def encode(m,n,am,bm,g):
 V=[(d,i) for d,z in enumerate([m,n]) for i in range(z) if i not in (am,bm)[d]]
 k=len(V); zero=(0,)*k
 eq=[]
 for gg in g:
  p={zero:-1}
  for i,j in gg:
   x=tuple(int((0,i)==v or (1,j)==v) for v in V)
   p[x]=p.get(x,0)+1
  eq.append({e:t for e,t in p.items() if t})
 return k,eq
def verified(profiles,c):
 def key(m,n,am,bm,i):return (m,n,tuple(sorted(am)),tuple(sorted(bm)),i)
 rec={key(*t[:5]):t[5:] for t in c}
 assert len(rec)==len(c)
 counts={}
 for R in profiles:
  m,n,am,bm=map(R.__getitem__,('m','n','am','bm'))
  for i,g in enumerate(R['groups']):
   k,f=encode(m,n,am,bm,g)
   d,terms=rec.pop(key(m,n,am,bm,i))
   assert terms and 0<=d<=3
   p={}
   for j,mu,c0 in terms:
    assert len(mu)==k and all(isinstance(e,int) and e>=0 for e in mu) and sum(mu)<=d and 0<=j<len(f)
    c=Q(c0)
    for e,a in f[j].items():
     new=tuple(x+y for x,y in zip(e,mu))
     p[new]=p.get(new,0)+c*a
   assert {e:x for e,x in p.items() if x}=={(0,)*k:Q(1)},(m,n,am,bm,i)
   counts[m+n]=counts.get(m+n,0)+1
 assert not rec
 return counts
if __name__=='__main__':
 p=json.load(open(sys.argv[1]));c=[json.loads(line) for line in open(sys.argv[2]) if line.strip()]
 print("VERIFIED EXACT IDENTITIES:",verified(p,c))
