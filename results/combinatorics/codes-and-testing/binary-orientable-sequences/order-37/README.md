# Binary orientable sequences: order 37

**Exact maximum period: 68,714,778,136.** The upper certificate requires at least 4,436,456 omitted reversal classes. The supplied connected witness omits exactly that many.

The upper search starts from no supplied witness or marks. The verifier checks the final matching certificate, which enforces single use for 2,484 marked physical classes. A separate repair supplied the attaining witness, checked by two connectivity implementations.

## Verify

1. Download the [replay archive](Binary-orientable-order-37-exact.zip).
2. Verify its SHA-256: `918e7a3ed95b00288f8d001ee5930d7d2415e41ae39d24ae103c7a63173cd04c`.
3. Extract the archive and run `bash replay.sh` (C++17/C++20, Python 3 and sha256sum). The script checks the integer upper certificate and the sparse witness, without an optimizer.

The upper certificate's exact omission lower bound is `18,171,723,776/4096 = 4,436,456`. See `PROOF.md` in the archive for the reduction and checks.

## Comparison

Running the construction of [van den Berg](https://doi.org/10.5281/zenodo.24717490) at order 37 gives 68,714,496,018 bits; this is a computed extension of the construction, not a published row of Table 1. The exact maximum above is 282,118 bits larger. This is a reproducible computer-assisted proof; no external review or acceptance is claimed.
