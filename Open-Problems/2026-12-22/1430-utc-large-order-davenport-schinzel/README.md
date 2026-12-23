# Large-order Davenport–Schinzel sequences

**Status (2026-12-22):** AI-assisted mathematical proof with reproducible checks, not peer-reviewed.

For H = ceil(log₂ m)+1 and s ≥ 1201 H³, λ(s,m) ≥ (s+1−40H) binom(m,2)+1. The standard upper bound is s binom(m,2)+1. This extends Geneson’s leading-constant regime s/√m → ∞ to polylogarithmic order. It also gives an all-m deterministic diagonal construction with deficit O(m² log m).

- [Full proof](RESULT.md)
- [Prior-work comparison](LITERATURE.md)
- [Verification source and instructions](VERIFICATION.md)

21 primary works inspected, with targeted passages and abstracts. Credit Geneson’s earlier diagonal leading constant, and Wellman–Pettie for the upper bound. Optimal polylogarithmic threshold is open.

Reproduce the finite checks with Node.js (`node check-1.mjs`, etc.). These checks complement the written proofs and are not a substitute for them.
