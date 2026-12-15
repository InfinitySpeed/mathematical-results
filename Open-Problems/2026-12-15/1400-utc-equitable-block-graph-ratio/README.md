# Multiplicative equitable-coloring gap in connected block graphs

Literature gate, 2026-12-15 UTC. A block graph has clique blocks. Let L(G)=max{omega(G), ceil((|V(G)|+1)/(alpha_min(G)+1))}, where alpha_min is the minimum over vertices of the largest independent-set size containing that vertex. The target, posed at the end of [Juho Lauri, arXiv:2608.14517v1](https://arxiv.org/html/2608.14517v1#S3), is whether chi_eq(G)≤C L(G) for an absolute constant C, on connected block graphs.

- [Dybizbański–Furmańczyk–Mkrtchyan, Discrete Applied Mathematics 354 (2024), 15–28](https://doi.org/10.1016/j.dam.2023.09.032) proposed the additive gap-one bound and proved it on subclasses including well-covered block graphs, small alpha_min, and the two-block cut-vertex class. The additive bound is not open.
- [Lauri, Theorem 2 and §2](https://arxiv.org/html/2608.14517v1#S2): for d≥2 and k≥4d−1, two distinguished adjacent vertices have two K_k blocks each and a single compensating pendant elsewhere. This gives L=k and chi_eq=k+d, with ratios tending to 5/4; no absolute additive bound. His Lemma 6 supplies the two-anchor deletion obstruction; it does not prove a universal multiplicative bound.
- [Furmańczyk–Mkrtchyan, Discrete Applied Mathematics 385 (2026), 178–193](https://doi.org/10.1016/j.dam.2026.02.009): additional special-class equitable colorings and spectra, not a resolution of the multiplicative question.
- Follow-up searches using “multiplicative”, “ratio”, “4/3”, “Lauri”, and the lower-bound parameters did not locate a later general resolution. No equivalent study was found in the prior rotation index. No worldwide priority claim is intended.

The working target is a sharper lower obstruction and a constructive, exact spectrum for larger central-clique attachment families; a stronger lower obstruction is not an upper bound or a solution of the universal question.

## Outcome
[Theorem and proofs](RESULT.md), [hypotheses](hypotheses.md), [four iterations](iterations/summary.md), [replay](verification/check.js). Proved a sharp 4/3 limiting factor in the central attachment class when L and n/L both grow. This strengthens the asymptotic lower family for the unrestricted question but does not close it. Baseline posted before experimentation at d66294de6fe768ca729d80922087461495eb7384.
