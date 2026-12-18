# Exact cubic-mean avoidance through 850

Write F(n) for the largest cardinality of a set S of positive roots in [n] for which x³+y³+z³=3w³ in S has only diagonal solutions, allowing repeated summands. This is the cubic case of [Conjecture 1.2, Hisatsuga–Miyazaki–Pohoata–Yang](https://arxiv.org/html/2612.29376v1). The all-size positive-density question remains open.

**Result:** F(n)=n-d(n) for every 1≤n≤850, where d is zero initially and its successive unit increases occur at the following roots:
`108, 122, 166, 190, 209, 270, 324, 332, 366, 418, 425, 431, 488, 540, 604, 648, 664, 725, 756, 799, 809, 810, 830, 836, 839`.
In particular F(850)=825. The first nonconstant positive solution by maximum coordinate is 10³+17³+108³ = 3·75³ at maximum root 108.

## Exact certificate

Use one hyperedge for the unsigned support of each nondiagonal equation. A feasible root set is precisely the complement of a vertex transversal. Two exact, differently structured generators compare all supports: lookup of equal two-cube sums and a separate triple test with a table of exact cubes. There are 43 distinct supports through 850. Reusing a support does not infer orientation; repeated summands are retained in generation even though their vertices appear once. All relevant values fit exactly in JavaScript integers at this range.

Find connected components by vertex incidence, then minimize a cover in each component. The exact branching recurrence selects any uncovered edge and branches on its vertices; disjoint edges give valid lower bounds, and a greedy cover gives only an upper bound. The main oracle runs with forward and reverse edge orders. A separate subset-feasibility checker at 850 rejects every component cover one below the claimed minimum. Independently, the checker in certificate.json can use the explicit support lists and deletion witness.

At n=850, the components have at most seven edges. A disjoint-edge lower bound reaches the cover number in every component except one. Its three edges are {39,162,261,366}, {162,298,333,431}, {9,113,261,373}. Each pair intersects but no vertex belongs to all three, so two deletions are necessary whereas disjoint-edge packing gives one. Exact branch-and-bound and exhaustive checks give 25 deletions over all components. The retained witness is the complement of the following sorted roots:
`9, 34, 53, 60, 68, 70, 99, 108, 122, 136, 154, 162, 207, 216, 226, 270, 297, 308, 324, 385, 468, 470, 540, 666, 810`.

The optimum only changes when a new edge first appears, because adding an isolated vertex cannot change the deletion number. We checked every appearance through 850 and compared the threshold results in both orders. No publication priority or asymptotic-density inference.
