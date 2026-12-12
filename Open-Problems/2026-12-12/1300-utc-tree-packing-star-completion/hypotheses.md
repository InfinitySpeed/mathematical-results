# Hypothesis ledger

Five adaptive rounds. Exactly **17 tested statements, 33 not tested**. Grid points, orientations and sample graph placements are controls, not hypotheses. Results and replay in [proofs](proofs.md) and [verification](verification.mjs).

Round 1 measured simple-cut failure; this motivated localized Cut tests (2). The valid cyclic necessity of counterexamples to ranked orientations motivated acyclic structure (3) and forced subtree residuals (4). Recognizing the exact cycle recurrence led to arbitrary cactus blocks (5).

| ID | Round | Prediction / test | What ran | Outcome |
|---|---:|---|---|---|
| H01 | 1 | Prescribed-center residual edge allocations are exactly score orientations. | Derived by two-way mapping; Hall; literal oracle agrees with all subset tests. | True, classical. |
| H02 | 1 | All singleton and complementary singleton cuts certify feasibility. | Exhaustive residual/score search; verified actual K4 witness. | Refuted. |
| H03 | 1 | All ordered prefixes certify feasibility. | Exhaustive search; verified actual K5 witness. | Refuted. |
| H04 | 1 | Both prefixes and suffixes certify feasibility. | Exhaustive search; same exact K5 witness satisfies all these cuts. | Refuted. |
| H05 | 1 | All intervals plus local degree tests certify feasibility. | Exhaustive search; degree-feasible actual K6 partial packing. | Refuted. |
| H06 | 2 | A maximum over all cuts can include every zero-quota vertex. | Proved by adding one such vertex without decreasing deficit. | True, unrestricted residual. |
| H07 | 2 | Pairwise ordered dominance can force cut inclusion implications simultaneously. | Proved by exchange and lexicographic maximization. | True, fixed cardinality. |
| H08 | 2 | The full Δ(F) band contains a fixed-cardinality maximizer. | Analytic proof and exhaustive independently scored finite cuts. | True. |
| H09 | 2 | The Δ(F)−1 band always preserves the maximum at each cardinality. | Exact cut replay and actual K5 partial packing. | Refuted. |
| H10 | 2 | The Δ(F)−1 band happens to retain a positive cut whenever one exists through n=6. | Compared maximum over all bands with exact cut oracle in all 96,208 finite instances. | Passed only in that finite range; unrestricted unknown. |
| H11 | 3 | Orienting directly from larger score rank to smaller is sufficient whenever feasible. | Exhaustive comparison and actual K5 star-completion orientation. | Refuted. |
| H12 | 3 | Every feasible prescribed-center completion admits an acyclic orientation. | Exhaustive cycle oracle and actual K6 forced triangle. | Refuted. |
| H13 | 3 | An orientation of given outdegrees is unique iff its feasible orientation is acyclic. | Proved by reversal of directed cycle or Eulerian difference. | True once feasible. |
| H14 | 3 | Iterative zero-demand sink deletion is an exact acyclic existence test. | Analytic proof and independent literal directed-cycle checks. | True. |
| H15 | 4 | On a forest, the subtree quota surplus at each cut edge is its uniquely determined outgoing bit. | Proved by summing outdegrees on a side; independently checked as part of pseudoforest replay. | True given exact component totals and 0/1 bits. |
| H16 | 5 | For a cactus, block-tree computation yields zero or 2^c feasible orientations. | Proof plus all literal orientation counts on enumerated cactus cases and true 2-cycle bouquets. | True; conditional on fixed centers. |
| H17 | 5 | Distinct positive quotas prevent exponentially many orientations in the number of cycles. | Explicit triangle bouquet with private zero leaves gives exactly 2^c. | Refuted; arbitrary residual graph. |

The following planned slots were not run in this bounded occurrence. Their dependency is indicated by the completed round above. No outcome is inferred.

| ID | Depends on round | Next precise scope | Status |
|---|---:|---|---|
| H18 | 1 | interval cut testing under connected residuals and no zero quotas | Not tested: beyond the bounded replay. |
| H19 | 1 | interval+local criterion for monotone residual neighborhoods | Not tested: beyond the bounded replay. |
| H20 | 1 | prefix criterion for residual interval graphs with a compatible endpoint order | Not tested: beyond the bounded replay. |
| H21 | 1 | prefix criterion for threshold residual graphs with a canonical vertex order | Not tested: beyond the bounded replay. |
| H22 | 1 | enumerate four-nonstar valid prefixes at the n=15 frontier | Not tested: beyond the bounded replay. |
| H23 | 1 | identify which prescribed-center failures survive center reassignment for actual placements | Not tested: beyond the bounded replay. |
| H24 | 1 | rank-reversal heuristic for feasible acyclic cases | Not tested: beyond the bounded replay. |
| H25 | 2 | Δ(F)−1 feasibility-only rule beyond n=6 | Not tested: beyond the bounded replay. |
| H26 | 2 | cutoff using local missing degrees instead of maximum missing degree | Not tested: beyond the bounded replay. |
| H27 | 2 | smallest optimum down-set family under reordered ties | Not tested: beyond the bounded replay. |
| H28 | 2 | cut bands for repeated positive quotas using multiplicity compression | Not tested: beyond the bounded replay. |
| H29 | 2 | score gaps interpreted through degeneracy of occupied edges | Not tested: beyond the bounded replay. |
| H30 | 2 | sharper max-neighborhood-direction bound in bipartite occupied graphs | Not tested: beyond the bounded replay. |
| H31 | 2 | cut-order optimization by minimum width of dominance poset | Not tested: beyond the bounded replay. |
| H32 | 2 | necessary sharp Hall concentration near zero-score center cascades | Not tested: beyond the bounded replay. |
| H33 | 3 | greedy center reassignment repair using one star transposition | Not tested: beyond the bounded replay. |
| H34 | 3 | center swaps separated by adjacent chain of positive quotas | Not tested: beyond the bounded replay. |
| H35 | 3 | compute maximum number of forced cycles among realizable full complements | Not tested: beyond the bounded replay. |
| H36 | 3 | classify all smallest legitimate prescribed-center forced-cycle obstructions | Not tested: beyond the bounded replay. |
| H37 | 3 | test acyclic existence after deleting one star from the prescribed set | Not tested: beyond the bounded replay. |
| H38 | 3 | count FPT star completions when a minimum feedback edge set is known | Not tested: beyond the bounded replay. |
| H39 | 3 | analyze number of centers which must share vertices after fixing a seed | Not tested: beyond the bounded replay. |
| H40 | 4 | forest residual completion with unassigned distinct centers by dynamic program | Not tested: beyond the bounded replay. |
| H41 | 4 | forest case with forbidden destinations per star, not just per center | Not tested: beyond the bounded replay. |
| H42 | 4 | pseudoforest residual count for overlapping star-size allocations by coefficient extraction | Not tested: beyond the bounded replay. |
| H43 | 4 | characterize when subtree surplus tests follow solely from degree and component totals | Not tested: beyond the bounded replay. |
| H44 | 4 | test smallest degree-sequence obstruction in connected unicyclic hosts | Not tested: beyond the bounded replay. |
| H45 | 5 | extend exact block counts to theta blocks | Not tested: beyond the bounded replay. |
| H46 | 5 | extend count product to series-parallel blocks using a boundary-state table | Not tested: beyond the bounded replay. |
| H47 | 5 | exact counts in given-width biconnected residual blocks | Not tested: beyond the bounded replay. |
| H48 | 5 | force distinct quotas in legitimate all-slot partial tree packings with arbitrary c | Not tested: beyond the bounded replay. |
| H49 | 5 | count prescribed stars up to residual automorphisms instead of labeled placements | Not tested: beyond the bounded replay. |
| H50 | 5 | test sharp sparse-residual local completion in a public missed order-15 case | Not tested: beyond the bounded replay. |
