#!/usr/bin/env python3
"""Exact shifted-prime certificate. Python 3.10+ standard library."""
from collections import defaultdict, Counter
from fractions import Fraction as Q
from functools import lru_cache
from itertools import product
from math import gcd,lcm,isqrt
import json,sys,time

def sift(P):
    prime=bytearray(b'\x01')*(P+1);prime[:2]=b'\0\0'
    for k in range(2,isqrt(P)+1):
        if prime[k]:prime[k*k:P+1:k]=b'\0'*((P-k*k)//k+1)
    ps=[j for j in range(2,P+1) if prime[j]]
    records={}
    for p in ps[2:]:
        r=p-1; f={}
        for q in ps:
            if q*q>r:break
            if r%q:continue
            k=0
            while r%q==0:r//=q;k+=1
            f[q]=k
        if r>1:f[r]=1
        records[p-1]=f
    original=len(records); removed=[]
    while True:
        hist=defaultdict(Counter)
        for f in records.values():
            for q,v in f.items():hist[q][v]+=1
        bad={}
        for q,c in hist.items():
            for k in range(1,max(c)+1):
                N=max(c)-k+1; scale=q**N
                if sum(t*q**(N-(v-k+1)) for v,t in c.items() if v>=k)<scale:
                    bad[q]=k;break
        if not bad:return records,original,removed
        old=len(records)
        records={d:f for d,f in records.items() if not any(f.get(q,0)>=k for q,k in bad.items())}
        removed.append(old-len(records))

def parameters(q):
    return {2:Q(0),3:Q(0),5:Q(9,20),7:Q(7,20),11:Q(12,25),13:Q(1,2)}.get(q,Q(1,2) if q<53 else Q(3,4))

def profiles(pool,delta):
    groups=defaultdict(list)
    for d,f in pool.items(): groups[max(f)].append(f)
    E=max(f.get(2,0) for f in pool.values()); F=max(f.get(3,0) for f in pool.values())
    assert all(0<=delta(q)<=Q(q-1,q) for q in groups)
    cells=tuple(product(range(1,E+1),range(F+1))); T={x:Q(0) for x in cells}
    for q,fs in groups.items():
        if q<=3:continue
        L=lcm(delta(q).denominator,q**max(f[q] for f in fs)); cutoff=int(L*delta(q))
        weights=[L//q**f[q] for f in fs]
        weight_bits={}
        for i,w in enumerate(weights):weight_bits[w]=weight_bits.get(w,0)|(1<<i)
        bits=lambda q,t: sum(1<<i for i,f in enumerate(fs) if f.get(q,0)<=t)
        primes=sorted({r for f in fs for r in f if 3<r<q},key=lambda p:-sum(w for f,w in zip(fs,weights) if p in f))
        law=[]; common=1
        for r in primes:
            k=max(f.get(r,0) for f in fs)
            dnum,dden=delta(r).as_integer_ratio()
            scale=(dden-dnum)*r**k
            nums=[scale]+[dden*r**(k-j) for j in range(1,k+1)]+[0]
            assert nums==sorted(nums,reverse=True)
            law.append([(bits(r,j),nums[j]-nums[j+1]) for j in range(k+1) if nums[j]!=nums[j+1]])
            common*=scale
        @lru_cache(maxsize=400000)
        def integrate(i,mask):
            A=sum(w*(mask&M).bit_count() for w,M in weight_bits.items())-cutoff
            if A<=0:return 0
            if i>=len(law):return A
            return sum(c*integrate(i+1,mask&M) for M,c in law[i])
        norm=Q(1,L*common)/(1-delta(q))
        c2=[bits(2,a) for a in range(E+1)];c3=[bits(3,b) for b in range(F+1)]
        for a,b in cells:T[a,b]+=norm*integrate(0,c2[a]&c3[b])
        integrate.cache_clear()
    return T,E,F,sorted(d for d,f in pool.items() if max(f)<=3),len(groups)-2

def make_oracle(T,E,F,smooth,mode):
    A=2**E; B=3**F
    scale=lcm(A*B,*(d*A*B for d in smooth),*(z.denominator*A*B for z in T.values()))
    units={k:int(z*scale/(A*B)) for k,z in T.items()}
    coords=lambda p,H: [sum(1 for j in range(1,H+1) if i*p**j<=p**H) for i in range(1,p**H+1)]

    @lru_cache(None)
    def shapes(g):
        u=(g&-g);v=g//u;assert A%u==0 and B%v==0
        # exact integral of T in one band, before final summing the other axis
        rows=[[sum(c*units[a,b] for a,c in ranks_in_band(A,2,E,i,u).items())
               for b in range(F+1)] for i in range(u//2)]
        cols=[[sum(c*units[a,b] for b,c in ranks_in_band(B,3,F,j,v).items())
               for a in range(1,E+1)] for j in range(v)]
        return u,v,rows,cols
    @lru_cache(maxsize=None)
    def bins(g,h):
        return tuple(sum(1<<r for r in range(i,g,h)) for i in range(h))
    @lru_cache(maxsize=120000)
    def tails3(v,m0,m1):
        tail=[]
        for e in range(F+1):
            d=3**e
            if d<=v:
                z=max(max((m0&b).bit_count(),(m1&b).bit_count()) for b in bins(v,d))*B//v
            else:z=B//d if m0|m1 else 0
            tail.append(z)
        return tail+[0]
    @lru_cache(maxsize=120000)
    def tails2(u,m):
        tail=[]
        for e in range(1,E+1):
            d=2**e
            if d<=u:z=max((m&b).bit_count() for b in bins(u,d))*A//u
            else:z=A//d if m else 0
            tail.append(z)
        return tail+[0]
    def margin(g,U,K):
        u,v,rows,cols=shapes(g)
        loss=0
        old=False
        if mode in ('3','both','old'):
            W=[[(U&p&c).bit_count() for c in bins(g,v)] for p in bins(g,2)]
            for i,rb in enumerate(rows,1):
                m=[sum(1<<j for j,r in enumerate(a) if r>=i) for a in W]
                if not any(m):break
                if mode=='old':
                    w=max(x.bit_count() for x in m)*B//v
                    tail=[min(w,B//3**e) for e in range(F+1)]+[0]
                else:tail=tails3(v,*m)
                loss+=sum(c*(tail[e]-tail[e+1]) for e,c in enumerate(rb))
        if mode in ('2','both'):
            W=[(U&x).bit_count() for x in bins(g,u)]; alt=0
            for j,cb in enumerate(cols,1):
                m=sum(1<<i for i,r in enumerate(W) if r>=j)
                if not m:break
                tail=tails2(u,m)
                alt+=sum(c*(tail[e]-tail[e+1]) for e,c in enumerate(cb))
            loss=alt if mode=='2' else min(loss,alt)
        mass=U.bit_count()*(scale//g)
        for d in smooth:
            if d in K:continue
            h=gcd(g,d); assert scale%(g*d)==0
            mass-=h*(scale//(g*d))*max((U&c).bit_count() for c in bins(g,h))
        return mass-loss
    return margin,bins,scale

def certify(P,head,remainder,mode,limit=90000,delta=parameters,initial=None):
    pool,ni,removed=sift(P)
    assert set(head).issubset(pool)
    T,E,F,smooth,nq=profiles(pool,delta)
    test,bins,S=make_oracle(T,E,F,smooth,mode)
    M=1; ranges=[]
    for h in head:ranges.append(range(gcd(M,h)));M=lcm(M,h)
    if initial is None:
        U0=(1<<M)-1
        states=set()
        for aa in product(*ranges):
            U=U0
            for h,a in zip(head,aa):U &= ~bins(M,h)[a]
            states.add(canonical(U,M))
    else:
        states=initial
    fixed=tuple(head); log=[]; best=None; n=0
    for new in (*remainder,None):
        if len(states)>limit:break
        fail=set()
        for U in states:
            m=test(M,U,fixed)
            if m<=0:fail.add(U)
            else:best=m if best is None else min(best,m)
        n+=len(states)
        log.append([M,len(states),len(fail)])
        print(log[-1],file=sys.stderr,flush=True)
        if not fail:
            return dict(bound=P,initial=ni,surviving=len(pool),groups=nq,exponents=[E,F],elimination=removed,mode=mode,states=n,trace=log,min=str(Q(best,S)),head=head,extras=remainder,closed=True)
        if new is None or new not in pool:break
        fixed+=new,;N=lcm(M,new)
        states={sum(U<<(k*M) for k in range(N//M)) for U in fail}
        if len(states)*new>40*limit:break
        states={canonical(U&~r,N) for U in states for r in bins(N,new)};M=N
    return dict(bound=P,initial=ni,surviving=len(pool),mode=mode,states=n,trace=log,closed=False)

def canonical(U,g,reflect=True):
    if U==0:return U
    s=format(U,'0%db'%g)
    def cyc(t):
        vv=t+t
        l,h=0,g
        while h>l:
            k=(h+l+1)//2
            if '0'*k in vv:l=k
            else:h=k-1
        if not l:return t
        z='0'*l;c=vv.find(z);best=None
        while 0<=c<g:
            w=vv[c:c+g]
            if best is None or w<best:best=w
            c=vv.find(z,c+1)
        return best
    v=cyc(s)
    if reflect:v=min(v,cyc(s[::-1]))
    return int(v,2)

def ranks_in_band(N,p,E,i,q):
    lo=i*N//q; hi=(i+1)*N//q
    tails=[max(0,min(hi,N//p**e)-lo) for e in range(E+1)]+[0]
    return {e:tails[e]-tails[e+1] for e in range(E+1) if tails[e]!=tails[e+1]}

def potential_prime(n):
    if n<2:return False
    for p in (2,3,5,7,11,13,17,19,23,29,31):
        if n%p==0:return n==p
    m=n-1;s=0
    while m%2==0:m//=2;s+=1
    for p in (2,3,5,7,11,13,17):
        v=pow(p,m,n)
        if v==1 or v==n-1:continue
        for _ in range(1,s):
            v=v*v%n
            if v==n-1:break
        else:return False
    return True

def smooth_cutoff(rs,X,amin=0,bmax=None,predicate=None):
    f={}; R={}
    def rec(k,d):
        if k==len(rs):
            if d>=4 and f.get(2,0)>=1 and d+1>=amin and (bmax is None or f.get(2,0)<=bmax) and (predicate is None or predicate(d,f)) and potential_prime(d+1):R[d]=dict(f)
            return
        p=rs[k];j=0
        while d<=X:
            if j:f[p]=j
            rec(k+1,d);d*=p;j+=1
        f.pop(p,None)
    rec(0,1)
    return R

def smooth_tail(rs,X):
    @lru_cache(None)
    def rec(k,N):
        if not k:return Q(int(N<1))
        p=rs[k-1]; d=1; total=Q(0)
        while d<=N:
            total+=rec(k-1,N//d)/d;d*=p
        v=Q(1,d)
        for q in rs[:k]:v*=Q(q,q-1)
        return total+v
    return rec(len(rs),X//2)/2

def smooth_certificate(rs,X,mode,limit=90000,delta=parameters,amin=0,bmax=None,predicate=None):
    pool=smooth_cutoff(rs,X,amin,bmax,predicate)
    tail=smooth_tail(rs,X)
    for q in rs:tail/=1-delta(q)
    T,E,F,smooth,nq=profiles(pool,delta)
    test,bins,S=make_oracle(T,E,F,smooth,mode)
    minloss=(tail.numerator*S+tail.denominator-1)//tail.denominator
    head=(4,6,12,16,18)
    if not set(head).issubset(pool):return {'open':'head not supplied'}
    ext=(36,72,96,108,162,192)
    M=lcm(*head);rng=[];p=1
    for h in head:rng.append(range(gcd(p,h)));p=lcm(p,h)
    Uall=(1<<M)-1
    states={canonical(Uall&~(a|b|c|d|e),M) for a,b,c,d,e in product(*(bins(M,h)[:len(R)] for R,h in zip(rng,head)))}
    K=head;log=[];best=None
    for extra in (*ext,None):
        if len(states)>limit:break
        fail=set()
        for U in states:
            m=test(M,U,K)-minloss
            if m<=0:fail.add(U)
            else:best=m if best is None else min(best,m)
        log.append([M,len(states),len(fail)]);print(log[-1],file=sys.stderr,flush=True)
        if not fail:
            return dict(closed=True,max_prime_factor=max(rs),cutoff=X,tail_bound=str(tail),tail_float=float(tail),min=str(Q(best,S)),pool=len(pool),trace=log,exponents=[E,F],nq=nq)
        if extra is None:break
        if extra not in smooth:continue
        N=lcm(M,extra);C=bins(N,extra)
        states={sum(U<<(k*M) for k in range(N//M)) for U in fail}
        if len(states)*extra>40*limit:break
        states={canonical(U&~r,N) for U in states for r in C}
        M=N;K+=extra,
    return dict(closed=False,max_prime_factor=max(rs),cutoff=X,tail_bound=str(tail),tail_float=float(tail),pool=len(pool),trace=log,exponents=[E,F],nq=nq)


def main():
    H=(4,6,12,16,18)
    C=(36,72,96,108,162)
    cmd=sys.argv[1] if len(sys.argv)>1 else 'both'
    if cmd=='baseline':
        # No dihedral dedup here so historical counts can be compared.
        globals()['canonical']=lambda U,g:U
        r=certify(56000,H,(36,72,96,108),'old');assert r['closed'] and r['states']==42636
        print(json.dumps(r,sort_keys=True),flush=True);return
    if cmd in ('range','both'):
        v=int(sys.argv[2]) if len(sys.argv)>2 and cmd=='range' else 72000
        r=certify(v,H,C,'both');print(json.dumps(r,sort_keys=True),flush=True)
        if v==72000:assert r['closed'] and r['states']==33946
    if cmd in ('smooth','both'):
        X=int(sys.argv[2]) if len(sys.argv)>2 and cmd=='smooth' else 10**8
        q=int(sys.argv[3]) if len(sys.argv)>3 and cmd=='smooth' else 17
        rs=tuple(i for i in range(2,q+1) if all(i%d for d in range(2,isqrt(i)+1)))
        r=smooth_certificate(rs,X,'both');print(json.dumps(r,sort_keys=True),flush=True)
        if q==17 and X==10**8:assert r['closed'] and r['pool']==4863 and r['trace']==[[144,192,0]]
if __name__=='__main__':main()
