# Transition matchings and saturated shell cuts

These are two exact structural reductions. Neither resolves the existence of Conway's 99-graph or improves the current numerical upper bound of 112 grids. See [Conway's original problem statement](https://oeis.org/A248380/a248380.pdf) and the [Davis grid terminology and original crossing bound](https://itsdavis.com/projects/conway-99/).

## 1. Canonical transition system around any triangle

Let G be an SRG(n,k,1,2), T a triangle, H its exterior neighborhood, and K the graph induced by the remaining vertices R. For each of the three anchors a in T, its exterior neighbors are paired into (k−2)/2 axes: neighbors x and y belong to one pair exactly when axy is a triangle. Each vertex of H has one H neighbor in each of the three anchor colors. Each vertex v of R has two H neighbors of each color; its support b_v has size six.

Fix an anchor a. A pair of near vertices x,y on different axes have a as one common neighbor. Their unique other common neighbor cannot be another point of T or H: T has exclusive colors outside itself, and an H vertex has just one neighbor of color a. Therefore the map from v in R to its two neighbors of color a is a bijection onto the edges of the complete multipartite graph K_{2,...,2} on the axes. Conversely, an axis pair cannot be the image because the two adjacent vertices already have their unique common neighbor a.

For a near vertex z, its fiber consists of the k−4 vertices of R adjacent to z. The edges of K induced in that fiber form a matching: for v in the fiber, the edge zv has exactly one third vertex and that vertex is either another member of the fiber or a shell neighbor of z in b_v. More precisely, the fiber matching covers all k−4 vertices if z belongs to a triangle of H and leaves exactly two unmatched otherwise. The same-color H edge of z has its triangle through T; the two other H edges either belong to one shell triangle or each has a different remote third vertex. Each unmatched port is precisely one of those third vertices.

Matchings for distinct near vertices use disjoint K edges, since an adjacent pair cannot have two common shell neighbors. They account for exactly the K edges whose supports intersect in one vertex. Every other K edge joins disjoint supports. Its unique triangle lies entirely in R, and the other two edges of that triangle are again disjoint-support edges. Thus K decomposes exactly into the fiber matchings and the edge-disjoint triangles on the disjoint-support edges.

If e(v) is the edge count in H[b_v], the number of these triangles containing v is k/2−6+e(v): the k/2 triangles at v include e(v) using two shell vertices and 6−2e(v) using exactly one. In Conway's six-prism shell, every distant support picks exactly one vertex per prism, so e(v)=0. Thus the matching part is **36 perfect matchings on 10 ports, accounting for 180 edges**; the rest consists of **20 vertex-disjoint triangles, accounting for 60 edges**. Each anchor's twelve matchings trace a 2-factor on the 60 canonical edges, or equivalently an edge-transition system of closed trails in K_{2,2,2,2,2,2}. Other shell types give partial transition systems.

An induced 3-by-3 rook grid has at most one neighbor at every outside vertex: adjacent grid pairs already have an internal common neighbor, and nonadjacent pairs already have two. Consequently a grid through a that does not contain T has its four far vertices in R. For two axes X,Y outside T, these four vertices are exactly the four edges of the K_{2,2} block X×Y in the canonical labeling. The grid exists if and only if all four transitions around that block occur. Forward follows from the grid's far square. Reverse follows because the four present transitions give the far square and the SRG identities forbid diagonals; all other edges of the nine-vertex induced rook graph follow from the two axes and the near-to-far incidences. In the six-prism case, the qualifying blocks are 4-cycle components of the anchor transition 2-factor.

These necessary pieces can replace an unconstrained K search for fixed B: select the fiber pairings and admissible remote triangles, then independently check the full SRG identities. The decomposition alone is not sufficient. In the six-prism case the residual triangle choice must cover each distant vertex exactly once.

## 2. Universal integer cut bound for Conway shells

Keep k=14. Let B be the shell-to-remote matrix, C the 36×3 anchor incidence matrix, L=3I−H and f any integer vector indexed by shell vertices. Write s=sum(f), r=s mod 6 in {0,...,5}. Put y=Bᵀf−(s/6)1. The shell identity and row sums yield
```
BBᵀ = 7L−L²+2J−CCᵀ,
||y||² = 7 fᵀ L f − ||Lf||² − ||Cᵀ f−(s/3)1||².
```
The 60 entries of Bᵀf are integers with sum 10s. For a fixed integer sum, shifting one unit from an entry to another entry that is at least two smaller strictly decreases the sum of squares. Therefore
```
7 fᵀ L f − ||Lf||² − ||Cᵀ f−(s/3)1||² ≥ (5/3) r(6−r).
```
This is an exact necessary condition on H for every integer f; any violating f certifies an impossible shell. Equality forces all remote support evaluations to be floor(s/6) or ceil(s/6), with exactly 10r taking the larger value if r>0.

In particular, suppose a shore U contains an odd, equal number of vertices of each color and exactly three shell edges leave U. Every same-color matching has an odd number of cut edges. These three exhaust the cut and have distinct endpoints on both sides. For f=1_U the terms are fᵀLf=3, ||Lf||²=6 and zero color imbalance, giving 15 on both sides. Exactly 30 remote vertices see (|U|−3)/6 points of U, and 30 see (|U|+3)/6 points. No other support counts are possible.

There is also a forced balanced cut in K. Let h count H edges between two cut endpoints on the same side (among the two triples of endpoints). The previous y takes values ±1/2, and the cross-block equation gives (K+4I)y=BᵀLf. Hence
```
yᵀ(K+4I)y = 7||Lf||² − (Lf)ᵀL(Lf) = 18+2h.
```
The second equality uses (Lf)ᵀH(Lf)=2(h−3). Since K has 240 edges and ||y||²=15, the number of remote edges crossing the 30–30 split is **162−2h**, in particular an even number between 150 and 162.

## Replay and scope

With NumPy, SymPy and SciPy installed, run from this directory:
```sh
OPENBLAS_NUM_THREADS=1 python transition_verify.py
PYTHONPATH=.. OPENBLAS_NUM_THREADS=1 python cuts.py
```
The first script builds the ternary Golay quotient graph from a degree-five factor of x^11−1 and checks all strongly regular parameters exactly before using it as a positive control. It then verifies the transition theorem over all 891 root triangles, 160,380 remote vertex occurrences and 120,285 grid flags; the 9-vertex rook graph is an additional empty-remote control. The second script deterministically generates connected, locally admissible shells with prescribed balanced 3-edge cuts. It checks 25 shores of size 9 and 25 of size 15. The exact support-count rule removes 1,195,069 of 5,062,042 candidates across these 50 fixed pools, including 693,494 of 2,552,044 for size 15. The pools are those passing the basic shell support generator before the separate spectral filter. No missing positive pair demand is produced by this cut filter alone in these samples. No whole shell is claimed excluded.
