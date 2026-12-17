# Literature gate: first failure of log-concavity in subcubic complements

Checked 2026-12-17, 15:00 UTC occurrence. Let (c_j(G)) count the successful initially white (j)-subsets in the ordinary zero-forcing process on a finite simple graph (G). Neither connected nor total forcing is intended. What is the smallest order for which (c_j^2<c_{j-1}c_{j+1}) when the complement (F) of (G) has maximum degree at most 3?

* Kishore [arXiv:2612.21558v1](https://arxiv.org/html/2612.21558v1), Theorem 1 and §3 Proposition 5, proves **unimodality** throughout that class, yet finds **log-concavity** failures at all orders at least 36 by adding a matching to a four-cycle with two adjacent pendants. §3 explicitly leaves the first failing order in this class open. The companion verifier tests incidence inequalities on subcubic complements through ten, not a stated smallest log-concavity-failure census. Lemmas 3/4 give degree-three neighborhood incidences and cap successful white size at 4.
* Newton–Brimkov [arXiv:2611.11352](https://arxiv.org/abs/2611.11352) disprove general zero-forcing unimodality and ask about its smallest counterexamples. This is different from the present log-concavity threshold under a maximum-degree-three complement.
* Kishore §5 gives order 17 for a union/join class and records 13–17 for arbitrary **non-unimodality**, not the log-concavity range here. The exact numerical task here is beating the order-36 construction or giving a lower exclusion. No unrestricted novelty or priority claim.
* Searched alternative wording “subcubic complement”, “reversed zero-forcing polynomial”, “minimum log-concavity counterexample”, and checked the rotation index: no prior run on this threshold and no verified smaller comparable threshold in the reviewed sources.

Before computation: exploit that the first force depends on at most three complement-neighbors of the helper. Compare a component inventory against literal forcing, then target order <36.

## Result

The order-36 public construction can be improved to **35**. The first failing order is between **18 and 35**, and is exactly **35** when every complement component has order at most 17. This is a log-concavity result only; the graphs in this class remain unimodal as proved by Kishore. [Proof and reproduction](proofs/component-threshold.md) · [Hypothesis register](hypotheses.csv). Four rounds, 18 completed claims or checks, 32 not tested.
