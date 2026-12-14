# Gamma positivity for polar symmetric edge polytopes of complete multipartite graphs

**Theorem.** Let G be a complete multipartite graph on n vertices with at least two nonempty parts. The Ehrhart h-star polynomial of the polar of its symmetric edge polytope is gamma-positive. More precisely, it has a coefficientwise nonnegative increment in the gamma basis over the Eulerian polynomial A_n. Coarsening two parts, while leaving at least two parts, increases the gamma vector coefficientwise. The complete bipartite case is also real-rooted.

This is a graph-family result for the open polar-dual question recorded by [Cairn Commons](https://cairn-commons.com/problems/alcoved-polytopes-gamma-positivity) following the Oberwolfach workshop [report, p. 532](https://doi.org/10.4171/OWR/2025/12). The unrestricted question remains open. This is not about the primal symmetric edge polytope.

## 1. Lattice counting by spread

For a connected simple graph, the polar in the integral chart with one vertex pinned at zero has inequalities $|x_i-x_j|\le 1$ for every edge. Thus $L_G(k)$ counts integer potentials with $|x_i-x_j|\le k$, modulo common integer translation. In place of a pinned coordinate, normalize the global minimum to zero. A complete multipartite graph with two or more parts has diameter at most two, so the global maximum r is at most 2k.

Let the nonempty part sizes be $a_1,\ldots,a_m$, with sum n. If $r\le k$, the number is exactly $(k+1)^n-k^n$, independently of the graph. If $k<r\le 2k$, a minimum and a maximum cannot be in different parts. All minima and maxima are in a single unique part of size a, and the remaining $b=n-a$ values must lie in $[r-k,k]$. This interval has width at most k, so its values automatically satisfy all remaining constraints. In the exceptional part the number of assignments with minimum 0 and maximum r is $(r+1)^a-2r^a+(r-1)^a$, by inclusion–exclusion. Therefore
$$
L_G(k)=(k+1)^n-k^n+\sum_i D_{a_i}^{n-a_i}(k),\qquad
D_a^b(k)=\sum_{r=k+1}^{2k}\left((r+1)^a-2r^a+(r-1)^a\right)(2k-r+1)^b .
$$

## 2. Positive factorization of the increment

Use Eulerian polynomials $A_j(t)$ with $\sum_{u\ge0}(u+1)^j t^u=A_j(t)/(1-t)^{j+1}$, $j\ge1$. For a polynomial P let its odd section O(P) have coefficient in degree j equal to the coefficient of P in degree 2j+1, and its even section E(P) use degree 2j. Define, for $q\ge2$,
$$
 B_q(t)=O\!\left(A_q(z)(1+z)^{q-1}\right)(t).
$$
Indeed, the second difference of $(r+1)^q$ with zero continuation at negative indices has generating series $A_q(z)/(1-z)^{q-1}$. Its odd section yields
$$
 \sum_{u\ge0}\left((2u+2)^q-2(2u+1)^q+(2u)^q\right)t^u
 =\frac{B_q(t)}{(1-t)^{q-1}} .
$$

In $D_a^b(k)$ set $k=u+v+1$ and $r=2u+v+2$; this bijects the summation over k,r with independent nonnegative u,v. Write $r=(v+1)+(2u+1)$ and apply the binomial theorem to the second difference in r. The constant and linear terms in $2u+1$ vanish. The q-th summand factors into the displayed second difference in u and $(v+1)^{n-q}$. Since there are at least two nonempty parts, $q\le a\le n-1$ and $n-q\ge1$. Multiplying the two generating series gives denominator $(1-t)^n$. Thus the entire h-star polynomial is
$$
 h^*_G(t)=A_n(t)+
 t\sum_{i=1}^{m}\sum_{q=2}^{a_i}\binom{a_i}{q} B_q(t) A_{n-q}(t).
$$

## 3. Real-rooted factors, gamma positivity, and monotonicity

Eulerian $A_j$ has degree $j-1$, positive coefficients, reciprocal symmetry and only negative real zeros. For example, real-rootedness follows inductively from $A_{j+1}=(1+jt)A_j+t(1-t)A_j'$ by alternating signs at the negative roots of $A_j$ (with the leading sign and the positive value at zero); reciprocal symmetry also follows by reversing permutations.

For completeness, write $P(z)=A_q(z)(1+z)^{q-1}=c\prod_{\ell=1}^{2q-2}(1+\lambda_\ell z)$, with positive $c,\lambda_\ell$. At $z=iy$ for $y>0$ its continuous argument is $\sum_\ell\arctan(\lambda_\ell y)$, strictly increasing from zero to $(q-1)\pi$. The imaginary part is $y B_q(-y^2)$, hence has a zero for each argument $j\pi$, $1\le j\le q-2$. These are q-2 distinct negative zeros for $B_q$, accounting for its whole degree. Symmetry of P of degree 2q-2 pairs an odd index with another odd index and gives reciprocity of $B_q$ in degree $q-2$.

Any real-rooted reciprocal polynomial with positive coefficients is gamma-positive: pair reciprocal negative roots into positive-factor-scaled pairs $(1+\lambda t)(1+\lambda^{-1}t)=(1+t)^2+(\lambda+\lambda^{-1}-2)t$, leaving any factors $1+t$. Products of gamma-positive polynomials are gamma-positive in the sum of their degrees; multiplication by t raises the ambient reciprocal degree by two. Each term $t B_q A_{n-q}$ therefore contributes gamma-nonnegatively in ambient degree $(q-2)+(n-q-1)+2=n-1$. Coarsening parts a,b into a+b replaces each coefficient $\binom a q+\binom b q$ by $\binom {a+b}q$, never decreasing it. In particular
$$
 \gamma_1(h^*_G)= 2^n-2n+\sum_i(3^{a_i}-2^{a_i+1}+1).
$$
For n=2 this formula gives zero even though the gamma vector ends at degree zero; the displayed gamma_1 formula is meant for n≥3.

For the additional bipartite real-rootedness claim, normalize the minimum in the first part to zero (not necessarily the global minimum). Then $L_{K_{a,b}}(k)$ is the coefficient at index 2k of $A_a(z)A_b(z)/(1-z)^{a+b}$: count the first part at each range r from 0 to 2k by its same second difference, and give every second-part entry any of $2k-r+1$ values. (The second-difference value at r=0 is one.) Thus $h^*=E(A_a(z)A_b(z)(1+z)^{a+b})$. The same increasing-argument proof, now using the real part at odd half-integer multiples of $\pi$, shows that the even section has n-1 distinct negative roots.

## 4. General join identity and controls

For any two nonempty simple graphs H and J on a and b vertices (each may be disconnected), their join is connected, and it has the same spread dichotomy. In the term where the extremes lie in H, the potentials in J lie in an interval of width at most k, so the internal edges of J have no effect. Interchanging roles gives the exact identity
$$
 L_{H\vee J}=L_{H\vee K_b}+L_{K_a\vee J}-L_{K_{a+b}}.
$$
It holds for the h-star polynomials and gamma vectors by linearity in the common dimension. It does not by itself prove gamma positivity for arbitrary joins.

The stand-alone exact JavaScript verifier checks 5,739 unordered complete multipartite part profiles through n=23, 253 increment-factor identities, 253 bipartite even-section identities, 904 part-coarsening controls, and 2,475 arbitrary-join formula controls. The anchored graph enumeration independently reproduces 212 Ehrhart values for all multipartite profiles through order seven; a second literal normal-minimum enumeration cross-checks 54 values through order five. To replay, run node verify.js. These finite checks are not part of the proof of the all-orders theorem.

## Prior scope

[Ohsugi–Tsuchiya, arXiv:2610.06419](https://arxiv.org/html/2610.06419v1) prove magic positivity for polar duals of cycles and pseudo-symmetric simplicial reflexive polytopes. [D'Alì et al., Many Faces of Symmetric Edge Polytopes, Proposition 61 and following](https://www.combinatorics.org/ojs/index.php/eljc/article/download/v29i3p24/pdf) relates planar dual Ehrhart counts to integer flows. The familiar theorem of [Higashitani–Jochemko–Michałek](https://arxiv.org/abs/1807.07678) on complete bipartite graphs is for the primal symmetric edge polytope. [Ferroni’s counterexamples](https://arxiv.org/abs/2607.02424) are also primal. No prior proof of the exact multipartite polar statement was located in the dated targeted search; this is not an exhaustive priority claim.
