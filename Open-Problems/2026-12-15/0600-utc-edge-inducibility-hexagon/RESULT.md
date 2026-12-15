# A sharper bound for induced hexagons in all bipartite graphs

Let `N(G)` be the number of six-vertex subsets inducing a cycle in a finite simple bipartite graph, and let `m` be the number of edges. For a weighted bipartite graph, assign nonnegative weights to the vertices, count an edge with weight the product of its endpoint weights, and count an induced hexagon with weight the product of its six vertex weights. Delete zero-weight vertices and ignore isolated vertices.

**Theorem.** For every bipartite graph (including weighted graphs), if one side has at most r vertices, r≥4, then
$$
N(G)\le \frac83\,\frac{(r-1)(r-2)}{r^2}\left(\frac m6\right)^3.
$$
The same is true with r the clique number, or any larger upper bound at least four, of the following compatibility graph on one side: join two vertices if some induced hexagon contains both. In particular every bipartite graph satisfies `N(G) ≤ m³/81 = (8/3)(m/6)³`. There is also an absolute constant strictly below 8/3, by the compactness argument below; this work does not give its explicit value. The comparison is to the factor 3 bound applicable to all graphs in Wang–Zhao–Lu, Theorem 1.6(2); **no improvement for arbitrary nonbipartite graphs** is asserted.

**Exact classes and equality.** The factor is 1 if either side's compatibility clique number is at most four. The factor is also 1 when for one side of size r every neighborhood on the other side has size at most two, equals the entire side, or misses just one vertex. A separate exact class consists of bipartite graphs whose bipartite complement has only chain-graph components (a chain graph contains no induced two disjoint edges). In all these exact classes, at positive equality, the nonisolated positive-weight graph is a blow-up of the hexagon, with equal *total* weights of the three parts on each given side. The two sides need not have equal weights. Thus equality is achieved by unweighted examples for every positive edge count divisible by six.

The full edge-inducibility conjecture (factor 1 for arbitrary graphs) remains open, as does factor 1 for all bipartite graphs. See the [dated primary baseline](STATE-OF-THE-ART.md).

## 1. Compression and the three neighborhood patterns

Fix the weights on the right. A left vertex of positive incident cost d contributes its weight times d to m. The objective is a nonnegative multiaffine homogeneous cubic in the left weights: each hexagon uses three distinct vertices from this side. If two left vertices cannot occur together in an induced hexagon, the objective is an affine function of their two weights with the other weights fixed. Transfer all of their combined edge mass to whichever endpoint of this interval has greater objective. This preserves m and does not decrease the count. Repeating leaves a clique of compatible left vertices: deletion cannot create a new cycle containing previous noncompatible vertices. The same operation works on the right.

Now assume the left side has r vertices and the right neighborhoods have size at most two, all r, or r−1. When r≤4 this restriction is automatic. When r≤2 there are no hexagons; when r=3, a hexagon needs one right vertex of each of the three distinct two-neighbor types and the AM–GM calculation for the triangle below applies. For r≥4 discard right types of degree less than two or full degree: none can occur in a hexagon, and any positive edge cost they consume prevents positive equality. Compress right vertices to a clique. Represent a right vertex with two neighbors by the pair u_ab={a,b}; represent a co-singleton by its missing vertex v_i. These types may stand for total weights. Two compatible neighborhoods must intersect and each must have a vertex outside the other: on the three selected left vertices the neighborhoods are distinct two-element subsets. In particular:
- The supported u_ab are pairwise intersecting pairs, so form a triangle or a star (including at most one pair).
- A v_i can coexist with u_ab in the compressed clique only if i∈{a,b}. Otherwise the two-neighbor set is contained in the co-singleton.

### Triangle of pairs or a single pair
If the pair-types form a triangle, there are no compatible co-singletons. The objective is a single product of three left weights and three right weights, and the product of the six possible edge block masses is N². Their sum is at most m. AM–GM gives N ≤ (m/6)^3, with equality only if there are no wasted edges and the six edge block masses coincide. 
If there is just one pair u_ab, the only co-singletons are v_a,v_b. A hexagon needs both and a third left vertex outside {a,b}; all such outside vertices are twins in this compressed graph. Merge those twins into one part and the same six-edge-block proof applies. No hexagons occur with fewer relevant types.

### A star with at least two pairs
Let the center left weight be x_0>0 and let x_i>0 be the leaves' weights. The only possible co-singleton is v_0, of weight v. Without it, there are no hexagons. Any left weight outside the center and the supported leaves just uses edge mass incident with v and cannot help the count. Put
$$
t_i=x_i/x_0,\quad T=\sum_i t_i,\quad b_i=u_{0i}(x_0+x_i),\quad B=\sum_i b_i,\quad b_0=v\sum_i x_i.
$$
Then `m ≥ b_0+B` and
$$
N=\frac{b_0}{T}\sum_{i<j} b_i b_j
\frac{t_i}{1+t_i}\frac{t_j}{1+t_j}.
$$
For s=t_i+t_j, the product of the two fractions is at most `(s/(2+s))² ≤ s/8`. The first inequality follows by maximizing the numerator product at fixed s, and the second from (s−2)²≥0. Therefore the sum in the last display is at most
$$
\frac18\sum_i t_i b_i(B-b_i)\le \frac{TB^2}{32}.
$$
Hence `N≤b_0B²/32≤(b_0+B)³/216≤m³/216`. At nonzero equality each positive leaf must carry half of B (equality in b_i(B−b_i)≤B²/4), so there are exactly two. Their normalized weights are both 1, and equality in the last AM–GM requires B=2b_0. This is just the six-edge-block case.

### Only co-singletons, and the complement class
With only co-singletons, the missing edges between the two sides form a union of separated blocks; the following argument additionally handles each block being a chain graph. In the bipartite complement, an induced hexagon of the original graph is exactly an induced matching of three edges. With chain-graph components this matching must use three different components, and any one edge from each of three components gives an induced matching. Let c_i be the total edge weight of the i-th complement component, and let a_i,b_i be its left/right total weights. Then c_i≤a_i b_i and
$$
N=\sum_{i<j<k}c_i c_j c_k,\qquad
m\ge\sum_{i<j}(a_i b_j+a_j b_i)\ge 2\sum_{i<j}\sqrt{c_i c_j}.
$$
Write w_ij=√(c_i c_j). For any graph with nonnegative edge weights summing to W, the weighted triangle sum is at most W³/27: at a maximum with smallest support, two vertex-disjoint edges, which never appear in the same triangle term, can have their mass moved to just one of them. A pairwise-intersecting edge support is a star or triangle; only the triangle has positive value, and AM–GM gives the claimed bound. At positive equality the edge support is exactly such a triangle: reverse all flat mass transfers; in a triangle support, giving mass to a new edge has zero first derivative while at any of the three triangle edges the derivative is positive. Thus no flat transfer could have removed a positive edge. Applying this bound gives N≤(m/6)³. At equality exactly three complement components can have positive edge weight, each is a complete bipartite missing block, with equality in all cross-weight AM–GM steps. Any other positive-cost edges are impossible at equality, so again the nonisolated graph is the required blow-up.

## 2. Equality before simple compressions

In the cases requiring compression, reverse the steps one at a time from a positive equality graph. The three aggregate weights of either side of the final blow-up are constant on that side: equality of the six nonzero edge products forces this, since the hexagon is connected. Consider bringing back a row vertex that had been compressed into a different row. Let r_1,r_2,r_3∈[0,1] be the fractions of each right part's total weight adjacent to it. Its derivative in the hexagon objective per unit edge mass, relative to a constant common multiplier, is
$$
\frac{r_1r_2+r_1r_3+r_2r_3-3r_1r_2r_3}{r_1+r_2+r_3}.
$$
Indeed the other two rows are from different old parts, and the three possible terms are r_i r_j(1−r_k). The analogous derivative for an old twin is 1/2. For all r_i this is at most 1/2: twice the gap times the denominator is the multiaffine polynomial
$$
r_1+r_2+r_3-2(r_1r_2+r_1r_3+r_2r_3)+6r_1r_2r_3.
$$
Its corner values are nonnegative, vanishing exactly at 000 and the corners with precisely two ones. A nontrivial face of the cube contains adjacent corners, not all of them zero, so any non-corner value has strictly positive gap. The returning vertex of positive edge mass in a flat move must therefore be an exact twin of one old row type. It cannot be a different type from the receiving row, since two distinct blow-up row types occur in a hexagon together, contrary to the condition of the move. Thus it is a twin of the receiving row and the aggregate weights are unchanged. The same proof works for a returning column. This proves equality in the original weighted support.

## 3. From four vertices on one side to all bipartite graphs

Fix right weights. Normalize m to one, and use left incident edge masses t_i=x_i d_i as simplex coordinates, omitting zero-cost vertices. The objective F(t)=216 N(t) is a homogeneous multiaffine cubic with nonnegative coefficients. It attains a maximum on the simplex. If a maximizer has s positive coordinates, work in the relative interior of that s-face. Lagrange multipliers and Euler's homogeneous identity give ∂F/∂t_i=3F at each positive coordinate. Choose a smallest positive t≤1/s. Removing it (multiaffinity) and scaling the surviving coordinates back to total one gives
$$
F_{\rm next}=F\frac{1-3t}{(1-t)^3}.
$$
For s≥5, (1−t)³/(1−3t) is increasing on [0,1/s]. By induction from the sharp bound at four positive rows, the multiplier at each step is at most `(s−1)^3/[s²(s−3)]`. The products telescope exactly to
$$
\prod_{s=5}^{r}\frac{(s-1)^3}{s^2(s-3)}
=\frac83\frac{(r-1)(r-2)}{r^2}.
$$
If a maximum is on a lower-dimensional face, use that smaller r; the displayed bound is increasing in r. Apply the left compatibility compression first to use the clique-number version. Let the number of rows be arbitrary for the global bipartite bound.

At r=5, equality in the constant 32/25 would force every simplex coordinate to be 1/5, and a four-row deletion to reach the exact bound. The four surviving row masses stay equal, yet by the equality description they must be grouped into three positive parts of equal edge mass; two of four rows would share a group, so this is impossible.

For uniform strict improvement, there is a genuine maximum β<32/25 of F for m=1 among all weighted graphs with at most five left rows. To justify attainment, identify right twins, leaving at most 32 columns, and select a subsequence of a maximizing sequence with a fixed 0–1 incidence template. The weighted edge masses converge on a compact simplex. In each nonzero connected component of the limiting support, vertex weights can be normalized with one left root having weight one. Its incident limiting masses and successive positive masses along paths then determine finite positive limits for all the other weights there. In particular every template edge whose endpoints lie in the same limiting component stays positive. Thus a hexagon with all edge masses positive in the limit has exactly the same inducedness in the support template and the original template; a hexagon having a zero edge mass has zero limiting contribution, since its vertex product is the square root of the product of its six edge masses. The limit objective is therefore realized by an admissible weighted graph, using independently scaled weights for its positive components and omitting zero edges between components. This proves attainment. Starting the induction at β rather than 32/25 gives the universal factor (25/12)β<8/3. No exact five-row value is claimed.

## 4. Verification

The arithmetic replays check explicit support counts, coordinate pruning and equality behavior; they are independent controls, not assumptions of the proof. Details and commands are in [verification/README.md](verification/README.md). Degree-three column types with five rows lead to further maximal compatibility templates; numerical optimization does not certify their global optima.
