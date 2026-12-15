# A three-point box obstruction for independent exact grid covers

## Statement

Let $\Lambda=\mathbb Z^d$, let $v_1,\ldots,v_s\in\Lambda$, and assign positive integer weights $w_i$. Put $W=\sum_i w_i$. Let $f:\Lambda\to\{0,1\}$ satisfy
$
  \sum_i w_i\bigl(f(x+v_i)+f(x-v_i)\bigr)=r(1-f(x))
  \qquad(x\in\Lambda),\tag{1}
$
where $r$ is an integer with $0<r<2W$. Repeated directions may be counted, and no periodicity is assumed. Set
$
 \rho=\frac{r}{2W+r},\qquad h=3r-2W.
$
If $h>W$, there is no solution. If $0<h\le W$, then for every $T\subseteq\{1,\ldots,s\}$ with $\sum_{i\notin T}w_i<h$, at every $x$,
$
 \sum_{(a_i)_{i\in T}\in\{0,1,2\}^{T}}
  f\left(x+\sum_{i\in T}a_iv_i\right)=3^{|T|}\rho .\tag{2}
$
The sum counts multiplicity when directions are dependent. In particular, the reduced denominator of $\rho$ divides $3^{|T|}$. The endpoint $r=2W$ is excluded from the theorem, and the conclusion need not hold there.

For the ordinary grid $\mathbb Z^m$ take the $m$ coordinate steps and unit weights. If $2m/3<r\le m$, put $t=3(m-r)+1$. Every coordinate $t$-box of side three then contains exactly $3^t r/(2m+r)$ marked points. This requires
$
  \frac{2m+r}{\gcd(2m,r)}\mid 3^{3(m-r)+1}.
$
Together with the existing exclusions, it strictly strengthens Williams's prime-bound screen in this range. In particular, $(m,r)=(11,10)$ would require every four-dimensional box of side three to contain $81(5/16)$ points, impossible. This settles that named instance of Gray–Johnson Question 11, including all aperiodic candidates.

## Proof

### 1. Dilation invariance

Write $S^v f(x)=f(x+v)$ and $\Phi_k=r+\sum_i w_i(S^{kv_i}+S^{-kv_i})$. Hypothesis (1) is $\Phi_1f=r$, where the right side is a constant function. If $\Phi_k f=r$ and $p>2W+r$ is prime, then
$
  \Phi_{kp} f \equiv \Phi_k^p f=r(2W+r)^{p-1}\equiv r\pmod p.
$
The first congruence is in the commuting shift algebra in characteristic $p$; the last follows from Fermat's little theorem. At each point $\Phi_{kp}f$ is an integer in $[0,2W+r]$, so the congruence is an equality. Let $K$ be the product of the primes at most $2W+r$; it is even and divisible by three whenever $h>0$. Induction on prime factors proves $\Phi_k f=r$ for every positive $k$ coprime to $K$. Thus $g=f-\rho$ is annihilated by all such $\Phi_k$. This dilation step is adapted from [Williams, Theorem 5](https://arxiv.org/html/2612.19418v1#S4); here we apply the congruence to $f$, for the direct range bound.

### 2. Bounded sequences, spectra, and the nonlinear identity

For a bounded sequence $a$ on $\mathbb Z^d$, define its distribution $U_a$ on the compact torus by
$
 \langle U_a,\eta\rangle=\sum_{x\in\mathbb Z^d} a(x)\widehat\eta(x),\qquad
 \eta(z)=\sum_x\widehat\eta(x)z^x.
$
The functional is continuous and of finite order: for $M>d/2$, applying $ (1-\Delta)^M $ to $\eta$ bounds $|\widehat\eta(x)|$ by a constant times $(1+\|x\|^2)^{-M}\|\eta\|_{C^{2M}}$, whose weights are summable. Shifts act on distributions by multiplication by $z^v$. Consequently $F=\operatorname{supp}U_g$ is contained in the common zero set $E$ of the smooth functions $r+\sum_i w_i(z^{kv_i}+z^{-kv_i})$ for $(k,K)=1$: where any one does not vanish, divide a smooth test function supported there by that factor. Identity $\mathbf 1$ is not in $E$, by $k=1$.

For completeness, pointwise multiplication of two bounded sequences has Fourier distribution given by the pushforward of the tensor product of their distributions under $(z,y)\mapsto zy$. One may define the tensor product by iterated application on smooth tests; it is supported in the product of the two compact supports (cover the complement by a partition of unity in rectangles on which one factor vanishes). Testing the pushforward on the monomial $z^x$ gives $a(x)b(x)$, so equality follows since trigonometric polynomials converge in the smooth topology to every smooth test. In particular, $\operatorname{supp}U_{g^2}\subseteq FF$. Because $f^2=f$,
$
  g^2=(1-2\rho)g+\rho(1-\rho).
$
Here $1-2\rho\ne0$ and the constant distribution is supported at $\mathbf 1\notin F$ (the distribution of the constant sequence 1 is evaluation at $\mathbf 1$). Testing in neighborhoods away from $\mathbf 1$ gives $F\subseteq FF$. Thus each $z\in F$ can be written $z=ab$ with $a,b,z\in F\subseteq E$. This step is essential: it need not hold for arbitrary eigenfunctions that are not translates of a two-valued indicator. It is the product-support mechanism behind the classical [Fon-Der-Flaass bound](https://www.mathnet.ru/php/archive.phtml?jrnid=semr&option_lang=eng&paperid=149), used here on a possibly aperiodic infinite lattice.

### 3. Averaging the three symbols

For a unit complex number $u$, average $u^k+u^{-k}$ over positive $k$ coprime to $K$. Splitting into $k=a+jK$ for $a\in(\mathbb Z/K)^\times$, the Cesàro limit on each progression is 0 if $u^K\ne1$ (bounded geometric partial sums); otherwise it is $u^a+u^{-a}$. For order $q\mid K$ the reduced residues modulo $K$ map onto those modulo $q$, equally often, so the average equals $B(u)=2\mu(q)/\varphi(q)$. The reduced-residue sum of primitive $q$-th roots is $\mu(q)$ by Möbius inversion of the sum of all roots. Thus $B(1)=2$, $B(-1)=-2$, $B(\omega)=B(\omega^2)=-1$ for primitive cube roots, and $B(u)\ge-1/2$ otherwise. Indeed among orders other than 1, 2, 3 and dividing squarefree $K$, the only other order with $\varphi(q)<4$ is 6, whose value is $1$.

For any unit $u,v$,
$
 B(u)+B(v)+B(uv)\ge -2-\mathbf1_{\{u,v,uv\ \text{all primitive cube roots}\}}.\tag{3}
$
If one of the three is $-1$, the remaining two terms cancel: $B(-a)=-B(a)$, since all averaged exponents are odd, and $B(a^{-1})=B(a)$. With no term $-1$, at most one primitive cube root gives the bound $-2$. If at least two are primitive cube roots then the third is either 1 or also a primitive cube root, giving respectively sum 0 or $-3$.

For $a,b,z=ab\in E$, each of the three averaged eigenvalue equations is $-r=\sum_i w_i B(z^{v_i})$ with $z$ replaced by $a,b$ as appropriate. Applying (3) and summing proves that the total weight of directions where all three evaluations are primitive cube roots is at least $3r-2W=h$. In particular, **every** $z\in F$ has primitive-cube-root evaluations in directions of total weight at least $h$. If $h>W$, $F$ is empty and $g=0$, impossible because $0<\rho<1$. Otherwise any $T$ as in the theorem must meet those directions for every $z\in F$.

### 4. From vanishing on support to exact box counts

Let $P_T(z)=\prod_{i\in T}(1+z^{v_i}+z^{2v_i})$. It vanishes on $F$. We explain why $P_T(S)g=0$, without assuming $U_g$ is a measure. If $U_g$ has order at most $b$, then $P_T^{b+1}U_g=0$. Indeed, multiply a test $\eta$ by $P_T^{b+1}$ and by a smooth cutoff equal to 1 within distance $\epsilon$ of $F$, supported within $3\epsilon$, with derivatives of order $j$ bounded by $O_j(\epsilon^{-j})$. Such cutoffs come from convolving the indicator of the $2\epsilon$-neighborhood with a smooth $\epsilon$-scale bump. The pairing does not change, since the omitted test is supported away from $F$. On the cutoff support $|P_T|=O(\epsilon)$; Leibniz's rule leaves at least $b+1-j$ undifferentiated factors after $j\le b$ derivatives. The $C^b$ norm of the resulting test is $O(\epsilon)$, proving the claim by continuity and $\epsilon\downarrow0$.

Put $L_i=1+S^{v_i}+S^{2v_i}$. The previous paragraph gives $\prod_{i\in T} L_i^{b+1}g=0$. On bounded sequences, $\ker L_i^n=\ker L_i$ for $n\ge1$: along each shift orbit the recurrence with characteristic polynomial $(1+X+X^2)^n$ has solutions which are sums of polynomial multiples of $\omega^k,\omega^{2k}$, and boundedness on each residue class modulo three forces the polynomials to be constants. More explicitly, on class $k\equiv j\pmod3$ the combined polynomial is bounded, hence constant for each $j$; the two rows $j=0,1$ have invertible coefficient matrix for the two polynomials. This also covers a zero direction, on which the operator is 3. All operators commute and preserve boundedness, so remove the excess powers one direction at a time. Finally $P_T(S)\rho=3^{|T|}\rho$, and expanding $P_T(S)f$ gives (2).

### 5. Endpoints, limits, and attribution

* There are infinitely many **coprime** newly screened-out pairs, not just scalings of the first example. Let $D=2^k$, $k\ge5$, and take odd $m$ with $D/3<m<3D/8$ (for $k=5$, take 11; for $k\ge6$, the interval has length greater than 2). Put $r=D-2m$. Then $2m/3<r<m$, $\gcd(m,r)=1$, and the reduced density denominator is $D/2$, with its only prime 2. Williams's prime-size screen permits this pair, whereas the new box count does not.

* At $r=m$ on the standard grid, every length-three axis segment contains one marked point. Subtract successive segment sums to see period three in every coordinate. Modulo three the point set is the graph of a function of $m-1$ coordinates which permutes the three symbols on every coordinate line. Such functions are affine with all slopes nonzero: restrict to any coordinate two-plane; slopes in one coordinate are differences of two affine slices in the other, so they are affine functions of the other coordinate that cannot vanish, hence constant. All slopes are then fixed globally. Thus exactly the solutions are $\sum_i\varepsilon_i x_i=c\pmod3$, $\varepsilon_i\in\{1,-1\}$. The existence constructions are classical (Gray–Johnson and Williams), and linearity of the resulting ternary Latin hypercubes is also classical; the reduction from the unrestricted lattice used here is the box conclusion.
* At $r=2m$ the parity class gives an exact cover of density $1/2$; the coefficient $1-2\rho$ vanishes, so the nonlinear inference cannot be reused.
* At $r\le 2m/3$, the stated box argument selects no $T$. For $(10,7)$ it proves a box law but its arithmetic obstruction does not forbid the density $7/27$. The three remaining named pairs $(7,4),(10,7),(11,3)$ are not settled here. In particular, the known exclusion of the ternary cube code for $(7,4)$, listed in the [Koolen–Krotov–Martin tables](https://doi.org/10.1201/9781003393931), is not a lattice exclusion. There is no claim of resolving all of [Gray–Johnson Question 11](https://arxiv.org/html/2307.06054#S6).
