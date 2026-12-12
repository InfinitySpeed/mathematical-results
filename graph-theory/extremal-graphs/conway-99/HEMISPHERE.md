# Rooted independent sets and conflicts between opposite signs

12 December 2026 · Unrefereed

For each root of a hypothetical srg(99,14,1,2), at least **25 of the 128**
ways of choosing one neighbor from each matched pair extend to an independent
set of size **14**. At a root in at least **14 grids**, some choice extends
to **15**. This refines [Cinna Davis's transversal
proof](https://github.com/1337isnot1337/conway-99/blob/main/research/independent-sets/hemisphere.md)
([project](https://itsdavis.com/projects/conway-99/)). We count conflicts
between opposite signs before averaging.

## Exact edge counts

The neighbors of a root form seven matched pairs. Each of the 84 far vertices
is labeled by its two near neighbors. These are nonmates and every such label
occurs once by the common-neighbor conditions. Given a transversal T of the
seven pairs, take H on the 21 labels avoiding T. Call a pair of labels
incompatible if one contains the mate of an element of the other.

Each far vertex has 12 far neighbors. For each of its two anchors the edge
to that anchor has a unique triangle tip, necessarily far. These tips are
distinct by uniqueness of the label. Thus 84 of the 504 far edges share
an anchor, and the other 420 have disjoint labels. The latter edges split
into 140 far triangles, since a shared-anchor edge has its tip near.

Write s for the number of incompatible shared-anchor edges. Among disjoint-label
edges write f for the number with one mate conflict and d for the number
with two. Each label has only one opposite label, so d ≤ 42.

For a far vertex x and one of its anchors a, the mate of a is nonadjacent
to x. Their two common neighbors are a and exactly one far vertex (the
other anchor is not adjacent to the mate). Summing over the 168 choices
of x and a counts each individual mate conflict in both directions. Hence

    s + f + 2d = 84.

A compatible shared-anchor edge occurs in 16 choices, a compatible
disjoint-label edge in eight. Incompatible edges never occur. Therefore

    Σ e(H) = 16(84−s) + 8(420−f−d) = 4032−8s+8d.

## Triangle penalty and consequences

The three labels of a far triangle are pairwise disjoint. A diagonal
(two mate conflicts) consumes both signs of two axes, so the third
label cannot conflict with either endpoint. Thus the number b of
incompatible triangles satisfies 3b ≥ f + 3d = 84−s+d.
Every compatible triangle occurs in exactly two choices. Consequently

    Σ t(H) = 2(140−b)
    Σ (e(H)+3t(H)) ≤ 4704−6(s−d) ≤ 4956.

For any graph with n vertices, m edges, t triangles and independence
number a, we have m+3t ≥ 6n−13a. The triangle-free case is
[Radziszowski and Kreher](https://repository.rit.edu/article/643/).
Induct on n. If a triangle contains a vertex of degree at least three,
delete that vertex. The left side drops by at least six and the
independence number cannot increase. Otherwise a triangle is an
isolated component. Removing it decreases the left side by six and
the right side by five.

Here n = 21. A choice with a ≤ 6 costs at least 48, so at most
floor(4956/48) = 103 choices fail to extend T to size 14.
If all choices had a ≤ 7, their total cost would be at least
128 × 35 = 4480. Thus **s−d ≥ 38** suffices for size 15.
Each grid through the root uses a distinct four-label cell with
four sign-changing edges and no diagonals. At 14 or more grids
s ≥ 56 and d ≤ 2(21−14) = 14, giving cost at most 4452.

The [small check](hemisphere_check.py) enumerates allowed label overlaps
and relaxed integer counts. It does not construct an SRG or prove that
every root has s−d ≥ 38.


