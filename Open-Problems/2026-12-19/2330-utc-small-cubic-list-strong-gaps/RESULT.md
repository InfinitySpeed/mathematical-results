# A restricted-palette theorem

Let F have a proper coloring with k independent classes of size at most three, k≥3. Every assignment of k-element lists from one common (k+1)-element palette is colorable if either:

1. at least one class has fewer than three vertices; or
2. in the graph on V(F) whose edges are pairs **in different classes** that are **nonadjacent in F**, a connected component contains two vertices in the same class.

This is a fixed-palette statement, not unrestricted list choosability.

**Proof.** Each vertex misses exactly one palette color. For each class let D be the set of its missing colors, of size at most three. A distinct representative from each class's common list colors every class monochromatically. If Hall fails, some subset of classes has common-list union smaller than its cardinality. Since each common list has size at least k−2, only subsets of size k−1 or k can fail.

If k−1 classes fail Hall, their missing sets all equal the same triple {a,b,c}. If the other class permits one of these colors throughout, use it for that class, split one of the k−1 classes using the other two of {a,b,c} (each vertex permits at least one of the two), and color the k−2 remaining classes by distinct colors outside {a,b,c}. If no such color is permitted throughout the last class, all k missing sets are the same triple.

If all k classes fail Hall, there are two colors a,b appearing somewhere as missing in every class. Split one class using a and b. Every other class excludes at most one color from the remaining k−1 colors; the only Hall failure is if they all exclude the same third color c. If this happens for a first choice of split class but the missing sets are not all the same triple, split one of the other classes instead. With the original split class now retained, its missing set has no common third color with any of the originally retained classes still present (at least one such class remains because k≥3). The representatives therefore exist. This leaves only the case in which every class contains three vertices whose distinct omitted colors are a,b,c.

If a class has fewer than three vertices the exceptional case is impossible. Otherwise, in the graph of cross-class nonadjacencies, condition 2 forces a nonedge xy between two different classes with different omitted colors, by following a path joining two vertices within a class. Say x misses a and y misses b. Color x and y both c, the other two vertices in x's class both a, and the other two vertices in y's class both b. The only reused color across classes is c, on the nonadjacent pair. Give every remaining class its own color outside {a,b,c}. This yields a list coloring.

## Exhaustive small cubic consequence

Using the primary [House of Graphs census](https://houseofgraphs.org/Cubic), the exact totals of connected simple cubic graphs at orders 10 and 12 are 19 and 85. Our constructive generator starts from K4 and uses pair-edge insertion, triangle expansion at a vertex and diamond insertion on an edge, plus pair-edge insertion across components of split seeds. We only rely on the official totals for completeness: every graph constructed is checked connected simple cubic, and a separate backtracking isomorphism checker verifies pairwise inequivalence. Since counts match, there is no missing graph. No official catalogue bytes are redistributed.

Compute the edge-conflict graph and ordinary chromatic indices independently by (i) list branching with symmetric uniform colors and (ii) exact cover DP by induced matchings. The order-10 histogram for indices below six, at six and above six is (1,1,17), versus (0,33,52) at order 12. The unique order-ten candidate has two unlabeled ordinary six-colorings, both class sizes (3,3,3,2,2,2). All 33 order-twelve candidates have a six-coloring with six triple classes, and in every case some cross-class nonadjacency path rejoins one class. The exact proof above applies in both orders. As an independent check of the only difficult seven-color scenario, enumerate the 6^5 omitted-color assignments per order-twelve graph after normalizing the first triple; all 256,608 instances color with no timeout. Simulations using larger palettes supplied no counterexample, but do not establish an exclusion there.

Any smaller counterexample than the prior 14-vertex example therefore needs at least eight colors in the union of a six-list obstruction. This does not resolve its existence or move the unrestricted interval [10,14].
