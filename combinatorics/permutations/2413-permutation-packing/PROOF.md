# Exact finite packing, transfer to finite sizes, and local stationarity

Write M(n) for the maximum number of copies of 2413 in a permutation of length n. A copy consists of positions i<j<k<l whose values satisfy p[k]<p[i]<p[l]<p[j].

## The finite search is exact

For a target b(N)>0, define b(t−1)=ceil((t−4)b(t)/t) down to t=5. In any t-point host with at least b(t) copies, the sum of the copy counts of its t one-point deletions is exactly (t−4) times its count: each surviving copy is counted once for every deleted point outside its four positions. Some deletion therefore meets b(t−1). Conversely, all one-point extensions of any listed parent are constructed by inserting each of the t possible ranks at each of the t possible positions, then retaining only children meeting b(t). Starting from the lone copy-bearing size-four permutation, induction proves completeness at every threshold. Counts are exact integers. In the reduced computation, the quarter-turn (x,y)→(t−1−y,x) stabilizes the pattern 2413, intertwines deletion and insertion, and preserves counts. Therefore one representative of every parent orbit suffices, since all extensions of each representative are considered. A second calculation for size 16 enumerates without symmetry and counts the inserted point's contributions directly on parent triples rather than using the same slot routine.

## Transfer to every finite n

This is a consequence of the classical inflation construction for simple patterns. If host p of length n has C copies of 2413, inflate every point uniformly by a smaller copy of p, and iterate. Because 2413 is a simple permutation, a 2413 copy in an inflation lies entirely in one block, or uses four distinct blocks whose outer pattern is 2413: the points in a single block form an interval of the induced permutation, and a simple permutation has no proper interval of sizes two or three. Hence the normalized limiting density of the t-fold iterated host is 24C/(n⁴−n). Concretely its copy number obeys C(t)=C n^{4(t−1)}+n C(t−1), with C(1)=C. Dividing by binom(n^t,4) and taking a limit proves the claimed density. Thus any verified universal asymptotic upper bound U implies M(n)≤floor(U (n⁴−n)/24), even when the proof of U comes with a much larger finite error term.

Taking U=13097/125000 from [Bešević, Theorem 1(4)](https://hexagonmath.org/2612.01059v1), it follows, for all n≥4, that
```
M(n) <= floor(13097*(n^4-n)/3000000).
125000*M(n) <= 13097*binom(n,4) + (13097/4)*n^3.
```
For the second inequality, n⁴−n−24 binom(n,4)=6n³−11n²+5n ≤6n³. Compare the preprint's explicit error 72,000,000,000 n³. To obtain a finite comparison against the 2018 asymptotic upper bound 0.10478046, U(n⁴−n)/(24 binom(n,4))=U(n²+n+1)/((n−2)(n−3)); this last factor is strictly decreasing for n≥4 (write it as 1+(6n−5)/((n−2)(n−3)), or differentiate). Cross-multiplication shows a strict improvement for n≥140,959, compared with n≥3×10¹³ stated in the preprint. This is a finite consequence of its asymptotic guarantee, not an improvement of U. For a general simple pattern of length k≥4 the same reasoning gives M_k(n)≤floor(U_k(n^k−n)/k!).

## Exact local exchange identity and a sharpened defect estimate

Let d(u) count copies containing point u and c(u,v) copies containing both distinct points. Delete v and replace u by two adjacent increasing copies (an interval of size two). Copies in the new host contain at most one clone, by simplicity. Counting unchanged copies and copies with the newly inserted clone exactly gives
```
new count - old count = d(u) - d(v) - c(u,v).
```
For a global maximizer, exchanges in both directions yield |d(u)−d(v)|≤c(u,v). Summing over v gives |n d(u)−4M|≤3d(u), since each copy containing u has exactly three other points. In particular 4M/(n+3)≤d(u)≤4M/(n−3) for n≥4, sharpening the explicit deficit estimate in the December preprint. The formula works for any simple τ with n d(u)−|τ|M and (|τ|−1)d(u) in the corresponding slots.

For the fixed order-seven rooted table in Bešević Proposition 3, let W be its zero-sum-across-roots weight table, B=max|W|, and h(v) be the sum over rooted triples as in that proposition. Then sum h(v)=0, |h(v)|≤B binom(n−1,3), and the pair identity 
```
n sum_v d(v)h(v) = sum_{u<v} (d(u)-d(v))(h(u)-h(v))
```
bounds the absolute value of the product sum by (12 B M/n) binom(n−1,3), using sum_{u<v}c(u,v)=6M. Exactly 4M rooted occurrences are available, and for each the number of overlapping triples excluded in the disjoint sum is binom(n−1,3)−binom(n−4,3). Thus the rooted disjoint sum has absolute value at most
```
12 B M/n * binom(n-1,3)
  + 4 B M * (binom(n-1,3)-binom(n-4,3)).
```
This is a finite table-independent estimate, not an improved nonvanishing asymptotic flag constraint.

### Why this local exchange cannot prove optimality by itself

For integers a,r≥1, take a direct sum of r identical blocks, each the 2413 pattern inflated by four increasing intervals of length a. No simple-pattern occurrence crosses a nontrivial direct-sum cut, by the same interval argument above. Within each block every copy uses four distinct intervals, and every such transversal is a copy. Thus the host has r a⁴ occurrences, while every vertex lies in a³ occurrences. Its exchange gain is therefore −c(u,v)≤0 for every delete-and-clone move, even though at fixed r its density tends to 3/(32r³) as a→∞. These positive limiting densities can be arbitrarily small compared with the known global density at least 0.1047. The statement is about this clone neighborhood, not arbitrary relocation, multiple-exchange stability, or constrained optima of other certified searches.

## Faster exact insertion through a two-dimensional difference grid

For parent positions i<j<l and their values a,b,v, an inserted point of rank y has x parent points before it. The four possible roles in a new copy give the following rectangles of integer slots (inclusive endpoints), each under the stated parent order. Here n is the child length:
```
new position in copy   guard        x interval       y interval
first                  b<v<a        [0,i]            [b+1,v]
second                 b<a<v        [i+1,j]          [v+1,n]
third                  a<v<b        [j+1,l]          [1,a]
fourth                 v<a<b        [l+1,n−1]        [a+1,b]
```
The guards and rank intervals follow by using p[k]<p[i]<p[l]<p[j] for the child and noting that exactly the old ranks at least y increase by one. Add one to each qualifying rectangle using four signed difference entries. A two-dimensional prefix sum gives all n² extension counts in O(n³) arithmetic steps per parent instead of the O(n⁵) direct search over new slots and old triples. Computing the pattern of a qualifying child and deduplicating its rotation orbit is an additional cost, not included in this arithmetic claim.
