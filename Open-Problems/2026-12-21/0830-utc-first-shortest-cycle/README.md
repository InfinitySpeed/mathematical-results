# The first shortest cycle in a random edge ordering

For any specified shortest cycle in any finite simple graph on n vertices, the chance of being the first cycle completed is at least 1/(32 n⁴). The sharp worst-case probability is asymptotic to **11.432174765766656295… / n⁴**. Balanced complete bipartite graphs reach the leading term; all asymptotic extremizers are within o(n²) edge edits of a balanced complete bipartite graph. No exact finite-n minimum is asserted.

This answers the c/n⁴ question posed by [Jim Geelen, arXiv:2612.30906v1, Introduction](https://arxiv.org/html/2612.30906v1#S1), who proves 1/(2n⁸) and identifies complete bipartite symmetry as the exponent obstruction. The graph circuit isolation method in [Chandrasekaran–Chekuri–Zhu §2.2](https://arxiv.org/html/2610.33918v1) is the closest methodological antecedent. The further claim here is the sharp worst-case asymptotic and its stability.

[Exponent proof](RESULT.md) · [Sharp coefficient and stability](SHARP-CONSTANT.md) · [21-work literature audit](LITERATURE.md)

From this directory, verify the finite controls with `node verification/replay.js` and `node verification/sharp-constant.js`.
