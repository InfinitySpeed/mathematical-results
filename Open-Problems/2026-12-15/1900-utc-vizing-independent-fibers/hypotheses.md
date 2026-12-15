# Adaptive hypothesis ledger

Statuses 1–15 refer to investigated statements, not to the number of inputs or masks. Statements marked deferred were not tested.

| ID | Stage | Hypothesis or proposed test | Verdict / scope |
|---|---:|---|---|
| 01 | 1 | Each block's uncovered cells form one rectangle determined by its row and column types. | Proved by literal Cartesian adjacency; product-level replay. |
| 02 | 1 | All rectangle cells must be selected regardless of later choices within the types. | Proved; the selected position is the only remaining way to cover them. |
| 03 | 1 | Matching the residual active endpoints attains the exact cost. | Proved constructively; compared to literal domination. |
| 04 | 1 | Profiles include isolate vertices and size-one fibers without exceptional rules. | Proved; replay includes such bases. |
| 05 | 2 | Large forced rectangles can be repaired within the graph without cost increase. | Proved via the smaller side; replayed with actual rebuilt placements. |
| 06 | 2 | The repaired optimizer equals literal exact minimum, not merely a feasible upper bound. | Proved; independently replayed on isolate-free cases. |
| 07 | 2 | Clearing every rectangle costs at most one per remaining block. | Proved and tested against independent optima. |
| 08 | 2 | Removing the rectangles entirely is free for all bases and sizes. | False; compare ordinary versus total domination on the size-one product of two 4-paths in the replay. |
| 09 | 3 | Fixed-size integer linear programs suffice once one side of each rectangle has size one. | Proved by disjunction and epigraph; no bilinear variables in this representation. |
| 10 | 3 | Scaling on any fixed integer ray gives a rational slope and bounded defect. | Proved via finite LPs, rounding and missing activation repair. |
| 11 | 3 | The bounded correction eventually depends only on a residue class. | Proved via Presburger semilinearity, not inferred from a fitted sequence. |
| 12 | 4 | One blown-up factor saturates at the total-domination product with the order of its partner at threshold twice that order. | Proved via full rows and unused copies. |
| 13 | 4 | The universal one-sided threshold can be lowered. | False; exact complete bipartite by clique formula, independent optimum replay. |
| 14 | 4 | Paired balanced bicliques attain the ordinary volume lower bound for all equal scales. | Proved; literal lift and integer rounding replay. |
| 15 | 4 | The uniform-scale slope lies between half and all of the base product's total domination number. | Proved by representative averaging and explicit perfect matchings. |
| 16 | — | Compute the least period of the defect from the LP faces. | Deferred. |
| 17 | — | Bound the first periodic index singly exponentially in base order. | Deferred. |
| 18 | — | Find an effective period using just extremal denominators. | Deferred. |
| 19 | — | Classify when the correction vanishes identically. | Deferred. |
| 20 | — | Classify when the corrected formula starts at scale one. | Deferred. |
| 21 | — | Compute the slope of two arbitrary cycles. | Deferred. |
| 22 | — | Determine sharp heterogeneous biclique × biclique optimum. | Deferred. |
| 23 | — | Find a pair whose slope is strictly below base total domination. | Deferred. |
| 24 | — | Determine whether the factor one-half for the slope is approachable. | Deferred. |
| 25 | — | Use open-neighborhood packing to lower-bound slope more strongly. | Deferred. |
| 26 | — | Prove integral slope on bipartite base pairs. | Deferred. |
| 27 | — | Find a noninteger slope explicitly. | Deferred. |
| 28 | — | Characterize all minimum-profile block matchings. | Deferred. |
| 29 | — | Count optimal placements from equivalent histograms. | Deferred. |
| 30 | — | Extend repair to substitutions by arbitrary equal internal graphs. | Deferred. |
| 31 | — | Extend exact realization to three Cartesian factors. | Deferred. |
| 32 | — | Extend to heterogeneous vertex costs, including weights internal to a fiber. | Deferred. |
| 33 | — | Extend to capacities that count distinct selected neighbors. | Deferred. |
| 34 | — | Extend to paired domination. | Deferred. |
| 35 | — | Extend to efficient domination (exact-one closed cover). | Deferred. |
| 36 | — | Extend to directed out-domination on asymmetric substitutions. | Deferred. |
| 37 | — | Bound one-sided saturation via partner fractional domination. | Deferred. |
| 38 | — | Derive the partner-specific optimal universal threshold. | Deferred. |
| 39 | — | Characterize pairwise extremizers at the sharp saturation threshold. | Deferred. |
| 40 | — | Remove all size restrictions for independent-fiber Vizing instances with both factors blown up. | Deferred. |
| 41 | — | Relate period length to the treewidth of the base product. | Deferred. |
| 42 | — | Find an FPT separation of orientation regions by base treewidth. | Deferred. |
| 43 | — | Prove a matching dual bound for arbitrary masses. | Deferred. |
| 44 | — | Determine exactly whether two minimum profiles can be merged by disjoint union. | Deferred. |
| 45 | — | Derive a submodular surrogate allowing polynomial-time minimization in the base sizes. | Deferred. |
| 46 | — | Compute the Newton fan with respect to heterogeneous rays. | Deferred. |
| 47 | — | Extend scaling across rays with some bounded instead of growing coordinates. | Deferred. |
| 48 | — | Classify all quadratic/linear terms when both bases have isolated vertices. | Deferred. |
| 49 | — | Infer a new universal Vizing coefficient from the repaired LP. | Deferred; no such coefficient claimed. |
| 50 | — | Derive a rank-four candidate exclusion from these repair masks. | Deferred. |

Totals: 4 adaptive stages, 15 investigated (14 proved in scope, one false), 35 deferred. An initial longer replay was stopped and did not contribute to any experimental count.
