# Total k-clique isolation under high connectivity

The problem of Xiao–Zhang ([Problem 4.2](https://arxiv.org/html/2612.41321v1)) asks for sharp connectivity-sensitive bounds. The [earlier public analysis by Infinilux](https://github.com/Infinilux/xiaoti-kuangzuo/blob/3fb7b83a180a9c3804807e46eb9ae26fb5dadb97/adjacent-math/total-clique-isolation/paper/ConnectivityBounds.md) establishes the alteration bound, lower constructions and order of magnitude. The leading constant 2 when k/ℓ→∞ follows from that work and the known connected upper bound; it is not asserted as new. The exact lexicographic transfer for k=2 is also due to [Tayab–Jamil–Aniversario, Corollary 5](https://www.ejpam.com/ejpam/article/download/6849/2571).

## Distinct extensions

- [Sharp high-connectivity asymptotics](asymptotic.md): leading constant 1 and explicit two-sided errors when ℓ/k→∞.
- [Transversal realization](transversal.md): for arbitrary ℓ-uniform hypergraphs, exact total isolation q+τ and exact vertex/edge connectivity ℓ; restricted-class hardness.
- [Symplectic and dense graphs](symplectic_dense.md): exact binary symplectic values and explicit dense degree conditions for all k. For k=2, credit [Majaba–Rulete](https://rgnpublications.com/journals/index.php/cma/article/view/3332) for the earlier general two-vertex characterization.

The intermediate-ratio and general finite extremal profile remain open. Prior results are included only to support the extensions; historical priority remains provisional. See [Literature](LITERATURE.md).

## Reproducibility

Five stand-alone JavaScript scripts:
- hypergraph_check.js: 50 distinct parameterized hypergraphs after canonicalization under all core permutations (27 edge-mode, 23 vertex-mode); 297,350 literal candidate subsets, 2,086 literal cliques, 8,215 literal vertex cuts and 27 independent edge mincuts. All exact.
- symplectic_check.js: 12 literal binary cases m=1..3, 421,247 total subsets, 2,286 distinct literal residual-clique calculations, 156 independent rank checks m=1..12 and 6,435 mincut controls on the 15-vertex graph. All exact.
- dense_check.js: all 27,475 connected labeled graphs of order 2–6, 40,997 strict threshold checks, 10,228 equality checks, no small connected equality obstruction, 136,555 exact dense integer upper-bound checks. Literal Clebsch complement 80 edges/pairs and 11,440 nine-deletion controls, 400 total triples. Five prime field dimension-four examples, 20,797 residual pair tests. All exact.
- lex_check.js: 86 literal lex products, 95,076 literal alteration executions over 771 connected labeled base graphs. All exact.
- bound_check.js: 50 numeric diagnostic high-ratio samples and 551 exact parameter inequality checks for improved middle-regime witnesses. Floating diagnostics are not the proof.
The 50 hypergraph parameter instances are distinct concrete hypotheses, not 50 unrelated abstract mathematical mechanisms.

