# A finite exclusion for one-puncture flip-geodesic escape

**Certified:** for every strictly convex hull with at most ten vertices and one interior point in general position, every arc common to two straight-line triangulations belongs to every shortest flip sequence between them. The first possible hull size is therefore **at least 11** (12 points including the puncture). This is a lower bound, not an exact threshold. Pournin–Wang establish existence for sufficiently large balanced instances; choose large odd regular hulls and generic central punctures to stay in general position. The bounded order-11 sample below does not exclude order 11.

## 1. Complete reduction to binary bracelets

List the directions of the n rays from the puncture to the hull vertices, plus their n opposites. No two coincide by general position. Mark actual directions by 1, opposite directions by 0. Opposite directions lie exactly n positions apart in this circular list: the open half circle between a direction and its opposite contains one of each other antipodal pair. Thus the resulting length-2n binary word x satisfies x[i+n]=1-x[i].

The circular word determines the order type up to hull relabeling and mirror symmetry. For hull triples, cyclic order determines orientation. For a triple involving the puncture, the sign is determined by whether the second actual ray lies before or after the antipode of the first along the counterclockwise circle. Conversely the signs give the insertion position of each antipode relative to the actual rays, and the antipodes themselves have the actual-ray cyclic order. This reconstructs the list of marks, up to rotation and reflection.

Take the first differences y[i]=x[i] xor x[i+1]. They are n-periodic and their weight in one period is odd, by the antipodal identity. Conversely every odd-weight length-n word y integrates to such a word x, uniquely up to complement; complement is a rotation by n. Reflections and rotations act dihedrally on y. The puncture is interior precisely when the genuine rays do not all lie in an open semicircle, equivalently there is not just one run of ones in x. The excluded case is exactly weight one in y. Every remaining word can be placed in n antipodal pairs of evenly spaced directions, choosing one actual ray per pair and taking the hull points on the unit circle. This realizes the order type with no collinear triple.

Consequently the classes are **binary bracelets of length n and odd weight at least three**. Write phi for Euler's totient. Their count is

```
( sum_{d|n, n/d odd} phi(n/d)*2^(d-1) + R(n) ) / (2*n) - 1
R(n) = n*2^((n-1)/2)            if n is odd
       (n/2)*2^(n/2)            if n is even.
```

A rotation with d cycles fixes only repetitions n/d times: odd total weight is possible exactly for odd repetition factor. A reflection with one fixed position, or with two, gives respectively 2^((n-1)/2) or 2^(n/2) odd assignments, and a reflection with none gives zero. Remove the single weight-one orbit. This is a Burnside computation, not a claim of priority for the bracelet formula. Alternatively fix the first ray, cut the direction circle into two halves, and interleave upper rays and reflected lower rays inside the first half. An interleaving is valid exactly when some L occurs before a U: the gap from the last upper to first lower then is less than pi, and all other gaps already are less than pi. This gives 2^(n-1)-n labelled interleavings before dihedral reduction. Integer rational-circle coordinates verify the signs independently.

## 2. Complete finite computation

For each order type, a triangulation has n variable arcs (all n hull sides are fixed). Enumerate n pairwise noncrossing interior arcs, or independently enumerate the puncture link and triangulate the disjoint pockets along the boundary. The link encloses the puncture exactly when all its consecutive angular gaps are less than pi. Adjacent triangulations differ in one arc. A separate checker reconstructs each geometric flip by taking the two empty incident triangles, and confirms the same neighbors throughout the complete census.

From a source s, traverse BFS layers. Let M(v) be the triangulation's mask. The arcs present on **every** shortest s-to-v path are M(v) intersected with the intersection of this answer over its shortest predecessors. To track the arcs that can individually be kept by **some** shortest path, replace predecessor intersection with union. Initialization is M(s) for both. Thus there is no need to enumerate shortest paths. Independently, a fixed-arc BFS distinguishes two states (has left the face or has not yet left), and a BFS requiring the arc tests ordinary retention.

| Hull n | all dihedral types | summed triangulations | summed flip edges | strong failures |
|---:|---:|---:|---:|---:|
| 3 | 1 | 1 | 0 | 0 |
| 4 | 1 | 3 | 2 | 0 |
| 5 | 3 | 30 | 39 | 0 |
| 6 | 4 | 132 | 246 | 0 |
| 7 | 8 | 912 | 2,208 | 0 |
| 8 | 11 | 4,341 | 12,834 | 0 |
| 9 | 22 | 31,033 | 108,402 | 0 |
| 10 | 33 | 166,220 | 667,767 | 0 |

All 83 complete types total 202,672 triangulations and 791,498 flip edges; about 445 million unordered source-target comparisons. There are also no weak failures in this range. Independent geometric flips checked all 791,498 edges and all adjacencies. The crossing-clique and pocket enumerators can be independently compared through order 9; the separate two-layer BFS checked 167,934 endpoint-pair/common-arc triples by complete replay through order 7, and 898 more in order 8, plus 911 in order 9. Exact sign and pocket comparison ran through order 9 in those replays. At n=11 all 62 types were generated but only the first 1,200 sorted-mask sources per type were compared to later targets. That is 74,400 sources and 1,313,102,400 endpoint comparisons; no observed failure, **not an exclusion**.

## 3. Two general tools

**Small perturbative hull extension.** Replace one hull ray by two very close consecutive hull vertices, retaining the old vertex v and putting a new vertex w just outside the hull by one of v's hull edges. This can be done without losing any hull vertex, in general position, so that v and w have the same orientation relative to every pair of other points. Also no third point lies inside any triangle vwx: as w tends to v, those finitely many triangles tend to segments vx, with no other point on any such segment.

In every fine triangulation, vw is a hull edge. It has exactly one common neighbor because any triangle on it with both other edges present has empty interior and must be its unique inside triangular face. Merge w into v. Mapped edges with distinct endpoints do not cross, since the orientations for replacing w are the same; if two mapped edges now share v their interiors are disjoint by general position. Exactly two edges disappear (vw and one duplicate), giving the correct edge count for the coarse hull, so the image is a triangulation. Images of adjacent fine triangulations are equal or adjacent (at most one exchange). Adding the fixed ear along the old hull edge defines a section. Hence the section preserves all pairwise flip distances. Both types of escape propagate from a given witness to every larger hull size by this extension: lift a shortest escaping path for strong failure; for a hypothetical new shortest retaining path in the weak case, project and remove stutters to obtain a shortest retaining path in the original. Tested on 28 coarse order types, 19,145 fine states, 64,438 fine flips and 5,419 sections. Boundary deletion has earlier uses in related topological flip graphs; this argument explicitly checks straight-line geometry for the perturbative extension.

**No excursion of length at most five is geodesic.** In any straight-line flip graph on a general-position point set (not just one puncture), consider two endpoints containing an interior arc e with all intermediate states lacking e. Immediately after deletion and before insertion there is exactly one crossing edge f and g, respectively: the exchanged partner. If f and g differ, the two intermediary end states differ in one more edge exchange than the original endpoints, because all endpoint edges other than e are compatible with e. For a length-at-most-five excursion the intermediary ends differ in at most three exchanges, so the original endpoints differ in at most two arcs per side. If f=g and every interior state has only f crossing e, swap f back for e in each interior state, giving a shorter walk. Otherwise another crossing edge was introduced and then deleted among the at most three middle flips; at most two inserted arcs can survive to the intermediary endpoint. Thus the original endpoints again differ by at most two arcs per side.

Triangulations differing by two arcs per side have flip distance two. If a desired new arc crosses just one old arc, flip to it: the replaced set is noncrossing of the correct size, and the remaining exchange is one flip. Otherwise both desired arcs must cross both missing old arcs. Any segment crossing exactly those two old arcs must pass through their unique common triangle, and its endpoints must be the third vertices of the two outer triangles, since it cannot cross any other old edge. There is at most one such segment, a contradiction. This proves the short-excursion claim. It does not imply anything about larger possible escapes.

Four adaptive rounds: order-type reduction; complete small census; independent triangle/pocket and distance replay; extension and short-excursion analysis followed by the capped n=11 search. No exact first failure, degeneracy claim, weak existence theorem or priority claim.
