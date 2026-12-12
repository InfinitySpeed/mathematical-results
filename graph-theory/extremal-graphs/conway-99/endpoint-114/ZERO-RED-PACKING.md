# Zero-red packing and exact score certificates at 114 grids

12 December 2026 · InfinitySpeed · Unrefereed

**Result.** At the putative 114-grid endpoint, there are at most **34 red triangles**, and at most **one standard point**. Of the 93 parameter slices in the refinement, 82 are now excluded; 11 remain without a certificate of impossibility. No claim of a bound of 113 is made.

We use the [endpoint geometry](README.md), the [red-line compatibility relation](RED-LINE-COMPATIBILITY.md), and the [joint line counts](JOINT-LINE-COUNTS.md). A red line is a triangle in six grids, and a zero-red point belongs to no such line. A type-11 grid has one red line in each direction; types 12 and 13 are analogous. No core is possible at this endpoint.

## Packing zero-red points

In a mixed grid a zero-red point occurs precisely where neither line through it is red, by the crossing rule from [RED-FILTER](../RED-FILTER.md). Thus a type-11 grid has four zero-red points, in a square, and a type-12 grid has two, on one line. The crossing rule also says that at a zero-red point any second mixed grid through it must share one of its axes: disjoint axis pairs are impossible because the first grid already has a red line off the point in both directions. The shared axis is a full common line.

- In a type-11 grid, either line through a zero-red point has two zero-red vertices and one nonzero-red vertex. For a type-12 grid, the line containing its zero-red pair has the same property. The *other* line through a zero-red point in a type-12 grid has two one-red vertices on its rich parallel section, and cannot be shared with a type-11 grid or with the zero-pair line of another type-12 grid.
- Two type-12 grids also cannot share the latter, one-zero line with each other. At either of its one-red points the same unique red line would lie in both grids, giving a second common line. Consequently any pair of type-12 grids sharing a zero-red point shares its entire zero-red pair and line.
- When two of these grids share the line with two zero-red points, the third point $p$ of the line has two red axes, one perpendicular to the shared line in each grid. These are distinct, since sharing two lines would identify the grids. The third grid through the two red axes is mixed. It has no zero-red point in either of the first two grids, since it meets each in its respective red perpendicular.
- If an original grid is type 12, its red perpendicular through $p$ has two other points on the two rich red lines. Neither can contribute a second red perpendicular in the third grid: that would reuse a rich red line that is [exclusive](../bound-117/README.md) to the original mixed grid. If an original grid is type 11, the same argument applies to the single other intersection with the red parallel to the shared line: its second red axis already forms the original grid with the perpendicular. This bounds the corresponding red count in the third grid by one for an original type 12, and two for an original type 11.

Two type-12 grids sharing a zero-red pair thus require a third grid of type 11, and at least six zero-red points total. A type-11/type-12 pair sharing a zero-red point requires a type-11 or type-12 third grid, and at least six zero-red points total. Two type-11 grids sharing a zero-red point require a type-11 or type-12 third grid (a core is forbidden), and at least eight zero-red points: six in their union, two in the third. Hence for $Z\le5$ their zero-red sets are all pairwise disjoint; at $Z=6,7$ there is at most one type-11 grid, and if there is none the type-12 pairs are disjoint, since an overlap forces a type-11 grid.

## Five zero-red neighbors per standard position in a type-12 grid

Fix a type-12 grid $G$ at a standard red/red position $p$. Label the two red columns and the single red row. Each of the five off-grid axes at $p$ has two exterior neighbors $x,y$. Suppose both are on a red triangle. Exactly as in the [red-free-neighbor construction](README.md), at $x$ and $y$ the two grids on this off-grid axis respectively furnish two perpendicular lines through the point. A red axis there has to be one of these, so the two perpendiculars span a grid $Q_x$ or $Q_y$ disjoint from $G$.

Each of the matchings $G\leftrightarrow Q_x$, $G\leftrightarrow Q_y$ transports the row and column through $p$. The other red column also transports: its image is either a line or an independent triple, but no independent triple is disjoint from the transported parallel column. A transported red triangle gives an extending prism. The third parallel column then transports as the complement of the first two. By the [transport obstruction](../bound-117/README.md), the bijection is not a rook isomorphism: an isomorphism cannot have three extending lines with a crossing. Thus there are four transported lines, and the bijection is an exceptional swap of the two remaining row labels in one column, after aligning the row and column labels. **The exceptional column cannot be red.** Indeed the proof of that obstruction at the intersection of the exceptional column and preserved row only uses three extending lines: these two crossing lines and an intact column. At that intersection the off-row/off-column $2\times2$ array is matched identically, the matching-edge tip is forced to be universal among the eight other tips, and the intact extending column supplies the second common neighbor on one of its incident tip edges. The three required extending lines exist if the exceptional column is one of the two red columns.

The grids $Q_x,Q_y$ are disjoint from each other as well. They meet the common row bridge in its two different parallel lines, and likewise the common column bridge. Thus their intersection misses both lines through $x$ in $Q_x$. Any remaining point of $Q_x$ has a neighbor on the row through $x$, which already has its matched neighbor in the row through $y$ in $Q_y$, excluding this last intersection.

The matching $Q_x\leftrightarrow Q_y$ agrees with the identified positions along both red columns of $G$ and its red row. For the two lines through $p$ this follows from the common bridge grids. For the other red column, let it meet the red row at $q$. The images of $q$ sit in the same perpendicular triangle through $q$ in the common row bridge. Each of the two grids completing the other red column's prism therefore contains both that column and this perpendicular triangle, so the two completions are the same grid. All three of the matching prisms between $Q_x,Q_y$ consequently extend. Thus this third bijection is not a rook isomorphism either, and must swap the two remaining positions in the nonred column. Each pair of the three grids swaps those two positions, while the two positions inside each column are adjacent. Their six vertices therefore induce $K_{3,3}$, whose same-side pairs have three common neighbors, contrary to $\mu=2$.

Thus every off-grid axis contains at least one zero-red neighbor of $p$. Two standard positions in the same grid force ten different zero-red neighbors by perfect domination. In different type-12 grids they force at least eight: their neighborhoods can have at most two common vertices. The exact enumeration uses these weaker, universally valid counts. The second exact score model uses the simpler five-per-position row only on the nine replayed slices where there is at most one standard point.

## Adjustment of the exact count model

For a line $L$ through $v$, let its adjusted score be
\[
D(L)+4-\sum_{w\in L\setminus\{v\}}r(w).
\]
It is nonnegative, and its sum over the seven lines through $v$ is exactly $28-2r(v)$, using $\sum_{L\ni v}D(L)=(Ar)(v)-2r(v)$. The joint line histogram makes these sums exact in each vertex class, zero, one or two red axes. It also binds a red line's counted two-red vertices to its score type. For zero- and one-red vertices the adjusted scores of nonred lines obey the same threshold/excess budget argument as before, now separately by vertex class and after deducting the one red adjusted score where applicable.

The second model makes the moment equality exact: the joint line types give $r^TAr$ through the sum of $(\sum_{v\in L}r(v))^2-\sum_{v\in L}r(v)^2$ over all lines. It also counts edges between two-red vertices: each mixed grid contributes the clique on its red/red positions (no core), with no repeats since the red axis pair determines that grid. If only one mixed grid is present these are all two-red vertices, so the edge count is exact. For $Z\le5$ the disjoint zero sets give the sum of their internal edge counts as a lower bound. If a single type-12 grid uses all two zero-red and both two-red vertices, its zero pair is adjacent and there is no edge from it to its two-red pair.

The new certificates also allow floor rounding: if a nonnegative rational combination of the current rows proves an integer expression is less than $k+1$, append its bound by $k$. The final step is a standard rational contradiction. Every multiplier, column comparison and floor is checked with integers.

Run the prior proofs with [verify-joint-counts.py](verify-joint-counts.py), then:
```sh
python3 endpoint-114/replay-zero-red.py
```
The latter reports the exclusions by the zero budget and the two exact score models and lists the residual slices. It needs only Python's standard library. The endpoint remains open.

## A spectral constraint for the remaining slices (not used in the certificates)

Suppose a $K$ group contains exactly $K+1$ red lines, and has five triple-red grids whose parallel red triples each use only lines with $t=1$. The five triples are disjoint as collections of lines. The union of the three match neighborhoods of *each* triple comprises all $K+1$ lines of the group. Between any two chosen triples, each line has therefore exactly one full match: two would supply an extra common matched red neighbor to a matched pair. The matches between the triples are perfect matchings on the three positions. Within and across these triples there are no intersections or singleton cross edges among the red lines: the auxiliary relation of [joint line counts](JOINT-LINE-COUNTS.md) is constant across the three members of a triple, and there is already a full match between each pair of triples.

Identify the positions of the other four triples via their matches to the first triple. Every remaining permutation is a derangement of three letters, since a fixed point would create a new red match triangle, forbidden by $t=1$. The permutations are thus cyclic shifts by $+1$ or $-1$. Their signs form a tournament without directed triangles (a directed triangle would give three consistent shifts and another red match triangle), so the tournament is transitive. Index the last four triples in that order. Write $C$ for the red match graph on the five triples. The integer vector
\[
v=(-1,1,0,\ 0,1,-1,\ -1,1,0,\ -1,1,0,\ -1,0,1)
\]
has sum zero, $v^Tv=10$ and $v^TCv=12$. Lifting it to a constant on each of the fifteen red lines, zero elsewhere, gives adjacency Rayleigh quotient $2+12/10>3$, contradicting the nonconstant eigenvalue bound of the original graph. Thus there are at most four such triples in any saturated $K$ group. This forbids one previously found integer count profile, not the whole parameter slice; it is not included in the certified total above.
