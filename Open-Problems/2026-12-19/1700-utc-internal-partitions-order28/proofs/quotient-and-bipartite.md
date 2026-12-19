# Structural exclusions and the one-partition example

An internal partition is a two-colouring using both colours such that each vertex has at least six neighbours of its own colour.

## Connected complete-or-empty block supports

Given a partition into k nonempty blocks, connect two support vertices exactly when the corresponding blocks are completely joined. This support is connected for k>1. Write q_i for positive block sizes and d_i = 12 - sum(q_j : j is a support neighbour of i). Every internal block graph must then be d_i-regular. Thus sum q_i=28, 0<=d_i<q_i, and q_i*d_i is even. These conditions are sufficient to realize each internal regular factor by the usual circulant/parity construction, but the proof below does not assume the factors have been chosen circulant.

For a nontrivial support cut, every vertex in block i has exactly sum(q_j : j is an opposite-side neighbouring block) neighbours across it. If that quantity is at most six in every block, the cut certifies **all** choices of the block graphs.

For two through six support vertices, enumerate all simple adjacency masks, discard disconnected masks, and take one least mask per relabelling. For seven and then eight vertices, extend each smaller support by one vertex with nonempty neighbourhood, canonically sorting by degree and minimising within degree classes. This reaches every connected support: remove a leaf of a spanning tree so the remaining graph is connected. For each representative, enumerate all positive ordered compositions of 28, retaining the regularity conditions above. Partial enumeration prunes only if some already committed neighbour-size sum exceeds 12. A pivot of one fixed block removes exchange of the two colours in the whole-block cut test.

| k | Graph supports | Degree-feasible size menus | Whole-block witness | Split witness |
|---:|---:|---:|---:|---:|
| 2 | 1 | 0 | 0 | 0 |
| 3 | 2 | 0 | 0 | 0 |
| 4 | 6 | 0 | 0 | 0 |
| 5 | 21 | 56 | 46 | 10 |
| 6 | 112 | 672 | 630 | 42 |
| 7 | 853 | 3854 | 3479 | 375 |
| 8 | 11117 | 23926 | 22062 | 1864 |

The 2291 non-whole-block menus have only factor degrees 0, 1, q_i-2 or q_i-1, all unique up to relabelling: independent set, matching, complement of a matching, or complete graph. This is checked individually. Literal colour replay enumerates one representative from each local symmetry orbit: counts within a complete or independent block, or counts within each pair of the matching or complement of a matching. Every colour candidate is checked directly on the expanded graph. There is a witness for every menu. The replay uses a separate composition and cut enumeration through six blocks, and recomputes all menus for the eleven exceptional seven-block supports and 61 exceptional eight-block supports.

The statement requires a genuine decomposition with 2<=k<=8. A single block would place no restriction.

## Bipartite graphs

In a 12-regular bipartite graph on 28 vertices the two original sides have 14 vertices each. Relative to the complete bipartite graph, the omitted edges form disjoint even cycles. Mark each such cycle of length 4k by repeating 0011; mark each cycle of length 4k+2 by (0011)^k followed by 01. There are an even number of the latter cycles because the total length is 28. Pair those cycles, reversing both marks on the second member of each pair. The two original sides now each have seven of each mark: the 4k cycles are balanced on both sides, and the 4k+2 paired imbalances cancel. No cycle vertex has both of its cycle neighbours of its own mark. Therefore each vertex loses at most one of its seven possible same-mark neighbours, leaving at least six. This gives an internal bisection. The same proof works for a complete bipartite graph with two equal even sides minus any spanning two-regular subgraph; the exact scope here needs only 14 on each side.

## Exactly one partition

The symmetric 28-row adjacency mask array in the checker is an explicit witness. The checker verifies no loops, symmetry, degree 12 and connectivity. Mask 4031 defines the unique part containing vertex zero. In the literal search, any valid part has size at least seven, so only sizes 7 through 21 are considered, fixing vertex zero to avoid double counting.

An independent branching count propagates red if more than six neighbours are red, blue if more than six are blue, and forces the remaining neighbours to match a fixed vertex once it already has six opposite neighbours. These implications are sound; any unresolved vertex is branched in both colours. On fully decided valid assignments it counts witnesses, skipping the all-red assignment. This second route gives the same single mask. Each vertex loses at most one same-part neighbour in any one two-edge switch, so its original margin of one or more proves one-switch stability.
