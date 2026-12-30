# The altitude of the six-dimensional hypercube

## Result

The **altitude** $f(G)$ of a finite simple graph is the minimum, over all total orderings of its edges, of the maximum length of an increasing simple path (length counts edges).

We prove

$$f(Q_6)=5.$$

This settles the first undecided dimension in Kulamarva's [*Altitude of Hypercubes: A Counterexample to the Conjecture and an Improved Upper Bound*](https://arxiv.org/abs/2612.43876), Theorem 5 and Table 1, which give $4\leq f(Q_6)\leq5$. The lower bound proved here holds beyond hypercubes.

**Theorem.** Let $G$ be a nonempty finite simple graph containing no triangle, pentagon, or copy of $K_{2,3}$ as a subgraph. If its average degree is at least six, then every edge ordering contains an increasing simple path of five edges.

The key is to combine the classical increasing-trail bound with equality at every cut of the edge order. In an ordering without a five-edge increasing path, every increasing trail of length six has one rigid configuration. That configuration is incompatible with equality.

## Proof

Fix an edge ordering of $G$, and assume for contradiction that there is no increasing simple five-edge path. Write $n=|V(G)|$ and $m=|E(G)|$.

**1. The shape of a long increasing trail.** An increasing trail uses distinct edges. In a five-edge segment of such a trail, a repeated vertex must be separated from its previous occurrence by exactly four edges: separations one and two would require a loop or a repeated edge, and separations three and five would give a closed odd walk of length at most five, hence a triangle or pentagon.

Every five-edge segment must therefore contain a square. Two squares cannot start one or two positions apart along the same trail. For offset one, the first edge of the first square equals the last edge of the second. For offset two, write the overlapping squares as

$$v_0v_1v_2v_3v_0,\qquad v_2v_3v_0v_5v_2.$$

The vertices $v_0,v_2$ are distinct and have three distinct common neighbors $v_1,v_3,v_5$; any coincidence among those neighbors repeats an edge. This gives a forbidden $K_{2,3}$.

A seven-edge trail has three consecutive five-edge segments. Their square starts must belong respectively to $\{0,1\},\{1,2\},\{2,3\}$, which cannot all be met without two starts one or two positions apart. Consequently, every increasing trail has length at most six.

Furthermore, a six-edge increasing trail must have its square start at position one. It has the form

$$v_0,v_1,v_2,v_3,v_4,v_1,v_6,$$

where the six vertices $v_0,v_1,v_2,v_3,v_4,v_6$ are distinct. Indeed, another four-edge return would overlap the middle square by one or two positions; a six-edge return would repeat the first edge as the last, and shorter or odd returns are ruled out above.

The suffix $v_2,v_3,v_4,v_1,v_6$ is a simple four-edge path. Among the other vertices of this suffix, $v_2$ can be adjacent only to $v_3$ and $v_1$: the chords $v_2v_4$ and $v_2v_6$ would create a triangle and a pentagon, respectively. If an edge incident to $v_2$, other than $v_1v_2$, occurred before the third trail edge $v_2v_3$, its other endpoint would be outside the suffix. Prepending it would produce an increasing simple five-edge path, a contradiction.

Thus, at any cut between the second and third edges of a six-edge increasing trail, exactly one processed edge is incident to $v_2$.

**2. A two-sided trail potential.** After the first $t$ edges have been processed, let $L_t(v)$ be the longest increasing trail ending at $v$ using only processed edges, and $R_t(v)$ the longest increasing trail starting at $v$ using only unprocessed edges. The empty trail is allowed.

Their concatenation is an increasing trail, so

$$L_t(v)+R_t(v)\leq6.$$

When the next edge is $uv$, write $a=L_t(u)$, $b=L_t(v)$. The two updated values are exactly

$$\max(a,b+1),\qquad \max(b,a+1).$$

All other values are unchanged. The sum of the values increases by $\max(2,|a-b|+1)\geq2$. The analogous statement holds for $R_t$ when the order is processed backwards.

This is the classical longest-trail potential underlying the Graham–Kleitman bound; the exact one-sided recurrence is also given in Kovács, Lachnitt and Szeider (Lemma 1 and Algorithm 1). Applying it from both ends of the order gives, for every cut,

$$6n\geq\sum_v(L_t(v)+R_t(v))\geq2t+2(m-t)=2m\geq6n.$$

Hence equality holds throughout. In particular:

- $L_t(v)+R_t(v)=6$ for every $v,t$;
- just before processing any edge, its two endpoint values of $L$ differ by at most one;
- $L_m(v)=6$ for every $v$.

If $L_t(v)=2$, then $R_t(v)=4$. Concatenating maximum trails of these lengths gives the rigid six-edge trail from step 1 with $v=v_2$. Therefore exactly one processed edge is incident to $v$ at this cut.

**3. The first edge gives a contradiction.** Immediately after the first edge, both its endpoints have $L=1$ and exactly one processed incident edge. Fix one of them, $v$.

It can never attain $L=2$: attaining that value would require another incident edge to have been processed, contradicting the preceding property. Nor can it jump directly from $L=1$ to $L=3$. Such a jump would require meeting a neighbor with pre-edge value $L=2$, because the endpoint values differ by at most one. That neighbor retains value $2$ after the edge, yet now has two processed incident edges, another contradiction. A larger jump is impossible for the same endpoint-difference bound.

Consequently $L_m(v)=1$, contradicting $L_m(v)=6$. This proves the theorem. □

## The exact cube value

Hypercubes are bipartite, and any pair of distinct vertices has at most two common neighbors: this follows directly from their Hamming distance. Thus $Q_6$, which is six-regular, satisfies the theorem and has altitude at least five.

Kulamarva's Theorems 4 and 15 establish Cartesian subadditivity and $f(Q_4)=3$, respectively. Ordering the $Q_4$ edges before the $Q_2$ edges in $Q_4\square Q_2$ gives the existing upper bound

$$f(Q_6)\leq f(Q_4)+f(Q_2)=3+2=5.$$

Together the bounds give $f(Q_6)=5$.

Combining the new lower bound with De Silva et al.'s bound and Kulamarva's upper bound now yields, for $d\geq6$,

$$\max\left(5,\left\lceil\frac{d}{\log_2 d}\right\rceil\right)
\leq f(Q_d)\leq\left\lceil\frac{3d}{4}\right\rceil.$$

In particular, the lower bounds for every dimension from six through sixteen increase by one relative to Kulamarva's Table 1. The exact values in dimensions seven and eight remain undetermined here.

## Two quantitative consequences

For a graph satisfying the forbidden-subgraph conditions, an edge ordering with no increasing five-edge path has at most $3n-1$ edges. Repeatedly discovering a path and removing one of its edges therefore certifies at least

$$\max(0,m-3n+1)$$

distinct increasing five-edge paths. Deleting all five edges instead gives at least $\max(0,\lfloor(m-3n)/5\rfloor+1)$ pairwise edge-disjoint such paths.

Every six-dimensional face of $Q_d$ contains an increasing five-edge path. Any such simple path uses at least three coordinates and thus lies in at most $\binom{d-3}{3}$ six-faces. Counting faces gives at least

$$\left\lceil\frac{2^{d-6}\binom d6}{\binom{d-3}3}\right\rceil
=\left\lceil\frac{2^{d-6}\binom d3}{20}\right\rceil$$

distinct increasing five-edge paths in every edge ordering of $Q_d$, for $d\geq6$.

## Reproducibility

The proof above is analytic and does not rely on computation. Run `python3 verify.py` (standard library only) for independent finite checks of the local trail configurations, the two-sided potential recurrence, and Kulamarva's upper-bound ordering. The script creates an explicit $Q_6$ ordering CSV and checks the absence of an increasing six-edge simple path. `expected-output.txt` records a successful run.

The [literature comparison](references.md) distinguishes the established trail machinery and upper construction from the new lower bound. Priority remains subject to further literature review and independent mathematical scrutiny.
