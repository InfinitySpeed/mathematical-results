# An all-order obstruction to a nearly balanced binary compression

Let $G$ be a smallest counterexample to the unrestricted Erdős–Gyárfás conjecture. Consider any bipartite subgraph with disjoint parts $A,B$, $A\ne\varnothing$, degree $d(a)\ge3$ for $a\in A$, and degree at most three on $B$. Degrees here refer to the chosen bipartite subgraph. Set $c(d)=d-\lceil\log_2(d+1)\rceil$. Then
\[
|B|\ \ge\ \sum_{a\in A}c(d(a)) + 2 + \mathbf 1_{\exists a:\ d(a)=4}.
\]
In particular, if $|B|\le |A|+2$, every vertex of $A$ has degree exactly three, and equality holds. This applies at arbitrary order, not just 41. It is not a claim that every counterexample has such a bipartite subgraph.

## 1. Compression and the first two dimensions

At each $a\in A$, put a binary linear code on its incident edges with minimum nonzero weight three. Add the selected incidence indicators at each row $b\in B$, modulo two. This defines a map $F$ from the direct sum of the local codes to $\mathbb F_2^B$.

A nonzero assignment with zero or one odd row cannot occur. Retain its selected incidences and delete one at the odd row, if present. Every row now has degree zero or two. Suppress every degree-two row to an edge on the used vertices $S\subseteq A$. There are no loops or parallel edges because $G$ has no 4-cycle. Every dyadic cycle of this reduced graph would lift to one of twice the length in $G$; the reduced graph is therefore power-free. The minimum degree is at least three, with at most one degree-two vertex. If necessary identify that vertex in two copies; every simple cycle then stays in one copy. Since $3|A|\le3|B|$, the result has at most $2|S|-1<|A|+|B|\le |V(G)|$ vertices in the one-defect case, and is likewise smaller in the zero-defect case. This contradicts minimality. Thus $F$ is injective and its image $C$ contains no unit vector. This is the binary suppression framework of [Fang, Lemma 7.1 and Theorem 7.5](https://hexagonmath.org/pdf/2612.01080v1#page=14).

For $d$ incidences, take a parity-check matrix with columns numbered $1,\ldots,d$ in binary, using $k=\lceil\log_2(d+1)\rceil$ rows. Its columns are nonzero and distinct, so the kernel has minimum weight at least three; it has dimension $c(d)$ since the columns include the binary basis. It has an odd word supported on columns $1,2,3$. Choosing these local codes, the image of that odd local word is odd (the incident edges reach distinct rows). Since $C$ misses every unit vector, it cannot have codimension zero. If it had codimension one, its defining row would have to be all ones, so $C$ would consist of even words, a contradiction. This proves the $+2$ version.

## 2. A protected degree-four column costs a third dimension

If a vertex $x\in A$ has degree four, replace its local code by the one-dimensional repetition code of length four; its dimension remains $c(4)=1$. Otherwise use the same local codes. Let $J\subseteq B$ be the four neighbours of $x$. The image of its nonzero local word is $\mathbf 1_J$; write $f_x$ for the linear functional on $C$ taking the coefficient of this local word in the unique preimage.

For any pair word $e_i+e_j\in C$ with at least one of its rows in $J$, one has $f_x(e_i+e_j)=0$. Otherwise the preimage selects all four incidences at $x$. At the odd row in $J$, remove its incidence to $x$; remove any incidence at the other odd row. If both losses hit $x$, it goes from degree four to two. If not, it remains degree three and there is at most one other degree-two vertex. Suppression and the same smaller-graph argument give a contradiction. This uses arbitrary-order one-defect gluing, not the earlier order-41 two-defect census.

Take a full-rank parity-check matrix for $C$. All columns are nonzero since $C$ has no unit vector. If there are at most two rows, the four columns indexed by $J$ (which sum to zero) come in equal pairs: the set of column classes of odd multiplicity has even size, and a nonempty even subset of at most three distinct nonzero binary vectors cannot sum to zero. Each equal pair gives a codeword of weight two supported on $J$. Their sum is $\mathbf 1_J$, so the linear functional $f_x$ vanishes on $\mathbf 1_J$, although this is the image of the nonzero word at $x$. This contradiction proves the $+3$ version.

## 3. A logarithmic gap when there are many degree-four vertices

Let $h_4$ count the degree-four vertices of $A$. Use the repetition code at **all** such vertices and the same shortened codes elsewhere. Put $\rho=|B|-\sum_{a\in A}c(d(a))$, and use a rank-$\rho$ check matrix for $C$. The previous pair argument applies to each degree-four vertex independently. For a degree-four vertex $x$, every even word supported in one of the check-column classes met by $J_x$ is annihilated by $f_x$: choose one anchor in $J_x$ in that class and express the even word as a sum of pairs meeting the anchor.

The four labels on $J_x$ are distinct. If a repetition occurred, their zero sum would make them two equal pairs, contradicting $f_x(\mathbf 1_{J_x})=1$. They are also nonzero, and hence form a two-dimensional affine plane $P_x$ not containing zero. Moreover $P_x\ne P_y$ for distinct degree-four vertices $x,y$. If the planes agreed, then $\mathbf 1_{J_x}+\mathbf 1_{J_y}$ would have even weight within each of those four label classes (also when some rows coincide). The anchor argument would give its $f_x$-value zero, whereas injectivity and the distinct local coordinates give value one.

There are $(2^\rho-1)(2^\rho-2)/6$ linear two-spaces and $2^{\rho-2}-1$ nonzero cosets of each. Thus, for $h_4>0$,
\[
\boxed{h_4\ \le\ \frac{(2^\rho-1)(2^\rho-2)}6\, (2^{\rho-2}-1)\ <\ \frac{2^{3\rho}}{24}.}
\]
For example, redundancy three allows at most seven degree-four branch vertices, and redundancy four at most 105. In general the required gap grows at least logarithmically with $h_4$, rather than merely increasing by one. This count uses the ordinary affine-space count, not a threshold-dependent graph enumeration.

## Consequences and comparison

Since $c(3)=c(4)=1$ and $c(d)\ge2$ for $d\ge5$, a nearly balanced subgraph with at most two more row vertices than branch vertices must have all branch degrees three. At equality the two-row parity-check matrix has three nonzero column classes, and each branch vertex meets each class exactly once: its three columns sum to zero and cannot repeat. In particular, if an independent set contains every high-degree vertex and at least one exists, its complement must have at least three more vertices. Each outside vertex is cubic, so the hypothesis on row degree holds.

Fang's one-syndrome and hyperplane arguments and Hamming-type local codes are prior; the repository also used optimal shortened local codes in its [two-defect work](https://github.com/InfinitySpeed/mathematical-results/blob/f40967d697453e54aa2e64f607dcd7816d3ef57b/Fifteen-Open-Problems/batches/66-erdos-gyarfas-100-hypotheses/Biparti-deux-défauts.md). The [order-41 parity package](order-41-certified-slices/four-column-parity/README.md) already excludes high-degree vertices in a different, finite, near-balanced regime. Here the new combination is the general degree-four obstruction from weight-two words after one absorbable loss; it gives an explicit condition that does not invoke that order-41 result. Exact independent controls checked 1,022 shortened parity-check ranks and all ordered zero-sum length-four tuples of nonzero labels in dimensions one and two. The conclusion has an analytic proof and no priority guarantee.
