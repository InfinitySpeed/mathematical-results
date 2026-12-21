# Exact recognition when every bijective edge labelling is antimagic
21 December 2026, 16:30 UTC occurrence. Proof below is independent of computation. No priority claim beyond the cited search. The earlier baseline is in README.md.

## Pair theorem for every finite simple graph
Put (L(k)=k(k+1)/2), (U_m(k)=k(2m-k+1)/2).
For distinct vertices u and v, remove their shared edge from both sums, if present. Let a ≤ b be the two remaining incident-edge counts. A bijection of the m edges with [m] can make their sums equal **if and only if**:
- a=b=0; or
- a≥1, (a,b)≠(1,1), L(b)≤U_m(a), and either a+b<m or m(m+1)/2 is even.

A graph has the all-bijections property exactly when no pair satisfies this test. This is quadratic in the number of vertices with constant-time adjacency lookup and basic integer arithmetic. This is not the literature's differently quantified “universal antimagic” property (https://doi.org/10.1016/j.endm.2017.10.028).

### Proof
After cancellation, equality is the existence of disjoint equal-sum subsets of [m] of sizes a and b. Conversely, assign any such disjoint subsets to the two exclusive edge sets and fill remaining labels arbitrarily. Zero counts, two singletons, extremal sums and full-support parity give the necessary conditions.

We use the elementary fact that the k-subset sums of an integer interval fill the interval from the sum of its k smallest to its k largest entries. Start at the smallest subset and repeatedly increase one entry by one without breaking strict order until the largest subset.

For a=1<b, give the b-set the labels 1,...,b and the singleton their sum, which is >b and ≤m. Suppose now a≥2 and set s=a+b.
* When L(b)>U_s(a), fix the b-set to [b] and choose the a-set from [b+1,m]. Its minimum is U_s(a) and its maximum is U_m(a), so the required sum is available.
* When L(b)≤U_s(a) and L(s) is even, use support [s]. Choose an a-set of sum L(s)/2; its complement is the b-set. The target is at most U_s(a) by assumption and at least L(a) because a≤b.
* When L(b)≤U_s(a) and L(s) is odd, parity forces m>s. Use support [s-1] union {s+1}, of total L(s)+1. The minimum a-sum is unchanged and the maximum rises by one from U_s(a), so half the new total is between them. The subset sums with or without s+1 each form a contiguous interval. Their intervening gap cannot skip an integer, since the minimum with s+1 minus the maximum without it is s+1+a(a-s) ≤1, by s≥2a and a≥2. Choose an a-set with half the total and again take its complement.

## Trees and the minimum order for each number of internal vertices
For a nonstar tree with at least three vertices, every bijection is antimagic exactly when both hold:
1. Every internal degree d satisfies L(d)>m.
2. For every internal pair of degrees a≤b, with adjacency indicator e, L(b-e)>U_m(a-e).

Indeed every internal vertex of a nonstar tree has a nonadjacent leaf (a nonsingleton component after removing the vertex contains a leaf of the original tree). For m≥4 any internal vertex of degree two therefore gives a collision by the pair theorem. The sole nonstar at m=3 is P4, with a collision by the same theorem. In a tree of minimum internal degree at least three, a nonadjacent internal vertex and leaf cannot account for all labels: d=m−1 would force the tree to be a once-subdivided star, with a vertex of degree two. Neither can two nonadjacent internal vertices account for all labels: their connecting path must then have length two with its middle vertex of degree two. Adjacent pairs have incomplete support and leaf/leaf pairs cannot collide. These observations remove the parity exception for the stated tree criterion. Stars of order at least three pass; the one-vertex tree passes vacuously, and K2 fails.

For r≥2, a sorted degree list d1≤...≤dr occurs in some such tree with m edges if and only if its sum is m+r−1, L(d1)>m and every consecutive pair satisfies
    L(d_(i+1)−1)>U_m(d_i−1).
Necessity follows because even nonadjacent pairs satisfy this weaker condition: moving from e=0 to e=1 reduces U_m(a)−L(b) by m+1−a−b≥0. For sufficiency, use a path of r internal vertices in increasing order and attach enough private leaves at each vertex to realize the degrees. The inequalities force strictly increasing degrees. For j≥i+2 we have d_(j−1)−1≥d_i and hence L(d_j)>U_m(d_i); thus all nonconsecutive pairs are safe as well.

This yields an exact scalar test with at most r steps at fixed m. Start d1 at the least integer with L(d1)>m; for j≥1 take d_(j+1) as the least integer with L(d_(j+1)−1)>U_m(d_j−1). Stop if the needed degree exceeds m. The resulting list is componentwise minimal, by monotonicity on [0,m]. The condition is precisely that its sum is at most m+r−1; if so, add any surplus to the last degree. The last degree stays ≤m because all preceding degrees are at least two.
In particular, minimum orders for r=2,3,4 are respectively 20, 1,309, and 3,756,788. Witness degrees (in path order): (6,14), (51,359,900), (2741,143457,1028246,2582346). An integer-only replay is supplied. These are minima for the all-bijections property, **not** for achieving maximum local-antimagic chromatic number or for the leaf-gap question alone. In particular the 43-vertex local-chromatic example from the paper does not contradict these minima.

## Verification
The proof yields the theorem for every simple graph, not just finite tested orders within the stated class. Two independent computations checked the pair equivalence: disjoint subset enumeration (443 parameter triples) and signed-sum dynamic programming (5,129 triples). The tree criterion was checked by literal labelling on all 18,247 labelled trees of orders 3–7 (53,873 tested permutations under early rejection). The first two degree minima were crosschecked by 46,354,509 sorted candidate lists; the third used a separate integer recurrence (11,203,205 bound updates).
