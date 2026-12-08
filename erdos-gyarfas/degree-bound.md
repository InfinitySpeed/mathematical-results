# A maximum-degree bound for graphs without 4- or 8-cycles

**Theorem.** Let G be a finite simple graph on n vertices with minimum degree at least 3. If G has neither a simple 4-cycle nor a simple 8-cycle, then

    Δ(G) ≤ floor(4(n−1)/9).

In particular this is a necessary condition on every Erdős–Gyárfás counterexample, not just a minimal counterexample. It does not settle the conjecture. The elementary baseline Δ≤floor((n−1)/2) is recorded at https://github.com/mcolsen/erdos-gyarfas . Preliminary searches found no prior statement of the improved numerical bound; specialist literature review remains advisable. Ducoffe and Dumitru's https://arxiv.org/abs/2609.28594 bounds the number of degree-three vertices and the edges of a minimal counterexample, not the maximum degree above.

**Proof.** Fix any vertex v of degree d. Write A=N(v), B for the vertices at distance exactly two from v, C=V(G) minus {v}∪A∪B. Let H=G[B∪C]. Since a 4-cycle is absent, G[A] is a matching plus isolated vertices: a path p-q-r in A would give v-p-q-r-v. Every x∈B has exactly one neighbor in A, its parent p(x), since two neighbors would give a 4-cycle via v. Every a∈A has at least one child in B, since it is adjacent to v and at most one other vertex of A and has degree at least 3.

Let s1=|B|−d≥0 and c=|C|. A good vertex is a vertex of B whose parent has exactly one child; write Q for the set of good vertices, D=(B minus Q)∪C. Any parent of a good x has a partner r(x) in the matching G[A]; otherwise its degree would only be 2. Call distinct good vertices x,y mates when p(x) and p(y) are partners. Each good vertex has at most one mate, since its partner has at most one good child. At most s1 vertices of A have two or more children, so |Q|≥d−s1 and |D|≤2s1+c.

Here are three short cycle rules:
1. In H, a simple two-edge path from good x to good y forces x,y to be mates. If not, the path x-p(x)-r(x)-v-r(y)-p(y)-y is six edges, with all four A vertices distinct (the parent pairs are disjoint), and its interior is disjoint from H. The two paths give a simple 8-cycle.
2. Likewise a simple three-edge path in H from good x to good y forces mates; otherwise close it using the five-edge path x-p(x)-r(x)-v-p(y)-y.
3. Two mates are not adjacent: an H edge x-y would give the simple 4-cycle x-y-p(y)-p(x)-x.

By rule 1, any H vertex has at most two neighbors in Q (any two have to be mates). The graph G[Q] contains no triangle by rules 1 and 3 and contains no simple three-edge path: the first endpoint would be forced to have two mates, one at distance two and one at distance three along that path. Consequently its components are isolated vertices, isolated edges, or paths on three vertices.

Let X be the good vertices in the nontrivial components, Y=Q minus X, and S the vertices of D with a neighbor in X. Each w∈S has exactly one good neighbor. In fact if w sees x∈X and some other good y, rule 1 makes x and y mates. Select a good neighbor z of x, which is not y by rule 3. Rule 2 on z-x-w-y forces z to be another mate of y, a contradiction.

Each leaf of a nontrivial component of G[Q] has at least one neighbor in D: it has at least two neighbors in H (its sole neighbor in A was its parent and it is not adjacent to v), and only one neighbor in Q. The contacts for the two leaves of each component and for different components must be distinct, since a vertex of S sees exactly one good vertex. Every component has two leaves and at most three vertices, giving |X|≤3|S|/2.

Each isolated good vertex in Y has at least two neighbors in D, none in S by the preceding rule. Each vertex of D minus S sees at most two good vertices, so counting incidences gives |Y|≤|D minus S|. Summing, |Q|≤3|D|/2. With the earlier bounds this gives

    d ≤ s1+|Q| ≤ 4s1+(3/2)c ≤ 4(s1+c).
    s1+c = n−1−2d.

Thus 9d≤4(n−1) for every v. ∎

**Conditional search interpretation.** At n=41 the elementary cap is 20 and the new cap is 17. This rules out degrees 18–20 in any 41-vertex counterexample, but does not rule out an entire order or imply a new best lower bound on the order.

**Stronger conditional inequality.** The proof actually yields 9d+(5/2)c≤4(n−1), where c counts vertices at distance ≥3 from v (including vertices in other components). This stronger form can be encoded when BFS layers are explicit.

## Stronger bound: `12d+c≤5(n−1)`

Here c=|C| is the number of vertices at distance at least three, with the same definitions as above. In particular `Δ(G)≤floor(5(n−1)/12)`. At order 41 this is Δ≤16 instead of the elementary Δ≤20. The weaker bound above is retained as a checkpoint.

The same three-edge rule extends to a path in H from a good vertex y to a vertex z∈B not necessarily good: it forces p(z)=r(y). Indeed p(z)≠p(y) because p(y) has only one child. If p(z)≠r(y), the five-edge path via p(y),r(y),v,p(z) closes the 8-cycle. In addition, any four-edge simple H path from a good y to another vertex z∈B is impossible (their distinct parents give a four-edge closing path via v).

Let R be the number of three-vertex path components of G[Q], and E the number of vertices in its two-vertex components. A leaf x of a three-vertex path y-t-x cannot have a contact w∈D∩B, because y-t-x-w is a three-edge path and forces p(w)=r(y)=p(x), whose unique child is x. Both leaves must therefore have contacts in C. Choose one contact per leaf; for all X leaves these are distinct because every contact sees exactly one good vertex. Thus |S|≥E+2R=|X|−R. Also there are 2R distinct chosen contacts in C, so 2R≤c.

Among the E vertices y in edge components, at most s1 have a partner r(y) which is a parent with more than one child, because the partner map is injective and there are at most s1 such parents. For each remaining y∈X_edge, r(y) has a unique child (a good mate of y), since every A vertex has at least one child. Let x be the other vertex of y's edge, and take a D contact u of x. If u∈C, choose u as a witness. If u∈B, choose an H-neighbor z≠x of u, possible since every B vertex has at least two neighbors in H. This z cannot be good because u sees exactly one good vertex. If z∈B, then y-x-u-z would force p(z)=r(y), whose only child is good, an impossibility. Thus take z∈C as the witness.

All these witnesses are distinct, and disjoint from the chosen C contacts of the three-vertex path components. Direct-contact witnesses (the first kind) are distinguished because each is in S and sees its unique leaf x. If two indirect witnesses shared z∈C via u,u'∈B, x-u-z-u'-x' would be a four-edge H path between distinct good vertices (u,u' are distinct contacts), impossible. If an indirect witness z is also a direct-contact witness or a chosen three-vertex component contact for some distinct leaf x', then x-u-z-x' is a three-edge H path, so x,x' are mates. If x' is in the same component as x, it is the other vertex of x's edge, contradicting nonadjacency of mates. Otherwise take a good neighbor y' of x' in its own component, and x-u-z-x'-y' is a forbidden four-edge H path. This proves E≤s1+c−2R.

Finally let Z be the vertices of D minus S with two neighbors in Y. For w∈Z, its neighbors y1,y2 are mates. For each yi choose another H-neighbor z, which must be in D minus S because yi∈Y. In fact z∈C: otherwise the three-edge H path from the other mate through w, yi, z would force p(z)=p(yi), whose unique child is yi. No y belongs to two of these pairs (its mate would be the same and the two contacts and two mates would form a 4-cycle). Thus the witnesses give 2|Z| distinct incidences from Y to C. Each C vertex sees at most two good vertices, so |Z|≤c. The degree bound on D minus S together with the lower degree bound on Y now yields 2|Y|≤|D|−|S|+c.

Combining,
    2|Q| = 2|X|+2|Y|
          ≤ |D|+c+|X|+R
          = |D|+c+E+4R
          ≤ (2s1+c)+c+(s1+c−2R)+4R
          ≤ 3s1+4c.

Consequently `2d≤2s1+2|Q|≤5s1+4c=5(n−1−2d)−c`. Rearranging gives the asserted `12d+c≤5(n−1)`. No minimality assumption is used. ∎
