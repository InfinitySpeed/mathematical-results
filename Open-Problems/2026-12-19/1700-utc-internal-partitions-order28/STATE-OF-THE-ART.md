# Public baseline: 19 December 2026, 17:00 UTC

Target: is there a finite connected simple 12-regular graph on 28 vertices with no internal partition? An internal partition has two nonempty parts and every vertex has at least six neighbours in its own part. Equal part sizes are not assumed.

- [Shapko, Yurov, Iarochkin, Mamleev, Solganik, arXiv:2612.27709v1](https://arxiv.org/html/2612.27709v1#S8), Problem 8.5(1), asks precisely this. Proposition 3.34 and Theorem 3.29 exhibit orders 24–27; the order-27 example is J(12,C7). There is no order-28 conclusion for degree 12 in these statements. Theorem 3.40 concerns degree 14, not degree 12. Section 6 asymmetric partitions are a different target.
- [Ban–Linial, arXiv:1307.5246](https://arxiv.org/abs/1307.5246), Conjecture 4 motivated the order range, but the original general assertion is already false. [Bryan's larger-order constructions](https://chanzobryan.com/papers/quadratically-large-regular-graphs-without-internal-partitions/) address other degrees; they do not supply the exact degree-12 order-28 witness.
- No exact independent answer was located in the checked author, title, degree/order and problem-number queries. This is a literature search, not a priority guarantee. A connected degree-12 graph of order 28 cannot have disconnected complement, since that would imply a vertex has at least 14 cross neighbours in the original graph.

Progress gate: an explicit graph with an exhaustive independently replayable no-partition certificate, or a proof that every graph at these parameters admits an internal partition. Restricted construction checks do not answer Problem 8.5(1).
