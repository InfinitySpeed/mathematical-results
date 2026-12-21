# Hypothesis ledger

Four adaptive rounds, followed by deferred work. 25 assessed, 25 not tested. See [result and proof](RESULT.md) and [exact replay](verification/cubic750.js).

## Initial structural and literal checks

1. **A fixed congruence modulus separates the complete equation.** Deferred: positive-density periodic avoidance is not implied by the local restrictions.
2. **Positive Jensen deficit governs all nondiagonal solutions.** Proved analytically and replayed on 4,620 scaled cubics.
3. **A first-order Taylor term alone could force no short solutions.** Insufficient on its own: deductions stop once the permitted deficit reaches a positive integer.
4. **Second-order Taylor excludes diameter below sqrt(w).** Proved for all fixed weights and exponents in the theorem.
5. **Integral deficit must be divisible by 2.** Proved in the unweighted cubic case; combined with divisibility by 3 via residues mod 6.
6. **When the center is a 3-adic unit the cubic deficit is divisible by 9.** Proved via mod 9 followed by mod 27; 94 scaled unit-center checks.
7. **Variance loses no more than 2W^2/3 for three inputs.** Proved by the adjacent-gap identity; all scaled cubic checks replayed.
8. **Cubic expansion permits an explicit asymptotic window constant.** Proved 3 in general, sqrt(27) for centers prime to 3; no sharp constructions found.

## Odd exponent divisor identity

9. **Two terms with equal coefficients admit an odd divisor certificate.** Proved from divisibility of x^e+y^e by x+y.
10. **The deficit and small coordinate determine the residue of the center.** Proved 2a w=h+b d mod x+y.
11. **The residue certificate never vanishes when q/b is not an e-th rational power.** Proved by the ratio argument.
12. **The exact-size kernel survives arbitrary unequal pair coefficients.** Deferred; no analogue of the small weighted deficit was proved.
13. **The remaining two roots are unique up to order.** Proved by strict monotonicity at fixed sum.
14. **The bound is insensitive to the integer exponent if it remains fixed and odd.** Proved with exponent-dependent constants; weighted controls through 170, powers 3, 5, 7, 9.
15. **The local obstruction survives choosing any specified left coordinate.** Proved only in the unweighted case by relabeling; 13,860 literal divisor checks.
16. **A left root can stay at bounded distance from the center even for tight cubic windows.** Refuted in the O(sqrt(w))-diameter regime by the nonzero residual lower bound.

## Counting and deletion

17. **Counting divisors for every fixed deficit and deviation bounds all ordered solutions.** Proved. Uses only polynomial size of the residual and uniqueness at fixed divisor.
18. **An asymmetric cut where one coordinate is closer improves the shell bound.** Proved exponent min(alpha,beta)+max(0,2 beta-1)+eta.
19. **Deleting centers alone suffices for a density-one set in the covered regime.** Proved uniformly over all other roots by the dyadic bound.
20. **The power-saving version stops at 2/3.** Derived threshold for this count, not shown to be a genuine barrier.
21. **The maximal-divisor bound handles a subpolynomial correction to 2/3.** Proved with exp(-K log w/log log w) using a prime-size split.
22. **The exact uncorrected 2/3 scale is covered.** Deferred; a sharper average over residual divisors is needed.
23. **The unrestricted positive-density conjecture follows.** Not proved; the derived shell estimate gives no such conclusion for linear-width solutions.

## Finite controls and exact transversal

24. **Pair sum hashing gives an exact small-instance solution list.** Ran through 750 and verified against independent two-pointer enumeration; 33 solutions.
25. **All solutions available through 100 lie on the diagonal.** Verified in the exhaustive two-method census; first maximum is 108.
26. **Separating the support hypergraph into connected components preserves the exact deletion optimum.** Proved by disjoint supports and replayed at every change point through 750.
27. **Branching on a surviving support reproduces subset exhaustive search.** Full two-method match at every change point.
28. **A disjoint-solution packing certifies the endpoint optimum.** Verified at 750: 18 pairwise disjoint supports plus an 18-root deletion witness.
29. **A single tested exponent proves the arithmetic means conjecture for all exponent choices.** Not attempted; numerical counts are finite controls.

## Deferred or deferred after audit

30. **Use two nearby coordinates jointly.** Not tested in this occurrence; no result claimed.
31. **Use an average divisor bound rather than the worst divisor bound.** Not tested in this occurrence; no result claimed.
32. **Separate square factors of the cubic residual.** Not tested in this occurrence; no result claimed.
33. **Estimate smooth residuals using norm-form arithmetic.** Not tested in this occurrence; no result claimed.
34. **Use an exact congruence obstruction when the weight ratio is a rational power.** Not tested in this occurrence; no result claimed.
35. **Study even exponents with a different factorization.** Not tested in this occurrence; no result claimed.
36. **Adapt the certificate to independent coefficients.** Not tested in this occurrence; no result claimed.
37. **Use four summands with one odd cancelling pair.** Not tested in this occurrence; no result claimed.
38. **Use two cancelling pairs and convolve the divisor counts.** Not tested in this occurrence; no result claimed.
39. **Try a fixed deficit with a rational parametrization.** Not tested in this occurrence; no result claimed.
40. **Find matching families at sqrt(w) diameter.** Not tested in this occurrence; no result claimed.
41. **Find matching families at w^(2/3) diameter.** Not tested in this occurrence; no result claimed.
42. **Prove the canonical center count is below the solution count.** Not tested in this occurrence; no result claimed.
43. **Bound the minimum possible growing center as a function of deviation.** Not tested in this occurrence; no result claimed.
44. **Classify the equality window in the variance argument.** Not tested in this occurrence; no result claimed.
45. **Use a coloring for the large-diameter remainder.** Not tested in this occurrence; no result claimed.
46. **Try interactions between disjoint multiplicative scales.** Not tested in this occurrence; no result claimed.
47. **Link the residual splitting to the signed prime-factor construction.** Not tested in this occurrence; no result claimed.
48. **Seek a sharp weighted leading constant by constrained variance.** Not tested in this occurrence; no result claimed.
49. **Compare a larger finite census to a complete public table.** Not tested in this occurrence; no result claimed.
50. **Test higher-arity sparse-repetition supports.** Not tested in this occurrence; no result claimed.
