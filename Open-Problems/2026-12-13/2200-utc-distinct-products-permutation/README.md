# Exact minimum distinct products of permutations, orders 45–54

Let $M(n)=\min_{\pi\in S_n}|\{i\pi(i):1\le i\le n\}|$. We obtain the following ten additional exact values beyond the order-44 table in [Pereira de Melo, December 12, §5](https://hexagonmath.org/pdf/2612.01463v1#page=6):

| n | 45 | 46 | 47 | 48 | 49 | 50 | 51 | 52 | 53 | 54 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| M(n) | 11 | 10 | 11 | 11 | 12 | 12 | 12 | 12 | 13 | 12 |

This demonstrates new decreases at 46 and 54. The asymptotic convergence question of that work is not settled.

## Exact finite proof

A **label** is an integer product $ij$. It supplies all edges $(i,j)$ at that product in the bipartite row/column graph. A set of labels realizes a permutation exactly when its support has a perfect matching. The upper certificates in fixtures.json are literal permutations and complete product lists.

For the lower certificates, assign nonnegative integer weights $w_i$ to rows, scaled by $D=10^6$, such that for every product label $p$,
$
\sum_{i:\,\exists j\le n,\ ij=p}w_i\le D.
$
Every such inequality is verified by exact integer arithmetic. These weights were obtained by flooring a linear-programming dual candidate; the generator and its numerical accuracy are **not** trusted for proof. The actual verified weights are in the fixture.

In a branch, let $U$ be the rows untouched by the labels already selected, and let $k$ be the remaining label allowance. Set $W=\sum_{i\in U}w_i$. If $W>kD$, the branch is infeasible. A candidate further label $\ell$ can be discarded if it hits weight $s_\ell$ of $U$ with $W-s_\ell>(k-1)D$: every other future label contributes at most $D$. This only discards labels impossible in a feasible completion of this branch.

Form the graph whose labels are all already selected and all currently allowed future labels. Reject if this graph has a Hall obstruction: there is a set $S$ of left vertices with fewer neighbors than $|S|$. The replay's independent breadth-first alternating matching method produces $S$ at a failed augmentation, and independently counts its literal neighbor set to verify the strict deficiency. The earlier discovery implementation used recursive depth-first matching; the replay does not rely on its return code.

If $U$ is nonempty, choose one uncovered row; every completion has at least one future label incident to it. Otherwise check the currently selected support for a perfect matching. When it lacks one, take a Hall obstruction in that selected support and branch on future labels with an edge from $S$ to outside its current neighbor set. Any completion has at least one such label. In either kind of branching, partition completions by their first chosen label among the ordered options: each sibling excludes only the options already considered. Thus the exhaustive recursion never discards a feasible completion. It ends since each child consumes one label. It performs no memoization that ignores these forbidden labels.

Exact negative replay: run node verify.js in this directory. The lower cap is one below the displayed optimum, and n=44 is included as a previously solved control. In the first replay the lower searches visited respectively 5,498, 1, 7, 1, 134,955, 56,144, 7,243, 3,384, 430,380, and 1 nodes. Integer weight alone excludes the lower caps at 46, 48, and 54. The 49 and 53 runs are the largest. No floating-point optimizer bound is used as a certificate.

At n=44 the row-cover relaxation is genuinely weaker. Labels 34, 120, 140, 396, 546, 608, 899, 989, 999, 1025 cover all 44 rows, and the same integer weights rule out a 9-label row cover. Nevertheless, the exact Hall search excludes every 10-label perfect matching.

## Two general structural observations

- $|M(n+1)-M(n)|\le 1$. Extend an optimum by a fixed point to add at most one label. Conversely, delete $n+1$ from its permutation cycle, connecting its predecessor to its successor when needed; this too introduces at most one label.
- If $p$ is prime, $M(p)\ge M(p-1)$. Every label touching row or column $p$ in order $p$ is private to the unordered pair $\{p,j\}$: a product divisible by $p$ requires a factor divisible by $p$, and only $p$ is available. If $p$ is fixed, just delete it. Otherwise its deletion leaves a path on the other vertices of its permutation cycle. Replace this path by alternating transpositions along its edges and, if its vertex count is odd, one fixed point. The path edges reuse old labels, the fixed point adds at most one label, and at least one private label touching $p$ has been removed. All other cycles stay unchanged.

A more general exact prime-peeling reduction is available. Let $T$ be any set of atomic vertices, meaning that every product touching a vertex of $T$ occurs only in the two orientations of a single unordered pair (or in a single loop). Examples include every prime in $(n/2,n]$. An optimum can be chosen with every vertex of $T$ on a cycle of length one or two: on each longer even cycle with an atomic vertex choose alternate transpositions; on each longer odd cycle with such a vertex, pair the other vertices along the path and fix the atomic vertex, paid for by a deleted private label. If $C=[n]\setminus T$ and $M(B)$ denotes the same permutation problem over a subset $B$ of the integers, this proves
$
M(n)=\min_{\substack{S\subseteq C\\|S|\le |T|}}\left(M(C\setminus S)+
|S|+\left\lceil\frac{|T|-|S|}{2}\right\rceil\right).
$
Here $S$ consists of the ordinary vertices matched to atomic ones. Those cross pairs and all remaining atomic pair/loop products are distinct and private, and arbitrary atomic pairing attains the ceiling. This structural reduction is independent of the finite verifier.

## Prior and scope

The published mathematical framing as minimum-label perfect matching, equivalence via Hall's theorem and computational table through 44 are credited to [Pereira de Melo](https://hexagonmath.org/2612.01463v1). The same preprint already demonstrates smaller-index nonmonotonicity and a prime-pairing upper construction. Its asymptotic bounds and open Question 1 are unchanged. The new endpoint here is the consecutive exact table through 54, with integer replay. No priority claim beyond the dated targeted search.
