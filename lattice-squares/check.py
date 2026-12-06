from itertools import combinations
from functools import cmp_to_key
from math import gcd,isqrt
from collections import defaultdict
N=200
R=isqrt(N//3)+2
P=[(x,y,x*x+y*y) for x in range(-R,R+2) for y in range(-R,R+2)]
C=set()
for (a,b,f),(u,v,g),(w,z,h) in combinations(P,3):
    A,B,E=u-a,v-b,g-f
    D,F,H=w-a,z-b,h-f
    d=2*(A*F-B*D)
    if not d:continue
    x,y=E*F-B*H,A*H-E*D
    if d<0:x,y,d=-x,-y,-d
    if not 0<=y<=x or 2*x>d:continue
    v=gcd(gcd(x,y),d);x//=v;y//=v;d//=v
    s=(a*d-x)**2+(b*d-y)**2
    if s<=R*R*d*d:C.add((x,y,d,s))
M=defaultdict(int)
def count(Q):
    out=0
    for (a,b),(c,d) in combinations(Q,2):
        u,v,w,t=a+c+b-d,-a+c+b+d,a+c-b+d,a-c+b+d
        if not (u|v|w|t)&1 and (u//2,v//2) in Q and (w//2,t//2) in Q:out+=1
    assert out%2==0
    return out//2
for x,y,d,s in sorted(C):
    G,B=set(),[]
    for a,b,_ in P:
        p=(a*d-x)**2+(b*d-y)**2
        if p<s:G.add((a,b))
        if p==s:B.append((a,b))
    m,k=len(G),len(B)
    if m>N:continue
    def ck(a,b):
        u,v,p,q=d*a[0]-x,d*a[1]-y,d*b[0]-x,d*b[1]-y
        ra=int(v<0 or v==0 and u<0);rb=int(q<0 or q==0 and p<0)
        if ra!=rb:return ra-rb
        return (v*p>u*q)-(v*p<u*q)
    B.sort(key=cmp_to_key(ck))
    for j in range(0,min(N-m,k)+1):
        for i in range(k if 0<j<k else 1):
            Q=G.union((B+B)[i:i+j])
            M[m+j]=max(M[m+j],count(Q))
print('Circumcircles:',len(C))
with open('b348469_ours.txt','w') as f:
    for x in range(1,N+1): print(x,M[x],file=f)
