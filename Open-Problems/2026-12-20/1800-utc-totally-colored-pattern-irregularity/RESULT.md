# Disconnected totally colored patterns: two obstructions and a classification

This is ordinary, not induced, subgraph counting. We answer Dovzhenok's [Problem 1(2)](https://arxiv.org/html/2612.05704v1#S4) negatively as stated. We also give the exact classification for one-edge patterns and a disconnected composition theorem. The general characterization and the connected questions remain open. No priority claim beyond the dated baseline + exact sources in README.

## 1. Count formula for isolated vertices

Let F be H with s_c isolated vertices of vertex color c, where H has no isolated vertices. In a host G let N_c and h_c be the numbers of c-vertices of G and H. Set T equal to the total number of colored H-copies and D(v) to the number containing v. Assume T>0 and N_c-h_c>=s_c for every c, otherwise there are no F-copies. Write L=product_c binomial(N_c-h_c,s_c). For v of color c, set beta_c=s_c/(N_c-h_c), interpreted as 0 when s_c=0. Then the fraction of all F-copies containing v is

    D_F(v)/(LT) = beta_c + (1-beta_c) D(v)/T.       (1)

Proof: H is identifiable inside each copy of F as its nonisolated part. Every H-copy extends in exactly L ways, because the number of used vertices of each color is fixed. If v is already in the copy all extensions contain it; otherwise a fraction beta_c contain it. Extra host edges on or between the chosen isolated vertices are immaterial.

**Obstruction A.** A color used only by isolates cannot occur on two pattern vertices: those vertices' color requires at least two host vertices and (1) gives both the same load. Even if each such color occurs just once, two such colors force either a repeated within-color load or a repeated load 1 across the colors. In particular P3 in blue with two red isolates, all edges one color, has two edges but no nontrivial irregular host. The counterexample does not depend on forbidding auxiliary colors.

**Obstruction B.** Suppose a component of F is an edge or arc, and no other vertex of F uses its endpoint colors. Counts on those colors inside the whole pattern are fixed positive multiples of the degrees in the corresponding host color-edge subgraph. If endpoint vertex colors are the same, this is ordinary graph degree, which cannot distinguish all vertices. If they differ, it is degree in a bipartite graph, which likewise cannot distinguish all vertices: if side sizes agree, one side either includes degree zero, forcing a zero on the opposite side by the other side's degree ceiling, or both sides use 1,...,m. If sizes differ by at least two, the larger side cannot have distinct degrees even internally. If sizes are m and m+1, the larger side must have 0,...,m; the smaller side has degrees between 1 and m because it sees both a universal and an isolated vertex on the other side, hence repeats values. Zero-copy hosts are not irregular at order >=2. In particular two palette-separated differently colored edges are another counterexample to Problem 1(2), with no isolated vertices.

## 2. Exactly one edge or arc

**Theorem.** A one-edge colored pattern admits infinitely many irregular host orders if and only if (i) the endpoints have distinct vertex colors A,B; (ii) there is at least one isolated vertex with color A or B; and (iii) at most one isolated vertex uses a color other than A or B. When it does, no auxiliary colors are needed. Otherwise it has no nontrivial irregular host.

Necessity follows from (1) and the two obstructions. If the endpoints agree in color, equation (1) applies the same affine transformation to every one of that color's host vertices, so an ordinary degree repetition persists even with isolates of that color. If no isolate has an endpoint color, the separated-edge obstruction applies.

For sufficiency let a,b be the isolate counts in A,B. If needed rename the colors so a<=b. On m A-vertices and m B-vertices take the Ferrers bipartite graph whose degrees on each side are 1,...,m. Its total edge count is T=m(m+1)/2. Give all edges the pattern color; for an arc orient all edges in its required direction. If a=b>0, add one isolated B-vertex to the host before counting. For an A- or B-vertex of degree d, its load is beta+(1-beta)d/T with beta fixed on its side. With m large the loads distinguish vertices within either side.

* b-a>=2: let l=m-1. Equality across sides implies (l-a)d_A-(l-b)d_B=(b-a)T. The left side is at most (l-a)m, less than 2T, so equality cannot hold.
* b=a+1: take m sufficiently large with D=m-1-a even. Equality implies D(d_A-d_B)=T-d_B. Put c=(a+1)(a+2)/2. As m=D+a+1, T is congruent to D/2+c modulo D. For large such m the only possible d_B in 1,...,m is D/2+c, which would force d_A=m+c>m.
* b=a>0: the sides now have m and m+1 vertices, and beta equals a/(m-1) and a/m respectively. Cross equality is (m-1)(m-a)(d_B-d_A)=a(T-d_A). Uniformly in d_A, the implied integer d_B-d_A tends to a/2. Odd a is therefore impossible eventually. For even a it must be a/2 eventually, forcing d_A=T-(m-1)(m-a)/2=((a+2)m-a)/2>m.

All these loads are positive and tend to zero uniformly; the maximum noiseless edge degree fraction is m/T and beta is O(1/m). If exactly one fresh-colored isolate is demanded, add a sole vertex of its color with load 1. All other loads remain unchanged by the product factor. This supplies infinitely many witnesses in both graph models.

## 3. Palette-separated composition

Partition a pattern into modules without intermodule edges and with pairwise disjoint sets of vertex colors. Then every colored copy is obtained by picking one copy of each module independently. For a vertex of a module's palette, its load equals its load for that module in its own color-class restriction (ignore edges between modules). Consequently, if each of finitely many modules has arbitrarily large irregular realizations with all loads positive and maximum load tending to zero, the union admits arbitrarily large irregular realizations: choose their hosts successively with each maximum below the smallest preceding positive load, and vary the last order. A singleton vertex in another color, with load 1, may also be added once. A zero load can always be removed without deleting a copy, if needed.

We can combine arbitrary numbers of the admissible one-edge modules above and arbitrary colored complete graph or tournament modules of order k>=4. To see the required vanishing load for a clique/tournament, use Dovzhenok's construction in [Sections 2.2–2.3](https://arxiv.org/html/2612.05704v1#S2) with the smallest parameter tending to infinity (choose successively prime parameters in (3p,6p), possible by Bertrand's postulate). The sets A_j have sizes p_j; prototype k is cloned in the sets B_j and one cap vertex. There are Omega(p_max product_j p_j) copies: choose a B-clone from the first half of a largest block and independently choose an A-clone from the upper half of each block. A fixed A_i vertex lies in at most (sum p_j) product_{j!=i} p_j copies; a fixed clone of the last prototype lies in at most product_j p_j copies. Thus the maximum load is O_k(1/min p_j). This uses the published construction and irregularity theorem, not a new proof of them.

For the resulting palette-separated class, among modules that are one-edge patterns without isolate-only colors, colored cliques/tournaments of order at least 4, or singletons, the criterion is exact: each one-edge module must meet (i)–(ii) and there may be at most one singleton. Modules with overlapping palettes and arbitrary connected colored patterns are not resolved here.

## Reproduction

Run node verify.js. The finite checks independently enumerate literal subgraphs and check the formulas, but the infinite statements rely on the proofs above.
