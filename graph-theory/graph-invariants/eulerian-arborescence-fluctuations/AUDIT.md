# Prior art and scope

Baseline primary source: Pico Gilman, arXiv:2612.00800v1, https://arxiv.org/html/2612.00800v1, Eq.14, Lemma3.3, Question3.4, design statements §3. Existing minarb, determinant formula and first-order concentration are not claimed novel.

Exact prior refutation: https://the-omega-institute.github.io/trureturing-mdbook/Problems/gilman-2026-arborescence-variance.html, release d796b2872874; asymmetric subsequence Var≤2/m² at arbitrarily large n, leaves broad variance question and equal-side rate open. The Lean4Human repo lean4human/L4H-20261209-090247-BAF7-GilmanJointArborescenceVariance imports the exact same trureturing result, as confirmed by lean/proofs/proposition/Solution.lean, pinned upstream 837f9c718ae0607cf45876459311ba4677717d22. These are attributed and excluded from novelty.

Q4.5 circulant ratio already refuted separately by trureturing, Infinilux/xiaoti-kuangzuo adjacent-math/eulerian-arborescences/paper/LargerRatioCounterexample.md and Zenodo 25558873; that question is not investigated here.

Historical methods:
- Bandekar et al., EJC 32(4), P4.65, 2025, Extremal number of arborescences, cited by Gilman. Prior exact minimization and determinant identity.
- Greenhill–McKay, Random dense bipartite graphs and directed graphs with specified degrees, https://doi.org/10.1002/rsa.20273. Fixed degree subgraph pattern probabilities under assumptions; we use Gilman's entropy lemma directly in joint limit.
- Janson, Moment convergence in conditional limit theorems, https://doi.org/10.1239/jap/996986753. Standard conditional asymptotic methodology; proof here gives elementary finite-type specialization.
- Cook, Discrepancy properties for random regular digraphs, https://arxiv.org/pdf/1410.5595, Theorem1.5 and §4–5, codegree concentration via reflection/exchangeable pairs. Distinct from our degree-independent three-column heat bath exact contraction. We did not rely on rectangular Theorem1.14 because its displayed form warrants checking the asymmetric regimes. Square concentration is known; new claims are the particular uniform all-order bound centered at exact mean and its arborescence/spectral consequences.
- Creed–Cryan, The number of Euler tours of a random d-in/d-out graph, configuration/permutation ensemble, different random model.
- Carstens and Kleer, Speeding up switch Markov chains for sampling bipartite graphs with given degree sequence, https://doi.org/10.4230/LIPIcs.APPROX-RANDOM.2018.36 (curveball/switch sampling literature). The heat-bath choice itself is not claimed novel as a generic sampling mechanism.
- General block design and concurrence matrix literature (Kiefer-style spectral criteria); our eventual polynomial argument is specifically fixed width with repeated rows permitted. Unrestricted design existence not claimed.

Exact-title, variance, fixed-width, chi-square, Gram, codegree and triple-resampling searches, including GitHub and Zenodo, located no exact matching fixed-width fluctuation constant, joint first correction, or all-order uniform resampling consequence. The independent prior refutations above are explicitly credited. Priority remains provisional.

Nonclaims: sharp joint variance rate when both grow remains unknown; fixed-width variance constant cannot be extrapolated uniformly. No new claim for the previously refuted original joint-Theta sentence or ratio Q4.5. 
