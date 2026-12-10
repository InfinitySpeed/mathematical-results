# Exact maximum period at order 21

**The maximum period of a binary orientable sequence of order 21 is 1,038,614.** This is a result for cyclic binary words whose 21-bit windows are nonpalindromic and distinct even when read in reverse. The witness is checked directly; two integer upper-bound certificates exclude any longer sequence.

| Comparison | Lower bound | Upper bound |
|---|---:|---:|
| [van den Berg's consolidated preprint](https://doi.org/10.5281/zenodo.24717490), Table 1, Table 2 and Lemma 3.5 | 1,037,322 | 1,038,666 |
| Earlier computation in this project, superseded | 1,038,612 | 1,038,616 |
| Exact result here | **1,038,614** | **1,038,614** |

The initial lift from van den Berg's order-20 witness reached 1,038,568. Balanced edge changes raised it to 1,038,612; an exact weighted matching then supplied the 1,038,614-bit witness. The final period is 1,292 bits longer than the best earlier public construction located. The consolidated preprint explicitly leaves order 21 open in Section 6.4. No prior exact order-21 result was located in the public sources checked.

- [Proof, reduction, and replay commands](PROOF.md)
- [Complete ZIP: witness, both certificates, checkers, and logs](Binary-orientable-order-21-exact.zip)
- ZIP SHA-256: `4b4292ba5a4acfd2feafe343c2c9c7979c93baa6e593ca18b881afbe3893ac65`

The proof reuses the order-20 witness and flow potentials from van den Berg's supplement (CC BY 4.0) and extends his parity correction. The order-21 certificates were checked with exact integer arithmetic, independently of the optimizer. This result was shared for specialist review; no external review or acceptance is claimed. Research and verification were AI-assisted.
