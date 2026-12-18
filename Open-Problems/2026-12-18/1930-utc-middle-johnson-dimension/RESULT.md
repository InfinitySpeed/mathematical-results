# Refuting the middle Johnson metric-dimension conjecture

Let b(k) be the metric dimension of J(2k,k). Then b(34)≤34, contrary to the conjectured 35. More generally,
```
(4−o(1)) k/log₂ k ≤ b(k) ≤ (4 log₂ 3+o(1)) k/log₂ k.
```
The order of growth is sublinear, not k+1. The exact value at k=34 and the optimal asymptotic constant are not determined.

## Exact finite certificate
Two k-sets differ by disjoint t-sets A,B, 1≤t≤k. A landmark detects the difference iff its intersection sizes with A and B differ. Conversely every such t-pair comes from two k-sets by padding with a common (k−t)-set. Count an unordered pair once; there are N_t = C(2k,t) C(2k−t,t)/2. The probability of missing one pair with one uniform k-set is
```
p_t = [sum_j C(t,j)^2 C(2k−2t,k−2j)] / C(2k,k),
```
with out-of-range coefficients zero. For m independent landmarks the probability that any difference is missed is at most the sum of N_t p_t^m. With (k,m)=(34,34) the exact sum is between 0.730375884566 and 0.730375884567. Integer arithmetic compares its numerator against the common positive denominator C(68,34)^34. Hence a resolving collection exists; remove repeat landmarks if needed. This is an existential proof, not a printed list of landmarks or a lower bound of 34. The value 34 is the first k confirmed by this particular union test with m=k, not claimed the smallest counterexample.

## Upper bound at all large k
Uniformly p_t<3/4: choose a random perfect matching of the 2k positions and select one vertex of each matched pair by independent fair coins, producing a uniform k-set by symmetry. If any matched pair has different signs in the vector taking +1 on A, −1 on B and zero elsewhere, conditioning on the other coin choices gives probability at most 1/2 of cancellation. The event all matched pairs have equal signs has probability at most (t−1)/(2k−1)<1/2, by observing the mate of a fixed position in A.

Also p_t≤3/√t. Before conditioning on total size k, include every position independently with probability 1/2, giving inside counts X,Y ~ Bin(t,1/2), and outside count Z ~ Bin(2k−2t,1/2), independent. The conditioning event has probability at least 1/(2√k), by the central binomial bound. For t≤k/2 the joint event X=Y and X+Y+Z=k has probability ≤ (1/√t)(1/√k), by the central binomial upper bound for X−Y=0 and maximal atom of Z. For t≥k/2 it has probability ≤1/t: sum over X=Y=j the product Pr(X=j)^2 Pr(Z=k−2j), and use the maximal binomial atom ≤1/√t. Thus p_t≤2√2/√t there.

Fix ε>0. Use m=ceil((4 ln 3+ε)k/ln k), and T=floor(k/(ln k)^2). For t≤T, the total count of sign patterns is at most (T+1)(2ek/T)^(2T)=exp(o(k/ln k)) (the summand bound increases to T). The factor (3/4)^m makes their contribution tend to zero. For t>T there are at most 3^(2k) patterns and their collision probability is at most (3/√T)^m, so this contribution also tends to zero. This yields the asserted upper bound, with valid balanced landmarks only.

## Information bound
For a uniform vertex X, any single landmark returns a hypergeometric variable with variance k²/[4(2k−1)]. If Z is integer-valued and U independent uniform on [−1/2,1/2], h₂(Z+U)=H₂(Z); the continuous Gaussian maximum-entropy bound then gives H₂(Z)≤(1/2) log₂(2π e [Var Z+1/12]). A resolving tuple must jointly encode log₂ C(2k,k) bits. Subadditivity gives the stated asymptotic lower bound.

## Tested directions
1. Difference normalization, lossless conversion in both directions (proved); sign-reversal quotient (proved); iid arbitrary-weight rows do not give valid landmarks (rejected); uniform balanced perfect-matching generator (proved).
2. Exact overlap probability by inside/outside sums (proved and rechecked); small-t uniform 3/4 estimate (proved); large-t anti-concentration after conditioning (proved); remove duplicate rows in existence argument (proved).
3. Finite conjecture refutation with m=k (proved at k=34); monotonic improvement of the union certificate in m (proved); one fewer row at k=34 by the same bound (fails, not a lower bound); large-slice sublinear bound (proved); entropy strengthening over answer-range counting (proved). 13 assessed, 37 untested. Different k samples and integer equalities are not extra hypotheses.
