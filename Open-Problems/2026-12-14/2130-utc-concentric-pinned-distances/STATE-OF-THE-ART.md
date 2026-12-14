# Literature gate: pinned distances in concentric polygons

Checked 2026-12-14, scheduled run 21:30 UTC. [Erdős #982](https://www.erdosproblems.com/latex/982) asks whether every strictly convex n-point set in the real Euclidean plane has a vertex with at least floor(n/2) distinct positive distances. Regular polygons show sharpness. The earlier, stronger no-three-equidistant-pin formulation is not the target.

- Erdős, [On sets of distances of n points](https://doi.org/10.2307/2305092), 1946, historical statement.
- Dumitrescu, [On distinct distances from a vertex of a convex polygon](https://link.springer.com/content/pdf/10.1007/s00454-006-1262-y.pdf), guarantees ceil((13n−6)/36). Nivasch–Pach–Pinchasi–Zerbib, [JCG 4 (2013)](https://arxiv.org/abs/1207.1266), asymptotic coefficient 13/36+1/22701.
- Wu–Peng, [Dec. 3 preprint](https://hexagonmath.org/2612.00264v1), proves the target and a stronger sum inequality for rational-coordinate convex sets, not arbitrary real coordinates.
- [Plasma AI's primary scoped census and reduction](https://erdosproblems.ai/wiki/research/leads/concentric_polygon_census/sketch) handles all radii for staggered concentric m-gons only for 3 ≤ m ≤ 32 and a separate bounded stretched family. It already gives the squared-distance lists, exact strict-convexity condition, cyclic case, and critical-parameter reduction. [Saller's notes](https://github.com/sallerk/erdos-notes/blob/main/p982/LITERATURE.md) track apparent low-count nonconvex configurations and reports in different phase conventions. Do not mix the nonconvex or generic case with the critical strictly convex case.

Target for this occurrence: replace the finite census by a proof for all orders (if possible), and isolate its sharp boundary; this will not establish the general conjecture.
