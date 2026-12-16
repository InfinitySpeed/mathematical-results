# Hypothesis ledger

Four adaptive rounds, 13 tested, 37 not tested. See [proofs and controls](RESULT.md). `Refuted applicability` rejects that shortcut, not the theorem.

- H1: **Sharp k=2, degree two** — Literal six-vertex cycle-pair exclusion; refuted.
- H2: **Sharp k=3, degree three** — Eight vertices and no digons; refuted.
- H3: **All four capacities at least k** — Proved k base 4-cycles.
- H4: **Adjacent small pair may have size below k−1** — Refuted by outgoing sum inequality.
- H5: **Small A and B can be handled without a residual solver** — Proved one diagonal triangle and k−1 opposite-pair triangles.
- H6: **Small D and A admit the reverse compensation** — Proved k−1 triangles followed by forced C→A triangle.
- H7: **A small, opposite C large** — Proved triangle-first greedy extension.
- H8: **Consume every available small-side C before applying the 2t−2 bipartite theorem** — Refuted applicability via three skinny residual controls; fewer than 2t vertices on one side.
- H9: **Two opposite-directed arcs can be reserved together** — Proved under two out-neighbors per vertex.
- H10: **One reserve per small side is sufficient at residual t≥2** — Proved exact handoff to 2t−3 and verified witnesses.
- H11: **Two red and one blue arcs can be reserved at bipartite out-degree two** — Proved and cross-checked exhaustively in small matrices.
- H12: **Residual t=1 with no bipartite completion** — Proved by 2:1 exchange after k−3 preliminary cycles.
- H13: **Allow missing A–C edges when a minimum-sized part lies there** — Proved by inspecting all uses of A–C in the construction.

## Not tested in this occurrence

- H14: Sharp δ for k=4.
- H15: Sharp δ for k=5.
- H16: Sharp δ for every k≥6.
- H17: Uniform δ≤2k−3 for k≥4.
- H18: Classification of k=3 extremizers at δ=3.
- H19: Classification of k=2 extremizers at δ=2.
- H20: Sharp count of triangles in a maximum packing.
- H21: Block orientations with one of four consecutive pair directions reversed.
- H22: Quantify how many cyclic-forward arcs can be absent while retaining threshold.
- H23: Bounded missing forward arcs per vertex.
- H24: Missing arcs on both opposite pairs.
- H25: Missing arcs only on B–D when the minimum part is A.
- H26: Permitting symmetric pairs on the consecutive blocks.
- H27: Good behavior under contractions in one part.
- H28: Composition with nontrivial strongly connected parts.
- H29: Cycle packing meeting a distinguished subset of A.
- H30: Avoid a prescribed vertex in each part.
- H31: All maximum packings with a prescribed length multiset.
- H32: Independent-set replacement preserving packing.
- H33: Packing weighted by selected terminal usage.
- H34: Fractional-to-integral optimum for this class.
- H35: Fixed-parameter exact optimization in smallest part.
- H36: Algorithm with time polynomial in k and all input sizes.
- H37: Optimality of triangle-first greedy beyond its proven regimes.
- H38: Cyclic five-block analogue.
- H39: Cyclic six-block analogue.
- H40: All oriented one-step/two-step block cycles.
- H41: Perturbation of four-block packing by a host ear.
- H42: Disjoint cycles under simultaneous out- and in-degree floors.
- H43: Trade surplus degree for shorter cycles.
- H44: Exact extremal threshold for equal parts with arbitrary large k.
- H45: Nonuniform lower bounds by part.
- H46: Whether all four-partite tournaments admit the same degree savings.
- H47: Prescribed matching included in triangles.
- H48: Vertex deletions prior to certificate construction.
- H49: Generalization to multipartite tournaments of larger order.
- H50: Sharp obstruction for arbitrary block-quotient width.
