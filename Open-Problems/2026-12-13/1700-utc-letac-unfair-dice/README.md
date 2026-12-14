# Letac's unfair-dice conjecture through 14 total support labels

**Theorem.** Two independent dice whose total is uniform over attainable sums must each be fair if their supports have at most 14 labels in total. Individual integer labels may be arbitrarily large, with arbitrary gaps. Equivalently, any unfair counterexample must have at least **15** distinct supported labels in total. We do not assert that a counterexample exists at 15 or any other size.

The [previous all-spacings cutoff was 11](https://hexagonmath.org/2612.00708v1) by the eight-submaximal-label theorem; this dossier builds on that theorem and [Baravelli's trinomial theorem](https://hexagonmath.org/2611.00674v2). The [underlying all-size problem](https://people.maths.ox.ac.uk/greenbj/papers/open-problems.pdf#problem.28) remains open. This is a result about support cardinality, not maximum polynomial degree.

| Total support size | Maximal-weight position profiles | Exact collision partitions | Exact rational contradictions |
|---:|---:|---:|---:|
| 12 | 3 | 6 | 6 |
| 13 | 18 | 40 | 40 |
| 14 | 112 | 135 | 135 |
| Total | 133 | 181 | 181 |

Each surviving partition is excluded by an explicit rational identity; 145 use multipliers of degree 1, and 36 use degree 2. Fair dice can have uniform sums exactly when their ordered label pairs give mutually different totals.

## Reproduce

1. Read [PROOF.md](PROOF.md) for the reduction, symmetry, proof of exhaustive gap enumeration and weight identities.
2. Run `node verify-spacings.cjs profiles.json` for the fully independent BigInt gap-space enumeration; its optional integers are upper support bound, minimum replay size, maximum replay size, and first die's support size, e.g. `node verify-spacings.cjs profiles.json 14 14 14 7`. Running separate shapes is convenient on a slower computer. The default reruns every case. The archived pattern deck was produced independently with exact QF_LRA.
3. Run `python3 verify-identities.py profiles.json identities.jsonl`. This expands every rational sum-of-polynomial-products certificate in the Python standard library. No Gröbner-basis package, SMT solver or floating optimizer is used to check the identities.

Four adaptive rounds: 12-label pilot; 13-label generalization with an extra unit; 14-label two-extra-unit sweep and exact ideal identities; independent gap/certificate audit. [Ledger](hypotheses.csv) reports separate spacing-profile and concrete weight-system obligations, not repeated random samples. Total 15 and above are untested. The historical [pre-test gate](STATE-OF-THE-ART.md) notes related finite-degree work. Ghidelli's arXiv:2209.09843 is cited for history and the (0,2,5) trinomial; the unneeded degree-20 characterization in the initial gate should not be attributed to that paper. For comparison, [Hasanbegović, arXiv:2611.14596, §1](https://arxiv.org/abs/2611.14596) reports earlier complete product-degree checks through 32 and [Hare's different factor-degree computation](https://doi.org/10.1080/10586458.2025.2527786).
