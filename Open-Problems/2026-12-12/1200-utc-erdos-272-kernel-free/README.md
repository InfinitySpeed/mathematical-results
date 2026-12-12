# Erdős #272: the empty-kernel branch

Literature gate, 12 December 2026 12:00 UTC. For distinct subsets of [N], require every pairwise intersection to be nonempty and itself a full arithmetic progression; length one or two qualifies. The open target here is whether all maximizing families have a common point, not the older linear-error asymptotic.

- Original setting: [Erdős–Sós, Problems and results on intersections of set systems of structural type](https://erdosproblems.ai/wiki/library/additive_combinatorics/erdos_sos_1986_problems_results_intersections_set_systems_structural_type); [maintained problem statement](https://www.erdosproblems.com/272) and [repository transcription](https://github.com/google-deepmind/formal-conjectures/blob/main/FormalConjectures/ErdosProblems/272.lean).
- [Yang, arXiv:2607.23004v1](https://arxiv.org/abs/2607.23004), Theorems 1.1 and 1.4: exact unrestricted values through N=12, agreeing with Szabó's construction binom(N,2)+1+floor((N−1)/4); same exact value among common-point families for all N. Section 7 restricts a near-maximum family with one set avoiding a proposed center; it does not close the kernel question. [Yang's computation repository](https://github.com/peter-rich/ape272).
- [Public Lean-source audit](https://erdosproblems.ai/wiki/library/additive_combinatorics) identifies a later formal proof of unrestricted linear error. We neither re-prove nor claim that asymptotic as new. No closure of the exact kernel question was found in the cited sources or the dated status search.

This pass tests low-rank families and transversal constraints. It does not retest the above unrestricted exact values or claim that arbitrary maximal families have low rank.
