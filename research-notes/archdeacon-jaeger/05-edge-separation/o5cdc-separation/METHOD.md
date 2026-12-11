# The two-edge separation route to square reduction

We use the root representation: on each reference-oriented edge the label is
a difference e_a−e_b with a≠b, and the sum of outgoing labels is zero at each
vertex. The two coefficients represent use in opposite directions and distinct
colors; color balance yields an orientable cycle double cover.

## Exact reformulation for one adjacent smoothing

Let v_0,v_1,v_2,v_3 be a cyclically ordered induced square of a cubic graph,
and let u_i be the respective exterior neighbors. Delete the square and add
wires u_0→u_1, u_3→u_2. They have roots r,s. When restored, the outgoing square
boundary values are (−r,r,s,−s). If the directed interior edge roots are x_i,
the equations x_i=x_{i−1}−b_i mean they must be (z+r,z,z−s,z). There is such a
root z exactly when r≠s. Indeed for r=s it would put z−r,z,z+r on the same
Euclidean sphere. Conversely write r=e_a−e_b, s=e_c−e_d.
If a=d, take z=e_k−e_a with k outside {a,b,c}. Otherwise if b=c, take
z=e_b−e_k with k outside {a,b,d}. In the remaining cases, if c≠a take
z=e_c−e_a. If c=a then b≠d because r≠s; take z=e_b−e_d. In each case
z, z+r and z−s are nonzero roots. The second adjacent
pairing is obtained by rotating the square.

The universal question is thus a two-edge separation statement: does a
smoothed graph have a cover separating its prescribed roots? Having some
cover (by minimality) is not sufficient. In the 3-edge-connected setting the
exterior is connected: any component of the exterior has at least three
edges to the square, but there are only four such edges. Thus deleting both
wires in a smoothing does not disconnect it. This observation suggests, but
does not establish, the general two-edge separation claim. Even a general
square reduction would still leave possible counterexamples of girth ≥5.

## Exhaustion for one direction of recoloring

Fix colors a,b. Suppose all root changes are multiples of e_a−e_b.
On each edge the root must either stay or be transposed in colors a,b:
all other coordinates stay fixed and the entries are one +1 and one −1.
At a cubic vertex the three outgoing roots form a directed color triangle.
When exactly one of a,b belongs to that triangle, the two nonzero changes
are opposite; when both belong, the three nonzero changes are proportional
to (2,−1,−1), up to signs and reordering. No strict nonempty subset of the
nonzero changes sums to zero. Consequently one can only swap whole connected
components of the edges whose roots use color a or b. Conversely, swapping a
whole component preserves every vertex balance. This exhausts *all* changes
in one fixed root direction, not just a set of heuristics.

An obstruction to this recoloring strategy, not to the conjecture: in K₃,₃
write an edge as (L_i,R_j), i,j∈Z₃. Give that edge the cyclic root with index
j−i; take roots e_0−e_1, e_1−e_2, e_2−e_0 and orient from L to R. The edges
(L_0,R_0) and (L_1,R_1) have equal roots. Each used palette color occupies
a spanning 6-cycle. Every palette transposition that moves a used color
therefore acts on a single spanning component and only globally renames
the colors; no sequence of these operations separates the two roots.
But the root assignment using index j+i is balanced and separates them.

## Constructive case: bipartite closure

If a bipartite cubic closure H has H−{e,f} connected, select an even cycle
containing e but not f by taking a path in H−{e,f} between the ends of e.
Double each edge of H and alternately add/subtract one copy along the cycle.
The resulting bipartite 6-regular multigraph decomposes into six perfect
matchings (successive applications of Hall). They contain e and f different
numbers of times, so one matching separates them. Its complement in H splits
into two matchings. The resulting 3-edge-coloring separates the two wires in
the canonical cyclic three-root assignment (different unordered root
pairs). The square lifts by the formula above. If the square exterior is
connected bipartite, its four deficits are split 2+2 between the two sides:
the deficit difference equals three times the difference in side sizes.
Therefore at least one adjacent smoothing is bipartite.

## Verified finite results

- House of Graphs weak snarks through 30: 201,267 marked squares, both
  adjacent smoothings checked with independently verified, specifically
  compatible certificates (402,534 pairings). First small-cover witness
  worked in 377,140; a component transposition repaired another 15,025;
  a separate constrained search supplied the remaining 10,369.
- On 1,492 input graphs through 26, including the Petersen graph, all
  1,078,512 unordered edge pairs can be made to use different unordered
  pairs of cover colors. Independent checker validates 7,309 covers that
  together certify all those separations. This does not imply the
  corresponding theorem for larger graphs.
- Source: https://houseofgraphs.org/meta-directory/snarks. Inputs verified
  by SHA-256. Results depend on completeness of the source census, not
  independent regeneration.

Compile the four C++ files with g++ -O3 -std=c++17 -fopenmp. Download
`https://houseofgraphs.org/data/snarks/Generated_graphs.N.04.sn.cyc4.g6` for
N=10,18,20,22,24,26,28 and append .gz for N=30; save as wN.g6 or w30.gz,
respectively. Verify inputs.sha256. Concatenate the uncompressed inputs in
ascending order. For the order-26 pair experiment include 10 and stop at 26;
pass this stream to all-pair-cert, then to verify-all-pair with the
certificate file as argument. The supplied compressed certificate file
can be used directly via a Bash process substitution after decompression.
For the square experiment concatenate orders 18 through 30, run pair-cert
to obtain a certificate stream, then pipe the original graph stream into
verify-pair with the certificate file as argument. Both checkers must be
compiled with assertions enabled; an incomplete run is not validated.
