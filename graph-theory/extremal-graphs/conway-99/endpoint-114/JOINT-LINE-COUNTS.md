# Joint grid directions at the 114-grid endpoint

12 December 2026 · InfinitySpeed · Unrefereed

**Result.** At 114 grids, the red triangles cannot partition the 99 vertices, and there are at most **35 red triangles**. More specifically, 51 parameter slices are excluded using 49 rational contradictions and two small integer trees. This does **not** exclude all 114-grid graphs, so it is not a bound of 113.

A red triangle is one in six grids. We use the [endpoint restrictions](README.md), the [red-line compatibility and score cap](RED-LINE-COMPATIBILITY.md), and [Davis's grid facts](https://github.com/1337isnot1337/conway-99/blob/main/research/grids-and-triangles/grid_intersections.md).

## One line, two directions

For each line $L$ of degree $d$ record its three vertex red-axis counts $r_p$ (zero, one or two), and the list of $d$ pairs $(m,p)$ for the grids through it. Here $m$ is the number of red lines **parallel to but different from** $L$, and $p$ is the number of perpendicular red lines. These are simultaneous counts in the *same* grid. The older checks only required their individual histograms.

The sum of the $p$ entries is $\sum_{x\in L}r_x-3[L\text{ red}]$: an axis of red degree six is paired once with every other axis. The sum of the $m$ entries is the score $D(L)$, the number of red lines perfectly matched to $L$. If $L$ is nonred and $m,p>0$, any nonred perpendicular position has an off-position red line in each direction and so is zero-red by the [crossing rule](../RED-FILTER.md). The $p$ positions on red perpendiculars have at least one red axis; if $p\ge2$ they have exactly one, also by the crossing rule. Thus the number of positive $r_x$ on $L$ is exactly $p$ in this situation, and if $p\ge2$ none equals two. A grid with at least two red lines in both directions is already excluded at 114.

The count model assigns a nonnegative multiplicity to every allowed joint line type. Its three marginals are the vertex/grid line histogram from the previous checker, the parallel-match histogram, and the actual grid counts by degree and red content. A red direction of a grid is then annotated with the scores of its three parallel lines. A nonred line of degree $d$ with $m$ red companions in that direction has score between $m$ and $2(d-1)+m$. For a red line its score is at most ten, and
\[
a(T)+2=D(U)-[U\text{ red}]+D(V)-[V\text{ red}],
\qquad K(T)=a(T)+D(T)\le23.
\]
At $K=23$ the earlier equality analysis requires $D=9$. For a red line with $i$ red intersections let $R$ be the red line count, $N_2$ the number of vertices on two red lines, and $Z$ the number on none. The earlier neighbor sum and the bounds $2i-Z\le\sum_{x\in T}(A(r-1))(x)\le N_2+i$ give
\[
R-37+2i+2D-N_2\ \le a\ \le R-37+i+2D+Z .
\]
Indeed each negative exterior vertex contributes at worst one and each positive interior vertex contributes two. Counts of red line states use these bounds and the exact sum of $i$, namely $2N_2$.

## Red triple compatibility

Form the simple graph on red lines where an edge denotes a perfect match. Its components have constant $K$. Two matched red lines can have at most one common matched red neighbor, necessarily the third parallel line of their grid: any other red line matched to one is disjoint from that grid and cannot also have a neighbor in its second red line, by perfect domination. For a triple of red parallel lines, the union of their red match neighborhoods thus has cardinality $D(T)+D(U)+D(V)-3=K+1$. The whole $K$ group must contain at least $K+1$ lines if it contains a triple, and at least $j+1$ if it contains a line of score at least $j$. The model encodes these assertions with zero/one activation variables. Its rational contradictions may relax those variables to the real unit interval.

For a tighter count, join red lines only if the third parallel line of their common grid is also red. In each resulting component the red lines all have the same neighbors in the auxiliary relation “intersect, or are disjoint with exactly one cross edge.” To see this, for an exterior red line disjoint from a triple-red grid its projection is a line or an independent triple. It therefore sees either one point of each red parallel line or all three of just one. If it meets the grid in a single point, it intersects that red line and has a single edge to each of the other two, from that point. If it is a line in the grid, it is either one of the triple itself or crosses all three. These cases cover every red line. In particular the triple component contains no such auxiliary pair; any two of its lines are disjoint and either matched or anticomplete. Its size is at most $1+D(T)+a(T)=K+1$.

Write $t(T)$ for the number of triple-red grids in the parallel direction through $T$. In the graph with only these matches the degree is $2t(T)$, and the same common-neighbor bound applies. For a triple $T,U,V$, its triple component therefore has at least $2[t(T)+t(U)+t(V)]-3$ lines. We enforce $2[t(T)+t(U)+t(V)]\le K+4$ and the marginal $2t(T)+1\le K+1$ if $t(T)>0$. The three slots in each triple must realize three states with these $t$ values.

## Two other exact rows

The local identity $\sum_{L\ni v}D(L)=(Ar)(v)-2r(v)$ gives safe capacities for the nonred scores at each vertex. At a zero-red root their sum is at most $14+N_2$. At a one-red root with red score $h$ it is at most $12+N_2-h$. At a two-red root either red line separately gives the same relaxed bound with its own score $h$; counting both bounds only overestimates the capacity. For each integer threshold, count scores at least that threshold and the sums of their positive excesses over it. A nonnegative budget $B$ bounds those two statistics respectively by $\lfloor B/t\rfloor$ (positive threshold $t$) and $\max(0,B-t)$; the number of axes gives a further cap for the count.

Summing the red triple compatibility identity over the six grids of every red line counts, for each line $L$, its score to every red companion once. Combined with the same red neighborhood count, this gives
\[
\sum_L D(L)^2-13\sum_{T\text{ red}}D(T)
=6[R(R+7)+6N_2-r^TAr].
\]
Since $r=1+s$ with $\sum s=N_2-Z$ and $\|s\|^2=N_2+Z$, the adjacency eigenvalues $3,-4$ on the complement of the constants give integral bounds on $r^TAr$ used in the replay.

## Scope and reproducibility

Each certificate is indexed by the nonstandard-vertex count $b$, the mixed-grid branch, the type-13 branch, the red-triangle count $R$ and the two-red-vertex count $N_2$. The disjoint red partition would have $(b,R,N_2)=(99,33,0)$ and no mixed grid. If $R=36$, the earlier bound $2N_2+Z\le18$ and $3R=99+N_2-Z$ force $N_2=9,Z=0$; all three possible values of $b$ are certified in the branch with multiple type-13 grids. The remaining exclusions are the explicitly listed slices, not a count of all possible graphs.

Run:
```sh
python3 endpoint-114/verify-joint-counts.py
```
The verifier requires only Python's standard library. Every certificate combines integer inequalities with nonnegative integer multipliers to obtain nonnegative variable coefficients and a strictly negative right side. The two integer trees replay five leaves, splitting integer sums into complementary ranges. No conclusion is drawn from optimizer timeouts or unverified statuses.
