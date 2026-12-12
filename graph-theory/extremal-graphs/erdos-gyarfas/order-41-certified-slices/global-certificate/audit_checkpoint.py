"""Audit graph-theoretic clauses, or embed them into a resumed base CNF."""
from hashlib import sha256
from pathlib import Path
import collections,json,sys
def vid(i,j,n):
 i,j=sorted((i,j))
 assert 0<=i<j<n
 return i*(2*n-i-1)//2+j-i
def valid_clauses(path,n,maxcycle=None):
 p=Path(path); C=set(); counts=collections.Counter(); mcap=maxcycle or 1<<(n.bit_length()-1)
 for src in ['cores','cycles']:
  f=p/f'{src}.tape'
  if not f.exists():continue
  # SIGTERM may leave one partial final text record; only use complete lines.
  data=f.read_bytes(); lines=data.split(b"\n")
  for line in lines[:-1]:
   if src=='cores':
    E=[tuple(map(int,e.split(b':'))) for e in line.split()]
    assert len(set(E))==len(E) and all(0<=i<j<n for i,j in E)
    D=collections.Counter(k for e in E for k in e)
    assert 4<=len(D)<=21 and min(D.values())>=2 and sum(d==2 for d in D.values())<=2
    counts[f"core_{len(D)}"]+=1
   else:
    V=list(map(int,line.split()))
    assert len(V) in (4,8,16,32,64) and len(V)<=mcap
    assert len(V)==len(set(V)) and all(0<=i<n for i in V)
    E=list(zip(V,V[1:]+V[:1]))
    counts[f"cycle_{len(V)}"]+=1
   C.add(tuple(sorted(-vid(i,j,n) for i,j in E)))
 return C,counts
def audit(path,n,write=False,maxcycle=None):
 p=Path(path); C,counts=valid_clauses(p,n,maxcycle)
 body=p/'global.cnf'; h=sha256(body.read_bytes()).hexdigest()
 print(json.dumps({"order":n,"base_sha256":h,"audited":sum(counts.values()),"unique":len(C),"by_type":dict(sorted(counts.items()))},sort_keys=True))
 if write:
  with body.open() as a,(p/'resumed.cnf').open('w') as b:
   words=a.readline().split(); assert words[:2]==['p','cnf']
   print(*words[:3],int(words[3])+len(C),file=b)
   for line in a:b.write(line)
   for row in sorted(C):print(*row,0,file=b)
if __name__=="__main__":audit(sys.argv[1],int(sys.argv[2]),"--emit-resume" in sys.argv)
