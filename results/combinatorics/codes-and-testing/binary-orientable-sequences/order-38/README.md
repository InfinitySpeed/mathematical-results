# Binary orientable sequences: order 38

**Exact maximum period: 137,433,986,454.** The dual certificate requires at
least 4,704,874 omitted reversal classes. The supplied connected witness
omits exactly that many.

The witness was obtained by the [proof-guided sparse repair](../upper-bound-engine/PROOF-GUIDED.md),
starting from a connected candidate four short of the bound. The proof
replay checks the final witness, not the heuristic used to find it.

1. Download the [replay archive](Binary-orientable-order-38-exact.zip).
2. Verify SHA-256 `53fa8cb2eeed44ee99ae2e4782a411378d8b3ef42404ef83b7220570b010359d`.
3. Extract the archive and run `bash replay.sh` (GNU C++17/C++20, Python 3 and
   sha256sum). No optimization library is needed.

The exact omission lower bound is `19,271,163,904 / 4096 = 4,704,874`.
Two independent implementations confirm connectedness of the remaining
edge-bearing quotient. See `PROOF.md` in the archive for the complete
argument. This is a computer-assisted proof, with no external review or
priority claim.
