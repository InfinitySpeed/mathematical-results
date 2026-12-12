"""Direct search on 99 vertices with labels fixed around a triangle."""
from itertools import combinations
from threading import Timer
import argparse
import json
import numpy as np
from pysat.solvers import Solver
from pysat.card import CardEnc, EncType


def partitions(n, start=1):
    if not n:
        yield ()
    for i in range(start, n+1):
        for rest in partitions(n-i, i):
            yield (i,) + rest


def search(parts, seconds, engine, output, minimum=True):
    T = range(3)
    X, Y, Z = (range(i, i+12) for i in (3, 15, 27))
    R = range(39, 99)
    A = [[-1]*99 for _ in range(99)]
    top = 1

    def fresh():
        nonlocal top
        top += 1
        return top

    def edge(i, j, v=1):
        A[i][j] = A[j][i] = v

    with Solver(name=engine) as solver:
        add = solver.add_clause
        add([1])

        def limit(lits, n, exact=False):
            nonlocal top
            n -= lits.count(1)
            ls = [l for l in lits if abs(l) != 1]
            if n < 0 or (exact and n > len(ls)):
                add([])
            elif n == 0:
                for l in ls:
                    add([-l])
            elif n < len(ls) or exact:
                if exact and n == 1:
                    add(ls)
                    exact = False
                fn = CardEnc.equals if exact else CardEnc.atmost
                enc = fn(ls, bound=n, top_id=top, encoding=EncType.seqcounter)
                top = max(top, enc.nv)
                solver.append_formula(enc.clauses)

        for i,j in combinations(T,2):
            edge(i,j)
        for t,group in zip(T,(X,Y,Z)):
            for v in group:
                edge(t,v)
        for i in range(12):
            edge(X[i],Y[i])
            edge(X[i],Z[i])
            edge(X[i],X[i^1])
        offset = 0
        for size in parts:
            for i in range(size):
                edge(Y[offset+2*i+1],Y[offset+2*((i+1)%size)])
            offset += 2*size
        for i,j in combinations(Z,2):
            edge(i,j,fresh())
        for i in Y:
            for j in Z:
                edge(i,j,fresh())
        for i in (*Y,*Z):
            for j in R:
                edge(i,j,fresh())
        for i,j in combinations(R,2):
            edge(i,j,fresh())
        labels = [(a,b) for a,b in combinations(X,2) if (a-3)^1 != b-3]
        assert len(labels)==60
        for v,(a,b) in zip(R,labels):
            edge(v,a)
            edge(v,b)
        for group,other,k in [(Z,Z,1),(Z,Y,1),(Y,Z,1),(R,Y,2),(R,Z,2),
                              (R,R,8),(Y,R,10),(Z,R,10)]:
            for i in group:
                limit([A[i][j] for j in other],k,True)
        if minimum:
            # The first edge minimizes matching agreement over all 693 edges.
            k = parts.count(1)
            # The other two edges of T must have at least k agreements.
            limit([-A[Z[i]][Z[i+1]] for i in range(0,12,2)],6-k)
            if k:
                lost = []
                for a,b in combinations(Y,2):
                    if A[a][b] != 1:
                        continue
                    miss = fresh()
                    lost.append(miss)
                    for u in Z:
                        for v in Z:
                            if u != v:
                                add([miss,-A[a][u],-A[b][v],A[u][v]])
                limit(lost,6-k)
            # At the first vertex the six axes besides T are X mate pairs.
            # For each x compare its Y,Z neighbors and five pairs in R.
            label_index = {pair:v for v,pair in zip(R,labels)}
            for i,x in enumerate(X):
                matches = [A[Y[i]][Z[i]]]
                for j in range(0,12,2):
                    if i//2 == j//2:
                        continue
                    u,v = (label_index[tuple(sorted((x,X[t])))] for t in (j,j+1))
                    matches.append(A[u][v])
                limit([-l for l in matches],6-k)
        # Each pair has at most 2 minus its adjacency in common neighbors.
        # With 14-regularity the upper bounds sum to the exact total.
        for i,j in combinations(range(99),2):
            hits = [A[i][j]]
            for a,b in zip(A[i],A[j]):
                if -1 in (a,b):
                    continue
                if a==1 or b==1:
                    hits.append(max(a,b))
                else:
                    z = fresh()
                    add([-a,-b,z])
                    hits.append(z)
            limit(hits,2)
        print(parts, solver.nof_vars(), solver.nof_clauses(),flush=True)
        timer = Timer(seconds,solver.interrupt)
        timer.start()
        try:
            result = solver.solve_limited(expect_interrupt=True)
        finally:
            timer.cancel()
            timer.join()
        print(parts, {None:'UNKNOWN',True:'SAT',False:'UNSAT'}[result],solver.accum_stats(),flush=True)
        if result:
            model = set(solver.get_model())
            G = np.array([[int(a in model) for a in row] for row in A])
            if not (np.all(G==G.T) and G.trace()==0 and np.all(G.sum(1)==14)
                    and np.all(G@G+G==12*np.eye(99)+2)):
                raise ArithmeticError("Invalid graph")
            with open(output,'x') as out:
                json.dump(G.tolist(),out)
        return result


if __name__=='__main__':
    parser = argparse.ArgumentParser()
    parser.add_argument('--seconds',type=float,default=10)
    parser.add_argument('--engine',default='g4')
    parser.add_argument('--partition')
    parser.add_argument('--all-edges',action='store_true',help='do not assume minimum agreement')
    parser.add_argument('--output',default='conway99-solution.json')
    args=parser.parse_args()
    if args.partition and args.partition not in {
        ''.join(map(str,p)) for p in partitions(6) if args.all_edges or p.count(1)<6
    }:
        parser.error('unknown or excluded partition (use --all-edges for 111111)')
    for parts in partitions(6):
        if not args.all_edges and parts.count(1)==6:
            continue
        if args.partition and ''.join(map(str,parts)) != args.partition:
            continue
        if search(parts,args.seconds,args.engine,args.output,not args.all_edges):
            break
