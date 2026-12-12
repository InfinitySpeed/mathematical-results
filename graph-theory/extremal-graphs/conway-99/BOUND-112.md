# At most 112 induced rook grids in a Conway graph

12 December 2026 · InfinitySpeed · Unrefereed

**Theorem.** A strongly regular graph with parameters \((99,14,1,2)\), if it exists, has at most **112** induced \(3\)-by-\(3\) rook grids. This improves the previous bound of 114. The proof does not split the 114 endpoint into cases and does not use a solver or a new numerical certificate.

A *line* is a triangle and a *red* line lies in six grids. We use the established [grid axioms](https://github.com/1337isnot1337/conway-99/blob/main/research/grids-and-triangles/grid_intersections.md), [two-red-axes theorem](K4-AXES.md), and [grid charge and core bounds](endpoint-114/README.md).

## 1. No two red lines are anticomplete

Let \(A\) be the adjacency matrix and \(W=3I-A+J/9\), where \(J\) is the all-ones matrix. This matrix is positive semidefinite: it is zero on the constant vector and on the 3-eigenspace, and equals \(7I\) on the \(-4\)-eigenspace. The eigenvalues follow from \(A^2=12I-A+2J\). Put \(x_L=W^{1/2}\mathbf1_L\) for any line \(L\). Then
\[
 \|x_L\|^2=4,\qquad
 x_L\cdot x_M=1-k\quad\text{for disjoint lines with \(k\) cross edges}.
\]
In particular a perfect three-edge matching gives inner product \(-2\), and no edges gives inner product \(1\). If two different lines intersect, the inner product is zero: they intersect in one point and have exactly four ordered adjacency contributions between their indicator vectors.

Fix a red line \(T\). The six grids containing \(T\) have disjoint off-line sets, and cover its whole 36-vertex exterior neighborhood. Each set is a triangular prism whose two faces \(U_i,V_i\) are the other two lines parallel to \(T\), for \(1\le i\le6\). There are no edges between different prisms. Indeed, writing \(N\) for that exterior neighborhood gives \(A\mathbf1_T=2\mathbf1_T+\mathbf1_N\); the adjacency identity shows that every vertex of \(N\) has exactly three neighbors in \(N\), all supplied by its prism.

Consequently the six vectors \(d_i=x_{U_i}-x_{V_i}\) are mutually orthogonal, each with squared norm 12, and all are orthogonal to \(x_T\). For the latter, both faces are perfectly matched to \(T\); between different prisms all four cross inner products are \(1\). **The faces \(U_i,V_i\) need not be red.**

Now suppose a red line \(S\) is anticomplete to \(T\). We recall why \(S\) is perfectly matched to exactly one face of each prism, and is anticomplete to the other. The grid \(T\cup U_i\cup V_i\) perfectly dominates exterior vertices. The three neighbors in it of the vertices of \(S\) are distinct: a repeated neighbor would give an edge of \(S\) a second triangle. They lie in the two-row prism, which has independence number two, so some two of these images are adjacent. The corresponding matched square lies in a grid because its edge on \(S\) is red. Within that grid the opposite sides of the square lie on parallel triangles, with their tips matched. The source triangle is \(S\) and the target triangle lies in the original prism by uniqueness of the triangle on the image edge. It is therefore \(U_i\) or \(V_i\). All vertices of \(S\) already see that matched face, so see none of the other face.

It follows that \(x_S\cdot x_T=1\) and \(|x_S\cdot d_i|=3\) for all six \(i\). Orthogonal projection gives the contradiction
\[
 4=\|x_S\|^2\ \ge\ \frac{1^2}{4}+6\frac{3^2}{12}
 =\frac{19}{4}.
\]
Equivalently, if \(M_i\) is the matched face and \(N_i\) the other face, the integer vector
\(4\mathbf1_S-\mathbf1_T+\sum_i(\mathbf1_{M_i}-\mathbf1_{N_i})\)
has \(W\)-quadratic value \(-12\).

## 2. A global bound on the number of grids

Let \(R\) be the number of red lines. Let \(C\) be the graph on them joining pairs perfectly matched by three edges. Two disjoint triangles have cross edges forming a matching, since an exterior vertex has at most one neighbor in a triangle. Two cross edges between red triangles give a square on a red edge; the same grid argument as in Step 1 forces the two tips to be matched, so there are three cross edges. By Step 1, every off-diagonal inner product of red-line vectors is zero or \(-2\), the latter precisely on \(C\). Their Gram matrix is \(4I-2A_C\). Testing this matrix on the all-ones vector gives
\[
 |E(C)|\le R.
\]

For each grid let \(a,c\) count the red lines in its two directions. Its parallel red pairs contribute \(\binom a2+\binom c2\) to \(E(C)\). Conversely a perfectly matched red pair belongs to just one grid by the same red-square argument, so this counts each edge once. Its perpendicular red pairs contribute \(ac\) to \(N_2\), the number of vertices on two red lines. This also counts each exactly once because there are at most two red lines per point and two red axes determine a grid. For each grid,
\[
 a+c\le 1+\binom a2+\binom c2+ac .
\]
Summing and counting six grid incidences per red line gives
\(6R\le g+|E(C)|+N_2\le g+R+N_2\).

Let \(Z\) count vertices on no red line. Since \(3R=99-Z+N_2\), we obtain
\[
 5R\le g+N_2
 \quad\Longrightarrow\quad
 5Z\ge495-3g+2N_2.
\]
If there is no core grid, the earlier analytic grid charge is \(63g\le7227-4Z\), including the residual charge of four per zero-red vertex. Eliminating \(Z\) gives the promised direct contradiction above 112:
\[
 303g\le34155-8N_2\le34155<303\cdot113.
\]
If there is a core, the previously established core bound already gives \(g\le112\). This proves the theorem.

The earlier work classifies further necessary conditions but is not needed to split this proof into parameter slices. In particular this is a bound on the number of grids, not a proof of nonexistence of the Conway graph; no graph attaining 112 is asserted.
