# A local deletion rule for four-vertex cubic path components

Let G be a lexicographically minimum Erdős–Gyárfás counterexample, H
its vertices of degree at least four, and L all its cubic vertices.
Consider a connected component of G[L] that is a path p0,p1,p2,p3.
The endpoints have two neighbors in H and the two inner vertices have
one each. Deleting the path does not change any remaining vertex in L.
The remainder is nonempty since the endpoints have high neighbors.
If it had minimum degree at least three, it would be a smaller
counterexample. Thus some h in H loses at least degree(h)-2 neighbors.

An h cannot be adjacent to two path vertices at path distance two:
those three consecutive path vertices and h would form a 4-cycle.
Every triple of positions among these four contains a distance-two pair.
Consequently h can lose at most two neighbors. It must therefore have
degree exactly four and neighbor two path vertices at distance one or
three. Equivalently, one of the pairs 01, 12, 23 or 03 shares a
degree-four high neighbor. This is stronger than banning direct C4s:
it also excludes positions with no overlap, or with all eligible overlaps
only at degree-five or higher vertices.

For fixed-M n=41 instances, the presence of the three path edges between
two L2 endpoints and two L1 inner vertices uses all their low degrees,
hence by itself makes this an isolated component. The extra clauses
condition on those three edges and require one of the four witnesses.
Their helper variables are full Boolean conjunctions of degree-four and
incidence literals. The finite control checks 28,800 neighborhood and
degree patterns against direct degree calculation after deletion.
These clauses are separate from the independent plain SAT proofs for
three m=13 instances. No speedup or general order bound is inferred.

More generally, on the vertices of any connected component C of G[L],
form the graph D(C) joining distinct pairs with a common neighbor inside
C. If one high vertex saw such a pair, the two edges through it and the
two edges through their common neighbor would form a simple C4.
Thus its neighbors in C are an independent set in D(C). If C can occur,
some high vertex of degree at most alpha(D(C))+2 must attach to C at least
degree(h)-2 times. This follows by exactly the same deletion argument
and does not rely on the order-40 published verification.

For a path on k vertices, D(C) is the union of paths on ceil(k/2) and
floor(k/2) vertices (the two parity classes), so its independence number is
ceil(ceil(k/2)/2)+ceil(floor(k/2)/2). For an induced cycle on k≥3 vertices,
D(C) is one cycle C_k if k is odd, or two cycles C_(k/2) if k is even and
k≥6. In particular an isolated cubic triangle cannot occur; an isolated
5-cycle or 6-cycle requires a degree-four witness. These are structural
conditions, not closures of graph order 41.
