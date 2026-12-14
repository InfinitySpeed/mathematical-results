# Algebraic versus non-D-finite separable mesh distributions

Let $F_R(x,t)$ be the positive-length occurrence series of the increasing mesh $12$ with shaded cells $R$, on $\operatorname{Av}(2413,3142)$. Coefficients by length are polynomials in $t$. The cell $(a,b)$ denotes the position bin followed by the value bin; its mask bit is $a+3b$.

**Result.** Of the fourteen frames left for further enumeration in Gao–Kitaev–Li–Li §5, exactly **S81, S97 and S105** have algebraic $F_R$ over $\mathbb Q(x,t)$. The other eleven fail even D-finiteness in $x$ over $\mathbb Q(t)$. For the two frames S81 and S97 we give scalar expressions. Write $S$ for the unweighted positive-length Schröder series, $S=x+(x+S)S$. Then
$$
F_{\mathrm{S81}}=x(1+S)+\frac{xtS}{1-S-xt},
\qquad
F_{\mathrm{S97}}=x+xt F_{\mathrm{S97}}+F_{\mathrm{S97}}^2 .
$$
For S81 the avoidance series is $x(1+S)$, and for $k\ge1$ the series for exactly $k$ occurrences is $x^k S/(1-S)^k$. For S97 the number of length-$n$ permutations with exactly $k$ occurrences is
$$
C_{n-k-1}\binom{2n-k-2}{k}\quad(0\le k<n);
$$
it is zero otherwise. Here $C_j$ is the Catalan number. S105's algebraicity follows from the known identity with non-record-minimum count. See [PRIORITY.md](PRIORITY.md) for the December 5 predecessor, which already gives exact coefficient recurrences. The claims here are the algebraicity boundary and the two scalar forms, not first coefficient enumeration. For the other eleven, the result excludes ordinary D-finite scalar forms, not coefficient recurrences, fixed-$t$ specializations, or more general functional representations.

## Transfer proof

Every nontrivial separable permutation has a unique disjoint canonical binary decomposition into direct or skew sum $A\star B$: choose the least cut of its sign, so $A$ is a singleton or has root of the opposite sign, while $B$ is arbitrary nonempty. The signs cannot both be available on a nontrivial permutation, since a direct cut puts the first entry below the last and a skew cut puts it above.

Write $L_q$ for the count of single points avoiding the forbidden quadrants in mask $q$ (bits $1,2,4,8$ for SW, SE, NW, NE). If the other child lies in a forbidden quadrant, the child's whole contribution to $L_q$ vanishes; otherwise it is unchanged. For direct sum the external quadrant bits of the left and right children are $8,1$; for skew sum they are $2,4$.

For a pair whose chosen points lie in a single child, the other child lies in a fixed extremal cell: in a direct sum those cell bits are $256,1$ for left and right, and in a skew sum they are $4,64$. The occurrence count from a child is unchanged or eliminated according as that bit is not or is in $R$. For a crossing increasing pair, only the direct sign is possible. Its left point excludes the lower-left $2\times2$ submask of $R$ in its own child and its right point excludes the upper-right submask of $R$ in the other child. The two conditions are independent, so the cross-count is the product of those two unary counts. For a crossing decreasing pair, use upper-left and lower-right, respectively, in a skew sum. This proves an exact coefficient recursion retaining at most four unary statistics and the two orientation counts for this fixed shading. The [December 5 predecessor](PRIORITY.md) already proved a different coefficient recurrence based on all marking states.

## S81

Here $R=\{00,11,12,20\}$, and write $P$ for the increasing occurrence count and $C=L_9$. The increasing cross-submasks are $9,5$. The latter counts only the first entry, so it equals one. The transfer formulas are
$$
P(A\oplus B)=P(A)+C(A),\quad P(A\ominus B)=P(B),\qquad
C(A\oplus B)=0,\quad C(A\ominus B)=C(A)+C(B).
$$
By symmetry the unweighted direct-root and skew-root series are the same; denote either by $D$. Thus $T=x+D=S/(1+S)$ is the series of allowed left children of either sign and $D=TS$.

Let $E$ mark $P+C$ by $t$. Its direct contribution is $(xt+M)S$ with $M$ the skew-root part of $E$. In the skew contribution, the left child needs only its $C$ statistic; it is either a leaf with weight $xt$ or a direct root with $C=0$, so $M=(xt+D)E$. It follows that
$$
E=\frac{xt(1+S)}{1-(1+S)(xt+D)} .
$$
Let $F$ mark $P$ alone. The direct contribution is again $(xt+M)S$ and the skew contribution is $TF$, hence $(1-T)F=x+(xt+M)S$. Substitute $M$, $D=S^2/(1+S)$ and $1-T=1/(1+S)$ to get the claimed form.

## S97

Here $R=\{01,10,11,21\}$, and its direct cross-submasks are $14,3$. Thus a cross pair occurs once precisely when the left child ends in its maximum ($L_{14}=1$): the right factor $L_3$ counts its unique minimum. No same-child occurrence is killed (all four corner bits are unshaded). All skew roots fail to end in their maximum. Writing $M$ for the skew-root part of $F$, the direct-root contribution is $(xt+M)F$. Indeed the allowed left child is a leaf, incurring the crossing factor $t$, or a skew root, incurring none. The skew-root contribution is $(F-M)F$, because the left child is non-skew and has no crossing increasing pair. Therefore
$$
F=x+(xt+M)F+M=x+xtF+F^2 .
$$
Expanding the Catalan series gives $F=\sum_{j\ge1}C_{j-1}x^j(1-xt)^{1-2j}$, which gives the coefficient formula.

## S105

Here $R=\{10,11\}$. An entry contributes as right endpoint exactly when it is not a left-to-right minimum. Its unique admissible left endpoint is the last earlier entry smaller than it: the two shaded cells forbid intervening entries below that right endpoint. Thus $P=n-\operatorname{lmin}$. This identity and the substitution $G(xt,t^{-1})$ in the known record series were already identified in the predecessor. For completeness, an algebraic equation follows directly from the canonical decomposition: let $Q=S(xt)$, $U,V$ the direct- and skew-root parts of $F=F_{\mathrm{S105}}$. In a direct sum all right-child points cease to be left-to-right minima, and in a skew sum both children retain their minima. Therefore $U=(F-U)Q$ and $V=(F-V)F$, with $F=x+U+V$. Eliminating $U,V$ gives the quadratic
$$
QF^2-(1-x-xQ)F+x(1+Q)=0,
$$
and one selects the unique series with zero constant term.

## Eleven non-D-finite cases

For a fixed unary mask $q$, the increasing length-$m$ permutation has $L_q=m$ whenever $q\mathbin{\&}9=0$; the decreasing length-$m$ permutation has it whenever $q\mathbin{\&}6=0$. Choose the indicated monotone left and right children, then form their direct sum. All $m^2$ crossing pairs are occurrences. Here $+$ means increasing and $-$ means decreasing.

| Frame | Mask | Children |
|---|---:|:---:|
| S3 | 341 | − − |
| S4 | 170 | + + |
| S6 | 325 | − − |
| S7 | 16 | − − |
| S8 | 0 | + + |
| S15 | 130 | + + |
| S85 | 21 | − − |
| S89 | 133 | − + |
| S93 | 5 | − + |
| S101 | 42 | + + |
| S109 | 2 | + + |

Now a D-finite series in $x$ over $\mathbb Q(t)$ has coefficients satisfying a nontrivial recurrence $\sum_{j=0}^d p_j(n,t)a_{n+j}(t)=0$ with $p_j$ polynomial after clearing denominators and with $p_d\ne0$. For every sufficiently large integer $n$, $p_d(n,t)$ is a nonzero polynomial in $t$. Polynomial degrees give
$$
\deg_t a_{n+d}\le C+\max_{j<d}\deg_t a_{n+j}
$$
for a fixed constant $C$, since degrees of the $p_j$ are uniformly bounded. This forces at most linear degree in $n$ by induction. But the coefficient of $x^{2m}$ has degree at least $m^2$, since counts are nonnegative and the exhibited host contributes. This contradiction proves the negative claims.

## Replay

Run the dependency-free Node script `node verify.mjs`: generic sum/skew coefficient DP versus independent literal permutation avoidance and pair cell containment for all 512 shadings through length 6 (3,072 joint coefficient checks) and all fourteen frames through length 8 (112); 30 finite-state algebraicity checks through length 10; 165 scalar checks for S81/S97; and 88 literal monotone witness tests. The argument for every length is analytical. See [LEDGER.tsv](LEDGER.tsv).
