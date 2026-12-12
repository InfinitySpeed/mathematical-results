# Seymour's second-neighborhood conjecture: saturation at n=2δ+3

> **Status correction:** [OpenAI's full statement and proof](https://github.com/openai/math/blob/main/preprints/A-proof-of-Seymours-second-neighborhood-conjecture-September-23-2026/paper.pdf) (September 23, 2026), with [Lean proof](https://github.com/openai/math/blob/main/lean/OAI/Combinatorics/SecondNeighborhood/Main.lean) and [scope notes](https://github.com/openai/math/blob/main/lean/docs/173.md) predates this run. The computations and argument below are retained as a restricted alternative and are not an advance on the general conjecture.

- [Verified baseline and known reductions](STATE-OF-THE-ART.md)
- [Written proof: saturation disjointness and indegree-deficit inequality](proofs/saturation.md)
- [50-hypothesis ledger and four iterations](hypotheses.md)
- [Deterministic replay and witnesses](verification/replay.js) (Node 18+, run `node verification/replay.js` from this folder; it prints JSON with counterexamples)

**Restricted result.** At the first dense boundary not covered by the cited general n≤2δ+2 theorem, n=2δ+3, a graph with minimum indegree at least its minimum outdegree must have a Seymour vertex. More generally, the proof gives a quantitative necessary indegree deficit for every counterexample at this boundary. It follows by showing that distinct tight fixed-target sets cannot intersect, then double counting unreachable pairs. No global resolution, global order bound, or priority claim.

**Scope of the campaign.** Four rounds; 50 structural hypotheses/controls checked (47 nonvacuously in a reproducible computational screen, 3 by proof because their sample predicates did not fire). Exhaustive at orders 2–5, and deterministic structured, perturbed, and random screens at larger orders, for 63,092 graph samples in total. Thirteen assertions were falsified with concrete witnesses. A tested assertion labelled “no counterexample in screen” is not a theorem. The remaining research target is the indegree-deficient part of n=2δ+3, especially low-deficit profiles meeting the inequality at equality.
