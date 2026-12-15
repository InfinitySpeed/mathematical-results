# Literature gate: hypercube square saturation (2026-12-15 16:00 UTC)

For d≥2, minimize the number of edges in a spanning subgraph of Q_d which contains no square but in which adding any missing cube edge creates a square. The exact limiting constant and a matching asymptotic upper and lower bound are open in the literature located here.

- [Johnson–Pinto, arXiv:1406.1766v2](https://arxiv.org/html/1406.1766), Sections 4.2, 5 and 6: upper bound <10·2^d, with ≤6·2^d in some dimensions; their Theorem 7 gives (3/2−o(1))2^d as a lower bound even for square semisaturation. The earlier proposed positive cube-edge-density limit is false.
- [Morrison–Noel–Scott, Saturation in the hypercube and bootstrap percolation](https://people.maths.ox.ac.uk/scott/Papers/cubesat.pdf), Theorem 1.4 and Section 4.1: order Θ(2^d) for each fixed target-cube dimension. Exact weak saturation is a different question; it does not give the requested strong saturation number.
- [Discovery Net, arXiv:2612.06715](https://arxiv.org/html/2612.06715), Table 3 explicitly lists an unaudited candidate constant 5183640/2874791. This is a comparator, not a peer-reviewed baseline or a resolution. The experiment below targets a different statement: necessary period-group rank and edge-density tradeoffs for translation-invariant constructions, not a new unconditional constant.
- Alternate searches included maximal C4-free subgraphs, Santolupo, d-dimensional cube Q2 saturation, strong vs weak and periodic/linear-code constructions; no general closure found. No claim is made that every rank condition is absent from unpublished work.

An improvement here would be an exact obstruction to a class of periodic constructions, not a proof of the unrestricted optimum.
