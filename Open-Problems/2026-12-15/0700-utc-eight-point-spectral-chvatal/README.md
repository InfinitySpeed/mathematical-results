# Eight-point spectral Chvátal gap: reductions and exact pack thresholds

This pass distinguishes two questions.

1. For a finite hereditary family, can the Lovász theta number of its disjointness graph exceed the largest number of faces through one label? LaPierre's public counterexamples give sizes 21, and his exclusion through 7 leaves the first possible gap in [8,21]. We exclude all eight-label families with largest star at most 11, and rule out a face of size six or more in a reduced eight-label counterexample. The eight-label question remains open.
2. Can one prove spectral tightness just by partitioning the faces into disjoint packs or giving a fractional cover by packs? The first possible failure in ground size is **six labels**. On up to eight labels the first possible failure as a function of largest-star size is **11**. An explicit six-label family simultaneously realizes both: largest star and theta **11**, integral pack number **12**, exact fractional pack cost **35/3**.

There is also an analytic no-size-limit theorem for largest star at most five, and a sufficient condition for star six. On nine labels the pack result covers star sizes through seven; on eleven labels it covers star sizes through six. The statements and scope, including the distinction from the ordinary Chvátal theorem and Conjecture I, are in [RESULT.md](RESULT.md).

* [Dated literature gate](STATE-OF-THE-ART.md)
* [Proof and finite census](RESULT.md)
* [Hypotheses and adaptive passes](hypotheses.md)
* [Exact standard-library replay](verification/small-stars.js)
* [Punctured-neighborhood pack replay](verification/punctured.js)

Run `node verification/small-stars.js` for the eight-label replay. The nine-label star-seven split is optional via `--nine` and the eleven-label star-six split via `--eleven`. The independent check validates each output partition against its entire list of faces.
