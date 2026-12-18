# Uniform finite-host approximation and sharp rate

This addresses the finite-n clause of [Zhao–Wang–Zhou Problem 6.3](https://arxiv.org/html/2612.25514v1#S6). With r fixed and n≥r, let G_n(p) denote the normalized optimal expected gain, and G(p)=max_{s≥r−1} ψ_{r,s}(p). Then
```
|G_n(p)−G(p)| ≤ C_r p(1−p)/n    (0<p<1),
sup_{0<p<1}|G_n(p)−G(p)| = Θ_r(1/n).
```
The first-order formula below holds uniformly through transition points, without assuming Conjecture 6.2.

Let D=binom(r,2), and let ψ^=_{r,s}(p) be the same expected gain as ψ_{r,s}, except the first two ball labels are forced equal uniformly (other labels independent). Set
```
C_s(p) = D[ψ_{r,s}(p)−ψ^=_{r,s}(p)].
```
There is a constant K_r such that, uniformly in p,
```
G_n(p) = max_{r−1≤s≤K_r} [ψ_{r,s}(p)+C_s(p)/n] + O_r(p/n²).
```
For n≥K_r this follows directly from the expansions below; enlarging the implied constant covers the finite remaining n.

**First-order formula.** For fixed s take the balanced n-vertex s-partite graph, and draw r vertices with replacement. The part probabilities are 1/s+δ_i, with ∑δ_i=0 and |δ_i|≤1/n. The expected gain is a symmetric polynomial in the part probabilities: at the uniform vector its first partial derivatives are all equal and the linear correction vanishes. Remaining terms are O_r(p/n²), uniformly over the finitely many s≤K_r, because each nonzero gain p^j is bounded by p. The expected gain conditioned on a given vertex-repeat pair is the same polynomial at the perturbed part probabilities with that pair forced equal. In this conditional polynomial the new shared vertex has part probabilities 1/s+δ_i, since independent uniform vertex draws conditioned equal give one uniform draw. Thus its expectation is ψ^=+O_r(p/n) (in fact symmetry gives O_r(p/n²)). The probability of any specific repeat pair is 1/n; any two distinct repeat equalities have intersection probability 1/n² whether or not they overlap. Inclusion-exclusion through one event thus shows that the raw expectation with *no* repeated vertices, including the event weight, is ψ−Dψ^=/n+O_r(p/n²). The probability of no repeat is 1−D/n+O_r(n^−2). Dividing gives the formula for the single template. By Theorem 1.4 and Lemma 5.13 of the source, we may maximize over a fixed finite K_r, uniformly in p; maximizing preserves the uniform error.

**Endpoint factor.** Proposition 5.14 gives unique limiting s=r−1 at p=1, with a positive finite contender gap. The preceding uniform convergence implies that for all sufficiently large n both maxima are achieved by s=r−1 on a fixed neighborhood of 1. In that template every tuple has a collision, since r balls occupy just r−1 boxes, even before conditioning away repeated vertices. For this template subtract 1 from the gain polynomial: |p^M−1|≤D(1−p). The same finite-s estimate now applies with O_r((1−p)/n), rather than O_r(p/n). Away from 1 the general O_r(p/n) is enough, so the estimates combine into O_r(p(1−p)/n). For the finitely many smaller n, both envelope functions vanish at p=0 and equal 1 at p=1, and their finitely many polynomials have uniformly bounded derivatives on [0,1]. This gives the same form after adjusting C_r.

**Lower bound on the order.** Let b be the unique winner of the p-linear coefficient (Proposition 5.14) and choose a sufficiently small fixed p>0. The limiting optimum at this p is unique, so by convergence the finite optimum has the same b for all sufficiently large n. The coefficients of p in ψ and ψ^= at b are respectively (D(b)_{r−1}/b^r) and ((b−1)_{r−2}/b^{r−2}). Their ratio is D/b>1: for r=3 one has b=2; for r≥4 use the source's b=ceil((r−2)(3r+1)/6)<D. (Indeed D−(r−2)(3r+1)/6=(r+1)/3>1.) Both coefficients are positive. Therefore C_b(p)>0 for sufficiently small positive p, and the first-order formula gives a nonzero constant times 1/n. No smaller uniform order is possible.
