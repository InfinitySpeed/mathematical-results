# Convex subsets of gamma-regular point sets

[Baseline and literature ledger](STATE-OF-THE-ART.md) (baseline commit ae1cb8163e115f37498221ce11cb909f7792b1cd) · [Theorem and proof](RESULT.md) · [Hypothesis ledger](hypotheses.md) · [Exact controls](verification/replay.js).

For every fixed d>=2 and 1/d<gamma<1, an all-large-n gamma-regular construction with spread O(n^gamma) and convex subset cap O(n^min(1-gamma, gamma*d*(d-1)/(d+1))). The stronger regularity already holds above the fixed subset size 5^d. This answers the construction direction of Problem 14; the sharp exponent remains open. Four rounds, 21 assessed, 29 deferred. Run controls with Node.js. The replays are finite cross-checks, not substitutes for the proof.
