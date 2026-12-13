# A finite structural exclusion at order 41: one high vertex of degree 14

This note excludes the case of one high-degree vertex (x), of degree
14, with exactly two edges among its neighbors. It does not exclude
all one-high-vertex graphs or increase the global order bound.

Let (V=N(x)) and let (U) consist of the remaining 26 vertices.
Assume there is no simple cycle of length 4, 8, 16, or 32. The edges
within (V) form a matching: two meeting edges would give a 4-cycle
through (x). No vertex of (U) has two different neighbors in (V),
also by the 4-cycle through (x). Precisely (2cdot14-2cdot2=24)
edges go from (V) to (U). Thus 24 vertices of (U) are marked by
their unique neighbor in (V); they have degree two within (U). The
other two are unmarked and have degree three within (U). Each mark
can occur at most twice, since its vertex in (V) already meets (x).

**Length-four equality.** The marks of any two marked endpoints of a
simple four-edge path in (U) must agree. If they differ, the path and
the four edges from its endpoints through the two marks and (x) form
a simple 8-cycle. In particular a path of nine marked vertices is
impossible: positions 0, 4 and 8 would have the same mark. A cycle
component of (U) without unmarked vertices must be a triangle:
4 and 8 are forbidden; on a cycle of length (kge5), the equality
under advancement by four gives mark classes of size at least
(k/gcd(k,4)), which can be at most two only at (k=8).

The two degree-three vertices must lie in the same component, by the
handshake lemma in each component. Suppressing all degree-two vertices
in that component leaves a connected cubic multigraph on two vertices.
It is a theta graph (three parallel paths) or a barbell (one loop at
each end of a bridge path). Every corresponding path or loop in the
original graph has length at most nine, since its internal vertices
are all marked; loop lengths are at least three, and in the theta
case at most one path can have length one. The leftover vertices must
be divisible into disjoint triangles.

The finite enumeration comprises 54 theta and 84 barbell length
profiles. Of those, 22 and 39 contain a forbidden cycle; the other
32 and 45 force a mark onto at least three vertices. The Python check
enumerates actual simple paths and cycles and uses union-find.
The independent JavaScript check uses explicit theta/barbell cycle
lengths and the degree of the length-four equality graph. Both
return no survivors.

```sh
python3 trials/h1-degree14-t2-shapes.py
node trials/audit-h1-degree14-t2.mjs
```

The same endpoint argument and length cap apply to other profiles
of the one-high-vertex case. This finite exclusion only uses the two
unmarked vertices of the degree-14, two-edge profile.

## Two more completely excluded profiles

The marking and length-four equality extend to degree d and t matching
edges inside the hub neighborhood. There are 40-d vertices in U,
2d-2t marked vertices of degree two in U, and 40-3d+2t unmarked vertices
of degree three in U. Each mark occurs at most twice; at most d-2t marks
can occur twice. The cases (d,t)=(14,3) and (12,0) each have four
unmarked vertices. Suppress every degree-two vertex in each component
that has an unmarked vertex. The resulting union is a cubic multigraph
on the four unmarked vertices, allowing loops and parallel edges. The
components without unmarked vertices are triangles, as above.

All eight multigraph types are enumerated up to vertex permutation.
A core edge is replaced by a path of length 1 through 9, with length
at least three for a loop and at most one unit path per parallel
class. The length cap follows from the same nine-marked-vertex
obstruction. Sorting lengths in each parallel class loses no graph.
The recorded profile counts can still include repeats from
automorphisms of a core; these do not affect completeness.

| Profile (d,t) | Forbidden-cycle rejections | Length-four equality rejections | Survivors |
| --- | ---: | ---: | ---: |
| (14,3) | 125,744 | 76,093 | 0 |
| (12,0) | 164,003 | 105,049 | 0 |

The C++ replay enumerates cubic multigraphs by residual valence and
tests simple cycles in the expanded graph. The independent JS replays
enumerate multigraphs by pairing stubs and check cycles by weighted
cycle lengths in the core. Both check length-four paths directly.
The C++ replay also reproduces zero survivors for (14,2), with
oriented barbell loop lengths and hence a larger raw profile count
than the specialized unordered replay above.

```sh
g++ -O3 -std=c++20 trials/h1-one-high-cubic-core.cpp -o check-core
./check-core 3 14
./check-core 0 12
node trials/audit-h1-degree14-t3.mjs
node trials/audit-h1-degree12-t0.mjs
```

At degree 14, zero matching edges are impossible by cardinality
(28 distinct marked vertices would be needed in a set of size 26).
For one matching edge all 26 are marked, so U would be a disjoint
union of triangles, impossible. Thus at degree 14 only t=4,5,6,7
remain after these exclusions. Other hub degrees are not closed.

## Degree 14 with four matching edges

There are six unmarked vertices. Suppression now gives 31 cubic
multigraph types. The expanded-graph C++ replay and an independent
weighted-core C++ replay agree on all counts:

| Forbidden-cycle rejections | Length-four equality rejections | Remaining profiles |
| ---: | ---: | ---: |
| 17,299,301 | 3,949,903 | 1 |

The independent replay constructs multigraphs by stubs and tests
forbidden cycle lengths by sums of subdivision lengths, instead of
finding cycles in the expanded graph. The last profile has five
isolated triangles and one component with subdivision lengths
recorded in the attached survivor logs.

For that profile, the base SAT input fixes all edges in U and the
four matching edges in V. It leaves every legal attachment of a
marked vertex of U to V free. To remove redundant relabellings,
orient each singleton-label pair by its smaller mark, order the
pairs by their first marks, and order the six double-capacity labels
by their smallest marks. Any legal attachment can be renamed in
this way. The standalone proof adds only negatives of explicit
simple dyadic cycles. An independent checker validates every added
clause and the LRAT checker then proves the augmented input UNSAT.

```sh
g++ -O3 -std=c++20 trials/h1-one-high-cubic-core.cpp -o check-core
g++ -O3 -std=c++20 trials/audit-h1-degree14-t4-weighted.cpp -o check-weighted
./check-core 4 14
./check-weighted 4 14
tar -xf degree14-t4-last-lrat.tar.xz
base=trials/h1-degree14-t4-last/survivor
python3 trials/audit_eg41_augmented_2111.py "$base.cnf" "$base-augmented.cnf"
lrat-trim "$base-augmented.cnf" "$base.lrat"
```

The expected LRAT result is `s VERIFIED` with exit 20. This also
excludes t=4: at degree 14 only t=5,6,7 remain. The full one-high-vertex
case remains open in this computation.

[Marked-path continuation](marked-path-continuation/) excludes three
more profiles with hub degree and matching count (12,1), (12,2),
and (14,5). It includes explicit contradictory path pairs and
seven standalone LRAT rechecks of the last fixed-U profiles.
[Unused-neighbor reservation](degree-14-witness-reservation.md) analytically
excludes the final matching sizes 6 and 7. The unique-high-vertex
case with hub degree 14 is therefore closed. The full one-high-vertex
case and the unrestricted order-41 problem remain open.
