# Smaller candidates for the cubic strong-list gap

[Knor–Škrekovski](https://arxiv.org/html/2612.27530v1#S5) left open whether their 14-vertex cubic example with ordinary strong index six and list strong index greater than six is smallest. We exhaust the ordinary six-color candidates on 10 and 12 vertices and prove six-choosability on 11 of the 33 twelve-vertex candidates. The remaining possibilities are one graph on 10 vertices, 22 on 12, and the known witness at 14. We do **not** settle the minimum.

No gap at orders 10 or 12 can be witnessed by a palette of seven colors: every assignment of six allowed colors per edge from such a palette can be colored on each of the 34 candidates. This is a separate universally quantified theorem, not inference from sampled lists. The proof gives a reusable criterion for k-colorable graphs with classes of size at most three and lists of size k drawn from k+1 colors. Some candidate graphs are not eligible for the six-color Alon–Tarsi certificate, and four density-eligible ones provably have none; this is not a negative result on six-choosability.

- [Baseline before computation](README.md)
- [Proof and verification details](proofs.md)
- [Four-stage hypothesis ledger](hypotheses.md)
- Exact replay: `node verification/verify.mjs`.
- Longer exploration: `node verification/search.mjs` with `at`, `twins`, `pools`, `mixed`, `random`, or `weak`.
