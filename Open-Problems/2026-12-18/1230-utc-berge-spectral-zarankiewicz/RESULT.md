# Exact matrix-norm bridge and tighter all-order spectral upper bounds

Let $S(n)$ be the spectral maximum in [She–Fan–Tan, Problem 6.1](https://arxiv.org/html/2612.28353v1#S6), and $E(n)=\operatorname{ex}(n,K_{s,t})$, with fixed $3\le s\le t$. Define $T(n)$ as the maximum induced $\ell_3\to\ell_3$ norm of a simple $K_{s,t}$-free graph adjacency matrix on $n$ vertices. Then
$$S(n)\le 3T(n),\qquad T(n)\le S(3n).$$
Consequently Problem 6.1 is **equivalent** to $T(n)=O(E(n)/n)$, with no hypergraphs in the latter statement. It is also equivalent to the corresponding bound on the $\ell_3\to\ell_3$ norms of bipartite rectangular adjacency matrices (measuring size by the sum of the part sizes).

There is also an unconditional improvement to the same paper's explicit upper bound. For every $n$,
$$S(n)\le 3 n^{1-1/s}\sqrt{(t-1)^{2/s}+\binom{s}{2}n^{-1+2/s}}.$$
Take the minimum with the old bound if needed at small $n$. For $(s,t)=(4,4),(4,5),(4,6)$ and $n=10^6$, the normalized coefficients go from $5.19615,5.33484,5.46348$ to $3.95505,4.24900,4.49206$, respectively, reductions of 23.88%, 20.35%, and 17.78%. These are upper-bound improvements, not exact values.

## Proof of the bridge

The upper bound uses the paper's Lemma 2.2 and proof of Theorem 1.2: for any nonnegative $x$ of unit $\ell_3$ norm, choose one private pair through the maximal coordinate in each triple, obtaining a triangle-free $K_{s,t}$-free representative graph $R$. The cubic sum is at most $\sum_i x_i^2 (A_Rx)_i\le\|A_Rx\|_3$.

For the other direction, take a rectangular bipartite adjacency matrix $B$, with row side $X$, and use the authors' Proposition 3.1 **without modification** to replace each column-side vertex by a pair. Its resulting hypergraph $H(B)$ is Berge-free whenever the bipartite graph is $K_{s,t}$-free. Its exact tensor radius is
$$\rho(H(B))=\|B^{\mathsf T}\|_{3\to3}.$$
Indeed, if the two coordinates of the $j$th pair are $a_j,b_j$, set $v_j=(a_j^3+b_j^3)^{1/3}$. Then $a_jb_j\le 2^{-2/3}v_j^2$, with equality for a balanced pair. For fixed $u\ge0$ on $X$, Hölder gives $\sum_j(B^\mathsf T u)_j v_j^2\le\|B^\mathsf T u\|_3\|v\|_3^2$, with a maximizing $v$ proportional to $B^\mathsf T u$. Among configurations with $\|u\|_3^3+\|v\|_3^3=1$, the product $\|u\|_3\|v\|_3^2$ is at most $2^{2/3}/3$, attained at the split $1/3:2/3$. The factors cancel against the tensor Rayleigh factor $3$. Transposing $B$ corresponds to doubling the other side, not claiming that the norms agree.

Apply this identity to the bipartite double cover of any simple graph on $n$ vertices. A $K_{s,t}$ in the double cover cannot share a projected vertex across the two sides, since that would require a diagonal adjacency. Thus the cover preserves $K_{s,t}$-freeness. Its rectangular adjacency is exactly the original symmetric adjacency matrix; the lift has $3n$ vertices. Finally $E(3n)\le \binom{3n}{2}E(n)/\binom{n}{2}$ by restriction to uniformly random $n$-vertex subsets. The same comparisons prove the rectangular version, adjusting the constant when the number of vertices is up to twice the original.

## Restricted weighted moment and edge-sensitive refinement

Let $R$ be any $K_{s,t}$-free graph, $x\ge0$, $U\subseteq V(R)$, $k=|U|$, and $\eta_v=(A_Rx)_v$. Write $Z=(\sum_{v\in U}\eta_v^s)^{1/s}$, $b=\binom{s}{2}$. Distinct ordered $s$-tuples contribute at most $(t-1)\|x\|_1^s$. For a repeated position pair, first sum at each $v$; the contribution is $(\sum_{i\sim v}x_i^2)\eta_v^{s-2}$. Summing over position pairs bounds all repetitions, with nonnegative overcount. Hence
$$Z^s\le (t-1)\|x\|_1^s+b\|x\|_2^2 k^{2/s} Z^{s-2}.$$
If $Z$ already does not exceed $A=(t-1)^{1/s}\|x\|_1$, there is nothing to prove; otherwise divide by $Z^{s-2}$ and use $A^s/Z^{s-2}\le A^2$. We get
$$Z^2\le (t-1)^{2/s}\|x\|_1^2+b\|x\|_2^2 k^{2/s}.$$
Combine this with $\|\eta_U\|_3\le k^{1/3-1/s}Z$. For $k=n$ and unit $\|x\|_3$, use $\|x\|_1\le n^{2/3}$ and $\|x\|_2^2\le n^{1/3}$ to obtain the stated global bound via the representative graph.

More generally, use any real $1\le m\le n$ and put $U=\{i:x_i>m^{-1/3}\}$, so $k\le m$. The sum of triple products outside the heavy class is at most $E(n)/m$: each triple there contributes at most $1/m$, and Corollary 2.3 bounds the edge count. Each other triple's selected representative arc starts in $U$, so by the preceding proof its sum is bounded by $\|\eta_U\|_3$. It follows that, for $\alpha=1/3-1/s$,
$$
S(n)\le 3\left[\frac{E(n)}m+
m^\alpha\sqrt{(t-1)^{2/s}n^{4/3}+b n^{1/3}m^{2/s}}\right].
$$
The first term can be sharpened to $e(H[V\setminus U])/m$ for a fixed Perron vector and hypergraph. For $s>3$, if $E(n)/n=o(n^{1-1/s})$, this inequality gives $S(n)=o(n^{1-1/s})$: choose $m/n=(E(n)/n^{2-1/s})^{1/(1+\alpha)}$ and bound the collision correction by $\sqrt b\,n^{1/2}$. The choice lies in $[1,n]$ eventually under the premise (e.g. $E(n)\ge n-1$); the general inequality applies without the premise. This is not the requested constant-factor comparison to $E(n)/n$.

## Scope and sources

The new points claimed here are the norm identity and two-sided equivalence, the row-restricted weighted bound, the explicit improvement, and the density-sensitive consequence. The graph-to-hypergraph construction, private pairs, baseline asymptotic exponent, and general lower bound are the source authors' results. [Nikiforov's Zarankiewicz spectral bound](https://arxiv.org/abs/0903.5350) bounds the ordinary graph $\ell_2$ norm, not the $\ell_3$ norm needed here. The ordinary spectral-radius bound cannot simply replace the matrix norm in the lift: even a star with $d$ leaves has ordinary spectral radius $\sqrt d$, but its adjacency $\ell_3$ norm is $d^{2/3}$. [Grosu's projective norm graph work](https://arxiv.org/abs/1607.01141) discusses $K_{4,6}$ in the usual construction; [Menezes](https://arxiv.org/abs/2609.22381) concerns a different, three-dimensional box problem. No general solution or comprehensive priority claim is made.

Two replays: the finite controls test the inequalities and representative pairs, the lift replay tests equality at the explicit optimizer and arbitrary unbalanced inputs. Numerical comparisons are illustrative; the bounds and equivalence above are analytic.
