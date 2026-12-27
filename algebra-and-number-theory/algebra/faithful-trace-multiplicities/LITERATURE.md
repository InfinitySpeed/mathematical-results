# Literature and verification

## Prior-art ledger (at least 23 distinct substantive works, mixed actual full passages/abstracts, not 23 full articles)
Original rotation checked:
1. Weaver, On trace ideals and annihilators, https://arxiv.org/html/2612.39942v1 §§4.1/5 Q5.2, precise question and definitions.
2. Pérez–R.G., Characteristic-free test ideals, https://arxiv.org/html/1907.02150v2 Prop.4.19 domain conductor containment.
3. Faber, Trace ideals, normalization chains, and endomorphism rings, https://arxiv.org/abs/1901.04766, conductor and presentation matrix trace; journal full https://archive.intlpress.com/site/pub/files/_fulltext/journals/pamq/2020/0016/0004/PAMQ-2020-0016-0004-a004.pdf same work.
4. Benali–Pothagoni–R.G., Cohen-Macaulay test ideals over rings of finite and countable Cohen-Macaulay type, https://arxiv.org/html/2103.02529v1, Thm4.6 and Prop6.8 full; exact D-series matrices and preprint intersection omission.
5. Leuschke–Wiegand, Cohen–Macaulay Representations, https://www-users.cse.umn.edu/~reiner/ReadingSeminars/McKaySeminar2016/LeuschkeWiegandBookonMcKay.pdf §8.20, known ADE classification, Knörrer.
6. Reid, Akizuki's counterexample, https://arxiv.org/abs/alg-geom/9503017, nonfinite normalization.
7. Dao–Lindo, Stable trace ideals and applications, https://link.springer.com/article/10.1007/s13348-023-00391-y, conductor comparisons.
8. Lindo–Maitra–Zhang, Trace does not preserve reflexivity, https://link.springer.com/article/10.1007/s13348-026-00515-0 Prop2.3, fractional ideal trace formulas.
9. Du et al., Sharp conductor bounds for traces of reflexive ideals, https://arxiv.org/abs/2612.02765, Dec2026 normalizations/double dual, not faithful MCM intersection.
10. Brown–Dao–Sridhar, Periodicity of ideals of minors in free resolutions, https://arxiv.org/abs/2306.00903 Prop2.21 trace/minors.
11. Branched covers and matrix factorizations, https://doi.org/10.1112/blms.12901, Knörrer background.
12. Stacks Project, https://stacks.math.columbia.edu/tag/00PG and https://stacks.math.columbia.edu/tag/0C45, Krull–Akizuki / integral closure.
Independent additional checks:
13. Dugas–Leuschke, Some extensions of theorems of Knörrer and Herzog–Popescu, https://arxiv.org/pdf/1709.01916 Lemma2.1/2.2/Prop2.3, exact known pushout syzygy extension construction; no trace formula. DOI https://doi.org/10.1016/j.jalgebra.2018.11.021.
14. Trace ideals of syzygies, https://arxiv.org/html/2609.00707v1 Theorem3.3/Prop2.1, trace and coordinates equality under Ext vanishing; no parameter extension formula.
15. Computing global dimension of endomorphism rings via ladders, https://www.sciencedirect.com/science/article/pii/S0021869316300084, matrix-factorization syzygy trace (excerpt).
16. Auslander–Reiten annihilators, https://link.springer.com/article/10.1007/s13348-025-00482-y, stable annihilator versus trace.
17. Herzog–Kumashiro–Stamate, The tiny trace ideals of the canonical modules in Cohen-Macaulay rings of dimension one, https://www.sciencedirect.com/science/article/pii/S0021869322006068, canonical trace multiplicity different target.
18. Trace ideals of canonical modules, annihilators of Ext modules, and classes of rings close to being Gorenstein, https://www.sciencedirect.com/science/article/pii/S002240492030356X, related Ext annihilator versus trace.
19. Lindo–Pande, Trace Ideals and the Gorenstein Property, https://www.tandfonline.com/doi/full/10.1080/00927872.2019.1670195, Artinian trace/double annihilator scope.
20. Annihilators of (co)homology and their influence on the trace ideal, https://www.sciencedirect.com/science/article/pii/S002186932600445X, 2026 indexed primary abstract; full find unavailable.
21. Correspondence between trace ideals and birational extensions with application to analysis of Gorenstein property, https://www.sciencedirect.com/science/article/pii/S0022404919301549, abstract scope.
22. Traces of powers of canonical ideals, https://arxiv.org/abs/2610.05150, October 2026.
23. Araya–Iima–Takahashi, On the structure of Cohen–Macaulay modules over hypersurfaces of countable CM representation type, https://www.sciencedirect.com/science/article/pii/S0021869312001846, extension closure classification.
24. Direct competitor Infinilux, https://github.com/Infinilux/xiaoti-kuangzuo/blob/35a1d93f86d4e0599f6718888b3d1c15fea94e71/adjacent-math/faithful-trace/paper/ConductorAndMultiplicity.md, full text prior direct overlap of 1D domain dichotomy and reducible node/normal quadric block MF examples; no general arbitrary nonregular CM cylinder found.
Search scope also included scoped GitHub code queries faithful trace / syzygy pushout / tr(M) I(K) / Kleinian D_n faithful trace / Knorrer faithful trace, web queries alternative terminology, exact arXiv full source and recent paper references. The earlier [blakestone-x public manuscript](https://github.com/blakestone-x/math/blob/bff3bd99d8b0900e81869756dab014026151b0bc/Algebra/Weaver-Faithful-Trace-Conductor-Dimension-One-Normalization-Dichotomy-20261226/manuscript.md) was also read in full: its exact one-dimensional reduced-ring result takes public priority. Remaining publication caution: no absolute guarantee and do not claim new resolution of questions already answered by competitors; only genuinely stronger extensions.


Both executable checkers were independently replayed: 50 D-series cases, 1,425 exact polynomial matrix calculations, 100 rank calculations, 201 block checks, and independent supporting controls (50 semigroup pairs, 1,536 extensions, 50 intersections and 80 Hilbert function calculations). The finite checks are diagnostics; the general arguments are analytic.
