# Half-order induced-cycle conjecture: three-polygon cells

**Verified on 16 December 2026.** A finite simple cubic graph is formed from arbitrary three-polygon cells. In each cell, each polygon is a triangle or pentagon, three vertices (one per polygon) are external ports, and the other vertices are matched between distinct polygons. Pair these ports in any manner to finish the graph. The quotient Q is cubic, possibly with parallel edges or loops. The result covers arbitrarily many polygons and allows the four cell types to be mixed without constraints.

| Scope | Induced union of cycles contains at least this fraction of all original vertices |
|---|---:|
| All these cubic graphs, including loops in Q | 17/32 = 53.125% |
| Loopless Q, mixed cells | 581/1056 > 55.01% |
| Loopless Q, pentagon-only cells | 809/1440 > 56.18% |
| Bridgeless Q, mixed cells | 207/352 > 58.80% |
| Bridgeless Q, pentagon-only cells | 283/480 > 58.95% |

For the mixed loopless class the proof gives the more informative count-by-type bound: (572 m333 + 581 m335 + 737 m355 + 809 m555)/96 vertices. All lower bounds may be rounded up. These cover nontrivial cubic graphs with pentagonal factor cells, not general graphs with a pentagon factor. No optimality claim for any coefficient.

The construction uses a uniformly random even edge set in the quotient and a fair choice of permitted endpoint of each unused edge. The exact local table gives a legal choice of original vertices at each cell; the gluing cannot create chords or edges between cycle components. A bridge-tree argument improves the universal average, and conditional expectations give a deterministic construction. See [the full proof](proofs/cell-gluing.md).

Two independent local algorithms (literal vertex subsets versus enumerated cycle spaces with temporary edges) agree on 52,704 exact entries, covering 1,952 matching charts. The second runs over 1,640,576 cycle-space terms. The [single replay](verification/pentagon-cells.js) independently validates 800 expanded graphs, including loops and actual bridges. Run `node verification/pentagon-cells.js`. [The dated public baseline](README.md) distinguishes the original conjecture and the already established triangle/square factor subclass. [Four iterations](hypotheses.md): 17 tested, 33 untested. The unrestricted half-order conjecture of Henning–Joos–Löwenstein–Sasse remains open.
