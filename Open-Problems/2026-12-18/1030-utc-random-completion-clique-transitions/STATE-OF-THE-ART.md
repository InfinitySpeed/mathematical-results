# Clique gain under random completion — baseline (2026-12-18 10:30 UTC)

[Zhao, Wang, Zhou, arXiv:2612.25514v1](https://arxiv.org/html/2612.25514v1), Conjecture 6.2. Throw r labeled balls uniformly into s boxes; set M to the total number of unordered colliding pairs. Let ψ_{r,s}(p)=E[p^M 1_{M≥1}], 0<p<1. Over s≥r−1, it is conjectured that the unique optimal s successively drops by one from b=s_r^(0) to a=r−1, with exactly two adjacent optimal choices at the strict transition points. This is the asymptotic template question, not a statement of exact finite-n transitions.

- Theorem 1.4 reduces finite extremizers to balanced multipartite graphs. Lemma 5.13 bounds candidate s in terms of r; its proof yields ψ≤p binom(r,2)/s and ψ_{r,r−1}≥pb_r, where b_r is the probability of precisely one collision on r−1 boxes.
- Proposition 5.14 identifies the low- and high-p winners. For r≥4, s_r^(0)=ceil((r−2)(3r+1)/6), credited to Liu–Mubayi–Reiher's inducibility result. Theorem 1.5 and Appendix A already give both r=4 thresholds and exclude all s≥6; r=3 is settled. Do not count them as new.
- Searches on exact title, arXiv ID, conjecture number and monotone phase transitions did not reveal a proof for r≥5 or a counterexample. No claim of exhaustive priority.
- Target: exact single-crossing certificates, contender bounds and strict ordering for new r, or an exact provable counterexample. Floating point scans will be used only to identify candidates, not decide the conjecture.
