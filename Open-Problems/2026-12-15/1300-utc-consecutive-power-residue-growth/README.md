# Erdős #436: growth of the first power-residue triple

Literature gate, 2026-12-15 UTC. For integer k≥2, r(k,3,p) is the smallest positive start of three consecutive nonzero k-th power residues modulo p, and Lambda(k,3) is its limsup over primes. The open question for odd k≥5 is finiteness for each fixed exponent; the growth in k is a separate question.

- Original [Lehmer–Lehmer–Mills–Selfridge paper](https://electronicsandbooks.com/edt/manual/Magazine/M/Mathematics%20of%20Computation/1960-2002/pdf/1962_v016_n080/2003130.pdf), Theorem 1: Lambda(3,3)=23,532.
- [Graham](https://www.cs.umd.edu/~gasarch/TOPICS/res/resgraham.pdf), pp. 1–2: arbitrary finite assignments of k-th power characters to rational primes via Kummer; treats four or more consecutive residues. The even-k triple obstruction is outside the present target ([catalogue #436](https://www.erdosproblems.com/436)).
- [Hildebrand](https://doi.org/10.1307/mmj/1029004331), Theorem 1: fixed-k finiteness for pairs, not for triples. [Dietzel](https://arxiv.org/abs/1309.7506) is a pair result.
- [ProofXiv, 16 Nov 2026](https://proofxiv.org/papers/fbf3f1ac-0e30-4bd2-92a7-fa5834c50928): lower bounds 99,999,999 (quintic) and 9,999,999 (septic), with independently replayed larger, non-Lean figures 313,714,024 and 180,317,500. None is a finiteness theorem; do not report a new small-exponent record without exceeding both relevant thresholds.

The target here is uniform lower growth in the odd exponent, not reproving the cubic case, improving a fixed small case by random trials, or claiming finiteness. Novelty is limited to comparison with the sources identified; none of those sources states the proposed growth result. No previous #436 rotation was located in the earlier rotation index.

- [Cinna Davis, December research package](https://itsdavis.com/solved-conjectures/results/erdos-436-power-residue-triples/) and its linked [scales](https://itsdavis.com/solved-conjectures/results/erdos-436-power-residue-triples/dec-scales/) and [review](https://itsdavis.com/solved-conjectures/results/erdos-436-power-residue-triples/dec-review/): partial work, especially a prime-density dichotomy and correlation criteria, not a basis for saying the odd-k question is closed.

## Outcome
[Proof and exact scope](RESULT.md) | [Hypothesis ledger](hypotheses.md) | [Iterations](iterations/summary.md) | [Replay](verification/check.js)

Proved a lower bound growing faster than every constant-base exponential, all large odd k, and avoidance simultaneously for an increasing range of odd differences. Fixed-k finiteness stays open. Gate commit: 0e685cc192412b8da9d0b7cc8c0cd03d95923de4.
