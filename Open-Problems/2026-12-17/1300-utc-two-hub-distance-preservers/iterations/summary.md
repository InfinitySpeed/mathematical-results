# Iterations

1. Start with unweighted same-hub sharing; forced incidence and crossing examples show a single unconditional sharing model is insufficient.
2. Separate branches by a fixed original shortest hub path; the shortest-subpath argument makes the no-witness branch complete. Deal separately with possible overlap of the connector and its endpoints by walk erasure.
3. The four-length identity excludes a troublesome opposite-only relation. This yields implications; solve by exact cuts and compare with raw edge-subset minima. Exhaustive: 28,125 literal relation-state tests, 7,040 unweighted hosts/demand lists. Randomized deterministic-seed: 1,200 weighted hosts/demand lists.
4. Extend blockwise; tied cycle arcs become signatures. Verify 500 weighted cycle optima and 180 mixed articulation cases from raw edge subsets. The 37 further ideas in the ledger were not tested.
