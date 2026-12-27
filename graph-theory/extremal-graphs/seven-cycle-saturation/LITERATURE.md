# Literature and independent verification

All four executable checkers independently reproduced 252 graphs / 18,680 pairs, 395 high-endpoint long-thread cases (61,176,158 by length), 156 independently enumerated graphs / 7,787 pairs / 936 threshold checks, and 191 pinned-leaf graphs / 1,146 threshold checks. These are finite sanity controls, not proofs. The proof establishes `liminf sat(n,C7)/n >=137/120` and `sat(n,C7)>=(137/120)n-O(n^(5/6))`; 24.7% gain is on excess over n, total coefficient +2.52%, not exact closure.

**New public baseline:** Cao–Liu–Wang, https://hexagonmath.org/pdf/2612.03770v2 (Dec25 updated). Theorems 1–2 are for k≥8, and §5 explicitly refutes Kim's Problem 4 prediction for k=7 with a 65-vertex rooted block (85 edges), root identification giving sat(64t+1,C7)≤85t. Thus current liminf upper ≤85/64=1.328125. It does NOT supply an improved C7 lower bound; its introduction quotes FK Theorem 2.1, and the stronger FK §10 remark Eq17 gives 49/44 n−1. Credit Cao–Liu–Wang for new upper/counterexample, do not claim Kim's prediction open or report 4/3 as best. Exact C7 density remains unresolved. The earlier Dec22 companion k8–14 does not cover C7. No same-scope stronger lower bound located.

Primary works examined (mix of full relevant sections and abstracts; not 20 full papers):
1. Füredi–Kim 2013 https://old.renyi.hu/~furedi/PUBS3/furedi_220_younjinkim_cycle-saturated-graphs.pdf §§7–10, eq17, baseline and structural imports.
2. Cao–Liu–Wang v2 https://hexagonmath.org/pdf/2612.03770v2 §§1,4,5, newest competing construction and exact k≥8 results.
3. Cao et al. companion https://hexagonmath.org/pdf/2612.06016v1 abstract, k8–14.
4. Barefoot et al. 1996 https://www.sciencedirect.com/science/article/pii/0012365X9500173T early cycle bounds and degree structures.
5. Gould–Łuczak–Schmitt 2006 https://www.combinatorics.org/ojs/index.php/eljc/article/view/v13i1r29 improved upper.
6. Zhang–Luo–Shigeno https://infoshako.sk.tsukuba.ac.jp/~databank/pdf/1299.pdf C6 lower and upper only.
7. Lan et al. 2025 https://doi.org/10.1016/j.disc.2025.114504 C6 asymptotic.
8. Chen 2009 https://doi.org/10.1002/jgt.20372 C5 exact.
9. Chen 2011 https://doi.org/10.1002/jgt.20508 C5 full classification.
10. Tuza 1989 https://dml.cz/bitstream/handle/10338.dmlcz/701810/ActaCarolinae_030-1989-2_25.pdf C4 exact structure.
11. Currie et al. DS19 https://www.combinatorics.org/ojs/index.php/eljc/article/download/DS19/pdf/ cycle historical survey.
12. Mohammadian–Poursoltani–Tayfeh-Rezaie https://arxiv.org/abs/2506.09767 even k≥28 and complete multipartite targets, no C7.
13. Yue Ma https://doi.org/10.1016/j.disc.2025.114690 C4,C5 simultaneous family, different.
14. Yue Ma https://doi.org/10.1016/j.disc.2025.114418 unions of disjoint cycles, different.
15. Liu–Wang–Gong https://arxiv.org/abs/2608.18551 forbidden interval families rather than single cycle.
16. Xu–He–Lu https://doi.org/10.1016/j.disc.2025.114802 partite host, different.
17. Demidovich–Skorkin–Zhukovskii https://arxiv.org/abs/2109.05758 random host, different.
18. The saturation number of wheels https://www.sciencedirect.com/science/article/pii/S0166218X25005748 (cone over cycle, no ordinary C7 lower bound).
19. Kritschgau et al. https://arxiv.org/abs/1810.00939 generalized copy-counting, cycle-saturated host.
20. Halfpap et al. https://www.sciencedirect.com/science/article/pii/S0012365X26000774 proper rainbow variant, not standard saturation.
Kim's 2025 pamphlet cited by Cao was independently attempted but inaccessible; no count. aiXiv problem and REGS references were consulted as secondary discovery, and excluded from primary count. Initial searches for exact fractions and terms returned irrelevant Shannon-capacity results; these were discarded. GitHub/MathOverflow/Hexagon/aiXiv targeted searches did not locate an equivalent C7 lower bound. Priority cannot be guaranteed.

