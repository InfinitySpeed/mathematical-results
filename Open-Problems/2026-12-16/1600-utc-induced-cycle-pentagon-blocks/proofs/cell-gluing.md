# An induced-cycle lower bound for arbitrary mixtures of three-polygon cells

Start with any finite cubic multigraph Q (parallel edges and loops allowed, the latter count twice in the degree). Replace each vertex by a cell of three vertex-disjoint cycles of lengths chosen from {3,5}. In a cell, leave exactly one vertex on each cycle as an external port. Pair the other vertices by matching edges between different cycles. External matching edges join the three ports according to Q, each port being used once. If Q has a loop it joins two distinct ports in that cell. The expanded graph is simple cubic. In type abc (a≤b≤c), the three internal matching multiplicities are ((a+b−c−1)/2,(a+c−b−1)/2,(b+c−a−1)/2), respectively.

Let N be the number of expanded vertices. Every graph in this class has c_ind≥17N/32. If Q is loopless, c_ind≥581N/1056. If all factor cycles are pentagons and Q is loopless, c_ind≥809N/1440. For a bridgeless Q the last two bounds strengthen to 207N/352 and 283N/480, respectively. All inequalities can be rounded up. These statements do not cover general pentagon factors or arbitrary cubic graphs.

## Local calculation

A port has state 0 (unselected), 1 (selected, already has two neighbors in its cell), or 2 (selected, has one neighbor inside and must use its matching edge externally). The exact local maximum size is recorded for each of the 27 vectors in {0,1,2}³; impossible states have value −1. An internal vertex, if selected, must have exactly two selected neighbors inside. Along an external edge the admissible pairs are 00,01,10,22. These conditions are precisely the definition of the induced subgraph being 2-regular. In particular every feasible local vector has an even number of 2s, by the handshaking lemma.

Number ports 0,1,2. For an 0/1 permission mask P let A(P) be the best value with no 2 and state 1 allowed only in P. For a red pair R, let B_R and C_R be the values with exactly those two states 2 and with the third state 0 or 1, respectively. The calculation exhausts all 8, 24, 192, 1728 cyclic matching charts for the four types: fix port 0 on each local cycle, partition the remaining cyclic positions into destinations by their forced multiplicities, and independently enumerate bijections on each pair of destination sets. The literal verifier checks all vertex subsets. Independent replay forms the cycle space of the local graph, or adds an edge between the two red ports and retains cycle-space terms using it. In either case it keeps a term only if the edge set is exactly the induced edge set on its incident vertices. The extra red edge is a temporary closure, not an actual mandatory edge in the global graph. All 52,704 table entries agree between the two methods (1,640,576 cycle-space terms in total).

## Random choices that always glue

Choose a uniformly random element of the binary cycle space of Q, and call its edges red. All other edges are blue. For each blue edge independently choose one of its two ends with probability 1/2, allowing state 1 only at that end. This is a choice of one half-edge even when both ends are in the same cell. The red edges require state 2 at both ends. At a cell of red degree zero select a local optimum allowed by its permission mask. At a cell of red degree two select an optimum at its red pair and with the appropriate permission at the remaining port. The table shows feasibility for every such event. The compatibility rule then proves that the gluing always gives an induced 2-regular subgraph.

Every bridge is blue and every nonbridge has red probability 1/2 (toggle a cycle containing it). If a cell has zero nonbridge ports it is always inactive. If it has two nonbridge ports their simultaneous selection has probability 1/2. With three nonbridge ports the three red pairs and the inactive alternative each have probability 1/4: even parity leaves those four possibilities and the three single-edge marginals determine their probabilities. These remain true with parallel edges. A loop contributes two nonbridge ports and forces the external edge at the third port to be a bridge.

For a loopless cell set V = sum_P A(P) over all eight masks, and D_R=B_R+max(B_R,C_R). In units of 1/32, the conditional local expectations given respectively zero, two (the pair R), and three nonbridge ports are 4V, 2V+8D_R, and V+4 sum_R D_R. For a cell with a loop at pair R, write W=sum A(P) over the four permission masks that select exactly one end of the loop and optionally the third port. Its expectation in the same units is 4W+8D_R. All numbers are computed with integers. The least expected values over matching charts are:

| Type | zero live ports | live 01 | live 02 | live 12 | three live ports | loop 01 | loop 02 | loop 12 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 333 |192|200|200|200|204|200|200|200|
| 335 |180|218|194|194|207|216|196|196|
| 355 |256|258|258|246|260|256|256|248|
| 555 |256|270|270|270|283|268|268|268|

There is a deterministic implementation via conditional expectations: choose the cycle-basis coefficients and then the edge-end permissions one bit at a time, keeping a branch with expected size at least that of its parent. At any cell the distribution of exposed red bits is an affine image of the remaining cycle coefficients on at most three coordinates; determine its tiny support by binary linear algebra. Sum its exact expectation over that support and the at most eight local permission assignments. Thus the method needs no exponential search in the number of cells.

## Global sums and bridges

Work component by component. Let a,b,c count cells with respectively zero, two, three nonbridge ports. If the component has a bridge, contract each component after bridge removal to a node of the bridge tree. Each of the a isolated live components is a degree-three node of that tree. Its leaves must be nontrivial components; each such leaf gives a distinct cell counted by b. A tree with at least a degree-three nodes has at least a+2 leaves, so b≥a+2. If Q is loopless, let B count its nontrivial live components. Each has at least two cells, so b+c≥2B. The tree degree sum gives 3a+b=2(a+B−1), hence b+c≥a+b+2 and c≥a+2.

With loops allowed, the displayed local expectation numerators exceed 17 times the respective cell sizes by at least −7, 7, 20 in the three categories. Thus b≥a+2 gives the 17/32 bound (if there are no bridges all cells are in category three). In the loopless case, for cell types 333,335,355,555 use base numerators α=177,180,232,256 respectively, plus 0,14,27 in the live categories. The table bounds each expected contribution below by this amount. From b,c≥a+2, or directly if there are no bridges, 14b+27c≥(41/3)(a+b+c). It follows that
\[
c_{\mathrm{ind}} \ge (572 m_{333}+581 m_{335}+737 m_{355}+809 m_{555})/96.
\]
Here m_t counts cells of type t. Comparing to cell sizes 9,11,13,15 yields the stated loopless coefficient 581/1056, and the pure pentagon coefficient 809/1440. With no bridges use the third-category entries directly to obtain the stronger coefficients. All statements follow because at least one glued outcome is at least its expectation. These are strength certificates, not claims that the worst-case coefficients are optimal.
