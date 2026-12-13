# The second-order gap in projective-plane line percolation

Let $v=q^2+q+1$ and let $m_r$ be the minimum number of infected points that percolate in a projective plane of order $q$ when a line is infected as soon as it contains at least $r$ infected points. For the Desarguesian plane and every square prime power $q$,
$$
q^{3/2}+1\ \le\ v-m_q\ \le\ 1+\frac{2v\sqrt q}{q+1}.
$$
Thus the gap is of order $q^{3/2}$. In particular, the statement $m_q=q^2+O(q)$ immediately after [Theorem 10 in the arXiv version of Gerbner–Keszegh–Mészáros–Patkós–Vizer](https://arxiv.org/html/1608.00531#Thmtheorem10) is false. Their leading asymptotic remains correct. This note does not assume the sentence appears in the journal version.

## Upper bound: an empty incidence rectangle

Write $A$ for the point-line incidence matrix, with row and column sums $d=q+1$ and $AA^{\mathsf T}=qI+J$. If point and line sets of sizes $a,b$ have no incidence, centering their indicator vectors and applying Cauchy–Schwarz gives
$$
dab/v\le \sqrt q\sqrt{a(1-a/v)b(1-b/v)}.
$$
For $ab>0$ this implies $\sqrt{ab}\le v\sqrt q/d$.

At threshold $q$ a useful line adds exactly one previously healthy point. Process useful lines one at a time (the process has the same closure as simultaneous updates). If $D$ points are initially healthy in a percolating instance, the first $\lfloor D/2\rfloor$ used lines are disjoint from the last $\lceil D/2\rceil$ points to be infected. The lines are distinct, and the product of the two cardinalities is at least $(D-1)^2/4$ when $D\ge2$. The upper bound follows; $D=0,1$ are immediate.

More generally, put $h=q+1-r\ge1$. At the first time at most $D/2$ points remain healthy, at least $D/(2h)$ lines have been used and at least $D/2-h$ points are still healthy. These form an empty rectangle. If $D\ge4h$, its product of sizes is at least $D^2/(8h)$, giving $v-m_r\le\max(4h,\sqrt{8h}\,v\sqrt q/d)$. When $h=0$ no propagation is possible and $m_r=v$.

## Lower bound: a Hermitian unital

For $q=s^2$, consider the isotropic points of the nondegenerate Hermitian form $Y^sZ+YZ^s-X^{s+1}$ over $\mathbb F_{s^2}$. There are $s^3+1$ such points: the affine chart $Z=1$ has $s$ solutions in $Y$ for each $X$ by the trace map, and there is one point at infinity. The polar line of an isotropic point contains no second isotropic point. Otherwise the two independent isotropic vectors would span a totally isotropic two-dimensional subspace contained in its one-dimensional orthogonal complement. Infect every point outside this unital. Each remaining point is infected via its polar line, proving $v-m_q\ge s^3+1$. The unital and its tangent matching are classical; see also [Hunter–Pohoata–Verstraëte–Zhang, §1.1](https://arxiv.org/html/2601.19879v1#S1.SS1). For prime $q$, their affine induced matchings give $\Omega(q^{1.2334})\le v-m_q$; the optimal prime-order exponent is not determined here.

## Consequence for total Grundy domination

In the incidence graph, a legal sequence of point vertices has distinct line witnesses, each avoiding all earlier selected points. Infecting the complementary point set allows those selected points to be infected in reverse order. Conversely, reversing an infection order gives such a sequence. The same applies on the dual side, and witnesses for the two sides are independent. In particular the correct leading asymptotic of Gerbner et al. already implies a negative answer to [Brešar–Henning–Rall, §9 question 1](https://arxiv.org/abs/1601.07525): the ratio of the maximum length to the number of vertices tends to zero on the projective incidence graphs. This implication is not claimed as a new solution.

The conclusion extends to bipartite graphs of arbitrarily large prescribed minimum girth and growing minimum degree. Fix $g\ge4$ and take two parts of size $N$ with independent edge probability $d/N$, $d=N^{1/(4g)}$. With high probability the minimum degree is at least $d/2$ by Chernoff, there are at most $\sqrt N$ cycles shorter than $g$ by the first moment bound $O_g(d^g)$, and those cycles are vertex-disjoint. Indeed the union of two distinct intersecting cycles has $e\ge v'+1$, with $v'$ its vertex count and $e\le2g$; its expected number of embeddings is $O_g(N^{-1}d^{2g})=o(1)$. For $s'=\lceil N d^{-1/4}\rceil$, all rectangles of size $s'\times s'$ contain more than $\sqrt N$ edges with high probability: the expected edge count is at least $N\sqrt d$ and Chernoff dominates the $4^N$ possible pairs. Delete one edge per short cycle. Minimum degree stays at least $d/2-1$, and no such rectangle becomes empty. In each part of a legal sequence, the first $s'$ selected vertices and all witnesses of the next $s'$ would form an empty rectangle. So the total length is at most $4s'=o(N)$.

The standard-library [verify-unitals.py](verify-unitals.py) checks the isotropic point counts and tangent incidences at orders 4, 9, 25 and 49. The argument above is independent of these finite controls.
