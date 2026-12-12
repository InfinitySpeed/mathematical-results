"""Re-validate symmetry clauses for row-lex minima with a fixed color partition."""
from pathlib import Path
import itertools,json,sys
from audit_checkpoint import vid
def clauses(p,n,parts):
 f=Path(p)
 if not f.exists():return set(),0
 assert sum(parts)==n
 col=[j for j,k in enumerate(parts) for _ in range(k)]
 positions=list(itertools.combinations(range(n),2))
 sn=n*(n-1)//2
 ans=set(); total=0
 for line in f.read_bytes().split(b'\n')[:-1]:
  j=line.strip()
  if not j.startswith(b'[['):continue
  if j.endswith(b','):j=j[:-1]
  if j.endswith(b' ]'):j=j[:-2]
  C,perm=json.loads(j)
  assert sorted(perm)==list(range(n)) and all(col[i]==col[perm[i]] for i in range(n))
  P=list(range(sn+1));V=[None]*(sn+1)
  def root(x):
   while P[x]!=x:P[x]=P[P[x]];x=P[x]
   return x
  lit={}
  for sign,u,v in C:
   assert sign in (-1,1)
   t=vid(u,v,n)
   assert t not in lit or lit[t]==sign
   lit[t]=sign;V[t]=int(sign==-1)
  bad=False
  for u,v in positions:
   x,y=root(vid(u,v,n)),root(vid(perm[u],perm[v],n))
   if x==y:continue
   a,b=V[x],V[y]
   # Prior equality is imposed by the union-find. If the current original
   # pair can be false and its image true, there is a smaller completion.
   if a!=1 and b!=0:
    raise ValueError(f'not a valid lex clause: {C} / {perm} at {(u,v)}')
   if a is not None and b is not None and a!=b:
    assert (a,b)==(1,0);bad=True;break
   P[y]=x;V[x]=a if a is not None else b
  assert bad,("lex equality still possible",C,perm)
  ans.add(tuple(sorted(sign*t for t,sign in lit.items())));total+=1
 return ans,total
if __name__=="__main__":
 P=Path(sys.argv[1]);n=int(sys.argv[2]);parts=[1,1,1,2,1,1,n-7]
 S,k=clauses(P/'sym.json',n,parts)
 print(f"audited {k} symmetry clauses; unique {len(S)}")
 if '--emit-resume' in sys.argv:
  from audit_checkpoint import valid_clauses
  C,ct=valid_clauses(P,n)
  Q=S|C
  with (P/'global.cnf').open() as a,(P/'all-audited.cnf').open('w') as b:
   words=a.readline().split();assert words[:2]==['p','cnf']
   print(*words[:3],int(words[3])+len(Q),file=b)
   for line in a:b.write(line)
   for row in sorted(Q):print(*row,0,file=b)
