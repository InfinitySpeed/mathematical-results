# A chromatic-number bound for nowhere-zero group sum colorings

**Author:** InfinitySpeed · **Date:** 22 December 2026  
**Status:** AI-assisted preprint; not peer reviewed.

For every finite simple graph G with no component of order two, every finite abelian group of even order at least max(6, 2χ(G)) admits a nonzero edge labeling whose incident sums distinguish adjacent vertices. In particular, this establishes Conjecture 4.3 of Anholcer–Cichacz–Przybyło (2019) for all planar graphs in its stated scope. Their Corollary 3.12 gave 140; the manuscript proves 8.

This is a complete analytic proof of that bound, not a determination of the exact invariant, nor a proof of the separate additive-bound Conjecture 4.2. No exclusive priority or external acceptance is claimed.

- [Manuscript (PDF)](manuscript.pdf)
- [LaTeX source](manuscript.tex)
- [Literature review](literature-audit.md)
- [Independent finite verifier](verify_small.js)

Run `node verify_small.js` with Node.js 18 or newer, no dependencies. It checks all 770 connected labeled graphs on 3–5 vertices across the applicable order-two quotients of 12 finite abelian groups. Expected: 35,347 constructions, 9,854 repairs, 196,882 edge inequalities, zero failures. This is a sanity check, not the proof.

Original problem: [Anholcer, Cichacz, Przybyło, Applied Mathematics and Computation 343 (2019), 149–155](https://doi.org/10.1016/j.amc.2018.09.056), [arXiv version](https://arxiv.org/abs/1805.05204). 

**Zenodo DOI:** [10.5281/zenodo.25538070](https://doi.org/10.5281/zenodo.25538070)
