# A smaller uniform upper bound for induced N-plus saturation

For a finite poset $P$, write $\mathrm{sat}^*(n,P)$ for the minimum cardinality of an induced-$P$-free family of subsets of $[n]$ that ceases to be induced-$P$-free upon adjoining any missing subset.

Let $N^+$ be the five-element poset with two incomparable maximal elements $t,u$ and three pairwise incomparable minimal elements $z,p,q$. Its strict comparabilities are exactly $z<t,z<u,p<t,q<t$.

Ivan and Jaffe [arXiv:2612.44961v1](https://arxiv.org/abs/2612.44961) proved $\mathrm{sat}^*(n,N^+)=\Theta(\sqrt n)$, disproving the bounded-linear dichotomy for induced poset saturation. Their Theorem 3 gives an upper bound $6k+8$ when $n=k^2+3$ and their Theorem 4 gives $300\sqrt{n-3}+8$ for all $n\ge12$.

We refine their construction outside the square subsequence; the order of growth and the lower bound remain their results.

**Theorem.** For $n\ge12$, let $k=\lfloor\sqrt{n-3}\rfloor$ and $r=n-3-k^2$ (so $0\le r\le2k$), and let $\delta=1$ if $k$ is even and $r=k$, and $0$ otherwise. Then

$$
2\sqrt n\le \mathrm{sat}^*(n,N^+)\le
\begin{cases}
6k+6r+8+\delta,&0\le r\le k,\\
8k+7(r-k)+10,&k<r\le2k
\end{cases}
\le15\sqrt{n-3}.
$$

In particular the square-subsequence upper bound is unchanged. The improvement concerns an explicit uniform coefficient, not the sharp asymptotic constant.

## A partition construction

Let $U$ be a finite set and $P_0,P_1,P_2$ be partitions of $U$, each with at least three nonempty blocks. Require every block of each partition to meet every block of either other partition. Indices below are modulo three. Add three new elements $W=\{0,1,2\}$, disjoint from $U$.

We use Ivan and Jaffe's three tagged families. For $A\in P_i$, and subsets $Y,Q\subseteq U$, put

$$L_i(Y)=Y\cup\{i\},\quad H_i(Q)=(U\setminus Q)\cup\{i,i+1\},$$

$$M_i=U\cup\{i\},\qquad E_i=\{i,i+1\}.$$

The base family contains $\varnothing$, $U\cup W$, all $M_i,E_i$, and $L_i(A),H_i(A)$ for each block.

For each $A\in P_i$, choose one point of every intersection $A\cap B$ with $B\in P_{i-1}$, and write $m_i(A)$ for their set. Include $L_i(Y)$ for all $Y$ in a chain from $m_i(A)$ through $A$ adding one element each time.

Next define the forced set

$$F_i(A)=\bigcup_{B\in P_{i+1}} (A\cap m_{i+1}(B)).$$

For each $A\in P_i$, include every $H_i(Q)$ with $F_i(A)\subseteq Q\subseteq A$. This is an upper cluster with $2^{e_i(A)}$ members, where $e_i(A)=|A|-|P_{i+1}|$.

**Lemma.** This explicit family is induced-$N^+$-saturated if every block $A$ contains a point that is singleton in its intersections with both other partitions, and $e_i(A)\le2$ for all $i,A$. Its size is

$$8+2\sum_i |P_i|+\sum_{i,A\in P_i}\bigl(e_i(A)+2^{e_i(A)}-1\bigr).$$

Here the linear term counts the extra lower-chain sets: summing $|A|-|P_{i-1}|$ over blocks and indices equals summing $e_i(A)$.

### Freeness

Neither $\varnothing$ nor $U\cup W$ can lie in an induced $N^+$, because every vertex of this poset has an incomparable partner.

Sets from different tagged groups are incomparable. The only possible inclusion between a lower-chain member and an upper-cluster member of different groups, by tags, is $L_{i+1}(Y)\subset H_i(Q)$. If $Y$ belongs to the chain for $B\in P_{i+1}$ and $Q$ to the cluster for $A\in P_i$, both $Y$ and $Q$ contain the designated representative of $A\cap B$. Hence that inclusion is impossible. The other cross-group pairs are excluded by tags, the nonempty omitted set in an upper cluster, or the nonempty ground components of lower chains.

Within group $i$, the lower chains of different blocks are incomparable; the set $E_i$ is incomparable with all of them. Every upper-cluster member for $A$ contains $E_i$ and all lower chains for blocks other than $A$. It is incomparable with every lower-chain member for $A$: a point singleton in both relevant intersections lies in both $m_i(A)$ and $F_i(A)$, and therefore in every lower-chain ground component and every omitted set $Q$ for that cluster. Upper clusters belonging to distinct blocks are incomparable. The set $M_i$ contains every lower-chain member, not $E_i$, and is incomparable with every upper-cluster member.

An induced copy must lie in one group, since each minimum has a comparison to a maximum and the comparability graph of $N^+$ is connected. The set $E_i$ cannot be a maximum in a copy: it has no nonempty strict predecessor. A lower-chain member cannot be a maximum either. All its nonempty predecessors lie in its own chain, and any member incomparable with that maximum contains no element of its chain, so there is no shared minimum.

It remains to consider the two maxima.

- If they are in different upper clusters, every shared minimum is a lower-chain member for a block other than the two cluster indices, or $E_i$. Every such shared minimum is comparable with all upper-cluster members in either cluster. Thus two incomparable exclusive minima below either maximum would have to belong to the same lower chain, impossible.
- If they are in the same upper cluster, every ordinary lower-chain member or $E_i$ below one is below both. Exclusives must belong to that cluster and would be comparable with an ordinary common minimum. Thus all five elements would have to be in the one cluster, whose cardinality is at most four.
- If one maximum is $M_i$ and the other is in the cluster for $A$, then the exclusive minima below $M_i$ can only belong to the chain for $A$. Exclusive minima below the other maximum can only be $E_i$ and upper-cluster members from $A$. The latter are comparable with every shared minimum, so at most the single $E_i$ is eligible.

These contradictions prove induced freeness.

### Saturation

For a missing set $X$, write $Y=X\cap U$ and $T=X\cap W$. In the table, a tuple $(t,u;z;p,q)$ supplies a copy of $N^+$: maxima first, common minimum second, exclusive minima below $t$ last. All listed blocks in a row are distinct unless stated otherwise. The table covers the original base-family cases and the new lower-chain/upper-cluster exceptions.

| Condition | Witness |
|---|---|
| $T=\varnothing$, $Y\ne\varnothing$; choose $A,B\in P_0$ neither containing $Y$ | $(M_0,M_1;X;L_0(A),L_0(B))$ |
| $T=\{i\},Y=\varnothing$; put $j=i-1$, choose $A,B,C\in P_j$, any $D\in P_i$ | $(H_j(A),H_i(D);X;L_j(B),L_j(C))$ |
| $T=\{i\}$, $\varnothing\ne Y\subsetneq A\in P_i$, $Y$ misses a block $D\in P_{i-1}$; choose $B,C\ne A$ in $P_i$ | $(M_i,H_{i-1}(D);X;L_i(B),L_i(C))$ |
| Same proper-subblock case but $Y$ meets every predecessor block. Choose the member $Z$ of the chain for $A$ of size $\lvert Y\rvert$ and $B,C\ne A$ | $(H_i(B),H_i(A);L_i(C);X,L_i(Z))$ |
| $T=\{i\}$, $Y$ neither contained in a block nor contains a whole block; take $A$ meeting $Y$ and $B\ne A$ | $(M_i,H_i(A);L_i(B);X,L_i(A))$ |
| $T=\{i\}$, $Y$ contains $A$ but not all of $B$; some third block $C$ meets $Y$ | $(H_i(C),X;L_i(A);E_i,L_i(B))$ |
| Same case but no third block meets $Y$; then $Y=A\cup B'$ for $\varnothing\ne B'\subsetneq B$; choose $C\ne A,B$ | $(H_i(B),X;L_i(A);E_i,L_i(C))$ |
| $T\supseteq\{i,i+1\}$, $Y$ does not contain all of two blocks $A,B$, and a third $C$ meets $Y$ | $(H_i(C),X;E_i;L_i(A),L_i(B))$ |
| Same case, $Y\ne\varnothing$, only $A,B$ can meet $Y$; rename $A$ to meet it, choose $C\ne A,B$ | $(H_i(A),X;E_i;L_i(B),L_i(C))$ |
| Same case, $Y=\varnothing,T=W$; choose $A,B,C\in P_i$ | $(H_i(A),X;E_i;L_i(B),L_i(C))$ |
| $T=\{i,i+1\},Y=U$; choose $A,B\in P_i$, $C,D\in P_{i+1}$ | $(X,H_{i+1}(D);L_{i+1}(C);L_i(A),L_i(B))$ |
| Exactly one block $A$ of $P_i$ is not contained in $Y$, and $T=W$; choose $B\ne A$ | $(X,H_i(B);E_i;E_{i+1},E_{i+2})$ |
| Same one-absent-block case, $T=\{i,i+1\}$, put $Q=A\setminus Y$. If $Q$ misses a successor block $R$, choose $R'$ meeting $Q$ and a third $R''$ | $(H_{i+1}(R''),X;L_{i+1}(R);L_{i+1}(R'),E_{i+1})$ |
| Remaining upper exception: $Q$ meets every successor block, but misses a representative of $A\cap B$ with $B\in P_{i+1}$. Choose $C,D\ne A$ | $(X,M_{i+1};L_{i+1}(m_{i+1}(B));L_i(C),L_i(D))$ |

Each witness follows by the indicated containments and disjointness of blocks. The lower-chain exception uses $|Y|\ge|m_i(A)|$; since $X$ is missing, $Z\ne Y$, and their equal size makes them incomparable. The last upper exception uses that $m_{i+1}(B)\cap A$ is precisely the designated representative, so it avoids $Q$.

The table is exhaustive: for a single tag, $Y$ is empty, contained in one block, contains no whole block, or contains one and misses part of another. The case $Y=U$ is $M_i$. For two or three tags choose a pair $\{i,i+1\}$ in $T$; either zero, one, or at least two blocks fail to be contained in $Y$. If none fails and $T=W$, the set is already in the family. If one fails, the only missing upper sets not covered by the last two rows would have $F_i(A)\subseteq Q\subseteq A$, but those sets are all included. Where $Y=\varnothing$ and $T$ is a pair, the set is $E_i$, already included.

This proves saturation and the lemma. □

## Choosing the partitions

Write $n-3=k^2+r$ with $k\ge3$. The partitions are rows, columns, and cyclic diagonals $i+j\bmod k$. All pairs of blocks from distinct partitions intersect.

**Case 1: $0\le r\le k$.** Start with a $k\times k$ square and double $r$ cells. For odd $k$, use cells $(i,i)$, $0\le i<r$. For even $k=2m$, use the first $r$ positions $(i,j_i)$ of the permutation

$$j_i=\begin{cases}i&i<m,\\ i+1&m\le i<k-1,\\m&i=k-1.\end{cases}$$

Rows and columns have at most one doubled cell. For odd $k$, so do diagonals; for even $k$, all diagonal indices occur except $k-1$, with the sole repeated index $m-1$ (both doubled only when $r=k$). At most two doubled cells lie in any block, so every block has an undoubled point singleton in both relevant intersections. Each partition has $k$ blocks and $e_i(A)$ counts the additional points of its block. For $c(e)=e+2^e-1$, we have $c(0)=0,c(1)=2,c(2)=5$. Each extra point adds a total of six to the repair count, except that a repeated diagonal contributes one more. The lemma gives $6k+6r+8+\delta$.

**Case 2: $k<r\le2k$.** Start with a $k\times(k+1)$ rectangle, and double $t=r-k$ cells. Use $(i,i)$ for odd $k$; for even $k$ use the same permutation above except replace $j_{k-1}$ by $k$. The selected rows, columns, and cyclic diagonals are all distinct. Row-diagonal pairs have one size-two intersection per row and diagonal before doubling (columns $0,k$); other relevant intersections are singletons. Each row or diagonal has at least $k-2\ge1$ points singleton in both intersection systems after doubling at most one cell; each column has at least $k-1$. The partition sizes are $k,k+1,k$. Thus row-to-column and column-to-diagonal costs are $2t$ each. The diagonal-to-row cost is $2(k-t)+5t=2k+3t$. All excesses are at most two, and the lemma gives $8k+7t+10$.

For Case 1 the expression $15\sqrt{k^2+r}-6k-6r-9$ decreases in $r$ on $[0,k]$ and at $r=k$ is at least $3k-9\ge0$. For Case 2, $15\sqrt{k^2+r}-k-7r-10$ decreases on $[k,2k]$, and at $r=2k$ is nonnegative since $\sqrt{k^2+2k}\ge k+2/3$. Thus the uniform upper bound follows. The lower bound is Ivan and Jaffe's application of the known bounded-versus-square-root dichotomy to $N^+$. □

## Reproducibility

The analytic proof does not depend on computational verification. The supplied C++ program directly tests induced freeness and saturation with literal inclusion relations, checking 8,384,064 missing sets exhaustively through ground-set size 22 and 290,000 random missing-set tests for larger grids. All 452 admissible high candidates were accepted, independently verifying the explicit construction in the tested range.

The separate Python witness checker replays explicit five-set relation matrices for 775,368 missing-set instances across 91 parameter configurations. Example: the square case $n=12$ has a saturated family of size 26, with no claim of optimality.

Run:

    g++ -O3 -std=c++17 literal.cpp -o literal
    ./literal
    python3 witness.py

Expected outputs are provided in expected-output.txt.

## References

See [references.md](references.md) for the original construction, bounds, and related work. The novelty proposed here is the explicit lower-chain/upper-cluster repair and its uniform coefficient. The exact leading constant remains open.
