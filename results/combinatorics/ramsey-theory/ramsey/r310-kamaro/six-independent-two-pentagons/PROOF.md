# Six independent orbits and two pentagons (partial R(3,10) analysis)

Consider only a hypothetical triangle-free 9-regular Ramsey witness on 40
vertices with a free order-five action, exactly six independent orbits
and two induced pentagons. As shown by the preceding mixed-orbit
reduction, each independent orbit is anticomplete to at least one of the
two pentagons. Any link to the other has weight at most two because a
vertex of a triangle-free graph cannot touch adjacent pentagon vertices.

## Weight 1 between the pentagons: eliminated

The pentagon degree relation requires exactly six independent-orbit
neighbors per vertex of either pentagon. This uses all six independent
orbits at their maximal total weight two, so each pentagon has precisely
three independent orbits attached with weight two each.

Fix one pentagon P and its three independent orbits A, B and C. Label
each orbit by Z/5; take the internal pentagon step of P to be 1. Its
two offsets from each of A, B and C differ by ±2, so translate the
three independent labels individually to make the three masks {0,2}.
An edge between any two of A, B, C has allowed offsets contained in
{1,4}: offsets 0, 2 and 3 would make a triangle with P. Separately
translate the labels of the second pentagon Q so its matching to P
has offset 0. Take the vertices
- {0,2} from each of A, B, C;
- {1,3} from P;
- {0,2} from Q if its internal step is ±1, or {0,4} if its internal
  step is ±2.

These are ten independent vertices: differences within the selected
positions for A, B, C are 0, ±2, and their neighbors in P lie in
{0,2,4}. A, B, C miss Q. P and Q choose disjoint labels under their
matching, and both selected pentagon pairs avoid their cycle edges.
The explicit argument agrees with an exhaustive 54-mask check.
This rules out all eight (103 labelled) former weight-one profiles.

## Weight 2 between the pentagons: filtered, not eliminated
The normalized pentagon steps coincide (take both to be 1), with
P-to-Q mask {0,2}. Degree and the missing-pentagon condition give each
pentagon an independent triple of touch weights 1,2,2. In either
triple normalize all masks to P individually, as {0}, {0,2}, {0,2}.
The directed masks from the singly attached orbit to either double
are nonempty subsets of {1,2,4}; the edge between the double-attached
ones uses a nonempty subset of {1,4}. Among 87 triangle-free assignments
of those three edges, 51 contain a ten-set in the five-orbit window
and 36 survive. Explicit enumeration over each pentagon's independent
subsets and the first two independent orbits takes *all* available
vertices of the third independent orbit; this is exact for each tuple.

Enforcing existence of a surviving local mask pattern in both halves
cuts 175 labelled degree profiles to 135. The 39 unlabelled quotient
classes are counted using the two swaps of the double-touch orbits and
the exchange of pentagons. Cross-half configurations are not settled.
R(3,10) globally stays 40 or 41. No claim of novelty or external submission.
