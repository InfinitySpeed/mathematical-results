# Literature gate: degree-monotone saturation, threshold six

Checked 16 December 2026, 14:00 UTC. In a finite simple graph, let mp be the largest order of a simple path with weakly increasing ambient vertex degrees (reverse paths also cover decreasing order). At q=6 we require mp≤6 before insertion and mp≥7 after every nonedge insertion, recomputing both endpoint degrees. Minimize edges over all graphs of order n; this is sigma_6(n), or h(n,7) in the original notation.

- [Caro–Lauri–Zarb, 2015](https://doi.org/10.7151/dmgt.1817), [author version](https://arxiv.org/abs/1409.5213): original saturation function, linear bounds and Problems 4–8. The property is not simple subgraph saturation, since raising the two labels may change paths not using the inserted edge.
- [Davoodi, arXiv:2612.23384v1, Theorem 1.1 and §§4–5](https://arxiv.org/html/2612.23384v1): for n>6, n+ceil((n−3)/4) ≤ sigma_6(n) ≤ 8n/5+150. Thresholds four and five are known asymptotically; equality at q=5 on multiples of 12. Lemma 5.1 gives disjoint-block propagation via the endpoint property and a bounded filler. The degree-three-cycle and higher-degree-hub recipe in §5.3 gives 8/5, not a novelty target itself.
- [He, Zenodo v1](https://doi.org/10.5281/zenodo.25122257), Thms. 3–4 as quoted by Davoodi: weaker comparison of general slopes, and cycles with triangle hubs; DOI landing was not independently retrievable in this pass.
- [Caro–Tuza, arXiv:2612.16388v1](https://arxiv.org/html/2612.16388v1): the related *maximum* edge problem is distinct and does not settle this sparse minimum.

The public leading-coefficient gap 5/4 to 8/5 remains for q=6 in the sources checked. Meaningful target: certify a finite block whose copies are saturated with density less than 8/5, with rigorous handling of every cross-component insertion, or prove a stronger lower bound. No claim is made that the literature search is exhaustive.
