"""Exact final stage for Conway 99. Input: adjacency of the cubic shell U
and the 60 by 36 attachment matrix B, in consecutive groups of twelve."""
from itertools import combinations
import json
import sys
import numpy as np


def row_choices(B, target, allowed, size):
    """Enumerate size-subsets of allowed rows summing to target, once each."""
    supports = [tuple(map(int, np.flatnonzero(row))) for row in B]
    by_col = [set() for _ in target]
    for i in allowed:
        for j in supports[i]:
            by_col[j].add(i)

    def visit(pool, need, count, chosen):
        if not count:
            if not any(need):
                yield frozenset(chosen)
            return
        pool = pool.copy()
        for j, v in enumerate(need):
            if v < 0 or v > count:
                return
            if not v:
                pool.difference_update(by_col[j])
        if len(pool) < count:
            return
        active = [j for j, v in enumerate(need) if v]
        if not active:
            for extra in combinations(sorted(pool), count):
                yield frozenset(chosen + extra)
            return
        j = min(active, key=lambda k: len(pool & by_col[k]) - need[k])
        hits = pool & by_col[j]
        rest = pool - hits
        for picked in combinations(sorted(hits), need[j]):
            new = need.copy()
            for i in picked:
                for k in supports[i]:
                    new[k] -= 1
            yield from visit(rest, new, count-len(picked), chosen + picked)

    yield from visit(set(allowed), list(map(int, target)), size, ())


def binary(data, shape):
    a = np.asarray(data)
    if a.shape != shape or not np.all((a == 0) | (a == 1)):
        raise ValueError(f"Expected a binary matrix of shape {shape}")
    return a.astype(np.int64)


def recover_shell(B):
    """Reconstruct U from B alone. The X-Y and X-Z matchings are identities."""
    B = np.asarray(B, dtype=np.int64)
    if B.ndim != 2 or B.shape[1] % 3 or not np.all((B == 0) | (B == 1)):
        raise ValueError("Invalid attachment dimensions or entries")
    k = B.shape[1] // 3
    I = np.eye(k, dtype=np.int64)
    X, Y, Z = np.hsplit(B, 3)
    mates = []
    for W in (X, Y, Z):
        if not np.all(W.sum(1) == 2):
            return None
        M = 1 + (k-3)*I - W.T @ W
        if M.trace() or not np.all((M == 0) | (M == 1)) or not np.all(M.sum(1) == 1):
            return None
        mates.append(M)
    L, M, N = mates
    P = 2 - X.T @ Y - I - L - M
    if not (np.all((P == 0) | (P == 1)) and np.all(P.sum(0) == 1) and np.all(P.sum(1) == 1)):
        return None
    if not np.array_equal(2 - X.T @ Z - I - L - N, P.T):
        return None
    if not np.array_equal(2 - Y.T @ Z - I, P + M@P + P@N):
        return None
    return np.block([[L, I, I], [I, M, P.T], [I, P, N]])


def third_fibres(XY):
    """Generate all normalized third fibres for a fixed pair of fibres."""
    XY = binary(XY, (60, 24))
    X, Y = np.hsplit(XY, 2)
    I = np.eye(12, dtype=np.int64)
    L, M = (1 + 9*I - W.T @ W for W in (X, Y))
    P = 2 - X.T @ Y - I - L - M
    for W in (L, M, P):
        if not (np.all((W == 0) | (W == 1)) and np.all(W.sum(0) == 1)
                and np.all(W.sum(1) == 1)):
            return
    if L.trace() or M.trace() or not np.all(X.sum(1) == 2) or not np.all(Y.sum(1) == 2):
        return
    # One extra marker column forces exactly one synthetic row for the mate.
    D = np.vstack((XY, np.hstack((I, P))))
    D = np.column_stack((D, [0]*60 + [1]*12))
    needs = np.vstack((2-I-L-P.T, 2-I-P.T-M@P.T))
    domains = {}
    for j in range(12):
        allowed = [r for r in range(72) if r != 60+j]
        opts = []
        for rows in row_choices(D, np.append(needs[:, j], 1), allowed, 11):
            mate = max(rows)-60
            opts.append((mate, rows - {60+mate}))
        if not opts:
            return
        domains[j] = opts
    Z = np.zeros((60, 12), dtype=np.int64)

    def join(left):
        if not left:
            B = np.hstack((XY, Z))
            U = recover_shell(B)
            if U is not None:
                yield U, B
            return
        i = min(left, key=lambda j: len(left[j]))
        for mate, rows in left[i]:
            idx = list(rows)
            if np.any(Z[idx].sum(1) >= 2):
                continue
            new = {}
            for j, opts in left.items():
                if j == i:
                    continue
                new[j] = [(k, other) for k, other in opts
                          if (j == mate) == (k == i) and len(rows & other) == int(j != mate)]
                if not new[j]:
                    break
            else:
                Z[idx, i] = 1
                yield from join(new)
                Z[idx, i] = 0
    yield from join(domains)


def solve(data):
    if "XY" in data:
        for U, B in third_fibres(data["XY"]):
            yield from complete(U, B)
    else:
        B = binary(data["B"], (60, 36))
        U = data["U"] if "U" in data else recover_shell(B)
        if U is not None:
            yield from complete(U, B)


def complete(U, B):
    U = binary(U, (36, 36))
    B = binary(B, (60, 36))
    C = np.repeat(np.eye(3, dtype=np.int64), 12, axis=1)
    if (not np.array_equal(U, U.T) or U.trace() or
            not np.all(U @ C.T == 1) or not np.all(B @ C.T == 2)):
        return
    I = np.eye(36, dtype=np.int64)
    if not np.array_equal(B.T @ B, 12*I + 2 - U - U@U - C.T@C):
        return
    targets = 2 - B - B@U
    overlap = B @ B.T
    if targets.min() < 0 or np.any(overlap - 6*np.eye(60) > 2):
        return
    domains = []
    for i in range(60):
        rows = list(row_choices(B, targets[i], np.flatnonzero(overlap[i] <= 1), 8))
        if not rows:
            return
        domains.append(rows)
    for X in assemble(domains, overlap):
        A = np.block([[np.ones((3, 3), dtype=int)-np.eye(3, dtype=int), C, np.zeros((3, 60), dtype=int)],
                      [C.T, U, B.T], [np.zeros((60, 3), dtype=int), B, X]])
        if not (np.array_equal(A, A.T) and not A.trace() and np.all(A.sum(1) == 14)
                and np.array_equal(A@A + A, 12*np.eye(99, dtype=int) + 2)):
            raise ArithmeticError("Reconstruction violated an SRG identity")
        yield A


def assemble(domains, overlap):
    """Each pair of rows must agree on their edge and their common neighbors."""
    n = len(domains)
    chosen = {}

    def visit(left):
        if not left:
            A = np.zeros((n, n), dtype=int)
            for i, row in chosen.items():
                A[i, list(row)] = 1
            yield A
            return
        i = min(left, key=lambda k: len(left[k]))
        for row in left[i]:
            new = {}
            for j, options in left.items():
                if i == j:
                    continue
                edge = j in row
                want = 2 - int(overlap[i, j]) - edge
                new[j] = [s for s in options if (i in s) == edge and len(row & s) == want]
                if not new[j]:
                    break
            else:
                chosen[i] = row
                yield from visit(new)
                del chosen[i]

    yield from visit(dict(enumerate(domains)))


if __name__ == "__main__":
    with open(sys.argv[1], encoding="utf8") as f:
        data = json.load(f)
    graph = next(solve(data), None)
    print("No completion of this input" if graph is None else json.dumps(graph.tolist()))
