from itertools import permutations, product, combinations
R=list(permutations(range(5),2))
F={ab:5**ab[0]-5**ab[1] for ab in R}
D={v:k for k,v in F.items()}
def square(b):
 for t in D:
  for v in b:
   t-=F[v]
   if t not in D:break
  else:
   if not sum(F[v] for v in b):return True
 return False
def signature(k,es):
 ad=[[] for i in range(k)]
 for j,(a,b) in enumerate(es):
  ad[a].append(j+1);ad[b].append(-j-1)
 ports=[]
 for i in range(k):
  while len(ad[i])<3:
   ports.append(i);ad[i].append(len(es)+len(ports))
 n=len(es)
 assert len(ports)==6
 T=[(a,b,D[-F[a]-F[b]]) for a in R for b in R if -F[a]-F[b] in D]
 W=[None]*(n+6); out=set()
 def gen(ix):
  if ix==k:
   out.add(tuple(W[n:]));return
  for t in (T if ix else [((0,1),(1,2),(2,0)),((0,1),(2,0),(1,2))]):
   change=[]
   for e,(a,b) in zip(ad[ix],t):
    q=abs(e)-1; v=(a,b) if e>0 else (b,a)
    if W[q] is None:W[q]=v;change.append(q)
    elif W[q]!=v:break
   else:gen(ix+1)
   for q in change:W[q]=None
 gen(0)
 return out,ports
def canonical(v):
 d={}
 return tuple(tuple(d.setdefault(a,len(d)) for a in r) for r in v)
def main():
 valid3={}
 for t in product(R,repeat=3):
  z=-sum(F[x] for x in t)
  if z in D and square(t+(D[z],)):valid3.setdefault(z,[]).append(t)
 good={canonical(a+b) for z,v in valid3.items() for a in v for b in valid3[-z]}
 gs=[('star',4,[(0,1),(0,2),(0,3)]),('path',4,[(0,1),(1,2),(2,3)])]
 for c in range(3,7):
  if c==6:gs.append(('6cycle',6,[(0,1),(1,2),(2,3),(3,4),(4,5),(5,0)]));continue
  # all connected unicyclic simple 6-vertex degree <=3 graphs; labelled generation small.
  base=[(i,(i+1)%c) for i in range(c)]
  for comb in combinations((e for e in combinations(range(6),2) if e[1]>=c),6-c):
   es=base+list(comb)
   if any(sum(i in a for a in es)>3 for i in range(6)):continue
   reach={0}
   for _ in range(6):
    for a,b in es:
     if a in reach or b in reach:reach.update((a,b))
   if len(reach)==6:gs.append((str(es),6,es))
 totals=[0,0,0]
 for label,k,es in gs:
  sig,ports=signature(k,es)
  sig={canonical(t) for t in sig}
  totals[0]+=1
  for p in permutations(range(6)):
   totals[1]+=1
   if len(sig)>len(good):
    continue
   if all(canonical(tuple(t[i] for i in p)) in good for t in sig):
    totals[2]+=1;print("FOUND",label,p,ports,len(sig),flush=True)
 print(totals, len(good),flush=True)
if __name__=='__main__':main()
