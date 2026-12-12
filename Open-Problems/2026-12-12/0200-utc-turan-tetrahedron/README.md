# Turán's tetrahedron problem: stability of two added clone types

The conjecture is that the asymptotic maximum edge density of a 3-uniform hypergraph with no tetrahedron K₄³ is 5/9. Turán's balanced cyclic three-part construction gives 5/9. The recent primary paper gives 312372062889819/560000000000000 < 0.557808, not equality. The paper takes the earlier Baber bound 0.5615 as baseline. The new upper bound uses flag algebra methods and a machine-checked certificate, whereas the tests here ask whether a tightly specified extension improves the lower-bound construction. [Jeong–Park–Im–Lee–Yang](https://arxiv.org/abs/2609.27495), [certificate repository](https://github.com/taeyool/tetrahedron-turan), and [Keevash's survey](https://people.maths.ox.ac.uk/keevash/papers/turan-survey.pdf).

**Result:** in the balanced three-class model, every tetrahedron-free one-type infinitesimal extension has nonpositive first derivative at zero mass, and zero derivative forces an ordinary clone link. Any template with up to two such extra clone-link types has no improvement, even allowing triples consisting entirely of new types. These statements do not cover arbitrary unbalanced cores, nonconstant links within a class, replacement of old edges, or extensions with more than two added types, and do not close the conjecture. This is a scoped stability calculation, with independent analytic reasoning and exact finite checking, not a priority claim.

**Ledger:** 50 distinct assertions in four iterations, 23 pass in their exact scope, 27 refuted. Forty-eight explicitly specified local feasibility predicates versus two analytic stability assertions. Rotationally equivalent one-type links counted once. The coupled model differs from a plain same-clone check: it fixes XXA and XXY, making the XY interaction subject to a new tetrahedron constraint.

- [Hypotheses CSV](hypotheses.csv)
- [Proof, iteration outcomes, replay](proofs/two-clone-stability.md)
