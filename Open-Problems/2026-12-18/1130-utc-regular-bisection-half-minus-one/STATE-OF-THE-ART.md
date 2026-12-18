# Baseline: the relaxed regular bisection problem

Literature gate, 18 December 2026, 11:30 UTC. No experiments have been run for this occurrence as of this commit.

**Target.** [Shapko–Yurov–Iarochkin–Mamleev–Solganik, arXiv:2612.27709v1, Question 8.7](https://arxiv.org/html/2612.27709v1#S8): Does every finite simple d-regular graph have a bisection (class sizes differ by at most one) in which every vertex has at least floor((d−1)/2) opposite-class neighbours? The degree is not fixed in the question; include both degree parities and all admissible orders. A single explicitly verified failing regular graph answers the question negatively.

- [Ji–Ma–Yan–Yu, JCTB 139, 230–250](https://doi.org/10.1016/j.jctb.2019.03.001), [preprint](https://arxiv.org/abs/1701.07162), refutes the stronger Bollobás–Scott threshold in general graphs, and raises the weaker threshold.
- Shapko et al., Theorems 4.1 and 4.3 and Remarks 4.5–4.6 give regular counterexamples to the stronger threshold, not to Question 8.7. Their odd-order degree-16 example has many feasible bisections at the relaxed threshold. The degree-10 order-38 examples and the regular blow-up computational audit concern the stronger threshold. Their Lemma 2.2 already gives local charge/count constraints for complete or independent vertex blobs. Rediscovering these conditions is not progress.
- [Iarochkin et al., arXiv:2612.19394v1](https://arxiv.org/abs/2612.19394v1) proves the stronger threshold for maximum degree 5 and gives an irregular maximum-degree-6 counterexample to that stronger version. Neither resolves Question 8.7.
- [Ma–Wu, Adv. Comb. (2026), Paper 5](https://doi.org/10.19086/aic.2026.5), [preprint](https://arxiv.org/abs/2504.15096), gives general degree-dependent guarantees, not the requested constant deficit.
- Searches under the exact question number, floor threshold, corrected/relaxed Bollobás–Scott, weak external bisections, and the original authors' names surfaced no resolution of the exact question. This is a dated non-exhaustive gate, not a priority claim.

**Planned emphasis.** Can the known hard regular blow-ups or new constructions be tested at the actual weaker threshold? Look for proofs that cap deficits independent of the number of vertices under explicit structural hypotheses. Treat strength distinctions and odd orders separately. A failed stronger threshold or a heuristic search miss is not a counterexample.
