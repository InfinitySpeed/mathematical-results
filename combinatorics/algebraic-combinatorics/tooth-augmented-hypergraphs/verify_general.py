"""Finite exact arithmetic checks of generalized matching representation,
strict log-concavity and the rational inequality threshold. Independent set
enumeration is via distinguished-edge choices, then via vertex DP on a graph.
Not a replacement for the analytic proof.
"""
from functools import lru_cache
from fractions import Fraction
import random

def add(A,B):
    C=[Fraction(0)]*max(len(A),len(B))
    for j,x in enumerate(A): C[j]+=x
    for j,x in enumerate(B): C[j]+=x
    while len(C)>1 and not C[-1]: C.pop()
    return C

def mul(A,B):
    C=[Fraction(0)]*(len(A)+len(B)-1)
    for i,x in enumerate(A):
        for j,y in enumerate(B): C[i+j]+=x*y
    while len(C)>1 and not C[-1]: C.pop()
    return C

def matching_poly(n,E,a,b):
    ans=[Fraction(0)]
    for mask in range(1<<len(E)):
        used=set();f=[Fraction(1)]
        for j,(u,v) in enumerate(E):
            if mask>>j&1:
                if u in used or v in used: break
                used|={u,v};f=[Fraction(0)]+f
            else: f=mul(f,[1,a[j]])
        else:
            for v in range(n):
                if v not in used: f=mul(f,[1,b[v]])
            ans=add(ans,f)
    return ans

def conflict_graph_poly(n,E,a,b):
    q=len(E);weights=[Fraction(1)]*q+list(a)+list(b)
    adj=[0]*len(weights)
    def clique(S):
        for i in S:
            for j in S:
                if i!=j:adj[i]|=1<<j
    for v in range(n):
        clique([j for j,(x,y) in enumerate(E) if v in (x,y)]+[2*q+v])
    for j in range(q):clique([j,q+j])
    @lru_cache(None)
    def solve(mask):
        if not mask:return [Fraction(1)]
        i=max((j for j in range(len(adj)) if mask>>j&1),key=lambda j:(mask&adj[j]).bit_count())
        without=mask^(1<<i)
        return add(solve(without),mul([0,weights[i]],solve(without&~adj[i])))
    return solve((1<<len(weights))-1)

def main():
    rng=random.Random(8221);total=eq=lc=0;worst=1000
    # exhaustive all labeled hosts to 4 vertices, multiple rational weights
    cases=[]
    for n in range(1,5):
        allE=[(i,j) for i in range(n) for j in range(i+1,n)]
        for mask in range(1<<len(allE)):
            E=[e for j,e in enumerate(allE) if mask>>j&1];cases.append((n,E))
    # additional random connected, disconnected and cyclic hosts
    for _ in range(220):
        n=rng.randrange(4,9);E=[(i,j) for i in range(n) for j in range(i+1,n) if rng.random()<.30]
        if len(E)<=13:cases.append((n,E))
    for n,E in cases:
        delta=max([2]+[sum(v in e for e in E) for v in range(n)])
        for k in range(3):
            a=[Fraction(4*(delta-1),3)+Fraction(rng.randrange(4),3) for _ in E]
            b=[Fraction(rng.randrange(7),3) for _ in range(n)]
            P=matching_poly(n,E,a,b);Q=conflict_graph_poly(n,E,a,b)
            assert P==Q,(n,E,a,b,P,Q)
            eq+=1
            for j in range(1,len(P)-1):
                assert P[j]**2>P[j-1]*P[j+1]
                lc+=1
            total+=1
    print(dict(host_weight_cases=total,independent_conflict_graph_equalities=eq,strict_log_concavity_inequalities=lc))
if __name__=="__main__":main()
