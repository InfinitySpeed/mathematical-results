# Background: trace of a matrix factorization

The standard identity for the trace of a matrix-factorization module also follows from [Faber](https://arxiv.org/abs/1901.04766) and the proof below. The block-factorization formula has prior examples in the earlier Infinilux result linked in README.

## General matrix construction
Let T be Noetherian local CM, f∈T regular, R=T/(f), and A,B square matrices over T with AB=BA=fI_m. A is injective and M=coker A is an R-module; if nonzero, it is MCM by the depth lemma. Its R-trace is the ideal I(B) of entries of B. Indeed, an R-linear map to R is a row λ modulo f satisfying λA=0. Lift λ to T; λA=fμ, so multiplying by B and cancelling regular f gives λ=μB. Conversely rows of B descend to maps. Their evaluations on the standard generators yield precisely the entries of B.

For any a∈T let Φ=[A aI; 0 B], Ψ=[B −aI; 0 A]. Products in both orders are fI. Thus, if their entries are in the maximal ideal, M_a=coker Φ is nonzero MCM, with trace I(A)+I(B)+(a). If a is regular in R, M_a is faithful: after inverting a and swapping block columns, the block aI is an invertible pivot and the Schur complement is −B a^−1 A=0 in R[a^−1]. Thus M_a[a^−1] is free of rank m>0, and any element annihilating M_a is killed by some power of regular a, so is zero.

