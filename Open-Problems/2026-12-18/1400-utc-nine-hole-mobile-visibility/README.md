# Mobile mutual visibility from the convex hull

This dossier addresses [Question 7.7 of Ndjatchi et al., arXiv:2612.29284v1](https://arxiv.org/html/2612.29284v1#S7.SS4). See the [dated public baseline](STATE-OF-THE-ART.md), [theorems and proof](RESULT.md), and [experiment ledger](hypotheses.md).

**Main result.** With (N) segments, every planar general-position point set whose convex hull has at least eight vertices can explore its disjointness graph with (N-9) robots. The worst-case number of holes for hull sizes 8, 9, 10, 11 and at least 12 is respectively **9, 8, 7, 6, 5**. “Worst case” ranges over all point sets with the given hull size, not an exact answer for each individual order type. In the original open interval the hull-size-eight case no longer needs the paper's cutoff of 25 points. This does not solve Question 7.7 for hull sizes three through seven.

The new ingredient checks a small graph on hull points, optionally with one interior point, and certifies it works no matter how many other interior points are inserted. Proof witnesses are finite hole-state trees, not random examples. Run `node verify.js` in this folder for the independent deterministic verification.
