"""Tabulate the local payment margin in BOUND-114.md using NetworkX's atlas."""
from collections import Counter
from itertools import combinations

from networkx import graph_atlas_g


def margins():
    for graph in graph_atlas_g():
        if len(graph) != 7:
            continue
        degrees = Counter(dict(graph.degree()).values())
        if degrees[5]:
            continue
        edges = list(map(set, graph.edges()))
        e = len(edges)
        m = sum(a.isdisjoint(b) for a, b in combinations(edges, 2))
        q = sum(all(a & b for b in edges) for a in edges)
        r = degrees[6]
        # Twice the margin, computed directly from the crossing count.
        lhs = 2*m + 12*degrees[0] + 5*degrees[1] - 10*e + 62
        twice_R = (e-10)*(e-11) + 4*degrees[0] + 2*degrees[1] + degrees[3]
        if lhs != 8*(1-r) + twice_R:
            raise ArithmeticError(edges)
        yield lhs + 4*r*(r-1) - 5*q*(r <= 1)


if __name__ == "__main__":
    counts = Counter(margins())
    print("classes:", sum(counts.values()), "minimum doubled margin:", min(counts))
