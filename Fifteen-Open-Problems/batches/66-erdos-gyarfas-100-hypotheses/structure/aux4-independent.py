
from collections import defaultdict
from itertools import combinations
import json,sys

def labels(A):
 d=tuple(sorted(x.bit_count() for x in A))
 def h(i):
  return (A[i].bit_count(),tuple(sorted(A[j].bit_count() for j in range(len(A)) if A[i]>>j&1)))
 return (d,tuple(sorted(h(i) for i in range(len(A)))))

def iso(A,B):
 n=len(A)
 def local(H,u):return (H[u].bit_count(),tuple(sorted(H[v].bit_count() for v in range(n) if H[u]>>v&1)))
 C=[local(A,v) for v in range(n)];D=[local(B,v) for v in range(n)]
 M=[-1]*n
 def solve(U,used):
  if not U:return True
  w=None; dom=None
  for x in U:
   opts=[y for y in range(n) if not used>>y&1 and C[x]==D[y] and all(((A[x]>>i)&1)==((B[y]>>j)&1) for i,j in enumerate(M) if j>=0)]
   if not opts:return False
   if dom is None or len(opts)<len(dom):w,dom=x,opts
  for y in dom:
   M[w]=y
   if solve(U-{w},used|1<<y):return True
  M[w]=-1
  return False
 return solve(set(range(n)),0)

def path(A,a,b,k):
 if not k:return a==b
 def dfs(a,V,k):
  if k==1:return bool(A[a]>>b&1)
  avail=A[a]&~V
  while avail:
   s=avail&-avail;avail^=s
   if dfs(s.bit_length()-1,V|s,k-1):return True
  return False
 return dfs(a,(1<<a)|(1<<b),k)

def run(maxdef,last):
 F=[((2,1),0)]+([((0,0),1)] if maxdef>=1 else [])
 tab=[]
 for n in range(2,last+1):
  tab.append([n,len(F),[sum(d==i for _,d in F) for i in range(maxdef+1)]])
  if not F:break
  Dict=defaultdict(list)
  for A,d in F:
   for z in range(max(0,d+2-maxdef),3):
    for W in combinations(range(n),z):
     if any(A[x].bit_count() >= 4 for x in W):continue
     if z==2 and (path(A,*W,2) or (n>=7 and path(A,*W,6)) or (n>=15 and path(A,*W,14))):continue
     B=list(A)
     for x in W:B[x]|=1<<n
     B=tuple(B+[sum(1<<j for j in W)])
     f=labels(B)
     if not any(iso(B,X) for X,_ in Dict[f]):Dict[f].append((B,d+2-z))
  F=[u for group in Dict.values() for u in group]
 return tab
if __name__=="__main__":
 print(json.dumps(run(int(sys.argv[1]),int(sys.argv[2]))))

