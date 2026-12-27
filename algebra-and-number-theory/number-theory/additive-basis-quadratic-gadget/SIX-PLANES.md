# Six planes for the old-set/new-set dispatch

## Statement

Write $g(x)=\log(x)/\log\log(x)$ for sufficiently large $x$. For each fixed $A\ge1$, and every sufficiently large prime $p$ depending on $A$, let $D\subset V=(\mathbf F_p^2)^6$ have $|D|\le Ap^6$. There is a set $U$ such that
$$
|U|\le(3p)^6,\quad U+U=V,\quad r_{U,U}(v)\le16^6,\quad r_{D,U}(v)\le C_A g(p)
$$
for every $v$. The analogous finite-group proposition in [Astronage, Proposition 4.4](https://hexagonmath.org/pdf/2612.00888v1#page=6) uses sixteen planes. The integer transfer below yields a thin asymptotic basis with the same known asymptotic order $O(g(n))$, not with bounded multiplicity.

## 1. A triangular table

Use the translated local planar gadget of [the quadratic-graph theorem](QUADRATIC-PROOF.md), with ordered pair counts between 1 and 16 for every sum, at most $3p$ points, and at most six intersections with any affine line. For each prefix of a point of $V$, choose a vertical shift that the next plane must satisfy; write $T$ for the resulting set of words. Then $|T|\le(3p)^6$. For a pair of prefixes whose sum is fixed, the sum in the next plane has 1 to 16 extensions, since both shifts are then fixed. Thus $T+T=V$ and $r_{T,T}\le16^6$. For every affine line, project to the first plane in which its direction is nonzero; the preceding prefix and its shift are constant along the line, and the projection is injective on that line, so $T$ meets the line in at most six points.

We will select a linear isomorphism $G$ and a table $T$ such that all $W_v=G(v-D)$ meet $T$ in $O_A(g(p))$ points; then $U=G^{-1}T$ gives the statement. Define $N_i(v)$ to be the number of points of $W_v$ surviving through the first $i$ planes, counted as points even when they have equal prefixes.

## 2. Prefix moment bounds, including the next parabola

Write $\pi_i$ for the first $2i$ coordinate functionals of $G$. Let $J_{i,r}$ be the number of ordered affinely independent $r$-tuples of points of $D$ with the same $\pi_i$ value.

Define $K_{i,r}$ to count the same tuples with an additional property: in the next coordinate plane, the points lie on one graph of the form $y=a x^2+b x+c$, for some $a$ in the **NEGATIVES** of the three fixed gadget slopes and arbitrary $b,c\in\mathbf F_p$. (The sign comes from reflecting $D$ to pass to $W_v$.) This union over all tilts and vertical offsets makes the bound uniform over all $v$ and all table shifts.

To bound expectations, first use a random linear endomorphism, with independent rows. A fixed affinely independent $r$-tuple has $r-1$ independent differences. Their projections to the first $2i$ coordinates vanish with probability $p^{-2i(r-1)}$. Condition on those rows and on the next horizontal row. Once $a,b$ are chosen, the graph condition requires specified values for the $r-1$ independent vertical differences (the constant cancels), probability $p^{-(r-1)}$. There are at most $3p$ choices of $a,b$. This proves the expectation bounds
$$
\mathbb E J_{i,r}\le (Ap^6)^r p^{-2i(r-1)},\qquad
\mathbb E K_{i,r}\le3(Ap^6)^r p^{-2i(r-1)-(r-2)}.
$$
At depth two let $m_z=|D\cap\pi_2^{-1}(z)|$, $w=|D|$, and $E_2=\sum_z(m_z-w/p^4)^2$. The ordered-pair collision probability is $p^{-4}$ for two different points, so $\mathbb E E_2=w(1-p^{-4})\le Ap^6$.

A random linear endomorphism is invertible with probability $\prod_{j=1}^{12}(1-p^{-j})>1/2$ for odd $p$, so conditioning on invertibility costs a factor of at most two in these bounds. A joint averaging argument now gives an invertible $G$ satisfying all five inequalities with one fixed constant $C=C(A)$:
$$
E_2\le Cp^6,\quad K_{2,4}\le Cp^{10},\quad K_{3,3}\le Cp^5,\quad
J_{4,3}\le Cp^2,\quad J_{4,4}\le C .
$$
For example sum the five statistics normalized by the corresponding powers of $p$ and take a point no larger than its expected sum. All five inequalities depend only on the first eight coordinate functionals, so the last four can still be changed. Put $H=\ker\pi_4$, of dimension four.

For a block starting at depth $i=2$ or 3, focus on a single fiber and a single chosen next-plane shift. The points of $W_v$ in that fiber passing this plane correspond to points of $D$ on one of three tilted parabolas as in $K_{i,r}$. The need for the tilt follows by expanding $x(Gv-d)^2$. Choose a separate subset for each slope, allowing duplicate points across these subsets. For any subset of size $m\ge2p^{r-2}$, sequentially choosing $r$ affinely independent points yields at least $m^r/2^{r-1}$ ordered tuples: the previous affine span contains at most $p^{r-2}\le m/2$ points at any step. Thus the surviving contribution of a single fiber is bounded uniformly by
$$
b_2=Bp^{5/2},\qquad b_3=Bp^{5/3}
$$
for a constant $B=B(A)$: apply $K_{2,4}$ and $K_{3,3}$ and sum over three slopes. Smaller subsets, of size below $2p^{r-2}$, obey these bounds too. This estimate improves on simply bounding the entire fiber before imposing the new plane.

## 3. Final two planes: a common constant bound on each fiber

A nonplanar depth-four fiber contains four affinely independent points. In their affine span, the four affine face planes have empty common intersection (barycentric coordinates would all vanish). Thus every additional point supplies an affinely independent ordered quadruple with three of the four points, giving a uniform bound $C+4$ on the size of any nonplanar fiber from $J_{4,4}\le C$. Likewise a noncollinear fiber containing three fixed noncollinear points contributes at least $m-3$ ordered noncollinear triples if it has $m$ points: any additional point forms such a triple with two fixed ones.

Choose an integer $M>100C+10$. There are at most $Cp^2/(M-3)$ depth-four fibers of size greater than $M$ whose affine span is a plane. Collect their directions $P\subset H$. We now make one choice of last-two-plane coordinates which works for every translate of every such plane. Choose a uniformly random isomorphism $L:H\to(\mathbf F_p^2)^2$; extend it to the last four functionals on the whole space, keeping the first eight functionals unchanged. On any fixed 2D direction $P$, the restriction is a uniformly random injective map into four coordinates. The estimates below can be obtained for four independent random functionals on $P$ and conditioned on injectivity, an event of probability $(1-p^{-4})(1-p^{-3})>1/2$.

- The rank of the projection onto the first of the last two planes is zero with probability $p^{-4}$. Avoid this.
- If the rank is one, its affine image is a line which meets a shifted three-parabola gadget in at most six points. The inverse images of these points are at most six lines in the original plane. On each, the second projection is injective because the combined restriction to $P$ is injective, so the second gadget leaves at most six points per line, hence at most 36.
- If the rank is two, use the first projected coordinates $x,y$ as affine coordinates on the plane. Write the second projected coordinates as $\alpha x+\beta y+\eta,\gamma x+\delta y+\theta$. Substituting a first gadget branch $y=a x^2+s$ into a second branch gives a polynomial of degree 4 in $x$ with nonzero leading coefficient if $\beta\ne0$. If $\beta=0$, its quadratic coefficient is $\delta a-b\alpha^2$ for second leading coefficient $b$. Avoid $\beta=0$ and $\delta a=b\alpha^2$ for any of the nine slope pairs: the bad event has probability at most $9/p^2$, since conditional on the rank-two first map $\beta,\delta$ are independent uniform coordinates. Then there are at most four common points per pair, at most 36 overall. The exclusions use only the direction, so the bound holds for every affine translate and shift.

The conditional probability of a bad choice on one $P$ is at most $2(p^{-4}+9p^{-2})$. The sum over at most $Cp^2/(M-3)$ directions is below one. Therefore one extension works for every relevant direction. For every depth-four fiber of every $W_v$, the final two-plane gadget now has a common fixed contribution bound $b=\max(36,M,C+4)$: use the argument above for large planes, their cardinality bound for small or nonplanar fibers, and the line bound for collinear fibers. Each block uses a **single shift vector per starting prefix**, so both plane shifts are fixed throughout the fiber, as the argument requires.

## 4. One table works for all targets

Give the first two planes zero shifts. At most $9p^2$ prefixes survive. By Cauchy–Schwarz, their fiber sum is at most
$$
9p^2\frac{w}{p^4}+\sqrt{9p^2 E_2}\le B_2p^4.
$$
This holds for every $v$ because counting the fibers of $W_v$ permutes the fibers of $D$.

For a block of $k$ next planes, choose its shift vector independently per starting prefix, uniformly in $\mathbf F_p^k$. For a fixed $v$ let $Y_j$ be the number of survivors within prefix $j$. Each old point survives with probability at most $(3/p)^k$. If $0\le Y_j\le b_0$ and $\sum_j\mathbf E Y_j\le\mu$, independence and convexity give
$$
\Pr\{\textstyle\sum_j Y_j\ge z\}
\le \exp\!\left((e^t-1)\mu/b_0-tz/b_0\right)\quad(t\ge0).
$$
Indeed, bound $e^{tY_j/b_0}$ by the line joining its endpoint values, multiply the expectations and apply Markov's inequality. Union bound over all $p^{12}$ targets.

At depth 2 use a one-plane block with $b_0=Bp^{5/2}$; at depth 3 use a one-plane block with $b_0=Bp^{5/3}$. From an input bound $N_i\le C_i p^{6-i}$ take $t=1$, $\mu=3C_i p^{5-i}$ and $z=(6C_i+B)p^{5-i}$. Since $e-1<2$, the exponents in the negative tail are at least $p^{1/2}$ and $p^{1/3}$ respectively. Thus for sufficiently large $p$ each block can be fixed for all targets, and after both choices $N_4(v)\le C_4p^2$.

For the final two planes $b_0=b$ from Section 3 and $\mu=9C_4$ is constant. Set $t=\log\log p$ and $z=(\mu+13b)g(p)$. The union-bound failure probability is at most $p^{12}\exp(-13\log p-\mu/b)<1$. This fixes the final block and proves the proposition.

## 5. Integer consequence, and what did not improve

For $M_0=p^{12}$ flatten the six plane pairs to 12 base-$p$ digits (the order is arbitrary and fixed) to obtain a bijection $E:V\to\mathbf Z/M_0\mathbf Z$. Each digit sum gives a carry of 0 or 1 into its next coordinate. Thus a set $H_0$ of at most $h=2^{12}$ carry residues contains every error $E(x)+E(y)-E(x+y)$ and contains zero. The corrected set $E(U)-H_0$ covers all residues by two sums. For fixed choices of two correcting carries and the actual carry, a target fixes the vector sum, so the modular self cap is $h^3\,16^6$. For mixed sums with the old set one of the correcting carries is unnecessary and the cap is $h^2 C_Ag(p)$.

For completeness, let $L=16\cdot8^{12}$ and form one stage by taking representatives of that corrected set in each of the $L+1$ consecutive quotient blocks numbered $1,\ldots,L+1$. The stage lies in $[M_0,(L+2)M_0)$, covers $[3M_0,(2L+3)M_0)$ by its self-sums, and has at most $Jp^6$ points with $J=(L+1)h3^6$. To see coverage, choose the two residue representatives, whose sum adds either zero or one quotient carry, then split the remaining quotient as a sum of two integers from $1$ to $L+1$. The old integers need not lie below $M_0$ and can collide when reduced to their set of distinct residues. However, the old set lies below the current stage top $(L+2)M_0$; each old residue therefore has at most $L+2$ integer representatives in that range, and once an actual first summand is fixed its integer partner is fixed by the target. The same representative bound holds for self-sums, yielding self cap $(L+2)h^3\,16^6$ and mixed cap $(L+2)h^2 C_Jg(p)$. Take a sequence of large primes with adjacent ratios in $[2,8]$ using Bertrand's postulate, just as in [Astronage, §6](https://hexagonmath.org/pdf/2612.00888v1#page=7). The accumulated old set has size at most $Jp^6$ at each new prime by induction (doubling $p$ multiplies $p^6$ by at least 64) and lies in the permitted interval. Stage coverage windows overlap since the next $M_0$ is at most $8^{12}$ times the current one. The number of active stages for any sum is bounded by a fixed constant because their scales grow geometrically and the ratio of the top to bottom of the range of a stage is fixed. Summing the self and mixed bounds over the active stages proves $O(g(n))$ pointwise multiplicity. The geometric-series size bound gives $O(\sqrt x)$ points up to $x$ (only stages with $M_0\le x$ contribute). Thus dimension, carry, and finite self-count bounds improve while the infinite-basis asymptotic order and the Erdős–Turán question do not change. We make no claim that six planes are minimal.
