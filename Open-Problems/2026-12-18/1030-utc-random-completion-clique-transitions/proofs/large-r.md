# Large-clique optimal template and optimum value

This proves the fixed-p, large-r clause of [Zhao–Wang–Zhou, Problem 6.3](https://arxiv.org/html/2612.25514v1#S6), and gives one more asymptotic order. It does not decide the all-r transition conjecture 6.2. Write q=1−p, S=r(r−1)/2, and λ=S/s. Define
```
L = −log(q)/p,
F(λ) = exp(−qλ) − exp(−λ),
J(λ) = (2λ²/3)(exp(−λ) − q³ exp(−qλ)),
c = (2/(3p))[2L(1−q²) − L²(1−q³)].
```
Then for every maximizing integer s≥r−1, as r→∞,
```
λ = L + c/r + O_p(r^(−2)),
s = r²/(2L) − [1/(2L) + c/(2L²)]r + O_p(1),
max ψ_{r,s}(p) = p q^(q/p) + J(L)/r + O_p(r^(−2)).
```
All errors are uniform for p in a fixed compact subinterval of (0,1).

## Localization

The count M is a sum of pair-collision indicators: they are pairwise independent even when they share one ball, since the joint probability is 1/s². Thus E[M]=λ and Var(M)≤λ. If λ→0, then ψ≤Pr(M≥1)≤λ. If λ→∞, Chebyshev gives ψ≤4/λ+p^(λ/2), tending to zero. By choosing s nearest S/λ₀ for any fixed λ₀>0, the expansion below gives a positive gain. Hence all maximizers are eventually confined to a compact subinterval of the positive axis. The same argument is uniform for p bounded away from 0 and 1.

## Collision expansion with derivatives

For a set partition with D=r−k occupied-box deficit (k occupied boxes) the probability per partition is (s)_k/s^r. For real or complex λ interpolate this as the polynomial (λ/S)^D∏_{j=0}^{k−1}(1−jλ/S). On any bounded complex λ-domain, the product is bounded in modulus by exp(O(1)), uniformly in k. There are at most binom(S,D) partitions of deficit D: associate to each block any canonical tree, recording a forest of D edges. To bound partitions with a block of size at least four, designate four vertices in that block, put a fixed tree on them, and extend it within the whole partition to a forest. This bounds their number by binom(r,4) binom(S,D−3). Likewise two distinct blocks of size at least three give at most r⁶ binom(S,D−4). Summing the resulting factorial bounds gives an analytic O(r^−2) bound for the combined contribution of these two events, including the weight p^M (or the unweighted bound). The sum is therefore determined to first order by pairs and singleton blocks, and by one triple with pairs and singletons.

If there are j pairs and no triple, the weighted term is
```
p^j (r)_(2j)/(2^j j!) · (s)_(r−j)/s^r
= exp(−λ) (pλ)^j/j! ·
  [1 + {−2j(j−1) + 2jλ − (2/3)λ²}/r + O((1+j)^4/r²)].
```
The displayed first-order terms follow respectively from (r)_(2j)/(r(r−1))^j, the linear sum of j/s in log[(s)_(r−j)/s^(r−j)] (using the box index in that sum), and the quadratic sum of box-index squares. More explicitly, that log is −(r−j)(r−j−1)/(2s) − (r−j−1)(r−j)(2(r−j)−1)/(12s²) + O(r^−2). The expansion is uniform for j≤r^(1/8) on bounded complex λ-domains, and the discarded j-tail is smaller than any fixed power of 1/r by the factorial bound above (since the deficit is j). For one triple and j pairs the weighted term has leading form exp(−λ)(pλ)^j/j! · (2λ²/(3r))p³, with total O(r^−2) error by the same argument (deficit j+2). The factor 2λ²/(3r) comes from (r)_(2j+3)/(6·2^j j!) times the assignment factor (s)_(r−j−2)/s^r.

Sum the no-triple terms, add the one-triple terms and subtract the no-collision term (j=0). The result is
```
ψ(λ) = F(λ) + J(λ)/r + O(r^(−2)).
```
For example, the first-order coefficient in E[p^M] alone simplifies to −(2/3)λ²(1−p)³ exp(−(1−p)λ). The uniform complex estimate implies the same order of remainder for its first two λ-derivatives on a smaller domain, by the Cauchy estimates. The integer case agrees exactly with the interpolation at λ=S/s.

## Maximization

F has a unique positive maximum L because F'=−q exp(−qλ)+exp(−λ); F''(L)=−pq exp(−qL)<0. The uniform expansion on a compact set first localizes every maximizing λ to a neighborhood of L. Uniform second-derivative control there gives strict concavity and one continuous maximizer λ_c=L−J'(L)/(r F''(L))+O(r^−2). The maximizing grid points λ=S/s are bracketing neighbors of λ_c and have spacing O(r^−2), so the same formula holds for them. Plugging in the derivatives gives c above; substituting into s=S/λ and into F+J/r produces the other two formulas. The concavity and localization arguments are uniform when p lies in a compact subset of (0,1).
