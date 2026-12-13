# Power-of-two cycles at pathwidth at most five

**Theorem.** A nonempty finite simple graph of minimum degree at least three and pathwidth at most five contains a simple cycle of length 4, 8, or 16. The length 16 cannot be dropped even at pathwidth four: an explicit graph on 33 vertices has minimum degree three, pathwidth at most four, no cycles of lengths 4 or 8, and a 16-cycle. In fact, 33 is the first accepting order of the width-four search that forbids only 4 and 8.

The baseline found on 12 December is [MathLab, *Power-of-two cycles in Petersen covers and sparse graphs*, Theorem 3.1](https://hexagonmath.org/pdf/2612.01080v1), which proves the case of pathwidth at most three with lengths 4 or 8. The argument below certifies widths four and five and reproduces width three as a control.

## Proof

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

## Replay

Compile the C++ sources with C++20 and use Node.js and Python 3 for independent checks.

```sh
c++ -O3 -std=c++20 native.cpp -o native
./native 3 10000 4 8
./native 4 10000 4 8 16
./native 4 500000 4 8
node independent-pw4.js
python3 verify_witness.py
c++ -O3 -std=c++20 native5.cpp -o native5
./native5 5 200000 4 8 16
node js5.js
```

This directory deliberately preserves the pathwidth theorem only. The older auxiliary-deficit results and all unfinished runs remain in the source research dossier.
