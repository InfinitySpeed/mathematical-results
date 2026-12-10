# Fixed vertices for order-five automorphisms of Ramsey (4,6)-graphs

A Ramsey (4,6)-graph contains neither a four-clique nor an independent
six-set. On 36, 37, 38 and 39 vertices, respectively, such a graph with
an automorphism of order five can have at most **6, 7, 8 and 9** fixed
vertices. Equivalently, every such automorphism moves at least 30
vertices.

This is a finite structural exclusion, not a change to the 36–40 interval
for R(4,6). The [earlier prime-order restriction](../r46-large-prime-symmetry/)
covers order at least seven. The published exclusion of vertex-transitive
graphs by [Goedgebeur and Van Overberghe](https://doi.org/10.1016/j.dam.2021.10.023)
does not exclude these nontransitive fixed-point cases.

## Three-pentagon lemma

If three orbits of size five each induce a pentagon and their union is
four-clique-free, the union has an independent four-set. This holds under
the assumption that the order-five automorphism rotates each orbit.

To verify the finite lemma, label each orbit by Z/5 so the automorphism
adds 1. Its cycle joins vertices at offsets ±1 or ±2; globally changing
all cyclic coordinates lets the first offset be ±1. The edges between
two orbits are specified by a subset of the five directed offsets.
If any union of two orbits has an independent four-set, there is nothing
to prove. Otherwise enumerate the subsets for each pair for which that
pair union has neither a four-clique nor an independent four-set.
Enumerate all compatible triples of masks, drop any triple with a
four-clique, and check for an independent four-set. The direct Python
checker visits 13,000 triples, with 3,875 four-clique-free. The C++ replay
uses canonical cyclic rotations for the masks from the first orbit and
a different bitset clique-search algorithm. It additionally discards
triples already known to have an independent five-set. No triple in
either replay lacks an independent four-set.

## Fixed points and the four-orbit case

Let F be the fixed set, f its size, and s the number of moving orbits.
Then n=f+5s. The degree of any vertex is between n−25 and 17: its
neighborhood is a (3,6)-graph and its nonneighbors other than itself
are a (4,5)-graph. We use the classical values R(3,6)=18, R(4,5)=25,
R(4,4)=18, R(4,3)=9 and R(3,5)=14 as listed in
[Small Ramsey Numbers](https://www.cs.rit.edu/~spr/ElJC/ejcram18.pdf).

A moving orbit is an independent five-set or a pentagon (the only
remaining circulant, K5, is forbidden). Every fixed vertex is adjacent
to all or none of any moving orbit. If a moving orbit is independent,
every outside vertex must have a neighbor there, so each orbit vertex
is adjacent to every fixed vertex and to at least one vertex in every
other orbit. For an individual outside orbit those degrees are constant
by rotation, and the two orbits have equal size. Thus f+s−1≤17.
When f≥16 and 36≤n≤39 we have s≤4, so f+s−1=n−4s−1≥19:
all moving orbits are pentagons.

Write A_i⊆F for vertices attached to pentagon i. Each A_i is independent,
as an edge in it and an edge of the pentagon would make a four-clique.
Thus |A_i|≤5. If s=1, the graph on F outside A_1 has independence
number at most three (the pentagon provides two more independent
vertices); by R(4,4)=18 this gives f≤22, impossible at n≥36.
If s≥2, the union of any two orbits has an independent three-set by
R(4,3)=9. The fixed vertices outside A_i∪A_j thus have independence
number at most two and number at most eight, so f≤18. For f≥16 we
are left with s=4.

By the three-pentagon lemma, the fixed vertices outside the union of
any three A_i form a clique of size at most three. In particular at
most three fixed vertices have no attachments. For any i, the fixed
vertices attached only to i belong to both that clique (omit i) and
the independent set A_i. So at most one fixed vertex attaches only
to each i. Total attachment memberships are then at least
2f−2·3−4=2f−10, but at most 4·5=20. This gives f≤15 and contradicts
f≥16. On 36–39 vertices f≡n mod 5, so the resulting caps are 11–14.

## Refinement with five moving orbits

There are four possibilities f=11,12,13,14 when s=5. We exclude
all of them. First suppose one orbit is independent. Every fixed
vertex is adjacent to all five of its vertices. Therefore F is
triangle-free. There cannot be a second independent orbit: F has
a red edge, so any red edge between two independent orbits, both
complete to F, gives a four-clique. If the two orbits are anticomplete
they form an independent ten-set. The other four orbits are pentagons.

Here each vertex of F has at most five neighbors in F by triangle-freeness
and the forbidden independent six-set. With no pentagon attachment its
degree would be at most ten, below the minimum n−25≥11. It cannot attach
to three pentagons, because together with the independent orbit they
already give 20 neighbors. Thus each fixed vertex is attached to one
or two pentagons. As above, the vertices attached only to i are
simultaneously in A_i and in a red clique, by using the independent four
vertices from the other three pentagons. There is at most one such
single attachment per index. Write a for their total number.

For a pair of indices i,j, any vertices attached to exactly i and j
have no neighbors in the two other pentagons, whose union has an
independent triple by R(4,3)=9. Thus at most two such double attachments
are possible, since they are all independent. If a single attachment
to i or j exists, it is nonadjacent to every double attachment to
that pair, by the independence of A_i or A_j; hence the pair can
host at most one double attachment. Across six pairs this bounds
the count of double attachments by 6+binom(4−a,2). Also the four
pentagons have at most 20 total fixed attachments. We have

    f ≤ min(floor((20+a)/2), a+6+binom(4−a,2)) ≤ 10

for 0≤a≤4. Thus there is no independent orbit.

If all five orbits are pentagons, every fixed vertex has at least one
attachment, since an unattached vertex has degree at most f−1, whereas
the minimum degree is n−25=f. Let a_1 and a_2 count the fixed vertices
with exactly one and exactly two attachments. If we omit orbits i and j,
the vertices attached only to i, only to j, or to both and no others,
occur in a fixed clique of size at most three by the lemma. Those
attached only to i together with those attached to exactly i and j
are also an independent subset of A_i, so their combined size is at
most one; likewise for j. Thus a_1≤5 and consists of one vertex per
occupied index, and a_2≤binom(5−a_1,2). For integers 0≤a_1≤5 this
gives 2a_1+a_2≤10. Summing attachments gives
3f−2a_1−a_2≤25, hence f≤11.

It remains to rule out f=11 in this case. If a fixed vertex belongs
to at least three attachment sets, pick three of its attached orbits.
Their union is triangle-free, since any triangle in the union extends
to a four-clique with the fixed vertex. These 15 moving vertices
therefore contain an independent five-set by R(3,5)=14. Any red
neighbor of the fixed vertex in F would have a disjoint attachment
set (by independence of each A_i), and would extend that five-set
to an independent six-set. Thus every fixed vertex with at least
three attachments is isolated inside F.

If a_1>0, the bound on a_2 gives a_1+a_2≤7, so there are at least
four isolated vertices. Exactly four would require all seven other
vertices to form a clique, and five or more leave an independent
six-set (use any other vertex if there are exactly five). These are
impossible. If a_1=0, the membership inequality gives a_2≥8. Among
these double attachments at least ceil(2a_2/5)≥4 share a pentagon and
form an independent four-set. If a_2 is 8 or 9, two more isolated
vertices give an independent six-set. Finally if a_2=10, every
attachment pair is occupied and the remaining fixed vertex attaches
to at least three pentagons. Take three of its attached pentagons.
They contain an independent five-set as just proved. The vertex
attached to exactly the complementary pair extends it to six.
All cases have been excluded.

## Replay

Run python3 verify.py and g++ -O3 triple.cpp -o triple && ./triple.
Both finite checks are exhaustive for their stated predicates.
This is not a Lean formalization of the full statement.
