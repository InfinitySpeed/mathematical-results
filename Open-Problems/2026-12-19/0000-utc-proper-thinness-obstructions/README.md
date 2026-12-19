# Proper thinness obstructions on trivially perfect graphs and cographs

## State of the art — 2026-12-19 00:00 UTC occurrence

For a finite simple graph, a linear order and a partition into at most k classes are strongly consistent when, for any x<y<z, (i) x,y in one class and xz an edge imply yz an edge, and (ii) y,z in one class and xz an edge imply xy an edge. Proper thinness is the minimum k. It restricts to induced subgraphs.

- [Rivero, Brandwein and Bonomo-Braberman, arXiv:2611.23576v1](https://arxiv.org/html/2611.23576v1), §6, Theorem 6.1: on trivially perfect graphs the exact two minimal obstructions for k=2 are the claw_2 and lotus. §7 asks for an algorithm computing the index (or deciding a fixed k≥3) on trivially perfect graphs (7.1), existence and description of finite obstruction families for fixed k≥3 (7.2), and uniform polynomial computation on cographs (7.3).
- [Damaschke, Induced subgraphs and well-quasi-ordering, JGT 14 (1990), 427–435](https://doi.org/10.1002/jgt.3190140406): cographs are well-quasi-ordered by induced containment. This pre-existing theorem applies to trivially perfect graphs, which are a subclass. It is not a new order theorem. A direct consequence for the existential part of §7.2 is available and must not be announced as an independent novelty claim. A uniform computation or explicit obstruction bound does not follow from the WQO statement alone.
- [Bonomo and de Estrada, DAM 261 (2019), §8](https://arxiv.org/abs/1704.00379) asks about forbidden induced subgraphs in general or on restricted classes. [Bonomo-Braberman and Brito, 2-thin and proper 2-thin](https://doi.org/10.1016/j.dam.2023.06.013) uses **ordered** patterns; these must not be conflated with unordered induced obstructions.
- No follow-up closing the explicit classification or the uniform polynomial computation was found in the arXiv author/title and proper-thinness obstruction searches used for this run. The target is an effective description or a new scoped exact computation, not a claim that WQO is new.

Forbidden patterns, explicit minimal induced obstructions, and fixed-parameter/nonuniform existence will be tracked separately.