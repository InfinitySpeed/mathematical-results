# Arbitrary-width spherical zone–inradius bounds from signed Gram blocks

Let $u_1,\ldots,u_n$ be unit poles, $\beta_i$ the positive angular half-widths, $B=\sum_i\beta_i$, and $L=\pi/2$. Each zone is $|u_i\cdot x|\le\sin\beta_i$ on the unit sphere. Write $\Phi=B+\sum_j r_j$, with one gap inradius $r_j$ per antipodal pair. The conjecture is $\Phi\ge L$. It suffices to consider $B<L$.

**Theorem 1 (all widths).** Suppose the poles are partitioned into $k\ge2$ nonempty blocks with mutually orthogonal spans. Suppose further that within each block some signing makes every pairwise inner product nonnegative. Put $N=2^{k-1}$. If
$$
(n-1)\tan^2(L/N)\le1,
$$
then $\Phi\ge L$. In fact at least $N$ antipodal gap pairs each have radius at least $(L-B)/N$. This applies to every five- or six-zone system of three such blocks, for example to any orthogonal pair-pair-singleton configuration or three orthogonal pairs. It allows linearly dependent poles and arbitrarily small positive Gram eigenvalues; no equal-width hypothesis is used.

**Theorem 2 (nonorthogonal extension).** For any fixed signing with nonnegative within-block products, let
$$
\delta=\max_i\sum_{j\text{ outside }i\text{'s block}} |u_i\cdot u_j|.
$$
With $N=2^{k-1}$, the conclusion of Theorem 1 holds if
$$
\delta\le\bigl(\cot^2(L/N)-(n-1)\bigr)\sin^2((L-B)/N).
$$
In particular for three blocks and $B\le\pi/4$, one may take $\delta\le1/16$ for five zones and $\delta\le1/32$ for six. These configurations need not admit any orthogonal splitting.

## Proof

Write $r=(L-B)/N$ and $a_i=\sin(\beta_i+r)>0$. For any signing $\varepsilon$, let $v_i=\varepsilon_i u_i$. If
$$
\left|\sum_i z_i v_i\right|^2\ge c\sum_i z_i^2\quad\text{for all }z_i\ge0,\qquad
c\ge\sum_i a_i^2,
$$
then this signing supports a gap with inradius at least $r$. To see this, minimize the norm on the convex hull of $v_i/a_i$ and let $y$ be the minimizer. For nonnegative convex coefficients $\lambda_i$, the squared norm is at least $c\sum_i(\lambda_i/a_i)^2\ge c/\sum_i a_i^2\ge1$ by Cauchy–Schwarz. The projection property gives $(v_i/a_i)\cdot y\ge|y|^2$, hence $v_i\cdot(y/|y|)\ge a_i$. The angular distance from this unit vector to the wall $v_i\cdot x=\sin\beta_i$ is at least $r$, because $\beta_i+r\le L$. Thus the signed region contains the open radius-$r$ ball. Distinct signs cannot occur in a connected component, since changing a sign requires entering a zone; consequently each distinct sign pair contributes separately to $\Phi$.

Starting from the within-block signing, flip whole blocks independently. This gives exactly $N$ sign classes modulo the global antipode. Dropping nonnegative within-block off-diagonal terms and using $2z_i z_j\le z_i^2+z_j^2$ on cross-block terms gives the displayed quadratic lower bound with $c=1-\delta$, including $c=1$ in the orthogonal case. This is a lower bound only on the **nonnegative coefficient cone**, not an assumption about the smallest eigenvalue of the whole signed Gram matrix.

For fixed widths with sum $B$, the worst upper bound on the squared thresholds is
$$
\sum_i\sin^2(\beta_i+r)\le \sin^2(B+r)+(n-1)\sin^2 r.
$$
Indeed, for two angles $x,y\ge r$ with fixed sum at most $B+2r\le L$, the expression $\sin^2x+\sin^2y=1-\cos(x+y)\cos(x-y)$ increases with $|x-y|$. Transferring all the width of one positive-width term to another cannot decrease the sum. Iterating concentrates all width in one term. Since $B+r=L-(N-1)r$, the deficit of this bound from one is
$$
\sin^2((N-1)r)-(n-1)\sin^2r
\ \ge\ \big(\cot^2(L/N)-(n-1)\big)\sin^2r.
$$
For the inequality, $x\cot x$ decreases on $(0,L]$, so $\sin((N-1)r)/\sin r$ decreases on $(0,L/N]$ and at $L/N$ equals $\cot(L/N)$. This proves both theorems.

For $k=3$, $\cot^2(L/N)=3+2\sqrt2$. If $B\le L/2$, then $\sin^2r\ge\sin^2(\pi/16)=(2-\sqrt{2+\sqrt2})/4$. The resulting lower bounds are greater than $1/16$ for $n=5$ and greater than $1/32$ for $n=6$; the exact rational squaring checks are in the replay. A separation from exact orthogonal block structure is concrete: take $u_i=x e_{g(i)}+y e_i'+z e_\star$ with all these basis directions orthogonal except for shared block and common axes, and $(x,y,z)=(899,36,48)/901$. This yields distinct linearly independent poles, all off-diagonal products positive, and $\delta\le5(48/901)^2<1/32$ for $n\le6$. The configuration thus meets the sufficient bound for all positive widths with $B\le\pi/4$, despite having no orthogonal partition into two or more blocks.

The threshold on $n$ is sufficient, not necessary. For example, with $k=3,n=7$ and widths approaching zero the uniform orthogonal-cost relaxation gives $7\sin^2(\pi/8)>1$ even though an orthonormal seven-pole configuration has many further gaps. This is a failure of a sufficient proof estimate, not a counterexample to the conjecture.

## Scope relative to the literature

See [BASELINE.md](BASELINE.md) for the frozen gate. Goel's four-zone/two-gap-pair theorem, five-zone maximal-contact theorem, and equal-width tight-frame results are not assumed for the argument. Positive-width full-rank examples in Theorem 2 with unequal widths are not in those three stated classes (in particular they have at least four live gap pairs). Goel's separate spectral sufficient bounds use conditional inverse-Gram moments and may also capture some overlapping instances. We do not claim a strict pointwise separation from all choices of those sufficient bounds. The two results here are explicit block/cross-correlation guarantees using a nonnegative-coefficient lower bound; no earlier theorem of this exact form was located. General five zones and the deletion question 7.1 remain open.

## Replay

Run the dependency-free Node script `node verify.mjs`. It tests six block profiles, five rational Gram variants per profile, four threshold vectors, and four consistent sign pairs for each system. Across 480 exact rational sign-pair checks, a primal active-set projection check and a separate convex-hull KKT check agree, including orthogonal duplicate-pole degeneracies and full-rank connected-Gram perturbations. Orthogonal duplicate controls also match the closed formula summing the squares of the maximum threshold in each block. These are controls; the theorems themselves are analytic. The script separately certifies both radical comparisons and the $n=7$ relaxation obstruction. The recorded adaptive passes are analytic contraction, block flip and width concentration, cross-block margin, and dual finite controls.
