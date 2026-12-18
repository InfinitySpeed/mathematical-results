# Fibonacci bounds for regular subtournaments

State of the art checked 2026-12-18 UTC. Target: the two assertions of Sikora–Kuc, [arXiv:2612.14000v3](https://arxiv.org/pdf/2612.14000v3), Conjecture 8.3. For a finite tournament T on n vertices, R(T) counts nonempty subsets inducing a regular tournament, and R_v(T) counts those containing a specified vertex. Is R(T) at most 2 F_n for even n, and is R_v(T) at most F_n for every n and v? F_0=0, F_1=1. Distinguish all orders summed from optimizing only one size or counting subtournaments with degree parity alone.

Theorem 1.5 and Corollaries 4.5–4.6: odd n has exact maximum L_n, attained by the carousel. For even n the general upper bound is sqrt(5) F_n and the carousel attains 2 F_n. Theorem 1.6 gives the general rooted bound phi^(n-1); a pointed odd carousel attains F_n. Appendix B gives exact exhaustive checks of the total maximum for n<=7 and rooted maximum n<=8; simulated annealing through order 13 is not a proof. Goal: certify the first missing finite instances or strengthen the all-order bound.

[Burke, Lidicky, Pfender and Phillips](https://doi.org/10.1002/jgt.70075), Conj. 3, concerns fixed-size induced carousel counts, not the sum over all regular tournaments; [Coregliano](https://arxiv.org/abs/1503.04124) characterizes quasicarousels and poses asymptotic odd carousel inducibility. Neither is a replacement for Conj. 8.3. Searches using the exact title, authors, Fibonacci bound, regular vertex sets, and rooted count did not locate a later exact bound; this is not a claim that unpublished work does not exist. The project rotation has distinct older work on triangle spectra and score X-rays, not this Fibonacci optimization.

Baseline posted before finite experiments. The conjecture is not claimed solved.
