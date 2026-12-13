# Completing the exactly-two-lateral-pair case for six inputs

For a six-input Boolean function at a root with exactly one inclusion-minimal sensitive singleton, the squared weighted spectral sensitivity dominates the fractional packing optimum if some optimum admits an independent lateral incidence support with exactly two pairs. The claim covers arbitrary nonnegative real capacities. If its active axes do not span all six coordinates, restrict to a smaller cube and use the [five-input result](https://github.com/InfinitySpeed/mathematical-results/tree/f40967d697453e54aa2e64f607dcd7816d3ef57b/Fifteen-Open-Problems/batches/32-five-input-fractional-composition.md). Previously solved support configurations and the three below give 15/15 full-span independent support orbits with exactly two lateral pairs and at least three lateral types. This does not treat supports that require three or more lateral pairs, other singleton configurations, or every six-input gate.

## Exact scope and proof

Flip coordinates and output to normalize the root to zero. Assign masses to the singleton and chosen lateral blocks, and lower each coordinate capacity to its total incidence mass. This preserves the value of the packing under study and cannot increase the spectral radius. The inequality for these lowered capacities implies the original inequality. A minimum-support optimal packing has independent incidence columns: a dependence permits small moves in either direction at fixed incidence, and optimality forces zero change in total mass, so a maximal move can drop a positive type. The stated result concerns the independent support with exactly two pairs, not all reductions starting from a dependent support with two pairs.

Enumerate independent antichains of three to five nonsingleton subsets on five lateral axes, with exactly two pairs and full union; identify them under all 120 axis permutations. Independence is checked by exact integer minors. The three remaining canonical masks are below. The previous twelve are recovered by canonicalizing the archived support masks, not by using the table counts as orbit counts.

The known weighted-degree argument follows the signed-cube proof in [Huang](https://arxiv.org/abs/1907.00847) and the [degree/spectral relation](https://arxiv.org/abs/2010.12629): a nonzero monomial of weight at least the total mass proves the inequality. A derivative monomial meeting all chosen types, with the singleton coordinate restored, suffices uniformly. Enumerate the surviving Boolean tables with exact Möbius recursion, fixing the singleton, chosen root blocks, and their proper subsets. Other minimal types are left unrestricted. A star meeting all support types also proves the inequality.

For each remaining table test every total mass order using cumulative nonnegative increments, including ties and zero masses. Test exact ordered monomial weight, then a scalar and every relevant quadratic principal minor of the shifted squared sensitivity matrix. If the bound were false the shifted matrix would be positive definite, so a principal determinant with all coefficients nonpositive is a certificate. No numerical eigenvalue or weight sampling is used. See [the preceding three-orbit proof](https://github.com/InfinitySpeed/mathematical-results/tree/f40967d697453e54aa2e64f607dcd7816d3ef57b/Fifteen-Open-Problems/batches/67-six-input-three-lateral-pair-orbits.md) for matrix details, and [the general counterexample](https://arxiv.org/abs/2608.00851) for why this is a restricted result rather than an asymptotic quadratic theorem.

| Lateral masks | Tables after derivative degree | Global stars | Orders per nonstar table | Left after ordered degree | Left after scalar | Left after pairs |
|---|---:|---:|---:|---:|---:|---:|
| [3,12,21,22] | 2,513,812 | 2,386,395 | 120 | 285,250 | 261,518 | 0 |
| [3,12,21,22,25] | 474,116 | 452,110 | 720 | 91,104 | 75,960 | 0 |
| [3,12,21,26] | 690,867 | 644,395 | 120 | 40,928 | 33,536 | 0 |

All 36,711,000 candidate nonstar table/order pairs are covered; neither cubics nor quartics are needed in this pass. These are three new scoped support assertions, not millions of hypotheses. The five-input restriction and previously archived low-support cases are not new assertions.

Replay with `node 69a-six-input-exactly-two-pairs-replay.js`. [Exact standalone JavaScript](69a-six-input-exactly-two-pairs-replay.js).
