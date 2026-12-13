# Erdős #273: shifted-prime covering beyond 72,000 and all 17-smooth moduli excluded

Two exact obstructions for a hypothetical cover of the integers by distinct moduli d=p−1 with p≥5 prime:

1. **Some selected prime p must exceed 72,000.** The previous finite cutoff located was [56,000, Majchrzak v2.1](https://doi.org/10.5281/zenodo.25027823). The cutoff increased by 16,000 (28.57%); this is a bound, not a construction or a resolution.
2. **Some modulus must have a prime divisor at least 19.** This rules out *all* covers with 17-smooth moduli, even if the selected primes p are arbitrarily large. The previous all-size smoothness obstruction located only forced a divisor at least 11 ([Eriksson, Theorem 1.1](https://airr.science/papers/ARR-2026-0470Q1HM1B94Q9RG/versions/v1/)). These two primes are different parameters.

The method retains how residual classes occupy 2-adic or 3-adic cosets during the parity-coupled distortion rearrangement. The bounds are integer/rational. The finite run uses 33,946 distinct residuals across six levels, with exact minimum proved margin above 0.000122. The smooth run uses 4,863 safe small-modulus candidates and 192 residual head orbits; it proves an exact margin above 0.000797 **after** subtracting the entire infinite tail. See [derivation](PROOF.md), [dated literature gate](STATE-OF-THE-ART.md) and [exact receipt](results.json).

The unrestricted conjecture remains open. In particular we do not declare 19-smooth moduli impossible. Incomplete searches were exploratory rather than a failure of nonexistence.

## Reproduce

```sh
python3 verify.py baseline   # published 56,000 control, matches exact historical result
python3 verify.py range      # 72,000 range result
python3 verify.py smooth     # 17-smooth result, no modulus-size assumption
node verify-tail.cjs         # independent Euler-product-minus-prefix tail arithmetic
node verify-toys.cjs         # exact finite micro-instances for the rearrangement
```

All proofs use the standard library; the candidate filter is safe even if a composite passes (true primes cannot be discarded). The 77 small structural checks exhaust 10,608 congruence placements; 16 of their occupancy patterns give a strictly sharper bound than unconditioned interval caps. These checks are controls, not replacements for the general proof. Records separate adaptive rounds, exact finite verification, conservatively included candidates, and unresolved probes. No priority claim beyond the cited search.
