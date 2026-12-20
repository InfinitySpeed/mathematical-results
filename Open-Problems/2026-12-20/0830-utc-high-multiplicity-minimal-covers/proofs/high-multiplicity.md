# The high-multiplicity half of the minimal-cover problem

Let F be a finite k-uniform family with ordinary transversal number at least i+1, and let C consist of its s=(p+i)-subsets meeting every edge at least p times. Assume i≥1 and k/2<p<k, and put d=k−p, v=k+i=s+d and B=binom(v,d). If C is nonempty then the transversal number is exactly i+1, and all its members are minimal p-covers: any (i+1)-subset of a cover meets every edge, whereas deleting any one point of a cover leaves a set with an i-subset disjoint from some edge.

**Theorem 1.** |C|≤B, with equality if and only if F consists of all k-subsets of a v-element set. Thus the constrained parameter in [Bai–Gu–Patkós–Zang, §1](https://arxiv.org/html/2612.27071v1#S1) satisfies

    phi_(i+1)(k,p,i) = binom(k+i,p+i)   (k/2 < p < k).

### Local constraints

If A,D are two covers and J=A∩D, then every edge F meets J at least 2p−k=p−d>0 times, since F has size k. Were |J|<i+p−d, an i-set could be chosen containing enough of J to leave at most p−d−1 points. This i-set must miss some F, a contradiction. Equivalently every two covers have Johnson distance at most d, where the distance is |A\D|.

Fix A∈C. For each U⊆A of size j≤d choose an i-set I in A\U and an edge F disjoint from I. Such an I exists since |A\U|≥i, and the witness exists by the ordinary transversal assumption. Because A meets F at least p times and A\I has exactly p points, A∩F=A\I. For any cover D with A\D=U, the j points of D outside A must **all** lie in F\A, as D lost j points from A∩F. The set F\A has d points. Thus for each fixed U there are at most binom(d,j) possibilities; summing the shells yields

    |C| ≤ sum_{j=0}^d binom(s,j) binom(d,j) = B.

### Equality

Equality saturates every choice of U. For each a∈A write D_a for the d possible new points in covers obtained by deleting a. For any d-set U⊆A there is a unique cover A\U+E_U with |E_U|=d. If a∉U then an outside point x∈D_a must lie in E_U: otherwise A−a+x and A\U+E_U have intersection s−d−1, violating the diameter bound. For any two a,b there is a d-set U avoiding both because s≥d+2. Hence all D_a=E, say, with |E|=d.

For any i-set I⊆A, choose F disjoint from I and a∈A\I. Each of the covers A−a+x (x∈E) forces x∈F, so F=(A\I)∪E. Apply the local witness argument for every U, choosing I disjoint from U, to see that all covers lie in X=A∪E. All s-subsets of X are then covers. If an edge meets X in fewer than k points, deleting d points of X can leave it with fewer than p points, contradictory; thus all edges lie in X. For every i-set I⊂X the only k-subset of X disjoint from I is X\I, so every such edge is present. Conversely this complete family has transversal number i+1 and exactly B covers, as in the source construction.

### Stability and exact second value in a stronger range

**Small-deficit stability.** If the deficit delta=B−|C| is less than min(p,binom(s−2,d)), then all covers are supported on one v-element set. To prove this, fix A and call a good if all d single replacements are present. There are at most delta nongood points. For any pair of good points, some saturated d-deletion U avoids them: there are binom(s−2,d) choices and at most delta nonsaturated. Their sets D_a are therefore all equal. Every i-set of A misses a good point because there are fewer than p nongood points. This lets the equality argument force F=(A\I)∪E for each i-set I. Hence all covers lie in A∪E. In particular any nonextremal family has deficit at least

    min(p, binom(s−2,d), binom(k−1,d)),

since an edge not contained in the common support prevents at least binom(k−1,d) of its s-subsets from being covers. For that last count, first enlarge its intersection with the support to k−1 elements. With this enlarged intersection, every d-set of omitted points lying wholly inside it causes failure, and every smaller intersection can only cause additional failures.

**Theorem 2.** If p≥2d−1 as well as p>d, and i≥max(1,d−1), the largest value strictly below B equals B−binom(k−1,d).

Suppose first that the cover diameter reaches d, with endpoints A,D and J=A∩D. For any i-set I⊆J, an edge missing I must be F_I=(A∪D)\I: meeting both covers forces inclusion of all p−d allowable shared points and both private d-sets. For another cover Q let w count its points outside A∪D and h count the points of J missing from Q. Distances at most d to both A and D give h+w≤d. Meanwhile

    |Q∩F_I| = p + |I\Q| − w.

The smallest possible |I\Q| is max(0,h−(p−d)). If w≥1 the edge requirements therefore give h≥p−d+w, and consequently p≤2d−2w≤2d−2, impossible. Thus all covers lie in X=A∪D. Unless extremal, an edge outside X removes at least binom(k−1,d) choices, as just shown. If instead the diameter is smaller than d, the last shell in the sum is absent and the deficit is at least binom(s,d)≥binom(k−1,d), using i≥d−1.

To attain the value, let F include every k-set of X of size v, plus one new edge A_0∪{z} with A_0 a (k−1)-subset of X and z outside X. The ordinary transversal number remains i+1 (a set of i+1 inside X meeting A_0 suffices; the complete subfamily gives the lower bound). A cover cannot contain z: its intersection with X would have size s−1, so a k-set of the complete subfamily can omit i of those points and meet it only p−1 times. The additional edge excludes exactly the covers whose omitted d-set is contained in A_0, as required.

## Consequences and limits

By [Theorem 1.6 of Bai–Gu–Patkós–Zang](https://arxiv.org/html/2612.27071v1#S5), for fixed k,p,i, ell≥k+p+i+1 and sufficiently large ambient n, the cross-p-intersection maximum with ordinary transversal number at least i+1 on the k-side is

    binom(k+i,k) + sum_{j=p+i}^{k+i} binom(k+i,j) binom(n−k−i,ell−j).

The unique k-family, up to relabelling, is the complete one above, and the ell-side consists of all sets with at least p+i points in its support. Indeed the smallest intersection of an ell-set having j points in X with a k-subset of X is max(0,j−i). This extends the explicit source corollary at transversal number two to arbitrary i+1 in the high-multiplicity regime, with the source's ambient-size assumptions.

The strict inequality p>k/2 cannot simply be replaced by p≥k/2 uniformly in i. The paper's own block construction (§2) at k=2p consists of p+i disjoint pairs, with edges all unions of p pairs. The ordinary transversal number is i+1. Its p-covers of size p+i are exactly the choices of one point from each pair: the pair occupancies have average one, and their smallest p have average strictly less than one unless all occupancies equal one (as p<p+i). Hence this family gives 2^(p+i), greater than binom(2p+i,p+i) for sufficiently large i at fixed p; already k=4,p=2,i=2 gives 16 versus 15. We do not determine the maximum at this boundary. Nor does the theorem settle the general fixed-p asymptotic Conjecture 2.1 as k tends to infinity, or the unrestricted parameter phi(k,p,i).
