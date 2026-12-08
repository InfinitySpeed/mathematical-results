# The 5/13 maximum-degree bound

Superseded by [the 3/8 maximum-degree bound](degree-refinement-3-over-8.md).

For any finite simple graph on n vertices with minimum degree at least 3 and
no simple cycles of length 4 or 8,

    Δ(G) ≤ floor(5(n−1)/13).

This strengthens the elementary C4-free bound floor((n−1)/2). At n=41 the
allowed maximum drops from 20 to 15. It is not a proof of the Erdős–Gyárfás
conjecture and does not increase the currently verified order.

Use the notation of [the underlying proof](degree-bound.md) and
[the contact-charge addendum](degree-refinement.md). The latter shows
d≤2s+c. Here we improve the petal complement bound from 3c to 2c.

The classification in the underlying proof assigns each good vertex without
a petal a shortest H path to C, at most four edges long. Fix its endpoint t.
We check at most two such paths can use t.

* If a length-three path x–u–z–t uses t, z is its only B-neighbor, all other
  length-three paths at t share u and z, and no length-four path at t is
  possible, as proved in the underlying note. There is at most one
  length-two start there, as also shown in that note. If z is good, there
  is only one possible length-one start (z) and only one length-three start
  (x), with x and z mates. A length-two start x' different from u would be
  another mate of x by the three-edge path x–u–z–x'; it cannot be z because
  it has distance two to C. If instead u is a length-two start, the three
  good vertices x–u–z form a three-vertex path component of G[Q]. Its leaf
  x has a C contact, contrary to its distance three. Thus when z is good,
  there is no length-two start. If z is bad, there is no length-one start.
  Two length-three starts x and y would be mates via their common
  intermediate u; a length-two start x' ≠ u would be forced to mate both,
  while a length-two start u itself would make x and y leaves of a
  three-vertex good component and hence adjacent to C. Thus in this case
  two length-three starts preclude a length-two start as well.

* If a length-four path x–u–z–w–t uses t and no length-three path does, the
  underlying proof shows that this length-four start is unique, that any
  length-one start must be w, and that any length-two start must be z. But
  z and w cannot both be good: the two-edge path from x to z and the
  three-edge path from x to w would make x mate to both. Thus there are
  at most two starts at t in total.

* If only lengths one and two occur, there are at most two starts of
  either length, and the length-two paths share their intermediate u, as
  before. If there are two length-one starts and a length-two start x,
  choose a length-one start x' distinct from u. The path x–u–t–x' forces
  x' to mate x, yet x' already mates the other length-one start by their
  two-edge path through t. This is impossible. If there are two length-two
  starts x and y and one length-one start x', first suppose x'≠u. Then
  x–u–t–x' makes x' mate x, but x already mates y via u. If x'=u, then
  x–u–y is a three-vertex good component, whose leaves each have a C
  contact, contrary to their distance two. This rules out the other
  possible combination of three starts.

Thus at most 2c good vertices lack a petal. At most s/2 good vertices
have a petal by the disjoint-terminal/parent argument in the underlying note.
Using |Q|≥d−s gives

    d≤3s/2+2c.

Combine two thirds of this bound and one third of d≤2s+c to obtain
d≤5(s+c)/3. Since s+c=n−1−2d, this is equivalent to 13d≤5(n−1). ∎
