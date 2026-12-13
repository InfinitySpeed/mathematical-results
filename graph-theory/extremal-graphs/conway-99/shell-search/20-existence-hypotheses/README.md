# Twenty exact and computational tests for Conway 99 existence

13 December 2026 · InfinitySpeed · Unrefereed

Target: existence of a simple strongly regular graph with parameters (99,14,1,2), independently of any proposed grid-count upper bound. [Conway's original question](https://oeis.org/A248380/a248380.pdf), the refereed [Cesarz–Woldar automorphism study](https://alco.centre-mersenne.org/articles/10.5802/alco.418/), [Natal–Al-saadi v2](https://arxiv.org/abs/2610.16266v2) and the [Davis edge transport note](https://itsdavis.com/solved-conjectures/results/conway-99-transport/) provide baseline and prior art. No general solution is asserted, and the 112-grid upper bound is unchanged. Some of these tests are deliberately negative or reproduce known methods; conditional necessary constraints are not witnesses or exclusions of whole shell types.

## Five point-root tests

See [proofs and replay](root-rules.md).

1. Axis-factor cycles have length divisible by four — exact, universal.
2. Body-diagonal triangle tips avoid the two original axes — exact, universal; 40 possible support labels before further constraints.
3. Three-word Schur PSD alone — negative: all 35,560 eligible triples pass.
4. Far-triangle near-port transport — exact; with known grid axioms every root needs at least four far triangles repeating an axis.
5. The coupled point-root solver — exact and count-relaxed bounded models both UNKNOWN.

## Five remote-triangle packet tests

See [proofs and replay](triangle-packets.md). These use six prisms unless stated otherwise.

6. Single-face-coordinate cap: 1,346 of 570,560 normalized triples rejected by an earlier theorem.
7. Exact 18-port degrees and internal edge count e=6+d+2m.
8. Between-parent port matching capacities: 236,646 of 569,934 preliminary incidences excluded in the representative screen.
9. Agreement matrix coupling of interpacket edges: exact on all 19,683 abstract matrices; realizability not assumed.
10. Support moments and convexity force 3d+8m≤30: 1,728 further normalized triples rejected, with a unique integer histogram on the boundary m=3,d=2. Here m counts monochrome-face coordinates and d counts repeat-color coordinates.

## Five incidence and local topology tests

See [proofs and exact data](local-five.md).

11. Fixed Jordan forms for the 84-vertex adjacency matrix: rank 52 modulo 2 and rank 43 modulo 3.
12. Binary even-on-triangle point code: independently tested; explicitly weaker than Davis's posted rank result, not a new improvement.
13. Ternary triangle-coloring moment system: 108 of 629 arithmetic profiles survive, with 13 sorted class-size triples.
14. Exterior rows of an eight-point square core: all 35+7 profiles in the two tested scopes survive; no symmetric exterior completion implied.
15. Binary dependencies of fewer than 12 triangle columns: cubic dual; exact classification at sizes six and eight, size ten not classified.

## Five algebraic tests

See [proofs and exact replays](spectral-five.md).

16. Full-or-empty three-edge transport between the 20 remote triangles is impossible in a six-prism shell; at least one pair has a partial matching.
17. Universal ternary adjacency codes: both kernel and image have minimum nonzero weight at least 10 by direct counting.
18. The integral eigenlattice for eigenvalue 3 has squared norm at least 12; equality forces two disjoint anticomplete prisms.
19. An exact finite test excludes weight 10 in the ternary kernel, improving test 17 to **minimum weight at least 11** for the kernel, universally. Independent JavaScript and C++ agree on 231 template pairs, 59,310 congruent candidates and 1,230 codegree-feasible candidates, with zero survivors.
20. Exact nonbacktracking orbit arithmetic through length 512 gives no contradiction.

**Priority for a next pass:** Apply the universal ternary kernel condition during a candidate build; compile the packet-level agreement and degree capacities into pair-selection constraints before filling in complete adjacency matrices. A failed search is not a nonexistence proof.
