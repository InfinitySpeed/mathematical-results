# Period-doubling prefix palindrome gap

Literature gate, 2026-12-16 01:00 UTC. Target: for the period-doubling infinite word (fixed point a of a → ab and b → aa), is P(n) ≤ F(n)+2 for every n≥0, where P is the minimum number of nonempty palindromes partitioning its length-n prefix, and F(n)=s(⌊(n+1)/2⌋) with s the minimum signed-binary weight? This is not the original Conjecture 17 on nonregularity.

- [Frid–Laborde–Peltomäki, §5.1](https://arxiv.org/abs/2009.02934), [TCS DOI](https://doi.org/10.1016/j.tcs.2021.08.016): original nonautomatic/nonregular conjecture and computations.
- [Public theorem and source dossier](https://www.trureturing.org/research/frid-laborde-peltomaki-2021-period-doubling-c17/): reports a Lean proof of C17, a signed-weight lower bound P≥F, and exact sparse diagonal/off-diagonal values for the stated odd parameters. Its Scope assessment explicitly leaves the all-n +2 bound open. It reports exact replay through 299,691 with maximum excess 2 first at 72, and separately leaves successor sparse families and morphicity open. Those are different questions. Existing theorem claims are credited, not rediscovered; the upstream proof was not independently audited here.
- Searches for the signed weight bound/alternative name (period-doubling palindromic prefix factorization) located no all-n proof of the additive upper bound. [Bulgakova–Frid–Scanvic](https://arxiv.org/abs/2201.09556) treats Sierpinski instead. [Palindromic periodicities](https://arxiv.org/abs/2407.10564) uses a related but distinct observable.

The goal is an unconditional additive upper bound or a counterexample; a new exact infinite family or a reproducible extension past the credited census is partial progress only. No tests run before this gate.
