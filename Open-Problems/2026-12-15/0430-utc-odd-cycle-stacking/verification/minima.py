#!/usr/bin/env python3
"""Exact min-plus ancestry grammar for almost-stacked cycle configurations."""
from itertools import combinations
INF=10**100

def st(n,xs,detail=False,tables=False):
    # state 0: exact zero ordinary mass; states 1..3: positive ordinary mass with residue state-1.
    def code(t):return 0 if t==0 else 1+t%3
    q=len(xs); M=1<<q
    P=[[[INF]*4 for _ in range(M)] for _ in range(n)]
    A=[[[INF]*4 for _ in range(M)] for _ in range(n)]
    P[0][0][2]=1
    for j,x in enumerate(xs): P[x][1<<j][0]=0
    updates=0
    while True:
        old=updates
        for v in range(n):
            for m in range(M):
                for a in range(M):
                    if a&~m:continue
                    b=m^a
                    for y in P[v][a]:
                        if y==INF: continue
                        for z in P[v][b]:
                            if z==INF:continue
                            f=y+z;k=code(f)
                            for w in ((v+1)%n,(v-1)%n):
                                if f<P[w][m][k]:
                                    P[w][m][k]=f;updates+=1
        if old==updates:break
    for v in range(n):
        for m in range(M):A[v][m]=P[v][m].copy()
    while True:
        old=updates
        for v in range(n):
            for m in range(M):
                for a in range(M):
                    if a&~m:continue
                    b=m^a
                    for y in P[v][a]:
                        if y==INF:continue
                        for z in A[v][b]:
                            if z==INF:continue
                            f=y+z;k=code(f)
                            if f<A[v][m][k]:
                                A[v][m][k]=f;updates+=1
        if old==updates:break
    t=[min(A[v][-1][i] for v in range(n)) for i in range(4)]
    if tables:return P,A
    if detail:print(*[(v,A[v][-1][1:]) for v in range(n)],sep="\n")
    return t,updates

if __name__=="__main__":
 for n in range(5,42,2):
    h=n//2
    t,u=st(n,[h-1,h+1],n in (13,15))
    print(n,t[1:],max(t[1:])-1,u)

