# Exact universal extension strengths of Paley graphs

A Paley graph of odd prime-power order (q\equiv1\pmod4) is (k)-existentially closed ((k)-e.c.) if **every** prescription of which of (k) specified vertices to join has at least one witness outside those vertices.

## Exact low-order thresholds

- (2)-e.c. holds exactly from order **9** onward.
- (3)-e.c. holds exactly from order **29** onward.
- (4)-e.c. holds exactly from order **89** onward.
- At (k=5), the first passing order is **509**. The property is not monotone at these orders: **529** and **569** fail after earlier positive orders. The full last-exception certificate is being checked against the known automatic cutoff at 1340.

The assertions range over **all admitted prime powers**, not just primes, and require the witness to be outside the prescribed set. The ordinary Paley VC-dimension asks for **one** well-chosen shattered set and is a different problem.

## Scope and prior art

The earlier [finite prime census](https://www.matpic.com/essays/the-squares-that-answer-every-request/) already reports the first prime orders at (k=2,3,4) and tests primes through 113. Here the finite exact certificates bridge every applicable prime power to the published analytic cutoffs, giving all-order classifications. The cutoffs are reproduced and credited, not claimed new. See [proofs](PROOF.md) and the [dated literature gate](STATE-OF-THE-ART.md).

The projective-orbit checker uses invariance of relative signs under fractional linear maps, and is cross-checked with a separate plain affine normalized search. A missing pattern is certified by a literal histogram. The dossier also gives a Frobenius-orbit upper bound for the *universal* extension size on an infinite family of extension fields.
