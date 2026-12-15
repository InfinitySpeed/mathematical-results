# An upper bound of 227 for edge-open packing in Q9

The verified interval is **224–227**, improving the previously located upper bound 254. The known lower bound 224 is reproduced, not improved.

A chosen edge set induces a disjoint union of nontrivial stars on its occupied vertices (take either end as the center of a one-edge star). A selected three-edge path would violate edge-open packing, and an extra edge between distinct chosen stars would also violate it. Triangles are absent. The leaves therefore form an independent set and their number equals the chosen edge count.

Delete the ninth coordinate on each parity class of Q9, identifying each side with Q8. The neighbors on the other side correspond to the closed Q8 neighborhood. Let C be the even centers, c=|C|, and let m(y) count their neighbors at y on the odd side. Let b be the number of odd positions where m≠1, and D the set where m is even, d=|D|. Let k(x)=|N(x)∩D| on the even side. Over F2 the closed-neighborhood operator A of Q8 has A²=I: write A as identity plus eight commuting coordinate flips and square. Thus 1_D=1+A1_C implies 1_C=1+A1_D, and k is even exactly on C.

Consequently C∪D dominates Q9. By [Östergård and Blass](https://research.aalto.fi/en/publications/on-the-size-of-optimal-binary-codes-of-length-9-and-covering-radi/), the minimum length-nine binary covering code of radius one has size 62, so c+d≥62. Also c≥256−9d. Counting multiplicities gives
```
δ = 9d−(256−c) = Σ_{x∈C}k(x)+Σ_{x∉C}(k(x)−1)
  = Σ_{y∈D}m(y) + P.
```
Let a be the number of even leaves and l the number of odd leaves, with l≥a. An even leaf lies outside C and all nine neighbors lie outside the selected odd leaves. Since D is itself a subset of those 256−l nonleaves, each even leaf has odd k≥9−(256−l−d). Write k0 for the least positive odd integer at least that lower bound. Then P≥a(k0−1) and δ≥a(k0−1).

If m(y)=s≥2, every pair of its s even neighboring centers has another common odd neighbor, namely y with the two relevant coordinates flipped. These binom(s,2) other vertices are distinct and also have multiplicity at least two. Thus m≤mmax(b) at nonunique positions, where mmax(b) is the largest s≤9 with 1+binom(s,2)≤b (put mmax(0)=1). In particular
```
9c ≤ 256−b + δ−a(k0−1) + mmax(b)(b−d).
```
The three terms account respectively for unique positions, even multiplicities, and the remaining nonunique odd multiplicities. Dropping nonnegative debt and using mmax≤9 yields c≤b. Together with d≤b and c+d≥62 this gives b≥31 and l≤225.

## Exact case ledger at 228

The a minority leaves have a closed neighborhood in Q8 of size at most 256−l. [Harper's vertex-isoperimetric theorem](https://doi.org/10.1016/S0021-9800(66)80059-5) gives its minimum size H(a) by taking the initial segment in simplicial order. Deleting edges preserves the property, so it suffices to rule out exactly 228. Put l=228−a. Test all a≤114, l≤225, H(a)≤256−l and all 0≤d≤b≤256−l, 0≤c≤b. Impose c+d≥62, c≥256−9d, 9c≥256−b, δ≥a(k0−1), and the displayed inequality. Exactly two minority sizes survive: a=6 with (b,d,c)=(34,34,28), and a=9. This search uses only bounded integer arithmetic and the stated necessary conditions.

For a=9 the majority has size 219, so the closed neighborhood has size exactly 37, the minimum attained at a radius-one ball. Equality forces a radius-one ball by [Keevash–Long, Theorem 1.1](https://doi.org/10.1016/j.jctb.2020.04.009), taking the stability parameter arbitrarily small. The ball's center has no private closed neighbor relative to that ball. But each selected minority leaf needs a private odd neighbor: its associated odd center cannot be adjacent to another selected even leaf in an induced star forest. Contradiction.

For a=6 the majority has size 222, so the closed neighborhood X of the minority leaves has size exactly 34. Since d=34, and every element of D is an unselected odd vertex, D=X. Then C is uniquely recovered by parity convolution. Enumerate all six-subsets of Q8 up to translations and coordinate permutations as follows. Translate one point to zero and represent the five remaining points as the five rows of a 5×8 matrix, with columns sorted. The 61,523,748 multisets of eight columns from 32 types exhaust the possibilities. The basic verifier tight228.cpp uses all column multisets, discards repeated rows, and checks X and C. Seven matrix representatives have |X|=34; none has |C|=28.

## Verification and scope

- Run “python3 verify.py” for the exact integer ledger, two independent implementations of Harper prefix sizes, and literal verification of 224 edges against the third-edge definition. The 224 control uses a dimension-three syndrome on Q8 with one repeated translate, following Lauri's published approach.
- Run “c++ -O3 -std=c++20 tight228.cpp -o tight228 && ./tight228” for the complete six-row census. Output: 61523748 54681234 7 0 0 0.
- The upper bound uses the published value K(9,1)=62 and Harper/Keevash–Long isoperimetry as inputs; the last six-leaf case is a finite exhaustive check. This does not claim an exact value or a theorem for all dimensions. No claim of priority beyond the literature gate.


The independent reverse-column packed-bitplane implementation independent.cpp returns 61523748 54681234 7 0.
