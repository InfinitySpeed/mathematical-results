# Square-saturated hypercubes: period-rank obstructions

## Results

For an invariant square-saturated spanning subgraph G of Q_d, let H be a linear subgroup of cube translations preserving the edge set, and let r be its codimension. Represent the quotient by F₂^r and write a_i for the image of coordinate i; let μ(a) be the number of coordinates with image a. Then
$
 |E(G)|/2^d\ \ge\ \tfrac12\max_a\mu(a)\ \ge\ \tfrac12\lceil d/2^r\rceil.
$
Also μ(0)≤2^r and μ(a)≤2^(r−1) for nonzero a. In particular any family with bounded normalized edge count has translation-period codimension at least log₂ d−O(1). The unrestricted asymptotic constant is not improved.

For r=2, all possible sorted multiplicities of the three nonzero quotient vectors and the maximum zero multiplicity are:
 
| Nonzero multiplicities | Maximum zero multiplicity |
|---|---:|
| (1,1,0) | 2 |
| (1,1,1) | 2 |
| (2,1,0) | 2 |
| (2,1,1) | 3 |
| (2,2,1) | 4 |

For each line every zero multiplicity from 0 to its maximum occurs. In particular rank-two quotients are impossible for d≥10 and d=9 is attained with 1,024 edges (the only permitted profile, whose normalized count is 2). Rank one is possible only up to dimension three.

## Proof of the general bound

For nonzero a, pair the 2^r syndrome vertices by x↔x+a, giving N=2^(r−1) pairs. Each pair can carry at most one label i with a_i=a: if two labels occur, their two coordinates form a full square because equivalent offsets have the same edges. Call a pair occupied if it has a label, and let k be the number occupied. Every label appears somewhere; a coordinate altogether absent could not have its parallel edge in a witness for adding it. This gives μ(a)≤N.

Construct a simple graph on the N pairs: connect two if a coordinate of image outside {0,a} joins their two endpoints by parallel flanks. There may be multiple possible flank directions for one pair of pairs; count the connection only once. To add a missing edge of label i at pair x, a square witness has its opposite i-edge at some distinct pair y labelled i, and its two flanks give this connection. Hence every occupied pair needs at least μ(a)−1 neighbors, and every blank needs at least μ(a). There are at least (μ(a)N−k)/2 connections. Distinct connections use disjoint pairs of syndrome edges. The k active a-labels and the two edges per connection therefore cost at least μ(a)N syndrome edges, each counted with multiplicity 2^(d−r) in the cube.

For a=0, each syndrome carries at most one zero label by the square-free condition, and each label must appear. In the simple graph on syndrome vertices joined by at least one active nonzero coordinate, each vertex must have a neighbor of each zero label it does not carry. If k vertices carry labels, the graph has at least (μ(0)2^r−k)/2 edges. Zero labels contribute k/2 to the normalized quotient-edge count, because a zero-image direction joins vertices in the same fiber in a matching; nonzero-image edges each contribute one. This proves the claimed bound. Rank one has at most one nonzero coordinate and two zero coordinates.

## Rank two, necessity and constructions

Each nonzero multiplicity is at most two and at least two classes occur by surjectivity. If a class is doubled, its two syndrome pairs must carry different labels. Connecting those pairs requires a single coordinate of another class active on *both* of its syndrome pairs. A doubled class cannot serve; whenever a class is doubled there must be a singleton class active everywhere. At most one singleton class can be active everywhere, since two such coordinates form squares.

Consider the simple graph of active nonzero syndrome edges on four vertices. For two nonzero classes it is a subgraph of C4. Each zero label needs its own independent dominating set: adjacent vertices cannot carry the same zero label and every vertex not carrying it needs a neighbor that does. Thus C4, and any spanning subgraph of it, allows at most two zero labels (one vertex cannot dominate all four), regardless of whether all syndrome edges are active. With three singleton classes at most one is full, so there are at most four edges. If minimum degree is at most one, the number of labels is at most two. If minimum degree is two, the graph must be C4 and the same conclusion follows. For (2,1,1) the graph is missing at least one edge so its minimum degree is at most two, giving at most three labels. Four is always an upper bound and covers (2,2,1).

For explicit optimal tables, assign nonzero quotient vectors 1,2,3 in order to the multiplicities; zero coordinates are numbered first. The list records the active coordinate mask (bit 0 first) at each syndrome 0,1,2,3, for the maximum zero multiplicity of each line:
- (1,1,0; 2): [9,10,14,13].
- (1,1,1; 2): [24,17,30,21].
- (2,1,0; 2): [21,22,26,25].
- (2,1,1; 3): [73,106,81,116].
- (2,2,1; 4): [337,402,356,424].

Deleting some zero directions means taking the coordinate subcube with the deleted coordinates fixed, not deleting edges while leaving the dimensions. A square witness for any remaining missing edge never uses a zero direction as a flank, since then its opposite edge would have the same syndrome and the same absence. Thus the restrictions are still saturated. For the last line the singleton is full, the doubles each use both of their labels once, and each syndrome has one of the four zero labels. Every mask has size four; indeed every solution of that profile has this degree, because the two doubled classes and the singleton must all be active, and all four zero labels must occur. This proves exact 1,024 edges for the rank-two family in d=9.

## Verification and limits

The independently usable JS function enumerates 1,364,726 feasible syndrome masks across the bounded rank-two parameter profiles. It finds 518 labelled solutions and independently lifts every one to the literal cube, testing 383,304 edges and 702,176 faces. These counts are with fixed sorted multiplicity positions and labelled coordinates, not isomorphism classes. No claim is made for all saturated graphs, or for sharpness of the density inequality in arbitrary quotient rank. See the [literature gate](STATE-OF-THE-ART.md).
