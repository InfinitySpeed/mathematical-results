# Exact small cases and two all-order restrictions for isolated-fork saturation

This is the four-point fork with an additional element incomparable to all three fork points. The all-n question asked by Ivan and Jaffe is still open. See [the dated baseline](README.md) and [the four-iteration ledger](hypotheses.md).

## Results

* The minimum is exactly n+2 for n=2,3,4,5,6. The n=2 case and every upper construction are in [Ivan–Jaffe, Theorem 9](https://arxiv.org/html/2610.06527v1#S4); the computations exclude all smaller families for n=3–6. In particular at n=6 the public theorem gives 5–8, and the exact answer here is 8.
* Any family smaller than n+2 at any n≥3 must omit one-step pairs in at least **two** different coordinates. More precisely, if only r<n coordinates have such a pair, the family has at least r+3 members. In the case r=n the bound is n+2. The proof forces every intermediate set between the two extreme components of a chosen forest, contradicting a missing coordinate.
* There are just two types of saturated family with at most one interior non-coatom: the known all-coatom family, and that family after replacing one coatom by the singleton of its missing coordinate (the latter valid for every n≥4). Thus an all-order counterexample also needs two interior non-coatoms and at most n−3 coatoms. Exact literal controls give one optimal family at n=3, five at n=4, six at n=5, and seven at n=6. Each of these optima is one of the two analytic types.

[Full analytic proofs](proofs/all-order.md).

## Exact finite replay

The two extremes never participate in a forbidden copy, so force both and work on the 2^n−2 interior vertices. A forbidden 4-tuple is a hyperedge whose literal comparability matrix contains exactly two strict relations, both from the same lower vertex. The goal is a maximal independent set of this hypergraph. Enumerate all independent subsets of at most n−1 interior vertices (in increasing order); a set qualifies if every missing vertex completes a hyperedge with a triple of chosen vertices. Independently, for a specific still-uncovered x, a saturated extension must contain x or contain every member of one triple forming a hyperedge with x. Early rejection removes branches containing a hyperedge or exceeding the size cap. Both routes exhausted the indicated caps.

| n | Hyperedges | Literal independent subsets up to cap | Witness-branch states |
|---:|---:|---:|---:|
| 3 | 3 | 22 | 3 |
| 4 | 138 | 470 | 39 |
| 5 | 3375 | 28556 | 1186 |
| 6 | 61530 | 4908551 | 160994 |

Run `node verification/literal.js` and `node verification/witness-search.js`. The latter may be slower. For the optimal-family census run `node verification/optimal-census.js`: at n=6 the cap rises to six interior sets and this enumerates 32,219,235 independent subsets, with exactly seven optima. This is an exact finite verification plus all-order structural restrictions, not a proof of the general n+2 prediction. No claim is made for an incomplete search.
