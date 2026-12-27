# Exact universal extension thresholds of Paley graphs

A Paley graph of odd prime-power order $q\equiv1\pmod4$ is $k$-existentially closed ($k$-e.c.) if **every** prescription of which of $k$ specified vertices to join has at least one witness **outside** those vertices.

## Exact classifications for all orders

| Requested vertices | Exactly when the Paley graph is $k$-e.c. |
| --- | --- |
| 2 | $q\ge9$ |
| 3 | $q\ge29$ |
| 4 | $q\ge89$ |
| 5 | **$q\ge509$ and $q\notin\{529,569,953\}$** |

Thus the property at $k=5$ **first** holds at 509, but only becomes permanent **after** 953. The three gaps are genuine exceptions and not an artefact of checking only primes: $529=23^2$ has two distinct obstruction orbits. At $569$ and $953$ the unique failing projective orbit is the *same* Bolza configuration. In particular at $953$, $i=442$ satisfies $i^2=-1$, and the five vertices $\{0,\pm1,\pm i\}$ form a clique with **no** common neighbor. The completed failure census gives exactly 226,814 affected five-sets at this order, half cliques and half independent sets. See [the Bolza trace certificate and failure orbits](BOLZA.md).

These are conclusions about **all** valid field orders and every prescribed set, not the more permissive ordinary Paley VC-dimension.

## Verification and prior art

The first prime orders at $k=2,3,4$ had already appeared in [a published finite exposition](https://www.matpic.com/essays/the-squares-that-answer-every-request/) checking primes through 113. Here exact finite checks bridge every admitted field order to the published analytic cutoffs; those cutoffs are explicitly credited, not advertised as new. The $k=5$ catalogue includes 120 admissible field orders up to 1339 (106 primes and 14 proper prime powers), with 64 positive orders and 56 literal failure certificates. All 29 admissible orders strictly between the final exception 953 and the analytic cutoff pass the exact checks; every higher order passes by the analytic inequality. The exact search inspected 88,930,669 retained normalized candidates across its recorded order runs, combining affine enumeration, projective bitsets and exact elliptic traces. Independent affine searches reproduce the first positives at 509 and 521. See the [literature review](STATE-OF-THE-ART.md), [proofs](PROOF.md) and [hypothesis ledger](HYPOTHESES.md).

The dossier also gives an analytic Frobenius-orbit obstruction for universal shattering along an infinite family of extension fields, and exact full-subfield witness-pattern counts in quadratic and sufficiently large fixed-degree extensions. The growing-$k$ universal asymptotic problem is not solved.

Run `node verify.js` for the complete classification, or `node verify.js --quick` for a smaller check. Use `--range=500:600` to verify a chosen field-order range; `--pure` uses projective bitsets without the elliptic shortcut, and `--hybrid` extends the trace shortcut to the upper range. The options `--affine` and `--catalogue` replay the independent affine positive checks and the full failure-orbit censuses, respectively.
