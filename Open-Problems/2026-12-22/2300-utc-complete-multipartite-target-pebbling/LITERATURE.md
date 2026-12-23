# Prior-work comparison (22 December 2026)

28 primary works and follow-up checks; previously known positive-demand, rooted, all-one and complete-minus-matching cases credited. No all-graph theorem or arbitrary edge-cost claim.

The items below are distinct works checked at the relevant passages or abstract level; this is not a claim of exhaustive coverage or first priority.

1. Alcón–Hurlbert, 2023, https://arxiv.org/abs/2112.09753 Conjs2,3 Thms4,5,6. Strong for trees/powers of paths, not all complete multipartite.
2. Adauto–Bardenova–Bidav–Hurlbert 2026 https://arxiv.org/abs/2504.10460 Conjs9,10 and Thm12, Cor21. Exact trees, strong conjecture open globally. No multipartite mention.
3. Hurlbert–Seddiq https://arxiv.org/abs/2011.10623 Thm20, §4. Weak for 2-paths/Kneser K(m,2); leaves diameter2 broad.
4. Herscovici–Hester–Hurlbert https://arxiv.org/abs/0905.3949 and author PDF https://glennhurlbert.github.io/Papers/tPE.pdf; weak on trees/cycles/cliques/cubes, no multipartite matches in author PDF.
5. Appozai 17 Dec 2026 paper F, https://github.com/Appozai/Graph-Pebbling/blob/main/results/two-targets/main.tex; Thm weak for total demand two on all diameter<=2. Important further exact Lean statement https://github.com/Appozai/Graph-Pebbling/blob/main/results/two-targets/lean/CheckAllF.lean lines 778–825, 874–880: cone with leaf, complete graphs and complete-minus-nonempty-matching strong conjecture already claimed/proved in Lean. Latter exactly multipartite all part sizes<=2 and at least one size2; no arbitrary part sizes, no exact pi(G,D) other than special controls, cost2 only. Also dominating-support conditional lemma 714–765, not full exact formula. Formalization not independently rebuilt here; do not ignore because preprint. This is most recent close overlap.
6. Hurlbert 2013 General graph pebbling https://glennhurlbert.github.io/Papers/GGPpub.pdf §2.1 Lemma2.1.3 general integral move-flow condition; asks whether generalized pebbling numbers of complete bipartite graph computable in polynomial time in framework with arbitrary edge weights. Our uniform b subcase only, not full weighted question. Credit integer formulation and open direction explicitly.
7. Lourdusamy–Muthulakshmi 2014 Generalized t-Pebbling Numbers of Wheel and Complete r-partite graph, author-upload https://www.researchgate.net/publication/303565086_Generalized_t-Pebbling_Numbers_of_Wheel_and_Complete_r-partite_graph Thm3.5. Uniform cost, single terminal only, same max formula for noncomplete multipartite.
8. Lourdusamy et al 2009 https://doi.org/10.1080/09720529.2009.10698222, generalized t-rooted for complete/stars/cycles/trees/cubes; no multiple arbitrary demands.
9. Lourdusamy et al https://combinatorialpress.com/article/ars/Volume%20102/volume-102-paper-17.pdf t-pebbling products complete r-partite. Search indexed abstract; PDF text unavailable. Rooted product, not exact fixed D.
10. Watson–Yerger https://arxiv.org/abs/math/0409321 §2 exact all-one cover in multipartite graph, not arbitrary zero/nonuniform target.
11. Crull et al https://arxiv.org/abs/math/0406206 Thm2/7 and concluding discussion: positive demands cliques and trees; zero weights change problem.
12. Vuong–Wyckoff https://arxiv.org/abs/math/0410410 Cor4.1 strictly positive demand stacking for all connected graphs; §5 explicitly highlights problem of zero weights. Their subset-distance value necessary conditions are not the discrete complete multipartite criterion.
13. Sjöstrand https://doi.org/10.37236/1989 positive-cover stacking, general, includes all-one multipartite; not zero targets.
14. Arnold https://arxiv.org/abs/math/0506438 §§1,4,6,7: price function at source, target subsets of size t (unit) worst case and formulas K_n/path/star, not all multipartite or fixed arbitrary D.
15. Alcón–Gutierrez–Hurlbert https://doi.org/10.1137/130914607 (author paper https://glennhurlbert.github.io/Papers/PSGpub.pdf) single-root split graphs O(n^1.41), not arbitrary.
16. same authors https://glennhurlbert.github.io/Papers/tPkCGUVpub.pdf Thm3 exact t-rooted for k-connected graph with universal vertex; includes multipartite with singleton but no fixed D.
17. same authors https://doi.org/10.1016/j.disc.2017.02.011 semi-2-tree root-only formula, publisher abstract.
18. Hurlbert https://doi.org/10.1007/s10878-016-9993-z Lemma2 weight-function tree certificates, upper bounds for rooted. Our piecewise integer potentials characterize all reachability, not linear certificates in general.
19. Curtis–Hines–Hurlbert–Moyer https://arxiv.org/abs/0811.3238 t-rooted clique blocks and diameter2 upper bounds, not arbitrary D.
20. Hoffmann–Matoušek–Okamoto–Zumstein https://www.combinatorics.org/ojs/index.php/eljc/article/view/v18i1p153 eventual linear t-fold rooted arbitrary weighted graph; not exact D.
21. Sieben https://doi.org/10.7155/jgaa.00205 weighted graph pebbling algorithm rooted; exact numerical algorithm, not proposed formula.
22. Milans–Clark https://arxiv.org/abs/math/0503698 general complexity and orderability of moves; not specialized criterion.
23. Bekmetjev–Cusack https://epubs.siam.org/toc/sjdmec/23/2 diameter2 solvability algorithm abstract (rooted), not exact arbitrary demands.
24. Alcón et al 2014 complexity planar/outerplanar https://doi.org/10.1016/j.dam.2014.03.008 polynomial reachable for planar diameter2, not arbitrary multipartite.
25. Gu 15 Dec 2026 https://hexagonmath.org/2612.02445v1 Graham product disproof, separate problem; source §1–2 discusses matching pairs/singletons in gadget, not arbitrary complete multipartite demands.
26. Snevily–Foster 2000 https://www.sciencedirect.com/science/article/pii/S0012365X00001771 2-pebbling property and products with multipartite not fixed demand.
27. Herscovici–Hester–Hurlbert https://glennhurlbert.github.io/Papers/GOGPC.pdf pp2-3 generalizations of Graham product, positive stacking and target distributions, not fixed exact arbitrary multipartite formula.
28. Flocco–Pulaj–Yerger 2024 https://doi.org/10.1016/j.dam.2023.12.022 computational rooted bounds, not same scope.

Additional decisive comparison: Xia–Hong, Generalization of the Cover Pebbling Number for Networks, https://doi.org/10.3389/fphy.2020.00197, Problem 3.5 and Theorem 1.7. Their arbitrary nonnegative-demand problem is answered here on complete multipartite graphs only. The same article's stacking-equality question can be decided in this class by comparing the stated exact formula to the stacking maximum. Hurlbert's weighted pebbling question is broader than the uniform integer-cost model here.
