# Binary orientable sequences: order 36

**Exact maximum period: 34,357,388,844.** The upper certificate requires at least 2,218,452 omitted reversal classes. The supplied connected witness omits exactly that many.

The upper search starts from no supplied witness or marks. The verifier checks the final matching certificate, which enforces single use for 1,559 marked physical classes. A separate repair supplied the attaining witness, checked by two connectivity implementations.

## Verify

1. Download the [replay archive](Binary-orientable-order-36-exact.zip).
2. Verify its SHA-256: `44875c5ea095999b0dbc47ac0eda52f6cfd7b6040aab144393223beb546602da`.
3. Extract the archive and run `bash replay.sh` (C++17/C++20, Python 3 and sha256sum). The script checks the integer upper certificate and the sparse witness, without an optimizer.

The upper certificate's exact omission lower bound is `9,086,779,392/4096 = 2,218,452`. See `PROOF.md` in the archive for the reduction and checks.

## Comparison

Running the construction of [van den Berg](https://doi.org/10.5281/zenodo.24717490) at order 36 gives 34,357,246,374 bits; this is a computed extension of the construction, not a published row of Table 1. The exact maximum above is 142,470 bits larger. This is a reproducible computer-assisted proof; no external review or acceptance is claimed.
