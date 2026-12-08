# A further maximum-degree refinement: 9/23

The following local count strengthens the first bound of the accompanying note
[degree-bound.md](degree-bound.md) from
d≤2s+3c/2 to d≤2s+c. Combined with that note's petal inequality
d≤3s/2+3c, it gives

    23d ≤ 9(n−1).

Use the notation and short-path rules from the accompanying note.

Let U be the union of the 2R chosen C contacts of leaves of the three-vertex
good path components and the C-neighbors of those contacts. If u is such a
contact for a leaf x of the component y–a–x, it has at least two other
neighbors, all in C: any one in B would give a forbidden four-edge path
y–a–x–u–z. The C-neighborhoods of two chosen contacts cannot intersect, since
a shared neighbor would make a forbidden four-edge path between their good
leaves through the two contacts. Consequently |U|≥4R.

No vertex of U has a Y-neighbor: this was already established for a chosen
contact u, while, for its C-neighbor z, the path x–u–z–y' would force a Y
neighbor y' to be the mate of leaf x, whose mate is actually leaf y of the
same three-vertex good component.

The set U is disjoint from the E witnesses used for the two-vertex good
components. This was already shown for the chosen contacts themselves. For
their C-neighbor z, a type-1 witness x'–z would make x–u–z–x' a three-edge
path forcing its ends to be mates, impossible as x belongs to a three-vertex
component and its mate is the other leaf y. A type-2 witness x'–u'–z would
make x–u–z–u'–x' a forbidden four-edge path (u'∈B, u∈C). A type-3 witness
x'–u'–z'–z would make x–u–z–z' a three-edge path forcing
p(z')=r(x), whose sole child is leaf y, impossible since z' is bad.

Let L be the number of distinct E witnesses and J=E−L the number of witness
collisions (each uses one type-3 and one short witness, with at most two
witnesses per vertex). In a collision, write the type-3 witness path as
x–u–z–t and let y be x's neighbor in its two-vertex good component. Then
p(z)=r(y), and any short witness at t starts at y. For type 1, use rule 1
on the path from its start to z through t, whose ends have distinct matched
parents as z is bad and the start is good. For type 2, use rule 2 on the
path from its start through its contact and t to z (the contact lies in S
and z does not). Thus the short start is y in both cases.

The predecessor z of a collision sees no Y vertex b. In the type-1 case,
both x–u–z–b and y–t–z–b would force b to mate their first vertices, x and y,
impossible. In the type-2 case, y–u'–t–z–b would violate rule 3, where u' is
the contact of the short witness. Distinct collisions use distinct z:
p(z)=r(y) fixes y, which fixes x and thus its chosen witness. Hence the
set D minus S contains at least J vertices without a Y-neighbor.

Recall that Z consists of the vertices of D minus S with two Y-neighbors.
Their required auxiliary Y-to-C incidences can use none of the |U| reserved
vertices or the L witness vertices, so |Z|≤c−|U|−L. The refined incidence
count gives

    2|Y|≤|D|−|S|−J+c−|U|−L,
    2|Q|≤|D|+c+E+4R−J−|U|−L≤|D|+c≤2s+2c,

where the second line uses |S|≥|X|−R, |X|=E+3R, J=E−L and |U|≥4R.
Consequently d≤s+|Q|≤2s+c. Taking three fifths of this inequality and two
fifths of d≤3s/2+3c gives d≤(9/5)(s+c)=(9/5)(n−1−2d), as required.

This concerns possible counterexamples only. It does not settle the
Erdős–Gyárfás conjecture or raise the smallest possible order.
