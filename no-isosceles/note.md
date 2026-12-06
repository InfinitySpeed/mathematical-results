# No-isosceles lattice subset: 38 points on the 22 by 22 grid

The attached integer-coordinate witness proves C(22)≥38 for
the maximum size of a {0,…,21}² subset containing no isosceles
triangle, including degenerate collinear triples.
[Numaro's published table](https://numaro.tech/research/no-isosceles-grid-2026/)
gives 36 at this size. No larger published n=22 construction
was found. Recent [asymptotic work](https://arxiv.org/abs/2611.00922)
is separate and does not settle the numerical optimum at 22.

The candidate started from a doubly reflection-symmetric skeleton,
then added feasible points without the symmetry restriction.
The standard-library Python check tests all 8,436 triples by their
integer squared distances; no numerical tolerance is involved.
This is a lower bound, not an optimality claim.
