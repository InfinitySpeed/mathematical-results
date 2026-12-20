# Optimal exponent of clique aggregation in cographs

For fixed (0<\varepsilon<1), put (k=\lceil1/\varepsilon\rceil). Among n-vertex cographs the worst-case minimum number of induced (1−ε)-dense sets needed to contain all cliques is **Θε(n^{k−1})**. An optimal-exponent family can be constructed in Oε(n^{k+1}) time by direct enumeration and adjacency checks, or Oε(n^k+n²) by interval-prefix edge counts; any queried clique can be assigned a member in O(n²). No algorithm for arbitrary bounded twin-width is claimed.

## Lower bound

Put p=k−1. Use the complete p-partite graph with parts as equal as possible; this is a cograph. The product of its part sizes counts its maximal cliques. If a candidate container chooses a_i vertices of part i and has size s, missing ordered distinct pairs number Σ a_i(a_i−1)≥s²/p−s. The density condition implies s≤p(1−ε)/(1−pε) for s>0. Every container covers Oε(1) maximal cliques, so Ωε(n^p) containers are required. The argument includes p=1 (edgeless graph). If the p equal parts have size m and ε≥1/p, the entire graph instead qualifies, confirming the strict cutoff.

An exact refinement below ε=1/p for equal parts: let V be the maximum product of p positive integer coordinates satisfying Σ a_i(a_i−1)≤ε s(s−1), without any upper bounds on a_i. Then the optimum is m^p/V+Oε,p(m^{p−1}) as m→∞. The lower bound is the box-volume count. For the upper bound, partition each axis into chunks of length a_i, where (a_i) maximizes the product, and cover the O(m^{p−1}) boundary points individually. For fixed s the product is maximized and the nonedge sum minimized by balanced coordinates, using the transfer (a,b)→(a−1,b+1) for a≥b+2. This gives a one-dimensional finite formula for V.

## Upper bound

Use the binary cotree and weighted-seed construction of Bourneuf et al., §7, with the three modifications below. Fix a leaf order where subtrees are intervals. On a given clique of size below k, return the clique itself. Otherwise extend it to a maximal clique K by the cotree rule: at a join visit both children and at a union visit the selected child (choose arbitrarily if not already forced). The trace is the union of root paths to all seeds. Seeds form an antichain, with only join nodes as pairwise least common ancestors. The container consists of:

* each hanging child subtree at an internal join of the trace with a single trace child;
* the full descendant subtree of any leaf or join seed;
* at any union seed, all leaves of its K-child and some fixed-order prefix of the other child.

These blocks are pairwise complete (their common ancestor is a join). At a join seed we can furthermore split its block into the two child subtrees. Initially seed at the lowest common ancestor of K. It is a join, and no ancestor on its path can be a join by maximality. Whenever a union seed is created its block initially includes both children in full.

Maintain that a seed block has size at least s/k, where s is the current total container size. It suffices to do any of the following while enabled:

1. At a trace join with a hanging child larger than s/k, activate that child as a seed. At a join seed, replace the seed by either child larger than s/k, retaining the other child as a hanging block. Both operations preserve the container and cover K.
2. At a union seed whose K-child exceeds s/k, replace the seed by that child. Its block was previously wholly present; only the non-K prefix leaves are discarded.
3. At a union seed of block size w with nonempty buffer, delete its last buffer leaf when k(w−1)≥s−1.

Every operation maintains the seed-size invariant: for (1) and (2) the new seed starts with all its leaves and old unaffected seed blocks do not shrink; for (3) the stated test is exactly the invariant. Replacements or additions enlarge the trace by at least one node, and truncations discard leaves permanently, so the procedure has O(n) steps and O(n²) direct query time. K is never lost. **The number of seeds is at most k−1**: the only strictly increasing operation activates a hanging block of size strictly larger than s/k while retaining all existing seeds. If there had already been k−1 seeds, their sizes and that of the disjoint activated block would sum to more than s.

At termination all hanging blocks and child blocks of join seeds have size at most s/k. A leaf has size 1. Every union seed has K-child size at most s/k, and its final block size is exactly t=ceil(s/k): it is at least t by invariant; if larger than t, it has a deletable buffer leaf and move (3) applies. Thus every part size a satisfies a−1≤(s−1)/k, including when s is not divisible by k. All missing edges lie within parts, so twice the missing edge count is at most Σ a(a−1)≤s(s−1)/k.

**Removing all free buffer exponents.** Fix the seed nodes and their K-child designations. Let u be the number of union seeds and B be the sum of all fixed block sizes. The entire terminal container is determined by the single t, since s=B+ut, and t=ceil((B+ut)/k). Equivalently B≤(k−u)t≤B+k−1. Because u≤k−1 there are at most k integer candidates. Enumerate these, skipping infeasible prefix lengths, and keep only nonempty containers passing the literal density inequality. This produces Oε(n^{k−1}) sets, including the small cliques. The query algorithm returns one of those candidates, not an arbitrary dense superset.

For direct time Oε(n^{k+1}), build and check each candidate in O(n²). For Oε(n^k+n²), precompute the 2D integral image of the nonadjacency matrix in cotree order (ignore the diagonal). All blocks of a listed candidate are ordered intervals or a union of two intervals (a union seed). Blocks are pairwise complete. A tree scan and constant many rectangle-sum operations per block give the literal missing edge count in O(n), including construction of the vertex list. The edge-count bound checks the exact target with rational ε, or any supplied exact comparison oracle at a counted arithmetic-operation cost. Complexity constants may depend on ε.

## Scope

Compared with the displayed n^{2 ceil(2/ε)}-order seed count in the proof of Theorem 48, the exponent is reduced to ceil(1/ε)−1 and matched by the lower bound. E.g. ε=0.1 gives worst-case Θ(n^9), not a runtime benchmark. The result gives g(x)≥ceil(x)−1 in Question 10 when families are explicitly output. It does not show such a width-independent g exists for k>0. Compatibility between blocks uses exact join/union relations and does not follow from a bound on the number of red links in a general contraction sequence.
