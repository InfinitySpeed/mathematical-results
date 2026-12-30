# References and relation to existing results

## Direct antecedents

1. V. Chvátal and J. Komlós, *Some combinatorial theorems on monotonicity*, Canadian Mathematical Bulletin **14** (1971), 151–158. Origin of the increasing-path and increasing-trail problems.
2. R. L. Graham and D. J. Kleitman, *Increasing paths in edge ordered graphs*, Periodica Mathematica Hungarica **3** (1973), 141–148. Classical increasing-trail bound in terms of average degree; the one-sided trail potential is established machinery, not a new contribution of this note.
3. J. De Silva, T. Molla, F. Pfender, T. Retter and M. Tait, *Increasing paths in edge-ordered graphs: the hypercube and random graph*, Electronic Journal of Combinatorics **23**(2) (2016), P2.15. [Journal](https://doi.org/10.37236/5036), [preprint](https://arxiv.org/abs/1502.03146). Gives the logarithmically weaker general lower bound for cube altitude.
4. K. Milans and D. B. West, *Increasing paths in edge ordered graphs*, [REGS problem list](https://www.dwest.web.illinois.edu/regs/increasing.html), 2012, Question 4. Records the hypercube problem and Winkler's token proof of the classical trail bound.
5. L. Kovács, H. Lachnitt and S. Szeider, *Formalizing Graph Trail Properties in Isabelle/HOL*, CICM 2020, [DOI](https://doi.org/10.1007/978-3-030-53518-6_8), [preprint](https://arxiv.org/abs/2103.03607). Lemma 1, Algorithm 1 and §4 formalize the one-sided max recurrence used here.
6. S. Kulamarva, *Altitude of Hypercubes: A Counterexample to the Conjecture and an Improved Upper Bound*, [arXiv:2612.43876v1](https://arxiv.org/html/2612.43876v1). Theorems 3–5 settle dimensions one through five and give the upper bound $\lceil3d/4\rceil$; Lemma 9 is the increasing-trail bound; Lemma 11 proves $f(Q_d)\ge4$ for $d\ge5$; Theorem 15 supplies the explicit four-cube ordering. Table 1 and §6.2 identify the exact six-cube value as an open case. The upper ordering in this repository is derived from these established results.
7. Caleshu, [*Altitude of the hypercube*, computer-assisted results and Lean files](https://github.com/Caleshu/math-conjectures/blob/24871da453b402f57bfcee363a518a2442222a6c/Conjectures/AltitudeQ4/README.md). Independently gives a four-cube upper-order certificate and a Cartesian product upper bound. Its displayed examples do not establish the six-cube lower bound.

## Related lower bounds and context

- C. M. Mynhardt, A. P. Burger, T. C. Clark, B. Falvai and N. D. R. Henderson, *Altitude of regular graphs with girth at least five*, Discrete Mathematics **294** (2005), 241–257, [DOI](https://doi.org/10.1016/j.disc.2005.02.007). Proves altitude at least four under minimum-degree and girth conditions.
- Y. Roditty, B. Shoham and R. Yuster, *Monotone paths in edge-ordered sparse graphs*, Discrete Mathematics **226** (2001), 411–417, [DOI](https://doi.org/10.1016/S0012-365X(00)00174-6). Bounds for trees, planar graphs and bounded-arboricity graphs.
- R. Yuster, *Large monotone paths in graphs with bounded degree*, Graphs and Combinatorics **17** (2001), [author's manuscript](https://math.haifa.ac.il/raphy/papers/boundmon.pdf). Asymptotic existence results for bounded maximum degree.
- K. Milans, *Monotone paths in dense edge-ordered graphs*, [arXiv:1509.02143](https://arxiv.org/abs/1509.02143).
- M. Bucić, M. Kwan, A. Pokrovskiy, B. Sudakov, T. Tran and A. Z. Wagner, *Nearly-linear monotone paths in edge-ordered graphs*, Israel Journal of Mathematics **238** (2020), 663–685, [DOI](https://doi.org/10.1007/s11856-020-2035-7). Asymptotic lower bounds in the dense regime.

The new step in this note is a two-sided saturation argument coupled to the rigid six-edge trail shape. It proves a fixed-degree result even for graphs containing squares. In the narrower case of girth at least six, a five-edge simple path already follows from the classical trail bound at average degree at least five; that case is not claimed as new.
