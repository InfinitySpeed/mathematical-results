from math import comb
from collections import Counter
def partitions(lb,k):
    if not k:
        yield ()
    else:
        for x in range(lb,k+1):
            for a in partitions(x,k-x):
                yield (x,)+a
def eg(a):
    s=[0]
    for v in a:s.append(s[-1]+v)
    n=len(a)
    for k in range(1,n+1):
        if s[k]>k*(k-1)+sum(min(k,x) for x in a[k:]):return False
    return True
def seq(n):
    def go(lo,t,a):
        if len(a)==n:
            if not t:yield a
            return
        k=n-len(a)
        for x in range(lo,min(n-1,t//k)+1):
            if t-x<0:break
            if (k-1)*(n-1)<t-x:continue
            yield from go(x,t-x,a+(x,))
    for t in range(2*(n-1),n*(n-1)+1,2):yield from go(1,t,())
for n in (12,13,14):
    C=Counter(); high=0;high_delta=0
    for a0 in seq(n):
        a=a0[::-1]
        if not eg(a):continue
        C['graphical connected degree sequences']+=1
        u=a.count(n-1)
        if u: C['universal (proved impossible)']+=1;continue
        if n*(5**(n-1-a[-1])+(-1)**(a[-1]+1)*3**(n-1-a[-1]))<2*3**n:C['minimum-degree criterion only']+=1;continue
        b=[n-1-x for x in a]
        U=sum((5**y+(-1)**(n+y)*3**y) for y in b)
        if U<2*3**n:C['degree-profile criterion only']+=1;continue
        W=sum(min(comb(n,k),sum(comb(d,k) for d in b))*4**k for k in range(n%2,max(b)+1,2))
        if W<3**n:C['clipped coefficient criterion only']+=1;continue
        C['not ruled out by these tests']+=1
        high=max(high,sum(a)//2);high_delta=max(high_delta,a[-1])
    print(n,dict(C),'edge max remaining',high,'largest min deg remaining',high_delta,flush=True)
