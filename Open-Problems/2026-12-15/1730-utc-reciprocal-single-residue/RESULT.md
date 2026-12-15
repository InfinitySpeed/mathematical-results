# An exact bipartite closure for two 2-adic strips

Let N be positive, and let B be any reciprocal-triple-free base whose even elements below or at N/2 are absent. For each of two integers v,w >= 2 with |v-w| >= 2, choose one residue class modulo 2^(2v+1) or 2^(2w+1) respectively, with valuation v or w, and restrict it to [1,N/2]. Delete from these two strips any individual extension that already produces a triple with B. Let survivors be X and Y. Form a graph with one edge per pair x in X, y in Y for which

    z = xy / |x-y| is an integer in B, and z > max(x,y).

Then the exact number of additions is |X|+|Y|-nu, where nu is the maximum bipartite matching size. A maximum independent set reconstructs the additions. When B contains the full upper half, the test on z is simply N/2 < z <= N and integrality. The single-strip version needs only the independent one-element tests: every surviving candidate can be included at once.

## Proof
For two elements of the same strip at valuation v, a distinct pair x,y has v2(x-y) >= 2v+1. If either is the unique smallest denominator of a triple, the third denominator, that harmonic difference, is nonintegral. If they are the two larger denominators, both have the same normalized odd residue modulo 4, so their harmonic sum denominator xy/(x+y) has valuation v-1. It is below N/2, absent from B, and in neither strip since the chosen levels are at distance at least two. This includes the case of three candidates in the same strip. Every three-candidate triple would repeat a strip by pigeonhole and is therefore impossible.

Two candidates of distinct valuations can have their third in B only when one candidate is the smallest, the other is the middle, and the third is in the upper half: both xy/(x+y) and xy/|x-y| are even whenever integral (specifically min(v,w) and max(v,w), respectively), and B has no even denominator in the lower half. If z is in the upper half it automatically exceeds both candidates. One-candidate triples were already removed, and B has no triples. Thus valid additions are exactly independent sets in the stated graph. König's theorem proves the formula. It also gives matching and minimum-cover certificates of equal size.

For the Cambie base (upper half plus odds <= N/4), the base itself is valid: the smallest denominator would have to be an odd number <= N/4; both of its partners must be even, hence above N/2, a contradiction after summing inverses. The odd/even fact follows from the parametrization (g u v, g u(u+v), g v(u+v)) with coprime u<v (the last two entries may be exchanged in sorting). The parametrization follows by reducing the ratio between the two summand denominators; here a=g u v is always smallest.

## Independent tests
For levels 2 and 4, tested all 64 residue pairs over 18 sizes from 56 to 64,000, for 1,152 cases. Compared primitive parametrization to direct harmonic differences through N=1,000 (2,846 literal triples); checked the pair graph directly through N=8,000 and enumerated all residual candidate subsets through N=400. For each matching computed a same-size vertex cover and checked the whole resulting set. This used [verify.js](verification/verify.js), no third-party solver.

At N=4,000 the strips 20 mod 32 and 112 mod 512 yield 23 viable individual additions, but 112,116,3248 form a real cross-strip conflict, giving exactly 22 joint additions. At N=64,000 the best of these 64 pairs gives 324 extra elements, total 40,324; not an unrestricted optimum, not an asymptotic improvement, and not a public record. [Literature baseline](README.md).
