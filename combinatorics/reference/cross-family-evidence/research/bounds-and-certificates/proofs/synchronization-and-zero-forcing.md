# Two independent advances: synchronization codes and matrix nullity on connected graphs

## 1. Binary non-overlapping codes

A length-n binary code is non-overlapping if no nonempty proper prefix of any codeword is a suffix of any codeword. Write S(n) for the largest size.

**Result:** S(30) ≤ 9,413,216 versus 13,390,727 in the public Leaps in Bounds catalogue. The old lower bound 7,555,935 is unchanged. This reduces the previous upper bound by 29.70% and removes 68.17% of the previous interval. Compare also the latest asymptotic treatment by Blackburn, arXiv:2611.21913v2: we use its Lemmas 7 and 8 but strengthen its explicit finite specialization with pairwise integer caps. We make no claim of determining S(30).

Fix an optimum length-n code and its partition cardinalities l_i and r_i as in Fimmel–Michel–Pirot–Sereni–Strüngmann and Stanovnik–Moškon–Mraz (https://arxiv.org/abs/2307.12593). Every intermediate length-i family X_i is itself non-overlapping (Blackburn, Theorem 2), and its split gives l_i+r_i=|X_i|≤S(i). Set a_i=l_i/2^i and b_i=r_i/2^i as in Blackburn (https://arxiv.org/html/2611.21913v2#S3). For any d<n, P_d is the truncated product polynomial in that source and p=S(n)/2^n. Blackburn's two inequalities give
`p ≤ (P_d(1)+[z^n]P_d)/2` and `P_d(1) ≤ (d/(d+1))^d/(d+1)`.

In the degree-n coefficient, group the two terms indexed by i and j=n−i. If i<j, then
`l_i r_j + l_j r_i ≤ (l_i+r_i)(l_j+r_j) ≤ U_i U_j`,
where each U_i is a valid integer upper bound for S(i). If i=j, the single term is at most floor(U_i²/4), by the arithmetic-geometric mean inequality. The coefficient uses only pairs with both indices at most d. Thus
`S(n) ≤ floor((2^n d^d/(d+1)^(d+1) + Σ_{n−d≤i<n/2} U_i U_{n−i} + 1_{2|n} floor(U_(n/2)^2/4))/2)`
for d≥ceil(n/2). At n=30 take d=26. The exact integer tail is 3,919,604, using Chee et al. through 16 (IEEE Trans. Inform. Theory 59(7), 2013, Table I and its exactness discussion) and Stanovnik et al. through 29. The arithmetic is integer-checkable; finite.py optimizes over d and computes additional values through 39. Calculations were also repeated using separate arbitrary-precision integer code. For lengths outside the exact table, this checker falls back to the original Levenshtein bound when needed.

Reference comparison: https://leapsinbounds.org/constants/binary-nonoverlapping-code-30/. No smaller numerical bound for this parameter was found in the targeted search. The published analytical tools and exact input tables are not attributed to this note.

## 2. Unbounded fractional zero-forcing versus maximum nullity, even at maximum degree 14

This answers Question 6.1 of Mojallal, "On two open problems concerning fractional zero forcing" (https://arxiv.org/html/2612.08785v1#S6), and adds a bounded-degree strengthening. Let D be his order-17 connected graph, with fractional fort packing of weight 10/3 as in Proposition 3.7 and minimum rank 14 as in Proposition 3.3. A fort is a nonempty vertex set such that no outside vertex has exactly one neighbor inside it. The fractional packing is a lower bound on Z*, by weak LP duality.

Write T={a_(1,0), p_(1,1), c_(1,1)} in the paper’s notation. T intersects each of the four packed U and V forts from branch 1 in exactly two vertices and all five other packed forts in zero vertices. This can be checked directly from the nine displayed forts or using forts.py (which uses branch indices 0 and 1).

For integer b≥1, take 4b pairwise disjoint copies of D and partition them into b groups of four. In each group add one hub joined to T in each of its four copies; finally join the b hubs in a path. This graph has 69b vertices, is connected, and has maximum degree ≤14 (hub degree ≤12+2; base vertices retain their old degrees, gaining at most one). Every packed fort in any copy remains a fort: its hub has zero or two neighbors in it; no other new vertex sees it. Thus the copywise union of the fractional packings is feasible and Z*≥40b/3. For any compatible real symmetric matrix, deleting the hubs leaves a principal submatrix with 4b independent D blocks. It has rank at least 56b by the seed's minimum-rank theorem, which also bounds the full matrix's rank from below. Consequently M≤69b−56b=13b and Z*−M≥ b/3. The lower bound grows linearly with order. A separate construction answers Question 6.2 below.

## 3. Unbounded zero-forcing versus fort packing when the fractional relaxation is exact

This answers Question 6.2 of the same preprint, with maximum degree at most six. For each of b independent copies of Mojallal's E=G_(2,2), add a hub h adjacent to its two original leaves α and β and to two new private leaves L and R. Join the hubs along a path. This graph has order 14b. Its hub degree is at most six; no other degree exceeds four.

The four half-weighted forts for E from Lemma 4.2 and Proposition 4.3 remain forts: the new hub meets the first two in both α and β, and the second two in neither. Each {L,R} is a separate fort with capacity one. This gives Z*≥3b. For an upper bound on Z, start L and the two old forcing seeds in each copy. First let every L force its hub. Then execute the original E forcing processes (the only added neighbors of old vertices are already filled hubs), and finally have each hub force its R. This proves Z*=Z=3b.

The fort number is exactly 2b. For the lower bound, take one of the preserved forts in each E and each twin-leaf pair. For the upper bound, given any pairwise disjoint family, each fort that contains a hub must contain both its private leaves (each outside private leaf would otherwise see exactly that hub). Charge any such fort to one corresponding private pair. Any fort avoiding all hubs that meets an E restricts to a nonempty fort in that E, because all neighbors external to E lie among the avoided hubs. Charge it to one such E. No two can charge the same E, by ft(E)=1. Finally, any fort that meets neither the hubs nor a copy of E consists only of private leaves. At every outside hub it meets either both or neither of those leaves. Charge each such fort to a pair it contains. Disjointness prevents repeating any charge, and there are 2b resources total. Consequently Z−ft=b. This construction does not address Question 6.3.

The included verifier checks all four packed seed forts by their defining condition, checks fort packing for one entire block by exhaustive enumeration with an exact subset transform, and replays the forcing and fractional-packing witnesses for path lengths 1 through 16.
