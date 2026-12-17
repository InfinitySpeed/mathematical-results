# Exact paired domination on the width-five torus

Let n ≥ 3. For the labelled Cartesian product C5 □ Cn, the paired domination number is **2 ceil(2n/3)**. A paired dominating matching means an unordered edge set of disjoint edges whose endpoints dominate. We count those matching certificates (a vertex set can admit more than one matching). At n divisible by 3, there are exactly 15 minimum matchings unless 15 divides n, when there are exactly 45. In this residue all certificates have different endpoint sets. In the other residues the number of minimum matchings has a quadratic/quartic quasipolynomial formula below.

## Exact transfer model and lower bound

Rows are in Z/5; columns in Z/n. A column choice is (A,B,Z), where A are matching endpoints incoming from the previous column, B endpoints outgoing to the next, and Z starting rows of vertical edges (j,j+1). The edge-endpoint sets of Z, A and B are disjoint. The occupied mask is D; its vertical closed neighbourhood is cov(D). A boundary state (D,B,E) stores the column just placed, its matched outgoing rows and the rows E still undominated (necessarily outside cov(D)). For any previous occupied mask P, E is the complement of cov(D) union P. On choosing the next column with A'=B and D' containing E, set E'=complement(cov(D') union D). The edge weight c is |B'|+|Z'|. Every labelled valid matching determines a unique rooted n-step closed walk, and conversely each such walk gives a matching and dominates every column. For n≥3 the oriented forward edges describe each undirected horizontal edge once; no length-1 or length-2 graph interpretation is used.

The literal finite transition list has 324 states and 8,426 edges. Initialize d=0 and repeat the synchronous relaxation d_next[v]=min(d[v], min_{u→v}(d[u]+3c−2)). After eight strict sweeps the next sweep is stationary, and the range is [−6,0]. Thus each edge has nonnegative reduced weight q=3c−2+d[u]−d[v]. Summing around a cycle gives at least ceil(2n/3) matching edges.

## Upper bound and sharp witnesses

Encode a column by the outgoing-edge row-mask and vertical-start mask. Use the length-three word P=((0,0),(0,4),(1,0)), length-four word ((0,0),(12,0),(0,0),(1,0)), and length-five word ((0,0),(0,4),(0,1),(0,4),(1,0)). Each returns to the same boundary, as checked by reconstructing its final occupied mask, outgoing matching and domination deficit. The closed-walk compatibility does not depend on printed state numbering. Prefix any of the three base words with any number of copies of P. Each copy pays two edges for three columns, proving the upper bound in every residue.

## Equality and counting

Delete edges with q>0. The only strongly connected components containing a directed cycle are two directed 15-cycles and five directed 3-cycles (all edges inside those components are the specified simple cycles). For n divisible by 3, minimum matchings have total q=0. Thus the closed walks are precisely the anchored repetitions of those cycles whose lengths divide n. Literal endpoint-set keys are distinct for n=3 and n=15; the general distinctness follows by each word's period dividing 3 or 15 and comparison on its first common full period.

For the other residues let F(n) denote the number of minimum matching certificates. If n=1 (mod 3), then F(n)=n*(6n+b), with b=4, −14, 58, 40, 22 for n=1,4,7,10,13 (mod 15), respectively. If n=2 (mod 3), let t=(n−a)/15 in its corresponding row; F(n)=sum from j=0 to 4 of c_j binom(t,j):
 
| a | c0 | c1 | c2 | c3 | c4 |
|---:|---:|---:|---:|---:|---:|
| 17 | 89335 | 922985 | 2737200 | 3118500 | 1215000 |
| 20 | 158100 | 1274975 | 3263700 | 3361500 | 1215000 |
| 23 | 257715 | 1692065 | 3826650 | 3604500 | 1215000 |
| 26 | 393640 | 2177675 | 4426050 | 3847500 | 1215000 |
| 14 | 42420 | 629075 | 2247150 | 2875500 | 1215000 |

The only n≥3 below their base a are n=5,8,11, giving 400, 2880 and 9570. The proof of the count is a finite rational-series certificate, not an extrapolation. Expand the automaton to (u,s) for s=0,1,2 and permit each edge to replace s by s+q provided it is ≤2. Its matrix T is block triangular with three copies of the zero-weight adjacency Z0 on the diagonal. The entrywise generating functions of T^n have denominator det(I−xT)=D(x)^3, where D=(1−x^3)^5(1−x^15)^2 by the critical components, and numerator of degree ≤971 by the 972-dimensional adjugate. For minimum matchings sum (T^n)_{(u,0),(u,n mod 3)} over u. All nonconstant denominator exponents are multiples of 3; retaining residue-matched coefficients therefore commutes with multiplying by the denominator, so the same degree bound holds. Assign auxiliary values 324,0,50 at n=0,1,2 for the matrix count, not as graph claims. The candidate formula has denominator dividing (1−x^15)^5, including the finite corrections, with numerator of degree at most 86. Multiplying the difference by the product of the two denominators leaves a polynomial of degree at most 1046. The replay compares all coefficients of the original series through degree 1046, proving equality.

## Reproducibility

Run `node verification/replay.js`. It re-generates the transitions using edge masks and a separate literal row-placement recursion, proves the integer potential and common pump, and verifies the whole count identity. It checks 303 literal pumped witnesses, the width-three and width-four published formulas at 56 lengths, raw width-five optima at 43 lengths, and independent edge-subset enumeration at n=3,4,5. That last check also illustrates the distinction between matching and set counts: at n=4 the 40 minimum matching certificates describe 20 endpoint sets. We do not claim set counts for the nonzero-slack residues.
