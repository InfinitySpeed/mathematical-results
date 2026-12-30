# Uniform counting measures on lattices

A locally finite subset of Euclidean space is uniformly distributed if every ball of any given radius, centered at a point of the set, contains the same number of points.

Three exact classification results address restricted forms of Laurain–Petrache's open classification question:

- [Signed-shift rigidity](SIGNED_SHIFT_RIGIDITY.md): in every abelian group, equal signed-shift counts force a union of one or two cosets of the full period subgroup. Consequently every uniformly distributed subset of almost every lattice Gram metric, in every dimension and without a periodicity hypothesis, is homogeneous.
- [Prime-index square lattices](PRIME_INDEX_CLASSIFICATION.md): complete classification for every prime index. The previously known Pham–Tran–Shen index-five example is the unique nonhomogeneous case up to Euclidean isometry within this class.
- [Irrational rectangular permutation graphs](RECTANGULAR_PERMUTATION_CLASSIFICATION.md): complete classification for all periods, including a nonhomogeneous family at period 8, exactly 128 out of 192 admissible permutations, for every irrational squared aspect ratio.

These are restricted classifications, not a resolution of the general classification question. Proofs are independent of finite computation; the included scripts corroborate the formulas on finite instances.

## Reproduction

Run `bash verify.sh` (Node.js only).

## Prior work and scope

Laurain–Petrache, [Classification of uniformly distributed measures of dimension 1 in general codimension](https://arxiv.org/abs/1905.09601), Asian J. Math. 25 (2021), 565–578, Question 2(3), ask for the general zero-dimensional classification. Kirchheim–Preiss, [Uniformly Distributed Measures in Euclidean Spaces](https://doi.org/10.7146/math.scand.a-14367), Math. Scand. 90 (2002), 152–160, Proposition 2.4 and Remark 2.5, cover the bounded planar and one-dimensional cases. No novelty is claimed for those results.

Pham–Tran–Shen, [When does an n-point set look like a regular n-gon?](https://arxiv.org/html/2612.00068v1), Proposition 1.4 and §4, explicitly construct the exceptional index-five square-lattice pattern using an earlier coloring of Axenovich, [On multiple coverings of the infinite rectangular grid with balls of constant radius](https://doi.org/10.1016/S0012-365X(02)00744-6), Discrete Mathematics 268 (2003), 31–48, §3 and Theorem 7. We credit both earlier results; our prime-index contribution is the necessity and exhaustive classification, not the existence example. The rectangular result treats a distinct metric and family.

Other related results concern vector-balanced configurations (Cohn–Elkies–Kumar–Schürmann, [Point configurations that are asymmetric yet balanced](https://arxiv.org/abs/0812.2579), Proc. AMS 138 (2010), 2863–2872), locally uniformly distributed measures (Engelstein–Guillén-Mola, [arXiv:2501.13869](https://arxiv.org/abs/2501.13869)), and local energy optimality of periodic sets (Coulangeon–Schürmann, Commun. Number Theory Phys. 15 (2021), 489–516). Those concern different hypotheses or conclusions. The finite-field moment argument and Dirichlet's theorem used here are standard. Priority for these specific classifications remains provisional; no independent peer review or formal proof is claimed.

