# Exact four-cell polarization criterion

This answers the unequal-order question in §7 of [Meng–Zhang–Zhang, arXiv:2612.26951v1](https://arxiv.org/html/2612.26951v1#S7). Indices are in cyclic order; 02 is the changed diagonal. No external priority or peer-review claim is made.

## Theorem

Let (a,b,c,d) be the four positive independent cell sizes. Put B=max(b,d), p=min(b,d). The two largest-eigenvalue comparisons, for the digraph and its arc-complement, hold for both initial states of 02, all four states of 13, both output orientations, and all unit phases z with |Re z|≤1/2, if and only if the following rational test passes.

* If B≥2p, fail.
* Otherwise put T=2pB/(2p−B), δ=T/B, D=2δ²−2δ−1,
  W=(3δ−3)/D, and R²=[(D+3−3δ/2)²+3(δ−2)²/4]/D².
  Pass exactly when
  **WT(a+c)+(R²−W²)ac ≥ T².**

Equivalently, test just the original graph with both diagonals digons, at z=exp(iπ/3), and take the worse of the two output orientations. In particular: the original comparison at this single state implies every complement comparison and every phase in the window. For b=d the formula becomes a+c≥2b, as in Theorem 5.4 of the source. When b≠d, both the sum and the product of the changed sizes matter. In particular (25,3,25,5) fails but (26,3,26,5) passes, while (1,3,51,5) fails at the same changed sum as the passing example. The exact least c for fixed (a,b,d), B<2p, is max(1, ceil((T²−WTa)/(WT+(R²−W²)a))).

## 1. Quotient and exact sign

An orthonormal cell-indicator basis gives the Hermitian matrix with diagonal 0 and intercell entries sqrt(s_i s_j) times the state weight, with s=(a,b,c,d). The orthogonal complement contributes only zero eigenvalues. In the arc-complement the cells are cliques; shift the quotient by I, so its diagonal becomes s_i (the residual full eigenvalues are −1 before the shift). Reversing the cycle by complex conjugating the matrix and permuting the menu of diagonal states, one can use the same forward cycle on both sides. Write e=0 or 1 for the original or shifted complement model, l=0 or 1 for the 02 input weight, v∈{0,1,z,conj(z)} for the 13 weight, and x for the largest input eigenvalue of the chosen quotient. The quotient top is larger than the residual eigenvalues.

Set t=2Re z∈[−1,1], u=|t|, β=x/b−e, γ=x/d−e, and Re v=r_v. We take Im z≥0 by conjugation and reversal of output directions. The original/complement parameter relabeling preserves the full menu. Let
  H=t(2−t²)/2, J=u(4−t²)/2,
  U=(1/b+1/d)/2, V=|1/b−1/d|/2,
  K_t=(2−t²)U−u(2+t)V.
The normalized determinant is det(diag(x/s_i−e) minus the off-diagonal weights); it differs from the quotient characteristic polynomial by a positive constant. The change in this determinant must be nonpositive at x. This is equivalent to the claimed eigenvalue comparison: the two matrices share a 3×3 principal submatrix (delete vertex 0), so the second output eigenvalue is at most x by interlacing. If the determinant change is positive, x exceeds the largest output eigenvalue; if nonpositive, x cannot strictly exceed it.

For l=1 the worst (largest) determinant change over the two output directions, divided by the positive number 2−t, is
  2r_v+(2−t²)e−K_t x.                                    (1)
For l=0 the worst change is
  −βγ+|v|²−2t r_v+H(β+γ)+J|β−γ|.                         (2)
To derive both, eliminate cells 1 and 3. Their normalized block has determinant N=βγ−|v|². The effective cross numerator is z²γ+conj(z)²β+2r_v; only one Schur off-diagonal changes. Thus the determinant change equals −(1−l²)N minus twice the real part of (output weight−l) times the conjugate of this numerator. The resulting polynomial identity holds also when N=0. In particular, with v=1, t=1, e=0, (1) is 2−kx where k=2/B−1/p. This proves impossibility at B≥2p and necessity of the endpoint x≥T otherwise. Also K_t≥(2−t²)k because u(2+t)≤3(2−t²) on [−1,1].

## 2. Boundary test, and how much it forces

Assume B<2p and x≥T at the original both-digon endpoint. To evaluate the test without eigenvalues, normalize at T and eliminate the unchanged diagonal; its diagonal entries are δ and 2δ−2 and its determinant is D>0. Its contribution to each remaining diagonal is W=(3δ−3)/D, while the effective cross entry has magnitude R. After congruence by diag(sqrt(a),sqrt(c)), the final block is T I minus a 2×2 Hermitian matrix with diagonals Wa,Wc and off-diagonal magnitude R sqrt(ac). Indeed the cross numerator is 3−3δ/2 plus or minus i sqrt(3)(δ−2)/2. To see R≥W, it suffices to compare the positive real numerator D+3−3δ/2 with 3δ−3; their difference is (δ−2)(2δ−5/2)≥0. Therefore the smaller eigenvalue of the 2×2 matrix is nonpositive, and the condition that T I minus it is not positive definite is exactly the rational inequality in the theorem.

Also W≤1 and R≤1: D−(3δ−3)=2(δ−1)(δ−2)≥0, and the squared numerator for R² minus D² is 3(δ−2)((δ−2)−D)≤0. Let S=a+c and r=B/p. Since R≥W the 2×2 top is at most (W+R)S/2 (use ac≤S²/4 in its radical). Thus
  S≥2T/(W+R)≥T=2B/(2−r).                              (3)
For r≥4/3 we also have S≥4B. In fact δ≥3 and W+R<δ/2: put P=δD/2−(3δ−3), Q=D+3−3δ/2. Then P−Q=δ²(δ−3)+1≥1, Q≥δ²/2, and P²−Q²≥δ²>3(δ−2)²/4. This yields the claim by (3). Equation (3) is sharp over positive real cell weights at fixed b,d, with equality at a=c, uniquely if b≠d. For integer a+c the best split is the most balanced since R²≥W² (strict if b≠d).

## 3. Sufficiency for an input digon (l=1)

For both digons let x_e(t) be the appropriate shifted or original top. It is even in t: combine complex conjugation and a sign switch of one opposite pair. The top is an even convex function of the coefficient of the imaginary cross block with everything else fixed; hence it is nondecreasing for a nonnegative coefficient. For e=0 and t=u≥0, decrease this coefficient to its value at t=1. The real cross block changes by at most (1−u)sqrt(S(b+d))/2 in operator norm. A largest intercell edge gives x_0(u)≥sqrt(S(b+d))/2. Thus x_0(u)≥x_0(1)/(2−u)≥T/(2−u).

For e=1 put f=(2+u)/3. Reduce the imaginary cross coefficient to f times its value at t=1. Before weighting by the cell-size diagonals, the difference between this reduced matrix and f times the t=1 matrix is supported on the symmetric lines of the two opposite pairs. Each diagonal block is (1−f) times the all-ones 2×2 matrix; the cross block is (u−f)/2 times that matrix. It is positive semidefinite because 1−f≥|u−f|/2. Thus x_1(u)≥f x_1(1). At t=1 the unweighted original both-digon matrix has largest eigenvalue 2: in symmetric and antisymmetric lines the 2×2 blocks have eigenvalues 1±1 and −1±sqrt(3). After weighting this gives Q_0(1) ≤ 2 diag(s) in semidefinite order, so x_1(1)≥(3/2)x_0(1)≥3/k. Consequently x_1(u)≥(2+u)/k. Now (2−u²)≥2−u and (2+u)(2−u²)≥4−u² imply (1) is nonpositive for v=1 on both sides.

For e=1 and v empty or a single arc, x≥S (the changed two cells span the all-ones block after shifting), and (3), K_t≥(2−u²)k and 2Re v≤u give (1)≤0. For e=0 and v empty or t≤0, (1)≤0 directly (except the both-digon case already handled). It remains to treat e=0, v single, t=u≥0. If r≥4/3, Weyl's inequality bounds the decrease from replacing the other digon by a single arc by sqrt(2−u)sqrt(bd)≤sqrt(2)B. Since 1/k≥3B/2 and
  2/(2−u) − u/(2−u²) ≥ 1,
the previous bound on x_0(u) ensures x≥u/[(2−u²)k].

If r≤4/3, consider the three-cell principal matrix on the changed pair and the larger unchanged cell B. Write s=S/B≥2/(2−r), A=ac/B², q=2−u² and X=u sqrt(s)/q. Its normalized characteristic polynomial at X is X³−sX+A(q−X). If u/q≤1/sqrt(2), a largest edge gives the required top ≥X. Otherwise u>sqrt(3)/2, q<5/4 and X>1. For X≥q the polynomial is nonpositive. For X<q, we have s<q⁴/u²<4, A≤s²/4, and q−X<q−1=1−u²≤1−u²/q². Thus the characteristic polynomial is again nonpositive. In all cases the top is ≥X and sqrt(s)≥1/(2−r), proving the same required lower bound on x.

## 4. Sufficiency for an input nonedge (l=0)

Put η=r−1, X=x/B−e, C=|v|²−2t r_v, G=H+J. Rewriting (2) exactly gives
  F=−X²+2HX+C+η(X+e)(G−X).                            (4)
For all states a 2D compression on the larger unchanged cell and the vector to which it couples on 02 gives x≥eB+sqrt(BS): the latter vector has diagonal expectation e(a²+c²)/S≥e B by (3), and the input 02 has no intercell arcs. Hence X≥sqrt(2/(1−η)). If r≥4/3, (3) gives X≥2. Then for t≥0, G=t(3−t²)≤2, C≤1, and 2H≤6/5 prove F<0. For t≤0, G=u≤1, C≤1+2u, and 2H=−u(2−u²)≤−u, so F≤−X²+3−X<0 whenever X≥7/5 (if X≥2, use the sharper −X²+1 bound instead). These also handle all negative phases at low r.

For t≥0 and η∈[0,1/3], if v=0 or 1 we have C≤1−t and X≥7/5+7η/10 by (3). For v single, C=1−t² and we claim X≥3/2+η/2. To see this use the 13 vector proportional to (1/sqrt(b),−1/sqrt(d)), and the unit vector on 02 proportional to its image. In units of B the two diagonal expectations are at least e/(1−η) and (2e−t)/(2+η), and the squared off-diagonal is at least 2(4−t²)/[(1−η)(2+η)]. The latter two bounds are minimized at t=1 and the largest root is nondecreasing in these two arguments. At target e+Z, Z=(3+η)/2, the determinant of target I minus this 2×2 lower compression is nonpositive. For e=0, after multiplying by 4(1−η)(2+η), it is −η−15η²−7η³−η⁴. For e=1 its diagonal product is no more than the e=0 product: their difference is Zη/(2+η)−η[Z+(1+η)/(2+η)]/(1−η)≤0. This proves the claimed lower bound.

At t≥0 expression (4) is decreasing in X≥7/5 (2H≤6/5, G≤2). At the stated linear lower bound X, use e≤1 to upper bound (4) by the larger of the two cubic-in-each-variable polynomials
  P0=−X²+t(2−t²)X+C_bound,
  P1=P0+η(X+1)(t(3−t²)−X).
For completeness, here are exact Bernstein certificates. Substitute η=z/3; on t=(k+w)/2, k=0,1, expand in the degree-(3,3) Bernstein basis on (w,z)∈[0,1]². Multiplying the maxima of the coefficients by 900·72 for P0 and 2700·72 for P1 gives respectively:
| case | P0 at k=0,1 | P1 at k=0,1 |
| --- | --- | --- |
| v=0 or 1 | −15228, −7128 | −45684, −21384 |
| v single | −12150, −2700 | −36450, −8100 |
For a monomial w^i z^j its coefficient at (h,l) is binom(h,i)binom(l,j)/(binom(3,i)binom(3,j)), taken as zero when h<i or l<j. Hence this finite table proves strict negativity. The verifier checks the table a second way by de Casteljau subdivision. This completes the all-phase classification.

### First-kind phase alone

At t=0, every choice of four positive cell sizes works if only this phase is required. In (2) the answer is the negative of the nonnegative principal determinant N. In (1), β,γ≥0 and βγ≥|v|² imply β+γ≥2Re v; substituting at t=0 gives the desired sign. This assertion alone would not resolve the source question, which requires the full phase interval.
