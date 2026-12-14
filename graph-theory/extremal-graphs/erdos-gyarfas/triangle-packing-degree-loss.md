# Triangle packings impose a degree-loss and density constraint

These are necessary conditions on a smallest Erdős–Gyárfás counterexample, with no restriction on its order unless a numerical threshold is stated. They do not prove that no counterexample exists.

Let $G$ be a counterexample of minimum order $n$, and then minimum size $m$. Let $L$ be its cubic vertices and $H$ its vertices of degree at least four. By [Ducoffe–Dumitru, Lemma 3.2](https://arxiv.org/html/2609.28594v1), $H$ is independent and each vertex of $L$ has a neighbour in $L$. Choose **any** collection of disjoint triangles. Write $a$ for its all-cubic triangles, $b$ for its mixed triangles, $t=a+b$, $U$ for the uncovered cubic vertices, $u=|U|$, and $E=\sum_{v\in H}(\deg_G(v)-4)$. A mixed triangle has exactly one high vertex.

## 1. The reduced graph is power-free

Contract the chosen triangles and then delete $U$, calling the resulting graph $R$. It is simple. Indeed two edges between a pair of blocks would either give a 4-cycle using one edge in each triangle, or the two-edge route through the third vertex of the opposite triangle if one port coincides. If both ports coincide this is the same edge, not two. A contracted triangle has degree $3$ if all-cubic, and the degree of its high vertex otherwise. This follows by counting external incidences, and the original high vertices left uncontracted keep their degree before the deletion of $U$.

For a cycle of length $r$ in $R$, let $d$ count the contracted triangles where its two ports are distinct. Its simple lifts have all lengths in $[r+d,r+2d]$: at distinct ports choose either the single triangle edge or the two triangle edges through the third vertex. Choices at different blocks are independent. Charge an edge end if its original endpoint is cubic and is in a chosen triangle. Every edge in $R$ has at least one charged end, since high vertices are independent and every remaining cubic endpoint lies in a selected triangle. At a triangle, charged endpoints are distinct whenever there are two, because a cubic vertex in a triangle has only one external edge. Thus $2d\ge r$; also $d\le r$. Every dyadic cycle of $R$ would therefore lift to one of length $2r$ in $G$. Hence $R$ is power-free. If $t+u>0$, it has fewer vertices than $G$, so every subgraph of $R$ has a vertex of degree at most two: $R$ is 2-degenerate.

## 2. A numerical restriction on every packing

There are exactly $3t$ edges removed within triangles, then $3u-|E(G[U])|$ edges removed by deleting $U$. Write $h_0=|H|-b$. Counting degrees in $G$ gives
\[
|V(R)|=t+h_0,\qquad
4|V(R)|-2|E(R)|=a+3u-E-2|E(G[U])|.
\]
For $|V(R)|\ge19$, the [exact dense 2-degenerate bound](order-41-certified-slices/dense-degenerate-edge-cap/README.md) applies to $R$, giving
\[
\boxed{a+3u\ \ge\ 20+E+2|E(G[U])|},\qquad
\boxed{m\ \le\ 2n-t+u-|E(G[U])|-10}.
\]
The same bound for $R$ applies to all of its induced subgraphs of order at least 19. The smaller-order version replaces 20 by $6+2D_s$, where $D_s$ is the proven deficit in that census at order $s=|V(R)|$: at least $3,4,5,6$ for $s\ge9,11,14,16$, respectively. The argument does not just constrain a selected packing at one graph size.

In particular, if $n\ge61$ and there are no all-cubic triangles, **every** disjoint triangle packing misses at least seven cubic vertices: if $u\le6$, then $n=3t+h_0+u\le3|V(R)|+u$ implies $|V(R)|\ge19$, and $3u\le18$ contradicts the boxed inequality.

There is also a separate all-packing-independent strengthening of the additive cubic bound. The [Ducoffe–Dumitru leaf-pair graph $M$, Lemma 3.5](https://arxiv.org/html/2609.28594v1) is 2-degenerate and power-free, and has exactly as many edges as there are cubic vertices with two high neighbours. If $h=|H|\ge19$, the same dense bound gives $e(M)\le2h-10$. Counting incidences yields $4h+E\le |L|+e(M)$, hence $|L|-2h\ge10+E$. In particular, for all $n\ge64$ we have
\[
h\le\lfloor(n-10)/3\rfloor
\]
(the case $h\le18$ is immediate there). This improves the elementary additive constant, not the asymptotic $2/3$ coefficient. The earlier [research-branch parity and bounded-degree auxiliary census](https://github.com/InfinitySpeed/mathematical-results/blob/f40967d697453e54aa2e64f607dcd7816d3ef57b/Fifteen-Open-Problems/batches/66-erdos-gyarfas-100-hypotheses/structure/structural-proof.md) already gives the stronger $|L|-2h\ge11$ for $h\ge21$. The main contribution of this note is the separate arbitrary-triangle-packing restriction above.

## 3. Recombining the one-defect and two-defect tests

For $t+u>0$, one has $2|R|<n$. In fact $4h_0\le3t+2u$, since every cubic vertex in a packed triangle contributes at most one exterior incidence to an uncontracted high, and every uncovered cubic vertex has at most two high neighbours. It follows that $h_0<t+u$. Every component of $R$ must now have total degree deficit $\sum_v(3-\deg_R(v))_+$ at least two. A component with deficit zero would already be a smaller counterexample, and one with deficit one can be doubled at its sole degree-two vertex (identification puts every simple cycle inside one copy, as in [Ducoffe–Dumitru, §4.1](https://arxiv.org/html/2609.28594v1)). A sole degree-one vertex can be deleted and the same argument applied, since it creates at most one degree-two vertex. If the total deficit is exactly two, it therefore consists of two distinct degree-two vertices. Their terminal path lengths cannot all have the same parity: two copies with one terminal identified and the other terminal pair joined give a smaller minimum-degree-three graph whose crossing cycles would all be odd. In particular every bipartite component of $R$ has deficit at least three. This uses the [two-copy connector method](https://isitsolved.com/journal/2611.00573/both-sides-of-a-cut-vertex-in-a-minimal-erdos-gyarfas) on the power-free reduced graph, not on the original cut-vertex setting.

Finally, **at least two cubic vertices are outside any such packing**, without an order threshold. If $u=0$, $R$ has minimum degree at least three, a contradiction. If $u=1$ with uncovered vertex $w$, deleting $w$ can only create deficits at all-cubic triangle blocks; each high or mixed block originally has degree at least four, and loses at most one in the simple quotient. Since the total deficit of $R$ is at least two, $w$ has edges to at least two all-cubic triangle blocks. In the quotient before deleting $w$, then, **at most one edge in the entire graph is uncharged at both ends** (charge cubic ports in the chosen triangles, not $w$). On any dyadic cycle of length $r$, this gives $2d\ge r-1$, hence $d\ge r/2$ by integrality. The cycle would lift to a dyadic cycle of $G$. This contradicts minimality of $G$, since the quotient is smaller and still has minimum degree at least three.

## Scope and comparison

[Theorem 4.4 of HexagonMath 2612.01080v1](https://hexagonmath.org/pdf/2612.01080v1#page=8) gives earlier lifting intervals for selected triangles from isolated edges of the cubic induced graph. The charging above applies to arbitrary disjoint triangle packings and to cycles that may also pass through uncontracted high vertices, after deletion of the uncovered cubic vertices. The bound is derived from the exact published-in-repository finite deficit lemma, which itself extends to arbitrary order by prefix monotonicity. A separate local check tested 800 synthetic port configurations (554 quotient cycles, 181 dyadic); the charging inequalities, interval and edge identity all agreed. This finite check is not a premise of the structural proof. No priority claim is made.
