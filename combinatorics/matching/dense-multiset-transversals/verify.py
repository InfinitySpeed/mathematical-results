"""Exact finite replays. Default: n<=8; --full: n<=12, full rank and sharpness blocks."""
from itertools import combinations, combinations_with_replacement
from math import gcd
from functools import lru_cache
import argparse

def rank_check(n,m,s,a,h):
    assert 0<=a<=n-m and 2*a+3*h<=2*s-n and h>=1
    b=a+h; J=n-s+h+1; d=m-s
    I=list(range(m+1)); P=[0]+[t+b for t in range(1,m-b+1)]+[0]*b
    for v in range(b):
        t=J-b+v; tp=J+d+v
        I[t],I[tp]=I[tp],I[t]; P[t]=v+1
    for v in range(b):
        t=m-b+1+v; I[t]=t; P[t]=J+b-1-v
    assert sorted(I[1:])==sorted(P[1:])==list(range(1,m+1))
    for t in range(1,m+1):
        i,j,l=I[t],P[t],n-a-t+1
        assert max(i-d+j,i-d+l,j+l)>=n+h+1

def exact_pair(n,X,Y):
    @lru_cache(None)
    def dfs(i,ym,zm):
        if i==len(X): return True
        q=ym
        while q:
            b=q&-q; q-=b; y=b.bit_length()-1; z=1<<((X[i]+y)%n)
            if not zm&z and dfs(i+1,ym^b,zm|z): return True
        return False
    return dfs(0,sum(1<<y for y in Y),0)

def affine_min(n,X):
    return min(tuple(sorted((u*x+t)%n for x in X))
               for u in range(1,n) if gcd(u,n)==1 for t in range(n))
def translation_min(n,Y):
    return min(sum(1<<((y+t)%n) for y in Y) for t in range(n))

def finite(N):
    tested=0
    for n in range(4,N+1):
        for k in range(n//2+1,n):
            Ys=[Y for Y in combinations(range(n),k)
                if sum(1<<y for y in Y)==translation_min(n,Y)]
            for X in combinations_with_replacement(range(n),k):
                if len(set(X))<=n//2 or X!=affine_min(n,X): continue
                for Y in Ys:
                    assert exact_pair(n,X,Y),(n,X,Y)
                    tested+=1
    print("exact finite pair cases:",tested)

def ranks(N):
    tested=triples=0
    for n in range(3,N+1):
        for m in range(n//2+1,n):
            for s in range(n//2+1,m+1):
                for a in range(n-m+1):
                    for h in range(1,(2*s-n-2*a)//3+1):
                        rank_check(n,m,s,a,h)
                        tested+=1; triples+=m
    print("rank parameter tuples:",tested,"inequalities:",triples)

def sharpness(N):
    tested=0
    for n in range(4,N+1,2):
        h=n//2; E=list(range(0,n,2));O=list(range(1,n,2))
        for s in range(h,n):
            for m in range(s+1,n):
                if s+m>3*h-2: continue
                X=E+O[:s-h]+[0]*(m-s)
                Y=E+O[:m-h]; Z=O+E[:m-h]
                q=(sum(X)+sum(Y)-sum(Z))%n
                if q%2:
                    Y[0]=O[m-h]
                    q=(sum(X)+sum(Y)-sum(Z))%n
                X[-1]=(X[-1]-q)%n
                weight=sum(x%2 for x in X)+sum(y%2 for y in Y)+sum(1-z%2 for z in Z)
                assert len(set(X))==s and len(set(Y))==len(set(Z))==m
                assert (sum(X)+sum(Y)-sum(Z))%n==0 and weight<m
                if n<=20:
                    Zs=set(Z)
                    for x in X:
                        for y in Y:
                            z=(x+y)%n
                            if z in Zs: assert x%2+y%2+1-z%2>=1
                tested+=1
    print("exact obstruction constructions:",tested)

if __name__=="__main__":
    p=argparse.ArgumentParser()
    p.add_argument("--full",action="store_true")
    args=p.parse_args()
    ranks(55 if args.full else 35)
    sharpness(200 if args.full else 50)
    finite(12 if args.full else 8)

