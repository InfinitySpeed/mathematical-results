import sys,json,re,subprocess,zlib,base64,os
from itertools import combinations
def cnf(d,sym):
 n=3*(1<<d); vs={}; cs=[]
 def b(x,y):
  pair=tuple(sorted((x,y)));v=vs.setdefault(pair,len(vs)+1);return v if x<y else -v
 for i,j,k in combinations(range(n),3):
  a,c,e=b(i,j),b(j,k),b(i,k);cs.extend([[-a,-c,e],[a,c,-e]])
 for i in range(1<<d):
  for k in range(2):cs.append([b(3*i+k,3*i+k+1)])
 for i in range(1,n):cs.append([b(0,i)])
 if sym:
  for i,j in zip([1<<k for k in range(d-1)],[1<<k for k in range(1,d)]):cs.append([b(3*i,3*j)])
 for i,j in combinations(range(1<<d),2):
  def alt(i,j):
   seq=[3*a+k for k in range(3) for a in (i,j)];return [b(x,y) for x,y in zip(seq,seq[1:])]
  A,B=alt(i,j),alt(j,i)
  if (i^j).bit_count()==1:
   cs.extend([[-A[0],x] for x in A[1:]]+[[-B[0],x] for x in B[1:]])
  else:cs.extend([[-x for x in A],[-x for x in B]])
 return len(vs),cs
if __name__=='__main__':
 n,cs=cnf(4,True)
 print(json.dumps([n,cs]))
 with open(sys.argv[1]) as f: print(zlib.decompress(base64.b64decode(f.read())).decode())
