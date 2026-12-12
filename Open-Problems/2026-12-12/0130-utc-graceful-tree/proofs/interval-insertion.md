# Contiguous leaf insertion: exact arbitrary-width characterization

Let the old graceful labels be 0,…,n−1. Insert k slots at cut L, where L is from 0 to n inclusive, by shifting every existing label ≥L upward by k. Old edge difference d becomes d+k if its edge spans this cut, otherwise stays d. Since every d appears once, an old-edge collision occurs exactly when a crossing d has noncrossing d+k≤n−1. Accordingly, the crossing differences must be an upper segment in each residue class modulo k (possibly empty).

Assume no old collision. In each residue class exactly one difference of the enlarged target 1,…,n+k−1 is missing. It is the first crossed difference in that class, or the largest new difference in that class if no old edge crosses. Thus if the k missing differences are consecutive t,…,t+k−1, the crossing differences before insertion must be exactly the full interval t,…,n−1. Conversely this full suffix gives exactly that consecutive missing interval.

For k new leaves all attached to old label r, the differences contributed by the inserted slots are consecutive with minimum L−r for r<L, otherwise r−L+1. This minimum does not depend on k. Therefore the width-k operation is graceful **iff** the one-leaf operation at the same cut and root is graceful. The extreme-label controls follow by inserting one slot at the opposite end.

This equivalence fails when the new slots need not be consecutive. For the four-vertex star with edges 0–1, 0–2, 0–3, root old label 2, the five single-slot cuts all fail. But two slots at 1 and 3 allow old labels (0,2,4,5), and the root at 4 receives new neighbors 1 and 3. Old lengths are 2,4,5 and new lengths are 3,1. Hence no one-step induction from this precise labeled root can even start, yet a two-step simultaneous extension works.

A different noncomposability obstruction: the six-vertex graceful tree with edges 0–5, 0–4, 2–5, 1–3, 0–1 individually supports an insertion at either extreme label (as all graceful labelings do), but no increasing old-label embedding on eight vertices works when one leaf is attached to each extreme. The independent replay tries every set of old ranks and both assignments of leftover ranks.

These results limit an induction strategy; they are not counterexamples to the Graceful Tree Conjecture, a new all-tree verification range, or priority claims. No graph property beyond fixed graceful labeling is presumed. If targets or old labels can be rearranged, a different argument is needed.
