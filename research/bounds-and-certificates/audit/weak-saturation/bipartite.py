from itertools import combinations
import sys
r=int(sys.argv[1]) if len(sys.argv)>1 else 32
assert 0<=r<=33
n=104+r;t=100
P=set(combinations(range(104),2))
P-={(a,a+1) for a in range(99)}|{(a,102) for a in range(100)}|{(100,101),(100,103),(101,103),(102,103),(99,103)}
for i in range(r):
 a=3*i; P.remove((a,a+2));P.update([(a,104+i),(a+1,104+i)])
A=[0]*n
for a,b in P:A[a]|=1<<b;A[b]|=1<<a
T=list(combinations(range(n),3));ct=len(P)
assert all((A[a]&A[b]&A[c]).bit_count()<t for a,b,c in T)
while True:
 old=ct
 for a,b,c in T:
  x=A[a]&A[b]; z=x&A[c]
  if z.bit_count()<t-1:continue
  q=(x|(A[a]&A[c])|(A[b]&A[c]))&~(z|(1<<a)|(1<<b)|(1<<c))
  while q:
   v=q&-q;q-=v;j=v.bit_length()-1
   missing=[k for k in (a,b,c) if not A[k]&v]
   assert len(missing)==1
   k=missing[0];A[k]|=v;A[j]|=1<<k;ct+=1
 if old==ct:break
assert ct==n*(n-1)//2, (n,len(P),ct)
print('vertices',n,'seed',len(P),'final',ct,'steps',ct-len(P),'seed extended to 153:',len(P)+2*(153-n))
