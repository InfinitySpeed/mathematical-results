# Four adaptive iterations; 14 investigated, 36 not tested

| ID | Stage | Hypothesis | Result |
|---|---:|---|---|
| H1 | 1 | Periodic ranking reaches all degrees | Proved by i−floor(i/p); 806 host cases checked. |
| H2 | 1 | Its multiplicity is exactly twice per side only at interior multiples of p−1 | Proved by adjacent differences of the formula. |
| H3 | 1 | Interval shifts over contiguous entire groups are automatically within 2 | Refuted: strict shifts can omit degree d entirely when µ>2. |
| H4 | 2 | An absent diagonal-adjacent edge can split two excess classes | Proved by the explicit paired edge. |
| H5 | 2 | All pairs of excesses can be split this way with no collisions when b is odd and p≥3 | Proved and directly replayed. |
| H6 | 2 | The same complementary pairs leave no leftover when b is even | False: precisely the middle multiple is unmatched. |
| H7 | 3 | Three toggles can raise only one middle vertex by two in the degree histogram | Proved by the two other degree exchanges. |
| H8 | 3 | The middle +2 correction also yields sharp rounding for p=3 | False for b≥4: lands at another duplicate, tested by formula. |
| H9 | 4 | Disjoint signed edge corrections of the three-block middle case telescope along degree indices | Proved for arbitrary even b; literal replay. |
| H10 | 4 | The telescoping correction generalizes the hand-found even b=4,6 witnesses | Verified by exact histogram, no search needed at larger b. |
| H11 | 4 | B(2,2) allows nearest-integer rounding | Falsified by path argument and exhaustive degree histogram census. |
| H12 | 4 | B(2,3) likewise fails nearest-integer rounding | Falsified: exact histogram (3,3,3,3) found and checked. |
| H13 | 4 | Q_(2^s−1) is a uniform finite bipartite crown cover when s≥2 | Proved by parity plus nonzero syndromes, edge-by-edge controls. |
| H14 | 4 | Zero discrepancy could also hold off the Hamming dimensions | Falsified by divisibility; Q1 separately excluded. |

## Not tested

- H15: Sharp rounding for B(2,b) at all b.
- H16: Arbitrary bipartite forbidden block sizes.
- H17: Unequal group sizes with regularity maintained via extra connectors.
- H18: Missing blocks replaced by arbitrary biregular graphs.
- H19: Interleaved triangular rule with biased group sampling.
- H20: Perfect histograms on cross-block covers with nonuniform fibers.
- H21: Any admissible rounded histogram for B(p,b).
- H22: Prescribed independently rounded row and column sequences.
- H23: One-edge boundary witnesses for all rounded histograms.
- H24: Alternating square adjustments for all rounded histograms.
- H25: Count rounded spanning subgraphs up to graph automorphisms.
- H26: Certify lexicographically minimal sharp block solution.
- H27: Existence of connected near-uniform witnesses.
- H28: Balanced witnesses with a bounded number of components.
- H29: Balanced witnesses after a list of mandatory edges.
- H30: Two disjoint balanced subgraphs on the same host.
- H31: Decompose all host edges into degree-balanced parts.
- H32: Extend to near-crown quotients with arbitrary deleted matching patterns.
- H33: Complement graphs for arbitrary bipartite deleted 2-factors.
- H34: Complement graphs for arbitrary multipartite deleted 2-factors.
- H35: Cubes with d+1 not a power of two: deterministic sharp rounding.
- H36: Minimum time to generate all cube witness edges.
- H37: General Hamming graphs with odd symbol count.
- H38: General Hamming graphs with even symbol count.
- H39: Folded cube exact degree balance.
- H40: Bipartite double covers of dense nonbipartite graphs.
- H41: Enough edge-disjoint corrections in all dense regular graphs.
- H42: Characterize sparse d=4 exceptions.
- H43: Find connected high-degree noncover obstructions.
- H44: Fixed degree and small n exact catalog.
- H45: Rounding under directed edge selection.
- H46: Sharp discrepancy cap with vertex colour restrictions.
- H47: Optimization on weighted host graphs.
- H48: Equivalent flow formulation and known barriers.
- H49: Search counterexamples only in high degree and order near d.
- H50: Complete proof for unrestricted Alon–Wei.
