# Fifty hypotheses and four adaptive iterations

Each row is a structural idea, proof test or algorithmic variant. The thousands of arithmetic inputs are not counted as separate hypotheses. A candidate not found below a cap is not excluded outside the specified method.

## I. Reverse the cofactor perspective
1. For a fixed m and prime input, reduce to divisors of (m+1)^2+phi(m)^2 — proved.
2. The same divisor reduction works for n=ap with p not dividing a — proved.
3. The reduced divisor condition always implies the original one — refuted, e.g. (a,p,m)=(2,3,34).
4. Remove gcd(a,m) before comparing and regain equivalence for the quotient modulus — proved and exact controls.
5. The reduced and original conditions coincide when a and m are coprime — proved.
6. Using large-divisor injectivity can rule out small witnesses for almost all prime inputs — proved.
7. The argument can extend the exponent to an arbitrarily sharp power of the largest prime factor — proved.
8. The required divisor maximum bound can be derived elementarily — proved by splitting primes.
9. Inputs whose largest prime has squared multiplicity can be discarded in the active range — proved with counting.
10. Tracking norm size by the largest-prime exponent sharpens the constant — proved.
11. The density statement has an explicit consequence at square-root scale — proved.
12. Even positive powers admit the same reverse method — proved.
13. Odd powers always satisfy the same positive-norm bound without exceptions — not tested.
14. Stronger average divisor bounds lower the exponential loss to a power of log n — not tested.
15. The reverse count can imply existence of witnesses — not proved; not used.

## II. Transfer and enumerate support families
16. Common prime-support multipliers admit an exact valuation criterion — proved.
17. Squaring any multiplier works regardless of where its primes divide the inputs — not asserted, untested in full.
18. Square multipliers using only shared or coprime primes work — proved.
19. One-sided shared primes can be included by two different Euler-ratio factors — proved.
20. Norm strip plus an original check is exact under a prescribed radical — proved.
21. Radicals are sufficient to test all witnesses in a fixed smoothness class, without a magnitude cap — proved.
22. No witness at 33 uses only primes at most 47 — exact factor-and-divisor replay.
23. No witness at 482,254 uses only primes at most 37 — exact factor-and-divisor replay.
24. Extending the 482,254 smoothness alphabet to 47 finishes within the run — timed out; no S=47 assertion at that input.
25. Separate exact literal scans agree with radical-derived candidates below a common cap — verified.
26. A single repeated large prime q can be reduced by eliminating q in a quadratic congruence — necessary condition proved.
27. For late input 1,029,983, testing m=tq² for t≤128 supplies a bounded witness — none found in that completed cofactor trial.

## III. Push the finite existence and quadratic prefixes
28. Low m scans suffice for every newly tested input — refuted, 16,454 sparse patches were needed.
29. A factored small-cofactor search can supply valid witnesses for all residuals through 520,000 — verified.
30. Requiring the quadratic cap during rather than after selection can fill failures — verified on the same interval.
31. The same certificate workflow extends beyond the source's safe-prime samples to the full million-input prefix — verified.
32. All remaining inputs with an initial over-quadratic candidate are true exceptions — refuted by subsequent capped witnesses.
33. Deeper fixed-cofactor search supplies a bounded witness for safe prime 986,339 — verified.
34. The sparse certificate at the one-million cutoff can be independently verified by the linear-totient replay — verified.
35. Beyond a million the same method produces a full input interval through 1,250,000 — verified.
36. The last difficult input 1,029,983 only admits the over-quadratic witness first found — refuted by a later bounded witness.
37. No further exception exists through 1,250,000 — verified by combining the source's prefix with the explicit new witnesses.
38. A further interval through two million has been certified — not tested.

## IV. Close one exact minimum and verify the evidence
39. The 986,339 witness found by deeper bounded search is the true first one — verified with a segmented totient sieve.
40. Reordering candidates by nondecreasing prime factorization gives the same minimum — verified independently.
41. No other witness at 986,339 lies at or below 80,986,193 — verified by full factor-tree count.
42. A long minimality scan at 1,029,983 was completed — not tested, only an upper bound is claimed.
43. Candidate arithmetic can be independently checked without trusting a factor tool's labels — verified by exact product and primality tests.
44. Published auxiliary safe-prime witnesses already constitute a million-input contiguous certificate — excluded by source scope audit.
45. The sparse patches can be archived without relying on third-party solvers for verification — verified using standard C++/Python plus GNU factor with certified factors.
46. The full quadratic conjecture is recovered after the two exceptions — not tested in full.
47. There is a third exception above 1,250,000 — not tested.
48. The new lower bound extends to every n pointwise — untested; only an almost-everywhere theorem is claimed.
49. Squares or other transfers cover all remaining radicals — untested.
50. The general existence conjecture follows from the present methods — not established; not reported as tested globally.
