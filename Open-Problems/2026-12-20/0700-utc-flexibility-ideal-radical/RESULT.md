# Radicality of flexibility ideals

**Result.** In Definition 4.9 of [Grinspan, arXiv:2612.29105v1](https://arxiv.org/html/2612.29105v1), the flexibility ideal is radical for every connected graph with \(n\ge2\) vertices and \(2n-3\) edges, for every spanning tree. The ideals for different trees are equal, not merely equal up to radical. In fact the affine slope ideal is geometrically radical over every field and is real radical over \(\mathbb R\). This answers Question 4.10 affirmatively. For Laman graphs with \(n\ge3\), the ideal has height two, its quotient is Cohen–Macaulay, and the degree of the flexibility variety is \(\binom{n-1}{2}\).

The decisive input is the established theorem of [Conca, De Negri and Gorla](https://arxiv.org/pdf/1608.08942), Main Theorem (1) and Corollary 1.19, on maximal minors of row-graded matrices of linear forms. It applies before taking tree coordinates, after homogenizing the slopes separately for each edge. We do not claim a new determinantal radicality theorem.

## 1. Intrinsic presentation, at the level of ideals

Work over \(S=k[m_e:e\in E]\). Orient the graph, delete one vertex column from its signed edge-by-vertex incidence matrix \(B\), and set \(D=\operatorname{diag}(m_e)\). Write \(A=[B\mid DB]\). For a spanning tree \(T\), order its rows first, and let \(B_T\) be the square tree submatrix, with determinant \(\pm1\). (For example, peel leaves other than the deleted vertex.) Write \(F=E\setminus T\) and \(C=B_FB_T^{-1}\). The row \(C_f\) expresses the edge difference on \(f\) as a signed sum of differences on the unique tree path from its tail to its head. With Grinspan's convention of traversing the fundamental cycle in the direction of \(f\), \(c^T_{ef}=-C_{fe}\); thus their Definition 4.4 is \(M_T=D_F C-C D_T\).

Right-multiply \(A\) by \(\operatorname{diag}(B_T^{-1},B_T^{-1})\), then subtract \(C\) times the tree rows from the other rows in the first block, and clear the upper-right block by an invertible block column operation. This gives
\[
[A]\ \sim\ \begin{bmatrix}I_{n-1}&D_T\\ C&D_FC\end{bmatrix}
\ \sim\ \begin{bmatrix}I_{n-1}&0\\ 0&M_T\end{bmatrix}.
\]
All the operations are invertible over \(S\). Maximal minors are preserved as an ideal, by Cauchy–Binet and the inverse transformations. On the right every nonzero full-row minor uses all \(n-1\) identity columns. Consequently, writing \(b=2n-3\),
\[
I_b([B\mid DB])=I_{n-2}(M_T).
\]
This proves tree-independence without using radicality. Changing the oriented edge multiplies its row by \(-1\); deleting a different vertex column is another unimodular coordinate choice. The case \(n=2\) is the unit ideal \(I_0\). The same block calculation proves the corresponding maximal-minor identity for a connected graph with any number of edges at least \(n-1\) (use the largest possible square size in each of the two matrices).

## 2. Homogenization, radicality and descent

In \(k[s_e,t_e:e\in E]\) consider
\[
\widetilde A=[\operatorname{diag}(s_e)B\mid\operatorname{diag}(t_e)B].
\]
The two variables for edge \(e\) both have multidegree \(\mathbf e_e\), and every nonzero entry in row \(e\) is a linear form of that degree. The cited Cartwright–Sturmfels theorem proves the maximal-minor ideal \(J=I_b(\widetilde A)\) radical over every infinite coefficient field; one can extend a finite coefficient field to its algebraic closure and descend. Localize at \(\prod_e s_e\), substitute \(t_e=s_e m_e\), and divide each row by \(s_e\), a unit. The localized quotient is exactly
\[
(S/I_b(A))[s_e^{\pm1}:e\in E].
\]
A localization of a reduced ring is reduced. The original quotient injects into this Laurent polynomial ring, so it too is reduced. Applying this argument after any coefficient field extension, including the algebraic closure of a finite field, proves geometric radicality. This is not a general assertion that specialization of a radical ideal preserves radicality; the Laurent-polynomial identification is essential.

The same proof works for arbitrary fixed row vectors \(B_e\) and independently homogenized scalar coefficients on any number of column blocks, for the maximal-minor ideal, using the column-graded version on the transpose when necessary. It is not a claim about all higher-corank determinantal strata or about the geometric direction-constraint matrix with several dependent rows per edge.

## 3. Real radicality and a support description

Over a field, \(A\) drops row rank exactly when there exists a nonzero circulation \(w\) with both \(B^{\mathsf T}w=0\) and \(B^{\mathsf T}Dw=0\). For any subset \(H\subseteq E\), let \(Z_H\) be the cycle space on \(H\) and \(Z_H^\circ\) its open subset with every coordinate in \(H\) nonzero. Taking \(H\) to be the exact support of \(w\) gives the union, over nonempty supports with \(Z_H^\circ\ne\varnothing\), of images of the maps
\[
Z_H^\circ\times Z_H\times k^{E\setminus H}\longrightarrow k^E,
\qquad (w,v,m_{E\setminus H})\longmapsto ((v_e/w_e)_{e\in H},m_{E\setminus H}).
\]
Conversely each point in any image has the exhibited left-kernel vector. The image closures are irreducible over the algebraic closure, since the nonempty parameter spaces are opens in affine linear spaces times affine space. Their union is already the rank-defect locus after taking closures, since it is closed and is the union of the images. Over \(\mathbb R\), every nonempty complex parameter space of this form has Zariski-dense real points. Indeed the cycle spaces are real linear spaces and the removed loci are finitely many proper linear hyperplanes. A polynomial vanishing on all real images therefore vanishes on all complex images after clearing the denominators on each chart. Algebraic radicality and the complex Nullstellensatz now imply that the real vanishing ideal of the rank-defect locus is precisely \(I_b(A)\). This proves real radicality rather than merely reducedness over \(\mathbb R\).

## 4. Laman graphs: height, components, Hilbert series

For an edge support \(H\) use \(v_H,e_H,c_H\) for the vertices incident to an edge, edge count, and number of connected components; let \(\beta_H=e_H-v_H+c_H\). A parameter fiber has at least \(c_H\) dimensions: on each component scale \(w\) and \(v\) simultaneously by a nonzero scalar, with trivial stabilizer because \(w\) has every selected coordinate nonzero. The image closure therefore has dimension at most \(2\beta_H-c_H+b-e_H\), and codimension at least \(2v_H-e_H-c_H\). Laman sparsity applied to each support component gives \(e_H\le2v_H-3c_H\). Every such closure consequently has codimension at least \(2c_H\ge2\). The maximal-minor height bound gives height at most two for this proper ideal, so its height is exactly two. This also shows that a support whose image closure is a codimension-two component must be a connected tight subgraph. We do not assert that every such subgraph supplies a distinct component.

The height is the expected one for the maximal minors of a matrix of size \((n-2)\times(n-1)\) of homogeneous linear forms. The [Eagon–Northcott theorem](https://doi.org/10.1098/rspa.1962.0170) (equivalently the height-two Hilbert–Burch case) gives a free resolution
\[
0\longrightarrow S(-(n-1))^{n-2}\longrightarrow
 S(-(n-2))^{n-1}\longrightarrow S\longrightarrow S/I_b(A)\longrightarrow0.
\]
Thus \(S/I_b(A)\) is Cohen–Macaulay of dimension \(b-2\). Its Hilbert series is
\[
\frac{1-(n-1)t^{n-2}+(n-2)t^{n-1}}{(1-t)^{2n-3}}.
\]
Dividing the numerator by \((1-t)^2\) and evaluating at one gives multiplicity \((n-1)(n-2)/2\), the asserted degree. The hypothesis of Laman sparsity is needed for this part: for example a \(K_4\) with a pendant edge has \(2n-3\) edges, but a height-one slope equation suffices. That example does not contradict radicality.

## Verification scope

The proof is algebraic; the replays are independent checks of matrix signs, rank, normalization, support parametrization, and dimension consequences. In particular a raw minor before the tree-coordinate change need not equal a particular tree minor; only the ideal equality is invariant. The normalized literal minor comparison and the direct row-scaling replay test the stronger identities that are actually valid.
