# Genus-one lattice tiles: packing transfer

Ledger date: 2026-12-14, scheduled 19:00 UTC. Write `a(m)b` for two occupied integer intervals of positive lengths a,b separated by exactly m missing integers. Allowed copies are translates of axis-parallel embeddings, in either orientation.

[Cambie, Question 1.2 and Theorem 1.3](https://arxiv.org/pdf/1808.05433), [published article](https://doi.org/10.1112/mtk.12085): is the required tiling dimension bounded by the number of gaps, independently of their lengths and tile size? Here we investigate genus one. Every a(1)b tiles Z³; Appendix A extends to a(2)b, and the symmetric gap-one family has exact dimension min(a,3). Thus [Metrebian's symmetric interval question](https://arxiv.org/abs/1805.03259) is already solved and is not the target. Cambie's Proposition 4.1 is an obstruction at higher genus, not a genus-one upper bound. [Gruslys–Leader–Tan](https://arxiv.org/abs/1505.03697) prove some dimension always exists for each individual finite tile; that does not bound the dimension uniformly over genus one. No general genus-one closure or matched three-dimensional bound for arbitrary gaps was located in the original statements, later searches or this rotation's index. This is not a priority guarantee.

A useful target is an explicit dimension-three certificate for unbounded gaps and arm sizes, with its precise coverage and remaining cases. Reproducing gaps 1–2 alone is not progress.

## Result

Let I_k=[0,k-1] in the integers and S(k,L)=I_k union (L+I_k), L>=k. Let T=a(m)b.

* If a=b=k, use (h,L)=(k,k+m).
* If m>=b, use (h,L)=(a+b,a+m). Swap a,b for a second option if m>=a.
* For any available option and positive integer t with k'=th<=L, put r=L-k'. If r=0, or r/gcd(k',r) is 1 or 2, then T tiles Z³. Moreover if r=0, T tiles Z.
* Independently, every equal-arm tile k(m)k tiles Z if and only if k divides m.

Taking t=floor(L/h) proves a uniform dimension-three upper bound for **every** pair of arm lengths on infinite arithmetic progressions of arbitrarily long gaps, e.g. m=b+j(a+b)+s for j>=0, s=0,1,2. In particular it works for all gaps for equal arms k<=3, for arm pair (1,3), and for arm pair (1,4). These are sufficient conditions, not a characterization of tilability in dimension three. The criterion does not cover 2(6)3. That is a failure of this construction only, not a non-tiling result.

[Proof](proofs/packing-transfer.md) · [Hypothesis ledger](hypotheses.md) · [Literal checks](verification/verify.js), run with Node. The only external tiling theorem used is Cambie's known one- and two-hole result; this is a reduction to it, not a replacement proof. No closure of Question 1.2 or priority claim.
