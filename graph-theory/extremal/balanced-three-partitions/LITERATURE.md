# Literature and reproduction

- Li, Li, Wang and Wang, [Find more sparse subsets and balanced partitions in triangle-free graphs](https://arxiv.org/html/2612.40887v1), Problem 1.5, Theorems 1.6–1.7. The infinity-norm solution and qualitative large-exponent complete-bipartite extremal result are prior work.
- Balogh, Clemen and Lidický, [10 Problems for Partitions of Triangle-free Graphs](https://arxiv.org/html/2203.15764), Theorem 1.6. This supplies the p=1 upper bound and equality classification.
- Wu, [Exact extremizers for ell_p-judicious bisections of triangle-free graphs](https://arxiv.org/html/2610.25902v1), analogous two-part problem.
- Bollobás and Scott, [Exact bounds for judicious partitions of graphs](https://people.maths.ox.ac.uk/~scott/Papers/bipartitions.pdf), related edge-count-based bounds.

The distinct results here are the exact three-partition norm for fixed 1<p≤2 with odd-size parity correction, finite complete-bipartite optimizer and fixed-exponent eventual formula. Searches of the current arXiv literature, public GitHub exact paper identifier and targeted keywords, Zenodo and Hexagon did not locate these exact results. This is a scoped priority assessment, not a claim of exhaustive novelty.

Run the four `verify-*.js` scripts with Node.js. Replayed 90 even and 84 odd witness checks, 20,280 identities, 4,851 terminal bounds, 92,400 unrestricted occupancy and 98,000 minority-profile comparisons, 1,400 exact maxima, and 3,516 uniform large-p comparisons. The finite stress diagnostics intentionally show exceptions to extending eventual formulas to all small m or allowing p to vary arbitrarily with m; these do not contradict the fixed-p sufficiently-large theorem.
