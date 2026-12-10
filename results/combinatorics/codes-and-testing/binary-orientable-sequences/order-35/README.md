# Binary cyclic orientable sequences: order 35

The exact maximum is **M35 = 17,177,652,102**. A balanced, connected construction omits 2,086,010 reversal classes; two integer upper certificates prove that no cyclic orientable sequence can omit fewer.

Both upper certificates enforce selected physical capacities directly, using two different sets of constrained reversal classes. Two independent connectivity checks verify the sparse witness.

## Reproduce the result

1. Download the [verification archive](Binary-orientable-order-35-exact.zip).
2. Verify its SHA-256: `ba387f139aef1803864288e0b2d913506a1171c158a3c51dce713dd9a9f3f2a6`.
3. Extract the archive and run `bash replay.sh` with C++17/C++20 compilers and Python 3. No optimizer is needed for either upper-bound replay.

## Comparison

[van den Berg](https://doi.org/10.5281/zenodo.24717490): 17,177,510,280 (checked extension of the earlier construction, not a published Table 1 row); the earlier explicit upper bound is 17,177,901,458.

The result has a computer-assisted certificate. No external acceptance or peer review is claimed.
