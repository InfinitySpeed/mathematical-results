# A maximum-degree bound for graphs without 4- or 8-cycles

**Theorem.** A finite simple graph on n vertices with minimum degree at least 3 and without simple cycles of lengths 4 or 8 satisfies

    Δ(G) ≤ floor(15(n−1)/38).

At order 41 this excludes maximum degrees 16 through 20, which the elementary bound Δ≤floor((n−1)/2) permits. The theorem is a structural restriction, not a proof of the Erdős–Gyárfás conjecture or an increase of the verified order.

See the [refinement to 9/23](degree-refinement.md) and the [stronger 5/13 bound](degree-refinement-5-over-13.md), which use the definitions and lemmas below.

## Proof

Fix a vertex v of degree d. Write A=N(v), let B be the vertices at distance two, put C=V(G) minus ({v}∪A∪B), and write H=G[B∪C]. The graph G[A] is a matching plus isolated vertices: a two-edge path within A would close through v to give a 4-cycle. Every vertex x in B has exactly one neighbor p(x) in A, its parent, because two would give a 4-cycle via v. Every vertex of A has at least one child in B, since its neighbors outside B consist only of v and possibly its matching partner.

A vertex of B is **good** if its parent has only one child. Write Q for the set of good vertices, D=(B minus Q)∪C, s=|B|−d, and c=|C|. At most s parents have two or more children, so

    |Q|≥d−s,      |D|≤2s+c.                     (1)

The parent p(x) of a good x has a partner r(x) in G[A]; otherwise p(x) would have degree only two. Say good vertices x,y are mates if p(y)=r(x). This is a partial matching on Q.

### Short-path rules

All paths below are simple, not necessarily induced. Their internal paths through A and v are disjoint from H.

1. If x,y∈B have distinct, matched parents that are not partnered to one another, they cannot be endpoints of a two-edge H path. The path from x to y through p(x), its partner, v, the partner of p(y), and p(y) is six edges; the four A vertices are distinct, so the two paths form an 8-cycle. In particular a two-edge H path with good endpoints forces them to be mates.
2. A three-edge H path from a good x to y∈B forces p(y)=r(x). Since x is its parent's only child, p(y)≠p(x); if p(y)≠r(x), close via x–p(x)–r(x)–v–p(y)–y to obtain an 8-cycle.
3. No four-edge H path starts at a good vertex x and ends in B: its endpoints' parents are distinct (p(x) has only one child), so closing through their parents and v gives an 8-cycle.
4. Good mates cannot be adjacent in H: the edge between them and the matching edge between their parents give a 4-cycle.

### Good components and their contacts

By rule 1, every vertex of H has at most two good neighbors, as any two must be mates. By rules 1 and 4, G[Q] is triangle-free. It has no three-edge path on good vertices, since by rules 1 and 2 its first endpoint would have two mates. Hence its components are isolated vertices, edges, or paths on three vertices.

Let Y be the isolated good vertices, X=Q minus Y, S the set of vertices in D with a neighbor in X, E the number of vertices in two-vertex components of G[Q], and R the number of three-vertex components of G[Q]. Each vertex u∈S has exactly one good neighbor: if it sees x∈X and some other good y, then x,y are mates by rule 1. Take a good neighbor z of x, distinct from y by rule 4. Rule 2 on z–x–u–y makes z also a mate of y, a contradiction.

Each vertex of B has degree at least two in H, having just one neighbor in A and none at v. Therefore each leaf of a nontrivial component of G[Q] has a neighbor in D, called a contact. Distinct leaves have distinct contacts because each contact belongs to S and sees only one good vertex; choose one per leaf. A three-vertex component y–a–x has mates y,x as leaves. Any contact u of x must lie in C, because otherwise the path y–a–x–u would force p(u)=r(y)=p(x), whose unique child is x. The analogous statement holds for y. Thus

    |S|≥E+2R=|X|−R,

and the contacts of those three-vertex components occupy 2R distinct vertices of C.

Let Z be the vertices of D minus S with two neighbors in Y. For w∈Z, its two neighbors y1,y2 are mates. Each yi has another neighbor z in D minus S, since yi has degree at least two in H. This z must be in C: otherwise the three-edge path from the other mate through w, yi, z would force p(z)=p(yi), whose unique child is yi. No y belongs to two of the pairs associated with Z: its mate would be the same, yielding a 4-cycle on the two contacts and the two mates. Thus these pairs give 2|Z| distinct incidences from Y to C. In particular, if at most M vertices of C have any Y-neighbor, then |Z|≤M (each supports at most two such incidences). Counting the at least two incidences per vertex of Y gives

    2|Y|≤|D|−|S|+M.                            (2)

### Capacity of C for two-vertex components

For each good x in a two-vertex component x–y, choose one witness t∈C via a short path, as follows. If x has a neighbor in C, choose it (type 1). Otherwise choose a contact u∈B minus Q for x. If u has a neighbor in C, choose it (type 2, with path x–u–t). Otherwise u has in H a neighbor z≠x, which is not good because u∈S and sees just x in Q. Rule 2 on y–x–u–z gives p(z)=r(y).

The edge x–z is impossible: rule 2 on y–x–z–u would give p(u)=r(y)=p(z), and the vertices p(u),u,x,z would form a 4-cycle. Now z must have a neighbor in C. If not, it would have an H-neighbor w≠u in B. We just excluded w=x, and w=y would force adjacent good x,y to be mates by rule 2 on x–u–z–y. Any other w∈B yields the forbidden path y–x–u–z–w by rule 3. Thus choose t∈C adjacent to z (type 3, with path x–u–z–t).

The witnesses have the following capacity properties.

* There is at most one short witness (type 1 or 2) at each t. Two type 1 witnesses contradict the unique good neighbor of the contact. Two type 2 witnesses from x,x' via their distinct contacts u,u' give the path x–u–t–u'–x', forbidden by rule 3. If types 1 and 2 coincide at t, with good endpoints x' and x, then x–u–t–x' forces x,x' to be mates. If in the same component, they are adjacent, impossible by rule 4; otherwise extend to a good neighbor of x' in its own component, violating rule 3. These same arguments forbid coincidence of a short witness and one of the chosen contacts of a three-vertex component.

* In a type 3 witness, the predecessor z of t is in B minus Q, with parent r(y), where y is the unique good neighbor of x in its component. This predecessor is not in S: it cannot see x as shown above; another X neighbor x' would make x–u–z–x' a path forcing x,x' to be mates. They cannot be in the same component (the two vertices there are adjacent), and otherwise extending to a good neighbor of x' gives the forbidden four-edge path.

* Two type 3 witnesses at the same t must have the same predecessor. If distinct predecessors had the same parent they would form a 4-cycle via t and that parent. If their parents were distinct, both are matched and rule 1 on z–t–z' would make the parents partners. But then p(z')=p(y), whose sole child is the good y, whereas z'∈B minus Q. Thus the predecessor, and hence y (uniquely determined by r(y)=p(z)), is fixed at t. Its unique neighbor x in the two-vertex component is then also fixed. There is at most one type 3 witness at any t.

* No type 3 witness can coincide with a chosen C contact of a three-vertex component. If x' is that contact's good leaf, the path x'–t–z would force p(x') and p(z) to be partners by rule 1 (the parents are different as x' has a parent with a unique child and z is not good). This would give p(x')=p(y), and hence x'=y, impossible since they belong to different components.

Let L be the number of distinct witnesses for the E good vertices in two-vertex components. These properties give E≤2L and L+2R≤c. Furthermore none of the L+2R reserved C vertices has any neighbor in Y. For type 1 and chosen direct contacts this is the unique good neighbor property of S. For types 2 and 3, extending by an edge to a Y vertex would give, respectively, a forbidden four-edge path from x's good neighbor y (prepend y–x) or a forbidden four-edge path from x into B. In both extensions all vertices of the path are distinct since the last vertex is in Y and the internal B vertices are in D. Thus in (2) we may use M=c−L−2R.

### Finish

By (1)–(2) and |S|≥|X|−R,

    2|Q|≤|D|+c−L−2R+|X|+R
         =|D|+c+E+2R−L
         ≤|D|+c+L+2R
         ≤|D|+2c
         ≤2s+3c.

Hence d≤s+|Q|≤2s+3c/2. Since s+c=n−1−2d, rearrangement gives 5d+c/2≤2(n−1) for every vertex v, as claimed. ∎

## Improvement to 15/38

Use the same notation. A *petal* is a triangle of H contained in B with a good vertex x as its center. Its two other vertices are bad, because in any triangle with two good vertices the two-edge path would make them mates, contrary to rule 4 on their edge.

Choose one petal per good vertex that belongs to a petal. Different chosen petals cannot share both terminals (their two centers and two shared terminals give a 4-cycle). They cannot share just one terminal either, because the path between the centers through the other two terminals and the shared terminal would be a four-edge path forbidden by rule 3. Therefore all their terminals are distinct.

No bad parent a∈A can be the parent of two chosen petal terminals. Two terminals of a single petal have a common good center, so sharing a parent would give a 4-cycle. For terminals in two distinct petals, let b and b' be the parents of the other terminals in their respective petals; each differs from a by the preceding observation. If b=b', use the paths of length two through the good centers joining the two terminals within each petal. Along with the two edges through a and the two edges through b this gives a simple 8-cycle. If b≠b', use the direct edge between the terminals in each petal to obtain a six-edge path from b to b' through a, which closes through v to give a simple 8-cycle. Thus the number of good vertices with a petal is at most half the number of bad parents, hence at most s/2.

We claim that the number of good vertices **without** a petal is at most 3c. First, each such x has H-distance at most four to C. Otherwise choose a three-edge simple path x–u–z–w in B by starting at x and extending without backtracking (the vertices of B each have at least two neighbors in H). Returning to x at the third edge is impossible since x has no petal. Rule 2 gives p(w)=r(x). Take a neighbor of w other than z: its being x would give a 4-cycle, and its being u would give the second length-three path x–u–w–z, with p(z)=p(w)=r(x), yielding the 4-cycle u–z–p(z)–w–u. Any other B neighbor gives a four-edge path from x into B, forbidden by rule 3. Thus there must be a C neighbor, a contradiction. This proves the claimed distance bound, including if C is empty.

For each good vertex without a petal, choose one shortest H path to C, calling its endpoint t its witness. Each internal vertex of such a path is in B. For fixed t∈C we prove it is chosen by at most three starts. In each path the length is its start's distance to **all of C**, not merely its distance to t.

* **A length-three path x–u–z–t is present.** Then z is t's only B-neighbor. Indeed another such neighbor z' gives the simple 8-cycle v–p(x)–x–u–z–t–z'–p(z')–v. Here z' differs from u and x because the path from x to C was shortest; p(z') differs from p(x) because x is its parent's only child. All length-three starts at t therefore pass through z. Distinct second vertices u,u' would give a forbidden four-edge path x–u–z–u'–x' between their good starts (the start of any length-three path to C cannot be either second vertex, which is distance two from C). Thus the second vertex u is fixed and there are at most two such starts, because u has at most two good neighbors. If z is good, there is at most one length-three start, since each is its mate by the two-edge path to z; then there is at most one length-one start (z). If z is not good there is no length-one start. In either case there is at most one length-two start: any such x' must use the intermediate vertex z; if x'≠u, then x–u–z–x' forces x' to mate x. If u is itself another valid length-two start, u and x' would be mates as two good neighbors of z, which would give x' two mates. If u is not a valid start, the uniqueness of x's mate alone proves the same cap. Finally no length-four start can share t: its predecessor is z, so by rule 2 the parent of z is the matching partner of the length-four start's parent. In particular p(z) is matched. Rule 1 on x–u–z makes p(z)=r(x), since p(x) has only one child and z differs from x. Injectivity of the A matching thus makes the putative length-four start equal x, which chose a shorter path. Hence the total is at most three.

* **A length-four path x–u–z–w–t is present and no length-three path is present.** Its predecessor w has p(w)=r(x) by rule 2. Two distinct predecessors w,w' of length-four paths at t cannot have the same parent (that would give a 4-cycle). If they have different parents then both parents are matched and rule 1 on w–t–w' forces them to be partners. It would follow that p(w')=p(x), so w'=x, impossible because x has distance four to C. Hence the predecessor and the length-four start (by injectivity of A matching) are unique at t. A length-one start x' at t must be w: if distinct, the two-edge path x'–t–w and rule 1 force x'=x (their parents cannot already agree as x' is an only child). A length-two start x' must use intermediate vertex w: if its intermediate vertex u' differs from w, the three-edge path x'–u'–t–w is simple (x'≠w because they have different distances to C) and by rule 2 forces x'=x. But the only good neighbor of w that could be a length-two start through w is z: a good neighbor outside x,u,z would extend the path x–u–z–w to a forbidden four-edge path into B, while x or u as a neighbor would shorten x's distance to C. Therefore the total is at most three.

* **Only lengths one and two occur.** There are at most two length-one starts at t since it has at most two good neighbors. All length-two paths at t share the same intermediate vertex u: otherwise a simple four-edge path between their good starts violates rule 3. There are thus at most two length-two starts (both would be good neighbors of u). If both types had two starts each, take either length-two start x and choose a length-one start x' distinct from u. The path x–u–t–x' makes x' the mate of x, but the other length-two start is already the mate of x by their two-edge path through u. This is impossible; so the total is at most three.

We have established the claimed witness capacity. It follows that

    |Q|≤s/2+3c,  hence d≤(3/2)s+3c.

The first proof above gave d≤2s+(3/2)c. Take one quarter of the new upper bound plus three quarters of the old one; both coefficients become 15/8. Thus d≤(15/8)(s+c)=(15/8)(n−1−2d), or 38d≤15(n−1), as claimed. ∎

## Context

The elementary C4-free neighborhood bound Δ≤floor((n−1)/2) is recorded in the [Olsen research repository](https://github.com/mcolsen/erdos-gyarfas). [Carr](https://arxiv.org/abs/2508.19302) proves the existence of a 4- or 8-cycle under the different hypothesis that the global diameter is two. [Ducoffe and Dumitru](https://arxiv.org/abs/2609.28594) give edge and cubic-vertex bounds on minimal Erdős–Gyárfás counterexamples. [Daniel Garcia](https://arxiv.org/abs/2609.04686) reports exhaustive results for the smallest order without 4- and 8-cycles. A preliminary search found no earlier statement of this maximum-degree bound; this is not a claim of independent peer review or exhaustive priority verification.
