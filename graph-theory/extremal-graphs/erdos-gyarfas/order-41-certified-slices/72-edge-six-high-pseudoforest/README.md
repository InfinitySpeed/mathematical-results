# No bicyclic cubic component at 41 vertices, 72 edges and six high vertices

**Conclusion.** In a minimum-edge Erdős–Gyárfás counterexample on 41 vertices with exactly 72 edges and six vertices of degree at least four, the degree-three induced subgraph is a pseudoforest. This does not exclude the whole six-high case, smaller edge counts, or order 41.

## Reduction to two small types

Write \(L\) for the vertices of degree three and \(H\) for all others. Minimality makes \(H\) independent and every vertex of \(L\) has at least one neighbour in \(L\) ([Ducoffe–Dumitru, Lemma 3.2](https://arxiv.org/html/2609.28594v1)). Consequently \(|L|=35\) and \(|E(G[L])|=3|L|-72=33\). If \(l\) is the leaf count and \(b\) the degree-three count in \(G[L]\), then \(l-b=4\).

Each leaf of \(G[L]\) gives an unordered pair of high neighbours. These pairs are distinct (otherwise \(G\) has a \(C_4\)), and form a \(C_4\)-free auxiliary graph on six vertices (a four-cycle of pairs lifts to \(C_8\)). A \(C_4\)-free graph on six vertices has at most seven edges; the replay checks all 6435 eight-edge choices by checking common-neighbour counts. Hence \(b\le3\).

For every all-cubic vertex set \(S\) of size at most 22, \(G-S\) has at least 19 vertices and is 2-degenerate by minimality. The [exact dense-degenerate lemma](../dense-degenerate-edge-cap/README.md) bounds its edges by \(2(41-|S|)-10\). Restoring \(S\) adds exactly \(3|S|-|E(G[S])|\) edges. Since \(G\) has 72 edges, \(|E(G[S])|\le |S|\). Thus a connected bicyclic core in \(G[L]\) must have at least 23 vertices.

A subcubic connected component of cycle rank \(\beta\) has number of degree-three vertices minus leaves equal to \(2(\beta-1)\). Hence no component has rank at least three, and at most one has rank two. If there are \(q\) other cyclic components, the equality \(|E(G[L])|=|L|-2\) now forces exactly three tree components. Each tree has at least two vertices (there are no isolated vertices in \(G[L]\)). Therefore the rank-two component, and its 2-core, have at most 29 vertices. The core is either a **theta** (three paths between its two degree-three vertices) or a **dumbbell** (two disjoint cycles joined by a path): suppression of every degree-two chain gives a connected cubic multigraph on two vertices, hence the three-parallel-edge or two-loop-and-bridge shape. It has exactly two core branch vertices. Of all other vertices of the core, at most one is degree three in \(G[L]\).

## Ring restrictions and theta exclusion

In any core cycle, a vertex of degree two in \(G[L]\) must be joined to exactly one of the six highs. Ignore everything except the cycle, these pendant incidences and the six high labels. Call each cycle vertex left without this incidence a *hole*. The replays give:

- With exactly one or two holes, every cycle of non-dyadic length 14 through 29 has no labelling that avoids \(C_4,C_8,C_{16}\).
- With exactly three holes, the same statement holds for every length 18 through 29.

For two holes, rotate the first hole to position zero and reflect if necessary so the other hole is within the first half of the cyclic indices. For three holes, rotate the lexicographically least cyclic gap triple to the start; reversals may both occur and are allowed. Search all label assignments modulo first occurrence. The two directions expose cycle vertices in opposite orders; the three-hole reverse run uses disjoint half-path joins at lengths 3 and 7 for its short rejection tests.

A theta has two holes on each of its three cycles from its two branch vertices. If an extra core vertex has degree three in \(G[L]\), it lies on one of the three arms and affects only two cycles. Therefore the sum of the three cycle lengths is at most \(13+17+17=47\). That sum is twice the number of core edges, so it equals twice the core order plus two. This forces core order at most 22, a contradiction.

## Dumbbell exclusion

Each dumbbell cycle has one branch hole, and either cycle can have one further hole. Thus their lengths lie among the non-dyadic integers from 3 to 13. For each of the 308 geometric triples (core order 23–29, ordered cycle lengths \(a\le b\), bridge-path length \(n+1-a-b\ge1\)), the search keeps the entire dumbbell as a fixed subgraph. It allows one additional hole anywhere except the two branch vertices. The two C++ verifiers assign the six high labels in opposite cycle/bridge traversals, one also using disjoint half-path joins for short paths. Both cover every triple and find no completion avoiding \(C_4,C_8,C_{16}\).

At each step rejection occurs when the proposed incidence closes a simple endpoint path of length \(3,7,15\) in the existing graph. That path plus the new edge is a forbidden \(C_4,C_8,C_{16}\), respectively. The normalisation is only by permitted reflection, rotation of hole patterns, and relabeling highs upon first use. All cases exhaust; no node guard is hit. \(C_{32}\) checks are in the code but not needed on these negative scopes. The independent replays explore 13,742,858 and 15,342,127 dumbbell assignment states. The three-hole high-length scopes explore 12,397,371 and 12,503,831 states over the same 994 normalized gap patterns in each run.

Run `python3 replay.py` with a C++17 compiler. The script validates exact geometry coverage, zero survivors, and zero cutoffs; the recorded successful output is in `replay.out`.

Combined with the theta exclusion this eliminates every rank-two component, and rank at least three was already impossible by branch count. In particular, exactly two components of the cubic induced graph are trees: for a pseudoforest, the number of vertices minus the number of edges equals the number of tree components. No assertion is made for the surviving forest and unicyclic shapes.
