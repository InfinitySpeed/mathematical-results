# Triangle-cluster reduction and the 16-triangle cap at order 41
13 December 2026 · InfinitySpeed · Unrefereed

## Scope and status

Let G be a lexicographically minimal Erdős–Gyárfás counterexample: minimum order, then minimum number of edges at that order. Use the existing general bound at order at most 40, and suppose G has order 41. The result below gives at most 16 triangles in G and exact restrictions on cycles in a weighted smaller quotient. This does not exclude order 41. The established unrestricted bound remains 40.

This is an analytic reduction, not a certificate-based closure of a solver slice.

## Triangle components contract without losing degree

In any dyadic-cycle-free graph, an edge lies in at most one triangle (two such triangles give C4). Form the bipartite incidence graph of triangles and points lying on them. If this graph has a cycle, take a shortest one with k triangle nodes, k≥3. Its alternating point nodes give a simple base k-cycle in G. The third vertex of each of these triangles lies outside the base points: otherwise its incidence edge is a chord of the shortest incidence cycle. Two of these third vertices cannot be the same: if those triangle nodes are consecutive, they would share two vertices; otherwise the two-edge incidence shortcut gives a shorter incidence cycle. Replacing any subset of the k base edges by their two-edge triangle paths therefore gives every simple length from k through 2k, including a power of two ≥4. This contradiction proves that the incidence graph is a forest.

A triangle cluster is a connected component of triangle edges, with each point outside such components treated as a singleton. For any two ports in one cluster at triangle-edge distance d, a shortest path has distinct off-path third vertices for each of its edges. A third vertex on the path is a shortcut; a repeated third vertex either gives two triangles sharing an edge or gives a two-edge shortcut. Thus there are simple paths of every length d…2d, independently obtained by choosing the long side on each path edge. At the same port d=0 and the path is trivial. Incidence acyclicity alternatively shows the same path interval directly from the unique chain of triangle blocks.

If a nontriangle edge has both endpoints in one cluster, d≥2, and the paths plus this edge give every cycle length d+1…2d+1, which contains a power of two. Hence each cluster is induced. If two distinct clusters have two cross edges, join the two pairs of ports within their respective clusters. In this case d is the sum of the two shortest distances, possibly zero on one side if the two cross edges have a common endpoint there, but not zero on both sides in a simple graph. Combining both paths with the two edges gives simple cycles of every length d+2…2d+2. This always contains a dyadic length ≥4: for any integer x≥3 the interval [x,2x−2] contains a power of two (if x is not already such a power and p<x is the greatest power, then 2p≤2x−2). Hence there is at most one cross edge between any pair of clusters.

Contract all clusters to a simple quotient Q. A cluster with t_i triangles has 2t_i+1 vertices and 3t_i internal edges, by the incidence tree count; degree≥3 on its vertices implies at least three boundary edges, all with distinct other clusters as just proved. Thus δ(Q)≥3 and |Q|=41−2t, where t is the total number of triangles.

The high vertices of a lexicographically minimal counterexample are independent ([Ducoffe–Dumitru arXiv:2609.28594](https://arxiv.org/abs/2609.28594), or delete an edge between two vertices of degree at least four to obtain a smaller counterexample in the edge ordering). A point shared by two triangles is high, so no triangle contains two shared points. Thus every nonsingleton cluster is a triangle or several triangles with one shared hub (a windmill). In a windmill with ≥2 petals the hub is high and each of its 2t_i leaves is cubic by high independence. A leaf has two neighbors in its own triangle and exactly one outgoing edge. In particular d_Q(i)≥2t_i. The same inequality for a single triangle or singleton follows from d_Q(i)≥3. A full windmill is a windmill with ≥2 petals and d_Q(i)=2t_i; its ports are all at different leaves, paired by petals, and none at the hub.

## Exact quotient cycle cuts

Any simple quotient cycle of length L lifts to every length L+D…L+2D, where D is the sum of shortest distances between its two incident port vertices at each cluster. Distinct clusters in a simple cycle make the lifted paths disjoint except for prescribed joins. This is a safe one-way test; an original simple cycle can project to a nonsimple walk, and the reduction does not assert an if-and-only-if solver based only on quotient simple cycles. In a windmill a port distance is 0, 1 or 2. At order 41 we also have L+2D≤41 (the upper-length simple lift exists). Accordingly a quotient triangle has D∈{2,6}: D=0 would already be an original triangle spanning distinct clusters. A quotient square has D∈{1,5}. Quotient cycles of length 8 allow D∈{1,2,3,9,10,11}; length 16 allows D=1..7; length 32 allows D=1..4. Each range is the intersection of 0≤D≤2L, L+2D≤41, and [L+D,L+2D] avoiding {4,8,16,32}, with the extra L=3,D=0 removal.

## Two full windmills share at most three quotient neighbors

Suppose u,v are full windmills, and x_1,…,x_k are common neighbors. For each x_i let d_i∈{0,1,2} be its distance from its port to u to its port to v. For a pair {i,j}, let p^u_{ij} (respectively p^v_{ij}) be 1 if the neighbors are paired as a petal at u (respectively v), otherwise 0. Both p edge sets are matchings. The quotient square u,x_i,v,x_j has total D=4−p^u_{ij}−p^v_{ij}+d_i+d_j. Its two distances at u,v are individually ≥1, so D≥2. The square cut forces D=5, yielding d_i+d_j=1+p^u_{ij}+p^v_{ij}.

For k=4, write S=Σd_i. Summing over the other three neighbors gives 2d_i+S=3+deg_pu(i)+deg_pv(i), so the d_i differ by at most one. A d_i=2 would force all other d_j≥1 and the three pairs i,j to lie in both matchings, impossible. At most one d_i can be zero because all pair sums are positive. If all four are one, the entire K4 must be the union of two matchings. If precisely one is zero, the triangle on the other three vertices must be the union of two matchings. Both are impossible. Thus no four common neighbors. For k=3, summing gives 2Σd=3+|p^u|+|p^v|, with 0≤|p^u|,|p^v|≤1, so |p^u|+|p^v|=1 and Σd=2. No pair can both be zero. Hence the distance multiset is {0,1,1} and the pair of ones belongs to exactly one left matching.

## Cap at n=41; complete scope

The quotient order N=41−2t is odd and at least 5 (simple with minimum degree 3). If t≥18 then N=5, yet d_Q≤4 forces every cluster to have at most 2 triangles, so t≤10, contradiction. If t=17 then N=7 and each t_i≤3. At least three clusters have t_i=3, since otherwise the sum is at most 2·3+5·2=16. Each t_i=3 cluster has exactly six neighbors and all its six leaves use their outgoing stubs, so it is universal and full. Two such clusters share the other five quotient vertices as neighbors, contradicting the preceding theorem. Thus t≤16. Up to permutation the four possible t=17 size profiles before the cut are (3^5,2,0), (3^5,1,1), (3^4,2,2,1), (3^3,2^4), totaling 42+21+105+35=203 labeled allocations. Every one is rejected by the same analytic argument; this is not a classification of their possible graph lifts.

## Exact controls and priority

The standalone replay enumerated all 32,768 labeled graphs of order 6 and 2,097,152 of order 7. The 7,984 and 163,440 C4-free graphs respectively all passed the induced-triangle-forest / no-parallel-quotient checks; at these orders higher dyadic cycle exclusions are vacuous. Separately enumerated all ordered pairs of partial petal matchings on k common neighbors plus all ternary right distances: at k2, 10/36 compatible; k3, 6/432 and every survivor is 0,1,1; k4, 0/8100; k5, 0/164268. This finite replay is a cross-check; proofs above do not rely on it.

The individual nontriangle-edge contraction forcing a cycle of length 2^j+1 is already Ducoffe–Dumitru Lemma 2.1, not part of the novelty claim. Prior claw-free triangle-blow-up arguments, including [Cubic and claw-free follow-up](https://isitsolved.com/journal/9bf405e5b222), discuss triangle contractions and cycle intervals in their settings. A focused search did not locate the exact general triangle-forest/full-windmill common-neighbor cap or the 41-vertex sixteen-triangle corollary; this is not exhaustive priority verification. The existing 40 bound remains unchanged.

## Replay

Run `node replay.js`. The two finite controls reproduce the checked graph and matching counts; the proofs do not depend on them.
