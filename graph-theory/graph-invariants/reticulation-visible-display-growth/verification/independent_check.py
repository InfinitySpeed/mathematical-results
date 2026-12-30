"""Independent exact arithmetic checker for the supporting inequalities."""
from fractions import Fraction as Q
from math import comb, lcm

def prod(terms):
    den=lcm(*(Q(e).denominator for _,e in terms))
    out=Q(1)
    for x,e in terms:
        out*=Q(x)**int(Q(e)*den)
    return out

def le(left,right=()):
    return prod([*left,*[(x,-e) for x,e in right]]) <= 1

def add(*factors):
    return [t for factor in factors for t in factor]

def scale(terms,s):
    return [(x,e*s) for x,e in terms]

def rat(q): return [(Q(q),Q(1))]
def g(k): return (Q(1),Q(3,2))[k] if k<2 else Q(2)
def mu(a): return Q(2)-Q(a+1,2**a)

def loss(a,b,s):
    r,t=a-1-s,b-1-s
    assert min(r,t)>=0
    weights=[]
    if s==0:
        weights=[lambda i,j: Q(2)**((i==0)+(j==0))]
    elif s==1:
        if r==0 or t==0:
            weights=[lambda i,j: 2 if i+j==0 else 1]
        else:
            for u,v in [(1,2),(1,1),(2,1)]:
                weights.append(lambda i,j,u=u,v=v: 2*min(u,v) if i==j==0 else u if i==0 else v if j==0 else min(u,v))
    elif s==2:
        weights=[lambda i,j: 1]
    else: raise ValueError(s)
    vals=[]
    for weight in weights:
        num=den=Q(0)
        for i in range(r+1):
            for j in range(t+1):
                for k in range(s+1):
                    q=comb(r,i)*comb(t,j)*comb(s,k)*weight(i,j)
                    if i+k==j+s-k==1: num+=q
                    den+=4*q*g(i+k)*g(j+s-k)
        vals.append(num/den)
    return min(vals)

# Numerical finite table exactly reconstructed independently.
table={}
for a in range(2,7):
    for b in range(a,7):
        for s in range(min(2,a-1)+1):
            if a==b==2 and s==1: continue
            table[a,b,s]=loss(a,b,s)
for key in [(3,3),(3,4),(3,5),(4,4),(4,5),(2,2),(2,3),(2,4),(2,5),(3,6),(5,5)]:
    print(key,[str(table[k]) for k in sorted(table) if k[:2]==key])

C4=[(44,Q(1,4))]; C5=[(104,Q(1,5))]; gamma=[(18,Q(1,3))]
theta4=[(Q(704,729),Q(1,4))]
theta5=[(Q(832,841),Q(1,5))]
rho45=[(Q(256,261),1)]
phi=[(Q(143,144),Q(1,2))]
lam=scale(add(C4,scale(C5,-1)),10)
profiles=[
  ({3:rat(Q(491,500)),4:theta4,5:rat(1)},False),
  ({2:[(Q(24,25),Q(1,2))],3:[(Q(104,105),2)],4:theta4,5:rat(Q(501,500))},False),
  ({3:rat(Q(123,125)),4:theta4,5:theta5,6:rat(Q(1009,1000))},True),
  ({3:[(Q(104,105),2)],4:theta4,5:rat(1)},False)
]
count=0
for th,low in profiles:
    for a in th:
        for b in th:
            if b<a: continue
            target=scale(add(th[a],th[b]),Q(1,2))
            if a==b==2:
                assert le(rat(Q(24,25)),scale(target,2)); count+=1
            if a==b==4:
                assert le(rat(Q(704,729)),scale(target,4)); count+=1
            if (a,b)==(4,5) and not low:
                assert le(rho45,scale(target,4)); count+=1
            if a==b==5 and low:
                assert le(rat(Q(832,841)),scale(target,4))
                assert le(rat(Q(832,841)),scale(target,5)); count+=2
            # Nonnegative decoupling gain alone suffices when target >= 1.
            if le(rat(1),target): continue
            if low and (a,b)==(4,5):
                p=Q(1)
                for s in range(3):
                    p*=1-table[a,b,s]
                    assert le(rat(p),scale(target,s+1));count+=1
            else:
                for s in range(min(2,a-1)+1):
                    if (a,b,s)==(2,2,1): continue
                    assert le(rat(1-table[a,b,s]),target),(a,b,s)
                    count+=1
    if low:
        for a in th:
            loss_unary=Q(a-1,24*(2**a-Q(a-1,2)))
            assert le(rat(1-loss_unary),add(phi,scale(th[a],Q(1,2))));count+=1
print("independent exact coupling comparisons:",count)

# Local support inequalities, including explicit finite checks and tail tests.
def fr(a,b,j):
    total=0
    rep={1:1,2:1,3:3,4:14,5:30,6:63}
    def trees(n):
        out=1
        for x in range(3,2*n-2,2): out*=x
        return out
    for s in range(a+1):
        cap=min(2**j,trees(b+s))
        if s==0 and b==j and b in rep:cap=min(cap,rep[b])
        total+=comb(a,s)*cap
    return Q(total,2**a)
def bmean(a,b,j):
    p=mu(a) if b==1 else {2:{0:1,1:2,2:Q(11,4),3:Q(13,4)},3:{0:3,1:Q(11,2)}}.get(b,{}).get(a,2**b)
    return min(p,2**j)

count=0
for profile in (1,2):
    th=profiles[profile][0]; minth=th[min(th)]
    B=[(6,Q(1,2))] if profile==1 else C5
    L=rat(Q(5,6)) if profile==1 else lam
    rho=Q(2) if profile==1 else Q(7,5)
    for a in range(41):
        for b in range(1,20):
            if a+b<2:continue
            for j in range(b+1):
                w=Q(a,2)+b-1
                rv=Q(a,2)+j
                right=add(scale(B,w),scale(L,rv-rho*w))
                if b==1 and j==1 and a in th:
                    left=add([(2,Q(a,2))],rat(mu(a)),scale(th[a],Q(a,2)))
                else:
                    left=add([(2,Q(a,2))],scale(minth,-Q(a,2)),rat(bmean(a,b,j) if profile==1 else fr(a,b,j)))
                assert le(left,right),(profile,a,b,j)
                count+=1
    # tail comparison at cutoff, geometric ratio <1.
    cutoff=Q(5,2) if profile==1 else Q(7,2)
    if profile==1:
        ratio=rat(Q(25,36))
    else:
        ratio=add(rat(2),scale(L,Q(2,5)),scale(minth,-1),scale(B,-1))
    assert le(ratio,rat(1))
    assert le(add(rat(2),scale(L,-1),scale(ratio,cutoff)))
print("independent exact local support checks:",count)
