# Doubling the nonconvergence gap for Lu–Pan–Zhang's 111-vertex graph

The original conjecture was already disproved in [Lu–Pan–Zhang, A counterexample to Tuza's saturation conjecture](https://arxiv.org/html/2612.41430v1), Dec 24, 2026. This is a quantitative strengthening for their exact graph, not a new disproof. We use their graph H and structural lemmas, crediting their construction and all original ingredients.

## Statement
Let H be their 111-vertex forbidden graph: A,B,C,D,S induce cliques of orders 28,28,23,22,10 respectively; X⊂A,Y⊂B have size 3 and a∈X,b∈Y. Partition S=U∪V∪{z}, sizes 5,4,1. Add ab, all S–X and S–Y edges, all U–C and V–D edges, no others. Write J_m=K_10 join m K_28.

For every H-saturated graph G on n vertices not isomorphic to a J_m,
  e(G) ≥ (47/2+1/29)n − O(n^(2/3)).
In particular liminf sat(n,H)/n=47/2 as in the source, and limsup≥47/2+1/29, twice the source's gap lower bound 1/58. On the source's alternative tight type II the gap is actually ≥3/58−o(1). This does not determine the exact limsup or smallest possible counterexample graph.

## Notation and existing lemmas
Choose minimum-degree u, d=deg(u), W=N[u], R=V(G)\W. If d≥48 then 2e≥48n and there is nothing to prove. Otherwise |W|≤48. For v∈R put b_v=|N(v)∩W|, c_v=deg(v)+b_v=deg_R(v)+2b_v, and e_v=c_v−47, E=Σ_R e_v. As in source Lemmas 3.1–3.2, b_v≥10 and e_v≥0, and 2e(G)≥47|R|+E. A tight vertex has e_v=0; a defect has e_v≥1. If there are no tight vertices E≥|R|.

The source establishes min edge codegree in H is 10, uniquely at ab, min edge weight max endpoint degree + codegree is 48, achieved only by ab and st for s∈V∪{z}, t∈(X\{a})∪(Y\{b}). Every embedding of H in G+xy for a nonedge xy maps an H-edge onto xy, whose endpoint degrees are bounded by deg_G(x)+1,deg_G(y)+1 and codegree by |N_G(x)∩N_G(y)|. Thus all tight vertices have a common type:
I: b_v=10, deg_G(v)=37, deg_R(v)=27, both N(v)∩W and N(v)∩R cliques;
II: b_v=11, deg_G(v)=36, deg_R(v)=25.
Use precisely these conclusions from source Lemma 3.2. For defects, deg_R(v)≤27+e_v.

## Auxiliary observation: abundant disjoint cliques
Suppose P is a clique of size 10 in G and there exist at least 59 pairwise disjoint 28-cliques outside P whose vertices are all adjacent to every vertex of P. Then any pair M,N of distinct 28-cliques outside P, all vertices P-adjacent, cannot intersect or have an edge between them. The source Lemma 2.2 embeddings apply verbatim to this subgraph: choose three auxiliary cliques disjoint from M∪N (which contains ≤56 vertices). If M,N disjoint but joined by an edge, use T=S. If overlap size j≥5, delete X∪Y∪V and put C∪U in M with U in intersection, z in N\M, A\X,B\Y,D in auxiliaries. If 1≤j≤4, delete X∪Y∪(U\{u0}), put D∪V∪{z,u0} in M, u0 in intersection, C in N\M, A\X,B\Y in auxiliaries. All deletions size 10; P receives deleted H-vertices. Complete adjacency to P is required only for the actual selected vertices, not globally. Hence an H-copy exists, contradiction. In particular if P is universal and 28-cliques cover G−P, abundance implies G=J_m.

## Type I
For every tight vertex v, Q_v={v}∪N_R(v) is a 28-clique. Any tight vertex in Q_v has exactly Q_v minus itself as R-neighborhood, so the distinct groups Q_v have disjoint tight-member sets. Each has ≥1 tight member. Fix integer K≥84, L=K+28. A high defect has e_v>K. A low group has no high defect (all its members have deg_R≤L−1); call its number m. Every vertex belongs to at most L low groups: if tight, at most one, if a defect, use one distinct adjacent tight vertex per group. Therefore any set of a vertices excludes at most aL low groups by intersection.

The number T_high of tight vertices in groups with a high defect obeys T_high ≤ Σ_high (27+e_v), since each such tight vertex is adjacent to some high defect. The total D of defects satisfies D≤Σ_lowdef e_v + # high defects. Consequently
  D+T_high ≤ E +28 #high defects ≤ (1+28/K)E.       (1)
Here lowdef means e_v≤K, whether or not the vertex belongs to a group.

Set M0=max(L²,1652L)+1. If m<M0, then |R|≤28(M0−1)+(1+28/K)E, by (1). For K slowly growing this already gives E close to n, a stronger bound than needed.

In the large case m≥M0, greedy selection provides at least 59 pairwise disjoint low groups: each selected 28-clique excludes at most 28L groups. In the complementary case m<M0 the same small-m argument applies because M0=O(K²+K).

All tight vertices of low groups have identical W-neighborhood P. For two disjoint low groups, choose tight v,w respectively. They are nonadjacent and no common R-neighbor exists; saturation and unique minimum codegree 10 force ab onto vw, hence their W-neighborhoods coincide and equal the image of S. For arbitrary two low groups use a third disjoint from both via the exclusion bound (56L). P is a clique, directly from source Lemma 3.2.

Every defect w in a low group also is adjacent to every vertex of P. Indeed, choose a low group disjoint from {w}∪N_R(w); the forbidden set has ≤L vertices and thus excludes ≤L² groups. Take a tight t there. N(t)=(Q_t\{t})∪P. For the nonedge wt all common neighbors lie in P. Unique codegree forces ab onto wt; its common-neighbor image S=P implies w is P-adjacent. Thus all low groups are outside P and fully P-adjacent.

Apply the auxiliary observation to all low groups: they are pairwise vertex-disjoint with no edges between them. For any vertex x outside P missing every vertex of at least one low group, saturation with a tight vertex t of that group forces x P-adjacent and x contained in a 28-clique outside P: ab maps to xt, the side A or B corresponding to x yields that clique, disjoint from the image S=P, and does not use the added edge. This holds for x in W\P too. If every vertex outside P is P-adjacent and covered by a 28-clique outside P, then P is universal and auxiliary observation implies G=J_m. Since G is not J_m, there exists a vertex x outside P either not P-adjacent or not contained in such clique. It necessarily touches every low group; it lies in none, since all low groups are covered and P-adjacent.

If x∈R, it cannot be adjacent to a tight member of any low group (the tight member has no R neighbors outside its group). Therefore every group has a defect and contributes ≥1 to E outside x. Also deg_R(x)≥m, so e_x≥m−27. Hence E≥2m−27. If x∈W\P, all tight members have W-neighborhood P, so again each group has a defect adjacent to x. Such defect has deg_R≥27 within its group and b≥11 (P plus x), giving e_v≥27+22−47=2. Hence E≥2m. All low groups have at most 27 tight vertices. Using (1),
  |R| ≤27m+(1+28/K)E ≤ (29/2+28/K)E+729/2.
Take K=max(84,floor(n^(1/3))) and L=K+28. Either small m gives E≥(n−O(n^(2/3)))/(1+O(n^(-1/3))), or large m gives E≥(2/29)n−O(n^(2/3)). Thus 2e(G)≥47n+(2/29)n−O(n^(2/3)) as asserted.

## Type II
Tight R-degree is now 25. Distinct 26-cliques Q containing a tight vertex again have disjoint tight-member sets; a tight vertex in Q has R-neighborhood exactly Q minus itself. A tight vertex not in any such clique must in an embedding of G+uv correspond to s (not t) from a minimum-weight edge st, since if it corresponded to t in X\{a} then the 25 vertices A\X exhaust its R-neighborhood as a clique. In either case all 11 common neighbors are in W.

Define an eligible anchor w as the image of b in an embedding of H on adding a missing edge mapped from st, t∈X\{a}, with the s-end mapped to a tight vertex v∈R and all 11 common-neighbor images in W. Also permit the symmetric A/B variant. Since those 11 images are S\{s} plus X\{t}, w is a neighbor of v distinct from them, hence w∈R; deg_G(w)≥38, and w has at least 10 W-neighbors (the nine images of S\{s} plus image a). In particular w is a defect.

Every eligible anchor has at most (26/3)e_w tight neighbors. If b_w≤11 then at least 37−b_w vertices of the clique B\{b} lie in R because the ten W-neighbors just identified are outside B\{b}. Together with w these vertices form a clique of size at least 27; each has deg_R≥26 so none is tight. The number of tight neighbors is thus ≤(47+e_w−2b_w)−(37−b_w)=10+e_w−b_w≤e_w. If b_w≥12 then e_w≥38+b_w−47≥3, and total R-degree≤23+e_w≤(26/3)e_w.

For type II fix K=84. Assign each tight vertex without a 26-clique in R to an eligible anchor from an embedding G+uv. For every tight-clique group with some high defect e_w>K assign its tight members to one such high defect; its degree≤27+e_w≤(26/3)e_w. All remaining groups are low groups. If a low group contains any eligible anchor assign its tight vertices to that anchor. Two low groups without eligible anchors cannot be disjoint: choose tight v,w from them. They are nonadjacent and share neighbors only in W with codegree at most 11. Both have degree 36 and added degree 37, so minimum edge weight 48 forces equality and rules out ab (degree 38). Hence the embedding maps some st onto vw, with all 11 shared-neighbor images in W, and the group of the s-image contains the eligible anchor. Contradiction. Thus unanchored low groups pairwise intersect. Fix one if any; since its 26 vertices each belong to at most K+28 low groups (as in Type I), there are at most 26(K+28) such groups, containing at most 26²(K+28) tight vertices.

Every assigned tight vertex is adjacent to its assigned defect, and is assigned only once, even if a high defect is also an anchor. Hence the total assigned to any defect is at most (26/3)e_w. Let T be the number of tight vertices. We have T≤(26/3)E+O(1) and D≤E, so |R|≤(29/3)E+O(1). Hence E≥(3/29)n−O(1), proving the stronger Type II gap.

This completes the uniform result. The source bounds and eventual extremal structure are credited; the new quantitative argument uses global grouping and shared-neighborhood charge instead of single-defect closed neighborhood counting.
