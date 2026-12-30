# Four-color transformations of even-rim wheels

## 1. Statement

Let $W_d=K_1\vee C_{d-1}$ be the wheel on $d\ge4$ vertices. An edge-replication multigraph of a graph is obtained by replacing each underlying edge by an arbitrary nonnegative integer number of parallel copies. A proper coloring with palette $[k]$ is allowed to leave some colors unused. A step changes at most $r$ color classes if all but at most $r$ of the sets of edges of a given color remain unchanged.

**Theorem.** For every $m\ge2$, every edge-replication multigraph of $W_{2m+1}$, and every $k\ge1$, any two proper edge-colorings with palette $[k]$ can be connected by steps changing at most four color classes. Four is optimal, uniformly over the multiplicities and palette sizes.

**Corollary.** For every odd $d\ge5$,

$$
\omega(I_{\mathcal M(W_d)})=4.
$$

Together with the established degree-two result for even $d$ [2, Theorem 1.1], this gives both cases of [1, Conjecture 6.7].

We use König's edge-coloring theorem for bipartite multigraphs and the classical two-/three-color transformation theorem of Asratyan–Mirumyan [3, Theorem 2]. The latter applies to arbitrary bipartite multigraphs; unused palette colors are accommodated by adding a disjoint star of $k$ edges, using every color on that star, and restricting the resulting sequence back to the original graph. The original paper's definition requiring every color to be used is therefore respected. The argument below concerns arbitrary multiplicities, not just simple graphs and minimum palettes as in [4].

## 2. Two bipartite palettes

Write $n=2m$ and label the rim vertices cyclically by $v_0,\ldots,v_{n-1}$, with indices modulo $n$. Let $d_i$ be the multiplicity of the rim edge $e_i=v_i v_{i+1}$, and let $a_i$ be the spoke multiplicity at $v_i$. All spokes share the hub, so each color occurs on at most one spoke.

Let $s_E$ and $s_O$ be the total spoke multiplicities at even and odd vertices, respectively. If a proper $k$-coloring exists, then $s_E+s_O\le k$. Fix $p,q\ge0$ with $p+q=k$, $p\ge s_E$, $q\ge s_O$. By global color permutations (products of two-color transpositions), both given colorings can be arranged so that a fixed palette $A$ of size $p$ contains the colors of all even spokes and a disjoint palette $B$ of size $q$ contains those of all odd spokes. Free colors may belong to either palette. Each palette's edge subgraph is bipartite: its hub is on the side opposite its spoke roots.

Let $x_i$ be the number of copies of $e_i$ in $A$, so $B$ contains $d_i-x_i$ copies. By König's theorem, an integral vector $x$ is feasible precisely when $0\le x_i\le d_i$ and, for every $i$,

$$
\begin{aligned}
x_{i-1}+x_i+a_i\mathbf{1}_{i\text{ even}}&\le p,\\
d_{i-1}+d_i-x_{i-1}-x_i+a_i\mathbf{1}_{i\text{ odd}}&\le q.
\end{aligned}
$$

The hub degree constraints are automatic. Within a fixed allocation, either palette can be recolored using at most three colors at a time by [3].

For clarity, we work with counts on underlying edge classes. To carry any construction out on labeled copies, permute colors within each parallel class as needed: interchanging two colors on parallel copies preserves properness because they have identical endpoints. Such a step changes at most two color classes. This permits any selected copy in an affected edge class to be the one transferred; it also permits the actual membership of a parallel class in $A,B$ to be aligned with the final target, once their counts coincide.

## 3. Connecting allocations by alternating changes

Let $x^*$ be the target allocation. Orient edges with positive discrepancy $x_i^*-x_i$ from even to odd and those with negative discrepancy from odd to even, giving each directed edge capacity equal to the absolute discrepancy. The resulting integer flow is a sum of directed unit simple paths from surplus-divergence vertices to deficit-divergence vertices and directed unit cycles. Indeed, whenever a surplus remains there is a directed path to a deficit: otherwise summing divergence over the reachable vertices contradicts the absence of outgoing edges. Remove one unit on such a path and repeat; the remaining balanced flow decomposes into cycles.

Such paths alternate positive and negative discrepancies, because the rim is bipartite; a directed cycle is the entire rim. Transfer one copy along each path or cycle in the indicated direction. At each internal vertex, opposing changes cancel. At each path endpoint the degree in palette $A$ changes toward its target value (and the $B$-degree changes oppositely). Thus all allocations remain feasible. Each edge count moves monotonically toward its target.

A path can be shortened further as follows. If an internal vertex has positive slack in either palette, split the path at that vertex. If $A$ has slack, perform first the subpath increasing the $A$-degree there; if $B$ has slack, perform first the one decreasing it. Both subpaths are feasible in this order, since their changes cancel at the splitting vertex, and the other vertices inherit the original transfer. Repeat this operation. It suffices to realize alternating simple path transfers whose internal vertices are saturated in both palettes, and full alternating rim-cycle transfers.

## 4. Saturated path transfers

Consider one palette of size $t$, and its bipartite subgraph $H$. Its spokes lie at one fixed parity. The transfer deletes one copy on each edge of a matching $M$ of the rim path and inserts one copy on each edge of the complementary alternating matching $N$. Both the initial and final subgraphs for this palette are feasible. At every internal path vertex the initial degree is $t$.

Fix a proper $t$-coloring of $H$. For any color $c$, record its presence on successive underlying rim edges by a zero-one indicator. At a saturated internal vertex the two adjacent indicators sum to one, except when the vertex carries the spoke of color $c$; in that case they are both zero. There is at most one such spoke for each color.

Consequently the indicator alternates, with at most one phase change at its spoke. Orient the path so that every possible internal spoke root has its preceding edge in $N$ and following edge in $M$. This is possible because roots have one fixed physical parity, and reversing the path exchanges the two types of boundary. At such a root, both indicators are zero: before the root the color, if present, follows the $M$-phase; after the root it follows the $N$-phase. Thus every phase change is from $M$ to $N$. In particular, **a color appearing on the last edge of $M$ appears on every edge of $M$**.

Suppose first $M\ne\varnothing$ and at most one endpoint gains degree in this palette. Choose a color $c$ appearing on the last edge of $M$. If an endpoint gains degree, it was not saturated. Include also a color missing at that endpoint if $c$ is not already missing there. The union $F$ of the selected one or two entire color classes contains one copy on every edge of $M$, and it has degree at most the number of selected colors minus one at a gaining endpoint. Outside the path nothing changes. At internal vertices, deleting $M$ and inserting $N$ leaves the degree unchanged; at losing endpoints it decreases. The modified subgraph is therefore bipartite with maximum degree at most the number of selected colors. König's theorem recolors it with those same colors, leaving the other classes intact.

If both endpoints gain degree, or $M=\varnothing$, carry out this construction in reverse, starting from a proper coloring of the feasible final subgraph. Neither endpoint gains in the reversed move. We thus obtain appropriate paired initial and final colorings differing in at most two colors of this palette. A palette of size zero can participate in no nonempty transfer, and a palette of size one needs at most one color.

Apply this argument separately to each palette, with $M,N$ interchanged for the other. The current subgraphs can be prepared into the chosen initial colorings by the within-palette transformations of Section 2; then the paired changes, made simultaneously, involve at most four colors of the full wheel. Parallel copies can be matched consistently as explained in Section 2. The two palettes remain disjoint, so their union is proper.

## 5. Full-cycle transfers

For one palette, $M$ and $N$ are the two perfect matchings of the rim; removing $M$ and inserting $N$ preserves every vertex degree. If its size $t=1$, the entire color class can be used. Assume $t\ge2$.

Choose one copy from each edge of $M$ and let $Q=H-M$. Every rim vertex has degree at most $t-1$ in $Q$. We construct $R\subseteq Q$ such that its rim degrees are at most one, it meets every rim vertex with $H$-degree $t$, and its hub degree is between $\max(0,d_H(h)-t+2)$ and two.

- If $d_H(h)\le t-1$, properly color $Q$ with $t-1$ colors and take any color class. Every saturated rim vertex has $Q$-degree $t-1$ and sees that color, as does the hub if its degree equals $t-1$.
- If $d_H(h)=t$, move the hub end of one spoke copy to a duplicate hub on the same bipartition side. The modified graph has maximum degree $t-1$; the original hub now has degree $t-1$, and the duplicate has degree one. Properly color it with $t-1$ colors. Take the color class containing the duplicate's edge. The original hub and every saturated rim vertex also see that color. Merge the hubs. The selected subgraph $R$ has hub degree two and rim degrees at most one, as required.

In both cases put $F=M\cup R$. It has maximum degree at most two and $H-F$ has maximum degree at most $t-2$. The latter follows because each saturated rim vertex is met twice, each rim vertex of degree $t-1$ is met by $M$, and the hub meets the required lower bound. Color $F$ with two selected colors and $H-F$ with the other $t-2$ colors. Replacing $M$ by $N$ inside $F$ preserves degrees and bipartiteness, so the modified $F$ can be recolored with its two selected colors. The rest remains unchanged.

Together with the analogous operation for the other palette and the preparation steps of Section 2, the entire full-cycle change uses at most four colors.

Sections 3–5 connect every feasible allocation to its target. After aligning parallel copies, the within-palette theorem connects to the target coloring, and the initial global color permutation can be undone. This proves the upper bound.

**Constructive bound.** For $E=\sum_i(d_i+a_i)$ edge copies, the total discrepancy $D=\sum_i|x_i^*-x_i|$ is at most $E$. Each elementary transfer consumes discrepancy, and splitting paths preserves their total length, hence there are at most $D$ transfers. The constructive bipartite theorem [3] uses fewer moves than the number of edges of its input; with the additional palette star, each preparation and alignment takes $O(E+k)$ moves. The entire procedure therefore uses $O((E+k)^2)$ moves and can be implemented in polynomial time in the explicit edge-copy input and $k$. No complexity claim is made for multiplicities encoded in binary.

## 6. Sharpness and the toric ideal

The sharp lower bound is known from the odd-subdivision argument in [1, §6]; here is a direct realization. Choose four rim vertices splitting the even rim into four odd-length paths. Put one spoke at each chosen vertex and no others. Along each path use multiplicities $1,3,1,3,\ldots,1$.

In a four-coloring each internal path vertex has degree four. Thus consecutive parallel classes receive complementary subsets of the four colors; both end classes are singletons and have the same color. Collapse each path to its singleton color. The induced coloring is a proper four-coloring of the square-rim wheel $W_5$, with one copy of each edge.

Fix colors $0,1,2,3$ on the four spokes according to their cyclic roots. The eight edges require each color to comprise two edges, since a matching on the five vertices has size at most two. Each color therefore has one rim edge together with its spoke. The two possible rim assignments in cyclic order are $(2,3,0,1)$ and $(3,0,1,2)$. These two projected decompositions share no complete matching factor. Any step changing at most three colors would leave a complete matching factor fixed, so it cannot change from one projected decomposition to the other, even allowing relabeling of the colors. Both assignments lift to the arbitrary even rim by the complement rule above. This proves sharpness.

For any finite simple graph, the matching-polytope toric ideal is generated in degrees at most $r$ if and only if all pairs of proper $k$-edge-colorings of every edge-replication multigraph are connected by steps on at most $r$ colors [1, Theorem 1.3; 2, Theorem 2.1]. This correspondence follows by identifying a monomial of degree $k$ in matching variables with a decomposition of the edge-multiplicity vector into $k$ matchings; each degree-$r$ binomial replacement alters at most $r$ factors. Applying it yields the stated exact degree four.

**Further consequence.** If $G\ne\varnothing$ is a simple graph of maximum degree at most two, its components are paths and cycles. The blocks of $K_1\vee G$ are the suspensions of these components. By the block maximum formula [1, Lemma 5.3; 2, Proposition 5.3] and the already established odd-rim result, the exact generator degree is four if $G$ has an even cycle, and two otherwise (using the convention $\omega(0)=2$). This extends the quadratic-generation classification for this class. It makes no claim of a uniform bound for arbitrary suspensions.

## References

1. K. Mori, R. Motomura, H. Ohsugi, A. Tsuchiya, *Toric ideals of matching polytopes and edge colorings*, Mathematika **72**(2), e70099 (2026), [DOI 10.1112/mtk.70099](https://doi.org/10.1112/mtk.70099). Conjecture 6.7, Theorem 1.3, Lemma 5.3, §6.
2. A. Kuroki, H. Ohsugi, *Kempe Equivalence on Odd Wheels and Unbounded Generator Degrees for Toric Ideals of Matching Polytopes*, [arXiv:2612.45005v1](https://arxiv.org/abs/2612.45005v1). Theorems 1.1, 2.1, Propositions 5.2–5.3.
3. A. S. Asratyan, A. N. Mirumyan, *Transformations of edge colorings of a bipartite multigraph, and their applications*, Dokl. Akad. Nauk SSSR **316**(1), 11–13 (1991); Soviet Math. Dokl. **43**(1), 1–3 (1991), Theorem 2. [English translation scan](https://www.researchgate.net/profile/Armen-Asratian-2/publication/265458117_Transformations_of_edge_colorings_of_a_bipartite_multigraph_and_their_applications/links/5809f62608ae49c6a892fede/Transformations-of-edge-colorings-of-a-bipartite-multigraph-and-their-applications.pdf).
4. A. S. Asratian, C. J. Casselgren, *The edge chromatic transformation index of graphs*, [arXiv:2512.01614v1](https://arxiv.org/abs/2512.01614v1), Proposition 2.8 and Corollary 4.1.
