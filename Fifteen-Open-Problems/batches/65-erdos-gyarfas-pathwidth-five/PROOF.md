
# Erdős–Gyárfás: a pathwidth-five theorem and a stronger minimal-counterexample restriction

**Status, 12 December 2026.** The general conjecture is not proved or refuted here. The following two restrictions are independently replayed. This dossier records verified partial results, not a solution of the general conjecture or a priority claim.

**Theorem A.** A nonempty finite simple graph of minimum degree at least three and pathwidth at most five contains a simple cycle of length 4, 8, or 16. The length 16 cannot be dropped even at pathwidth four: an explicit graph on 33 vertices has minimum degree three, pathwidth at most four, no cycles of lengths 4 or 8, and a 16-cycle. In fact, 33 is the first accepting order of the width-four search that forbids only 4 and 8.

The baseline found on 12 December is [MathLab, *Power-of-two cycles in Petersen covers and sparse graphs*, Theorem 3.1](https://hexagonmath.org/pdf/2612.01080v1), which proves the case of pathwidth at most three with lengths 4 or 8. The argument below certifies widths four and five and reproduces width three as a control.

**Theorem B.** Choose a hypothetical counterexample of minimum order, then minimum size. Let h count vertices of degree at least four and ell those of degree three. Then ell−2h>=7. For h>=14 the bound is at least 8; for h>=16 it is at least 9. The all-orders assertion for small h uses the already reported finite verification through order 40 in [Ducoffe and Dumitru, arXiv:2609.28594](https://arxiv.org/abs/2609.28594); the h>=11 part does not rely on that verification. The earlier uniform bound in their Theorem 3.7 is ell−2h>=3. The possible extremal case ell−2h=7 now requires h=12 or 13 and order 43 or 46, by the combination of these restrictions. Not all graphs on 41–63 vertices have been certified.

## Proof of Theorem A

Take a vertex ordering of vertex separation at most b, the standard equivalent of pathwidth at most b. At each prefix the vertices with a neighbor in the suffix are its frontier. One can retain a set of exactly b active vertices after the first b introductions, padding it with vertices having no future neighbors. At a subsequent introduction, only the b previously active vertices can be adjacent to the new vertex. At least one of the resulting b+1 vertices can be forgotten because the true frontier has size at most b. Verify that a forgotten vertex already has degree at least three; it has no future neighbors. Check the same requirement at termination on the remaining active vertices. For b=5 the only possible minimum-degree-three input on fewer than five vertices is K4; it has C4.

For an active set of b labeled vertices and a partial graph, store:
1. The degree of each active vertex, capped at three.
2. For every simple linear forest F on these labels, the set of attainable total lengths up to L=max(forbidden cycle lengths)−2. An edge of F stands for a simple path between its endpoints, with no active vertex in its interior. All representing paths must have disjoint interiors. Their total number of graph edges is the stored length. F may be empty (length zero) or use multiple path components. The paths in a shared-endpoint chain may meet only at those active endpoints.

The initial prefix simply has b active vertices and no interior vertices. Enumerate all graphs on them with no forbidden cycle, and mark the forests they contain with their edge counts. Capped degrees are exact for the degree-three acceptance test.

On introducing a new vertex w, enumerate its whole neighbor subset N in the current active set. A new forbidden cycle must contain w, and consists of two incident edges plus a simple old path between some u,v in N. The latter is exactly a single path-component forest with endpoints u and v, possibly with further old active vertices internal to its skeleton. Reject precisely when a stored length equals a forbidden length minus two. This tests all cycles, not just induced ones.

For remaining states try each possible forgotten vertex with its capped degree three. To compute its new forest summary, enumerate an old forest and a submask of N to be used in the representing paths. Their union on the enlarged label set must still be a linear forest. The forgotten vertex either is unused (degree zero in this abstract forest) or is interior on a path (degree two): in the latter case suppress it in the skeleton. Degree one is not allowed, since each component's ends must remain active. Add the number of used new edges to the prior total length; do not subtract a path edge when suppressing a label. Truncating to L is safe because graph length can never decrease by these transitions. This operation is exact: in one direction combine the old disjoint representatives with the selected new edges; in the other, split any target paths at all old/new active vertices and remove the selected new edges, leaving precisely an old forest realization. Thus no distinction affecting future forbidden cycles or degrees is lost by merging equal summaries. Relabeling the active set likewise does not affect reachable options.

Finally exhaust reachable summaries modulo permutations of active labels. An accepting summary would have all active degrees at least three. Neither exhaustive closure below has one; a truncated run is never used for emptiness.

| Width | Forbidden lengths | Reachable summaries | Permitted transitions tried | Accepting summary |
|---:|:---|---:|---:|:---|
| 3 | 4,8 | 12 | 18 | none |
| 4 | 4,8,16 | 535 | 1,682 | none |
| 5 | 4,8,16 | 107,185 | 425,660 | none |
| 4 | 4,8 | 321,631 generated before first hit | 2,349,174 before first hit | order 33 |

Independent concretely realized verification at width four does not use the recurrence for forest lengths: it retains one whole partial graph per summary and enumerates its simple boundary-avoiding paths, merging disjoint interior sets to build every sketch. It gives the same 535 states and 1,682 transitions. The width-five closure agrees between separate C++ and JavaScript implementations of the exact transition recurrence. For the width-four 33-vertex witness, independent direct cycle enumeration finds no 4- or 8-cycle and exactly 429 cycles of length 16 (counting an unoriented cycle once). The included width-four ordering is checked against every edge. Unfinished runs at width six, including cubic-only, were stopped at their stated caps and establish no exclusion.

## Proof of Theorem B

Use [Ducoffe and Dumitru, Lemmas 3.2 and 3.5](https://arxiv.org/html/2609.28594v1): vertices of degree at least four are independent; each degree-three vertex has at most two high neighbors. Build the auxiliary graph M on the h high vertices by making one edge for each low vertex with exactly two high neighbors. M is simple, 2-degenerate, and has no cycle of power-of-two length. Briefly, parallel edges would lift to C4; simple cycles lift to twice their length; and a subgraph of M of minimum degree at least three would be a smaller counterexample.

With a_i the numbers of low vertices with i high neighbors, |E(M)|=a_2, and
`4h <= a_1+2a_2 <= ell+|E(M)|`. In particular ell−2h>=2h−|E(M)|.

Every 2-degenerate graph has an ordering built by adding one vertex at a time with zero, one or two old neighbors. For a prefix on j>=2 vertices define its deficit to be 2j−3 minus its edge count. The deficit never decreases, since one new vertex adds at most two edges. Hence a finite census can rule out a deficit cap for all larger orders once one prefix level is empty. Enumerate all distinct extensions from both two-vertex starts. At a two-neighbor extension forbid an old simple path of length 2, 6, or 14 between those neighbors: such a path creates respectively a 4-, 8-, or 16-cycle. Deduplicate only by exact graph isomorphism, which preserves mutations and cutoff. We used two independent implementations: canonical labeling by equitable refinement and exhaustive individualization, and explicit isomorphism testing via adjacency-preserving backtracking.

| Deficit cap | Last nonempty level (graphs) | First empty level | Consequence at and above empty level |
|---:|:---|---:|:---|
| 3 | 10 (14) | 11 | edge count of M<=2h−7 |
| 4 | 13 (10) | 14 | edge count of M<=2h−8 |
| 5 | 15 (168) | 16 | edge count of M<=2h−9 |

The table and the incidence inequality prove the asserted bounds for h>=11. For h<=10, the published order-40 verification gives n>=41, so ell−2h=n−3h>=11. If ell−2h=7, then h<=13 by the second row, while n>=41 excludes h<=11.

## Replay

From this directory, compile the implementations with C++20 and use Node.js and Python 3 (no additional libraries):

    c++ -O3 -std=c++20 native.cpp -o native
    ./native 3 10000 4 8
    ./native 4 10000 4 8 16
    ./native 4 500000 4 8 > native48.out
    node independent-pw4.js
    python3 verify_witness.py
    c++ -O3 -std=c++20 native5.cpp -o native5
    ./native5 5 200000 4 8 16
    node js5.js
    for d in 3 4 5; do node auxdeg.js "$d" 20000; python3 aux-independent.py "$d" 18; done

The remaining work is not a last numerical check: graphs of pathwidth at least six are not covered, and the degree-density restriction by itself does not reduce every possible counterexample to small pathwidth.
