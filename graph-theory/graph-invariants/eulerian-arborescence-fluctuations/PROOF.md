# Uniform variance decay and exact narrow-width arborescence laws

Target is the broad first sentence of Gilman's Question 3.4 (arXiv:2612.00800v1). The original two-sided rate was separately refuted before this work by trureturing in an asymmetric subsequence. We extend to all regimes, obtain a joint first correction and exact fixed-width fluctuation laws. We do not determine the sharp joint variance when both dimensions grow.

## 1. Main statements and notation

Let n,m be positive even integers. A uniformly chosen Eulerian orientation of K_{n,m} corresponds to a uniform matrix A of signs ±1 with zero row and column sums. Define G=A^TA/(nm), P=I_m−J_m/m, a=1+1/(m−1), and
$$f=\operatorname{arb}(D)(2/m)^{n-1}(2/n)^{m-1}=\tfrac12\det(I_m+G),\qquad F_m=\tfrac12 a^{m-1}.$$
Here and below the ambient rank-m determinant includes the eigenvalue 1 on the all-one direction. The identity follows from Gilman (14), or directly from the matrix-tree identity on the two mean-zero subspaces, using the out-Laplacian blocks mI/2, −A/2, A^T/2, nI/2. The two-dimensional constant subspace gives one zero eigenvalue and one (m+n)/2; division by m+n yields the factor 1/2. Tr G=1, G1=0, hence f≤F_m by AM-GM. Also f≥1 because the constant and degree-one coefficients of det(I+G) sum to 2.

**Theorem A (uniform all-order bound and joint first correction).** For every fixed real r≥1, an absolute constant C_r exists with
$$\mathbb E|F_m-f|^r\le C_r n^{-r},\qquad \operatorname{Var}f\le C_2/\max(n,m)^2.$$
The symmetric assertion uses F_n and m. If both n,m→∞ at arbitrary relative speed, then
$$n(F_m-f)\longrightarrow e/4 \quad\hbox{in every fixed }L^r.$$
In particular,
$$\mathbb E f=e/2-(e/4)(1/n+1/m)+o(1/n+1/m),\qquad
\operatorname{Var} f=o(\max(n,m)^{-2}).$$
This contradicts the lower half of the proposed joint Θ(1/min(n,m)) rate along every joint path, including equal sides; even the earlier asymmetric refutation need not be used.

**Theorem B (exact fixed-width fluctuation law).** Fix even m≥4, let n→∞ through even integers, d=m(m−3)/2 and
$$s_m^2=\frac{2(m-2)}{m(m-1)(m-3)},\qquad c_m=\frac{F_m s_m^2}{2a^2}.$$
Then n(F_m−f) converges in distribution and all moments to c_m times a chi-square with d degrees of freedom. Hence
$$\mathbb E f=F_m-dc_m/n+o(n^{-1}),\quad
\operatorname{Var}f=2d c_m^2/n^2+o(n^{-2}).$$
The m=2 case is deterministic f=1. For m≥4 the variance rate is sharp, including its constant. As m→∞, dc_m→e/4 and 2d c_m²∼e²/(4m²). The latter is a sequential fixed-width limit, NOT a uniform double-limit variance formula.

**Theorem C (finite maximizers).** For every positive even n, the exact maximum is given explicitly at widths 4 and 6 in Sections 6–7, including all n for which isotropic design equality is unattainable. For every fixed even m, the normalized maximum on each even residue modulo binom(m,m/2) is eventually an effectively computable rational polynomial in 1/n, degree at most m−1, with F_m as constant term and vanishing linear term. Section 8 proves the broader constant-weight version.

## 2. Uniform moments for codegrees by a three-column heat bath

Work more generally with a uniformly chosen binary n×m matrix whose row sum is k and column sum is d0=nk/m, assumed integral. Let l_ij be the number of rows containing both distinct columns i,j and
$$\mu=d_0(k-1)/(m-1),\qquad z_{ij}=l_{ij}-\mu.$$
Every matrix satisfies sum_{j≠i} z_ij=0, and z_ij has a common distribution by column exchangeability. Assume m≥3; cases with only one pair are deterministic. We prove for each positive even integer p≥2
$$\|z_{ij}\|_p\le K_p\sqrt n$$
with K_p independent of all parameters (including k). All finite powers follow by monotonicity.

Fix columns 1,2 and choose j uniformly from the other m−2. Conditional on all other columns, uniformly resample the three chosen columns subject to the original row and column sums. This preserves the uniform distribution. Let R_t be the number of rows which must contain exactly t ones in these columns. For each of the three columns, let b_i count the weight-two rows missing that column and a_i count weight-one rows having their one there. Equal column degrees imply a_i−b_i=c=d0−R2−R3, independent of i, and hence R1−R2=3c. The exact conditional count weight of b=(b1,b2,b3) is
$$\frac{R_1!R_2!}{\prod_i b_i!(b_i+c)!},\qquad b_i\ge\max(0,-c),\quad \sum_i b_i=R_2.$$
The codegree of two of the selected columns is R3+b_i for the missing third. Thus its conditional mean is R3+R2/3, the average of the three original codegrees.

**Uniform moment estimate for the conditional noise.** Put w(t)=1/(t!(t+c)!) on the feasible integer interval, zero outside. The marginal mass of b_i=t is proportional to w(t)(w*w)(R2−t). The sequence w is log-concave and, whenever three consecutive values are feasible,
$$\frac{w(t)^2}{w(t-1)w(t+1)}
=\frac{(t+1)(t+c+1)}{t(t+c)}
\ge 1+1/n.$$
All factorial arguments in feasible states are at most n; it suffices to truncate w to those bounds, preserving contiguity. Convolution preserves nonnegative log-concavity with contiguous support: the associated Toeplitz matrices with entries w(j−i) have all 2×2 minors nonnegative (by monotone adjacent ratios), and a product has the same property by Cauchy-Binet, yielding the convolution assertion. Therefore the marginal is strongly log-concave, its adjacent ratio decreasing by at least factor (1+1/n)^−1. For any mode M, the mass ratio of t≥M+s to t−s is at most exp(−s(s−1)/(2(n+1))); similarly on the other side. Summing gives
$$\mathbb P(|b_i-M|\ge s)\le 2\exp(-s(s-1)/(2(n+1))).$$
Integrating the discrete tail yields \|b_i−M\|_p≤B_p sqrt(n), with a constant independent of R1,R2,c and dimension. Subtracting the conditional mean increases the bound by at most a factor two. Degenerate support (one point) is immediate.

**Strict contraction.** For even integer p, if u=(a+b)/2, v=(a−b)/2, binomial expansion gives (a^p+b^p)/2−u^p≥v^p. By Jensen applied to (2u+c)/3,
$$|(a+b+c)/3|^p\le (|a|^p+|b|^p+|c|^p)/3-\frac{2}{3\cdot2^p}|a-b|^p.$$
Apply with a=z12,b=z1j,c=z2j. Conditional on the original matrix the mean over j of b equals −a/(m−2), by the deterministic row sums of z. Jensen gives E|a−b|^p≥(1+1/(m−2))^p E|a|^p. Unconditional exchangeability makes the other p-th moments equal, so
$$\|(a+b+c)/3\|_p\le \rho_p\|a\|_p,\quad
\rho_p=(1-2/(3\cdot2^p))^{1/p}<1.$$
After resampling, z12' equals this average plus the conditional centered noise. Its law is the same as z12. Minkowski therefore proves \|z12\|_p≤2B_p sqrt(n)/(1−rho_p). This finite, dimension-independent estimate does not invoke an asymptotic concentration theorem.

In the balanced sign case the matrix E=G−P/(m−1) has diagonal zero and off-diagonal entries E_ij=4z_ij/(nm). Jensen over all off-diagonal entries gives, for each r≥1,
$$\mathbb E\|E\|_F^{2r}\le C'_r n^{-r}.$$
Every λ of G on 1-perp is in [0,1] and sums to 1. Taylor's theorem with log(1+x)'' bounded in absolute value by 1 on [0,1] yields
$$0\le\log(F_m/f)\le\tfrac12\|E\|_F^2,\qquad
0\le F_m-f\le (e/4)\|E\|_F^2.$$
This proves the finite-moment part of A and, by applying it after transposition and choosing the larger of n,m, the variance bound O(max(n,m)^−2).

## 3. A conditional central limit lemma, including its moment justification

We use a finite-type conditional lattice CLT, for which the following elementary proof supplies the needed conditions. Let one observation have type s from a fixed finite set, with deterministic counts N_s(n) summing to n. Each type has a finite support of (X_s,Y_s), X_s integer-valued in R^q and Y_s bounded in a fixed real vector space. All observations are independent before conditioning. Center each type by its mean. Assume N_s/n tends to positive weights for the relevant types; averaged covariance of X is positive definite. Assume one positive-proportion type has integer support differences generating Z^q, so its characteristic modulus is strictly less than one away from zero on the q-torus. Condition on sum X equaling its unconditioned mean (which is an attainable integer), and suppose averaged centered cross covariance Cov(X,Y) tends to zero. Then conditioned n^−1/2 sum centered Y converges to the Gaussian with limiting averaged covariance of Y, including all moments.

Proof: tilt each type's law by exp(<h,Y−EY>/sqrt n) for fixed real h. The product of normalizers tends to exp(h^T Sigma_Y h/2). Tilting changes sum X mean by sqrt n times averaged Cov(X,Y)h + O(1)=o(sqrt n) and its per-observation covariance has the same limit. The probability of the conditioning event under tilted and original laws has ratio tending to one: Fourier inversion on the q-torus has one asymptotic contribution at zero, away from zero the positive-proportion aperiodic type gives exponential suppression; near zero, uniformly Taylor expand the logarithm of each characteristic and change variables theta=u/sqrt n. Positive-definite limiting covariance gives Gaussian domination on a fixed small neighborhood (all types uniformly bounded, tilted probabilities near their original values); the mean mismatch is o(sqrt n), so the oscillatory factor tends to one. The common leading probability is (2πn)^−q/2 det(Sigma_X)^−1/2. Thus the conditional moment generating functions converge for every real h to the Gaussian mgf. Convergence of all polynomial moments follows from uniform exponential integrability: for any coordinate, the mgfs at ±h bound an exponential with fixed rate, and multidimensional norms are bounded by a sum of such exponentials. This is a finite-support special case of classical conditional limit methodology, e.g. Janson (2001).

## 4. Joint large-dimension result, with no aspect-ratio restriction

Keep n,m even and both tending to infinity. For each fixed number b≥3 of selected columns, condition on all other columns. As in Section 2 the rows of the selected block have fixed weights T_i∈{0,...,b}, and their b-coordinate binary vectors are independent uniform weight-T_i vectors conditioned on their column sums all equal to n/2. The empirical type proportions N_t/n converge in probability to binom(b,t)/2^b. Indeed, each row has uniform m/2 ones, so its b-coordinate law tends to independent fair bits. The joint law of two distinct rows on these b coordinates tends to independent fair bits by Gilman's Lemma 3.3 (which applies jointly at arbitrary relative growth rates; its entropy proof uses the two terms log(n+1)/n and log(m+1)/m). Thus each type count has variance o(n²). This argument needs only the 2×b marginal.

For each row in a type t, let S_i=2B_i−1 denote block signs and P_{ij}=S_i S_j/4 for distinct coordinates (so P is centered Bernoulli-pair product, not the projection of Section 1). Let L=binom(b,2). Its type conditional mean is the same scalar g(t) on every pair. Under unconditioned independent fair signs:
- E[P_ij]=0 and pair covariance is (1/16)I_L, because distinct pair products contain a sign of odd degree.
- sum_{i<j} P_ij is determined by T, since sum S_i=2T−b. Therefore Var(g(T))=1/(16L), and averaged within-type covariance of P is (I_L−J_L/L)/16.
- Cov(P_ij,S_h) is zero by odd symmetry. The covariance of the conditional means also vanishes since g(T) is even around b/2 and E[S_h|T]=(2T−b)/b is odd. Hence averaged within-type cross covariance P vs the first b−1 bit coordinates is zero.
The covariance of the first b−1 bit coordinates averaged within types is positive definite (a principal minor of (I_b−J_b/b)/4). Type 1 has positive limiting weight and its first b−1 bit vectors include zero and each e_i. The lemma of Section 3 applies to every deterministic type sequence converging to these proportions; its conditional Gaussian limit has covariance (I−J/L)/16 on pair products. Consequently it applies in probability to our random type counts. One way to justify the last step without a uniformity assumption is the subsequence principle: every subsequence of type proportions converging in probability has a further almost-surely convergent subsequence, along which the deterministic lemma applies pointwise.

In the conditioned block, sum P_ij across rows equals l_ij−n/4, by the two column sums. The conditional expectation of l_ij is C_L:=(1/L)sum_{edges in block} l_uv, since pair sums over the block are fixed by T and all columns are exchangeable within the block. Thus for every fixed b, vector ((l_ij−C_L)/sqrt n) over its L pairs tends unconditionally to the stated Gaussian. The conditional mgf convergence suffices for conditional characteristic convergence, bounded by one and thus averaging to the same limit.

Remove the common block mean by letting b grow AFTER the joint dimension limit. Set V=E z12²≤C n by Section 2. The covariance of two distinct edges sharing a vertex is exactly −V/(m−2), obtained by multiplying sum_{j≠i}z_ij=0 by one of its terms and taking expectations. For disjoint pairs covariance is exactly 2V/((m−2)(m−3)), obtained by multiplying the row-sum equation at a third vertex by z12. Hence for fixed b,
$$\limsup_{n,m\to\infty}\mathbb E[(C_L-\mu)^2/n]\le C/L.$$
For any fixed finite number of distinct pairs, select a b-column block containing them. The difference between their true-mean-centered vector and its block-mean-centered vector is a common random shift, with L² norm at most O(1/sqrt L) in the limit. Characteristic-function differences are bounded by the Euclidean test vector's l1 norm times E|shift|. First take n,m→∞ for fixed b (conditional CLT above), then b→∞. The limiting covariance for any fixed list of distinct pairs is (1/16)I. This proves the finite-dimensional joint Gaussian law of (z_ij/sqrt n), independently for all distinct pairs, even sharing columns. The uniform every-order bound of Section 2 upgrades convergence to convergence of every fixed mixed moment. No high-dimensional CLT is assumed.

Now n||E||_F² = (16/m²)∑_{i≠j} (z_ij/sqrt n)². Its expectation tends to 1 by the marginal limit. For its r-th moment, r a positive integer, almost all ordered r-tuples of off-diagonal unordered pairs have pairwise disjoint endpoints when m→∞; the proportion of the exceptional tuples is O_r(1/m). For each distinct-pair tuple the mixed moment tends to (1/16)^r by the finite-dimensional result; all moments of exceptional tuples are uniformly bounded by Hölder and Section 2. Hence the r-th moment of n||E||_F² tends to 1. In particular L² convergence to 1 follows; higher L^r follows by interpolation/uniform integrability.

Taylor expansion around a on 1-perp gives
$$F_m-f=\frac{F_m}{2a^2}\|E\|_F^2+O(\|E\|_F^3),$$
with an absolute constant independent of m: log's third derivative is bounded on [1,2], sum of cubes of absolute eigenvalue errors is bounded by ||E||_F³, the first variation vanishes by trace zero, and the exponential correction is of fourth order (||E||_F≤2). By Section 2 the scaled remainder n||E||_F³ tends to zero in every fixed L^r. Since F_m→e/2, a→1, this proves n(F_m−f)→e/4 in L^r. Consequently variance of n f tends to zero, and selecting the larger dimension for n proves the little-o bound. F_m=e/2−e/[4(m−1)]+O(m^−2), which supplies the displayed expectation correction. The sharp joint variance rate remains open here.

## 5. Fixed-width fluctuation law, and a broader constant-weight theorem

For fixed m≥4 and 1≤k≤m−1 put p=k/m, take the normalized row vector x=(B−p1)/sqrt(m p(1−p)), and define
$$G=n^{-1}\sum_i x_i x_i^T,\quad G_0=P/(m-1),\quad E=G-G_0.$$
Each x has norm one and zero sum. In a uniform binary matrix with equal row sums k and equal column sums nk/m, E has zero diagonal and zero row sums. Let W be the space of real symmetric m×m matrices with diagonal zero and zero row sums. It has dimension d=m(m−3)/2 because the unsigned vertex-edge incidence matrix of K_m has rank m (a linear dependence would require u_i+u_j=0 for all distinct i,j, forcing u=0). Orthogonally project x x^T−G_0 to W. Its sum over conditioned rows equals nE; unconditioned mean zero. For a matrix Q∈W the projection's inner product with Q is x^TQx.

For unconditioned uniform k-subset row, E B_iB_j=(k)_2/(m)_2=:u2, and similarly u3,u4 for distinct triples and quadruples. If q_e=Q_ij at unordered pair e, then sum q_e=0; sum over other pairs sharing one endpoint with e is −2q_e and sum over disjoint pairs is q_e. This gives
$$\mathbb E (x^TQx)^2
=\frac{2(u_2-2u_3+u_4)}{m^2p^2(1-p)^2}\|Q\|_F^2
=\sigma_{m,k}^2\|Q\|_F^2,$$
where
$$\sigma_{m,k}^2=\frac{2m(k-1)(m-k-1)}{k(m-k)(m-1)(m-2)(m-3)}.$$
The covariance with each first-order row entry B_j vanishes: contributions from pairs containing j and from pairs not containing j are each zero by the row-sum and total-sum constraints on Q. First-order row coordinates (delete last) have positive definite covariance, their support differences generate Z^(m−1) (exchange a chosen label with last). Apply Section 3 to the single type, conditioning the first-order row coordinates on their sum being nk/m, integral. The attainable n are precisely multiples of m/gcd(m,k); explicit cyclic block rows of size that length show attainability. Thus sqrt n E converges in distribution and all moments to an isotropic Gaussian on W of variance σ² per dimension. For k=1,m−1 the matrix G is deterministic, corresponding to the zero covariance. The balanced k=m/2 gives σ²=s_m² in Theorem B; its squared norm after scaling tends to s_m² chi-square_d. Taylor expansion as in Section 4, using the conditional mgf moment control, proves B with constant c_m. The bounded deterministic f permits all-moment convergence of the scaled remainder as shown.

General determinant version: for any λ>0, Z=det(I+λG) has limit Z_0=(1+λ/(m−1))^(m−1), and
$$n(Z_0-Z)\ \Rightarrow\ \frac{Z_0\lambda^2\sigma_{m,k}^2}{2(1+\lambda/(m-1))^2}\chi^2_d$$
with every moment converging. More generally for a C³ spectral statistic sum_{i=1}^{m−1} h(λ_i(G)), the difference from its limiting value multiplied by n tends to h''(1/(m−1)) σ² chi-square_d/2; derivative of order one cancels exactly. Joint convergence across finitely many such statistics follows from the same common squared-norm limit. This is an extension to random regular incidence matrices, not a claim about arbitrary irregular margins.

## 6. Width four, exact finite law and maxima

For m=4, the six balanced sign rows are ± three pairwise orthogonal length-2 vectors. Column balance forces the number of occurrences of + and − to match on each of the three lines. Write n=2s and these common multiplicities as t1,t2,t3, sum s. The nonzero Gram eigenvalues are t_i/s. Thus
$$f=\frac{(s+t_1)(s+t_2)(s+t_3)}{2s^3}.$$
Every nonnegative integer triple summing to s is feasible and has exactly (2s)!/prod_i(t_i!)² labeled matrices. This gives exact finite mean, variance and the full law by a sum over binom(s+2,2) triples, with no asymptotics. The minimum is 1. Maximizers are precisely all triples whose entries differ by at most one: exchanging one unit from a larger entry to a smaller one strictly increases the product when their difference exceeds one. For s=3u+r with r∈{0,1,2}, the maximum is
$$\frac{(s+u)^{3-r}(s+u+1)^r}{2s^3}.$$
Multiply by the normalization inverse to obtain maxarb. Theorem B specializes to n(32/27−f) converging to χ²_2/9, n² Var f→4/81, and n(32/27−Ef)→2/9. Exact finite laws verified for 100 dimensions n=2,...,200, with independent labelled enumeration up to n=8.

## 7. Width six, exact finite maxima and all maximizing count patterns

Use antipodal pairs of balanced sign rows x_e,−x_e in length six, oriented with first coordinate +1. There are ten such lines indexed by edges e={i,j} of K5 on coordinates 1,...,5 (coordinate 0 is the distinguished one). The vector x_e has +1 on 0,i,j, and −1 elsewhere. Let h_e be combined count across the two signs, sum n, and t_e their signed difference. Column balance is equivalent to sum of t_e over all edges through each vertex i of K5 being zero; sum t_e=0 follows. Since t_e≡h_e mod 2 and |t_e|≤h_e, existence requires the odd-count edges to form an Eulerian subgraph (all degrees even).

Conversely any such even-degree subgraph has an even total number of edges because n is even. With only five vertices, it has at most one component containing edges, since every such component contains a cycle of size at least three. That component therefore has an even-length Euler tour. Assign alternating +1,−1 along its tour and put t_e=0 on even-count edges. These values satisfy the exact constraints and |t_e|≤h_e, so h is attainable. This proves the parity criterion without a hidden feasibility assumption.

The normalized Gram is G=∑_e h_e x_ex_e^T/(6n). All vectors have length sqrt 6 and distinct lines have inner product ±2. The ten line projectors x_ex_e^T/6 have pairwise Frobenius inner product 1/9 and norm one. Their sum is 2P, by symmetry or direct computation (∑ xx^T=12P). Consequently
$$\|G-P/5\|_F^2=\frac8{9n^2}\sum_e (h_e-n/10)^2.$$

Write n=10q+r with r∈{0,2,4,6,8}. Let C be any four-cycle of K5. The following patterns characterize exactly all maximizing h; permutations of vertices or choice of indicated edge are allowed.
- r=0: h_e=q on every edge.
- r=2: h_e=q except one edge with h_e=q+2.
- r=4: h_e=q+1 on C and q elsewhere.
- r=6: h_e=q+1 off C and q on C.
- r=8: start with h_e=q+1 everywhere; subtract one on three edges of C and add one on its fourth edge.

Proof of optimality. Let S=∑(h_e−n/10)². Its minimum subject to the parity criterion is 0,18/5,12/5,12/5,18/5 for the five residues. To see this, for r=0,2,4 use deviations from q: integer deviations d_e sum r. At r=0 all zero is optimal. At r=4 the relaxed minimum of ∑d_e² is four ones, which is feasible exactly when the four edges form a four-cycle. At r=2 the relaxed minimum two ones is impossible by parity; next is ∑d_e²=4 (integer squared sum congruent to r modulo 2), attained either by one +2 or four nonzero ±1 with three + and one −, the support necessarily a four-cycle. For r=6,8 use deviations from q+1 of sums −4,−2; the complement of a four-cycle is the r=6 ones pattern; the r=8 alternatives are one −2, or three −1 and one +1 on a four-cycle. Negative proposed h counts are excluded if q=0, but the claimed maximizing options above remain feasible. S differs from ∑d_e² by a constant, so any greater S is at least S_min+2.

For n≥14 a maximizer must have minimum S. Let eigenvalues of G on 1-perp be λ_i, and u_i=(λ_i−1/5)/(6/5). Then sum u_i=0, −1/6≤u_i≤2/3,
$$\log(F_6/f)=\sum_i \phi(u_i),\quad \phi(u)=u-\log(1+u).$$
The inequality phi(u)≥(7/20)u² holds on this interval: phi(u)/u²=∫_0^1 t/(1+ut) dt decreases with u, its minimum at u=2/3 exceeds 7/20 because log(5/3)<23/45 (e.g. the convergent inverse hyperbolic tangent series is bounded by 1/2+1/96+1/2400). For any minimum-S pattern, |u_i|≤sqrt((8/9)(18/5))/(6n/5)<3/(2n)≤3/28. On this smaller interval the power series implies phi(u)≤u²[1/2+(3/28)/(3(1−3/28))]=(27/50)u². Compare a nonminimal pattern with minimum S: after cancelling the common factor 8/(9n² a²), its loss is at least 7(S_min+2)/20, whereas the minimum-S loss is at most 27S_min/50. Strict inequality follows for S_min≤18/5, since 7/10−19 S_min/100≥2/125. Thus no nonminimal pattern maximizes.

Compare the two possible minimum-S types at residues 2 and 8. For any signed deviation vector d relative to constant h_e=q0, define D=∑ d_e x_ex_e^T, A0=1+2q0/n and t=1/(6n A0). Then f=(A0^5/2) det(I_6+tD). The two types for residue 2 have det polynomials 1+12t (one +2) and 1+12t−256t³ (three +1 and one −1 on a four-cycle); the first is strictly greater. For residue 8 use q0=q+1 and negate the residue-2 deviations: 1−12t versus 1−12t+256t³, so the signed four-cycle is strictly greater. The polynomials follow by Cauchy-Binet on selected line Gram minors; verify-polynomial6.js lists and independently compares full permutation determinants. The four-cycle type has determinant polynomial 1+24t+192t²+512t³; the six-edge complement type has 1+36t+480t²+2944t³+8448t⁴+9216t⁵. At r=0 polynomial 1. For r=0,2,4,6 use q0=q; for r=8 use q0=q+1. These formulas give maxarb explicitly after normalization.

The remaining finite n=2,4,...,12 are exhausted by verify-width6.js, which enumerates every 10-part nonnegative composition and selects exactly those passing the parity test. The direct determinant integer maximum equals the proposed patterns in all six cases. The numbers of maximizing labeled count vectors are 10,15,15,60,1,10 respectively, exactly the numbers of listed candidate patterns (each direct candidate is equivalent to the representative under relabelling, so all are maximizers and none are missing). These finite computations are exact, independently supported by full directed Laplacian cofactors from reconstructed balanced sign matrices. No maximizer claim here relies on numerical floating point.

## 8. General effective eventual polynomial theorem for fixed dimensions

For fixed m,k with 1≤k≤m−1, take the normalized constant-weight rows of Section 5, and fix rational λ>0. Let L=binom(m,k) and restrict n to multiples of m/gcd(m,k), the necessary and sufficient integrality condition. The full set of L distinct row subsets exactly realizes isotropic Gram G0. For any residue r mod L allowed by integrality, use q complete sets of rows plus r rows from a repeated cyclic construction: the rows have ones on k cyclically consecutive labels, start positions 0,k,2k,... mod m, with period m/gcd(m,k). Each label appears k/gcd(m,k) times in a full period. Thus the candidate Gram error vector D=n(G−G0) has Frobenius norm at most 2r≤2L.

For any feasible G, let Q0=det(I+λ G0). Taylor's strict curvature bounds on the segment from G0 to G (spectrum lies in [0,1], trace fixed) give
$$\frac{\lambda^2}{2(1+\lambda)^2}\frac{\|D\|_F^2}{n^2}
\le \log\bigl(Q_0/\det(I+\lambda G)\bigr)
\le\frac{\lambda^2}{2}\frac{\|D\|_F^2}{n^2}.$$
Every maximizing D therefore has ||D||_F≤2(1+λ)L. All entries of D lie in a fixed rational lattice independent of n, since row outer products and G0 have fixed denominators. There are only finitely many candidate D in this ball, and their feasibility along a residue modulo L is upward closed: add one complete set of L rows, preserving D. For each D and residue feasibility is a finite-variable nonnegative integer linear system (variables count the L row types and q; equations specify both margins and D), so existence and least q are decidable/effectively computable by integer linear programming. Therefore after an effective threshold depending on m,k,λ and residue the finite feasible list of D is constant. For each D the determinant det(I+λG0+λD/n) is a rational polynomial in 1/n of degree at most m−1, because D1=0. The trace condition makes the linear coefficient vanish. Comparing finitely many polynomials at sufficiently small positive 1/n fixes the winning set by first differing coefficient, or ties if identical; the last possible crossing may also be computed. Hence the maximal determinant in every residue is eventually one exact polynomial. This gives finite decision and periodic exact asymptotic structure for all fixed widths, without assuming any unproved existence conjecture for Hadamard or block designs. It does not claim a uniform efficient algorithm as the width grows. For λ=1,k=m/2 divide by two to recover f.

## 9. Verification scope

The infinite statements rest on the analytic and algebraic proofs above, not on finite samples. Scripts are dependency-free JavaScript. Integer comparisons are exact; the only decimal outputs in the width-four script are descriptive transformations of exact rational moments. See results.json for exact counts and AUDIT.md for known overlaps and remaining uncertainty. No external proof assistant was used. 
