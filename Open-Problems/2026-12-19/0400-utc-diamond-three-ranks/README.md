# Three consecutive levels without a diamond

Baseline, 2026-12-19 04:00 UTC. Put k=floor(n/2). Maximize the size of a family of subsets on ranks k-1,k,k+1 with no weak copy of the four-element diamond. In these three consecutive levels this is exactly the prohibition of a square whose four vertices are selected. Normalize by binomial(n,k). The optimal asymptotic constant (even its equality with the following lower bound) is not known in the sources checked.

- Tompkins, [An Improved Lower Bound for Diamond-Free Families, Theorem 1 and Remark 5](https://arxiv.org/html/2607.09497v1), constructs normalized density 2.147908... using three consecutive ranks, independently uniform vector labels in F_4^k, and rank masks. The same template with other prime powers was already compared, and F_4 wins. In particular the old constant-two conjecture is already false.
- The [Balogh–Hu–Lidický–Liu flag-algebra bound](https://arxiv.org/abs/1201.0209) is approximately 2.15121 for three ranks (also quoted in Tompkins §1). For arbitrary families the best upper bound cited in Tompkins §1 is (3+sqrt(2))/2, from Grósz–Methuku–Tompkins. These are different benchmarks.
- [Patkós, arXiv:2611.23421v2, Theorem 1.1](https://arxiv.org/html/2611.23421v2) cites and extends the construction to different forbidden posets; it does not determine the three-rank diamond density. [Patkós–Tompkins, arXiv:2609.37748](https://arxiv.org/abs/2609.37748) studies the different subspace lattice, not this Boolean set system.
- Searched by diamond/Q2, three levels, exact leading constants, rank construction, and recent references; no matching improved or exact three-rank result located. This is not a priority guarantee.

Target: improve the constant above 2.147908, lower the three-rank upper bound, or rigorously characterize a strict extension of the rank-label construction, clearly marking any restriction.
