# Edge-geodesic transversals of corona products

The §5 research direction of [Prabha–Sandhiya–Manuel](https://arxiv.org/html/2610.36821v1#S5) asks for other graph products, specifically including coronas. The theorem below gives an exact decomposition on **every** core, and closed or efficiently evaluated formulas on broad core and attachment classes. It uses maximal-under-extension geodesics, not only diametral paths. This is not a closed formula for unrestricted graph inputs.

## 1. Exact separation of attachments from the core

Let G be a connected n-vertex core, n≥2. Each core vertex i is joined to all vertices of its own disjoint nonempty attachment H_i, with no other core–attachment or interattachment edges. Let omega_i be the clique number of H_i. Let sigma(H) be the minimum number of H-edges to delete to hit every **induced two-edge path of the original H**, also deleting every edge between true twins (adjacent vertices with equal closed neighbourhoods). The paths are taken in H before deletions; new induced paths after deletion do not matter. Put
```
M = sum_i (|V(H_i)| + sigma(H_i)).
```
Write T_G(A) for the fewest core edges meeting every G-geodesic between distinct vertices of A⊆V(G); in particular T_G(A)=0 for |A|≤1. Then
```
gt_e(corona) = M − max_{A ⊆ V(G)} [sum_{i∈A} omega_i − T_G(A)].
```
Thus the only attachment data seen by the core optimization are a fixed local cost and one clique-weight per vertex. Attachments are interchangeable whenever these two invariants agree.

**Proof.** The maximal geodesics are exactly:
1. Paths from one attachment to a different attachment, with their two spokes and a shortest core path. Both ends are terminal: moving farther from the opposite attachment is impossible because each neighbour of an attachment vertex is either its own core vertex (one step closer) or in its own attachment (at the same distance).
2. Two-edge paths joining nonadjacent vertices of one attachment, either via their own core vertex or via a common neighbour inside the attachment. These cannot extend: the cluster has diameter at most two and any route to outside via the core would shorten by bypassing the attachment endpoint.
3. One-edge paths joining true twins of an attachment. An adjacent pair has a length-two geodesic extension precisely when one endpoint has an attachment neighbour not adjacent to the other. The shared core neighbour cannot extend this pair. Any proposed longer extension would include a one-edge extension as its shortest subpath.

Every geodesic with a core endpoint can extend at that endpoint into its own attachment when the other endpoint is in another cluster or is a different core vertex; a single spoke can extend from the core to a core neighbour. This exhausts the possibilities. The attachment-only paths force exactly sigma(H_i) deletions, independently of spokes. From items 2 and 3, surviving spokes at each i have a clique as their attachment endpoints. Let A be the vertices with a surviving spoke. With A fixed, maximal savings in spoke deletions are omega_i at i∈A, attained by keeping a maximum clique there. Item 1 requires exactly T_G(A) core deletions. The independent choices attain the stated equality.

For a one-vertex core the graph is a cone K_1∨H. In addition to attachment-only paths, spokes to universal vertices of H are maximal one-edge paths and must be deleted. All other surviving spokes have a clique of nonuniversal vertices as their endpoints. Hence the cone value is |H|+sigma(H)−omega(H−U), where U is the universal set and the empty clique number is zero.

## 2. Local factor and general core facts

The attachment factor sigma(H) is the forced-true-twin version of the [strong triadic closure weak-edge objective](https://doi.org/10.1145/2623330.2623664): the kept edges cannot form two legs of a wedge (an induced two-edge path in the input). Equivalently, on the auxiliary graph with H-edges as vertices linked by a wedge, remove forced vertices and take a minimum vertex cover of the rest. The wedge objective itself is known; its role and forced edge rule here follow from the corona decomposition.

* For triangle-free H, kept edges form a matching and true-twin edges are exactly the isolated K_2 components. So sigma(H)=|E(H)|−nu(H'), where H' deletes the edges of those isolated components.
* For complete multipartite H with part sizes q_j, between each pair of parts kept edges are a matching, independently. An edge between two singleton parts is a true-twin edge and must be deleted. Thus sigma(H) is the sum of q_j q_k−min(q_j,q_k) for pairs of parts with max(q_j,q_k)>1, plus one per pair of singleton parts. Its clique number is the number of parts.
* A core vertex with omega_i≥deg_G(i) can always be made active in some optimum: add it to A and delete all its remaining incident core edges, at cost no more than its attachment gain. In particular if this holds at every vertex, the answer is M−sum_i omega_i+|E(G)|, since T_G(V(G)) must hit every single-edge geodesic.
* A uniform lower estimate for all cores is T_G(A)≥ceil(|A|/2) for |A|≥2. Choose a shortest cyclic tour of the terminals in the metric of G and expand each tour step as a shortest path. No physical edge can occur twice with the same orientation along the tour: remove the two occurrences and reconnect the two starts on one side and two ends on the other (reverse the intervening tour segment). The resulting cyclic terminal order has total route length at least two less, contradicting minimality; the argument also works for consecutive terminal pairs. Each physical edge is thus used at most twice. Every tour step has to be hit. This proves the estimate (for two terminals the two-way tour is immediate). We do not infer T_G(A)≥|A|−1 for general G.

## 3. Closed formula for every block-graph core; heterogeneous recursion

A block graph has each block a clique, including bridges as 2-vertex cliques. Root its block–vertex incidence tree at any core vertex r. For each vertex v, compute a bonus b_v from its child blocks. In a child block B, sort its child vertices' bonuses b_(1)≥…≥b_(t) (the parent is omitted), and set h_B=max{k:b_(k)≥k}, with zero if none. Then
```
b_v = max(omega_v, max over child blocks B of h_B).
gain over M = b_r + sum over blocks B [sum_{j=1}^{h_B} (b_(j)−j)].
```
Use an empty block maximum of zero. This evaluates the exact weighted core optimization in time linear after local sorts, once the attachment invariants are supplied.

For a uniform attachment H, each vertex bonus equals w=omega(H): induction has all child bonuses w, whence h_B=min(w,|B|−1)≤w. Write h_B=min(w,|B|−1). The closed answer is
```
n(|H| + sigma(H)) − w − sum_B [h_B w − h_B(h_B+1)/2].
```
In particular for a tree core (also heterogeneous), gt_e=M−sum_i omega_i+n−1. For example a 41-triangle block chain has 83 core vertices. With a three-vertex path attached at each vertex, sigma=1 and omega=2; the answer is 289.

**Proof of the recursion.** A block graph has a unique geodesic, going through the unique block route and using one direct edge at each visited block. A child piece is *exposed* to its parent vertex if a terminal of that piece is connected to that vertex by an intact original geodesic. At vertex v, at most one source (v active or one exposed child block) is allowed, because two from different child blocks meet along their unique shortest path through v. Multiple exposed terminals from the same block can be represented by one flag. In a child block, if k child vertices expose their subtrees, every one of their binom(k,2) connecting block edges must be cut. There are two ways to handle the parent:
* For zero exposure to its parent, cut the k edges from exposed children to the parent as well.
* For positive exposure (k≥1), those k parent edges need not be cut; allowing all of them has no extra cost elsewhere because the upstream condition uses only the one exposure flag.

No block edge at an unexposed child is needed for additional separation, and terminal-to-terminal paths wholly inside a child have already been handled. Thus these are both necessary and sufficient. If the differences between exposed and unexposed optima of the children are the sorted integer bonuses b_(j), the incremental gains at the block, before choosing whether to expose, are b_(j)−j for no exposure and b_(j)−(j−1) for exposure. Both sequences decrease; maximizing the second over k≥1 and the first over k≥0 uses the same h_B (ties harmless), so the difference is exactly h_B. All bonuses are positive since attachments are nonempty. The vertex's incremental gain for exposure is the maximum among its own clique weight and child block bonuses. Summing the zero-exposure baselines along the rooted tree proves the formula. Separately, by induction the number of cuts in a piece with t terminals is at least t minus its exposure flag (the block inequality is binom(k,2)≥k−1 for k≥1). Consequently T_G(A)≥|A|−1 on block graphs, not assumed in general. For trees there is also a direct proof: cuts must separate the terminals; root the tree at one terminal and cut the parent edge of every other terminal to achieve |A|−1.

## 4. Diameter-two cores and complete multipartite evaluation

If G has diameter at most two, all edges among A must be deleted. For nonadjacent a,b∈A, all length-two routes a-x-b must be hit. At a centre x∈A those edges have already been deleted. At each x∉A, the neighbours in A joined to x by surviving edges must form a clique of G; these choices are independent for distinct x. Therefore
```
T_G(A)=|E(G[A])| + sum_{x∉A} [|N(x)∩A| − omega(G[N(x)∩A])].
```
For a connected complete multipartite core with part sizes p_i, put a_i=|A∩part_i|. Then
```
T_G(A) = sum_{i<j} a_i a_j
       + sum_i (p_i−a_i) sum_{j≠i} max(a_j−1,0).
```
With uniform attachment weight w, it suffices to maximize over a_i∈{0,1,p_i}: fix the nonempty parts and each objective is affine separately in every positive count. Successively take an endpoint of each interval. For a complete bipartite core this gives at most nine candidate objective values. On a complete core K_n, T_G(A)=binom(|A|,2); the optimal number active is min(n,w) (one more ties if available).

## 5. Checks and status

Independent literal enumeration grows shortest paths by BFS distances and checks maximality by both possible endpoint extensions, then solves the finite edge-hitting instance by exact branching. On 839 complete corona controls (2,538 attachments), the literal path sets and optima match the decomposition: 23,832 maximal paths, 38,744 hitting-search nodes. On 1,099 cones from all attachment graphs through five vertices, the separate universal-spoke correction matches literally. The block recursion was compared with complete pair-distance tests for 74 small cores and its simplified version on 405 more; 2,025 uniform examples check the closed form. Complete multipartite comparisons check 724 terminal subsets and 612 corner optimizations. The local matching formula passes 6,228 labelled triangle-free attachments through order six. All computations are controls; none is a premise of the proofs.

General coronal optimization remains a core distance-hitting problem. The explicit block and multipartite evaluations are new within the sources checked, not a priority guarantee or a general complexity claim. Four adaptive rounds: 19 completed evaluations, 31 deferred. See the [ledger](hypotheses.csv) and run `node verification/check.js`.
