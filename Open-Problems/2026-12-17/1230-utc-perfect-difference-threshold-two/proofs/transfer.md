# Interval composition for four-mark systems

Write S(m,c) for an ordinary integer four-mark system with all differences from c through c+6m−1 occurring once.

## Finite spectrum

For m ≤ 4 every block can be translated to {0,a,b,d} with the three positive marks in [2,6m+1]. The literal verifier generates all three-subsets, retains the six-distinct-difference blocks, and exactly branches on the largest uncovered integer. It proves nonexistence for m=1,2,3,4 (366 eligible oriented blocks and 111 exact memo states at m=3; 1,144 and 2,262 at m=4). Separately, a reflection-reduced dancing-links search chooses a smallest column and gives 183 and 572 rows, both impossible. For every m=5,…,24, all six differences of each supplied block are counted literally; each desired integer occurs exactly once. Cases m=3 and 4 strengthen the necessary inequality m≥3 for threshold 2 in the checked modern baseline; we do not claim first discovery of small cases where the older literature may overlap.

## Transfer

Take a four-row perfect difference matrix with q odd columns, and write H=(q−1)/2. Here the q differences of every row pair run through [−H,H] once, over the integers. Given S(t,c), replace each increasing block (b0,b1,b2,b3) by q blocks (q b0+d0j,...,q b3+d3j), then translate each block to begin at zero. Since each positive original difference is at least 1 and q>H, the order is unchanged. For each original difference x, the positive differences in the enlarged family comprise the interval [qx−H,qx+H]. Adjacent x produce consecutive disjoint intervals. Thus their union is exactly [qc−H,q(c+6t−1)+H]. If S(k,2) exists for k=(q(2c−1)−3)/12, its differences [2,6k+1] end exactly one below qc−H. Union gives S(k+qt,2), with no collisions between the two intervals.

The difference-matrix construction and the theme of multiplication of perfect systems belong to earlier work; see Liu et al. [§6.2 and Construction 6.1](https://arxiv.org/html/2510.20446v1), and Rogers' multiplication literature as discussed by [Hamilton and Rogers](https://doi.org/10.1016/0012-365X(92)90344-F). The quantum of novelty assessed here is the explicit threshold-two spectrum, the particular arithmetic progressions and their density, not multiplication in isolation. Older Laufer, [Regular perfect systems of difference sets of size 4](https://doi.org/10.1016/S0304-0208(08)73504-7), is relevant; a complete text comparison was not established, so absolute priority is not claimed.

## Consequences

Wang–Chang, [Discrete Mathematics 310 (2010), Theorem 2.10](https://doi.org/10.1016/j.disc.2010.03.017), as quoted by Liu et al. immediately before Theorem 6.2, supplies centered additive sequences of three permutations for odd q=5,…,201 except 9 and 11. These give homogeneous three-row perfect difference matrices by Liu et al., Proposition 6.2. Append the constant central row to get four rows. In detail the three rows can be taken as differences of cumulative sums from the additive sequence; the fourth constant centered row has all three differences against permutations equal to the centered interval. We also give literal independent matrix certificates for q=15,25,27,33.

- c=1: Liu et al. Theorem 1.3 gives S(t,1) for t=1 or t≥4. Set q=12k+3, k=5,…,16. This supplies twelve classes m≡k mod q for m≥k+4q, and the isolated t=1 witnesses.
- c=3: Liu et al. Theorem 1.6 gives S(t,3) for every t≥5. Set (k,q)=(6,15),(11,27),(16,39),(21,51). This supplies four classes m≡k mod q for m≥k+5q. For example, every m≡6 mod 15 with m≥81 is covered.
- c=2: with any certified seed k and eligible q=4k+1, the transfer gives 4m'+1=(4k+1)(4m+1). This supplies a further multiplicative closure. It is not counted in the density below.

Inclusion–exclusion with integer CRT gives the density of those sixteen progressions as 143762137768163 / 668566074279411 = 0.2150305606265… . Removing finitely many starting terms from each class does not affect that density. As a secondary check, the first two Bonferroni terms alone give 0.2125795556698…, already above 21%. The literal verifier reconstructs 56 full composed systems and checks all 120,552 resulting positive differences. We make no universality or nonexistence claim outside the finite spectrum.