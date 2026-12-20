# Sequential weighted repair for adaptive list coloring

Let ISC denote the Bonamy–Meeks interactive sum choice number and SC the static sum choice number. Define
$$
F(w,q)=\max\{t\ge 0:\ \sum_{j=1}^t\lceil j/w\rceil\le q\}
\quad (w\in\mathbb{Z}_{>0},\ q\in\mathbb{Z}_{\ge0}).
$$
For $0\le p\le q$, on a complete bipartite graph,
$$
\operatorname{ISC}(K_{p,q})\le p+q+\sum_{i=1}^{p}F(i,q)
\le p+q+\sqrt{2q}\sum_{i=1}^{p}\sqrt i.
$$
Thus the explicit excess in Bonamy–Meeks Theorem 4.2 decreases from $p^2\sqrt{2q}$ to asymptotically at most $$2\sqrt2/3$p^{3/2}\sqrt q$. This improves that bound, not a measured runtime or an optimality claim for the game. Optimizing the threshold in their heavy-light decomposition also improves the order to $p^{3/2}\sqrt q$: remove every first-color group of size above t in the large part at cost at most (pq/(t+1)); the remaining uniform repair costs at most (p^2t). This gives leading constant at most 2 when $q/p\to\infty$, compared with $2\sqrt2/3$ here as $p\to\infty$. We credit this derivative comparator; the new strategy avoids the heavy-group prefilter and gives an explicit floor formula valid for every size.

## Weighted trial lemma

Start with q objects carrying a current color. Each object incurs at most w requests if the selected color equals its current color. A player sees trial colors sequentially, with no repeats. The i-th candidate costs i−1 after the mandatory first request, plus at most w times the number of objects of its color. If the first t+1 candidates all exceed budget t, their object counts must be at least ceil((t+1)/w), ceil(t/w), ..., ceil(1/w). The candidate colors are distinct, so the object count violates the defining inequality for t=F(w,q). Trial counts and hypothetical repair cost are assigned before acting; only the chosen candidate induces any repairs. The standalone weighted trial bound is optimal: make the first t colors have multiplicities ceil(t/w), ..., ceil(1/w), with leftover objects placed arbitrarily, and then every one of those candidates costs at least t even if every object has the assigned cost w. This does not claim optimality in the graph game, where the actual cost may be less.

For the closed formula take a maximal integer a satisfying w a(a+1)/2≤q. Then
$$
F(w,q)=wa+\left\lfloor\frac{q-wa(a+1)/2}{a+1}\right\rfloor.
$$
This follows by grouping the summands into blocks of w equal ceilings. Also $F(F+1)\le2wq$.

## Strategy for K_{p,q}

Request one color at every large-side vertex and use it as its current color. Process the small side one vertex at a time, keeping that side's completed colors frozen. For the i-th small-side vertex, ask for candidate colors. Its large-side neighbor currently colored c must change if we accept c; at most i different small-side colors are now forbidden there. One of its existing colors is c, so at most i extra requests suffice, reusing an existing legal color when possible. All affected vertices lie in the independent large side; their repairs do not interfere. The weighted trial lemma with w=i selects a c such that all extra small-side trials and actual large-side repair requests total at most F(i,q). A candidate used by an earlier small-side vertex costs no repairs. After each stage the partial chosen coloring is proper. Sum the one mandatory request plus the per-stage budgets to obtain the bound.

More generally, let A be any ordered part of a graph and B its complement, with arbitrary cross edges and edges inside both parts. Play an optimal ISC strategy on the induced B first; then add the A vertices in order. At vertex u_i, let d_i count earlier A neighbors; skip colors actually used by them, costing at most d_i requests. For each B neighbor v set w_i(v)=1+degree in B+number of earlier A neighbors of v, and write q_i for the number of B neighbors, W_i for the sum of those weights, and m_i for their maximum (zero if empty). The weighted trial lemma bounds the extra budget by the smaller of F(m_i,q_i) and F(1,W_i) if nonempty, and zero otherwise. The second version treats an object of integer repair cost w_i(v) as that many tokens of the same color. When one u_i color is accepted, the affected B vertices had that same color in a proper coloring of B, so they are independent. In repairing v, at most w_i(v) colors are forbidden, of which its old current color was already queried. This proves the total bound ISC(B)+p+|E(A)|+sum of these stage budgets, with no assumption that A is independent or the cross graph complete.

## Strictness ranges & exact small checks

For p≥2, q≥p, the static lower bound 2(p+q) follows from the connected cyclic graph criterion cited by Bonamy–Meeks as Lemma 4.1. Since \(\sum_{i=1}^p\sqrt i\le (2/3)((p+1)^{3/2}-1)\), it suffices that \(q\ge(8/9)(p+1)^3\) for strictness. This is a sufficient region, not a sharp transition.

For p=2,3 we can use the exact static formulas from [Füredi–Kantor, equations (8)–(9)](https://arxiv.org/html/1111.0234#S2): 2q+1+floor(sqrt(4q+1)) and 2q+1+floor(sqrt(12q+4)), respectively. Checking the finite range below the sufficient threshold by the closed formula yields strictness for p=2,q≥2 and p=3,q≥4; the sole p=3,q=3 gap has ISC=11 vs SC=13 by the finite game proof below. This establishes strictness for every complete bipartite graph with smaller side 2 or 3 (the stars were already known). No proof is offered for balanced sizes in general.

Finite minimax: represent each known color by the set of vertices whose lists contain it. Names do not matter: conditional options for Bob are one per distinct existing pattern missing the requested vertex, or one new color. The terminal predicate is existence of a partition of the color names into the two sides that gives every vertex at least one incident color on its side. A recursion with remaining budget tries each requested vertex and requires every legal adversarial answer to admit a winning continuation. Canonicalizing by sorting color masks preserves exactly all possible play. Two enumerations reversing both request and answer traversal agree: ISC(K2,2)=7 (known cycle), ISC(K2,3)=8, ISC(K2,4)=10, ISC(K3,3)=11. These are exact finite checks, not a general balanced formula. Stars with 3 through 6 leaves reproduce known values.

For context, disjoint induced stars (ignore cross edges to the other centers) yield a general lower bound p+q+sum F(1,q_j) for any partition q=sum q_j into p positive pieces. Independent adversaries on the vertex-disjoint stars give the sum bound, since any proper coloring of the larger graph is also a proper coloring on each star. Balanced q_j give asymptotic excess \(\sqrt{2pq}\) when q/p grows. This leaves a p-factor gap in the current sequential asymptotic in the simultaneous p,q regime.
