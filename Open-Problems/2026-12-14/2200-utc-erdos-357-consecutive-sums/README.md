# Erdős #357: a 0.613 asymptotic upper bound

Let f(n) be the maximum size of a subset of {1,…,n} whose sums over all nonempty consecutive blocks in increasing order are distinct. Then limsup f(n)/n ≤ 0.613. This does not resolve the [question](https://www.erdosproblems.com/357) f(n)=o(n).

## Proof

Write s=0.387 and k=ceil((1−s)n). If a valid set of size ≥k exists, its first k elements a₁<…<aₖ are also valid. For T=n floor(sqrt(n)), the blocks ending at i of lengths from 1 to min(i,floor(T/max(aᵢ,sn))) all have sum at most T. They contribute distinct positive integers, so their total number is at most T. Rounding costs O(n), truncation at i costs O((T/(sn))²), and division by T gives
`Σᵢ1/max(aᵢ,sn) ≤ 1+o(1)`.

Let H={a∈{1,…,n}:a>sn}; its size is k. Each omitted a∈H is replaced by one element ≤sn, so the resulting sum equals Σ_{a∈H}1/a plus the total cost of omissions, where the scaled cost of omitting a is w(a/n)=1/s−1/(a/n).

* For each even x>sn with 2x+1≤n, at least one of {x,x+1,2x+1} must be omitted. Otherwise the first two are consecutive in the list and sum to the third. Charge w(x/n). The sets are pairwise disjoint: the consecutive pairs are below or at (n+1)/2, the distinct singleton sums above 2sn.
* For each y≡0 mod 4 with n/2<y and 3y/2+2≤n, set x′=3y/2+1. At least one of {y,y+1,y+2,x′,x′+1} must be omitted, because the two indicated consecutive blocks have equal sum 3y+3. Charge min(1,w(y/n)). For all sufficiently large n these sets are pairwise disjoint within this family: their first blocks have stride four and lie below 2n/3, and their second blocks have stride six and lie above 3n/4. The only possible overlap with the first family is the odd x′, which can equal 2x+1. A shared point has remaining cost w((2x+1)/n)−w(x/n)=n/x−n/(2x+1)>1 because x≤(n−1)/2. All nonshared points cover their own charge by monotonicity of w.

Thus one may assign each charge to an omitted point of its set, even when both families choose the same point. With Riemann sums the resulting lower bound on harmonic demand is
`−log(s) + ½∫[s,½] w(u)du + ¼∫[½,⅔] min(1,w(u))du + o(1) > 1.0026 + o(1)`.
This contradicts the upper bound. The accompanying checker uses rational lower Riemann sums (which already exceed 1.0023) and independently bounds the logarithms by their positive power series.

## Relation to public work

The proof targets exactly the consecutive-block condition, not distinct sums over arbitrary disjoint sets. The weaker documented comparison 2/3−1/512 follows from the singleton-versus-longer-block result of [Coppersmith–Phillips](https://doi.org/10.1137/S0895480193244139). See also [Hegyvári](https://doi.org/10.1007/BF01949064), [Hegyvári–Pach–Tang](https://arxiv.org/abs/2611.30462), and [Davis's research notes](https://itsdavis.com/solved-conjectures/results/erdos-357-distinct-consecutive-sums/). No claim of exhaustive priority or complete resolution.
