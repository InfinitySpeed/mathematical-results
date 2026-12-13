# Exact three-edge-cut reduction at order 41

**Result.** In any simple minimum-degree-three Erdős–Gyárfás counterexample on 41 vertices, the smaller shore of a nontrivial three-edge cut is either a triangle or one of three marked graphs: the two order-seven forms and the asymmetric order-eight form in [the catalogue](catalogue.json). The symmetric order-eight and order-fifteen forms are eliminated here. Consequently the smaller shore is never of order 9 through 20. This is not a proof of the order-41 bound. The remaining graph need not have a three-edge cut at all.

## Coverage of the small shore

Such a graph would be 3-vertex-connected by the [two-vertex separator reduction](../two-vertex-separators/README.md), so also 3-edge-connected. Both shores of a three-edge cut must therefore be connected (otherwise the component cuts on one side would total at least six edges). A shore cannot have one vertex except for the trivial cut at a degree-three vertex; that case is excluded when referring to a **nontrivial** three-edge cut, and a two-vertex shore has at least four leaving edges. For a nontrivial cut the three edges land at distinct ports on each shore: if they landed on at most two vertices, deleting those would separate the remaining vertices on that shore. An order-three shore must be a triangle. At orders 4 through 20, each port on the smaller shore has degree at least two in the shore. If any had degree at least three, the shore would have at most two defects and therefore a forbidden cycle by the previously checked finite lemma. So all three ports have degree exactly two in the shore, and all other vertices have degree at least three, without requiring cubicity.

The exact finite enumeration gives 2 marked graphs at order 7, 2 at order 8, 1 at order 15, and zero at all other orders 4–20. A second encoding uses a direct degree clause system and an explicit C4 ban, then enumerates without C8: its 592 reported graphs give 587 independently checked C16 witnesses and exactly the same five labelled survivors. The two searches share the native symmetry engine. No standalone LRAT coverage claim is made for this finite catalogue.

## Eliminating the symmetric order-eight shore

Across a three-edge cut a simple cycle crosses either zero edges or exactly two. In the latter case its length is p+q+2, where p and q are simple port-to-port path lengths on the two shores, for matching pairs of ports. In the symmetric order-eight form every pair has all lengths 2 through 7; the first order-seven form has exactly lengths 2 through 6 for every pair. Substitute this smaller form, reattaching the three edges to matching ports. Minimum degree at least three is preserved. No new dyadic cycle appears internally; any dyadic crossing cycle in the new graph would also lift through a path of the same length in the old shore. This would give a counterexample on 40 vertices, contrary to [Ducoffe–Dumitru, Theorem 5.1](https://arxiv.org/abs/2609.28594).

## Eliminating the order-fifteen shore

Label the ports 0,1,2. The catalogue gives every length from 3 to 14 for pairs 01 and 02, and every length from 5 to 14 for pair 12. By the crossing length formula, the outside shore has no port-to-port path of lengths 1 through 11 for pairs 01 and 02, nor 1 through 9 for pair 12. Thus the port distances are at least 12, 12 and 10 respectively. The outside has 26 vertices. Take the closed balls of radii 5, 5 and 4 around the three ports (put the radius 4 at port 2). They are disjoint by those distances.

Each ball has a path from its center to its outer layer (other ports are farther and the shore is connected). If one had more than 21 vertices, even the path-size lower bounds of the other two would make the total exceed 26. Otherwise, none of its nonzero distance layers can be a singleton. The first layer has at least two vertices because a port loses only one incidence at the cut. For a singleton layer of radius r≥2, the smaller closed ball of radius r is connected, has at least four and at most 21 vertices, and only its root port and that singleton could have degree below three. The two-defect finite lemma (with leaf peeling, as in the linked reduction) would give a forbidden cycle. Hence the ball-size lower bounds are 11, 11 and 9. Their sum 31 exceeds 26, a contradiction. This argument also rules out this particular shore in any 3-vertex-connected power-free graph of minimum degree three with at most 45 vertices.

## Reproduction

The C4/C8/C16 enumeration is `python search.py 4 20`, the separate short-cycle census is `python independent.py 4 20`. Both expect the pinned EG/SMS runtime and Python builder, as in the adjacent [global solver](../global-certificate/README.md). `python path_profiles.py` reconstructs the catalogue and port path lengths from the native logs, and `python substitution.py` checks the allowed replacements including port permutations. The exact degrees and path sets are in `catalogue.json`; the two summary formats are respectively `order, native result, survivors` and `defects, order, C4/C8-free count, checked C16 count, surviving count`.

`search_remaining.py` is an additional single formula for the three surviving
nontriangle shapes: a selector fixes each small shore and its three outside
attachments, all other edges remain variables. This has a different color
partition from the unrestricted global search. With `EG_GLOBAL_CODE` set
to the directory containing the adjacent auditors, `audit_joint.py` validates
its graph and symmetry records. The additional search is not an exhaustion receipt.

## Joint quotient constraint

[Disjointness and the four-shore bound](joint-quotient.md) prove that at most four nontriangle smaller shores can coexist. This uses the catalogue above, independent port-path checks, and two exact quotient censuses; it does not close order 41.
