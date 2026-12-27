# Polynomial-time exact pairwise distance preservation with two hubs

**Theorem.** For a finite simple undirected graph with a vertex cover of size at most two, a minimum-cost exact preserver for any list of demand pairs can be found in polynomial time. This allows nonnegative rational lengths and independently specified nonnegative rational costs. Distances of disconnected pairs are infinite and impose no constraint. With unit lengths and costs, the theorem gives the complementary polynomial side of the NP-hardness at vertex cover three in [Simonov–Soheil–Verma, Theorem 4](https://arxiv.org/html/2603.21442v1#Thmtheorem4). It does not improve the universal extremal size bound.

## 1. Fixing a hub witness

Use hubs A,B, adding isolated dummy vertices if needed; all other vertices are independent. If the cover is not provided, all pairs of hubs can be checked in polynomial time. Denote the actual hub distance by D. A simple shortest hub path is either AB or A–w–B. Branch on retaining one such shortest path, or on not using a hub connection at all. For a retained witness force its edges, set delta=D, and count a forced hub edge at its cost. In the no-witness branch set delta=infinity and use only routes with no hub crossing; the produced graph is permitted to contain a crossing incidentally.

Completeness: any preserver that retains some shortest A–B path is covered by its branch. Otherwise a demanded shortest path cannot cross between the hubs: the subpath of any shortest path between the hubs must itself be an original shortest hub path. This holds for zero lengths, since any shorter walk could be shortened to a path of no greater length. Soundness: the routes below are walks composed of present edges. When a walk repeats an endpoint because the connector uses that endpoint, erasing repetitions leaves a path of at most the desired length and hence of exactly the desired length. Demands that consist of the two hubs are feasible only in a retained-witness branch (unless originally disconnected).

## 2. A two-variable representation

At each nonhub vertex i, use x_i=1 when its A edge is present and y_i=1 when its B edge is absent. Unavailable edges have fixed corresponding variables, and every vertex appearing in a nontrivial finite demand must have a nonempty selected incidence set, i.e. y_i implies x_i. The two singleton states are A-only (y_i=1) and B-only (x_i=0); their complement among feasible states is both. Hub-to-leaf demands need at least one of the eligible incident edges: eligibility is determined by the original distance and whether a hub crossing is provided. If exactly one option is eligible, force that edge; two use the nonempty incidence condition; no option is infeasible.

For a demand i,j between nonhubs write a_i,b_i for the two incidence lengths, with infinity for a missing edge. The possible walk lengths with first and last hub specified, in order AA,AB,BA,BB, are

    a_i+a_j, a_i+delta+b_j, b_i+delta+a_j, b_i+b_j.

Let R be the ordered hub choices whose length equals the finite original distance. Every proposal has length at least that distance: finite proposals correspond to original walks. Keep the demand if the selected incidence sets admit an element of R. If R is empty the branch fails. If a projection of R is a singleton, force that incidence at its endpoint, and also force the other incidence if its projection is a singleton. This is sufficient because with a singleton projection the relation is the product of its projections.

If both projections are full, R contains AA and BB. To see this, if one is missing but the projections are full, both off-diagonals must be allowed. Both diagonals are then finite, delta is finite, and the sum of their lengths is twice the original distance minus 2 delta. Since neither is smaller than the original distance, delta=0 and both are equal to the original distance, contradiction. Thus the remaining constraints are implications:

* If AB is not allowed, exclude i=A-only and j=B-only, i.e. impose y_i implies x_j.
* If BA is not allowed, impose y_j implies x_i.

This is sufficient even with both edges selected at some endpoints: in that case one of the diagonal choices already works. It also handles delta=infinity without subtracting infinities.

## 3. Minimizing cost

Each branch is minimum-weight closure under the above implications and forced 0/1 values. The objective, apart from constants, is sum_i(c_i^A x_i - c_i^B y_i). For an s–t cut, put variable 1 on the source side. A positive variable coefficient gives a variable-to-sink arc of that capacity; a negative one gives a source-to-variable arc of its absolute value. Each implication gives a sufficiently large arc forward; forced 1 and 0 give sufficiently large source-to-variable and variable-to-sink arcs respectively. Any capacity larger than the total absolute coefficient sum suffices. Ignore a branch if every cut violates a hard arc. Take the least original edge cost over feasible branch witnesses. There are O(n) branches, O(n+p) cut arcs per branch, and input rational arithmetic is polynomial. The nonnegative costs ensure irrelevant edges can be omitted; no instruction is given to include isolated vertices in the solution edge set.

## 4. A blockwise extension

In an arbitrary graph, project each demand to the entry/exit vertices in each successive block of its block-cut tree. A path connecting the endpoints traverses the same block-cut chain; a simple path cannot detour off the chain and return. Original distances add along it. Retained distances can only increase in each block, so exact preservation holds iff each projected distance is preserved. The global optimum is the sum of independent block optima. Consequently the theorem handles mixed graphs whose blocks are either cover-two or simple cycles, even if the global cover is large. For a bridge retain it exactly when some projected demand uses it.

For a cycle, each nontrivial demand has two arcs. Every edge in a uniquely shorter arc is forced. For every equal-length pair of arcs, two omitted edges cannot lie on opposite sides. Label each nonforced edge by its side in every tied demand. A feasible omission set lies in one signature class (or is empty), and every such class is feasible as an omission set. Omit a maximum total-cost class, since edge costs are nonnegative. This handles costs and lengths independently and does not rely on antipodality in the unweighted sense.

## 5. Checks and limits

The cut optimizer was compared with literal all-edge-subsets optimization using Floyd–Warshall and full original-demand checks on every cut witness. The second oracle optimizes over original edge masks and does not encode the branch, closure or endpoint-choice conditions. The finite checks include zero lengths/costs, disconnected demands, unequal edge lengths, and direct hub edges. See the run ledger. The theorem supplies a tractability boundary but does not resolve the general extremal size conjecture or replace the published hardness proof.
