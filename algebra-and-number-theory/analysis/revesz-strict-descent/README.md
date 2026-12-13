# Révész strict descent through degree 430

* **Strict descent:** all 150 new adjacent inequalities from degree 280 to 430, by 151 independently checkable rational upper/lower certificates. The smallest certified gap is greater than 3.2428e−9. Combining with [Kim's previous verified segment](https://hexagonmath.org/2612.01435v1) covers all adjacent steps from 6 to 430, not arbitrary degree.
* **Infinite-degree interval:** −1.483194630645 ≤ A_* ≤ −1.483192366719. This interval is more than 6.22 times narrower than the 2,047-point [previous interval](https://aixiv.online/pdf/2612.01059). It uses the same Fejér transfer and two new independently certified rational grid LP bounds (4,095 and 5,119 points); it does not identify the limit exactly.
* **Coefficient penalties:** a simultaneous inequality eliminates frequencies 8, 9, 12, 13, 16, 17, 20, 21, 24 at every optimum of degree at least 280; 8, 9, 13 already vanish for every degree at least 100. This uses signed trials and complements the strict-descent tests; vanishing does not imply a plateau.

See [dated literature gate](STATE-OF-THE-ART.md) (baseline commit `1b0c6f0713011e83759be7aa247f30f82a2401e9`), [mathematical proof](PROOF.md), and [test ledger](hypotheses.csv). Five rounds: first pilot; verified/warm adjacent-chain batches; cold regeneration/tight-gap audit; signed single-frequency tests; two independent grid sizes. The signed experiments affected 23 distinct frequencies at 36 degree/frequency pairs; 12 produced exact certificates. The remaining 24 were not certified and are not counterexamples. Degree beyond 430 is not claimed or counted.

## Exact CPU audit

```sh
cat certificates/*.jsonl | python3 verify.py --require 280 430
python3 verify-signed.py < signed.jsonl
python3 verify-grid.py < grid.jsonl
```

The verifiers require only the Python standard library. Floating point is used only for display. Candidate generation is not part of any proof. The two grids use the same theorem and verifier, not two different proof methods.
