# Split graphs: the sharp order of the domination-to-packing ratio

For integer D, let R(D) be the supremum of gamma(G)/rho(G) over nonempty connected split graphs G of maximum degree at most D. Then
$
  \sqrt{2/5}\ \le\ \liminf_{D\to\infty}\frac{R(D)}{\sqrt{D\log D}}
  \ \le\ \limsup_{D\to\infty}\frac{R(D)}{\sqrt{D\log D}}\ \le\ 1 .
$
In particular the order is `Theta(sqrt(D log D))`, even if the lower examples are restricted to diameter two. The constant and the case of all induced-P5-free graphs are not settled.

## 1. Exact translation (standard incidence construction)

Fix a split partition with clique K of size k and independent side I. For nonempty I take one nonempty edge N(u) within K for each u in I; repeated edges are allowed. Write tau and nu for transversal and disjoint-edge matching sizes and f for maximum incidence degree in this family. Then gamma=tau: a nonempty transversal dominates, and every independent-side member of a dominating set can be replaced by one of its neighbors in K without losing domination. Also rho=nu: two vertices of I have distance at least three exactly when their K-neighborhoods are disjoint. A packing containing a clique vertex has size one, because that vertex is within distance two of every vertex. Degree is k-1+f: clique vertices have degree k-1 plus their load and other vertices have degree at most k; f>=1. For I empty the ratio is one.

## 2. Upper bound with all constants

For each integer r>=1, greedily take disjoint edges of size <r until no further such edge is disjoint from their union U. If h edges were taken, their union has at most h(r-1) vertices, and h<=nu. Remaining edges disjoint from U have size at least r. There are at most k f/r of them by incidence counting. Select each clique vertex independently with probability log(f)/r, then add a vertex in each unhit remaining edge. If the probability is at most one, the extra cost is at most k(log(f)+1)/r in expectation, since each remaining edge misses with probability at most 1/f. If the probability exceeds one, taking all k vertices costs less than that bound. Write L=k(1+log f). This proves tau <= nu(r-1)+L/r for every r.

Take r=ceil(sqrt(L)). If h=nu there are no remaining edges; otherwise h<=nu-1 and the extra slot of r vertices pays for all remaining edges, since L/r<=r. Thus tau <= nu ceil(sqrt(L)). Using k<=D and f<=D proves the upper constant one. This argument also applies to an arbitrary hypergraph expressed in terms of ground set size and maximum incidence.

## 3. Lower bound including diameter two

Fix 0<epsilon<1/2. For large integer k, independently sample m=floor(k^(3/2)/(log k)^2) uniformly random r-subsets of a k-element set, where r=ceil(sqrt((5/2) k log k)). Let t=floor((1-epsilon)sqrt((2/5)k log k)). The expected number B of unordered disjoint-edge pairs is at most (m^2/2) exp(-r^2/k)=O(k^(1/2)/(log k)^4), by the without-replacement product bound. Hence B<=k^(1/2+epsilon/4) with probability tending to one by Markov.

For any fixed t-set T its missed-edge probability equals binom(k-t,r)/binom(k,r). The log of the product is -(rt/k)(1+o(1)), since r,t=o(k), so that probability is k^(-1+epsilon+o(1)), uniformly in T. The count of missed edges is binomial with mean k^(1/2+epsilon+o(1)). The probability it is less than half that mean is at most exp(-mean/8) by Chernoff. There are at most k^t choices of T; the union bound tends to zero, since t log k=k^(1/2+o(1)). Consequently every t-set misses strictly more than k^(1/2+epsilon/4) edges, with probability tending to one.

The incidence at any vertex is binomial with mean m r/k=O(k/(log k)^(3/2)). The binomial tail inequality P(X>=z)<=(e E[X]/z)^z at z=ceil(k/sqrt(log k)), followed by a union bound over k vertices, shows that all loads are o(k) with probability tending to one. These three simultaneous properties therefore hold for at least one sample for each sufficiently large k.

Delete one chosen endpoint edge of each of the original B disjoint-edge pairs, deleting a sampled edge at most once. The result is intersecting, and still every t-set misses an edge because at most B were deleted. Duplicates may be dropped without changing the property of being a transversal. The graph from Section 1 has rho=1 and gamma>=t+1 and maximum degree k+o(k). It is connected and has diameter two, since every independent pair shares a clique neighbor and every independent vertex has a clique neighbor; for large k, gamma>1 excludes diameter one. For each fixed eta in (0,1), take k=floor((1-eta)D), so the construction fits every sufficiently large cap D and gives liminf >=(1-epsilon)sqrt((2/5)(1-eta)). Let epsilon,eta tend to zero.

## Literature boundary

The quantitative split-graph statement is a consequence of two adapted hypergraph arguments; this is not a claim of a new general transversal method. In particular see Erfang Shan, [arXiv:2612.20621v1, Theorem 5.5](https://arxiv.org/html/2612.20621v1#S5.SS3) for the adjacent fixed edge-to-vertex density problem and the Alon random-family method it explicitly credits. The proof here uses growing edge-to-vertex ratio, maximum load rather than average load, and removal of disjoint-pair endpoints. Shan's fixed-density construction already yields the same order after adding a separate load control; the coefficient above is a direct refinement of that route, not a claim that the order was inaccessible before. Compare the linear upper estimate for the wider class in [Vidal et al., Theorem 7](https://arxiv.org/html/2612.25776v1#S3). Priority for the split-graph asymptotic/constant has not been established. No claim about the full Gómez–Gutiérrez conjecture.
