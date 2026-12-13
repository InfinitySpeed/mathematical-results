# Proofs and reproducibility

## Exact meaning of the extension property

For an odd prime power $q\equiv1\pmod4$, the Paley graph on $\mathbf F_q$ joins two distinct vertices when their difference is a nonzero square. Call it $k$-e.c. if every prescribed set of $k$ vertices has every one of its adjacency patterns witnessed by a vertex **outside** that set. This is stronger than having one shattered set of size $k$.

## Analytic cutoff and a sign-dependent count

Let $a_1,\ldots,a_k$ be distinct, let $\epsilon_i\in\{+1,-1\}$ prescribe the desired signs, and take the quadratic character $\chi$ with $\chi(0)=0$. Let $N$ count witnesses outside the roots. Write $r$ for the number of roots $a_i$ whose signs to every other root satisfy the prescription (the self-entry is ignored), and $\epsilon_S=\prod_{i\in S}\epsilon_i$. Then
$$
 2^kN=\sum_x\prod_i(1+\epsilon_i\chi(x-a_i))-r2^{k-1}.
$$
At an outside point each integrand is 0 or $2^k$; at a root it is 0 or $2^{k-1}$.

For nonempty $S$ let $A_S=\sum_x\chi(\prod_{i\in S}(x-a_i))$. Singleton sums vanish. The smooth hyperelliptic curve with this monic squarefree polynomial on the right of $y^2=f(x)$ has genus $\lfloor(|S|-1)/2\rfloor$, and has one point at infinity for odd degree and two rational points at infinity for even degree. Thus [Weil's bound](https://pmc.ncbi.nlm.nih.gov/articles/PMC1079093/) gives
$$
 |A_S+\mathbf 1_{|S|\ \mathrm{even}}|\le
 \bigl(|S|-1-\mathbf 1_{|S|\ \mathrm{even}}\bigr)\sqrt q.
$$
Summing the coefficients over the nonempty subsets gives $B_k=(k-3)2^{k-1}+2$. Consequently
$$
2^kN\ \ge\ q-B_k\sqrt q -\sum_{\substack{S\ne\varnothing\\|S|\ \mathrm{even}}}\epsilon_S-r2^{k-1}.
$$
If the signs are all equal, the even sum is $2^{k-1}-1$; otherwise it is $-1$, as follows by adding $\prod(1+\epsilon_i)$ and $\prod(1-\epsilon_i)$. In the mixed case all contributing roots have the same prescribed sign: two contributing roots force $\epsilon_i=\chi(a_j-a_i)=\chi(a_i-a_j)=\epsilon_j$. Hence $r\le\max(n_+,n_-)$ in the mixed case. For an all-equal pattern with any disagreeing edge of the prescribed subgraph, both endpoints fail and $r\le k-2$. This gives an explicit pattern-sensitive bound, including
$$
q>B_k\sqrt q+(k+1)2^{k-1}-1 \ \Longrightarrow\ k\text{-e.c.}
$$
The last uniform bound was already published by Ananchuen and coauthors (see the cited bound in [their 2008 note](https://doi.org/10.1017/S000497270001385X)); it is reproduced, not claimed new. The automatic cutoffs needed in this dossier are $q>5,25,169$ for $k=2,3,4$ and $q\ge1340$ for $k=5$. For example $1340-95>34\sqrt{1340}$, and the difference is increasing thereafter. For $k=5$, the sharper inequality automatically covers every mixed-sign request and every all-equal request with a disagreeing prescribed edge when $q\ge1279$; the finite checks do not rely on this optional shortcut.

## Affine exhaustive checker

Translating and scaling by a nonzero scalar maps any ordered pair of distinct prescribed vertices to $0,1$. A nonsquare scalar flips all signs, so the property of realizing all sign vectors is preserved. It therefore suffices to examine all normalized prescribed sets containing $0,1$. The first engine packs the neighbor and nonneighbor rows into separate exact integer bitsets, so zeros at prescribed vertices never count; each completed set tests both signs in every cell of the previous partition. For a failing set, the separately computed literal histogram across all vertices certifies the missing signed pattern. A positive result checks every normalized candidate.

## Projective exhaustive checker

This is a stronger, independent symmetry reduction for $k=4,5$. Attach $\infty$ to an affine prescribed $k$-set, regarding it as a projective $(k+1)$-set. Use representatives $r(a)=(a,1)$ and $r(\infty)=(1,0)$. For a projective witness outside all the roots, record the vector of $\chi(\det(r(x),r(a)))$ over the roots, taken up to simultaneous sign reversal. With $\infty$ a root, its sign is always $+1$ because $\det((x,1),(1,0))=-1$; hence the projective patterns up to reversal are precisely the affine binary patterns.

Under a fractional linear map $T$ with matrix $M$, write $r(Tx)=c_xMr(x)$. Each sign is multiplied by $\chi(c_x\det M)\chi(c_a)$, a witness-dependent common sign and a fixed coordinate sign. Therefore projective completeness is invariant under all of $\mathrm{PGL}_2(\mathbf F_q)$, not only affine maps. The point serving as $\infty$ can be any member of the projective root set.

For any ordered distinct quadruple define its cross-ratio by normalizing the first three to $\infty,0,1$. Its six possible values when reordering those four points are $z,1/z,1-z,1/(1-z),z/(z-1),(z-1)/z$; use their smallest integer field encoding as the quadruple's invariant. Every projective root set has a representative containing $\infty,0,1,a$ where $a$ is the minimum of these invariants over its four-subsets. Thus $a$ is minimal in its six-value orbit, its other elements have encodings $b,c>a$ (one other for $k=4$), and no quadruple in the candidate has invariant below $a$. These are necessary pruning rules, not probabilistic filters.

For $k=5$ the final checker may further remove a pair $(b,c)$ when its sorted image under a map stabilizing the distinguished quadruple is lexicographically smaller. The three maps used are $a/x$, $(x-a)/(x-1)$ and $a(x-1)/(x-a)$; together with identity they are the usual four-element subgroup preserving the quadruple. All prior pruning conditions are invariant under these maps. Thus a lexicographically minimal pair still gives a representative, regardless of whether some orbits have several choices of the distinguished quadruple. Positive orders exhaust the retained projective representatives; failure certificates are also checked by literal affine scans.

Finite field extensions are generated as $\mathbf F_p[X]/(f)$ with a **monic irreducible** polynomial, using the Frobenius/gcd criterion. Multiplicative squares are enumerated exactly, with the square count checked. The verifier records the polynomials to reconstruct all nonprime-field certificates.

## Exact elliptic-trace shortcut for five roots

The terms for subsets of 3 and 4 affine roots in the character expansion are the traces (up to sign) of exactly fifteen elliptic double covers, whose branch sets are the fifteen four-subsets of the six projective roots. For degree three the fourth branch point is infinity; for degree four all four roots are finite. Their absolute traces are functions of the cross-ratio invariant alone. Indeed, moving the branch set to $(\infty,0,1,z)$ by a fractional linear transformation changes the covering equation at most by a nonzero constant and a square rational factor: after transformation the two equations have the same odd valuations, so their ratio is constant times a square. A quadratic twist only reverses the trace. Thus the absolute trace is
$
 \tau(z)=\left|\sum_{x\in\mathbf F_q}\chi(x(x-1)(x-z))\right|,
$
which the program computes directly once per cross-ratio class.

For a fixed projective six-set let $S$ be the sum of its fifteen precomputed absolute traces. Singleton contributions vanish; even-degree correction constants and excluded-root contributions together cost at most $95$. The only remaining character term, of degree five, has genus two and costs at most $4\sqrt q$. Hence the entire projective orbit passes when $q-95-S>4\sqrt q$. The implementation checks this inequality using integers (positivity and a squared comparison), and falls back to exact bitset checking if it does not apply. The main finite classification also runs a pure bitset checker, so the trace shortcut is not necessary to trust its result.

## Infinite-family upper bound on universal shattering

If $q=t^d$ with $\mathbf F_t\subset \mathbf F_q$ and $W\subset \mathbf F_t$ of size $k$, the Frobenius automorphism $x\mapsto x^t$ fixes every element of $W$ and preserves squarehood. Thus all witnesses in one Frobenius orbit have identical patterns on $W$. Burnside's lemma gives a total of
$$
O(t,d)=\frac1d\sum_{j=0}^{d-1}t^{\gcd(d,j)}
$$
orbits in the field (the $j=0$ term is $t^d$). The prescribed set removes $k$ singleton orbits. In particular if $2^k>O(t,d)-k$, **no** such subfield $k$-set is shattered, regardless of what other sets accomplish.

For an explicit infinite sequence use $t=9^j$ and $d=\lfloor t/(2\log_2 t)\rfloor$. Then $q=t^d\equiv1\pmod4$ and, for large $t$, $O(t,d)\le q/d+t^{d/2}<2q/d$. Choose $k=\lfloor\log_2(q/d)\rfloor+2\le t$. That $k$ fails universal shattering, so if $u(q)$ is the largest uniform extension size then along this sequence
$$
u(q)\le \log_2 q-\log_2\log_2 q+\log_2\log_2\log_2q+O(1).
$$
This is a logarithmic-scale deficit from the bare counting upper bound on an infinite family. It does not upper-bound the size of the largest individual shattered set and says nothing of that strength for prime fields.

## Exact full-subfield pattern counts in fixed-degree extensions

Take the prescribed set to be all of $\mathbf F_t$, and let an outside witness have monic minimal polynomial $P$ of degree $e>1$ dividing $d$. Then
$$
 \chi_{t^d}(x-a)=\chi_t\!\left((-1)^d P(a)^{d/e}\right).
$$
This is the norm formula: the conjugates of $x$ from its degree-$e$ subfield each repeat $d/e$ times in the full extension. Since $q\equiv1\pmod4$, the constant $(-1)^d$ has positive character. Thus all degrees with even cofactor $d/e$ share one all-positive word. Each irreducible with odd cofactor contributes its own quadratic-character sign word as soon as $t>(2d-1)^2$: two distinct minimal polynomials $P,Q$ are coprime and squarefree, so identical signs at every $a$ would force the squarefree product $PQ$ to have character sum $t$, contradicting Weil for degree at most $2d$. The same bound for $P$ rules out the all-positive word in the odd-cofactor case.

Consequently, in that range the exact number of patterns equals the sum of the counts of monic irreducible polynomials of degree $e$ over divisors $e>1$ with $d/e$ odd, plus one if there is any divisor $e>1$ with $d/e$ even. In the quadratic case $d=2$, the even-degree bound sharpens the distinctness threshold to $t>2\sqrt t+1$, hence $t\ge7$. The fields of order $t=3,5$ are verified by literal orbit checks. Thus for every odd $t\ge3$ in a quadratic extension there are exactly $t(t-1)/2$ patterns on the whole subfield, each with exactly $(t-1)/2$ positive signs by the character sum $-1$ of an irreducible monic quadratic.
