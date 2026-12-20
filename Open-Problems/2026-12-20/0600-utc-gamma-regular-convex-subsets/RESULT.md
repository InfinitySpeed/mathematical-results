# Upper constructions for gamma-regular Erdős–Szekeres sets

## Theorem

Fix an integer \(d\ge2\) and \(1/d<\gamma<1\). For all sufficiently large \(n\), there is an \(n\)-point set \(P\subset\mathbb R^d\) in general position such that
\[
\Delta(P)=O_{d,\gamma}(n^\gamma),\qquad
\max_{C\subset P\ {\rm convex\ position}}|C|
=O_{d,\gamma}\!\left(n^{\min\{1-\gamma,\ \gamma d(d-1)/(d+1)\}}\right),
\]
and **every subset \(Q\subset P\) with \(|Q|>5^d\)** satisfies
\[
\Delta(Q)\ge |Q|^\gamma/3.
\]
In particular this implies the literal Definition 7 regularity of [Antić et al., arXiv:2612.29202v1](https://arxiv.org/html/2612.29202v1), since its size threshold tends to infinity for fixed \(d,\gamma\).

This supplies polynomial upper constructions across the full parameter range of the first request in Problem 14. It does **not** make the exponent match their Theorem 8 lower exponent \((1-\gamma)/(1+\gamma)\) in the open interval. We credit Appendix D's column lemma, Károlyi–Valtr's Horton bound, and Bukh–Dong's dense grid theorem. The new ingredient here is multi-scale separation with the actual constant and with each subset's own minimum pair distance.

## 1. A measured one-dimensional skeleton

Put \(s=1/\gamma=k+f\), \(k=\lfloor s\rfloor\), \(0\le f<1\), so \(1\le k\le d-1\). For \(f>0\), let \(\rho=2^{-1/f}\) and take the binary Cantor set \(K\subset[0,1]\) using the similarities \(x\mapsto\rho x\) and \(x\mapsto1-\rho+\rho x\). Give every level-\(j\) cylinder mass \(2^{-j}=\rho^{jf}\). Its balanced probability measure \(\mu\) satisfies \(\mu(I)\le |I|^f\) for any interval \(I\) (trivial for length at least one). Indeed start with uniform mass on \([0,1]\), for which the inequality holds, and replace it repeatedly by the equally weighted images under the similarities. Inside one image, the claimed inequality follows by scaling. Across the two images, if the lengths lying in them are \(a,b\) then
\[
\mu(I)\le a^f+b^f\le 2^{1-f}(a+b)^f\le(a+b+1-2\rho)^f\le|I|^f.
\]
The third inequality is \( (2^{1/f-1}-1)(a+b)\le 1-2\rho\), since \(a+b\le2\rho\). The limit has no atoms (each cylinder has vanishing mass), so the inequality passes to all closed or open intervals. The scale-covariant version on \(T K\) is \(\mu_T(I)\le(|I|/T)^f\).

Let \(M=\lceil n^\gamma\rceil\). For \(f>0\), let \(j=\lceil f\log_2 M\rceil\), \(T=\rho^{-j}\), and take the \(2^j\) left endpoints on \(TK\) at level \(j\); denote the set by \(Z\). These endpoints are at mutual distance at least one: their level-\(j\) closed support intervals have length \(T\rho^j=1\) and are disjoint. Also \(T\le M/\rho\) and \(M^f\le|Z|\le 2M^f\). If \(f=0\) take \(Z=\{0\}\). The product skeleton \(S=[0,M-1]_{\mathbb Z}^{k}\times Z\) has at least \(M^s\ge n\) points, minimum distance at least one, and diameter \(O_{d,\gamma}(M)\). Embed it in \(\mathbb R^d\) with zero unused coordinates.

## 2. A packing inequality at the subset's own scale

For \(Q_0\subset S\) let \(h\) and \(D\) be its own minimum distance and diameter, and \(r=D/h\ge4\). If \(f>0\), group the points by cylinders of \(TK\) at the first level whose length is at most \(h/2\). If this is level zero there is just one group. Otherwise each occupied cylinder has length greater than \(\rho h/2\) and mass greater than \((h/(2T))^f/2\). All occupied cylinders fit in one interval of length \(D+h\) (the extreme chosen points extend at most \(h/2\) on either side). Thus the number of groups is at most \(2(2r+2)^f\), by the measure inequality. This bound also holds when there is just one group.

Within each group the \(k\)-coordinate projections have separation at least \(\sqrt3\,h/2\) and diameter at most \(D\). The \(k\)-dimensional isodiametric inequality applied to the union of disjoint balls of radius half that separation gives at most \((1+2r/\sqrt3)^k\) points per group. Equivalently, isodiametry follows by applying Brunn–Minkowski to \(A-A\subset B(0,\operatorname{diam} A)\). When \(f=0\) use the ordinary bound \((1+r)^k\). Therefore for \(f>0\)
\[
|Q_0|\le 2(2r+2)^f(1+2r/\sqrt3)^k
\le 2(2.5r)^f((1/4+2/\sqrt3)r)^k
\le ((49/17)r)^{k+f}.
\]
The last comparison uses \(2(1/4+2/\sqrt3)<49/17\), \(k\ge1\), and \(2.5<49/17\). The same last bound holds for \(f=0\). For an arbitrary perturbation of \(S\) of radius \(\le1/100\), each pair distance changes by at most 2% since the original separation is at least one. Consequently \(\Delta(Q)\ge (49/51)r\). The same ambient packing argument gives \(|Q_0|\le(1+r)^d\), so \(|Q|>5^d\) ensures \(r>4\). Hence \( |Q|^{1/s}\le (49/17)r\le3\Delta(Q)\). Every subcollection of the perturbation retains this property. This is stronger than merely controlling clusters at the original unit separation.

## 3. First construction: iterated column lifts

Start in dimension \(d-k\ge1\) with a near-collinear Horton set above the ordered points \(Z\). A one-point base is used for \(f=0\). The lifting theorem of Valtr described in [Antić et al., Appendix D, before Theorem 25](https://arxiv.org/html/2612.29202v1) starts with any strictly ordered first coordinates: repeatedly lift a lower-dimensional Horton set without modifying its lower-dimensional projection, and shrink the new coordinates. For the one-dimensional base, the convex-position cap is two. In higher base dimension the [Károlyi–Valtr bound](https://doi.org/10.1007/s00454-003-0009-4) gives \(O((1+\log M)^{d-1})\).

Now add the \(k\) full axes one at a time as integer columns of height \(M\), applying the perturbation construction in Appendix D. In each column use a sufficiently thin rotated affine Horton set of the current ambient dimension, then make an arbitrarily small generic perturbation of the whole finite configuration preserving the strict order types within columns. The finite interior certificates of their Lemma 26 are simultaneously stable: if the projection of a selected column center is strictly inside the convex hull of other selected centers, three selected points over it are impossible after sufficiently small perturbation. For clarity, before perturbation average points from the other columns by a strictly positive convex combination projecting to that center and spanning the base. The middle of three points in the chosen column is interior to the full-dimensional convex hull of those other points together with one extreme, or both extremes if the averaged height equals the middle height. This persists; there are only finitely many selections at each step. A center on the boundary of the projected hull is a vertex by general position of the base; when that hull is lower dimensional its whole set of selected centers is affinely independent. Such a column contributes at most \(O((1+\log M)^{d-1})\) points. Take the successive perturbation budgets small enough that the final total displacement is below \(1/100\).

Write \(N_\ell=M^\ell|Z|\) for the size after \(\ell\) lifts and \(C_\ell\) for the largest convex-position subset at that stage. With \(B=O_d((1+\log M)^{d-1})\),
\[
C_\ell\le 2N_{\ell-1}+BC_{\ell-1}.
\]
For \(f>0\), the initial polylogarithmic cost is \(o(|Z|)\) after multiplication by any fixed power of \(\log M\); induction gives \(C_k=O_{d,\gamma}(M^{k-1}|Z|)\). For \(f=0\), we have \(s=k>1\), so \(k\ge2\); the first column costs only a polylogarithm and every later additive term fits \(O(M^{k-1})\). Thus the first cap is \(O(M^{s-1})=O(n^{1-\gamma})\).

## 4. Alternative: transfer a dense perturbed-grid cap

Dilate the skeleton by 100, round its coordinates to integers, then select those grid-point labels from the arbitrarily small general-position perturbation in [Bukh–Dong, arXiv:2204.02487v4, Theorem 20](https://arxiv.org/html/2204.02487v4). Only the Cantor axis needs rounding (at most \(1/2\) error), and the dense grid perturbation can have radius \(1/100\) in integer coordinates. Thus the displacement after dividing by 100 is at most \(0.0051<1/100\), no labels collide, and the same exact regularity estimate holds. The ambient integer box has side \(O_{d,\gamma}(M)\). Theorem 20 gives \(O_{d,\gamma}(M^{d(d-1)/(d+1)})\), which is better than the first cap when \(\gamma<(d+1)/(d^2+1)\). For example it gives exponent \(2\gamma/3\) in the plane when \(\gamma<3/5\). Choose the better construction and take any \(n\) points; all assertions are hereditary except the requested global spread, which still follows from the one-point displacement and the original separation.

## 5. Scope and verification

The theorem establishes a regular-set construction, not a new unconditional bound for planar spread-only sets (Valtr 1992 is stronger on that larger class) or a complete answer to Problem 14. Both exponents in the upper envelope are strictly above the published regular-set lower exponent throughout the open parameter interval. The tests verify finite versions of the mass, packing, and stability steps; the asymptotic statements follow from the preceding proof.
