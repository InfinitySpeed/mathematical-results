# Exact maximum period at order 23

**The maximum period of a binary orientable sequence of order 23 is 4,172,220.** All cyclic 23-bit windows of the explicit witness are nonpalindromic and distinct even up to reversal. An integer certificate independently checked against all edges of the matching graph excludes any longer sequence.

| Comparison | Period |
|---|---:|
| Best earlier public construction located, [van den Berg, Table 1](https://doi.org/10.5281/zenodo.24717490) | 4,169,792 |
| Exact result here | **4,172,220** |
| Increase over that construction | **+2,428** |

- [Proof, reduction, and replay commands](PROOF.md)
- [Complete ZIP: witness, integer certificate, checkers, and logs](Binary-orientable-order-23-exact.zip)
- ZIP SHA-256: `772ee2b46ebc98406f7d8571eded1ef245d45c2ad3fdb9240dee29fed831d75b`

The maximum is 136 above twice the [exact order-22 maximum](../order-22/); this does not contradict fractional doubling. The order-23 certificate does not depend on the order-22 result.

Research and verification were AI-assisted. This is a reproducible computational result, not a claim of external review or acceptance.
