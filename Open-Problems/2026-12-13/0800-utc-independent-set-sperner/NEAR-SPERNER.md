# Explicit near-Sperner bounds from finite block chain decompositions

Let \(P_n\) have \(n\) vertices and \(C_n\) be the \(n\)-cycle. For \(G_n=P_n\) or \(C_n\), write \(W_n\) for the width of its independence poset, \(M_n\) for its largest layer size, and \(Z_n\) for its total number of independent sets. The Falgas-Ravry constant-factor theorem applies to both families. The argument below gives an explicit coefficient by reducing it to three small path chain partitions; it does not assert exact equality at all orders. We also obtain a bound for families with no \(q+1\) sets in a chain.

## 1. Partition by separators and independent chains

Fix an integer \(s\ge3\), and freeze the values of the independent-set indicator on \(1,1+s,1+2s,\ldots\). Freeze the leftover tail after the last separator as well. This gives a partition of the independence poset according to the frozen indicator values. The last condition handles the wraparound edge of the cycle: both ends of any wraparound constraint not already within a regular block are frozen. An independent set whose frozen values are viable consists of independent sets on disjoint free paths. A regular interval with separator values \(a,b\in\{0,1\}\) leaves a free interval of length \(m=s-1-a-b\), because a separator occupied by a vertex forces its adjacent vertex in the interval to be absent.

For each of \(m=s-1,s-2,s-3\), choose a partition of the full independence poset of \(P_m\) into saturated chains. Saturated means consecutive sets in the chain differ by one vertex. A chain of cardinality \(l\) has rank variance \(\sigma_l^2=(l^2-1)/12\) under a uniform element. The rank terms include constant offsets from the bottom elements of the chains; these do not affect variance. Let
\[
 A_m=\frac{\sum_{\text{chains }D}|D|(|D|^2-1)}{12F_{m+2}},
\]
where \(F_0=0,F_1=1\) and \(F_{m+2}\) is the number of independent sets of \(P_m\).

Partition further by the chosen chain in every free block. A resulting fiber is a product of chains, with total conditional rank variance \(V=\sum_D \sigma_{|D|}^2\). Its exact width is the largest coefficient of the product of chain-length polynomials \(\prod_D(1+z+\cdots+z^{|D|-1})\). More generally, the maximum size of a subfamily with no \(q+1\)-chain is the sum of its \(q\) centermost rank coefficients, saturating at its entire size when necessary. Indeed a product of chains has a symmetric saturated chain partition: for a rectangle, one outer chain follows the bottom row and then the right-hand column, leaving a smaller rectangle shifted up by one; repeat and induct on the number of factors. Each resulting centered chain meets the \(q\) central ranks in exactly the smaller of \(q\) and its length. Any subfamily with no \(q+1\)-chain meets each of those chains in at most that many points.

## 2. Distribution of fiber variances

Set \(\phi=(1+\sqrt5)/2\), \(\rho=(5-\sqrt5)/10\), and \(a=(3-\sqrt5)/2\). Let \(T\) be the symmetric binary adjacency matrix with \(T_{00}=T_{01}=T_{10}=1,T_{11}=0\). Its positive eigenvector is \(h=(\phi,1)\). The stationary Markov chain with transition \(P_{i,j}=T_{i,j}h_j/(\phi h_i)\) has \(\Pr(X_i=1)=\rho\) and second eigenvalue \(-a\). This allows exactly the legal independent-set indicator strings. Each legal open string of length \(n\) has Markov probability
\[
 \pi_{x_1}\phi^{-(n-1)}\frac{h_{x_n}}{h_{x_1}},
\]
where \(\pi\) is the stationary distribution. Therefore the uniform path law has density relative to the stationary Markov law bounded by a fixed constant. The same holds for the uniform cycle law: restrict to strings with the permitted wraparound, and the Markov probability of that restriction is bounded below (it includes \(X_1=0\)); the normalized probabilities have bounded ratios.

The joint law of separator values \(s\) steps apart satisfies
\[
 p_{11}=\rho^2+\rho(1-\rho)(-a)^s,\qquad
 p_{01}=p_{10}=\rho-p_{11},\qquad p_{00}=1-2\rho+p_{11}.
\]
Conditioned on consecutive separator values, the bridge on that interval is uniform over its legal configurations, by the telescoping expression for its probability. Conditional on the entire list of separators, bridges on different regular intervals are independent. The expected variance contribution given a separator pair \(a',b'\) is then \(A_{s-1-a'-b'}\): choosing a uniform configuration chooses each chain with probability proportional to the chain's cardinality. The average variance per vertex is
\[
 c_s=\frac{p_{00}A_{s-1}+2p_{01}A_{s-2}+p_{11}A_{s-3}}{s}.
\]

For each fixed \(\varepsilon>0\), under either uniform graph law the fraction of configurations in fibers with \(|V/n-c_s|>\varepsilon\) is exponentially small. To justify the rate, in the stationary reference law weight the \((i,j)\) entry of \(P^s\) by the conditional moment generating function for that block's bounded variance contribution. This is a strictly positive \(2\times2\) real matrix \(M(t)\) for real \(t\), and its Perron root \(\lambda_M(t)\) is differentiable near 0. Since the zero-tilt right eigenvector is \(\mathbf 1\) and left eigenvector is \(\pi\), the derivative of \(\log\lambda_M\) at zero is \(s c_s\). Taking a small positive or negative fixed tilt and using the elementary exponential Markov inequality gives the claimed two-sided concentration over \(\lfloor(n-1)/s\rfloor\) blocks. The tail has no free blocks. The bounded density transfer above preserves exponential concentration.

## 3. Ratio to a largest original layer

Choose a uniform member of any typical fiber, and remove the constant rank offset. Its rank is a sum of independent variables uniform on \(\{0,\ldots,l-1\}\) for bounded lengths \(l\). For all fibers with \(V\ge \delta n\), the largest point mass is at most \((1+o(1))/\sqrt{2\pi V}\), uniformly. This follows by Fourier inversion: near 0 the log modulus for each nontrivial summand is \(-\sigma_l^2 t^2/2+O(t^4)\) uniformly over the finitely many lengths; all \(l\ge2\) have characteristic modulus bounded strictly below 1 off a fixed neighborhood of 0 on \([-\pi,\pi]\). The condition \(V\ge\delta n\) ensures linearly many such nontrivial summands. Gaussian integration on the small neighborhood and an exponential bound outside give the uniform estimate.

On an antichain, sum these bounds weighted by the sizes of their fibers; atypical fibers contribute at most \(e^{-\Omega(n)}Z_n\). Letting \(\varepsilon\) go to zero gives \(W_n/Z_n\le (1+o(1))/\sqrt{2\pi c_s n}\) in the sense of limsup. For the original graph laws set
\[
 \lambda(z)=\frac{1+\sqrt{1+4z}}2,\qquad
 \mu(z)=\frac{1-\sqrt{1+4z}}2.
\]
The independence polynomials are \((\lambda^{n+2}-\mu^{n+2})/(\lambda-\mu)\) for paths and \(\lambda^n+\mu^n\) for cycles (the standard last-vertex recurrence, respectively the trace of the two-state transfer matrix). Logarithmic differentiation at \(z=1\) gives mean coefficient \(\rho\) per vertex and variance coefficient \(v=1/(5\sqrt5)\). Fourier inversion at \(k=\lfloor n\rho\rfloor\) yields rank probability \((1+o(1))/\sqrt{2\pi v n}\). Indeed the analytic leading root dominates near 0, with log expansion \(i\rho t-vt^2/2+O(t^3)\); the normalized analytic prefactor tends to 1 there. Away from 0, each root \(r\) on \(|z|=1\) satisfies \(|r|^2=|r+z|\le |r|+1\), where equality at \(|r|=\phi\) would force \(r,z\) to have the same phase and also \(r^2\) to have that phase, hence \(z=1\). Compactness gives strict uniform decay there. The same estimates are uniform for all \(k-n\rho=o(\sqrt n)\). Consequently
\[
 \boxed{\limsup_{n\to\infty}W_n/M_n\le \sqrt{v/c_s}.}
\]

This extends to \(q_n\)-families. If \(q_n=o(\sqrt n)\), the largest \(q_n\) original layers collectively have size at least \((1+o(1))q_n Z_n/\sqrt{2\pi v n}\), taking consecutive ranks near \(n\rho\); the bound on fiber point masses gives the same ratio. If \(q_n/\sqrt n\to b\in(0,\infty)\), then the maximum fraction of all sets in a \(q_n\)-family is at most \(2\Phi(b/(2\sqrt{c_s}))-1+o(1)\), whereas \(q_n\) central original ranks have fraction at least \(2\Phi(b/(2\sqrt v))-1-o(1)\). Here \(\Phi\) is the standard normal cumulative distribution. The former follows from the uniform central limit bound for the bounded independent summands (e.g. Berry–Esseen), their exact centered central-rank optimality from §1, and exponential concentration of \(V\). The latter follows from the same hard-core transfer-matrix normal limit. The ratio of these two Gaussian masses is bounded by \(\sqrt{v/c_s}\) if \(c_s\le v\): compare the two normal densities pointwise by their ratio at zero. If \(q_n/\sqrt n\to\infty\), the central original ranks already occupy \(1-o(1)\) of the original law, so the ratio tends to 1. These subsequence arguments give the bound uniformly over all positive integer sequences \(q_n\), when \(c_s\le v\).

## 4. Explicit partitions and the numerical threshold

A short completely elementary instance is \(s=4\), using \((A_1,A_2,A_3)=(1/4,1/6,2/5)\). For \(P_1\) take the sole chain of cardinality 2. For \(P_2\) take one chain of cardinality 2 and a singleton. For \(P_3\) take the chain from empty through an endpoint to both endpoints, and the other two singleton sets. These already give \(\sqrt{v/c_4}<1.099\).

See the certificate scripts and receipt for the stronger instance. They generate actual disjoint saturated chains, verify each member is legal and each chain inclusion valid, verify coverage against the Fibonacci cardinality, and compare the resulting exact rational expression in \(\mathbb Q(\sqrt5)\) with the stated rational cutoff. The analytic implication does not depend on the heuristic that found the partitions.

For the strongest certified block choice use \(s=33\), with the following exact input fractions. Each row partitions the stated total number of independent sets of its path.

| Free block size \(m\) | Independent sets \(F_{m+2}\) | Numerator for \(A_m\) | Denominator for \(A_m\) |
|---:|---:|---:|---:|
| 30 | 2,178,309 | 70,925,712 | 26,139,708 |
| 31 | 3,524,578 | 118,300,740 | 42,294,936 |
| 32 | 5,702,887 | 197,849,736 | 68,434,644 |

The sum of these three certified block sizes is **11,405,774 independent sets**. With the probability formula above the bound is \(\sqrt{v/c_{33}}\approx1.0194810550\), strictly below **1.019482**. The strict comparison is exactly
\[
 c_{33}\,(1{,}019{,}482/1{,}000{,}000)^2>v
\]
in the quadratic field \(\mathbb Q(\sqrt5)\). This is an upper bound on the limiting ratio, not evidence for a positive actual excess. For an independent numerical check the script verifies \(c_{33}<v\); it also proves the rational cutoff for the tiny \(s=4\) example.

Reproduce with Node:

~~~sh
node verify-bounds.js receipt  # exact histogram arithmetic only
node --expose-gc --max-old-space-size=3200 verify-bounds.js full
~~~

Full mode reconstructs the partitions from fixed seeds, explicitly checks legality, uniqueness and saturated containment, and reproduces all three histograms before recomputing the bound. The seed affects the construction, not the proof criterion; an invalid candidate would fail the checks.
