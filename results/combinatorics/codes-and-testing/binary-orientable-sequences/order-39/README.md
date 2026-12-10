# Binary orientable sequences: order 39

**Exact maximum period: 274,867,975,284.** The independently verified
upper certificate requires at least 9,407,372 omitted reversal classes.
The supplied connected witness omits exactly that many.

The two connectivity implementations found 1,868 blocked raw contexts,
136 exceptional quotient contexts and zero detached edge-bearing
components. The attaining witness is obtained using physical repairs on
the lift of the order-38 witness and two relaxed supports.

## Replay

1. Download [part 0](Binary-orientable-order-39-exact.zip.part0) and
   [part 1](Binary-orientable-order-39-exact.zip.part1).
2. Join the parts and check the archive SHA-256:
   `152f4f178fe89f51e18aeed7dcc8dcc9f7bb924110f069be82472aa16ddce146`.
3. Extract and run `bash replay.sh` (C++17/C++20, Python 3 and sha256sum).
   No solver or external data is needed.

```sh
cat Binary-orientable-order-39-exact.zip.part0 Binary-orientable-order-39-exact.zip.part1 > Binary-orientable-order-39-exact.zip
sha256sum Binary-orientable-order-39-exact.zip
```

On Windows PowerShell, use `cmd /c copy /b "Binary-orientable-order-39-exact.zip.part0+Binary-orientable-order-39-exact.zip.part1" "Binary-orientable-order-39-exact.zip"` to join the files.
See `PROOF.md` in the archive for the argument. No external acceptance or
priority is asserted.
