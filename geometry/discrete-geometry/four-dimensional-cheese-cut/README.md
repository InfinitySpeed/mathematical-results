# Exact four-dimensional cheese cuts for side lengths 4 through 8

Subdivide $[0,n]^4$ into open unit cells; let $m_4(n)$ be the largest number their interiors can have cut by one affine hyperplane. Exact results are
$$
m_4(2)=15,\quad m_4(3)=63,\quad
\boxed{m_4(4)=159,\quad m_4(5)=322,\quad m_4(6)=567,\quad m_4(7)=910,\quad m_4(8)=1367.}
$$
The endpoint 2 is elementary, and **Hughes already proved 63 at side 3** in Proposition 11. The newly certified endpoints here are sides 4–8. All real normals and offsets are covered, not just integer candidates. The explicit tilted family already recorded by [Hughes](https://mathdiscoveries.org/results/cheese-cut-4d-law#the-statement) for $n\ge4$ gives the following lower bound (the displayed formula also holds at sides 2 and 3):
$$
m_4(n)\ \ge\ L(n)=\frac{8n^3+3n^2-26n+21}{3};
$$
it beats the best all-equal diagonal cut by exactly $(n-2)^2$. We make no claim of an all-$n$ upper bound or a classification of all maximizers.

## Sources and priority

[Bárány–Frankl](https://doi.org/10.1080/00029890.2021.1901463) posed the higher-dimensional cube-cutting question; their [later section theory](https://doi.org/10.4171/JEMS/1252) treats asymptotic leading terms. [Tyler B. Hughes](https://hexagonmath.org/pdf/2612.00068v1#page=9) proves the exact three-dimensional law and, in Proposition 11, separately gives the written 4D side-3 optimum and its witness. His [Conjecture 12](https://hexagonmath.org/pdf/2612.00068v1#page=10) leaves the optimal normal family in dimension four open. The pre-test gate only identified this open general question; the subsequent page-level verification is why side 3 is explicitly treated as a control, not a new order. No primary prior exact values for 4 through 8 or exact general 4D formula were located. The general tilted lower bound is prior work, not a contribution of this dossier. The distinction here is the matching upper certificates at sides 4–8.

## Diagonal rays and exact all-real upper certificates

Reflect and permute the coordinates to get a normal $0\le a_1\le a_2\le a_3\le a_4$ with $W=\sum a_i>0$. Group the cell lower-corner vectors into diagonal rays $u,u+\mathbf1,\ldots,u+(\ell-1)\mathbf1$, where $\min_i u_i=0$ and $\ell=n-\max_i u_i$. There are $n^4-(n-1)^4$ rays. For a fixed offset $t$, at most one cell of a ray is hit because individual offset intervals are consecutive length-$W$ intervals with no overlap in their interiors. The ray contribution is zero unless
$$
t\in(a\cdot u,\ a\cdot u+\ell W).
$$
A ray's interior division points can be ignored for the upper bound. This already proves the side-2 bound 15; for side 3 one may also reproduce Hughes's two disjoint incompatible ray pairs.

Set $z_1=a_1$ and $z_j=a_j-a_{j-1}$ for $2\le j\le4$. The domain is a nonnegative cone in the four variables $z$, with the zero vector excluded. Split this cone by homogeneous rational inequalities into finitely many leaf cones. On a given cone, put $u\prec v$ if for **every** direction in that cone the right endpoint of ray $u$ is at most the left endpoint of ray $v$. This is a strict partial order: each interval has positive length for every nonzero direction, and separation is transitive. A directed link $u\prec v$ is certified by checking its single linear inequality at all rays of the leaf cone. The checker enumerates those rays independently: section by $\sum z_i=1$ makes a compact polytope, each vertex is a solution of three independent tight homogeneous boundary forms, and the primitive integer ray is their determinant cross-product. All constraints are then tested on it. This enumeration is independent of the clipping used to generate the certificate.

A bipartite matching of $R-B$ such links on two copies of the $R$ rays gives an upper bound $B$. Each ray has at most one successor and one predecessor. A directed cycle is impossible by strict increase of interval starts along links, so the links partition all rays into $R-(R-B)=B$ paths. At most one ray of each path can be hit, since its intervals are pairwise disjoint. Both signs of every split are checked, including the boundary via closed cone inequalities. This proves an all-real upper bound independently of discovery heuristics or floating-point approximations.

The generator finds each candidate link set by bipartite matching. If too few links are possible, its maximum matching gives a large antichain, and it splits on a comparison that changes sign among those rays. It intersects the cone with the split plane by clipping existing edges; neither that clipping nor the matching algorithm is trusted by the certificate replay. The verifier reconstructs each closed leaf cone by determinant enumeration, regenerates all rays from the literal integer grid, and checks every asserted link and matching endpoint. All matched pairs are archived in compact base-64 integer text. There are no optimizer calls or external libraries in the replay.

## The all-n lower construction

Write $Q=i_1+i_2+i_3+i_4$ at a cell, and $l=i_4$. The normal $(n-1,n-1,n-1,n)$ and intercept $2n(n-1)+1/2$ cut it precisely when
$$
(2n-4)(n-1)\le(n-1)Q+l\le2n(n-1).
$$
For $1\le l\le n-2$ the allowed integer layers are $Q=2n-4,\ldots,2n-1$. The slice $l=0$ additionally includes $Q=2n$, and the slice $l=n-1$ additionally includes $Q=2n-5$. If $C_d(j)=[z^j](1+\cdots+z^{n-1})^d$ (zero outside its support), the count is
$$
\sum_{q=2n-4}^{2n-1} C_4(q)+C_3(2n)+C_3(n-4).
$$
The first sum is the best equal-diagonal count: the symmetric unimodal coefficients of the grid sum distribution are maximized across a four-layer window by a central window. Their unimodality follows inductively from $C_d(q)-C_d(q-1)=C_{d-1}(q)-C_{d-1}(q-n)$ and symmetry. The binomial inclusion–exclusion formula gives $C_3(2n)+C_3(n-4)=(n-2)^2$ and the displayed total $L(n)$. This lower witness attains the exact finite upper bounds at sides 4 to 8. At side 3 the alternate normal $(1,2,2,2)$ at $21/2$ gives the known value 63.

The same counting route works in dimension $d\ge2$. Put $h=\lfloor(d(n-2)+1)/2\rfloor$. The single-coordinate tilt with $d-1$ entries $n-1$, last entry $n$, at height $(n-1)(h+d)+1/2$, contains the best diagonal's $d$ central layers and two extra layers of counts $C_{d-1}(h+d)+C_{d-1}(h-n)$. This provides a constructive lower bound, not a general optimality assertion.

## Replay

Run `node verify.mjs` in this directory. The supplied data prove the finite upper statements through side 8. Additional literal lower checks count strict cube intersections and verify the tilt formula for sides 2 through 40. The optional generator can redo the matching-and-split search; the verifier independently reconstructs determinant vertices and checks the archived links. See [LEDGER.tsv](LEDGER.tsv).
