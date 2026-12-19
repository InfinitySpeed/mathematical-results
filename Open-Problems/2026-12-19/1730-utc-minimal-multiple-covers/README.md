# Minimal multiple covers: exact boundary laws

We determine the maximum number of (p,i)-covers for **every** family of rank k with ordinary transversal number i+1, in the range p<=k<2p. The exact maximum is **binom(k+i,k-p)**, uniquely attained by the complete k-family on k+i points. The lower witness is prior; the matching upper, rigidity, and range of exact runner-up values are the contributions here.

At k=2p and i=2, a compression reduces the arbitrary-ground problem to **2p+4 points**. Exact finite certificates give **phi_3(4,2,2)=16** and **phi_3(6,3,2)=56**. See [proof and algorithm](proofs/exact-theorem.md).

Separately, [the full formula for unequal disjoint blocks](proofs/weighted-construction.md) counts all covers and optimizes the integer block sizes. At k=7 and p=i=2, the entire weighted construction is bounded by 126; a different literal family has 130 covers. This is a finite comparison, not a disproof of the fixed-p asymptotic conjecture.

[Public baseline](STATE-OF-THE-ART.md) • [Experimental ledger](hypotheses.csv) • [Four rounds](iterations.md)

Run `node verification/replay.js` from this folder. It compares a mask search with an independent literal list search and checks the exact witnesses. The independent ten-point replay is the slowest part and may take some minutes. No external package is needed.
