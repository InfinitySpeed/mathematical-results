# State of the art — induced hexagons with a fixed edge budget
2026-12-15 06:00 UTC occurrence. Checked 2026-12-15 UTC before mathematical experiments.

## Exact target
For a finite simple graph G, let I_6(G) be the number of six-vertex subsets inducing a cycle, and put rho(C6,m) = max I_6(G) over all m-edge graphs. Wang, Zhao and Lu conjecture rho(C6,m) = (1+o(1))(m/6)^3; their Conjecture 1.8 treats all cycle lengths at least five. This is the edge, not vertex, normalization. The bipartite restriction is a possible intermediate target, not assumed in the original problem.

## Primary sources and baseline
- Wang, Zhao and Lu, [published article](https://www.combinatorics.org/ojs/index.php/eljc/article/view/v33i2p17), [full text](https://arxiv.org/html/2509.17502), Theorem 1.6(2), Conjecture 1.8, and §5.3: lower constant 1 and upper constant 3 in units of (m/6)^3. The lower bound is attained asymptotically by blow-ups of C6, including unequal sizes between the two sides. The upper argument uses triples of alternating edges and their pair-codegrees. The generic entropy bound for longer even cycles does not handle length six in their proof.
- Chao, Cohen Antonir, Li and Yu, [Edge inducibility via local directed graphs](https://arxiv.org/abs/2509.24064), Conjecture 1.7: independent formulation in a scaled normalization. For C6 their conjectured normalized value is 1/144, since |Aut(C6)|=12 and its fractional independence number is 3. Their results on other graphs, including P4 and P6, do not resolve this case.
- Zhang [2612.00672v2](https://hexagonmath.org/2612.00672v2) and the recent six-vertex inducibility catalogue concern the *vertex* normalization and are not an improvement to this edge-bound baseline. The repository's earlier P4 vertex-inducibility run is also different.

Targeted searches by both titles, theorem number, hexagon/C6 and bipartite restriction found no full proof or improved global bound in the primary sources located. No exhaustive priority claim. Global improvement means lowering the factor 3, raising the construction constant 1, or proving matching bounds. An exact class or an additional necessary condition is partial progress and must be labeled as such.

## First decision
Seek an exact weighted compression in bipartite support graphs, then test how far it extends past the benchmark cycle blow-ups. Do not treat either prescribed blow-ups or randomly weighted quotients as a proof for all graphs.
