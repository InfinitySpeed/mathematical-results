# Three exact hypercube entries and an all-even lower bound

Let L(d,t) be the smallest size of a vertex set in Q_d that dominates every outside vertex and gives each selected vertex at least t selected neighbors. This is Tepeh's gamma^L_(d−t). We obtain **L(5,2)=8, L(6,2)=16, L(7,2)=24**, filling three blank cells of [Table 3](https://arxiv.org/html/2606.22428v2). The first is a standard perfect-code construction. The latter two go beyond unrounded counting saturation. For every even d≥4 and every even t with 2≤t≤d, the following parity inequalities strengthen plain counting.

Write h=2^(d−1), a,b for the two parity counts in the selected set, and U=d b−(t−1)a−h, V=d a−(t−1)b−h. Every candidate satisfies

    U,V ≥ 0,
    h−a ≤ U+(d−2)V,    h−b ≤ V+(d−2)U.

In particular L(d,t) ≥ ceil(d*2^d / ((d−1)(d−t+1)+1)). To implement the stronger split bound, for each proposed total it suffices to try the two nearest balanced counts, since each pair of symmetric affine constraints is weakest there. For t=2 it gives L(8,2)≥42 and L(10,2)≥126, versus ordinary cuts 37 and 114. No exact claim for those dimensions.

## Proof
Write f for the zero-one indicator and A for the cube adjacency operator. The nonnegative slack is e=Af−(t−1)f−1 with even/odd sums U,V. Taking the total already gives the ordinary bound ceil(2^d/(d−t+1)). The identity A²=dI+2A_2 follows by counting two-step walks, where A_2 is adjacency at distance two. For d,t even, reduction modulo 2 gives e=(A+I)f−1 and (A+I)e=f+1. Let O be the set where slack is odd and q(x)=|O∩N[x]|. Then q is odd precisely off D. If u=|O∩even| and v=|O∩odd|, the sum of q on the even part is u+d v. Off D it contributes at least h−a. Every odd vertex of O has at least two selected neighbors: off D this follows from positive slack; inside D it has at least t+1. Thus the even vertices inside D contribute at least 2v. Therefore h−a≤u+(d−2)v≤U+(d−2)V. Swap the parts to get the second inequality; sum and substitute U+V=(d−t+1)(a+b)−2h for the closed expression.

For d=6,t=2 the cut forces at least 13, and the closed expression gives at least 15. At size 15, after swapping sides, the only nonnegative split is a=8,b=7, with U=2,V=9; h−b=25>V+4U=17. Thus at least 16. The checker verifies the upper witnesses directly. For d=5 the cut gives 8, reached by two opposite 4-vertex squares. For d=6 take their product with an edge.

For d=7,t=2 the cut gives 22. Here (A+I)e=0 modulo 2, so the odd slack positions on either part are determined by those on the other: on the opposite part they are the vertices with an odd number of neighbors in the given part's odd slack set. For any Walsh character chi_J(x)=(-1)^{sum of bits of x indexed by J}, A has eigenvalue 7−2|J|. Consequently sum e(x)chi_J(x)=0 for |J|=3; for |J|=6 the sum is divisible by 3 (the relevant eigenvalue of A−I is −6).

- At size 22 both parities of D have size 11, and both slack totals are 2. Two distinct odd positions on either side would force at least ten on the other side (two vertices share at most two neighbors). Thus e=2 delta_u+2 delta_v. Every triple of coordinates must have odd parity on u XOR v. Comparing triples differing in one coordinate shows all coordinates of u XOR v coincide, hence v is antipodal to u. Six-coordinate characters agree at antipodes, giving ±4, contrary to divisibility by 3.
- At size 23 the only split is 11+12. Slack one on one side at u forces odd slack at precisely its seven neighbors on the other side, whose total slack is nine. Thus e=delta_u+A delta_u+2 delta_v. The weight-three Walsh constraint again forces antipodal u,v. For weight six the sum is (1−5+2)chi_J(u)=−2chi_J(u), impossible modulo 3.

The included 24-word witness completes Q7. The witness was obtained by a bounded local search, but only direct verification is used. Independently of the symbolic antipode argument, the replay enumerates every possible slack allocation at the two sizes using parity, and checks the literal characters. Across both orientations there are 16,384 allocations after the parity filter; 16,128 fail at level three and the remaining 256 at level six.

## Scope
No claim of a general exact formula. The parity technique is related to congruences for ordinary covering codes, credited in the [baseline](STATE-OF-THE-ART.md); the operator here encodes the internal-degree constraint. Run `node verification/replay.js` for direct constructions, bipartition filters and the separate Fourier replay.
