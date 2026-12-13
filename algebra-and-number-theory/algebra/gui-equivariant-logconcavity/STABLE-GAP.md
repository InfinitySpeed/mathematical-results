# Type A: a larger analytical range and a fixed-gap reduction

Let \(U\) be two-dimensional and write \(S_{(h,k)}U=\det(U)^k\otimes\operatorname{Sym}^{h-k}U\). For the type-A coinvariant algebra put \(N_\nu(q,t)=\sum_{a,b} [R_a\otimes R_b:[\nu]]q^at^b\), where \(\nu\vdash n\). Use
\[
Y=U\oplus Z,\qquad Z=\bigoplus_{j\ge2}\operatorname{Sym}^jU,\qquad
P=\prod_{i,j\ge1}(1-q^it^j)^{-1},\qquad P_0=(1-qt)P.
\]
We identify representations with their characters. Both \(P\) and \(P_0\) are genuine graded \(\mathrm{GL}_2\) characters: \(P\) is the symmetric algebra on \(\bigoplus_{j\ge0}\det(U)\otimes\operatorname{Sym}^jU\), and \(P_0\) omits its degree-two summand.

Credit [Alderliefste, Proposition 2.2](https://hexagonmath.org/pdf/2612.00476v1) for the exact alternating expansion. Put
\[
 \nu^{\langle k\rangle}=(\nu_1+1,\ldots,\nu_{k-1}+1,\nu_{k+1},\ldots),
\]
adding implicit zeros, and let \(T_n(q,t)=\prod_{i>n}(1-q^i)^{-1}(1-t^i)^{-1}\). Then \(N_\nu=P T_n\sum_{k\ge1}(-1)^{k-1}S_{\nu^{\langle k\rangle}}(Y)\). The positive first term uses \(\kappa=(\nu_2,\nu_3,\ldots)\). The identity also follows by expanding the usual Schur alternant on the constant letter in \(1+Y\), then cancelling pure factors against the invariant degrees (the cited proposition).

## An analytical extension, including the first-correction row range

**Theorem 1.** If \(\nu_2>0\), the homogeneous parts of \(N_\nu\) and \((1-qt)N_\nu\) are genuine \(\mathrm{GL}_2\) characters through degree \(n-\nu_2+1\), not only through \(n-\nu_2\). For the one-row label they are genuine through degree \(n+1\) when \(n\ge2\).

Indeed when \(\nu_2>0\) only the first omitted negative term matters at degree \(D=n-\nu_2+1\), and it is \(-S_{(\nu_1+1,\nu_3,\ldots)}U\) (Alderliefste Proposition 3.1). It vanishes when there are at least four rows. Write the remaining labels as \((r,s,t)\), with \(t=0\) permitted. For two rows the positive term \(S_{(s)}Y\) has at degree \(D=r+1\) the summand \(\operatorname{Sym}^{s-1}U\otimes\operatorname{Sym}^{r-s+2}U\), by using \(s-1\) degree-one inputs and one higher-degree input. Its highest component is the correction. For three rows, branching at the bottom removable cell yields \(S_{(s,t-1)}U\otimes\operatorname{Sym}^{r-s+2}U\); its second Clebsch–Gordan summand is \(S_{(r+1,t)}U\), since \(s-t+1\ge1\). Both arguments take only the constant term of either \(P\) or \(P_0\). For the one-row label the first correction at \(n+1\) is \(-qt h_{n-1}(q,t)\) from the cited proposition. Both positive models contain a direct generator \(\det(U)\otimes\operatorname{Sym}^{n-1}U\) in that degree when \(n\ge2\).

**Theorem 2.** For \(n\ge4\), both homogeneous parts are genuine through degree \(\lceil n/2\rceil+2\). This improves the previous \(\lceil n/2\rceil+1\) by a direct uniform proof. In particular it extends the adjacent differences, the mixed corner by duality, and the monotonicity of adjacent-difference multiplicities under adding \((1,1)\). The original adjacent claim at \(n\le3\) follows directly from the three small coinvariant gradings.

For the proof put \(n=2m+\varepsilon\), \(D=m+\varepsilon+2\). Except for \(\nu_2=m\), all labels are covered by Theorem 1 or the existing stable formula. For \(\nu_2=m\) the only possibilities are \((m,m)\) in even rank and \((m+1,m),(m,m,1)\) in odd rank. No third deletion or pure tail contributes at \(D\), and neither \(P\) nor \(P_0\) has a degree-one term. The row-two correction at \(D\) therefore uses exactly one quadratic input.

- For \((m,m)\) the correction is \(\operatorname{Sym}^mU\otimes\operatorname{Sym}^2U\). The positive space contains \(\operatorname{Sym}^{m-1}U\otimes\operatorname{Sym}^3U\), which dominates by Clebsch–Gordan for \(m\ge3\). For \(m=2\) use the additional \(\operatorname{Sym}^2(\operatorname{Sym}^2U)\) from two quadratic inputs to supply the missing \(\det^2U\).
- For \((m+1,m)\) the correction is \(\operatorname{Sym}^{m+1}U\otimes\operatorname{Sym}^2U\). It is absorbed by \(\operatorname{Sym}^{m-1}U\otimes\operatorname{Sym}^4U\) for \(m\ge3\); for \(m=2\) use the independent quadratic–cubic summand \(\operatorname{Sym}^2U\otimes\operatorname{Sym}^3U\).
- For \((m,m,1)\) the two negative summands are \(S_{(m,1)}U\otimes\operatorname{Sym}^2U\) and \(\operatorname{Sym}^{m+1}U\otimes\operatorname{Sym}^2U\), by one-box branching on \((m+1,1)\). The positive \(S_{(m,1)}Y\) with two quadratic inputs contains \(\operatorname{Sym}^{m-1}U\otimes\bigwedge^2(\operatorname{Sym}^2U)\), which equals the former negative summand. The skew strip \((m,1)/(m-1)\) has its two boxes in different rows, giving the exterior-square term. With one cubic input, removing the bottom corner gives \(\operatorname{Sym}^mU\otimes\operatorname{Sym}^3U\), dominating the second correction for \(m\ge2\). These input-degree choices are distinct summands.

For any genuine polynomial \(\mathrm{GL}_2\) character the coefficient of \(q^at^b\) minus that of \(q^{a+1}t^{b-1}\), \(a\ge b\), is its multiplicity of \(S_{(a,b)}U\). Applied to \(N_\nu\) this gives adjacent effectivity; applied to \((1-qt)N_\nu\) it gives adjacent-difference monotonicity. Its individual weights give effectiveness of \(R_c\otimes R_b-R_{c-1}\otimes R_{b-1}\); twisting by sign and dualizing the first factor gives the mixed corner \(c=M-a\), \(M=n(n-1)/2\).

## A finite, rank-uniform certificate for any fixed gap

The following reduction lets one certify several more degrees without extrapolating from samples in unbounded rank.

Fix \(r\ge1\). Put \(n=2m+\varepsilon,\ \varepsilon\in\{0,1\}\), and \(D=m+\varepsilon+r\). Assume \(m\ge r\) (so \(D\le n\), and the pure tail is absent). Labels with \(\nu_2\le m-r\) are already in the stable range. Every other label is uniquely
\[
 \nu=(m+\varepsilon+j-s,\ m-j,\ \tau),\qquad
 0\le j<r,\quad |\tau|=s\le\varepsilon+2j.
\]
Omit any shape that is not a partition. For \(m\ge 7r-1\) every displayed shape is a partition; moreover \(\nu_3\le s\le2r-1\), so the third and later corrections start above \(D\). The two relevant Schur shapes are \((H,\tau)\), with \(H=m-j\) in the positive term or \(H=m+\varepsilon+j-s+1\) in the negative term. Their excess \(E=D-| (H,\tau)|\) is at most \(\varepsilon+r+j-s\); ignore terms with negative excess.

Expand \(S_{(H,\tau)}(U\oplus Z)\) by the skew Schur branching identity. Since a nonzero \(S_\sigma U\) has at most two rows and each \(Z\)-letter has degree at least two, only \(\sigma=(H-\ell,k)\) with \(0\le k\le\tau_1\), \(\ell\ge0\), and \(\ell+s-k\le E\) can occur. For \(m\ge7r-1\), \(\sigma_1\ge\tau_1\). Thus the skew Schur factor splits as \(h_\ell[Z]\,s_{\tau/(k)}[Z]\): the remaining boxes in the first row lie strictly to the right of every lower-row box. Equivalently the first column below the top entry in its skew Jacobi–Trudi determinant is zero. This factor and its indexing are independent of \(m\).

After multiplication by \(P\) or \(P_0\) the degree of the needed small factor is
\[
                        \delta=E+\ell+s-k.
\]
In the tensor \(S_{(H-\ell,k)}U\) with any summand of that factor, the Clebsch–Gordan range is stable if \(H-\ell-k\ge\delta\). It suffices that \(H\ge3E+s\), since \(H-\ell-k-\delta=H-E-2\ell-s\) and \(\ell\le E\). This follows from
\[
 j+3E+s\le 3\varepsilon+3r+4j-2s\le7r-1,\qquad H\ge m-j.
\]
Consequently increasing \(m\) by one simply increases the first coordinate of each resulting highest weight by one; its second coordinate and multiplicity do not change. This holds for the positive and negative terms separately and therefore for their difference, for each fixed parity. There are no additional at-risk label patterns beyond the cutoff.

It follows that for each fixed \(r\) it suffices to certify both parities through \(m=7r-1\), not all ranks. The small-rank exceptional range \(D>n\), if needed for a strong adjacent claim, can be handled by full exact rank scans. The verification code evaluates the complete alternating sum at every at-risk label below the cutoff, not just its first two terms. It computes the skew functions by exact Jacobi–Trudi from \(h_k[Z]\), pairs their graded weights with \(P\) or \(P_0\), and extracts highest weights by the adjacent weight difference and Clebsch–Gordan. At and just above the cutoff it also compares the computed patterns (a control on the formula, not a substitute for the stability proof). Outcomes, inputs and effective ranges appear in the receipt.


### Two safe profile-specific shortcuts

1. Enumerate the monomial letters of \(Y\) in order of degree, so their degrees are \(d_1=d_2=1,\ d_3=d_4=d_5=2,\ldots\). The minimum degree of \(S_\rho(Y)\) is \(\sum_i\rho_i d_i\) by strict increase down columns, attained by filling each row with its fixed row-indexed letter. The diagrams \(\nu^{\langle k\rangle}\) are nested. Consequently a profile with
\[
             \sum_i \tau_i(d_{i+1}-1)>r-j-1
\]
already has its first omitted term above \(D\) and needs no computational positivity test. These are counted separately as stable-formula profiles, not as evaluated matrices.
2. Let \(t=\tau_1\) (or zero), \(E_{\max}=\varepsilon+r+j-s\). The individual cutoff for a profile can use
\[
     m_\ast=\max\{r,\ j+t,\ r+t-1,\ j+3E_{\max}-s+2t\}.
\]
Indeed \(m\ge r\) removes the pure tail, \(m\ge j+t\) makes the shape valid, and \(m\ge r+t-1\) excludes a third correction. The actual row cut obeys \(\ell\le E-s+k\le E-s+t\). The last inequality in the cutoff therefore enforces \(H-l-k\ge\delta\) and ensures \(H-\ell\ge t\), so the skew determinant and tensor profiles split and stabilize exactly as above. If no such row cut is possible there is no contribution. These shortcuts change the amount computed, not the set of conclusions. The unpruned cutoff check is available as a control.
