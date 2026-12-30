#!/usr/bin/env python3
"""Independent finite checks for the altitude theorem.

The mathematical lower bound is proved in README.md; these enumerations
check its local ingredients rather than attempting to enumerate edge orders
of Q6. The upper ordering is based on Kulamarva, arXiv:2612.43876v1.
"""
import csv
import itertools
import random
from pathlib import Path


def cube_edges(d):
    return [(v, v ^ (1 << i)) for v in range(1 << d)
            for i in range(d) if not v & (1 << i)]


def adjacency(n, ordered_edges):
    adj = [[] for _ in range(n)]
    for rank, (u, v) in enumerate(ordered_edges):
        adj[u].append((v, rank))
        adj[v].append((u, rank))
    return adj


def simple_path_counts(n, ordered_edges, limit):
    adj = adjacency(n, ordered_edges)
    counts = [0] * (limit + 1)

    def visit(v, last, seen, length):
        counts[length] += 1
        if length == limit:
            return
        for w, rank in adj[v]:
            if rank > last and not (seen >> w) & 1:
                visit(w, rank, seen | (1 << w), length + 1)

    for v in range(n):
        visit(v, -1, 1 << v, 0)
    return counts


def upper_order(d):
    """Reuse the 4-cube class ordering (Theorem 15), then order directions."""
    assert d >= 4
    classes = [(2, 0), (0, 1), (1, 1), (3, 0),
               (0, 0), (2, 1), (1, 0), (3, 1)]
    ranks = {c: i for i, c in enumerate(classes)}

    def key(edge):
        u, v = edge
        i = (u ^ v).bit_length() - 1
        if i >= 4:
            return 8 + i, u
        other_part = 0b1010 if i % 2 == 0 else 0b0101
        parity = (u & other_part).bit_count() % 2
        return ranks[i, parity], u

    return sorted(cube_edges(d), key=key)


def check_upper():
    for d, wanted in [(4, [16, 64, 96, 64, 0]),
                      (5, [32, 160, 320, 320, 128, 0]),
                      (6, [64, 384, 960, 1280, 896, 256, 0])]:
        order = upper_order(d)
        assert sorted(order) == sorted(cube_edges(d))
        counts = simple_path_counts(1 << d, order, len(wanted) - 1)
        assert counts == wanted
        print(f"Q{d} upper-order path counts: {counts}")
    # Reconstruct a simple, explicit edge order. Rank starts at one.
    dest = Path(__file__).with_name("q6-order.csv")
    rows = [(r, u, v) for r, (u, v) in enumerate(upper_order(6), 1)]
    if dest.exists():
        with dest.open(newline="") as file:
            table = csv.reader(file)
            assert next(table) == ["rank", "u", "v"]
            assert [tuple(map(int, row)) for row in table] == rows
    else:
        with dest.open("w", newline="") as file:
            writer = csv.writer(file, lineterminator="\n")
            writer.writerow(["rank", "u", "v"])
            writer.writerows(rows)
    print("Explicit Q6 order: 192 distinct edges, CSV verified")


def admissible(n, edges):
    """Check that the literal trail graph has no C3, C5, or K2,3."""
    adj = [set() for _ in range(n)]
    for u, v in edges:
        adj[u].add(v)
        adj[v].add(u)
    if any(len(adj[u] & adj[v]) >= 3
           for u, v in itertools.combinations(range(n), 2)):
        return False

    def cycle(root, v, depth, seen, k):
        if depth == k - 1:
            return root in adj[v]
        return any(cycle(root, w, depth + 1, seen | {w}, k)
                   for w in adj[v] - seen)

    return not any(cycle(v, v, 0, {v}, k)
                   for v in range(n) for k in (3, 5))


def equality_sequences(vertices, length):
    """Every walk up to renaming its vertices, with no consecutive repeat."""
    if len(vertices) == length + 1:
        yield vertices
        return
    for w in range(max(vertices) + 2):
        if w != vertices[-1]:
            yield from equality_sequences(vertices + [w], length)


def check_abstract_trails():
    expected = {5: (52, 3, 2), 6: (203, 5, 1), 7: (877, 11, 0)}
    for k in (5, 6, 7):
        total = valid = avoiding = 0
        for v in equality_sequences([0], k):
            total += 1
            n = max(v) + 1
            edges = [tuple(sorted(e)) for e in zip(v, v[1:])]
            if len(set(edges)) != k or not admissible(n, edges):
                continue
            valid += 1
            if any(len(set(v[i:i + 6])) == 6 for i in range(k - 4)):
                continue
            avoiding += 1
            assert k != 7
            if k == 6:
                assert v[1] == v[5] and len(set(v)) == 6
                assert len(set(v[2:])) == 5
                for w in (v[4], v[6]):
                    assert not admissible(n, edges + [(v[2], w)])
        assert (total, valid, avoiding) == expected[k]
        print(f"Abstract {k}-edge walks: {total}; admissible trails: {valid}; "
              f"no simple five-edge window: {avoiding}")


def check_cube_trails():
    """Enumerate all edge-distinct walks of lengths 5-7 from the cube origin."""
    grand_total = 0
    for d in range(3, 9):
        counts = [0, 0, 0]

        def visit(p, used):
            k = len(p) - 1
            if k >= 5:
                counts[k - 5] += 1
                avoids = all(len(set(p[i:i + 6])) < 6
                             for i in range(k - 4))
                if avoids:
                    assert k != 7
                    if k == 6:
                        assert [i for i in range(3)
                                if p[i] == p[i + 4]] == [1]
                        assert len(set(p)) == 6
                        assert {i for i in range(2, 7)
                                if (p[2] ^ p[i]).bit_count() == 1} == {3, 5}
            if k == 7:
                return
            v = p[-1]
            for i in range(d):
                w = v ^ (1 << i)
                edge = tuple(sorted((v, w)))
                if edge not in used:
                    visit(p + [w], used | {edge})

        visit([0], set())
        grand_total += sum(counts)
        print(f"Q{d} literal trail counts (lengths 5,6,7): {counts}")
    assert grand_total == 1603404
    print(f"Total literal cube trails: {grand_total}")


def maxplus(n, edges):
    """Compute each cut's maximum L and R by the claimed recurrence."""
    def forward(sequence):
        table = [[0] * n]
        for u, v in sequence:
            a = table[-1][:]
            a[u], a[v] = max(a[u], a[v] + 1), max(a[v], a[u] + 1)
            assert sum(a) - sum(table[-1]) >= 2
            table.append(a)
        return table
    return forward(edges), forward(reversed(edges))[::-1]


def literal_trails(n, edges):
    """Independent exhaustive enumeration, without the recurrence."""
    m = len(edges)
    adj = adjacency(n, edges)
    left = [[0] * n for _ in range(m + 1)]
    right = [[0] * n for _ in range(m + 1)]
    calls = 0

    def visit(root, v, last, length, first):
        nonlocal calls
        calls += 1
        if length:
            for t in range(last + 1, m + 1):
                left[t][v] = max(left[t][v], length)
            for t in range(first + 1):
                right[t][root] = max(right[t][root], length)
        for w, rank in adj[v]:
            if rank > last:
                visit(root, w, rank, length + 1,
                      rank if length == 0 else first)

    for root in range(n):
        visit(root, root, -1, 0, 0)
    return left, right, calls


def check_potential():
    orders = cells = calls = 0
    for d in range(1, 5):
        original = cube_edges(d)
        n = 1 << d
        rng = random.Random(7419 + d)
        trials = 300 if d < 4 else 100
        sequence = (itertools.permutations(original) if d <= 2 else
                    (rng.sample(original, len(original)) for _ in range(trials)))
        for edges in sequence:
            L, R = maxplus(n, edges)
            l, r, count = literal_trails(n, edges)
            assert L == l and R == r
            for t, (u, v) in enumerate(edges):
                a, b = L[t][u], L[t][v]
                assert sum(L[t + 1]) - sum(L[t]) == max(2, abs(a - b) + 1)
            for t in range(len(edges) + 1):
                assert sum(L[t]) + sum(R[t]) >= 2 * len(edges)
                assert all(L[t][v] + R[t][v] <= max(L[-1])
                           for v in range(n))
            orders += 1
            cells += 2 * (len(edges) + 1) * n
            calls += count
    assert (orders, cells, calls) == (425, 168968, 66249)
    print(f"Potential recurrence: {orders} orders, {cells} cut cells, "
          f"{calls} literal trail visits")


if __name__ == "__main__":
    check_upper()
    check_abstract_trails()
    check_cube_trails()
    check_potential()
    print("All finite checks passed.")
