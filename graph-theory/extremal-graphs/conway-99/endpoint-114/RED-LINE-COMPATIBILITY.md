# Red-line compatibility at 114 grids
12 December 2026 · InfinitySpeed · Unrefereed

**Result.** In an SRG(99,14,1,2) with 114 induced rook grids, a red triangle is perfectly matched to at most **ten other red triangles**. More generally, if there is no core grid, the number of red lines perfectly matched to a given red line plus the number anticomplete to it is at most 23. The unrestricted grid bound remains 114.

We use the [endpoint restrictions](README.md) and [Davis's grid facts](https://github.com/1337isnot1337/conway-99/blob/main/research/grids-and-triangles/grid_intersections.md) ([project](https://itsdavis.com/projects/conway-99/)). A line is a triangle, red means contained in six grids, and a core has two or more red lines in each direction. For any line $L$ let $D(L)$ count red lines disjoint and joined to $L$ by a perfect matching; if $T$ is red, let $a(T)$ count red lines disjoint and anticomplete to $T$. The two terms count different sets of lines.

## Six exact readings of the same count

Every exterior point of a triangle has at most one neighbor in it, since the triangle edge already has its unique common neighbor. For a red $T$, its 36 adjacent exterior points are covered by the six grids through $T$, six points in each, with no overlap. The two parallel faces $U,V$ in each of these grids induce a triangular prism. From $A^2=12I-A+2J$, the exterior neighbors of $T$ each have three neighbors in that set, so there are no edges between the six prisms. A disjoint line perfectly matched to a red line lies in a unique grid with it: a matched square uses a red edge, hence is in a grid, and the original triangles are the unique triangles on its two opposite line edges.

Consider a grid with parallel lines $T,U,V$ where $T$ is red. Every red line $S$ anticomplete to $T$ is outside the grid. Its projections under the grid's perfect domination lie in the prism on $U,V$ and are distinct: two adjacent vertices of $S$ projecting to the same point would give their edge a second common neighbor, besides the third point of $S$. A prism has independence number two; hence two of the projected points are adjacent. The square with the corresponding red edge of $S$ belongs to a grid. Its opposite edge's triangle tip is the third projected point, by perfect domination. A triangle in the prism is $U$ or $V$. Conversely, a red line matched to $U$, other than $T,V$, is in a second grid through $U$, which meets the first grid exactly in $U$; its points cannot also see $T$ by domination. The sets matched to $U$ and to $V$ in this count are disjoint for the same reason. Therefore
$$
a(T)+2=D(U)-[U\text{ red}]+D(V)-[V\text{ red}].
\tag{1}
$$
In particular $K(T)=a(T)+D(T)$ is constant across two perfectly matched red lines. Also
$$
\sum_{L\ni p}D(L)=(Ar)(p)-2r(p),
qquad r(p)=\#\{\text{red lines through }p\},
\tag{2}
$$
because each red line not through $p$ having a neighbor at $p$ contributes exactly once via its unique parallel face through $p$.

## The component bound

Join two red lines when perfectly matched, and fix a component of constant $K\ge23$. In a grid with $T$ the only red line of its parallel class, $D(T)\le10$. The two nonred companions belong to at most four grids apiece (degree five is impossible), and each has only one red companion in this grid, so each has $D\le7$. Equation (1) would give $K\le22$, impossible. Thus every grid on a component line has two or three red lines in its parallel direction. The lines of the component are pairwise disjoint: two intersecting red lines are universal axes at their intersection and span a grid, which would then be a core.

Let $n$ be the number of lines of the component and $\ell(T)=12-D(T)$. Each line lies in six grids, and $\ell(T)$ is precisely the number of those with just two red lines in its parallel class. For each such parallel red pair $T,W$ the nonred companion $L$ has $D(L)\le8$; (1) gives
$$
K=D(T)+D(W)+D(L)-3,qquad
\ell(T)+\ell(W)\le29-K.
$$
The graph on the component lines with only these double-red matches has degrees $\ell$. Summing over its edges shows $\sum\ell^2\le(29-K)\sum\ell/2$. If its edge set is nonempty, Cauchy gives $\bar\ell\le(29-K)/2$.

Let $X$ be the $3n$ vertices on the component lines. The cut between $X$ and its complement has at least $n(33-n)$ edges, since the largest nonconstant adjacency eigenvalue is 3. A line $T$ contributes at most $3\ell(T)$ cut edges: its internal triangle and $D(T)$ perfect matches use the other incident edges. Among the $n-1-D(T)$ component lines not matched to $T$, at most $a(T)$ can be anticomplete. Every remaining line consumes one additional edge, since two cross edges to a red line already force a perfect match. Thus $T$'s cut contribution is also at most $3\ell(T)+K+1-n$. Combining the bounds gives $3\bar\ell\ge\max(33-n,32-K)$. Together these imply $K\le23$; equality forces $\ell=3$ at every line in that component, hence $D=9$.

If the double-red graph has no edges, every component line has $D=12$. All its vertices have all fourteen neighbors inside $X$, so $X$ is the entire connected graph. Its 33 lines give an equitable quotient $2I+C$, with $C$ the 12-regular matching graph. Compressing the adjacency identity gives $C^2+5C=6I+6J$. The two nonconstant eigenvalues would be $1,-6$ and trace zero would force multiplicity $44/7$ for the latter, impossible. This completes the bound and the equality condition.

## Excluding eleven or twelve matches at 114

Write $R$ for the number of red lines, $Z$ for the number of vertices on no red line, and $N_2$ for the number on two. The prior endpoint proof gives no core and at most two standard points. Put $E=2N_2+Z$. The exact replay below proves $E\le18$. It also gives $E\le12$ if at most one type-13 grid exists.

To interpret this cut, let $T$ contain $i$ of the $N_2$ vertices. Every other red line either intersects $T$, is anticomplete to it, has one cross edge, or is perfectly matched to it. An intersecting line contributes four to $\sum_{p\in T}(Ar)(p)$, while $T$ itself contributes six. Hence that sum is $R+5+3i-a(T)+2D(T)$. On the other hand $s=r-1$ vanishes outside the two exceptional classes, and $\sum_{p\in T}(As)(p)\le N_2+i$, by the at-most-one rule for exterior points of a triangle. Thus
$$
K(T)\ge R-37+3D(T)+2i-N_2.
$$
If $D(T)\ge11$, then $K(T)\le22$ because equality in the component bound requires $D(T)=9$. The last inequality gives $N_2\ge R-26$, so $E\ge21$ using $3R=99+N_2-Z$. Contradiction.

## Exact count verification and scope

For a degree-$d$ line with root red counts $r_1,r_2,r_3$, record the $d$ counts of red perpendicular lines in its grids. Their sum is $r_1+r_2+r_3-3[d=6]$, since every red axis distinct from the line is paired with it once in the local axis graph. Count this type for each line. These all-integer linear rows synchronize the root signatures and grid types already in the endpoint model. We use 35 rational linear combinations and three integer branch leaves. The branch at $E=21$ splits integer count sums. Since $E\equiv0\pmod3$, the exclusions imply the stated budgets. No floating-point optimizer runs in the replay.

The previously posted count profile at 114 fails even the degree-two line synchronization: it needs 181 degree-two line/grid incidences with exactly one perpendicular red line and only 3 with exactly two. Each degree-two line whose vertices all have one red line contributes equally to these counts, since its two red counts sum to three. Only 13 degree-two axes in the old profile are at exceptional vertices; their lines therefore contribute an imbalance of at most 26, not 178. The older count certificate was valid for its weaker system, not a graph.

```sh
python3 endpoint-114/replay-line-budgets.py
```

This does not exclude every count profile or establish a global upper bound of 113.
