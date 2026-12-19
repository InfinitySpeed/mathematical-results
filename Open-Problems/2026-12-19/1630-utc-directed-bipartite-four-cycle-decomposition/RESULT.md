# Exact four-cycle decompositions with six rows and a smaller unbalanced threshold

**Every balanced orientation of K_{6,n} splits completely into directed four-cycles, for every even n.** The proof is constructive and reduces the arbitrarily long rectangle to two explicitly tiled packets. The existing public six-row square result was a finite case; the new assertion has no bound on n.

The general unbalanced sufficient threshold of Li–Wang, n≥2m^7, is improved to the explicit T(m) in the proof, with T(m) asymptotic to m^(13/2)/sqrt(2). For example m=8: the sufficient larger side drops from 4,194,304 to **137,760**. This compares sufficient thresholds, not a sharp transition or a solution for unrestricted m,n.

The same signed packets also settle all widths at m=8,10,12 when respectively 2,3,4 rows have identical orientations to all columns. For arbitrary m there is an analytic tiling of each packet that omits one of its free rows.

- [Dated state of the art before trials](README.md)
- [Proofs and exact templates](proof.md)
- [Four-stage hypothesis ledger](hypotheses.md)
- Exact replay: `node verification/six.mjs`, `node verification/variance.mjs`, `node verification/twins.mjs 6` (also 7 and 8).
