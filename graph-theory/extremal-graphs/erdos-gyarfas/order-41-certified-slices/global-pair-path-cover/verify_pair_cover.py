#!/usr/bin/env python3
"""Independent finite controls for simple-quotient cycle lifting and safe pairs."""
from itertools import combinations


def has4(adjacency, vertices):
    return any(len(adjacency[u] & adjacency[v] & vertices) > 1
               for u, v in combinations(vertices, 2))


def path4(adj, u, v):
    for a in adj[u] - {v}:
        for b in adj[a] - {u, v}:
            if (adj[b] & adj[v]) - {u, a}:
                return True
    return False


def exhaustive():
    graphs = total = positive = 0
    for n in range(2, 7):
        edges = list(combinations(range(n), 2))
        vertices = set(range(n))
        for mask in range(1 << len(edges)):
            adj = [set() for _ in vertices]
            for i, (u, v) in enumerate(edges):
                if mask >> i & 1:
                    adj[u].add(v)
                    adj[v].add(u)
            graphs += 1
            for u, v in edges:
                quotient_vertices = vertices - {v}
                q = {w: adj[w] - {u, v} for w in quotient_vertices}
                q[u] = (adj[u] | adj[v]) - {u, v}
                for w in q[u]:
                    q[w].add(u)
                lhs = any(a in q[d] for a in quotient_vertices for b in q[a]
                          for c in q[b] - {a} for d in q[c] - {a, b})
                rhs = (has4(adj, vertices - {u}) or
                       has4(adj, vertices - {v}) or path4(adj, u, v))
                assert lhs == rhs
                positive += lhs
                total += 1
    assert (graphs, total, positive) == (33866, 502170, 342480)
    print("labeled graphs, lifted pair checks, positive:", graphs, total, positive)


def graph6(x):
    n = ord(x[0]) - 63
    bits = ''.join(format(ord(c) - 63, '06b') for c in x[1:])
    a = [0] * n
    for b, (i, j) in zip(bits, ((i, j) for j in range(1, n) for i in range(j))):
        if b == '1':
            a[i] |= 1 << j
            a[j] |= 1 << i
    return a


def pathrows(a, k):
    rows = [0] * len(a)
    for s in range(len(a)):
        def walk(v, visited, remaining):
            if not remaining:
                rows[s] |= 1 << v
                return
            mask = a[v] & ~visited
            while mask:
                z = mask & -mask
                mask ^= z
                walk(z.bit_length()-1, visited | z, remaining-1)
        walk(s, 1 << s, k)
    return rows


def cycle(a, k, excluded=0):
    for s in range(len(a)):
        if excluded >> s & 1:
            continue
        def walk(v, visited, remaining):
            if remaining == 1:
                return bool(a[v] >> s & 1)
            mask = a[v] & ~visited
            while mask:
                z = mask & -mask
                mask ^= z
                if walk(z.bit_length()-1, visited | z, remaining-1):
                    return True
            return False
        if walk(s, excluded | ((1 << (s+1))-1), k):
            return True
    return False


# Markstrom graph6 data, pinned mcolsen/erdos-gyarfas commit
# 9a6cf9b78a30671806d5a72b6849e2889852e3b2, results/cubic24_c4c8free_the4.g6.
CUBIC24 = (
 'W??????_A?C?E?D??WCCCOg?P_?O`?X?A_O?@@O@?W?GH??',
 'W???C@?G?_@?@??_OGE@?WO?oO?oO?PG?CW?@__??F??Og?',
 'W????A?O@?A?A?`??oE?A@W@_O?_g?e??HC??aG@?S?@CO?',
 'W??????_A?C?E?D??WC_Cb?@C_?@QB?O?a_??d??Q_??Gc?',
)


def near_misses():
    checks = count_safe = count_covered = 0
    for x in CUBIC24:
        a = graph6(x)
        vertices = range(len(a))
        assert all(v.bit_count() == 3 for v in a)
        assert not cycle(a, 4) and not cycle(a, 8) and cycle(a, 16)
        cov = [pathrows(a, k) for k in (4, 8, 16)]
        avoid16 = [cycle(a, 16, 1 << s) for s in vertices]
        for u, v in combinations(vertices, 2):
            safe = not (a[u] & a[v])
            q = a.copy()
            bu, bv = 1 << u, 1 << v
            neighbors = (a[u] | a[v]) & ~(bu | bv)
            for z in vertices:
                if z != v:
                    q[z] = (q[z] & ~bv) | (bu if neighbors >> z & 1 else 0)
            q[u], q[v] = neighbors, 0
            assert safe == (min(q[z].bit_count() for z in vertices if z != v) >= 3)
            for i, k in enumerate((4, 8, 16)):
                lhs = cycle(q, k, bv)
                rhs = bool(cov[i][u] >> v & 1) or (k == 16 and (avoid16[u] or avoid16[v]))
                assert lhs == rhs
                checks += 1
            count_safe += safe
            count_covered += safe and any(row[u] >> v & 1 for row in cov)
    assert (checks, count_safe, count_covered) == (3312, 816, 816)
    print("Markstrom pair-length checks, safe pairs, covered:", checks, count_safe, count_covered)


if __name__ == '__main__':
    exhaustive()
    near_misses()
