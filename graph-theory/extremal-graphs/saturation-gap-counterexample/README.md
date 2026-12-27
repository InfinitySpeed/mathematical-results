# Strengthening and generalizing Lu–Pan–Zhang's saturation counterexample
All new general statements are mathematical arguments with computational cross-checks, not Lean formalizations. The public conjecture was already disproved by Lu–Pan–Zhang, arXiv:2612.41430v1 (24 Dec); credit their graph and baseline, including slope 47/2, gap≥1/58, and unique eventual extremizers on n≡10 mod28. The open target explored here is stronger quantitative nonconvergence and new residue/structural results, not the original conjecture itself.

## Outcomes
- proof.md: all nonperiodic-extremal H-saturated graphs satisfy e(G)≥(47/2+1/29)n−O(n^(2/3)), **doubling** the original guaranteed gap. Alternative tight type II gives gap≥3/58. Uses grouping, a global bad-vertex argument and disjoint-clique stability; known baseline structural lemmas and embedding patterns are explicitly credited.
- general_family.md: two generalizations. Parameterized graph H(x,r) of order4r−1, exact connectivity x≥3 for all r≥8x+4, exact liminf (r+2s−1)/2 for s=4x−2, uniform gap≥1/(r+1), eventual unique extremizer K_s join mK_r. More economical coning family H_t=K_t∨H gives connectivity k=t+3 on k+108 vertices and **same fixed gap≥1/29** in all connectivity orders, liminf k+20.5. The stronger nonperiodic phenomenon (no period of convergence) claimed on Hexagon December 27 is a different result and not improved here.
- hub.md: exact one-extra-hub attachment template. For m≥5 it is H-saturated iff the hub connects precisely two vertices in each 28-clique, independently certified by two exact exhaustive programs. This gives a new limiting upper bound 47/2+1/14 on the residue n≡11 mod28, which pairs with the strengthened lower bound 47/2+1/29; both shift under coning. Does not bound global limsup from above.
- No claim of smallest-order counterexample, no exact global limsup determination, no further extension to arbitrary residue classes. The attempts at smaller base cases with r≤27 and asymmetric anchor sizes encountered competing minimum-weight edge types or a failure of unique minimum codegree; not established, not counted as solved.

## Reproduction
* node family_check.js: exact twin-class degree/codegree and independent labeled-graph checks on 50 distinct parameters x=3..12,r=8x+4+2j, j=0..4. 1,600 edge-class representative comparisons covering 539,000 edges by symmetry, 3,350 overlap embeddings with injectivity/size checks and full literal edge replay at boundary/midpoint overlaps.
* node hub_profiles.js: 51,903 deletion profiles; 487,784 surviving hub choices; 31 feasible residual component-size cases, histogram {3:2,5:1,22:5,23:3,25:16,27:3,28:1}. Two minima; literal checks of record minima including ties.
* node hub_independent.js: independent choose-hub-first recursion, precomputed support-mask transitive components, same total and exact histogram/minimum witness profiles.
These are finite checks of the parameterized constructions, not proofs of the asymptotic statements.


## Literature

See [Literature and independent verification](LITERATURE.md). The original conjecture was already refuted by Lu–Pan–Zhang. Recent results on stronger nonperiodicity concern other graphs; the numerical improvements here apply only to the stated graph and family.
