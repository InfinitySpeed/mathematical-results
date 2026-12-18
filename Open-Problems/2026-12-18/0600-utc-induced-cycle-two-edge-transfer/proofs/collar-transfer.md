# Two-terminal reductions and exact collar recurrence

Let c(G) denote the maximum number of vertices inducing a disjoint union of cycles, allowing the empty set. All graphs are finite and simple. For a two-terminal graph B with distinct terminals a,b of degree two and other vertices cubic, define (A00,A10,A01,A11,R). The first four entries are the maximum sizes of induced 2-regular sets with precisely the indicated terminals selected. R requires both terminals selected with induced degree one, and all other selected vertices of degree two. An infeasible entry is minus infinity.

## Exact 2-edge join and replacement

Join B and C by matching their terminals (reorder labels for the other matching). Either neither cross edge lies in the chosen induced subgraph or both do: each cycle crosses a cut an even number of times. With neither, the selected terminal subsets must be disjoint in aligned coordinates, otherwise the omitted cross edge is an induced chord or join. Both used requires R on both sides. Conversely all such assignments glue. Thus
c(join) = max(R_B+R_C, max_{i & j=0}(A_i(B)+A_j(C))).
This is exact, not just a constructive lower bound.

If B replaces an edge uv of a simple cubic graph G, define
K = min(R, max(A00,A10), max(A00,A01)).
Then c(new G) >= c(G)+K. Indeed a selected set in G uses uv exactly when it selects both endpoints, and then it lifts using the two-terminal route. With one endpoint selected use an internal cycle set avoiding the connected port; with neither selected the same bound applies. Replacing separate edges uses the same argument successively, even if they share a vertex. Hence K >= |V(B)|/2 suffices for an inductive reduction, whenever removal of the block and restoration of the outer edge leave a smaller simple cubic graph. The theorem makes no claim when restored endpoints coincide or are already adjacent. For the diamond, the signature is (0,3,3,-infinity,3), so the increase is at least three for four new vertices.

A bounded exact census gives K>=n/2 for every gadget obtained by deleting a marked edge from a connected cubic graph of order n=4,6,8. Counts of labeled cubic graphs are 1, 70, 19,320; the marked-edge scans have sizes 6, 630, 231,840. To independently audit coverage of small labeled graphs, the enumeration assigns every future neighbor of the smallest unresolved vertex, so every labeled cubic adjacency matrix is output once, and an explicit flood fill checks connectivity. For every subset the routine counts the induced degrees independently of the join rule; 19 distinct ordered signatures, distinguishing n, result. In particular an unrestricted smallest counterexample cannot have a 2-edge cut with both shores cappable by a simple edge and one shore of order at most eight. This is not a global order bound.

There is no general superadditivity by the values of the two original cubic pieces: the two marked order-eight instances with adjacency masks [14,21,35,81,138,196,168,112] and marks uv=(0,1) versus (2,5) have signatures (4,6,6,5,4) and (4,3,3,6,6). Their join has value 10, whereas each closed piece has value 6. The literal exhaustive join check agrees.

## Adding a collar

A collar adds new terminals x,y, the edge xy and the two edges xa,yb; a,b cease to be terminals. Put M=max A_i and A=A00. The new signature is
(M, -infinity, -infinity, 2+R, 2+A).
With exactly one new terminal selected it has at most one neighbor, so a closed cycle is impossible. With both new terminals selected in a closed set, the old terminals must supply both external edges and therefore use R. With both as a route, xy already fills both degree-one quotas and excludes both old terminals. With neither, use M. Repetition gives M_k=max(M_{k-1},4+M_{k-3}) for k>=3, with M_1=max(M_0,2+R_0), M_2=max(M_1,4+A_0), A_k=M_{k-1} for k>=1, and R_k=2+M_{k-2} for k>=2. Accordingly M_k is the maximum over j=0,1,2 with j<=k of w_j+4 floor((k-j)/3), where (w_0,w_1,w_2)=(M_0,2+R_0,4+A_0).

If the starting gadget B has K>=h=|V(B)|/2, then M_0>=h and R_0>=h. After k collars it is safe for k=2 and every k>=4. Indeed its new K_k is min(M_{k-1},2+M_{k-2}); retaining the j=0 and j=1 terms in the closed formula gives the lower bound h+k+q-2 if k=3q>=3, h+k+q-1 if k=3q+1>=4, and h+k+q if k=3q+2>=2. One collar is not generally safe: the diamond yields R_1=2<3. For the 19 capped signatures of orders at most eight the exact formula additionally certifies k=3 (and strict surplus for every k>=4: check k=4,5,6 and use the increase of four in K for three more collars, valid for K from k>=4). Literal subset replay independently checks four successive collars on each signature. The safe-gadget theorem and collar formula apply to any host size, but do not rule out irreducible cores without these cuts.
