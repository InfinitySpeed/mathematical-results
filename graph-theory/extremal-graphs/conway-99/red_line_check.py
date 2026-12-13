"""Exact checks for RED-LINE.md: the shell of a triangle lying in six grids.

Builds the forced 39-vertex closed neighbourhood of a red line L, derives the
exterior pair counts, the spectrum of B B^T, the eigenvalue multiplicities of
the exterior adjacency A_R, and the forced counts of exterior pairs by number
of common shell neighbours. Integer arithmetic except for the eigenvalue
display, which is cross-checked by exact rank computations.
"""
from itertools import combinations
import numpy as np
from fractions import Fraction


def rank(M):
    M = [[Fraction(int(x)) for x in row] for row in M]
    r = 0
    cols = len(M[0]) if M else 0
    for c in range(cols):
        piv = next((i for i in range(r, len(M)) if M[i][c] != 0), None)
        if piv is None:
            continue
        M[r], M[piv] = M[piv], M[r]
        for i in range(len(M)):
            if i != r and M[i][c] != 0:
                f = M[i][c] / M[r][c]
                M[i] = [a - f * b for a, b in zip(M[i], M[r])]
        r += 1
    return r


I36 = np.eye(36, dtype=int)

# Shell point (b, f, s): grid b in 0..5, fibre (apex of L) f in 0..2, row s in 0..1.
pts = [(b, f, s) for b in range(6) for f in range(3) for s in range(2)]
idx = {p: i for i, p in enumerate(pts)}
n = 39
A = np.zeros((n, n), int)


def edge(u, v):
    A[u, v] = A[v, u] = 1


for i, j in combinations(range(36, 39), 2):
    edge(i, j)
for (b, f, s), i in idx.items():
    edge(i, 36 + f)                    # apex f
    edge(i, idx[(b, f, 1 - s)])        # column of grid b through apex f
    for g in range(3):
        if g != f:
            edge(i, idx[(b, g, s)])    # row s of grid b
for b in range(6):
    V = [36, 37, 38] + [idx[(b, f, s)] for f in range(3) for s in range(2)]
    G = A[np.ix_(V, V)]
    assert np.array_equal(G @ G + G, 2 * np.eye(9, dtype=int) + 2), "grid is not a rook graph"
assert all(A[i, :36].sum() == 3 for i in range(36))
assert all(A[i].sum() == 14 for i in range(36, 39))

# Exterior common neighbours of two shell points: 2 - adjacency - common neighbours in the shell.
N = 2 - A[:36, :36] - A[:36] @ A[:, :36]
np.fill_diagonal(N, 10)
assert N.min() >= 0
for p in pts:
    for q in pts:
        if p == q:
            continue
        expect = 0 if p[0] == q[0] else (1 if p[1] == q[1] else 2)
        assert N[idx[p], idx[q]] == expect
print("pair counts: same grid 0, different grid same fibre 1, different fibre 2  OK")

# Spectrum of N = B^T B (exact ranks), hence of B B^T on the 60 exterior points.
U = A[:36, :36]
Nm = N
spec = {60: 1, 10: 18, 12: 10, 0: 7}
for ev, mult in spec.items():
    assert 36 - rank(Nm - ev * I36) == mult
print("B^T B spectrum {60:1, 10:18, 12:10, 0:7}; B B^T adds 24 more zeros  OK")

# M = 12I + 2J - B B^T = A_R^2 + A_R. Eigenvalues of M: 72 (on 1), 2 (x18), 0 (x10), 12 (x31).
# A_R roots: 8 | {1,-2} | {0,-1} | {3,-4}. Let a,c,d count roots 1, 0, 3.
# 20 triangles inside R (231 - 1 - 18 - 12 - 180), so tr A_R = 0 and tr A_R^3 = 120.
sols = []
for a in range(19):
    for c in range(11):
        for d in range(32):
            ev = [8] + [1] * a + [-2] * (18 - a) + [0] * c + [-1] * (10 - c) + [3] * d + [-4] * (31 - d)
            if sum(ev) == 0 and sum(x ** 3 for x in ev) == 120:
                sols.append((a, c, d, sum(x ** 4 for x in ev)))
assert sols == [(12, 0, 18, 9000)], sols
print("A_R spectrum forced: 8, 1^12, -2^6, -1^10, 3^18, -4^13; tr A_R^4 = 9000  OK")

# On each B B^T eigenspace A_R acts as -(I+U) (from A B = 2J - B - BU). U commutes with N,
# so the joint eigenspace dimensions are dim ker [N - ev I ; I + U + mu I].
assert np.array_equal(Nm @ U, U @ Nm)
for ev, want in [(10, {1: 12, -2: 6}), (12, {-1: 10})]:
    for mu, mult in want.items():
        S = np.vstack([Nm - ev * I36, I36 + U + mu * I36])
        assert 36 - rank(S) == mult, (ev, mu)
print("-(I+U) on eigenspaces matches the forced spectrum  OK")

# 4-cycles: tr A^4 = 2m + 4 sum C(d,2) + 8 C4 with m = 240, d = 8.
C4 = (9000 - 2 * 240 - 4 * 60 * 28) // 8
assert 8 * C4 == 9000 - 2 * 240 - 4 * 60 * 28
# A pair of exterior points has at most 2 common neighbours; codeg_R = 2 - adj - (BB^T).
# C4 = (1/2) #{nonadjacent pairs with (BB^T)=0}. Adjacent pairs: 180 via a shell tip, 60 inside R.
z = 2 * C4
n0 = z + 60
rest_pairs = 1770 - 240 - z
rest_sum = 36 * 45 - 180
n2 = rest_sum - rest_pairs
n1 = rest_pairs - n2 + 180
print(f"C4 in R = {C4}; exterior pairs by common shell neighbours: n0={n0}, n1={n1}, n2={n2}")
assert (n0, n1, n2) == (510, 900, 360) and n0 + n1 + n2 == 1770 and n1 + 2 * n2 == 1620

# sanity check of the trace formula on a random graph
rng = np.random.default_rng(0)
R = np.triu(rng.integers(0, 2, (12, 12)), 1); R = R + R.T
d = R.sum(1); m = R.sum() // 2
c4 = sum(1 for a_, b_, c_, d_ in __import__('itertools').permutations(range(12), 4)
         if R[a_, b_] and R[b_, c_] and R[c_, d_] and R[d_, a_]) // 8
assert np.trace(np.linalg.matrix_power(R, 4)) == 2 * m + 4 * sum(x * (x - 1) // 2 for x in d) + 8 * c4
print("trace formula sanity check OK")
