# Finite-width fishbone conjecture: absorption in lexicographic substitutions

Literature gate, 2026-12-15 UTC. The bounded-width question asks whether every poset with a finite uniform bound on antichain size has a chain meeting every part of some partition into antichains. This is [Hollom–Shaw, Conjecture 4.3](https://arxiv.org/html/2511.13709v1#S4); the journal version [EJC 33(2), P2.11](https://www.combinatorics.org/ojs/index.php/eljc/article/download/v33i2p11/pdf/) also records the bounded-width variant.

- Aharoni–Korman (1992) established width two, as reported by Hollom–Shaw. The general finite-antichain-condition version, with no uniform bound, is false by [Hollom](https://doi.org/10.1007/s11856-026-2940-5). This does not refute bounded width.
- [Hollom arXiv:2607.02500v2](https://arxiv.org/html/2607.02500v2), Theorems 1.3 and 1.4 and §§4–5: vacillation and maximal tubes. It includes countable posets with no appropriate saturated alternating chain of infinite pieces and discusses gluing comparable tubes.
- [Zaguia, Discrete Math. 347 (2024), 114139](https://doi.org/10.1016/j.disc.2024.114139), including its quoted Duffus–Goddard Theorem 3: finite intervals in an FAC poset suffice. Zaguia also treats locally finite incomparability and N-free classes.
- Searches for the bounded-width conjecture, width three, lexicographic sums, and spine transfers did not locate a later general resolution or the exact absorption criterion below. No world-priority claim is made.

Working target: a reduction for countable modular substitutions across even an unsolved quotient, treating finite and infinite fibers separately and giving an explicit class outside the cited vacillation and N-free hypotheses. Do not equate this with the finite-width conjecture itself.

[Proof](RESULT.md) | [Ledger](hypotheses.md) | [Iterations](iterations/summary.md) | [Replay](verification/check.js). The bounded-width question remains open. Initial baseline commit: b296581c1704627359141b839e55d6385074ad63.
