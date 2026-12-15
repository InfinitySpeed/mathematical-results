# Adaptive ledger: 01:00 UTC

Baseline committed before computation: 19aa5a4c02a1d3af27841cd1abad9321afcdb512. The 50-hypothesis target was not reached: **14 scoped checks run in four stages; 36 not tested**. Counts below are structural checks, not numbers of loop iterations or seeds.

## Stage 1: orient the stars
1. Replace chosen edges by induced nontrivial stars: proved in the triangle-free cube.
2. Count the leaves in place of edges: exact; each edge has exactly one selected leaf.
3. Identify the two parity classes with Q8: verified coordinate identity gives the closed-neighborhood operator.
4. Reproduce 224: explicit rank-three syndrome plus literal pair check on all 224 chosen edges. Not new.

## Stage 2: exploit near-unique coverage
5. Mixed-parity leaves alone: Harper prefixes exclude 249 and above, but this is weak without the one-side bound.
6. Disjoint translate/code-subgroup novelty: the 32-center linear quotient with a repeated syndrome yields only the known 224 and is not reported as improved.
7. Convolution on the closed neighborhood: exact F2 inverse identity.
8. Complement parity as a covering code: verified; importing covering number 62 forces one-side leaf count at most 225 with the defect bound below.
9. Neighbor multiplicity control: the distinct other common neighbors of a pair of centers imply 1+binom(m,2) bad vertices.
10. Minority-leaf defect payment: odd k at each minority leaf gives the definitive arithmetic ledger; 229 is infeasible.

## Stage 3: force equality at 228
11. Nine minority leaves: Harper equality and private-neighbor contradiction (using Keevash–Long).
12. Six minority leaves: exact column-multiset enumeration of all 61,523,748 representatives; seven satisfy the neighborhood size, none the center count.
13. Exact Harper replay: two independently ordered prefixes give the same entire boundary sequence, and all profile bounds reproduced by the standard library enumerator.

## Stage 4: probe the lower endpoint
14. Same-parity local search with one-, two-, and three-center toggles; 32 fixed trials, 240,000 iterations each. Maximum 224, no improvement; not used for any proof. Code anneal.cpp, seed 77177401.

No overall closure. No submission, issue, email, or write outside this occurrence folder and the chronological research index.
