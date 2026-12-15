# An unconditional lower bound on stacking every odd cycle

Let $C_{2h+1}$ have vertex labels $0,1,\ldots,2h$ in cyclic order. A move consumes two pebbles at a vertex and creates one at its neighbor. Stacking means that all remaining pebbles are on one vertex, not necessarily one pebble total.

**Theorem (computer-assisted lower bound).** For every $h\ge2$,
$$5\cdot2^{h-1}-3\ \le\ \operatorname{stack}(C_{2h+1})\ \le\ 2^{h+3}-7.$
The lower bound follows from a single explicit pattern at each length. The upper bound is a simple corollary of the classical cover-pebbling theorem; no priority is claimed for that corollary. These bounds do not close the unrestricted threshold.

## Exact two-singleton theorem

Set $A=2^{h-1}$. Put $m>0$ ordinary pebbles at 0 and one marked pebble at each of $a=h-1$ and $b=h+1$. The exact smallest stackable $m$ in the three residue classes $0,A,2A$ modulo 3 are respectively
$$3A,\quad 4A-3,\quad 5A-3.$$
All and only the positive $m$ at least the corresponding minimum are stackable.

**Constructions.** To move a tagged pebble from a point $u$ to a neighbor, combine it with an ordinary pebble sent to $u$ from 0, at cost $2^{d(0,u)}$. Separate batches of source pebbles can be sent independently along shortest paths. For $3A$, pay $A$ and $2A$ to move the two marked pebbles to $h$ directly. For $4A-3$, move the mark from $a$ back through 0 and up the other arm to $b$. The source costs before arriving at $b$ are $(2A-2)+1+(2A-2)$. For $5A-3$, travel from $b$ through 0 to $a$ the other way, paying $(4A-2)+1+(A-2)$. In the last two cases move the merged pair one last step. Each schedule uses exactly the advertised ordinary pebbles. The +3 padding operation below supplies every larger $m$ of the same residue.

**Consequence.** The configuration with $m=5A-6$ is not stackable, despite having $5A-4$ pebbles in total. The threshold is $>2h+1$ (a placement with one pebble on each of any $t$ vertices is stuck for $2\le t\le 2h+1$). Above the order, a move can always reduce a larger mass to the threshold, so this obstruction gives $\operatorname{stack}(C_{2h+1})\ge5A-3$.

## Exact ancestry rule, applicable on any finite undirected graph

Give every initial pebble its own label. A play ending in a stack yields a forest of binary trees: one tree per final pebble, leaves the input pebbles, both children of an internal vertex at some common graph vertex $u$, and the parent at a neighbor of $u$. Conversely, any such forest with all roots at the same vertex can be executed in descendant-first order. Use only a given tree's labels in its moves. This converse does not require that routes be disjoint in the graph.

For a fixed source $s$ with positive degree and $k$ individually marked pebbles outside it, use states $(v,S,i)$ with vertex $v$, subset of labels $S$ and category $i$ (zero ordinary leaves, or positive ordinary leaves of residue 0, 1 or 2). $P$ denotes a single ancestry tree, $F$ a nonempty forest with same-vertex roots. Rules:
1. One ordinary leaf at $s$; one marked leaf at its original vertex.
2. Join two $P$ states at the same vertex with disjoint label masks, summing costs and moving the parent to a neighbor.
3. Regard any $P$ as an $F$, and join any two $F$ states at the same vertex with disjoint masks, again summing costs.

The cost is the number of ordinary leaves. Within each state, taking a minimum is exact: the category of a sum depends only on the two categories. A feasible positive ordinary count can be increased by 3: replace any ordinary leaf by four ordinary pebbles at $s$, make two moves to a neighbor and one back, and use the resulting pebble in place of that leaf. Thus the exact acceptance set for positive ordinary counts is the union of three progressions given by the minima over roots. The exact zero state is separate. This proves an exact algorithm for any graph, including when several marked pebbles share a vertex; only the total number of pebbles away from one pile is the parameter, not their number of occupied vertices. Restricting to $P$ instead of $F$ decides clearing. Prior work on boundary trees for pebbling is credited in the [baseline](STATE-OF-THE-ART.md); the result here is the residue-minimum formulation and its applications.

For completeness, synchronous minimum-cost relaxation is fixed-parameter tractable. Choose a minimum-cost derivation with the fewest nodes. A repeated state along a root-leaf path could be replaced by its descendant with identical graph vertex, mask, category and type, without increasing the cost; the category of every subsequent sum is unchanged. This contradicts minimality. Strict mask losses happen at most $k$ times; at a fixed mask at most $8|V|$ states occur on a path. Thus height at most $8|V|(k+1)$ suffices. Costs have polynomial bit length in $|V|$ and $k$ by the binary branching bound. Each relaxation checks disjoint masks using $3^k$ ordered pairs times a polynomial factor in graph size.

### Arbitrarily many large piles on a fixed graph: exact coordinate saturation

As a formal corollary (not a practical bound), take a fixed connected graph on $N\ge2$ vertices and color each initial pebble by its original vertex. A state now stores the output vertex, type ($P$ or $F$), and for each color either zero or its positive residue modulo three. Both stacking and clearing can be decided after truncating all sufficiently large coordinates to a congruent representative, without restricting how many initial piles are large.

For any successful vector $c$, choose, among proofs whose leaf vectors are componentwise at most $c$ with identical zero/positive residue categories, one with the fewest nodes. As before, a state cannot recur on a derivation path, because replacing a node by its same-state descendant preserves categories and never increases any leaf count. Along a path towards the root, positive color sets form a nested chain. At any one cardinality $k$ at most one support set occurs, and it has at most $2N\,3^k$ possible states. Hence there are at most $N(3^{N+1}-3)$ nodes along a path. Binary branching bounds the total leaf mass by $B=2^{N(3^{N+1}-3)}$. It follows that one can replace each color count greater than $B+2$ by its unique congruent member of $\{B,B+1,B+2\}$ without changing the answer. Indeed, the bounded proof fits every truncated coordinate, and padding by three at any original vertex recovers arbitrary larger counts in the same category, one color at a time. This gives fixed-graph decision in time polynomial in the binary input length after graph-dependent precomputation. It is not a sharp truncation bound or an efficient algorithm in the number of vertices.

## Unbounded lower certificate

For $2\le h\le11$ there are two exact checks: direct reachability in the ancestry grammar at every actual mass up to $5A+2$ (without modulo compression), and the min-plus calculation. For **every** $h\ge12$ a single finite algebraic certificate checks the desired lower bounds. It is not a cutoff extrapolation:
- [fits.json](verification/fits.json) lists 1,472 affine expressions $\alpha A+\beta 2^d+\gamma$, where $d=d(0,v)$, one per region/side/state. This was generated experimentally; the verifier need not trust how the expressions were found.
- Each label is nonnegative, at most $5A-3$, no larger than the cost of the corresponding seed if any, and no larger than the sum of input labels for **every** grammar production. Induction on an arbitrary ancestry tree/forest therefore makes these valid lower bounds, even if a particular label is not tight.
- The verifier uses $e=h-d$. It splits $d$ and $e$ into 0 through 5 individually, and two tails starting at 6 and 7 (even/odd). If just one is a tail, raise its first point by a multiple of 2 to enforce $d+e\ge12$. With two tails the first sum is already at least 12. Side, parity, adjacency and keys are constant in each region, with the neighbor exponent differing by a fixed offset. This holds since the only kinks are at $d=0$ (two incident arms), at $e=0$ (neighbor across the seam has the same distance), and at the label regions' boundary 4.
- For a proposed inequality, subtract its right and left sides in the required order. The result is of the form $\alpha A+\beta 2^d+\gamma$, hence separately affine in the independent variables $2^d$ and $2^{e-1}$, using $A=2^d2^{e-1}$. Checking the base value and coefficients of the one- or two-tail increments proves it throughout the unbounded region. The [rational implementation](verification/symbolic.py) and the [separately written integer interpolation implementation](verification/symbolic-second.js) each check 27,816 exact inequalities, including $F$ with both marks at all target vertices in all three residues.
- There is no reliance on assuming a missing cycle edge or on the Almost Stacked Hypothesis.

## Upper corollary

Use [Sjöstrand's weighted cover-pebbling theorem](https://arxiv.org/abs/math/0410129) with demand one at a specified vertex and two at every other vertex. The worst single-source demand costs $2(2^{h+2}-3)-1=2^{h+3}-7$, since the subtracted power of two is at least one, with equality at the specified vertex. After coverage start a Hamiltonian path at that vertex. Sweep with the invariant that the next vertex has at least two initially and the current vertex has at least one. If the current count is one, carry out next-to-current followed by current-to-next, consuming one pebble at the next vertex and clearing the current vertex. If the count is even, send all pairs forward. If it is odd at least three, first send pairs forward until one remains, then perform the same two-move cleanup; the next vertex still has at least one. This proves the claimed upper bound.

The stronger shortcut “cover once plus one spare, then sweep” is false: the fully occupied $C_7$ configuration $(1,1,1,2,1,1,2)$ has more than one pebble per vertex on average but is nonstackable by literal forward search.
## Limits

The experiments establish exact *almost-stacked thresholds* for several new odd cycle lengths, not an unrestricted upper bound at those numbers. General critical ASH is false on a different graph. Nothing here assumes it for cycles or claims a solution of all odd-cycle stacking.
