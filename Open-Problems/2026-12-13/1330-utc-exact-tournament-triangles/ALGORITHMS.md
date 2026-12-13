# Parameterized and structural algorithms

The observed input D is an oriented graph; its arcs cannot be reversed. Write H for the missing undirected edges and a_v for observed outdegrees.

## 1. Minimum with a small triangle budget

Deciding whether some completion has at most K directed triangles is fixed-parameter tractable. One exact implementation needs O(n² + (K+2)2^K) arithmetic operations, counting standard word-RAM operations with words adequate to address the exponential table (a polynomial-in-K factor suffices on a bit model). It can return a minimizing completion on yes-instances. Memory is polynomial in n plus O(2^K) integers when components are handled in sequence.

### Strong components decouple the minimum

Let D's strongly connected components be C_i. In any completion the number of cycles internal to these sets is at least the sum of their independent minima. Conversely, order the C_i topologically in the condensation of D and point every cross-component missing edge forward. Then no cyclic triangle uses multiple components, and optimal completions can be chosen independently inside the C_i. Hence the lower bound is attained.

A strong tournament on s≥3 vertices has at least s−2 cyclic triangles. For completeness, start with any cyclic triangle, which exists because a tournament with no such triangle is transitive. Grow the current proper strongly connected induced set U. If an outside vertex has both an in-neighbor and an out-neighbor in U, it extends U strongly and creates a triangle: along a directed path in U from one of its out-neighbors to one of its in-neighbors, an arc crosses the two sets. If no outside vertex is mixed with respect to U, let O be dominated by U and I dominate U. Strong connectivity of the full tournament forces both parts and an edge O→I, since otherwise U∪O cannot reach I or O cannot leave itself. Adding its two endpoints gives a strongly connected set and at least |U|≥3 new triangles (one through each old vertex). By induction the growing set always has at least |U|−2 triangles. No existence theorem for pancyclic tournaments is needed.

An observed non-singleton SCC already has size at least 3 and stays strongly connected in every completion restricted to that component. So reject when L=Σ_i max(0,|C_i|−2)>K; otherwise each nontrivial component has size at most K+2 and the total size of those components is at most 3K.

### Optimal missing edges admit a linear order

By the degree identity, minimizing cyclic triangles means maximizing Σ_v binom(d_v,2). If an optimally oriented **missing** edge is directed u→v, reversing it would change this sum by d_v−d_u+1. Therefore d_u≥d_v+1, so that every newly directed edge strictly descends the completed degree. The added-edge digraph is acyclic (this is not assumed for the observed arcs). Some total order therefore lists tails before heads of all optimal **added** edges.

Inside a component, set F(∅)=0 and for each subset U of vertices set
`F(U)=max_{v∈U} [ binom(a_v+|N_H(v)∩U|,2)+F(U∖{v}) ]`.
Here observed outdegrees count only arcs internal to this original SCC; they are fixed throughout the recurrence. Choosing v first in a still-unordered set contributes exactly its observed degree plus all missing neighbors later than it. Thus the recurrence maximizes exactly over the possible optimal added-edge orders. It costs O(s2^s) on a component of size s, and storing maximizing first vertices recovers a completion. To avoid a full mask-popcount table, traverse binary subset indices in increasing order and maintain each missing-neighbor count incrementally; there are fewer than twice as many bit changes as states, each updating at most s neighbor counts. This preserves time O(s2^s) and O(2^s) auxiliary integers. Since s−2 is positive for each nontrivial component and these budgets sum to at most K, the sum of the O(s2^s) terms is O((K+2)2^K). Condensation takes at most O(n²) time using a standard SCC algorithm. The small audit implementation instead uses reachability for an independent conceptually simpler SCC check.

As a simpler additional parameter, this same ordering DP can be applied independently to connected components of H even within each original SCC, since the total degree score is a sum and changing orientations in different missing components is independent. This can only improve the bound.

### Kernel for at most K

Delete singleton observed SCCs, which contribute zero to the optimum, and keep the others with their original arcs. If L≤K, the resulting equivalent at-most instance uses at most 3K vertices. For a smaller kernel, first solve and remove all individual SCCs of size at most h, subtracting their exact minima from K. One may take h=max(3, floor(log2(K+2))) after treating K≥binom(n,3) as trivial; this is polynomial preprocessing. Remaining components satisfy s/(s−2)≤1+2/(h−1). If their lower bound exceeds the updated budget, reject; otherwise the kernel has at most `K' (1+2/(h−1))` vertices, i.e. K+O(K/log(K+2)) in terms of the original K. This kernel is for **minimization threshold** only; ordering away cross-component cycles is not valid for an exact-K constraint in general.

## 2. Exactly K for fixed K, without conflating it with the threshold

There is a direct XP decision algorithm on arbitrary inputs. In a completion with exactly K triangles, every non-singleton tournament SCC has at least s−2 of them and at least one, so the union U of all non-singleton SCCs has at most 3K vertices. Enumerate U, partition it into blocks of size at least three, and enumerate admissible strongly connected completions internal to those blocks with a total of exactly K triangles. The other vertices are singleton blocks. Check that the fixed observed cross-block arcs induce an acyclic quotient, then orient all cross-block missing arcs forward in a topological ordering. Conversely any desired completion gives one of these certificate choices. This runs in n^(3K+O(1))·2^O(K²), hence is polynomial for every fixed K. It does **not** resolve FPT for the exact-K parameter. Counting remains #P-complete even at K=0 (see [HARDNESS.md](HARDNESS.md)).

## 3. Missing forests: all counts and a fast minimum

If H is a forest, root each missing component. For each vertex v and each indication p=0,1 of whether its parent edge points out of v, store the attainable score histogram of its subtree. While merging the children, keep k, the number of outgoing child edges already chosen, together with the sum of child scores. A choice u→v determines unambiguously the opposite parent indicator in the child table. Multiply counts by ordinary integer polynomial convolution across children, and after the last child shift each score by binom(a_v+p+k,2). Roots have p=0. Finally convolve missing components, and convert each degree score s into c3=binom(n,3)−s. The same run outputs the whole attainable set and counts completions of every attainable value.

All table indices are bounded by n and O(n³); entries have at most 1+|E(H)| bits because they count orientations. Thus this is a genuine polynomial-time exact histogram/counting algorithm, even with large maximum missing degree; it does not rely on treating the triangle budget as unary input separate from the graph. The reference verifier uses dictionary convolutions rather than optimizing polynomial multiplication.

For the minimum alone the cost is much lower. At a fixed parent indicator p and total k outgoing child edges, choose the k largest differences between each child's score with outgoing-to-child and incoming-from-child parent direction. Then add binom(a_v+p+k,2) and maximize over k. Sorting those differences once at each vertex gives O(n² + |E(H)| log n) arithmetic complexity including identification of the missing graph, and a traceback obtains an optimal completion.

The complete histogram/counted result extends to arbitrary missing **pseudoforests**: in each unicyclic component choose one cycle edge, fix its two possible orientations successively by adding to the relevant observed degree, and solve the resulting forest. Sum the histograms for these disjoint choices and only then convolve separate components, avoiding an exponential product over a large number of disconnected cycles. More generally, if a spanning forest leaves r missing feedback edges, enumerating just those r orientations gives an exact complete histogram in 2^r poly(n) time. This is a fixed-parameter counting algorithm in missing cyclomatic excess, unlike brute enumeration in the total number of missing pairs.
