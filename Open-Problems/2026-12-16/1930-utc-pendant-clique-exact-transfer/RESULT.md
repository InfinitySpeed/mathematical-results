# Exact transfer of clique-saturating nonedges to forest extensions

For a fixed simple pattern J, let s_J(G) be the number of nonedges whose addition to a J-free graph G creates a copy of J, and f_J(n,m) the minimum over such graphs (infinity for an empty class). Copies are subgraphs, not induced subgraphs.

**Clique theorem.** Fix k>=4. Form H from K_k by attaching any fixed trees, each attached at one existing vertex, and optionally taking a disjoint union with a fixed (k-2)-colorable graph B. For all sufficiently large n, and **every** m,
[
 f_H(n,m)=f_{K_k}(n,m).
]
In particular the O_H(n) error in [Qi, Theorem 1.3](https://arxiv.org/html/2612.19541v1#Thmtheorem1.3) is zero throughout its range for this entire class. The proof gives an edge-preserving conversion, not the assertion that the saturation counts in the original input graph agree.

**General theorem.** Let F be fixed and suppose that in the graph induced by the neighbors of every vertex of F, not all edges can be covered by one vertex. The criterion holds, for example, if each vertex belongs to a K4; it also holds for K_{2,2,2}, which has no K4. Attach fixed trees to F as above and adjoin a fixed r-colorable B, r>=2, to get H. Then for sufficiently large n and all m>=t_r(n) we have f_H(n,m)=f_F(n,m). More generally when B has b>=2 colors in an optimal coloring, m>=[(b-2)/(b-1)+epsilon] binom(n,2) suffices for any fixed epsilon>0. If B is edgeless or absent, the following explicit sufficient bound needs no positive quadratic density: m>=(h-1)n+binom(R,2), where h=|V(H)| and R=max(h+1,Ramsey(|V(F)|,h-1)).

## 1. Exact inert attachment lemma, with converse

Given an F-free graph Q, add an independent set X of new vertices. For each x in X choose any independent neighborhood I_x in Q; the choices may differ. Let L be the resulting graph. Then L is F-free and its set of F-saturating nonedges is **exactly** the set of F-saturating nonedges of Q, with no changed or new ones.

In L the neighbors of x induce no edges. After adding one missing edge e not incident with x, they induce at most one edge. If e=x-y, then after the addition all the edges among the neighbors of x are incident with y. In all cases a neighborhood subgraph using x has all its neighborhood edges covered by one vertex (possibly vacuously). Thus x cannot represent any vertex of F in a copy of F, before or after a single edge addition. This proves both conclusions. The hypothesis on F can equivalently be phrased as: each neighborhood contains a triangle or two vertex-disjoint edges, since pairwise intersecting edges either share a common endpoint or form a triangle.

This hypothesis is exactly necessary for the universal inert-attachment assertion. If some vertex v of F has an independent neighborhood, with degree zero, put Q=F-v and add the isolated vertex. More generally, if v has positive degree and the neighborhood edges are covered by a vertex w in its neighborhood (choose any neighbor if there are no edges), put Q=F-v, add x with the independent neighborhood N_F(v)-{w}, and then add xw. Before xw there are exactly e(F)-1 edges, hence no copy of F. After xw there is a literal copy of F touching x. This is a sharpness result for the attachment lemma, not for whether exact transfer is possible by some different method.

## 2. Density and peeling

This part starts with the pruning idea of [Qi, Theorem 5.2](https://arxiv.org/html/2612.19541v1). Take an H-free n-vertex G with m edges. Let h=|V(H)|. Iteratively remove vertices of current degree <h until the induced remainder Q has minimum degree at least h. At most (h-1)n edges have been removed. The remainder is large: under a fixed positive density assumption its order is linear in n. In the explicit edge bound stated for edgeless B, e(Q)>=binom(R,2), hence |Q|>=R.

Every F in Q or Q+e can be extended to its attached trees. Greedily embed each tree vertex after its parent, using at most h-1 forbidden vertices and minimum degree at least h in Q itself. If B has no edges, use any unused vertices. Otherwise, after removing the used vertices at most hn edges have been lost beyond the peeling. If chi(B)=b>=2, the Erdős–Stone theorem bounds its extremal number on t vertices by ((b-2)/(b-1)+o(1)) binom(t,2). Since t<=n, and the remaining number of edges is at least m-O_H(n), either asserted density threshold forces a copy of B in the unused vertices, uniformly as n grows. In particular with chi(B)<=r, the leading density 1-1/r of t_r(n) exceeds 1-1/(r-1) when r>2; for r=2 bipartite B has subquadratic extremal number. This applies also to Q+e, because the tree and B completion used edges of Q.

It follows that Q is F-free (since G is H-free), and every F-saturating nonedge of Q is H-saturating in G. The implication uses that Q is the **induced** remainder and therefore each nonedge of Q is also a nonedge of G.

## 3. Exact repair, without changing either parameter

Q forbids K_|V(F)|, so once Q is large it has an independent set I of h-1 vertices by Ramsey's theorem. For each peeled vertex record its degree at its time of deletion. Their sum is precisely m-e(Q), with an edge between two peeled vertices counted at the earlier deletion. Reinsert all deleted vertices as an independent set and choose each new neighborhood to be a subset of I of exactly its recorded size. This is possible since every recorded degree is at most h-1. Thus the repaired L has **exactly** n vertices and m edges. The inert attachment lemma gives s_F(L)=s_F(Q)<=s_H(G). This proves f_F(n,m)<=f_H(n,m), including infeasible edge counts. The opposite inequality always holds because F is a subgraph of H: an F-free graph is H-free and in it every H-saturating nonedge is F-saturating.

For F=K_k with k>=4 choose r=k-2. At m<=t_{k-2}(n) both functions are zero: use any m-edge subgraph of the (k-2)-partite Turán graph. It has no K_{k-1}, which is necessary for even one newly completed K_k. This yields the all-m clique theorem.

## 4. Same extremizers near the top

For the clique specialization and sufficiently large n, if m>t_{k-1}(n-1)+h-1, every H-free G has minimum degree at least h. Otherwise deleting one vertex of degree at most h-1 leaves an H-free (n-1)-vertex graph with more than t_{k-1}(n-1) edges, which is impossible by the equality already proved including infeasible counts. Then peeling removes nothing and the extension proof shows that G is K_k-free with exactly the same H- and K_k-saturating nonedges. Conversely every K_k-free graph at this edge count has minimum degree at least m-t_{k-1}(n-1)>h-1, by the Turán bound after deletion, and the same conclusion applies. Consequently Qi's **exact values and extremal-graph description** in Theorem 1.1 at deficits d<=floor(n/(k-1)) carry over for large n, not only the optimization values.

## Replays, limits and credit

- `attachment-controls.js`: exhaustive 1,032 K4-free base graphs through order 5 and 188,148 independent-anchor extensions by two vertices; every saturation set agrees. Literal noninduced embeddings check a further 350 K5 and 350 K_{2,2,2} controls.
- `transfer-controls.js`: 100 explicit pendant-K4-free dense graphs including isolated copies of K4. The construction repairs 794 total peeled vertices and keeps every edge count; the summed saturation count is 13,771 before and 2,996 after (designed controls, not an extremal benchmark). Also replays 1,087 literal sharpness cases among all 1,099 base patterns through order 5.
- `small-order-minima.js`: complete labeled-graph enumeration through order 6 by embedding masks. Small orders need not have equality, e.g. K4 with two leaves at a single root at n=6 and m=10 has value 0 while f_(K4)=1. A triangle with one leaf has f=0 and f_(K3)=2 at n=6,m=4; the all-m k>=4 result should not be stated for k=3.

This strengthens a quantitative transfer result in the primary preprint. The pruning/dense-core extension and the antecedent clique asymptotics are credited to Qi and to [Wang–Yang–Zheng](https://arxiv.org/abs/2608.25831), respectively. No claim is made to compute unrestricted f_(K_k) exactly, to handle arbitrary non-tree attachments, or to establish historical priority.
