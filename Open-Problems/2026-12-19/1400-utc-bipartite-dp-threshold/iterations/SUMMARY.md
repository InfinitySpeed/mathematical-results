# Four adaptive passes

1. Replaced the signed sum on cyclic subgraphs by excluded forest anti-colorings, using cancellation for each literal choice of colors. Forest extensions were checked independently by subset inclusion–exclusion and a direct enumerator.
2. Exploited even-cycle parity to find a leaf attachment outside a witness path. 5,260 graph/cover/order cases, 41,588,733 literal assignments, 736,696 forest terms and 26,204 literal good-leaf checks; direct search, standard inclusion–exclusion, and broken-circuit count all agreed. This establishes linear-in-edges optimality, not automatic existence.
3. Constructed cycle-shattering gains on the plane dual and checked them independently by literal cycle crossings. 5,666 grid subgraphs, 2,152 simple cycles, 1,371 nonforests, up to 9 bounded faces. Also recorded cycle-rank and simple-cycle-count bounds and a separate edge-planarization corollary.
4. Used the lift Moore count, then uniqueness of the (3,8)-cage and independent permutation exhaustion to rule out the five-label K3,3 cover. Found and independently confirmed the six-label noncyclic witness: lift girth 8 and 8,910 valid colorings. All 15 simple integer cycle sums for the q>=7 witness have absolute value between 1 and 6. The exhaustive q5 tree-gauge traversal visits 2 / 88 / 1100 / 396 candidates by depth and finds no survivor.

Run each .js with Node from this directory. The ledger contains 33 investigated entries (including source, scope, analytic and literal checks) and 17 deferred; loops are test instances, not separate hypotheses. No publication elsewhere.
