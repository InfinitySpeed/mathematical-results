# Exact maximum period at order 26

**The maximum period of a binary orientable sequence of order 26 is 33,501,736.** Every cyclic 26-bit window in the supplied witness is nonpalindromic and distinct even up to reversal. A matching upper certificate, checked with standalone exact integer code, excludes any longer sequence.

| Comparison | Period |
|---|---:|
| Best prior published construction located, [van den Berg, Table 1](https://doi.org/10.5281/zenodo.24717490) | 33,496,470 |
| Exact maximum proved here | **33,501,736** |
| Increase over that construction | **+5,266** |

- [Proof, reduction and replay commands](PROOF.md)
- [Archive checksum](SHA256SUMS)

The complete ZIP is stored in two parts: [part 1](Binary-orientable-order-26-exact.zip.part1) · [part 2](Binary-orientable-order-26-exact.zip.part2). After downloading both to the same directory:

```sh
cat Binary-orientable-order-26-exact.zip.part1 Binary-orientable-order-26-exact.zip.part2 > Binary-orientable-order-26-exact.zip
sha256sum -c SHA256SUMS
unzip Binary-orientable-order-26-exact.zip
```

Research and verification were AI-assisted. This is a reproducible computational proof, not a claim of external review or acceptance.
