# Exact Hermitian polarization for four unequal cell sizes

**Result:** a rational inequality decides precisely which four independent cell sizes preserve the top Hermitian eigenvalues of both a directed four-cycle blow-up and its arc-complement under diagonal polarization throughout the full phase window. The sole necessary test is also sufficient: the original both-digon state, at exp(iπ/3), with the worse output direction.

This answers the unequal-cell question explicitly posed in §7 of [Meng–Zhang–Zhang](https://arxiv.org/html/2612.26951v1#S7). Their Theorem 5.4 gives the previously symmetric case b=d; our criterion recovers it. The classification is for this specific digraph operation, not arbitrary Hermitian graph changes. No independent publication or priority claim.

* [Dated prior-art gate](STATE-OF-THE-ART.md)
* [Theorem, proof and exact examples](PROOF.md)
* [Four adaptive rounds and 20 tested hypotheses](hypotheses.md)
* [Deterministic verifier](verification/verify.js): run `node verification/verify.js`. It replays 80,000 exact determinant identities, 63,365 exact independent boundary classifications, the finite Bernstein certificate in two ways and 10,240 numerical top-root checks. Numerical controls are not substitutes for the proof.
