# Exact genera of the Markoff graph modulo 5

**Theorem.** The 40-vertex graph defined in [de Courcy-Ireland, §13](https://ems.press/content/serial-article-files/47054#page=32) has orientable genus 4 and non-orientable genus 4. The latter is also its minimum Euler genus.

## Graph and local conventions

The vertices are the nonzero triples (x,y,z) modulo 5 satisfying x²+y²+z²=xyz. Edges apply one Vieta involution, for example (x,y,z)↦(yz−x,y,z), labeled by the coordinate changed. The graph is connected, has 40 vertices and 60 edges, and is simple and cubic (the exact fixture is regenerated from the equation). This is the same full triple graph as Figure 13.1; we do not quotient by sign changes or remove zero-coordinate triples. At a cubic vertex its three unordered pairs of incident edges are the three boundary corners of its vertex disk in *any* ribbon embedding. Every corner is used exactly once across boundary walks. Such walks do not immediately backtrack: locally each corner connects two distinct edges.

A minimum genus embedding can be assumed cellular: thicken the graph, and cap the boundary of that regular neighborhood by disks instead of retaining larger complementary pieces. This does not increase orientable genus or Euler genus. Thus, with F boundary circles, χ=40−60+F=F−20. The orientable genus is (22−F)/2, and the Euler genus is 22−F. When the capped surface is non-orientable its Euler genus is its cross-cap number.

## An independent short-face certificate for Euler genus at least 4

There are six 4-cycles (which are pairwise vertex-disjoint), six 6-cycles, 24 7-cycles, and twelve 8-cycles, with no other length below 9. Here it is enough to enumerate paths of length up to 8 from each least vertex and fix one of the two directions; the complete vector is also verified by an independent directed corner walk check. In particular, §13's statement about absence of 7-cycles is false for this graph. One example, listed cyclically, is
```
012, 042, 342, 340, 240, 210, 212.
```
The 7-cycle is made by the seven coordinate moves y,x,z,x,y,z,x in that order, including the last step back to 012.

Any facial boundary of length at most 8 is a simple cycle. Indeed, a nonsimple one splits at a repeated vertex into two nontrivial closed walks with no backtracking at any internal vertex, and each must have length at least the girth 4. For length 8 they must be two squares sharing that repeated vertex. Different squares never share a vertex here. Using the same square twice would repeat its unordered corner at the other vertices, which is impossible in a facial walk. Thus the simple-cycle list certifies all short facial walks even in a non-orientable embedding.

At a vertex with a zero coordinate, the other coordinates are one of ±1 and one of ±2. There are two incident sign-flip edges which stay in that coordinate plane and one edge which leaves it (changes the zero coordinate). Give weight 5/4 to the corner between its two in-plane edges (type C), and weight 3/4 to the corner joining the ±2 sign flip and the out-of-plane edge (type B). Give weight 0 to all other corners. There are 24 of each weighted type, for total weight 48. The exact short cycles, grouped by their corner type counts, are:
```
length   count    B count    C count
   4       6          0          4
   6       6          4          0
   7      24          1          1
   8      12          2          2
```
Every boundary walk of length ℓ receives weight at least 9−ℓ, since this is automatically true for ℓ≥9. Summing the inequalities gives 9F−120≤48, hence F≤18. This proof is independent of the exponential signed embedding calculation.

## An explicit 18-face non-orientable embedding

Give each vertex disk port order x,y,z and put a half-twist in every band, in this common local orientation convention. The boundary then alternates between two edge labels: from any port a vertex turn reaches the next label in cyclic order, and the twist reverses the turn at the next vertex, so the two labels alternate. Consequently its faces are precisely the cycle components of the three bicolored subgraphs. For each unordered pair of labels, the exact component lengths are 4,4,6,6,10,10. This can also be counted by fixing the unused coordinate: value 0 gives the two squares; each of ±1 gives a 6-cycle; each of ±2 gives a 10-cycle. The closed surface after capping has 18 faces and χ=−2. It is non-orientable because the twisting parity around the displayed 7-cycle is odd; no orientation of the vertex disks can untwist all its edges. Therefore the non-orientable genus is exactly 4. This corrects the three-crosscap construction asserted in §13, for the specified graph, without affecting the paper's general non-planarity statement.

For a second exact audit, choose fixed local port orders (reflecting any nonmatching vertex disk toggles its incident band signs, so fixing the disk orders does not lose signed embeddings). Add vertices in a fixed sequence, and retain the matching on the two loose corners of each crossing edge plus the best already closed face count. When adding a vertex, glue its disk corners and all old cross edges, branching over both choices for every newly glued band. Components which no longer meet the cut are new boundary circles. The primary audit follows boundary paths; an independent reverse-order audit uses connected components of the corner-arc graph via union-find. Both obtain 18. The direct literal ribbon checker also obtains 18 from the all-twisted witness.

## Exact orientable upper bound on faces

In orientable embeddings choose a clockwise order for the three edge ports at each vertex. Each has precisely two choices, and no signed band variable is needed: the orientations of the vertex disks are induced by one global surface orientation. A face walk maps a directed dart (u,v) to (v,w), where w is the successor of u in v's chosen cyclic order. The number of cycles of this dart permutation is the face count. Conversely every rotation system gives an orientable ribbon surface, which can be capped to an embedding. Thus the exhaustive task is to maximize the cycle count over all 2^40 choices.

For a fixed set of already assigned vertices, a partial dart permutation is a union of closed directed cycles and directed paths. Each path enters the set on one boundary edge and exits on one boundary edge. The induced bijection of the boundary edges and the number of closed faces are a sufficient state. Future gluing sees only the endpoints, not which intermediate darts occur on their paths. In particular, of states with identical boundary bijection it suffices to retain the greatest closed-face count.

Start with no vertices, empty bijection and zero closed faces. Add vertices in the supplied order and try both cyclic orders. Glue previously recorded paths with the newly specified port transitions; keep the induced bijection, increasing the score by every new closed cycle. Completeness follows by induction, since every full choice restricts at each step and replacing a state by a better state with the same interface preserves all possible future outcomes. At the last vertex the boundary is empty, so this procedure gives the exact maximum. The maximum frontier was 10 crossing edges and at most 16,090 distinct bijections; the final value was 14 faces. The explicit output rotation has face lengths
```
4 4 4 6 6 7 7 7 10 10 11 13 13 18.
```
Hence the orientable genus is (22−14)/2=4.

An independent reverse-order implementation retains the full polynomial of counts by closed faces, not just the maximum. It gives all 1,099,511,627,776 labeled rotations, with 80,576 attaining 14 faces:
```
faces                      2             4             6            8          10        12      14
number          311257890816  556095731712  205928976896  25047116800  1161988224  19842752   80576
```
The associated genera 10,9,8,7,6,5,4 all occur.

## Symmetry of minimum-genus orientable embeddings

Exact distance-preserving backtracking finds 24 automorphisms of the connected graph. A complete bijection preserving all distances preserves adjacency and conversely; the partial checks therefore do not alter the automorphism group. Predecessor ties in the maximization DP enumerate all optimum labeled rotation systems. Transport orientations by these automorphisms, changing a local orientation if the induced order permutation is odd. There are 3,432 orbits under graph automorphisms (sizes 8, 12, 24 with frequencies 16, 128, 3,288). Allowing simultaneous reversal of all local orientations yields 1,740 orbits (sizes 8, 16, 24, 48 with frequencies 2, 7, 110, 1,621). These are embedding counts only for the specified graph, not general Markoff genus formulas.

## Robustness under all single deletions

The coordinate permutations and sign changes in two coordinates generate 24 exhibited automorphisms and immediately partition the vertices into three orbits and the edges into four. Verify a representative deletion by deleting the indicated vertex or edge, leaving each surviving local port order restricted to its remaining incident edges. Every resulting graph is connected. The orientable and signed frontier recurrences apply unchanged at degree two (there is a single cyclic order); literal witness checking and alternate reverse-order solvers give the same maxima.

| Deletion representative | Orbit size | Orientable genus | Non-orientable genus |
|---|---:|---:|---:|
| vertex 012 | 24 | 3 | 4 |
| vertex 122 | 12 | 3 | 4 |
| vertex 223 | 4 | 4 | 4 |
| edge 012–212 | 24 | 3 | 4 |
| edge 012–042 | 12 | 3 | 4 |
| edge 012–013 | 12 | 4 | 4 |
| edge 122–322 | 12 | 4 | 4 |

In every case the minimum Euler genus 4 is strictly smaller than twice the orientable genus, and an actual signed witness has that Euler genus. Thus the minimum Euler genus is the non-orientable one. No single edge or vertex deletion can repair the three-crosscap claim.
