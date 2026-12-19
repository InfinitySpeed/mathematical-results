# Mediation just below a projective-plane order

Let μ(n) be the mediation number; equivalently, minimize the largest block size minus one in an n-point, n-block pair cover with distinct representatives. Set N=q²+q+1. These results concern the lower side of N and the square-excess boundary, not the global additive-constant conjecture.

## 1. Simultaneous deletion theorem

For every finite projective plane of order q≥2 and positive t≤q+1,
    
    μ(N−t) ≤ q + ceil(t floor(q/2)/q).

In particular, two points can always be removed at additive cost at most one. For t=1 the bound was already proved by Yang. No assertion is made that the inequality is sharp for a fixed order.

**Proof.** The point-line graph is regular, so Hall gives a bijection assigning each line a point on it. Fix a point O, choose any t lines through O including the one represented by O, and delete those lines and their representatives. All remaining lines keep their distinct representatives. A pair is missing only when its original line was deleted. After O is removed, the residual point sets of deleted lines are disjoint: one has q points, the others q−1. Orient each associated missing clique by a cyclic balanced tournament, with maximum outdegree at most floor(q/2). The rule of taking forward distances less than half the cyclic order and an arbitrary orientation for opposite pairs attains the claimed bound.

Each oriented missing pair (x,y) asks to add y to one surviving line through x. There are exactly q eligible lines, since x is on exactly one deleted line. Give each surviving line c=ceil(t floor(q/2)/q) slots. A surviving line meets the disjoint residual point sets in at most t points, so is eligible for at most t floor(q/2) demands. For any set of D demands, count their qD incidences with lines: it sees at least qD/(t floor(q/2)) distinct lines, with at least D slots in total. Hall supplies an injective assignment to slots. For each demand its selected line contains x but not y (the unique line containing both was deleted). Consequently the augmented lines cover all pairs with size at most q+1+c; their original representatives are unchanged. This works without coordinates. □

For comparison, if q is a prime at least 7 and p is the preceding prime, the upper bound obtained from Gutin et al.'s Theorem 5.1 using p at n=N−2 cannot be less than q+2: writing q=p+d with d≥2 gives n−(p²+p+1)=2pd+d²+d−2≥(2d−1)(p+1)+1; the ceil in that theorem is at least 2d. The same calculation applies to a smaller available order p≤q−2. This only compares their specific extension theorem, not all witnesses or a catalogue of best numerical records.

## 2. A limitation of augmentation, even with multi-point repairs

For t=3 and q≥21, the preceding pencil deletion with a matched center **cannot** attain μ≤q+1 by only enlarging the surviving blocks, regardless of how new points are assigned to them. It does not exclude other constructions.

**Proof.** For a surviving line L let d_L count removed points it originally contained. It can gain at most d_L+1 points under the proposed q+2 cap. Every missing pair lies in exactly one of the disjoint residual sets. Before augmentation, L contains at most one surviving point from each such set. The number of missing pairs covered after augmenting L is at most binom(d_L+2,2), optimistically placing all added points into one set and also counting every new-new pair. Now the sum of d_L is (q−2)+2q=3q−2, and the sum of binom(d_L,2) is at most 3. Thus the repair can cover at most (N−3)+2(3q−2)+3=q²+7q−3 missing pairs. The actual count is binom(q,2)+2 binom(q−1,2)=(3q−4)(q−1)/2, which is larger when q≥21. □

## 3. Exact characterization one below N

For q≥2, put m=q(q+1)/2. Then μ(2m)=q iff there is a normally regular digraph with parameters (m,q−1,0,2) whose adjacency matrix S can be signed to a weighing matrix W (nonzero entries ±1, same support, WWᵀ=(q−1)I). The question for arbitrary q does not reduce to the unsigned digraph alone. For any fixed S, the signing condition is an exact system of linear equations over F₂: the sum of the four signs' bits in each two-row/two-common-column rectangle must be 1. There are no constraints from row pairs with no shared columns.

**Proof.** At μ(2m)=q, Yang Prop. 2.4 and degree counting give a square binary A of row and column sums q+1 with AAᵀ=qI+J+P, where P is the permutation of the double-covered matching. The matrix AAᵀ is positive definite, so A is nonsingular. Put Q=AᵀA−qI−J. Since AJ=JA, PA=AQ; thus Q²=I. Q is symmetric integral with zero diagonal and row sums 1, so each row has a single +1. It too represents a matching. Order row and column pairs accordingly. Intertwining says every 2×2 block is [[a,b],[b,a]]. In the sum and difference channels of the two-element pairs define B=(a+b) and W=(a−b). The Gram identities are BBᵀ=(q+1)I+2J and WWᵀ=(q−1)I. In each row and column the entry 2 of B occurs once: it records the matched point-pair appearing in two blocks (the column statement follows from the dual Gram or matching). Relabel columns so these entries lie on the diagonal. Then B=2I+S, W=0 on the diagonal and W has support S. Expansion gives SSᵀ=(q−3)I+2J−2(S+Sᵀ). The off-diagonal entries force no digons and exactly 0 or 2 shared outneighbors. Orthogonality in the difference channel is exactly opposite products across the two common columns, the asserted linear system.

Conversely, construct each binary block with a=(B+W)/2 and b=(B−W)/2. In the two channels the two Gram identities give AAᵀ=qI+J+P, so this is a pair cover, and both degrees equal q+1 (the NRD is regular on both sides; alternatively its positive B Gram and constant row sum force constant column sum). Hall provides representatives, and the counting lower bound gives equality. □

This uses [Jørgensen's NRD definition and normality](https://arxiv.org/abs/1410.8424) and Yang's existing covering equivalence. In particular [Al-Azemi Table 5](https://www.ijpam.eu/contents/2012-78-3/8/8.pdf) reports two unsigned supports for q=8; their signability is not decided here. The exact containment of supports plus signs is the reduction, not a claim that the already-known determinants or small covers are new.

## Computational replay

`node verify.js`. Generated 141 explicit repaired families, checking 969,231 unordered pairs and 34,461 repair demands, plus 99 one-extra experiments (45 positive). The slack model found q=7 constructions for t=3,4 in each of three templates; no optimality claim. Literal independent pair checks on cyclic small positive controls; exhaustive normalized one-block cyclic tests at n=29,41 (98,280 and 3,838,380 sets), not general nonexistence and not priority claims. Independently computed both signed-channel Gram matrices for explicit q=2,3 covers. Formula inequalities checked at q=3…80, in addition to the proof.
