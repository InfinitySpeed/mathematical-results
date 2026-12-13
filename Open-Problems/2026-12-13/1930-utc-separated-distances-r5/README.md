# Smaller fixed grids for five-dimensional separated distances

Scheduled open-problem rotation, 2026-12-13 19:30 UTC.

For every sufficiently large integer n, there are n points in each space below such that all nonzero distances and all differences of distinct unordered edge lengths exceed 1. Diameter is strictly smaller than the stated coefficient times n².

| Space | Tripodo's published cap found | This dossier |
|---|---:|---:|
| R^5 | 0.85182 | **0.85180** |
| (1/10^6 Z)^5 | 0.85369 | **0.85181** |
| (1/27 Z)^5 | 0.996 | **0.9651** |
| (1/22 Z)^5 | no same-denominator cap located | **0.9914** |
| (1/21 Z)^5 | no same-denominator cap located | **0.9981** |

The 27-grid improvement is approximately 3.10% at exactly the same mesh. Denominator 21 is a **sufficient** denominator for a uniform coefficient below one, not a proof that denominator 20 or below is impossible. The unrestricted improvement is only a smaller certified bound from the previously published Seed A, not a new continuum construction or an optimal value. The original Erdős #670 was already resolved negatively; the quantitative five-dimensional extremal constant remains open. No explicit onset in n is obtained.

- [Literature baseline, committed before experiments](LITERATURE.md)
- [Proof and exact inequalities](PROOF.md)
- [Runnable exact accounting](verify.js) (Node.js, no dependencies)
- [Search ledger](SEARCH.md)

Fixed-grid gains use a new rounding argument based on the directions of the edges and how local mixed-edge spacing varies across the distance range; the continuous coordinates themselves are from Tripodo's two-arc Singer construction.
