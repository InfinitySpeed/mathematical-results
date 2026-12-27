# Sharp joint asymptotics for total k-clique isolation at high connectivity

Wei Xiao and Gang Zhang, [On graphs with maximum total k-clique isolation number, Problem 4.2](https://arxiv.org/html/2612.41321v1), explicitly ask sharp upper bounds for ell-connected and ell-edge-connected graphs, k,ell≥2. Their baseline is 2n/(k+2) for connected graphs for k≥3 (Cao–An–Wu, 2025); their equality classification shows strict inequality for ell≥2 and n>k+2 but does not supply a new uniform asymptotic factor. For k=2 the Boyer–Goddard–Henning bound n/2 except C7 is known.

Let A_v(k,ell) be the supremum of iota_t(G,k)/|V(G)| over finite simple ell-vertex-connected graphs of order >k+2, and A_e(k,ell) the analogous edge-connected supremum. Both allow k,ell varying integers ≥2. Then:
* as D=ell/k→∞, both A_v and A_e are asymptotic to ln(D)/ell, with the more precise sandwich
  ln D−2 ln ln D−3−o(1) ≤ ell A_v ≤ ell A_e ≤ ln(2D)+1+ln(2D)/(2D).
* as k/ell→∞, both A_v and A_e are asymptotic to 2/k. In fact A_v≥2/(k+2ell), A_e≥2/(k+ell+1) if k≥ell−1, while A_e≤2/(k+2) for k≥3.
The low-connectivity ratio follows from the prior Infinilux construction and known connected upper bound; the contribution here is the high-connectivity leading constant and explicit errors. These establish the sharp joint leading asymptotics in the two extreme ratio regimes; the intermediate ratio and exact finite-n problem remain open generally.

## Universal alteration upper bound
For any graph G of minimum degree delta≥1, let S be a random subset selecting each vertex independently with probability p∈[0,1]. Let I be the selected vertices with no neighbor in S; add a neighbor of each vertex of I to obtain S' inducing no isolated vertex (any added neighbor has its original selected neighbor). Then while G−N[S'] contains a K_k, choose two adjacent vertices of that clique, add them to S', and continue. Each step removes at least k previously undominated vertices, so the total number added is at most (2/k)|V\N[S]|. All added pairs preserve the total condition. Expectations give the exact general upper bound
 iota_t(G,k) ≤ n[p+p(1−p)^delta+(2/k)(1−p)^(delta+1)].
This same bound was proved in the earlier [Infinilux note](https://github.com/Infinilux/xiaoti-kuangzuo/blob/3fb7b83a180a9c3804807e46eb9ae26fb5dadb97/adjacent-math/total-clique-isolation/paper/ConnectivityBounds.md). It is a standard probabilistic alteration idea specialized to k-clique residuals; no claim of novelty for the probabilistic method or total-domination bounds themselves.
For minimum degree delta≥ell substitute p=ln(2D)/ell (valid for D large). Since (1−p)^ell≤exp(−p ell)=1/(2D), this yields the displayed high-D upper bound. For all parameters take infimum over p, and also the known connected-graph 2n/(k+2) bound (k≥3).

## Exact lexicographic transfer

For k=2 this is [Tayab–Jamil–Aniversario, Corollary 5](https://www.ejpam.com/ejpam/article/download/6849/2571).
For any base graph F without isolated vertices and k≥2, let G=F[K_k]. Each base vertex is replaced by a clique of k vertices; join two fibers completely if their base vertices are adjacent. Then
  iota_t(G,k)=gamma_t(G)=gamma_t(F).
Indeed, if D projects to S⊂V(F), any base vertex not dominated by S has its entire fiber surviving as K_k, so S must dominate F. Conversely a dominating S leaves no surviving vertex in G if every fiber in S has a selected vertex. If a selected base vertex is isolated in F[S], at least two vertices in its fiber must be selected to satisfy totality; thus |D|≥|S|+#isolates(F[S]). Add one base neighbor for each isolate, obtaining a total dominating set of F of size≤|D|. Conversely a total dominating set of F lifts by choosing exactly one vertex per selected fiber. This proves all equalities. (Total domination of lexicographic products is known; the isolation equality follows from the whole-fiber clique obstruction.)
If F is r-vertex-connected, then G is kr-vertex-connected: deleting fewer than kr vertices empties strictly fewer than r fibers, and the remaining base graph induced by nonempty fibers is connected, as are each fiber and all adjacent-fiber complete joins. This gives the required lower bound on connectivity even when base F is complete. Edge-connectivity is at least vertex-connectivity.

## High-D lower bound by explicit probabilistic existence
Let D=ell/k→∞, N=ceil(D²), L=ln D, Δ=D+10 sqrt(DL), p=Δ/(N−1). Let F be the independent-edge random graph G(N,p). All estimates below hold uniformly as D→∞.

With probability tending to 1, min degree exceeds D+4 sqrt(DL). A degree is binomial of mean Δ; the Chernoff lower-tail bound and union bound over N=O(D²) give probability ≤N exp(−36DL/(2Δ))=o(1).
We show κ(F)≥ceil D with probability 1−o(1). If deleting X of size <ceil D disconnects, choose a smallest surviving component A, a≤(N−|X|)/2. Under the degree event, necessarily a≥4 sqrt(DL), otherwise degrees of vertices in A are ≤|X|+a−1<D+4 sqrt(DL). For any fixed X,A the probability of no edges to the remaining B is ≤exp(−p a|B|)≤exp(−Δ a/3) for large D. There are at most (ceil D+1)N^(ceil D) choices of X, and at most N^a choices of A. Summing over a≥4 sqrt(DL) gives o(1), since aΔ/3 dominates both a ln N and O(D ln D). Thus the asserted connectivity follows.

Set h=floor((ln Δ−2 ln ln Δ−3)/p), positive for sufficiently large D. For a fixed h-subset T to dominate F, every outside vertex must have an edge to T. These independent conditions have probability (1−(1−p)^h)^(N−h)≤exp(−(N−h)(1−p)^h). Since p→0 and p²h=o(1), we have (1−p)^h≥(e³/2)(ln Δ)^2/Δ for large D. Meanwhile log binom(N,h)≤h ln(eN/h)≤(1+o(1))N(ln Δ)^2/Δ. The union bound gives probability o(1) that an h-subset dominates F, because e³/2>1 and N−h∼N. A smaller dominating set could be enlarged to one of size h, so gamma(F)>h. Both degree/connectivity and domination events hold simultaneously with positive probability. Choose such an F, set G=F[K_k], n=kN. Then G is ell-connected and iota_t(G,k)≥gamma(F)>h. Consequently
 ell iota_t(G,k)/n > D h/N
 = (D/Δ)(1−1/N)(ln Δ−2 ln ln Δ−3)+O(D/N)
 = ln D−2 ln ln D−3−o(1).
Here Δ/D−1=O(sqrt(ln D/D)), which times ln D tends to zero. This proves the stated lower bound uniformly also for varying k.

## Large-k lower bound
Use q≥ell+1 groups. For vertex-connectivity, let the core K_(ell q) be partitioned into q private ell-sets C_i. Each group has a private clique U_i of order k+ell, partitioned into Q_i of size k and S_i of size ell. Attach matching edges between S_i and C_i, no other cross-group edges. Deleting fewer than ell vertices leaves the core and every group nonempty and connected, and some matching edge survives for every group; deleting S_i disconnects Q_i. The graph is exactly ell-connected. Since N[Q_i]=U_i, a total k-isolating set intersects U_i; each selected vertex of U_i has all neighbors in U_i∪C_i, so ≥2 selected vertices per disjoint private U_i∪C_i. Equality via one matched pair in each group, which dominates all vertices. Ratio exactly 2/(k+2ell).

For edge-connectivity, if k≥ell−1 take U_i of size k+ell with S_i size ell and Q_i size k, core K_q with private vertex c_i attached to every S_i vertex. Removing fewer than ell edges keeps each clique connected (minimum clique order≥ell+1) and some attachment survives; deleting the ell attachment edges to one group disconnects it, so edge-connectivity exactly ell. Same proof gives ratio 2/(k+ell+1), in fact this construction works for all k≥2. Combining with known 2/(k+2) upper proves the sharp large-k regime. These are concrete sharp leading results, not a complete answer for finite parameters.

## Explicit high-ratio bounds (no asymptotic qualifiers needed for D≥10^6)
With the same N,Δ,p,h, the elementary inequalities below make the preceding argument quantitative. Let L=ln D and D≥10^6. Then Δ≤1.04D, p≤1.041/D, ln N≤3L, ln Δ≤L+0.04. These follow at D=10^6 from ln(10^6)<14 and persist since (ln D)/D decreases. The degree-event failure probability is ≤2D^(-15)<1/4, by Δ≤1.04D in the stated Chernoff exponent.

For cuts, at most (D+2)N^(D+1) choices of X have log count ≤3DL (using ln N=2L+O(D^(-2))). For a≥4 sqrt(DL), the bound p|B|≥D/3 and ln N≤3L≤D/12 give exponent ≤−Da/4 before choosing X. The resulting geometric sum is at most exp(3DL−D sqrt(DL))/(1−exp(−D/4))<1/4, since sqrt(DL)≥4L. Small components excluded by degree event. The domination failure probability is also <1/4: h p²/(1−p) ≤(L+0.04)1.041/(D−1.041)<0.001, hence (1−p)^h≥(e³/2)(ln Δ)^2/Δ, while h≤N ln Δ/Δ and N−h≥0.99N. The function x↦x ln(eN/x) increases on [0,N], giving log binom(N,h)≤(N/Δ)ln² Δ as 1−ln ln Δ≤0. Thus expected number of dominating h-subsets ≤exp(−[(0.99e³/2)−1]N ln² Δ/Δ)<1/4. A graph satisfying all requirements exists by union bound.

Let f(L)=L−2ln L−3>0. Its monotonicity for L>2 gives
 D h/N≥ (D/Δ)(1−1/N)f(L)−D/N
 ≥ f(L)−10 L^(3/2)/sqrt(D)−(L+D)/N.
The last two terms sum to less than 1 at D=10^6 (L<14) and remain so for larger D by monotonicity. It follows that for every integer k,ell with ell/k=D≥10^6, the explicit bound
  ln D−2ln ln D−4 ≤ ell A_v(k,ell) ≤ ell A_e(k,ell) ≤ ln(2D)+1+ln(2D)/(2D)
holds. The threshold 10^6 is deliberately conservative, not optimized.

The alteration bound is constructive for fixed k. With rational p, derandomize the objective |S|+|I|+(2/k)|V\N[S]| by conditional expectations: each term is a vertex indicator involving its own independent bit and adjacent bits, so the conditional expectation is computable by products of remaining Bernoulli probabilities. Fix each bit to the outcome of no larger conditional expectation, then carry out the neighbor additions and greedily search for K_k (enumeration polynomial for fixed k). This produces a total k-clique isolating set within the same bound, up to integer rounding. The literal lex_check.js independently checks 86 product instances and 95,076 initial-set alteration cases across all 771 connected labeled graphs of order 2–5.
