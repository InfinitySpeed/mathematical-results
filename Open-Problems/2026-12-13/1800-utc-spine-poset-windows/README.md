# A constructive proof of Barritz's spine-poset window conjecture

For an all-weak poset formed by attaching interval feet to a displayed chain, at common spine length and foot count, **window dominance, fundamental positivity, full fundamental support inclusion, and inclusion of the maximum-descent support layer are all equivalent**. No spine length, foot count or repeat restriction is needed within the stated class. This proves Barritz's [Conjecture 6](https://hexagonmath.org/2612.00690v1) by a self-contained argument (besides the standard natural-label expansion and Hall's theorem).

The strongest structural consequence is an explicit reconstruction result: from just the degree and maximum-descent support, recover the size of the spine, the number of feet, and the complete interval multiset. One failed window immediately yields a concrete fundamental term present on the source but absent on the target. This does not claim reconstruction for arbitrary posets or apply to relations with mixed strict/weak labels.

The key reductions are (i) Hall matching for distributions of feet in strict-interior slots, (ii) an elementary permutation prefix-rank argument that generates window dominance by widenings and nested-endpoint swaps, and (iii) a local descent-preserving injection using two consecutive labels. The last step works with arbitrary spectator feet.

[Proof](PROOF.md) · [Dated literature gate](STATE-OF-THE-ART.md) · [Numeric receipts](results.json) · [Test ledger](hypotheses.csv)

## Status and priority

Barritz also states this general result in an [earlier candidate preprint](https://doi.org/10.5281/zenodo.23899230) with a provisional argument. The later [isolated-foot addendum](https://hexagonmath.org/2612.01259v1) explicitly leaves the broader argument outside its certification. We credit Barritz's formulation and prior candidate, do not claim first proof, and do not claim his argument has a flaw. This dossier supplies an independent derivation and the sharpened top-layer witness/reconstruction phrasing. Direct retrieval of the prior candidate contents was unavailable during the pass, so overlap with the original argument remains unassessed. The full proof here does not rely on the candidate manuscript.

## Exact controls

```sh
node verify-comparisons.cjs   # all 101,084,804 ordered represented pairs in five new regimes
node verify-top.cjs           # independent gap/permutation enumeration; top coefficients and window minima
node verify-paths.cjs         # exact decomposition and witness controls, 300 scheduled seeds
```

The pair tests compare integer descent histograms, positive supports and windows on every represented pair in those five regimes; they do not quotient by poset isomorphism. The 300 path controls include 292 nontrivial comparisons, 1,997 moves and 695 true nested swaps, distinct from the exhaustive pair and top-layer controls. Five phases: literature gate; extension enumeration; interior-slot/Hall proof; prefix-rank and descent injection proof; independent exact controls. The theorem does not depend on these counts.
