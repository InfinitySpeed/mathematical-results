# Exact extension of OEIS A348469 from 100 to 200

[The public b-file](https://oeis.org/A348469/b348469.txt) stops at
n=100. An exact computation reproduces all public values and finds
100 additional terms for n=101,…,200. The endpoints of the extension
are a(101)=905 and a(200)=3587. This is a result for the lattice
points obtained by intersecting a disk with the square grid, not
a claim about maximal squares among all arbitrary n-point lattice sets.

## Completeness

The [OEIS definition](https://oeis.org/A348469) restricts to circles
with at least three boundary lattice points, or small perturbations
excluding a consecutive boundary block. This is compatible with every
finite nonempty disk cut S of the lattice. Indeed, the set of centers
satisfying ||c−a||²≤||c−b||² for every a∈S and b∉S is a polytope.
Each comparison is affine; two sufficiently distant lattice points
in each coordinate direction give a bounding box, and only finitely
many comparisons can matter in that box. The original center has
strict inequalities, so the polytope is full-dimensional. A vertex
has two independent active comparisons, giving at least three distinct
tied lattice sites. All active ties have the same radius, since the
ordering constraints put all included sites no farther away than
all excluded sites. A small perturbation toward the original center
strictly separates the tied included from the tied excluded sites
by a line perpendicular to the perturbation. Thus the excluded
ones form one cyclically consecutive boundary block. This is a direct
application of order-k Voronoi geometry, not a claim of novelty of that
method; see [Edelsbrunner et al.](https://pmc.ncbi.nlm.nih.gov/articles/PMC11602814/).

For a disk with n selected lattice points, their Voronoi unit cells
cover the disk of radius max(r−sqrt(2)/2,0) about its center.
Thus r≤sqrt(n/pi)+sqrt(2)/2<10 when n≤200. The inequality also
holds in limits of arbitrarily small perturbations. Normalize the
center by lattice symmetries to 0≤cy≤cx≤1/2. All boundary points
are then inside the integer box used by check.py. An exhaustive
integer circumcenter calculation enumerates all triples in this
box, including nonprimitive ones, skipping collinear triples.
For every resulting circle, examine all consecutive boundary
blocks of every permitted size (the complementary set is also
consecutive). Count squares by using each opposite-vertex pair as
a diagonal, testing the other two vertices exactly; divide the
number of accepted diagonals by two. This yields the desired maxima.

Run 'python3 check.py'; only the standard library is needed.
Output lists all n=1,…,200, with the trivial a(0)=0 separately.
The original search used edge-based counts and a separate exact
replay used the diagonal method included here; the results agreed.
