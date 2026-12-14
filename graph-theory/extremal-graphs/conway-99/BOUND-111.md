# At most 111 induced rook grids in a Conway graph

14 December 2026 · Analytic proof, not externally reviewed

**Theorem.** A strongly regular graph with parameters \((99,14,1,2)\), if it exists, has at most **111** induced \(3\)-by-\(3\) rook grids. It also has at most **21** triangles that each lie in six grids.

This sharpens the repository's [112 bound](https://github.com/InfinitySpeed/mathematical-results/blob/931100fb5786d11d68e1fd563589fba581a71b27/graph-theory/extremal-graphs/conway-99/BOUND-112.md); [Cinna Davis's primary grid dossier](https://itsdavis.com/projects/conway-99/) lists the separate public upper bound 120, with [proof and grid facts](https://github.com/1337isnot1337/conway-99/blob/main/research/grids-and-triangles/grid_intersections.md). Relevant external searches included that primary research page, the current [crossing-pair dossier](https://itsdavis.com/solved-conjectures/docs/conway-99-crossings/) (1224 crossing pairs, a different statistic), and [Thakkar's v3 preprint](https://arxiv.org/abs/2608.11211v3). **Prior-art correction.** [Davis’s public PR #3](https://github.com/1337isnot1337/conway-99/pull/3) reports a stronger computer-assisted bound of 104; that proof has not been independently replayed here. The value 120 is the figure shown on the project landing page, not the strongest public claim. The argument below proves an independent, weaker bound and is not a public record. This does not decide the graph's existence or show that 111 is attainable.

## 1. Parallel classes containing red lines

A line is a triangle, and red means that it belongs to six grids. Two lines are *matched* when disjoint and joined by three matching edges. Recall three facts: there are no anticomplete red lines by [the spectral lemma](https://github.com/InfinitySpeed/mathematical-results/blob/931100fb5786d11d68e1fd563589fba581a71b27/graph-theory/extremal-graphs/conway-99/BOUND-112.md#1-no-two-red-lines-are-anticomplete); every grid perfectly dominates its exterior; and two distinct grids that share a line have no further common vertex. The last two are in Davis's grid lemmas. Also, as in [the witness loss proof](https://github.com/InfinitySpeed/mathematical-results/blob/931100fb5786d11d68e1fd563589fba581a71b27/graph-theory/extremal-graphs/conway-99/BOUND-114.md), every square on a red edge lies in a grid. In particular any line matched to a red line spans a grid with it: take a square consisting of two matching edges and their opposite line edges. Its grid contains both full lines by uniqueness of the triangle on an edge, and the lines are parallel in it.

Fix a parallel class \(\{T,U,V\}\) of a grid \(Q\), with \(T\) red. If a red line \(S\) is matched to \(U\), then \(S=T\) or \(S=V\). Otherwise \(S\) and \(U\) span a grid different from \(Q\). That grid meets \(Q\) exactly on \(U\), so every vertex of \(S\) is exterior to \(Q\) and already sees its matched vertex of \(U\). Perfect domination makes \(S\) anticomplete to \(T\), a contradiction. The same applies with the roles of the lines interchanged. It follows that:
- A nonred line belongs to at most one parallel class containing a red line. Indeed any such class containing \(U\) spans a grid on \(U\) with some matched red line; this red line must already have been in the first class, hence the grid is the same.
- In the graph on red lines where adjacency means matched, every component is an isolated vertex, a single edge, or a triangle. Any matched red pair belongs to a class on three lines; no red outside that class can be matched to either. If its third line is red it joins both, and itself likewise has no further matched red neighbor.

Let \(x,y,z\) count these three component types, and \(R=x+2y+3z\). An isolated red line uses itself and twelve nonred companions across the six grids through it, a total of 13 lines. A paired component has one two-red parallel class and ten one-red parallel classes, using 2 red plus 21 nonred lines. A triple has one three-red class and fifteen one-red classes, using 3 red plus 30 nonred lines. These counts are disjoint between components and no counted companion repeats. Since the graph has \(99\cdot14/(2\cdot3)=231\) lines, we get
\[
11R+2x+y=13x+23y+33z\le231,
\]
hence \(R\le21\), with equality only if \(x=y=0\). Also the number of grid directions containing red is
\[
L=6R-y-2z\ge\left\lceil 16R/3\right\rceil.            \tag{1}
\]

## 2. Local slack and core exclusion at 112

At point \(p\), write \(e_p\) for the number of grids through it, \(m_p\) for unordered disjoint edge pairs of its axis graph, and \(h_j(p)\) for the number of its axes of degree \(j\) in that graph. Put \(r_p=h_6(p)\) and
\[
B_p=\tfrac12(e_p-10)(e_p-11)+2h_0(p)+h_1(p)+\tfrac12h_3(p).
\]
There are at most two red lines through a point, by [the two-red-axes theorem](https://github.com/InfinitySpeed/mathematical-results/blob/931100fb5786d11d68e1fd563589fba581a71b27/graph-theory/extremal-graphs/conway-99/K4-AXES.md), and degree five is impossible by the [incidence support test](https://github.com/InfinitySpeed/mathematical-results/blob/931100fb5786d11d68e1fd563589fba581a71b27/graph-theory/extremal-graphs/conway-99/solver-v2/PROOFS.md). We have \(B_p\ge0\), and also \(B_p\ge10-e_p\): for integer \(e_p\le9\), writing \(d=10-e_p\ge1\) gives \(d(d+1)/2\ge d\), and for \(e_p\ge10\) the inequality follows from nonnegativity. The [witness-loss inequality and local identity](https://github.com/InfinitySpeed/mathematical-results/blob/931100fb5786d11d68e1fd563589fba581a71b27/graph-theory/extremal-graphs/conway-99/BOUND-114.md) give
\[
4158-18g\ge\sum_p(m_p+6h_0(p)+\tfrac52h_1(p)),\qquad
m_p+6h_0(p)+\tfrac52h_1(p)=5e_p-31+4(1-r_p)+B_p.
\]
Use \(\sum_p e_p=9g\), \(\sum_p r_p=3R\). Thus
\[
63g\le6831+12R-\sum_p B_p.                            \tag{2}
\]
By [the previous bound](https://github.com/InfinitySpeed/mathematical-results/blob/931100fb5786d11d68e1fd563589fba581a71b27/graph-theory/extremal-graphs/conway-99/BOUND-112.md), we need exclude only \(g=112\), wherein \(R\ge19\) and \(\sum_p B_p\le12R-225\).

A core grid has at least two reds in each direction and so is of type \((2,2),(2,3)\), or \((3,3)\). An all-red grid forces zero red lines at each exterior point, by [the all-red-grid argument](https://github.com/InfinitySpeed/mathematical-results/blob/931100fb5786d11d68e1fd563589fba581a71b27/graph-theory/extremal-graphs/conway-99/BOUND-114.md#an-all-red-grid-forces-every-exterior-point-to-have-zero-red-axes), giving \(R=6\). A \((2,3)\) grid forces at least 60 zero-red points; the [residual-charge inequality](https://github.com/InfinitySpeed/mathematical-results/blob/931100fb5786d11d68e1fd563589fba581a71b27/graph-theory/extremal-graphs/conway-99/endpoint-114/README.md#red-free-neighbors-and-a-residual-charge) would then give \(63g\le7227+36-4\cdot60=7023<63\cdot112\).

For type \((2,2)\), its four red/nonred positions are one-red points with a covering axis edge and its nonred/nonred position is a zero-red point with a covering axis edge. Here a covering edge meets every edge of the local axis graph. These are precisely the indicated positions with an off-position red line in both directions, so the assertions follow from [the opposite-edge crossing rule](https://github.com/InfinitySpeed/mathematical-results/blob/931100fb5786d11d68e1fd563589fba581a71b27/graph-theory/extremal-graphs/conway-99/RED-FILTER.md#the-new-restriction-on-pairs-of-grids). A covering edge with endpoints of degrees \(a,b\) gives \(e_p=a+b-1\). At a one-red position \(e_p\le6+4-1=9\). If \(e_p\le8\), then its \(B_p\ge3\) from the quadratic term; if \(e_p=9\), the nonred endpoint has degree four and the two axes incident only to the universal axis have degree one, so \(B_p\ge1+2=3\). At the zero-red position \(e_p\le4+4-1=7\), hence \(B_p\ge6\). The grid therefore forces \(\sum_p B_p\ge18\), incompatible with (2) if \(R\le20\). If \(R=21\), Section 1 implies that every matched red pair is in a parallel class with three red lines, also excluding type \((2,2)\). Thus there is no core.

## 3. Exclude 112

Let \(Z\) and \(N_2\) count points with zero and two red lines, respectively. Then \(Z=99-3R+N_2\). The previous [no-core charge](https://github.com/InfinitySpeed/mathematical-results/blob/931100fb5786d11d68e1fd563589fba581a71b27/graph-theory/extremal-graphs/conway-99/endpoint-114/README.md#red-free-neighbors-and-a-residual-charge) \(63g\le7227-4Z\) gives \(Z\le42\) at \(g=112\). Let \(u\) be the number of grids without red lines and \(m\) the number with reds in both directions. Each mixed grid has a red/red position; such a point has only two red axes, which span a unique grid. Thus \(m\le N_2\). Counting grid directions containing red gives \(L=g-u+m\), so (1) gives \(u\le112-\lceil16R/3\rceil+N_2\).

At a zero-red point \(p\), any grid through \(p\) having a red direction has a nonred line through \(p\) in parallel to its red line. That nonred line belongs to just one red-bearing parallel class by Section 1. Picking one such line for each of the grids injects these grids into the seven axes through \(p\). Hence \(e_p\le7+u_p\), where \(u_p\) counts red-free grids through \(p\). Summing \(B_p\ge10-e_p\) at zero-red points and using \(\sum_{p:r_p=0}u_p\le9u\) yields \(\sum_p B_p\ge3Z-9u\).

The remaining arithmetic is:
\[
\begin{array}{c|c|c|c|c|c}
R&Z\text{ at least}&N_2\text{ at most}&u\text{ at most}&
\sum_p B_p\text{ at least}&\text{upper bound from (2)}\\\hline
19&42&0&10&36&3\\
20&39&3&8&45&15\\
21&36&6&6&54&27
\end{array}
\]
Every row contradicts (2). Therefore \(g\le111\). No symmetry, computer search, or new computational premise is used.

## Corollary: percolating nonedges

There are \(99(99-1-14)/2=4158\) nonedges. By the [Davis grid characterisation](https://itsdavis.com/projects/conway-99/), each induced grid gives exactly 18 nonpercolating nonedges, each belonging to its unique grid. Thus at least \(4158-18\cdot111=2160\) nonedges percolate. The previous internal bound gave 2142. This is a consequence of the same proof, not a separate research result.
