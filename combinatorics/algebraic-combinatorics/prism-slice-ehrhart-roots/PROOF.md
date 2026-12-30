# Proof

Write $H(t)=h^*(P(c,k);t)$. Reflection $x\mapsto c-x$ is an integral affine isomorphism exchanging $k$ and $\sum c_i-k$, so it suffices to treat the stated values of $k$. The case $n=1$ is a point. Henceforth $n\ge2$; replacing $c_i$ by $\min(c_i,k)$ does not change the slice and preserves $\sum c_i>k$.

## 1. Section formula and degree

For $l=k-s$ set

$$Q_{i,s}(t)=\sum_{d\ge0}[z^{ld-i}](1+z+\cdots+z^{l-1})^n\,t^d.$$

Let $A_{i,s}$ count subsets of the coordinate set with cardinality $i$ and sum of capacities $s$. Then

$$H(t)=\sum_{s<k}(-1)^i A_{i,s}Q_{i,s}(t),$$

where the summation includes all $0\le i\le s<k$. Indeed, inclusion-exclusion for the points of the $m$-th dilation gives the count for a selected subset as $\binom{(k-s)m+n-1-i}{n-1}$, with zero if $(k-s)m-i<0$. Such a subset contributes zero when $s\ge k$. Applying the ordinary Ehrhart numerator transform gives the displayed section formula: $(1-z)^{-n}=(1+\cdots+z^{l-1})^n/(1-z^l)^n$, and extracting the residue class $ld-i$ commutes with the transform by $(1-t)^n$. This is the coefficient formula of Ferroni–McGinnis in section notation.

The numerator has nonnegative coefficients and constant term 1. Its degree $D=n-m_0$ is determined by the least positive dilation $m_0$ containing an interior lattice point (Ehrhart reciprocity). At dilation $m$, each coordinate lies in the integer interval $[1,mc_j-1]$, so such a point exists exactly when every interval is nonempty and $n\le mk\le m\sum c_j-n$.

If $n\ge2k$, $m_0=\lceil n/k\rceil$, since $\sum c_i\ge n\ge2k$. Hence $D=\lfloor n(k-1)/k\rfloor$. For $\sum c_i\ge2k$ and $k<n<2k$, $m_0=2$; for $n\le k$, it is 1 if every $c_i\ge2$, and 2 otherwise. The remaining small-total case is treated by exact coefficient enumeration below. For $D\le1$ the result follows from nonnegativity and the positive leading coefficient.

## 2. Uniform tail bound

For $n\ge2k$, let $\phi=\pi/k$, $\theta_j=j\pi/n$ and

$$r_j=\frac{\sin\theta_j}{\sin(\theta_j+\phi)},\qquad x_j=r_j^k,\qquad 1\le j<D.$$

These points increase strictly, since the derivative of the sine ratio is $\sin\phi/\sin^2(\theta+\phi)>0$. Put $u=\min(r_j,r_j^{-1})$ and $d_k=|1-r_j e^{i\phi}|$. The root-of-unity filter gives, for $l=k-s$,

$$Q_{i,s}(-x_j)=\frac{(1+x_j)^n}{l}\sum_{z^l=-x_j}\frac{z^i}{(1-z)^n}.$$

Divide by $F=(2/k)(1+x_j)^n/d_k^n$. The two nearest $k$-th roots for $Q_{0,0}$ give $(-1)^j$, because $\arg(1-r_je^{i\phi})=-\theta_j$. For the other terms define squared denominator ratios using

$$d_k(u)^2=1-2u\cos\phi+u^2,\quad d_{l,m}(u)^2=1-2u^{k/l}\cos((2m+1)\pi/l)+u^{2k/l}.$$

When $r_j\le1$ the numerator power is $u^{ki/l}$; inversion when $r_j\ge1$ replaces it by $u^{(ns-ki)/l}\le u^{ki/l}$, since $n\ge2k$ and $s\ge i$. There are at most $\binom ni$ subsets of cardinality $i$. Thus the normalized absolute correction from nonempty subsets is bounded above by

$$\sum_{i=1}^{k-1}\binom ni\max_{1\le l\le k-i}\left(\frac{k}{2l}u^{ki/l}\sum_{m=0}^{l-1}(d_k(u)/d_{l,m}(u))^n\right).$$

The maximum instead of a sum over $l$ is valid because the subset counts for distinct $l$ partition the at most $\binom ni$ subsets.

### Exact finite uniform estimate

The verifier `verify_box_tail_improved.js` uses a dyadic mesh of $[0,1]$ (128 or 256 subdivisions per octave from $2^{-16}$ to 1, plus the first interval). For each $l,m$ it certifies a positive rational $q$ such that

$$d_{l,m}(u)^2/d_k(u)^2\ge1+qu\quad(0<u\le b)$$

at each right endpoint $b$. On each mesh interval $[a,b]$ take a lower bound for

$$\frac{d_{l,m}(u)^2-d_k(u)^2}{u}=2\cos\phi-2\cos((2m+1)\pi/l)u^{k/l-1}+u^{2k/l-1}-u.$$

Monotone power bounds and the cosine enclosure bound each term outwards. The positive lower bound is divided by an upper bound for the convex quadratic $d_k(u)^2$, attained at an endpoint. Keeping the minimum over all previous intervals makes the result valid throughout $(0,b]$. By concavity of $\log$, the ratio bound implies $\log(d_{l,m}/d_k)/u\ge\log(1+qb)/(2b)$ there.

Fix a proposed $N\ge2k$. Write $z=nu$ and $p=ki/l>i$. For $n\ge N$ and $z\le N$, choose the mesh interval containing $z/N$. Then $u\le b$, $z\ge Na$, $n^{i-p}\le N^{i-p}$, $z^p\le(Nb)^p$, and $\binom ni\le n^i/i!$. Consequently each correction term, including its binomial factor, is at most

$$\frac{k}{2l}\frac{N^i}{i!}b^p(1+qb)^{-\lfloor Na/(2b)\rfloor}.$$

Sum over roots, take the maximum over $l$ for each $i$, and sum over $i$. At the actual phase samples, both angular distances to the endpoints are at least $\pi/n$, so

$$nu\ge\frac{n\sin(\pi/n)}{\sin(\phi+\pi/n)}\ge\frac{3}{\sin\phi+\pi/N}.$$

This follows from monotonicity of the sine ratio, its reciprocal symmetry around the midpoint, $\sin(\pi/n)\ge3/n$ for $n\ge6$, and the 1-Lipschitz bound on sine. Thus intervals below the displayed bound for $z$ need not be sampled in the outer maximum. Their $q$ minima must still be retained, and the verifier does so.

For $z\ge N$ use $n\ge z$ to obtain $n^{i-p}z^p\le z^i$. With $q$ at $b=1$, the function $z^i\exp[-z\log(1+q)/2]$ decreases for $z\ge N$ provided $Nq/(2(1+q))\ge i$. This rational inequality is checked explicitly. The expression at $a=b=1$ then bounds the tail.

The far $k$-th roots of $Q_{0,0}$ have squared denominator difference $2u\delta$, where $\delta=\cos\phi-\cos((2m+1)\pi/k)>0$. Since $d_k(u)^2\le1$, their combined normalized residual is bounded above by

$$\frac12\sum_{m=1}^{k-2}(1+2\delta_m u_0)^{-\lfloor N/2\rfloor},\qquad u_0=\frac{3}{N\sin\phi+\pi}.$$

For clarity, $nu\ge Nu_0$ implies $n\log(1+2\delta u)\ge N\log(1+2\delta u_0)$ by monotonicity and concavity of the logarithm; no lower bound $u\ge u_0$ is assumed.

The verifier encloses all quantities on a fixed rational grid with denominator $2^{192}$. Pi is bounded by the alternating Machin arctangent series, cosine by its alternating Taylor remainder, and positive integer roots by their exact adjacent integer powers. Every arithmetic bound is rounded outwards in the direction required. It checks the sum of the far-root bound and the maximum of the two correction bounds to be strictly below 1. The thresholds and rounded-up bounds are in the README; exact numerators and denominator are in the replay output. Thus $H(-x_j)$ has the sign $(-1)^j$ for every $n\ge N$, uniformly over all capacity vectors. Together with the signs at 0 and negative infinity, these signs give $D$ disjoint intervals containing distinct negative roots, which accounts for the complete degree.

## 3. Finite dimensions without enumerating all capacity vectors

For the remaining dimensions $2\le n<N$ split into truncated total below $2k$ (Section 4) and at least $2k$. The degree in the latter case is known from Section 1. When $n\le k$, partition this case into sorted capacities starting with 1 and capacities all at least 2. For each degree $D\ge2$, propose rational negative sample points $-x_j$ ($1\le j<D$) near the sine grid; only exact strict ordering of the rational $x_j$ and exact sign bounds are used. The floating-point sine approximation proposes the rational test points but decides nothing about their validity.

For every $(i,s)$, evaluate the polynomial $Q_{i,s}$ truncated to degree $D$ at these points. Truncation does not disturb their sum, whose exact degree is $D$. Compute an exact dyadic signed lower bound $v_{i,s,j}$ for $(-1)^{i+j}Q_{i,s}(-x_j)$, with common positive scale. For $x_j>1$ evaluate the degree-$D$ reversed polynomials at $1/x_j$, with the parity sign correction; the common factor is positive. Directed Horner shifts each round by at most one scaled integer unit because the argument has absolute value at most 1; the total absolute scaled error is at most $D$, and subtracting $D+1$ safely bounds the signed value below. This includes negative intermediate values, because the arithmetic right shift is floor.

Now process sorted capacity prefixes $c_1\le\cdots\le c_h$. A prefix stores its exact subset-count array $A_{i,s}$, updated on appending capacity $a$ by $A'_{i,s}=A_{i,s}+A_{i-1,s-a}$, omitting $s\ge k$. Let $L=n-h$ and $b$ be the minimum allowed next capacity. Any subset of the full vector splits into a prefix subset and $q$ chosen remaining positions, in exactly $A_{i,s}\binom Lq$ ways. For $q=0$ its contribution is bounded below by $v_{i,s,j}$. If $q>0$ its total capacity is at least $s+qb$; its contribution is at least

$$M_{i+q,s+qb,j}=\min\bigl(0,\min_{t\ge s+qb,\ t<k}v_{i+q,t,j}\bigr),$$

or zero when $s+qb\ge k$. This is true even when the remaining capacity values are unknown, because contributions with sum at least $k$ vanish. Summing these bounds proves the requested sign simultaneously for every completion of that prefix whenever the total is positive. Recurse only on the samples not yet proved; skip a prefix as invalid if its maximum achievable total is below $2k$. At a terminal leaf that still has uncertified signs, calculate the full polynomial exactly and apply the Hermite criterion below. Thus every allowed sorted capacity vector is either proved by a uniform prefix bound or by exact testing, and sorting loses no case by coordinate permutation symmetry. The algorithm is implemented in `verify_box_direct_branch.js`, with all finite dimensions included up to (but not including) the analytic threshold $N$.

## 4. Small total and exact Hermite criterion

For truncated totals $k<\sum c_i<2k$, necessarily $n<2k$. Enumerate the finitely many nondecreasing multisets in $\{1,\ldots,k\}$ using `verify_box_low_total.js`, compute the complete coefficients by Section 1, remove trailing zeros and check constant term 1 and nonnegative coefficients.

For these polynomials and the terminal fallback leaves, let $G(t)=t^D H(1/t)$ be the monic reciprocal polynomial. Its Newton sums $p_m$ are computed exactly from its coefficients. The Hermite matrix $[p_{a+b}]_{0\le a,b<D}$ is positive definite exactly when $G$ has $D$ distinct real roots: distinct real roots give the positive Vandermonde quadratic form; a repeated root makes it singular, while for a nonreal conjugate pair, real polynomial interpolation taking imaginary-conjugate values at that pair and zero at other distinct roots gives a negative form. Fraction-free Bareiss elimination tests all leading principal minors by exact integer arithmetic. Nonnegative coefficients and nonzero constant term imply that the resulting real roots of $H$ are strictly negative. This completes the proof at every stated rank and, by reflection, corank.
