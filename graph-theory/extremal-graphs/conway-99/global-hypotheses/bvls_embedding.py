"""A Conway graph is not an induced subgraph of the BvLS graph srg(243,22,1,2).

Let S be a vertex set of BvLS inducing srg(99,14,1,2). Both graphs have
lambda = 1 and mu = 2, so for two vertices of S every common neighbour in BvLS
must already lie in S (codegree in S equals codegree in BvLS). We encode:
|S| = N, every selected vertex has exactly D selected neighbours, and S is
closed under common neighbours of selected pairs. BvLS is vertex-transitive,
so we may assume vertex 0 is selected.

    python bvls_embedding.py          # N=99, D=14: expect UNSAT
    python bvls_embedding.py control  # N=243, D=22: expect SAT (whole graph)

Requires numpy and python-sat. The solver is Glucose 4 run to completion.
"""
import sys
from itertools import combinations, product
import numpy as np
from pysat.card import CardEnc, EncType
from pysat.formula import IDPool
from pysat.solvers import Solver


def bvls():
    V = list(product(range(3), repeat=5))
    for p in V:
        x = (1, 0, 0, 0, 0)
        cols = []
        for _ in range(11):
            cols.append(x)
            x = tuple((a + x[-1] * b) % 3 for a, b in zip((0,) + x[:-1], p))
        if x == cols[0] and len(set(cols)) == 11:
            break
    D = set(cols) | {tuple(-a % 3 for a in c) for c in cols}
    A = np.array([[tuple((x - y) % 3 for x, y in zip(a, b)) in D for a in V] for b in V], int)
    assert np.array_equal(A @ A + A, 20 * np.eye(243, dtype=int) + 2)
    return A


def main(N, D):
    A = bvls()
    n = len(A)
    pool = IDPool()
    x = [pool.id(i) for i in range(n)]
    cls = CardEnc.equals(x, bound=N, vpool=pool, encoding=EncType.seqcounter).clauses
    for i in range(n):
        nb = [x[j] for j in np.flatnonzero(A[i])]
        e = CardEnc.equals(nb, bound=D, vpool=pool, encoding=EncType.seqcounter)
        cls += [c + [-x[i]] for c in e.clauses]
    for i, j in combinations(range(n), 2):
        for k in np.flatnonzero(A[i] * A[j]):
            cls.append([-x[i], -x[j], x[k]])
    cls.append([x[0]])
    with Solver(name='g4', bootstrap_with=cls) as s:
        r = s.solve()
        if r:
            S = [i for i in range(n) if x[i] in set(s.get_model())]
            H = A[np.ix_(S, S)]
            assert len(S) == N and all(H.sum(1) == D)
        return r


if __name__ == '__main__':
    if sys.argv[1:] == ['control']:
        print('control N=243 D=22:', 'SAT' if main(243, 22) else 'UNSAT')
    else:
        print('Conway N=99 D=14:', 'SAT' if main(99, 14) else 'UNSAT')
