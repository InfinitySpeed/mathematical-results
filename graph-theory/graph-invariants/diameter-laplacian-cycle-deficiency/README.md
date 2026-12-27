# Literature review: Laplacian multiplicity within two of the diameter bound

For a finite connected simple graph of order n and diameter d, classify an eigenvalue of the usual combinatorial Laplacian with multiplicity n-d-k≥2, for k=1 or 2. This is [Alfuraidan et al., arXiv:2612.21768v1, Problem 1](https://arxiv.org/html/2612.21768v1#S6). The result there completely solves the tree case for k=2, combines the known extremal tree cases k=0,1, and proves an exact rank-deficiency formula using an induced diametral path in a tree. The issue they identify for cyclic graphs is that off-path components may have several attachments. Their integrality degree bound uses only the diameter lower bound on the number of distinct eigenvalues, so it remains valid for graphs.

* [Gupta–Balaji SSRN 7470620](https://papers.ssrn.com/sol3/papers.cfm?abstract_id=7470620) studies multiplicity n-d (k=0) and includes sparse-cycle examples and diameter two. It is not a classification for k=1,2.
* [Wen and Huang, Czech. Math. J. (2022)](https://articles.math.cas.cz/10.21136/CMJ.2022.0499-20) consider bounds and distributions of the multiplicity of eigenvalue 1 for unicyclic graphs, not diameter deficiency.
* [Akbari et al., LAA (2013)](https://www.sciencedirect.com/science/article/pii/S0024379513007209) determine the multiplicity of 2 in unicyclic graphs with a perfect matching; this is a different question. Integer eigenvalues other than 0 or 1 for trees are known to be simple (Grone–Merris–Sunder).
* [Laplacian spectral properties of signed circular caterpillars](https://iris.unina.it/retrieve/e268a731-e892-4c8f-e053-1705fe0a812c/Laplacian%20Spectral%20Properties%20of%20Signed%20Circular%20Caterpillars_published.pdf) develops spectral reductions for that graph family. Do not count the ordinary leaf Schur complement alone as a new theorem.
* Alternate searches for Laplacian n-d-1, n-d-2, unicyclic, circular caterpillar, and feedback/cyclomatic number did not expose a solution to Problem 1. No previous work on this exact question in the rotation index.

We will test sparse-cycle structural and spectral restrictions, then aim for an exact classification in a cyclic family. Full connected-graph classification remains the open target.

## Result

Complete diameter-deficiency-one and -two classification for circular caterpillars (cycles with arbitrary leaf multiplicities). For any graph of cyclomatic number r, a near-extremal eigenvalue other than 1 forces at most 2(k+r) off-path vertices on every diameter. A singular Schur compression handles several attachments; for an arbitrary unicyclic graph at these deficiencies, a repeated eigenvalue of multiplicity at least 3 is necessarily 1 except possibly the golden-ratio quadratic pair at deficiency 2 and multiplicity 3. No claim of unrestricted classification. [Proof and replay](proofs/cyclic-deficiency.md) · [Hypothesis register](hypotheses.csv). Four rounds, 19 completed claims/checks, 31 not tested.
