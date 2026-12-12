# Batch 01 — no measure in (1, 6/5] through degree eight

This is a low-degree reproduction and test of the method, not a new published-range bound. Smyth's theorem excludes the nonreciprocal irreducible cases. For reciprocal f of degree 2m (odd reciprocal degree is reducible except the trivial linear case), write f(x)=x^m g(x+x^{-1}) with g monic integral. If M(f)≤6/5, every root t of g satisfies |t|≤61/30 and |Im t|≤11/30, from 5/6≤|x|≤6/5. Coefficient bounds from elementary symmetric sums are exact. The sums of powers of the t-roots are real; writing t_i=a_i+ib_i gives s2≤m(61/30)^2 and s2≥s1²/m−m(11/30)^2. These give conservative integer filters.

For real-coefficient q, the strict disk test first checks |q(0)|<|lead(q)| and then recurses on (lead(q)·q(x)−q(0)·x^deg(q)·q(1/x))/x. Rouché proves equivalence for the strict disk: both polynomials have the same count of interior roots before removing the root at zero, and a unit-circle root of the original would be shared with its reversal, preventing the transformed polynomial from passing the strict test. Apply after an exact rational change of radius. For reciprocal f, the product of moduli of all roots outside the circle is M(f); at most m such roots occur. The roots of the k-th exterior-power characteristic polynomial are precisely the k-subset products of roots of f; Newton identities compute that monic polynomial over the integers. Thus all these radii for k=1..m must be ≤6/5. Equality at that radius is impossible for a product of algebraic integers: the squared modulus would be the rational noninteger algebraic integer 36/25. All calculations use BigInt. Accepted cyclotomic products are verified by exact divisions (no assertion that the cyclotomic table is exhaustive is needed for exclusion).

| Degree | Integer candidates after trace filters | Pass single-root disk | Certified cyclotomic | Fail pair-product disk |
|---:|---:|---:|---:|---:|
| 2 | 5 | 5 | 5 | 0 |
| 4 | 27 | 19 | 19 | 0 |
| 6 | 935 | 59 | 59 | 0 |
| 8 | 218,085 | 171 | 165 | 6 |

No survivors of small positive measure. Run `node verification/lehmer-trace-schur.js` from the programme directory. The coefficient candidates are coverage cases, not 219,052 separate hypotheses. This batch tests two mathematical screens: whether single-root disk filtering suffices (it fails at degree eight), and whether adding the product radii suffices in the tested range (it passes). Both the general lower bound and usefulness of this method at much higher degrees remain open questions.
