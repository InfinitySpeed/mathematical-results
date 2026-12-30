# A three-switch neighbourhood of the projective plane permanent

Let $\Lambda_{13}^{4}$ be the set of binary $13\times13$ matrices with every row and column sum equal to four. Let $A_0$ denote the point-line incidence matrix of the projective plane $\mathrm{PG}(2,3)$. A **switch** interchanges the two complementary $2\times2$ permutation submatrices of a binary matrix, preserving all line sums. Independent row and column permutations are treated as equivalences.

Ryser's design conjecture asks whether a symmetric-design incidence matrix minimizes the permanent among matrices with the same line sums. Its first unverified parameter set is $(13,4,1)$ as described in Anwar's [arXiv:2612.45275v1](https://arxiv.org/abs/2612.45275), introduction. Lavi's [Conjecture 5 catalogue](https://yair-lavi.com/mincs-list/conjecture-5/index.html) establishes a non-design minimum of 3884 within two switches, compared with $\mathrm{per}(A_0)=3852$.

**Result.** Every non-design matrix at switch distance at most three from $A_0$ has permanent at least 3884. Up to independent row and column permutations, the exact numbers of classes and their minimum permanents are as follows.

| Minimum switch distance from the design class | Classes | Minimum permanent |
|---:|---:|---:|
| 0 | 1 | 3852 |
| 1 | 1 | 3908 |
| 2 | 55 | 3884 |
| 3 | 7118 | 3900 |

The new contribution is a complete finite certificate for the third switch layer. The lower bound 3884 is unchanged and remains attained in the second layer. The conjecture for all of $\Lambda_{13}^{4}$ remains open.

## Why the enumeration is exhaustive

Number the 13 projective points by the normalized nonzero triples in $\mathbb F_3^3$. Take the lines with nonzero normalized coefficient triples; incidence means zero dot product. This yields the explicit row masks in orbit.py.

All 702 switches of $A_0$ lie in a single orbit under its incidence automorphism group. To see the transitivity directly, a switch is specified by two distinct lines and two points, one lying exclusively on each line. The intersection point of the two lines together with the two exclusive points are a noncollinear triple. An invertible linear map between the corresponding ordered bases induces the required projectivity of points and lines. The script also enumerates the projective action and checks that its orbit consists of every switch.

For each matrix, its complete neighbour list is obtained by taking every pair of rows and every pair of columns where the rows have complementary bits. Flipping those two bits in both rows performs precisely one switch. All matrices produced retain line sums four.

We enumerate this graph of equivalence classes by breadth-first search, initially storing the design class and the unique first-switch class. Because a row or column permutation sends switches to switches, expanding one representative generates every adjacent equivalence class. Removing a previously visited class is therefore sound. The frontier after three steps contains precisely the classes whose minimum switch distance is three, not just matrices that can be reached by a three-step walk.

Two implementations check the enumeration:

- **Safe normalization**: alternate sorting rows and columns, which only applies row/column permutations. This may leave multiple equivalent matrices but can never identify inequivalent ones. The independent enumeration checks 699 normalized states in its second frontier and 252,525 in its third. These are search states, not isomorphism-class counts. The design can reappear under different normalizations; the non-design minimum is unchanged.
- **Complete canonical labeling**: regard a matrix as a bipartite graph on 26 vertices, with the two sides distinguished. Starting with the two side cells, refinement splits each cell by its vector of neighbor counts into the ordered cells. When refinement stabilizes, individualize each possible vertex of a smallest nonsingleton cell, recurse over all branches, and take the lexicographically least leaf matrix. Refinement and branching are equivariant under part-preserving isomorphisms; all leaf matrices are equivalent to the input. Consequently equal canonical outputs are equivalent and equivalent inputs have equal outputs. The exhaustive breadth-first search on these canonical outputs gives the table above.

Both searches compute the permanent with integer subset dynamic programming. For the canonical representatives a separately implemented Ryser inclusion-exclusion computation gives the same value for every matrix. All quantities fit signed 64-bit integers.

## Scope of the overlap statistic

Put $c_{ij}=\sum_t A_{it}A_{jt}$ and

$$E(A)=\sum_{i<j}\binom{c_{ij}}{2}.$$

This equals $\tfrac12\sum_{i<j}(c_{ij}-1)^2$, since $\sum_{i<j}c_{ij}=78=\binom{13}{2}$. The case $E=0$ is exactly the symmetric-design condition.

The third layer ranges from $E=6$ through $E=17$. Its smallest permanent is 3900 at $E=6$. The classes with $E\le7$ overlap a prior global low-four-cycle enumeration: Wang and Zhu's [public certificate](https://github.com/V0idream/0009-ryser-permanent-reproducibility/blob/4eb011d896d08511d7a5d4c0be90c71558a90742/data/low_c4_enum_v2_replay.txt) lists all 55 line-sum-four classes of these energies and already gives their sparse permanents. We make **no priority claim for the minima at these low energies**. The third-radius certificate extends to 7,082 classes of energies 8–17, which are outside that census; their minimum permanent is exactly 3940. It does not assert a global lower bound at any of those energies.

## Reproducibility

With Python 3 and a C++17 compiler:

    python3 orbit.py
    g++ -O3 -std=c++17 safe_scan.cpp -o safe_scan
    ./safe_scan
    g++ -O3 -std=c++17 canonical_scan.cpp -o canonical_scan
    ./canonical_scan

The canonical program reports energy, number of classes at each energy, and minimum permanent for each layer, together with a witness matrix in row-mask notation. Row $i$ has a one in column $j$ if bit $j$ of its mask is one. The complete finite certificate is executable; no probabilistic or floating-point permanent computations are used.

## References

- H. J. Ryser, *Matrices of zeros and ones*, Bulletin of the American Mathematical Society **66** (1960), 442–464, [DOI](https://doi.org/10.1090/S0002-9904-1960-10494-6).
- M. Marcus and H. Minc, *Permanents*, American Mathematical Monthly **72** (1965), 577–591, [DOI](https://doi.org/10.1080/00029890.1965.11970575).
- I. M. Wanless, *On Minc's sixth conjecture*, Linear and Multilinear Algebra **55** (2007), 57–63, [DOI](https://doi.org/10.1080/03081080600562670).
- Y. Lavi, [Ryser's design conjecture: Minc's Conjecture 5](https://yair-lavi.com/mincs-list/conjecture-5/index.html). Existing strict local certificate through two switches, and the low-overlap-excess observations credited above.
- J. Wang and Q. Zhu, [*The permanent of the complement of the projective plane of order three is minimal*](https://hexagonmath.org/2611.01332v1), Hexagon 2611.01332v1 (2026). Establishes the distinct dense $(13,9,6)$ case and enumerates sparse low-four-cycle classes for the complement proof.
- M. Sheng, [*Minimum permanents of regular matrices at vanishing density: progress on three conjectures of Minc and Ryser*](https://hexagonmath.org/2612.04782v1), Hexagon 2612.04782v1 (2026). Asymptotic progress in a different parameter range.
- M. F. Anwar, [*Extremal permanents of regular matrices, symmetric designs and girth*](https://arxiv.org/abs/2612.45275), arXiv:2612.45275v1 (2026).

This note is a finite neighbourhood result, not a resolution of the full permanent conjecture. Priority remains subject to further research.
