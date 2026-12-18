# Six snapshots suffice at the sharp Dirac degree

## Theorem

For n ≥ 4 and any ordered sequence of at least six simple undirected graph snapshots on the same n vertices, a sufficient common minimum degree for a strict all-pairs temporal spanner of exactly 2n−4 time-edges is floor(n/2), except that n=5 requires 3. These thresholds are necessary. The construction uses only six snapshots and takes O(n³) time with adjacency matrices. Strict paths use strictly increasing snapshot indices; the same underlying edge may occur at multiple times.

More generally, write d_i for the minimum degrees of six chosen snapshots. It suffices that d_1+d_2 and d_5+d_6 are at least n−1 and that the middle pair either (i) has d_3+d_4≥n and min(d_3,d_4)≥2, or (ii) has odd n≥7 and both degrees at least (n−1)/2.

## 1. A square in the two middle snapshots

Let A,B be those graphs. If (i), name the one with larger minimum degree A, so its minimum degree d_A is at least ceil(n/2). If (ii), either name is allowed and d_A ≥ (n−1)/2. The order of the two colors does not affect the existence of an alternating square.

If A⊆B it suffices to find an uncolored square in A. If there is no square, the neighbors of any vertex v have disjoint sets of other neighbors, so deg_A(v)(d_A−1) ≤ n−1. This excludes all the stated cases except n=4 (minimum degree 2 makes A the complete graph minus a submatching, which contains a square) and the odd endpoint n=7, d_A=3. At that endpoint the inequality forces every degree to be 3, impossible by parity.

Otherwise take an edge xu in A but not B. Put Z=N_B(u) and W=N_B(x); both omit x,u. If distinct z∈Z,w∈W are adjacent in A, then x,u,z,w is the desired alternating square. Assume no such A adjacency.

**Case (i).** If z∈Z\W then its A-neighbors lie in the complement of W∪{z}, of size at most n−d_B−1≤d_A−1, impossible. Symmetrically W⊆Z. Thus Z=W, and every z in it is joined in A to every vertex outside it: the complement has size at most d_A. In B both x and u are joined to every point in Z. Any two different elements of Z, together with x,u, therefore make a square.

**Case (ii).** Set n=2m+1. If z∈Z\W, then there are at most m available A-neighbors outside W∪{z}; degree at least m forces xz in A. Likewise w∈W\Z forces uw in A. These two vertices, when both exist, give the alternating square x,z,u,w. If Z is properly contained in W, then |W|≥m+1; for z∈Z the complement of W contains at most m vertices, so again xz is forced. Choose w∈W\Z as before. The symmetric nesting is identical after interchanging endpoints.

It remains that Z=W, of size at least m≥3. Each point of Z misses at most one A-neighbor outside Z. Consequently Z∩N_A(x) and Z∩N_A(u) have union Z. If both are nonempty, take different representatives and form x,z,u,w. Otherwise exchange x,u if needed so that x has no A-neighbor in Z. Every z∈Z is then A-adjacent to every point outside Z except x (since the latter set has size at most m). Also x is A-adjacent to every other point outside Z, by its minimum degree. If some v outside Z other than x has a B-neighbor b outside Z, then b≠x,v and x,b,v,w is alternating for any w∈Z. Otherwise every point outside Z has all its B-neighbors in Z; since the preceding A degree condition forces |Z|=m, these B edges are complete. Take any two points in Z and any two points outside Z other than x; all their crossing edges are present in both colors, finishing the proof.

For computation one can find a square in O(n³) by trying a pair of opposite vertices and finding two distinct representatives of the two ordered common-neighbor sets. The argument never demands color-disjoint snapshots.

## 2. Attach each remaining vertex before and after the square

Let C be the four square vertices. A two-time attachment with earlier snapshot E and later snapshot F works whenever d_E+d_F≥n−1. Set R=C∪N_F(C). For each v∈R\C choose one F edge to C. For each v outside R, choose one E edge to R. Such an edge exists: |R|≥d_F+1 (it contains the closed F-neighborhood of a core vertex), and a vertex outside R has at most n−|R|−1≤n−d_F−2<d_E neighbors outside R. Every exterior vertex now reaches C in times 1,2 using at most two edges, and exactly n−4 edges were selected in total. Apply the same construction with times reversed for outward travel in times 5,6. The alternating square connects all ordered pairs of its own vertices in times 3,4, so the union of the attachments and four square edges serves all ordered pairs, with exactly 2(n−4)+4 time-edges.

For every n≥4 the classical gossip lower bound shows optimality: linearly order edges of each time arbitrarily; all strictly increasing paths remain increasing, so a smaller temporal spanner would give a smaller complete telephone schedule. For every n a repeated balanced disjoint union of cliques rules out floor(n/2)−1. At n=5 the repeated 5-cycle has degree 2, yet no six-call schedule, by [Bumby, Theorem 1](https://sites.math.rutgers.edu/~bumby/telephone.pdf) (the footprint of an optimal schedule must contain a four-cycle). The replay independently checks all 15,625 length-six sequences on C5. At n=5 minimum degree 3 falls under case (i).

## 3. Boundaries and comparison

- The dated literature gate identified Bowtell–Morrison–Ogden Thm 1.5/§8 as the direct comparison: their bounded-degree-tree method uses a fixed positive degree surplus, sufficiently large n, and order log(n) available times. The present theorem removes the degree surplus and replaces this with six for unrestricted undirected snapshots, without improving the classical 2n−4 edge optimum itself.
- Two disjoint two-snapshot windows alone give 2n−2 edges with a single common pivot, by the same attachment proof with |C|=1. This is not optimal in edge count.
- Trying to delete an outer time merely by using the one-layer attachment template cannot work uniformly: the four core vertices would have to dominate that snapshot. For G(n,3/5), each fixed four-set dominates with probability (1−(2/5)^4)^(n−4). The union bound over four-sets tends to zero, while Chernoff and the union bound give minimum degree ≥floor(n/2) with probability tending to one. This says nothing about a different five-time construction. The exact minimum lifetime between the trivial lower bound and six is not claimed.
- Independently searched terminology and adjacent results are logged in the pre-experiment ledger. No claim about simple temporal cliques, directed variants, or absolute priority.
