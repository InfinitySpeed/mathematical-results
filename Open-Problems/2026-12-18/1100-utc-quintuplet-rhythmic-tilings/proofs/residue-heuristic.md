# A residue-conditioned counting heuristic, not an existence proof

Keep the notation p,n,K from the exact proof. For every step d, there are s_d=pn−(p−1)d starts. Split these weights into A (nonmultiples of p) and B (multiples of p). Write e_j for an elementary symmetric sum. In a residue-balanced sector using pg multiple steps, total candidate progressions before placement constraints have weight e_(n−pg)(A)e_(pg)(B). For a multiple step d the number of starts is divisible by p, so its start residue is uniform, independently across chosen rows. Requiring exactly g multiple rows in each residue retains fraction (pg)!/((g!)^p p^(pg)) exactly.

Approximate, conditionally on this pattern, each nonmultiple row by one independent uniform point per residue, and each multiple row by an independent uniform p-subset of its designated residue. Each residue then contains n−pg labeled singles and g labeled p-subsets. The exact cover probability **in this surrogate** is
```
[n! / (n^(n−pg) ((n)_p)^g)]^p .
```
The numerator is the number of bijective assignments after canceling (p!)^g from numerator and denominator; (n)_p=n(n−1)…(n−p+1). Sum the product of these factors over g. For p=5, the [exact arithmetic evaluation](../verification/heuristic.mjs) first exceeds one at n=31 (about 1.589, compared with 0.858 at n=30). The source's unconditioned model first exceeds one at n=37, which the verifier also reproduces. This model is still heuristic: in a real AP, points in different residues are correlated and their marginals are not exactly uniform at fixed d. Neither crossing proves existence, an exclusion, or the location of the true minimum. It gives a sharper baseline for where to direct a search, not a guarantee.
