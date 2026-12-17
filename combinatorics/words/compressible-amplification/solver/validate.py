from itertools import product
from random import Random
from compression import *
def literal(q,k,n):
    S=set()
    for w in product(range(q),repeat=n):
        p=[0]*(q**k)
        for i in range(n):
            x=0
            for j in range(k):x=x*q+w[(i+j)%n]
            p[x]+=1
        S.add(tuple(p))
    return S
def literal_chi(P,r):
    P=list(P);N=len(P);A=[]
    for i,p in enumerate(P):
        A.append([j for j,z in enumerate(P) if i!=j and sum(abs(a-b) for a,b in zip(p,z))>2*r])
    return graph_chi(A)
def graph_chi(A):
    N=len(A);order=sorted(range(N),key=lambda j:-len(A[j]))
    c=[-1]*N
    def can(i,avail,k):
        if i==N:return True
        u=order[i];forbidden={c[v] for v in A[u] if c[v]>=0}
        for z in range(min(avail+1,k)):
            if z in forbidden:continue
            c[u]=z
            if can(i+1,max(avail,z+1),k):return True
            c[u]=-1
        return False
    return next(k for k in range(1,N+1) if can(0,0,k))
def main():
    prof=0;opt=0;num=0;confirm=0
    for q,k,M in [(2,1,7),(2,2,11),(2,3,7),(2,4,8),(3,1,5),(3,2,6),(3,3,5),(4,1,5),(4,2,4)]:
        for n in range(k,M+1):
            P=literal(q,k,n);F=flows(q,k,n,n,3000,Budget())
            assert F==P,(q,k,n,len(P),len(F))
            prof+=1;num+=len(P)
            for d in [1,2,min(3,n),n]:
                assert capped_walks(q,k,n,d,3000,Budget())[0]=={capof(p,d) for p in P},(q,k,n,d)
                confirm+=1
            if len(P)>34:continue
            for r in range(n+1):
                baseline=literal_chi(P,r)
                fast=solve(q,k,n,r,use_shortcuts=True);plain=solve(q,k,n,r,use_shortcuts=False)
                assert plain['exact']==baseline==fast['exact'],(q,k,n,r,baseline,fast,plain)
                opt+=1
    rnd=Random(17023);graphs=0
    for n in range(2,15):
        for p in [0,.16,.34,.51,.72,.92,1]:
            for it in range(9):
                A=[set() for _ in range(n)]
                for i in range(n):
                    for j in range(i):
                        if rnd.random()<p:A[j].add(i);A[i].add(j)
                b=graph_chi(A);a=color([sum(1<<j for j in w) for w in A],Budget())
                assert a==(b,b),(a,b,n,p,it)
                graphs+=1
    print(json.dumps(dict(profile_cases=prof,literal_profiles=num,clipped_checks=confirm,all_radius_comparisons=opt,standalone_graphs=graphs)))
if __name__=='__main__':main()
