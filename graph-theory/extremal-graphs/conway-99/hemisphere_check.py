"""Small independent checks for HEMISPHERE.md. Python 3 standard library."""
from itertools import combinations, product
from collections import Counter

# Near vertices 2i and 2i+1 are mates. Each bit marks a compatible cut.
cuts = [set(2*i + b for i, b in enumerate(bits))
        for bits in product(range(2), repeat=7)]
labels = [set(ab) for ab in combinations(range(14), 2) if ab[0]//2 != ab[1]//2]
masks = [sum(1 << i for i, c in enumerate(cuts) if c >= a) for a in labels]
assert len(labels) == 84 and all(sum(a <= c for a in labels) == 21 for c in cuts)


def conflicts(a, b):
    return sum((x ^ 1) in b for x in a)


def check_labels():
    types = Counter()
    for i, j in combinations(range(84), 2):
        a, b = labels[i], labels[j]
        k = conflicts(a, b)
        count = (masks[i] & masks[j]).bit_count()
        assert count == (0 if k else 16 if a & b else 8)
        types[bool(a & b), k] += 1
    assert types[False, 2] == 42
    triangles = 0
    for i, j, k in combinations(range(84), 3):
        a, b, c = labels[i], labels[j], labels[k]
        if a & b or b & c or a & c:
            continue
        hits = [conflicts(x, y) for x, y in ((a, b), (a, c), (b, c))]
        assert (masks[i] & masks[j] & masks[k]).bit_count() == (0 if any(hits) else 2)
        assert hits.count(1) + 3*hits.count(2) <= 3
        triangles += 1
    print(len(labels), "labels,", sum(types.values()), "pairs,", triangles, "disjoint triples")


def check_counts():
    # Each conflict is seen at both ends. Derive the number from the
    # labels and the two common neighbors of a far vertex and a mate.
    directed = sum(2 - 1 for a in labels for anchor in a)
    maximum = high = 0
    for s, d in product(range(85), range(43)):
        single = directed//2 - s - 2*d
        for bad in range(141):
            if single < 0 or 3*bad < single + 3*d:
                continue
            edges = 16*(84-s) + 8*(420-single-d)
            triangles = 2*(140-bad)
            maximum = max(maximum, edges + 3*triangles)
            assert edges + 3*triangles <= 4704 - 6*(s-d)
            if s >= 56 and d <= 14:
                high = max(high, edges + 3*triangles)
    assert maximum == 4956 and high == 4452
    assert 128 - maximum//48 == 25 and high < 128*35
    print("Maximum relaxed sums (general, 14+ grids):", maximum, high)


if __name__ == "__main__":
    check_labels()
    check_counts()
