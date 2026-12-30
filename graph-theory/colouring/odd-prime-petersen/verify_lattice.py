import math,random
def egcd(a,b):
    if b==0:return a,1,0
    g,x,y=egcd(b,a%b);return g,y,x-(a//b)*y
def norm2(v):return v[0]**2+v[1]**2
def dot(v,w):return v[0]*w[0]+v[1]*w[1]
def det(v,w):return v[0]*w[1]-v[1]*w[0]
def rnd(p,q):
    if q<0:p,q=-p,-q
    return (2*p+q)//(2*q)
def reduce_basis(v,w):
    while True:
        if norm2(v)>norm2(w):v,w=w,v
        t=rnd(dot(v,w),norm2(v))
        if t==0 or abs(2*dot(v,w))==norm2(v):return v,w
        w=(w[0]-t*v[0],w[1]-t*v[1])
def candidate(n,v,w):
    d=det(v,w);j=rnd(n*(v[0]-v[1]),2*d)
    z2=(n-2*j*w[0],n-2*j*w[1]);D2=det(v,z2)
    assert abs(D2)==n*((v[0]-v[1])%2)
    i=rnd(z2[0],2*v[0]) if abs(v[0])>=abs(v[1]) else rnd(z2[1],2*v[1])
    a=(i*v[0]+j*w[0])%n;b=(i*v[1]+j*w[1])%n
    return a,b,abs(n-2*a)+abs(n-2*b)
def solve(n,j,k,full=False):
    d,u,_=egcd(j,n);g,s,t=egcd(d,k);assert g==1
    v,w=reduce_basis((d,(k*u)%n),(0,n//d));assert abs(det(v,w))==n
    a,b,T=candidate(n,v,w);mu=max(abs(v[0]),abs(v[1]));p=(v[0]-v[1])%2
    assert T*mu <= n*p+mu*(abs(v[0])+abs(v[1]))
    m=(s*u*a+t*b)%n;assert j*m%n==a and k*m%n==b
    assert (k*v[0]-j*v[1])%n==0
    if full:
        col=[int((m*i)%n >= (n+1)//2) for i in range(n)];col+=[1-x for x in col]
        edges=[(i,(i+j)%n) for i in range(n)]+[(n+i,n+(i+k)%n) for i in range(n)]+[(i,n+i) for i in range(n)]
        assert sum(col[x]==col[y] for x,y in edges)==T
        U={x for x,y in edges if col[x]==col[y]};deg=[0]*(2*n)
        for x,y in edges:
            if x not in U and y not in U:
                assert col[x]!=col[y];deg[x]+=1;deg[y]+=1
        A=[i for i in range(2*n) if i not in U and col[i]==0];B=[i for i in range(2*n) if i not in U and col[i]==1]
        if len(A)<len(B):A,B=B,A
        assert sum(max(0,deg[i]-1) for i in A)<=2*n
    return T,mu,p
small=edges=0
for n in range(3,83):
    for j in range(1,(n+1)//2):
        for k in range(1,(n+1)//2):
            if math.gcd(math.gcd(n,j),k)>1:continue
            solve(n,j,k,True);small+=1;edges+=3*n
assert (small,edges)==(37261,6941184)
R=random.Random(20261230)
for typ in ('GP','I'):
    for interval in ((10**6,10**8+1),(10**8+1,10**12),(10**50,10**100),(10**400,10**401)):
        hits=tries=0
        for _ in range(10000 if interval[0]<10**20 else 1000):
            n=R.randrange(*interval);j=1 if typ=='GP' else R.randrange(1,(n+1)//2);k=R.randrange(1,(n+1)//2)
            if math.gcd(math.gcd(n,j),k)>1:continue
            T,mu,p=solve(n,j,k);tries+=1
            M=103 if n<=10**8 else max(425,.46*math.log(4*n))
            if mu>=M or p==0:
                limit=.01 if n<=10**8 else min(.00238,2.2/math.log(4*n)-2/n)
                assert T/n<=limit*(1+1e-10)
                hits+=1
        print(typ,len(str(interval[0]))-1,tries,hits)
