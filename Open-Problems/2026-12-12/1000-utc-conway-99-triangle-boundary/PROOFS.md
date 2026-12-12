# Triangle-to-core transfer identities

## Setup and direct combinatorial checks

Assume a strongly regular graph with parameters (99,14,1,2). Fix a triangle XYZ. Each vertex outside the triangle is adjacent to either exactly one triangle vertex or none, since the endpoints of a triangle edge have a unique common neighbor. Let the three sleeves A,B,C comprise respectively the 12 neighbors off the triangle of X,Y,Z, and let the 60 remaining vertices be the core. Write K and H for their induced adjacency matrices and U for the 36×60 boundary-core incidence matrix.

Each sleeve is a matching, since the neighborhood of a vertex consists of seven disjoint edges. Between any two sleeves there is one perfect matching: a vertex in A shares with Y exactly X and one vertex in B. Thus K is cubic, and its quotient on the three sleeve constants is J3. Each core vertex has exactly two neighbors in each sleeve by the count of its common neighbors with X,Y,Z. The two are never partners in a sleeve matching, since those have their unique common neighbor already at the triangle. Thus H is 8-regular and each boundary vertex has 10 core neighbors. Write S for diag(J12,J12,J12). From the adjacency identity restricted to the boundary and to mixed positions,
\[
 B:=UU^T=12I+2J-K-K^2-S,\qquad KU+UH=-U+2J.
\]
Every pair in a sleeve that is not a matching edge occurs in exactly one core row, because its two common neighbors include the corresponding triangle vertex. There are exactly 60 such pairs per sleeve.

## Component and prism projections

Let a component of K have m vertices in each sleeve (the equality follows because its cross matchings stay within it). For a component-indicator vector u centered by subtracting (m/12)1, one has Ku=3u, Su=0 and Ju=0. Hence Bu=0 and Uᵀu=0: every core vertex chooses exactly m/2 boundary neighbors in that component. So m is even. For m=2 the component is a triangular prism or K3,3, classified by whether the composition of the three cross matchings is identity or swap. The latter is impossible because two vertices on one side would have three common neighbors.

When a prism occurs, each core vertex chooses one of its six vertices. Its six core cells have size ten. Applying the mixed equation to a prism row gives, between these cells, the exact equitable quotient 2J6−I−K_prism. In particular every cell induces a matching, each pair of prism-adjacent cells carries a 1-regular bipartite graph, and each other cell pair a 2-regular one. Two boundary vertices in different prisms occur together in respectively one or two core rows when their sleeve colors are equal or distinct (use B with K and K² entries zero across components).

Consequently for k distinct prism components, the chosen sleeve in each prism gives 60 rows on a three-letter alphabet; each letter occurs 20 times in each position, and each pair-position table has diagonal 4 and off-diagonal 8. No letter occurs more than twice in a row. For k=3 this forces 24 rows of multiplicity type (1,1,1) and 36 of (2,1,0); for k=4 it forces 12 rows of type (2,2,0) and 48 of (2,1,1). These follow by counting equal position-pairs in a row (and give four rows with the omitted sleeve at a prescribed letter in the four-prism branch: in the residual component there are four same-sleeve nonmatched vertex pairs). Five prism components cannot occur without the sixth, by the remaining sleeve size.

Exactly four prisms leave one connected component with four vertices per sleeve. Its 60 core incidence pairs are a multigraph B with diagonal removed. Fix one of the prism components and its six core cells. Residual incidence pairs partition into six integral edge factors: a cell in sleeve s gives residual degrees 1 in sleeve s and 2 in each other sleeve, by the across-component formula. It cannot contain an edge joining two residual vertices both in sleeve s, because a core row would then have three neighbors in that sleeve together with the prism choice. The replay verifies that **every** boundary surviving connectedness and B≥0 still admits these six factors. This necessary condition alone does not distinguish any of those residual boundaries. Pair assignments to different prisms, full U, and H need to coexist; the witnesses do not assert any of these.

## Characteristic polynomial of the core

Write χ_M(x)=det(xI−M), and let c denote the number of boundary components. On the 33-dimensional complement of the three sleeve constants, B equals 12I−K−K². All eigenvalues of K lie in [−3,3], hence its only kernel on this complement is the eigenvalue 3, with multiplicity c−1. On the all-ones vector B has eigenvalue 60, and on the two sleeve contrasts it vanishes. Thus rank U = 35−c. If Kz=θz with z perpendicular to the sleeve constants and θ≠3, the mixed equation gives a nonzero H eigenvector Uᵀz of eigenvalue −1−θ, and preserves multiplicities on this space. The all-ones vector of H gives eigenvalue 8.

The remaining dimension is 25+c, the kernel of U. The core block of the global quadratic identity restricts there to H²+H=12I: J vanishes because this kernel is orthogonal to the all-ones vector by Uᵀ1=6·1. Its eigenvalues are 3 and −4. The trace contribution of the already determined space is 4c−26 (K has trace 0 and the omitted eigenvalues on the boundary are 3 with multiplicity c and 0 with multiplicity two, including the two sleeve contrasts). Trace zero forces multiplicities 18 and 7+c on ker U. Combining pieces:
\[
 \chi_H(x)=(x-8)(x-3)^{18}(x+4)^7\,
  \frac{\det((x+1)I_{36}+K)}{(x+1)^2}.
\]
This is a transfer formula for a hypothetical graph, independent of any reconstruction of the core.

## Cycles and pairs without core neighbors

Let T=C3(K), Q=C4(K), P=C5(K), which count undirected simple cycles. For all 60 core vertices the induced degree is 8. The preceding characteristic polynomial, or exact trace powers, yields
\[
  C_3(H)=32-T,\quad C_4(H)=171+3T+Q,\quad
  C_5(H)=1944+9T-4Q-P.
\]
For explicit checks, tr(K⁴)=540+8Q and tr(K⁵)=60T+10P. For any regular r-valent graph on n vertices, the corresponding H moment identities are tr(H³)=6C3, tr(H⁴)=nr(2r−1)+8C4 and tr(H⁵)=30(r−1)C3+10C5. For the fifth moment, a non-simple 5-walk has a unique triangle and one two-step backtrack; for every triangle the count is 30 plus 10 per edge incident to its vertices outside the triangle, or 30(r−1). Taking traces from the characteristic formula gives exactly the values claimed.

There is also a direct check on the fourth moment. Write X for the number of unordered core pairs sharing two boundary neighbors. A pair of boundary vertices has at most two common core neighbors, and a core pair cannot share more than two boundary neighbors. These X pairs therefore correspond bijectively to entries B[i,j]=2 for i<j. Using tr(B²)=6552+12T+8Q, B_ii=10 and sum_{i<j} B_ij=900 gives X=288+3T+2Q. The count of triangles with exactly two boundary vertices is 36−3T from cross edges; with exactly one boundary vertex it is 144+3T by counting the 360 mixed edges. This gives C3(H)=32−T directly. A nonedge of H with zero common boundary neighbors has exactly two core common neighbors; there are 150+X core pairs with zero common boundary neighbors (since total boundary overlaps are 36×binom(10,2)=1620), of which 240−(144+3T) are core edges. Dividing the remaining count by two gives C4(H)=171+3T+Q. Core pairs at graph distance at least three in H are exactly the X nonedges whose two global common neighbors are in the boundary. Since T is the number of fixed points of a permutation of the 12 sleeve positions, T≠11; in particular this core never has exactly 21 triangles.

## Exact four-prism experiment

Gluing four 6-vertex prisms leaves 12 boundary vertices. Label the cross A–B and B–C matches as identity; the C–A match is a permutation of four points. Three internal matchings each have three choices. Across 3³×4! = 648 labeled candidates, 12 residual graphs disconnect and 270 have a negative B entry. The 366 survivors fall into 24 orbits under the explicitly used subgroup (sleeve permutation and common index relabeling). This is not a claim that the subgroup equals full colored graph isomorphism. A direct, exact checker validates all 24 integer six-factor witnesses. The independent JS reconstruction enumerates all 648 input configurations and reproduces every class weight; integer powers certify the cycle transfers on each. There are ten projected joint signatures for (C3(H), C4(H), C5(H)); see the replay output. These are necessary signatures of that branch, not realizations of H or of a full 99-graph.
