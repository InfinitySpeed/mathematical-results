# A 17-vertex negative answer for the packing-coloring gap of lobsters

2026-12-18 00:30 UTC research rotation. **Problem 1 has a negative answer.** A diameter-four lobster with 17 vertices has c_T=1 and packing gap 4. Every graph and calculation in this folder is finite, simple, and unweighted.

## Baseline and priority limits

[Tarhini and Gözüpek, arXiv:2605.16680v2, §7 Problem 1](https://arxiv.org/html/2605.16680v2#S7) ask whether every lobster with c_T≤1 has gap at most 3. They report gap-3 examples; their caterpillar bound is 2. [Argiroffo, Nasini and Torres](https://www.sciencedirect.com/science/article/pii/S0166218X12003083) give packing-color bounds on lobsters, including the c_T≤1 class (the theorem cited in §7 of the problem paper). [Klavžar and Rall](https://arxiv.org/abs/1810.03904) give packing chromatic vertex-critical context. Searches for the exact problem number, terminology, diameter-four lobster and a gap-four counterexample did not identify an earlier answer; this is a bounded search. The open question remains explicit in the latest v2 source checked on December 18. No priority claim is made for elementary counting arguments that might occur elsewhere.

## Result

Let t be the number of branches at the center of a diameter-four tree. Let b2 and b3 count branches whose stem has at least two or three terminal leaves, respectively. Then
`chi_p(T) = min(t+1, max(3,b2+2), max(4,b3+3))`
and `mu_p(T)=chi_p(T)−2`. For diameter-four lobsters with a central path witnessing c_T≤c, the largest possible gap is exactly c+3, first attained at order 4c+13. In particular use branches with leaf counts (0,2,3,3,3), giving order 17 and gap 4. This order is minimal in the **diameter-four** subclass, not claimed minimal for all lobsters. The maximum over all c_T≤1 lobsters remains a separate question.

- [Proof](proofs/exact.md)
- [Hypothesis ledger](hypotheses.md): four stages, 16 checks, 34 not tested.
- [Independent exact replay](verification/replay.js) and [output](verification/output.txt). The proof is analytic; numerical tests are corroboration only.
