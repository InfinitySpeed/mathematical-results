# The minimum local identifying code in the binary nine-cube is 64

The optimum is **64**, resolving the dimension-nine question $62\le M^{\mathrm L}(9)\le64$ recorded by [Herva, Laihonen and Lehtilä, Table 1 and §2.3](https://arxiv.org/html/2302.13351v3). This does not claim optimal sizes in arbitrary dimensions or classify all 64-word codes.

A local identifying code dominates $Q_n$ by closed radius-one neighborhoods and distinguishes every adjacent pair by its intersections with those neighborhoods. The proof uses the classical exact ordinary covering number $K(8,1)=32$ and a component/isolate bound. The lower bound is deductive given this published covering number: no finite search for codes of size 62 or 63 is needed.

## Lower bound

Suppose $C\subseteq Q_9$ is local identifying, with $m=|C|\le63$. Let $s$ be the number of isolated vertices in the subgraph induced by $C$. There is no two-vertex component, since its endpoints would have the same closed-neighborhood intersection with $C$. Every other component therefore has at least three vertices.

A component with $k\ge3$ vertices has a union of closed neighborhoods of size at most $7k+4$. Start with an edge: its two ten-vertex closed balls overlap in exactly their two centers. Continue by adding a vertex $v$ adjacent to a previously selected parent $u$. The previous partial component is connected and has at least two vertices, so $u$ has a previously selected neighbor $w\ne v$. The new ball already meets the previous union at $v,u$, and at the fourth vertex of the square $v,u,w,v+u+w$ (binary vector addition). Thus at most seven new vertices are added. Consequently, the union $T$ of the territories of all non-isolated components has
$
 |T|\le 7(m-s)+4\lfloor (m-s)/3\rfloor.
$

If $z\in C$ is isolated, every one of its nine neighbors is unselected and has a second codeword in its closed neighborhood. Otherwise the signatures of that neighbor and $z$ coincide. Assign each vertex of $Q_9$ total weight one, distributed equally among the codewords covering it. The share of an isolate is at most $1+9/2=11/2$, and the combined share of the non-isolated codewords cannot exceed $|T|$. Hence if $s\ge4$, then
$
512\le |T|+11s/2
\le 7(63-s)+4\lfloor (63-s)/3\rfloor+11s/2
\le 511,
$
because the right side is decreasing in $s$ and equals 511 at $s=4$.

For $s=2,3$ use another bound. Every vertex outside $T$ is an isolate or has at least two isolated neighbors. Two distinct cube vertices have at most two common neighbors. Thus $512\le |T|+s+2\binom{s}{2}=|T|+s^2$. At $m=63$ this gives at most 511 for $s=2$, and at most 509 for $s=3$. We conclude $s\le1$.

Write $P,Q$ for the two parity halves of $C$. The open neighborhoods from one half cover the opposite parity except precisely for the isolates in that opposite half: an opposite-parity vertex with no selected neighbor must itself be selected by domination, and then is isolated. Delete the last coordinate. On each parity class this is a bijection onto $Q_8$; each open neighborhood of a vertex becomes the closed radius-one neighborhood of its projection. Thus a half whose open neighborhoods cover the other parity has size at least $K(8,1)=32$.

If $s=0$, this gives $m\ge32+32=64$. If $s=1$, let $z$ be the isolate and assume $z\in Q$. Then $Q\setminus\{z\}$ still covers the opposite parity: $Q$ covers all of it because it has no isolates, and every neighbor of $z$ has another selected neighbor by separation from $z$. Hence $|Q|\ge33$. The open neighborhoods of $P$ miss only $z$, and adding one neighbor of $z$ gives a full cover, so $|P|\ge31$. Again $m\ge64$, a contradiction.

## Upper bound

Let $H\subseteq \mathbb F_2^7$ be the kernel of the binary $3\times7$ matrix with the seven distinct nonzero columns. The radius-one balls about $H$ partition $Q_7$: the syndrome identifies the unique correction coordinate or is zero. Then $H\times\mathbb F_2^2$ is a 64-word local identifying code. For an edge in one of the first seven coordinates, its endpoints are either under different correcting Hamming words, or exactly one endpoint is a Hamming word; in the latter case the latter endpoint also sees a same-Hamming-word selected vertex in a free coordinate that the other endpoint does not see. For an edge in a free coordinate, if the first seven coordinates are not in $H$, the two signatures are nonempty disjoint singletons; otherwise the other free coordinate distinguishes the endpoints in their selected square. The same construction is in [Herva et al., §2.3](https://arxiv.org/html/2302.13351v3#S2.SS3).

## Affine supplement

For a rank-(r\) binary parity-check matrix, an affine coset is local identifying exactly when every nonzero syndrome occurs as a column and either there are at least two zero columns, or there are no zero columns and each nonzero column occurs at least twice. Translate to the kernel. Domination forces all nonzero syndromes. Edges between unselected words automatically have disjoint signatures, since their closed balls intersect only in the two endpoints. With one zero column the induced edges on selected words are isolated pairs; with at least two zero columns every edge touching a selected word is separated by another selected word along a suitable zero direction. With no zero column, for an edge from a selected word to an unselected word of syndrome $s\ne0$, only an additional column of syndrome $s$ can separate them. This proves the criterion. For $n\ge3$, the maximal rank is $\lfloor\log_2(n-1)\rfloor$ (the two regimes require $n\ge2^r+1$ and $n\ge 2(2^r-1)$ respectively; for $r\ge2$ the first is no stronger). In particular all affine optima in $Q_9$ are isomorphic to the displayed code: rank three forces the column multiset (0,0,1,2,3,4,5,6,7) in binary-syndrome notation. This does not classify nonlinear optima.

## Attribution and replay

- Ordinary covering input: Stanton and Kalbfleisch, [Intersection Inequalities for the Covering Problem](https://doi.org/10.1137/0117123), SIAM J. Appl. Math. 17 (1969), 1311–1316. For an explicitly readable statement see [Herva et al., Table 1: column $K(n)$](https://arxiv.org/html/2302.13351v3#S2.T1) and [Kéri–Östergård, JIS 9 (2006), p. 2](https://www.maths.tcd.ie/EMIS/journals/JIS/VOL9/Keri/keri6.pdf#page=2). It is ordinary closed radius-one covering, not local identifying in dimension eight.
- The isolate share bound is in Herva et al., §2.2. The territory/parity method and related isolate pair counts are used in [Kawakami, arXiv:2612.16099, §2](https://arxiv.org/html/2612.16099v1) for the different dimension-eight local-identification problem. The dimension-nine step is that the tight component budget leaves at most one isolate, which the exact dimension-eight ordinary covering bound eliminates.
- Run `node verify.js`. It checks the witness by both direct Hamming-distance intersections and bit-flip neighborhoods (512 vertices, 2,304 edges per formulation). It also sweeps 65,808 subsets of (Q_2,Q_3,Q_4), testing the structural implications on all 38,455 valid local identifying codes, and sweeps 25,063 parity-check column multisets in the stated dimensions/ranks, comparing the affine formula to literal signatures on 299 dominating retained matrices. These are controls, not the proof of the lower bound. Originality is not claimed beyond the dated baseline search.
