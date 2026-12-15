# Reproducible verification

Run with Node 18 or later; no packages, input files, solver, network, floating-point optimization or external table are required.

- interval-certificate.js normalizes the parameter domain, computes rational half-plane intersections, and checks each merged color interval. All arithmetic on its bounded integer geometry is exact within JavaScript's safe range. Its output records the chambers and exact checks separately for k=1 through 15.
- direct-certificate.js separately checks the three explicit triangles, compares every translated breakpoint pair at their vertices, and uses an ordinary forward recurrence at the barycenters. The direct script's extended stress panel includes k=16,17,30,51,110 in addition to its dense smaller sweep; this is a control and not the all-parameter proof.
- results.json contains the exact logs. The mathematical reduction of unbounded k (so no empirical extrapolation) is in RESULT.md.
