# Sharp grid-trace second-moment envelope for reciprocal polynomials

Track #15, 13 December 2026, 00:45 UTC occurrence. This improves the analytic envelope of [batch 79](79-lehmer-fixed-trace.md) precisely at grid traces, where its previous sharpness statement did not apply. This is a necessary filter, not an unrestricted Lehmer bound.

## Theorem

Let f(x) = x^m g(x+1/x) be a real monic reciprocal polynomial of degree 2m. Let zeta_i be the roots of g, put s = sum zeta_i, and suppose s is in the grid {-2m,-2m+4,...,2m}. If M(f) ≤ T and delta = T+1/T−2 ≤ 4, then

    sum zeta_i² ≤ 4m + 2 max(delta,delta²).

For every interior grid trace this is sharp in the real-coefficient class when delta≤1. It is also sharp for 1≤delta≤4 at every interior grid trace for m≥3.

## Proof

Write L=log T. In each reciprocal pair choose alpha_i with |alpha_i|=exp(l_i)≥1; the sum of l_i is at most L. Put z_i=Re(zeta_i) and clamp it to u_i in [-2,2]. The positive and negative overflow totals are a=sum(z_i−2)_+ and b=sum(−2−z_i)_+, respectively. Each overflow is at most 2 cosh(l_i)−2. This function on nonnegative inputs is increasing, convex and zero at zero, hence superadditive. Grouping by sign therefore gives nonnegative X,Y with X+Y≤L such that a=2 cosh X−2 and b=2 cosh Y−2. Let h=a+b, t=|a−b|. In particular 0≤t≤h≤delta by superadditivity.

The clamped sum is s−a+b. The sharp box bound at fixed clamped sum sets all but at most one coordinate at an endpoint, by convex redistribution between pairs; since s is a grid trace and t≤4, this is at most 4m−4t+t². The sum of squared overflows is at most a²+b²=(h²+t²)/2. Real coefficients give a real second moment, and discarding the negative imaginary-square contribution yields

    sum zeta_i² − 4m ≤ 4h + h²/2 − 4t + 3t²/2.

If T=1 the assertion is immediate. Otherwise put Z=sinh²(L/2)=delta/4 and z=sinh²((X+Y)/2). Hyperbolic addition formulas give h+4 = 4 sqrt((1+z)(1+t²/(16z))) when z>0. Since |X−Y|≤X+Y, z≥t/4, and (1+z)(1+t²/(16z)) is nondecreasing there. Taking z=Z bounds h above by 4 sqrt((1+Z)(1+t²/(16Z)))−4 (this also holds for z=0). Equivalently, 4h+h²/2 is at most 8[(1+Z)(1+t²/(16Z))−1]. The excess bound is now a convex quadratic in t on [0,delta], so its maximum is at t=0 or t=delta. At t=0 it is 2delta; at t=delta the preceding bound on h equals delta, giving 2delta².

For delta≤1 and an interior grid trace, start with the endpoint vector having that trace. Move one +2 and one −2 symmetrically out to ±(sqrt(T)+1/sqrt(T)); the remaining coordinates are unchanged. This gives M(f)=T and excess 2delta. For delta≥1 and m≥3, one sign occurs at least twice in the endpoint vector. Move two coordinates of that sign by ±delta, one inward and one outward. The inward coordinate remains in [-2,2]; the outward one contributes M(f)=T. Their trace is unchanged and the excess is 2delta². All extremizers here are real-coefficient examples, not integers.

## Exact replay and status

The [replay](85a-lehmer-grid-trace.js) compares with the batch 79 joint fixed-trace/Graeffe baseline on the same 15,625 degree-12 half-coefficient vectors, depth eight, initial T=1177/1000. Only two vectors are rejected earlier (both from depth five to depth three): (-2,2,-1,1,-1,1) and (2,2,1,1,1,1). Total transforms 31,402→31,398; same 256 terminal unclassified survivors. Exact controls exercise 83 log-budget splits, 190 balanced equality examples and three high-delta examples; parity-separated Graeffe recurrence cross-checks a fixed sample. These are controls, not hypotheses. The analytic bound plus sharpness is one scoped mathematical result, with marginal practical gain on this corpus.

[Mossinghoff–Rhin–Wu](https://doi.org/10.1080/10586458.2008.10128872) already determine the degree-wise minima of primitive irreducible noncyclotomic integer polynomials for each even degree through 54. This experiment does not compare against their full filter, settle a new degree, change an unrestricted Mahler bound, or assert priority.
