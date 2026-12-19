# Weighted disjoint-core construction and finite separation

Generalize the construction in Bai--Ge--Patkós--Zang §2 as follows. There are h+i nonempty mutually disjoint core blocks of sizes a_j, where h>=p>=2 and i>=1. For each h-subset of the blocks, take their union and pad it to size k using points private to that edge. Feasibility is that the sum of the h largest block sizes is at most k. A transversal taking points from i+1 distinct core blocks suffices. For a set of at most i points meeting g core blocks, there are at least i-g+1 omitted i-subsets containing those g blocks, while its private points can hit at most i-g of the associated edges. Thus the ordinary transversal number is i+1.

**Exact cover formula.** Every (p,i)-cover selects a point from each of p+i distinct core blocks, without private points, and all such selections are covers. To see the necessity, let q of its points be core, t=p+i-q private and L the number of occupied core blocks.

- If q>=i+1 and any selected core block repeats, omitting i blocks can omit at least i+1 core points. Even counting all t private points this edge meets fewer than p selected points. If they are distinct and t>0, at least two different omitted i-sets each omit i core points, so each needs all t private points in its own edge. This is impossible.
- If q<=i and L<i, there are at least i-L+1 omission patterns omitting all L blocks, each needing p private points. Their disjoint padding requires more than p+i-q, since p>=2 and i-L>=i-q with i-L>=1.
- The remaining case q=L=i requires all p private points in the edge omitting these i blocks. A different omission omitting i-1 of them still needs p-1>0 private points, a contradiction.

Thus the exact count is the elementary symmetric polynomial e_(p+i)(a). In particular there is no hidden contribution from the private padding in the public equal-block construction.

Write k=hq+r with 0<=r<h. In the weighted integer variant the optimum at fixed h is the coefficient of z^(p+i) in (1+(q+1)z)^r (1+qz)^(h+i-r). Indeed fill the budget for the largest h blocks; if two top entries differ by at least two, move one unit from the largest to the smallest of those h. This preserves the top-h sum, does not reduce feasibility for the tails, and increases the elementary symmetric sum, since at fixed pair sum the coefficient of their product is a nonnegative elementary symmetric sum on the other entries. Repeat and raise the remaining i entries to the new minimum q. The analogous continuous bound is binom(h+i,p+i)(k/h)^(p+i), by equalization.

For the literal case k=7 and p=i=2, the optimum over weighted block counts h=2,3,4,5,6,7 is the maximum of the six explicit values in the checker, namely 126. A different rank-7 uniform family on 11 points has 130 covers and tau=3. Its 15 member masks in zero-based bit notation are:

    251 637 702 719 758 950 1401 1466 1483 1522 1852 1869 1908 1934 1990

Every mask has popcount 7. A literal check evaluates all 55 candidate pairs for ordinary avoidance, all 165 triples for a sufficient transversal, and all 330 four-subsets for the cover count. All such covers are minimal. This is a finite strict separation from the weighted construction, **not** a refutation of the fixed-p asymptotic conjecture. The weighted lift coefficient of this uniform 11-point witness is 130/7^4 < 1/16 (the h=2 asymptotic gate for p=i=2). Exploratory reweighting did not improve the gate.
