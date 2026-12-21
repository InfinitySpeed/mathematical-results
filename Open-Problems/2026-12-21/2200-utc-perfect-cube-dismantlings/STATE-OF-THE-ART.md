# Literature gate: exact perfect cube dismantling counts

Checked 2026-12-21 22:00 UTC. Count labelled Latin squares of order n whose n² triples fill the ordinary n×n×n box under the modified rule (one **adjacent** infected neighbour in each coordinate direction). Independent permutations of levels do not preserve that rule.

- [Barát–Wanless](https://arxiv.org/abs/2603.23913), Theorems 2.2, 4.1 and §7, establish the Latin-square correspondence and enumerate through six.
- [Dukes–Noel–Romer](https://arxiv.org/abs/2209.07594v2), Lemma 6.1 and Problem 7.4, give the seed minimum and ask for the numbers. Their ordinary three-neighbour process is not the modified process in this run.
- [Noel working draft](https://hexagonmath.org/pdf/2612.01086v1), Part II §§1–4 and Part III, reports D7=1,973,056, necessary separability of all coordinate slices, multiplication D(km)≥D(k)D(m)^(k²), limsup below 4.77, and no solution to existence of the limit. The draft is AI-generated and reports no independent human verification. No primary-source D8 or general convergence result surfaced from queries combining cube dismantlings, percolating Latin squares, separable permutations, order eight and the D7 value.
- [Shapiro–Stephens](https://doi.org/10.1137/0404025), Theorem 1, gives the planar permutation criterion behind the necessary projection. In a plane each move must use one adjacent neighbour on each of its two in-plane axes.

Primary targets: independently reproduce small counts, attempt D8, and distinguish projection obstructions from actual box percolation. A completed D8 census or a provably better entropy bound would be progress; a scoped subset must be marked as such.
