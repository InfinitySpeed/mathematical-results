# Equality in the Szeged–Wiener gap for graphs with a clique on n−3 vertices

[Zhang and Li (September 2026)](https://arxiv.org/html/2609.20025v1#S5)
proved the Szeged–Wiener gap bound η(G)≥2n for all 2-connected
n≥10-vertex graphs outside the three classical exceptions, and ask
in Problem 7 for a characterization of equality. That original
inequality is a published result; it is not claimed here.

**Partial characterization.** Among the graphs in Problem 7 whose
clique number is at least n−3, precisely two isomorphism types
attain equality for each n≥11:

1. The published family: the clique K_(n−2) plus a three-edge ear
   joining two distinct clique vertices.
2. The clique K_(n−3), with distinct anchors a,b, plus vertices
   u,v,w and precisely au,av,uv,uw,wb as extra edges.

At n=10 there are exactly four types in this subclass. The additional
two graphs, with vertex labels 0,…,9, have:
- clique 0,…,7 and extra edges (6,8),(7,8),(7,9),(8,9);
- clique 0,…,6 and extra edges (5,7),(6,7),(6,8),(6,9),(7,8),(8,9).
This is a computer-assisted partial classification, not the general
classification sought in Problem 7.

## Equality of the growing examples

The first is shown by Zhang and Li. For the second, direct deletion of
a,b,u,v,w in turn verifies 2-connectivity, along with trivial deletions
of other clique vertices. It has diameter 2 and 3n−11 nonedges, so
W(G)=binom(n,2)+3n−11. Put I=K_(n−3) minus the two anchors.
The Szeged per-edge factors for categories I–I, a–I, b–I, a–b,
au, av, uv, uw and wb are respectively
1, 3, 2, 6, 2(n−3), n−3, 2, 6 and 2(n−3). Thus
Sz(G)=binom(n−5,2)+10n−26=binom(n,2)+5n−11, giving η(G)=2n.
The families are different: the second has a degree-three vertex
for n≥10, while the first does not.

## Finite reduction and exact classification

Choose an (n−3)-clique. Its vertices fall into eight types according
to their adjacency mask to the three outside vertices. Each type is a
clique of true twins. Retain the distinctions empty, one, two, and
at least three. In a base template keep zero, one, two, or three
vertices per type and one per outside vertex. If necessary, increase
the retained size to ten by distributing the requisite extra vertices
among types that had at least three. All possible such distributions
are enumerated. The quotient graph retaining each nonempty type
determines distances between distinct types. To guarantee 2-connectivity
it suffices that the quotient is connected, and remains connected
after each singleton type is deleted. A deletion from a type with
at least two members leaves its quotient present. This yields exactly
the connectivity pruning used by the verifier.

A graph from an exceptional family cannot become nonexceptional
in this reduction, or vice versa. For a complete graph or one
missing one edge, all true-twin classes of size at least three
consist of universal vertices. In K_n^2, the size-two class of
universal attachments to the low-degree vertex cannot be grown or
shrunk by our rule; adding a twin to the larger clique class leaves
the same exceptional structure. At n≥10 the low-degree vertex is
distinguished and has no true twin.

For a pair of vertices a,b, call an edge good if one end is strictly
closer to a and the other strictly closer to b, than the opposite
ends. The standard equality Sz(G)=sum_(unordered a,b) g(a,b)
counts the same qualifying edge–pair incidences, now by vertex
pair rather than by edge. The gap is the sum of
g(a,b)−dist(a,b).

If a and b are members of a single true-twin clique, their
contribution to the gap is zero: only their joining edge is good.
For endpoints in different types i,j, use the quotient distances
to enumerate good quotient edges. A quotient edge incident to
i or j can be good only when the corresponding end is the
specific endpoint vertex, since any other clone would be at
distance one from it. Edges not incident to the endpoints have
one realization for each choice of their end vertices. Thus the
gap polynomial for this type pair is w_i w_j times the sum over
good quotient edges of the product of the weights at their ends
other than i,j, minus their quotient distance inside the
parentheses. Distinct from that subtraction, all bracket terms
are nonnegative. At any positive base weight the constant of
the bracket is nonnegative, because all edges of a geodesic
are good. Expanding in nonnegative extra clone counts therefore
gives nonnegative coefficients for the whole gap polynomial.
It is multiaffine, as each summand uses distinct types.

After subtracting 2n, only the constant and unary coefficients
can lose nonnegativity. The constant is nonnegative by
Zhang–Li. A unary coefficient is also nonnegative: grow only
that class arbitrarily, keeping the others fixed at their base
values, and apply the same published inequality. A negative
coefficient would eventually violate it. Thus only an equality
seed can extend into equality, and for each candidate growing
type test adding one vertex. In the actual enumeration no seed
had two different such types, so it suffices to check these
one-clone steps. If a single growable type has zero unary
coefficient then arbitrarily many clones of that type retain equality.

The independent verifier check.py tests 503,244 admissible base
templates, recognizes the four n=10 examples by true-twin
quotient isomorphism, and finds 39 labeled equality templates.
The only permitted growth is in the largest true-twin class of
one of the two infinite families. Run 'python3 check.py'; no
external packages are needed.
