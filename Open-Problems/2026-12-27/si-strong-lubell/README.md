# Exact Lubell bound for induced (2+1)-free families

## Scope and prior work

Yuan Si, *Lubell Bounds and the Poset Ramsey Number of $(A\subsetneq B)\parallel C$*, [arXiv:2612.37543v1](https://arxiv.org/html/2612.37543v1), Conjecture 1.5. Theorem 1.7 proves the weaker $1+1/(n+2)$ bound; Lemma 3.1 supplies the ordered antichain decomposition. The exact rank-weight formula, sharp bound with equality cases, and subspace-lattice theorem below establish the stated strong conjecture. Appendix A of Si already verifies the low-dimensional cases and is not claimed here as new.

## Theorems
A. Let F be a family of nonempty proper subsets of [n] containing no induced three-point poset 2+1 (a comparable pair A⊊B and a third C incomparable to both). For n≥4, exactly
 λ_n(F)=Σ_{X∈F}1/binom(n,|X|) ≤ 1+1/binom(n,2).
Equality holds precisely for families
 F_A = {{x}: x∈A} ∪ {A} ∪ {[n]∖{y}: y∉A},
with |A|=2 or n−2. In particular n4 has 6 distinct extremal families, n≥5 has 2·binom(n,2). All pairs between different displayed blocks comparable, and within each block incomparable, so legal. Their weight |A|/n+1/binom(n,|A|)+(n−|A|)/n is the bound. For n0,1 max0 (empty); n2 max1 (full singleton layer); n3 max1 with eight extremizers: the two full proper levels and the six families from the same split formula with |A|=1 or2 (duplicates within formula interpreted as set union). Note: for |A|=1 or n−1 the split notation includes A already among one extremal block, so weight formula above only for 2≤|A|≤n−2; For n=3, each of the eight extremal families contains exactly three distinct subsets of [3].

B. More generally, for any nonnegative rank weights w_j, j=1..n−1, exact max Σ_X w_|X| over these legal families is
 max_{0=a_0<a_1<...<a_s=n} [Σ_{i=1}^{s−1}w_(a_i)+Σ_{i=1}^s max_{1≤k<a_i−a_(i−1)} binom(a_i−a_(i−1),k) w_(a_(i−1)+k)] .
Empty maximum interpreted as zero. Dynamic programming in O(n³) arithmetic operations. Every partition maximum attained by selecting singleton boundary sets of a fixed maximal chain, and a complete relative rank layer in every interval with positive maximum. This simultaneously applies to all rank-weight objectives, e.g. cardinality or nonuniform weights.

C. Finite field analogue: for the subspace lattice of F_q^n, q≥2 a prime power, n≥2, any family of nonzero proper subspaces without induced 2+1 has Gaussian Lubell mass Σ_U 1/[n choose dim U]_q ≤1, with equality only on a complete proper rank layer. Thus the natural finite-field analogue is exactly 1 (no positive excess), rather than Boolean 1+1/binom(n,2). The weighted optimization formula B holds verbatim with Gaussian binomial coefficients. This covers all q and dimensions, not just finite tests.

## Proof of span compression (A, B, C)
In the incomparability graph of F, an induced path of two edges is precisely a forbidden 2+1. Hence every connected component is a clique: if not, take a shortest graph path between two nonadjacent vertices and its first three vertices induce the forbidden path. The components are antichains. Every pair of elements from different components is comparable, and direction is consistent: if A,A' in one component are different/incomparable, and B from another is comparable to both, then A<B<A' or A'<B<A would contradict incomparability. Apply symmetrically to the other component; singleton cases immediate. Thus the components are strictly totally ordered, with every member of an earlier component below every member of a later one (ordinal sum). This also follows by iterating the maximal-element lemma of Si.

For each nonsingleton component B take meet I=intersection of its members and join U=union (or subspace sum), ranks a,b. Then a<b, d=b−a≥2; every member is strictly between I,U (if endpoint belonged, comparable with all others) and forms an antichain in the interval, isomorphic to Boolean lattice B_d (or subspace lattice of U/I). All component spans are ordered: U of an earlier component contained in I of a later one, by consistency of comparabilities. Singleton components contribute distinct boundary ranks; cannot lie inside another span. Gather all span endpoint ranks, singleton ranks and 0,n, sort as 0=a_0<...<a_s=n. Every nonsingleton span has consecutive boundary ranks (no other component can have endpoints strictly inside). If there are empty gaps refine them into unit intervals if desired. All proper boundary points from this partition can coexist with full chosen layers within spans because choose one maximal chain through the nested component meets/joins and gap boundary ranks. Actual boundary singleton contributions at most Σ w_i at boundary ranks since weights nonnegative. Every nontrivial antichain interior to an interval [a,b] has weight at most M(a,b)=max_{1≤k<d} N(d,k) w_(a+k), by local LYM: sum of 1/N(d,k) over antichain members ≤1, where N(d,k)=binom(d,k) or Gaussian counterpart. The quotient subspace lattice local LYM follows by uniformly random complete flag (every k-subspace equally likely by GL_d transitivity), and Boolean case by uniformly random maximal chain. A unit interval has no interior, M=0.

Conversely, for any partition of rank sequence, fix a full chain, take all proper boundary elements and a complete interior layer maximizing M in each interval. Distinct blocks strictly ordered, so no induced 2+1; the family attains the partition value. If M=0 take no interior elements. This proves exact formula B and Gaussian variant. DP value at b from best prior boundary a is DP[a]+M(a,b)+1_{b<n}w_b, initialized DP[0]=0. Precompute counts and M in O(n³) arithmetic operations.

## Sharp Boolean estimate
Set w_j=1/binom(n,j) for proper ranks. If n≤3 directly from partitions: n0,1 no members; n2 single full rank gives1; n3 one interval gives1 attained by either full level, two intervals split at1 or2 give 1/3+2/3=1, three unit intervals give2/3. Equality of a relative LYM bound with unique maximizing k gives entire relative layer; the eight n3 families follow.

For n≥4, an exterior interval [0,d] (d<n,d≥2) satisfies M(0,d)=d/n: ratio binom(d,k)/binom(n,k) is strictly decreasing with k≥1 when d<n, so maximum k=1; reversed case [n−d,n] maximum k=d−1 by complement. A unit exterior interval has M=0. Partition consisting only of [0,n] has M=1.

For internal interval 1≤a<b≤n−1 with d=b−a≥2 and n≥5, prove M(a,b)≤d/(2n). By reflecting all ranks we may take k≤d/2. Then a+k lies between k+1 and n−k−1, since a≥1 and n−b≥1 and d−k≥k; binomial symmetry and unimodality give binom(n,a+k)≥binom(n,k+1). For d≥3, n≥d+2,
 binom(d,k)/binom(n,k+1)
 = (k+1)/n * binom(d,k)/binom(n−1,k)
 ≤ (k+1)(d+1−k)/(n(d+1)) ≤ d/(2n).
The last inequality for d3 is k=1 equality; for d≥4, (k+1)(d+1−k)≤(d+2)^2/4≤d(d+1)/2. For d2,k1 ratio ≤2/binom(n,2)=4/(n(n−1))≤1/n since n≥5. Thus for every internal interval,
 M(a,b)+(w_a+w_b)/2 < d/n.
For d≥3 use bound d/(2n)+1/n<d/n; for d=2 w_a,w_b cannot both be1/n (only ranks 1,n−1 attain that and these differ by ≥3), so strict; for d1 M=0, w_a,w_b again cannot both equal 1/n, so strict.

Allocate each boundary weight equally to the adjacent two intervals. If at least three intervals, the first exterior interval has a proper ending rank ≤n−2; if length≥2 that ending rank≥2 and so w≤w_2. Its contribution M+w/2≤d/n+w_2/2; if length1 contribution 1/(2n)≤d/n. Likewise the last interval. All internal contributions strictly less than lengths/n. Therefore total strictly <1+w_2. For n4 the sole exceptional internal interval a1,b3,d2 forces partition 0,1,3,4; total M(1,3)+w1+w3=2/6+1/2=5/6. Other internal intervals are units with strict inequality. Thus the ≥3 case cannot maximize at n4 either.

For exactly two intervals with split r, if r=1 or n−1, the unit interval contributes0, other (n−1)/n, boundary1/n, total≤1. For 2≤r≤n−2, by the exterior formula total≤1+w_r≤1+w_2, equality in last comparison iff r=2 or n−2. Equality first comparison forces both complete relative layers at their unique maximizing k, and the boundary singleton itself. Hence exactly F_A above. One interval has≤1, completing A including classification. This is a full all-n proof, not reliance on numerical cases.

## Gaussian estimate
Let Q_j=[j]_q=(q^j−1)/(q−1), Q_n=[n choose1]_q. Use Gaussian symmetry and unimodality (from successive coefficient ratios). For any interval dimension d≥2 and 1≤k<d, reflect ranks so k≤d/2. Since a+k∈[k,n−k], Gaussian denominator [n choose a+k]_q≥[n choose k]_q. Ratio
 [d choose k]_q/[n choose k]_q = Π_{i=0}^{k−1}(q^(d−i)−1)/(q^(n−i)−1) ≤ Q_d/Q_n.
Thus M(a,b)≤Q_d/Q_n, including unit M0≤Q_1/Q_n. Every proper boundary weight≤1/Q_n. For any positive integers a,b, Q_(a+b)=Q_a+q^a Q_b≥Q_a+Q_b+1, strict unless q2,a=b=1. Iteration over s positive interval lengths gives Q_n≥Σ_i Q_(d_i)+s−1. By formula B, λ≤1. When s≥2,n≥3, at least one summation step combines to total≥3, strict; for n2 unit intervals strict in local bound, and proper non-antichain impossible. Therefore equality requires one interval [0,n] and an antichain attaining global Gaussian LYM. Equality only full layer: in the consecutive-rank inclusion bipartite graph, both sides regular and graph connected (any two adjacent-dimensional k-subspaces in Grassmann exchange have dim(k−1) intersection and shared (k+1)-span; all k-subspaces connected by such exchanges). For a nonempty proper subset of k-layer, its upper shadow has strictly larger normalized size than it, by biregularity plus connectedness; otherwise all edges incident to shadow would come from subset, representing separate connected component. For any mixed-rank antichain push its lowest-rank members to upper shadow: still antichain because any containment would imply old member comparable to higher member. This strictly increases Lubell mass, incompatible with equality1. So equality antichain is single-rank and contains full rank. (Endpoint ranks excluded; n2 trivial.)



These are mathematical proofs, not formal Lean certification. Priority is not guaranteed; no claim is made about results outside the stated hypotheses.


## Reproducibility

Run `node verify.js` with Node.js. The accompanying `verification.log` records a successful independent replay. The finite exact checks supplement the general proofs; they are not a substitute for them.
