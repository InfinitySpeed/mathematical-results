# A marked-interval refinement of the Chung–Feller theorem

Historical priority remains provisional.
Motivated by Jan Petr and Pavel Turek, *Intervals in Dyck paths and the wreath conjecture*, [arXiv:2501.07277v2](https://arxiv.org/html/2501.07277v2), Theorem 1.1 and §4 (explicit question whether their binomial sum simplifies in additional cases). The journal publication is [Electronic Journal of Combinatorics 32(4), P4.44 (2025)](https://doi.org/10.37236/13812). We answer the simplification question for all parameters, and establish a stronger occupation-conditioned generalization. This does not resolve their wreath decomposition Conjectures 2.1, 2.2, or 2.4.

## 1. Statements

A balanced bridge of semilength k is a word of k rises +1 and k falls −1, starting at height 0. Its flaw count h is the number of rising steps whose initial height is negative, or equivalently half the number of edges of the path with interior below height zero. Let I_{k,h}(m,l) count pairs of such a bridge of flaw count h and a marked interval of m consecutive steps containing exactly l falls. Empty intervals are allowed and marked by one of the 2k+1 vertices.

**Theorem 1.** For every integer k≥0, 0≤h≤k, 0≤l≤m≤2k,
    I_{k,h}(m,l) = [(2k−m+1)/(k+1)] binom(m,l) binom(2k−m,k−l).
Binomial coefficients are zero outside their support. In particular the count does not depend on h. At m=0 this recovers the Chung–Feller theorem.

Consequently, choose a uniformly random balanced bridge and independently a uniformly random nonwrapping interval of length m. Its number of falls is exactly hypergeometric, even conditional on any value of its flaw count; these two random variables are independent. The same conclusion holds for random paths from any fixed flaw class.

**Corollary 1 (Petr–Turek).** A Dyck path is a zero-flaw bridge. Their interval statistic is therefore
    iota_k(m,l) = [(2k−m+1)/(k+1)] binom(m,l) binom(2k−m,k−l).
This is one term for all m, not just m=k,k±1. In particular it gives their existing binomial-square identity when m=k. We include a much shorter independent derivation of this special case of our theorem in §2.

**Corollary 2 (colored Motzkin bridge).** Take any fixed content of labeled step types, k rises in total, k falls in total, and H horizontals, allowing arbitrary numbers of colors within each of the three categories. Among paths with this content and any prescribed h flaws (count negative-origin rises, ignoring horizontal steps), choose a path uniformly and a nonwrapping interval of length m uniformly. The vector of counts of all step types in that interval has exactly the multivariate hypergeometric law of sampling m objects from the full content without replacement. No nonnegativity assumption beyond prescribed h is needed.

**Corollary 2a (sharp alphabet characterization).** Among finite integer step alphabets containing a positive and a negative step, the following property holds precisely when all nonzero step magnitudes coincide: for every balanced multiset of steps, a uniform nonnegative bridge with that content and a uniform nonwrapping marked interval have the same interval-composition law as sampling without replacement. If the alphabet has only one sign, balanced content can contain only zero steps, so the property is trivial. The result applies also to commensurable rational step alphabets by rescaling.

**Corollary 3 (continuous occupation independence).** Let B be a standard Brownian bridge on [0,1], t∈[0,1], U uniform on [0,1−t] independent of B, and A=∫_0^1 1_{B(s)<0} ds. Then A and B(U+t)−B(U) are independent; the latter has exactly N(0,t(1−t)) distribution. In particular conditioning on A preserves this one-window increment law (for almost every condition value).

**Corollary 4 (excursion increments).** Let e be a standard normalized Brownian excursion and U as above independent of e. Then e(U+t)−e(U) has exactly N(0,t(1−t)) law. For two independent uniform times V_1,V_2, their absolute lag has density 2(1−t). Conditional on that lag their smaller endpoint is uniform on [0,1−t]; the increment law is the Gaussian variance mixture above, independent of A in the Brownian bridge case. Its unconditional signed density is sqrt(pi/2) erfc(sqrt(2)|z|): symmetry in t replaces 2(1−t) by 1 under the integral, then set 2t−1=sin theta and differentiate the resulting Gaussian integral. This does not imply stationary increments at deterministic time or any joint Gaussian law for multiple windows. A discrete invariance principle gives the claim; §6 supplies an independent direct continuous proof.

## 2. Short telescoping proof of Corollary 1 from the published formula

For 2l≤m, set B=2k−m+1, T_j=binom(m,j)binom(B,k−j), U_j=binom(m,j)binom(B,k+1−j). Petr–Turek's alternative expression following Theorem 1.1 is
    iota_k(m,l)=U_l+sum_{j=0}^{l−1}(U_j−T_j).
Here binom(B,k−m+l)=binom(B,k+1−l) by complementary selection. Let F_j=j U_j. The binomial identities F_{j+1}=(m−j)T_j and (k+1−j)U_j=(k+1−m+j)T_j imply
    F_{j+1}−F_j=(k+1)(T_j−U_j).
This uses polynomial binomial identities valid also at zero support and requires no division of potentially zero coefficients. Telescope:
    iota_k(m,l) = U_l − l U_l/(k+1)
                 = [(2k−m+1)/(k+1)] binom(m,l)binom(2k−m,k−l).
For 2l>m reverse the path and exchange rises/falls; both the statistic and final product are invariant under l→m−l. This settles the source's simplification question, including boundary cases k=0,m=0,m=2k.

## 3. Independent proof of Theorem 1 by Green functions

The central identity below counts all flaw classes simultaneously. We first work with positive real x,y and sufficiently small positive z,w (distinct x,y and z,w for algebraic convenience). Continuity and coefficient uniqueness then give all formal polynomial identities.

### 3.1 Weighted walk kernels

Let J be the symmetric tridiagonal matrix on the integer line with edge weight sqrt(x) between i and i+1 for i≥0, and sqrt(y) for i<0; all other entries are zero. It is a bounded self-adjoint operator on ell²(Z). A closed walk of length 2k with h flaws has weight x^{k−h}y^h: across every edge its upward and downward traversals are equal, and h counts the upward traversals on the negative half-line.

Let R_z=(I−zJ)^{-1}=sum_{r≥0} z^r J^r and analogously R_w. The operator series and all sums below converge absolutely for z,w sufficiently small, by geometric decay in distance and the bound ||J||≤2max(sqrt x,sqrt y). For d∈Z define
    Phi_d(x,y;z,w)=sum_{i∈Z} R_z(0,i) R_w(i,i+d) R_z(i+d,0).
Its coefficient of z^{2k−m} w^m is the weighted enumeration of balanced bridges with a marked interval of length m and net increment d. Indeed the first and last kernels count the prefix and suffix of arbitrary lengths, the middle one counts the marked interval, and the exponents sum to the full length. Each marked position is counted separately. Matrix symmetry and reindexing give Phi_{−d}=Phi_d, so assume d≥0.

Use the notation
    s=sqrt(1−4xz²), u=sqrt(1−4yz²),
    p=sqrt(1−4xw²), q=sqrt(1−4yw²),
    alpha=(1−s)/(2 sqrt(x) z), beta=(1−u)/(2 sqrt(y) z),
    gamma=(1−p)/(2 sqrt(x) w), delta=(1−q)/(2 sqrt(y) w),
    K_z=2/(s+u), K_w=2/(p+q).
The decaying solution of the half-line second-order difference equation gives
    R_z(0,i)=K_z alpha^i (i≥0), R_z(0,−i)=K_z beta^i (i≥0).
For completeness the roots of the recurrence f_i=z sqrt(x)(f_{i−1}+f_{i+1}) are alpha and alpha^{-1}; the decaying one is alpha. The equation at 0 gives K_z=1/[1−z sqrt(x)alpha−z sqrt(y)beta]=2/(s+u). At w the same derivation applies. For nonnegative i,j,
    R_w(i,j)=(gamma^{|i−j|}−gamma^{i+j})/p + K_w gamma^{i+j}.
The first term is the half-line Green function killed at zero (subtract the reflection of the full-line Green function gamma^{|i−j|}/p), and the last term solves the homogeneous recurrence and provides the correct boundary value at zero. For negative i,j use q,delta in place of p,gamma with |i|,|j|. For i,j≥0 on opposite sides,
    R_w(−i,j)=K_w delta^i gamma^j,
by the decaying recurrence and boundary value. These identities can alternatively be checked directly in (I−wJ)R_w=I and square-summability.

### 3.2 The weighted divided difference

Write A=alpha gamma and C=beta delta. If x≠y then A≠C (each root strictly increases with x or y respectively). Define
    P_x = 1/[p(1−alpha²)] + (K_w−1/p)/(1−A²),
    P_y = 1/[q(1−beta²)] + (K_w−1/q)/(1−C²).
For d≥1 split the sum for Phi_d into i≥0, i≤−d, and −d<i<0. The first two geometric sums give K_z² A^d P_x and K_z² C^d P_y, and the last gives K_z² K_w sum_{j=1}^{d−1} C^j A^{d−j}. Summing the geometric progression yields
    Phi_d = K_z² { A^d[P_x+K_w C/(A−C)]
                       + C^d[P_y−K_w A/(A−C)] }.                     (1)
The same identity holds when d=0: both half-line sums include i=0, so subtract K_z²K_w, which is exactly the combined contribution of the fractions in (1).

We show the elementary identity
    K_z² [P_x+K_w C/(A−C)] = 2x/[(x−y)s(s+p)].                 (2)
The second coefficient in (1) similarly equals −2y/[(x−y)u(u+q)] by interchanging x,y. Here is a direct algebraic verification of (2). We have
    1/(1−alpha²)=(1+s)/(2s),
    1/(1−A²)=(1+s)(1+p)/(2(s+p)),
    P_x=(1+s)[2s+p+q+s(p−q)]/[2s(p+q)(s+p)].
Also A=(w/z)(1−s)/(1+p) and C=(w/z)(1−u)/(1+q). Put
    D=(1−s)(1+q)−(1−u)(1+p),
    H=p(1−u)+q(1−s)+s−u.
Then C/(A−C)=(1−u)(1+p)/D. As x−y=(u²−s²)/(4z²) and x=(1−s²)/(4z²), multiplying (2) by its nonzero denominators simplifies it to
    2(s+p)(1−u)(1+p)(u−s) = (1+s) H D.                        (3)
To verify the simplification explicitly, divide (2) by K_z² and multiply by 2s(p+q)(s+p). Subtract the term (1+s)[2s+p+q+s(p−q)] from the right; the residual is 2s(1+s)H/(u−s). Dividing by 2s gives exactly (3).

Now D=(u−s)+q(1−s)−p(1−u) and H=q(1−s)−(u−s)+p(1−u). Thus
    HD=q²(1−s)²−[u(1+p)−(s+p)]².
Since q²=1−(1−p²)(1−u²)/(1−s²), multiply by (1+s) to get
    (1+s)HD=(1+s)(1−s)²−(1−s)(1−p²)(1−u²)
               −(1+s)[u(1+p)−(s+p)]².
As a polynomial in u the latter expression has roots s and 1 (substitute) and leading coefficient −2(1+p)(s+p); hence it equals the left side of (3). This proves (2).

Let Q_d(x)=2x A^d/[s(s+p)], with s,p,A depending on x and z,w. Equations (1)–(2) give the main divided-difference identity
    Phi_d(x,y;z,w)=[Q_d(x)−Q_d(y)]/(x−y).                      (4)

### 3.3 Homogeneous derivative and coefficient comparison

When both half-line weights coincide, the full-line Green functions are gamma^{|i−j|}/p and alpha^{|i|}/s. A direct sum over i gives
    Phi_d(x,x;z,w)= A^d(d+1/s)/(s²p)                          (5)
because sum_i alpha^{|i|+|i+d|}=alpha^d[d+(1+alpha²)/(1−alpha²)].

We have
    d(log A)/dx = (1/s+1/p)/(2x).
For the scalar prefactor write
    2x/[s(s+p)] = (p/s−1)/[2(z²−w²)].
Differentiating (using s'=-2z²/s, p'=-2w²/p) gives derivative 1/(s³p). Thus
    Q_d'(x)=A^d(d+1/s)/(s²p)=Phi_d(x,x;z,w),  Q_d(0)=0.      (6)
Identities extend by continuity when z=w or x=y and to the endpoints of the nonnegative parameter range. For all positive x,y and small z,w, (4) is therefore the divided difference of the antiderivative of the homogeneous enumeration. 

In the homogeneous enumeration, all balanced bridges of length 2k have weight x^k. With an interval of m steps and displacement d=m−2l, where 0≤l≤m, the unweighted count is
    T=(2k−m+1)binom(m,l)binom(2k−m,k−l):
choose the falls inside and outside separately, for each admissible start. Formula (6) means the corresponding coefficient of Q_d is T x^{k+1}/(k+1). Hence by (4) the weighted enumeration coefficient is
    [T/(k+1)] (x^{k+1}−y^{k+1})/(x−y)
      = [T/(k+1)] sum_{h=0}^k x^{k−h} y^h.
This agrees as a polynomial identity for x,y; the coefficient of x^{k−h}y^h is by construction I_{k,h}(m,l). If d<0 reindex as in §3.1, or reverse every path, which preserves the edge weights and the flaw count. Therefore Theorem 1 holds on its full domain. ∎

## 4. Colored Motzkin generalization

Fix N=2k+H and a flaw count h. Choose the ordered nonhorizontal skeleton uniformly in the h-flaw balanced bridge class, independently a uniformly random subset S⊂{1,...,N} of size 2k (positions of nonhorizontal steps), and uniformly assign the prescribed labels within rises, falls and horizontals. This yields the uniform path with the given content and flaw count because skeleton, S and color order have unique inverse.

For a marked interval of length m, suppose it contains j nonhorizontal steps and r nonhorizontal steps precede it. Counting choices of S and interval start t∈{0,...,N−m}, the number giving (j,r) is
    binom(m,j) sum_{t=0}^{N−m} binom(t,r)binom(N−m−t,2k−j−r)
      = binom(m,j)binom(N−m+1,2k−j+1),
by Vandermonde's convolution for choosing an ordered separator. This is independent of r in its range 0..2k−j, including j=0. Conditional on j, the marked skeleton interval has uniform start, independently of the skeleton. The distribution of j is ordinary hypergeometric because S is uniform independently of t. Theorem 1 gives the additional hypergeometric distribution of falls among those j skeleton steps. Uniform independent color assignments within each category give conditional multivariate hypergeometric counts. Multiplying the conditional probabilities cancels the intermediate binomial factors and gives
    Pr(vector=(m_c)_c) = product_c binom(N_c,m_c)/binom(N,m),
where N_c is the full number of steps of color/type c. This remains valid with zero category sizes. ∎

**Proof of Corollary 2a.** Sufficiency is Corollary 2 after scaling the common nonzero step to ±1. Necessity: if there are any steps +a and −b with a,b>0 and a≠b, set g=gcd(a,b), take u=b/g copies of +a and v=a/g copies of −b and no other steps. This is balanced and has a nonnegative arrangement (all positive steps followed by negatives). Every nonnegative arrangement starts positive and ends negative. A uniform interval of length u+v−1 has exactly two possible starts, so its omitted step is positive with probability 1/2 and negative with probability 1/2. Under uniform sampling without replacement, the omitted step would be positive with probability u/(u+v)=b/(a+b)≠1/2. Thus the property fails. If the alphabet has at least one step of each sign and no such unequal pair, all nonzero magnitudes must be equal. ∎

## 5. Continuous limit and occupation independence

Let B_k be the linearly interpolated simple symmetric walk conditioned to return to 0 in 2k steps, scaled by sqrt(2k) in height and 2k in time. The random-walk bridge invariance principle of Liggett (1968), [*An invariance principle for conditioned sums of independent random variables*](https://www.jstor.org/stable/24901780), gives B_k→B in distribution in C([0,1]) along the admissible even lengths. Use the marked interval length m_k=floor(2kt), and independent U_k uniform on the discrete admissible starts divided by 2k. Thus (B_k,U_k)→(B,U). 

The occupation fraction of B_k below 0 is exactly h/k: every edge interior on the negative side is entirely negative, and each negative lattice edge is traversed upwards and downwards equally. The occupation functional is continuous at paths with zero set of Lebesgue measure zero. The Brownian bridge has this property almost surely (for each deterministic interior time its marginal is a continuous nondegenerate normal, and apply Fubini). The increment is a jointly continuous functional of path, start and length. Hence the pair (h/k, B_k(U_k+m_k/(2k))−B_k(U_k)) converges in distribution to (A,B(U+t)−B(U)). For every k the components of this pair are independent by Theorem 1. Weak limits of products of probability measures are products, so independence persists in the limit. At each deterministic start u, the increment of the standard Brownian bridge has the same centered normal law with variance t(1−t), by its covariance min(s,t)−st. Independently mixing over U preserves the law. This proves Corollary 3 (including degenerate endpoints t=0,1). The usual uniform occupation law follows as well from h being uniform by the m=0 case.

For the zero-flaw class, the scaled Dyck excursions converge in C([0,1]) to the normalized Brownian excursion by the positive/nonnegative bridge invariance principle (Caravenna and Chaumont, [arXiv:1204.6148v2](https://arxiv.org/pdf/1204.6148), Corollary 2.5; the even-lattice simple-walk case uses the admissible parity subsequence). Their increments at independent uniformly chosen marked starts have exactly the same marginal law as those of the unconstrained bridge for every k. Passing to the limit proves Corollary 4. Note that the excursion is not being treated as a regular conditional distribution at the null event A=0; its limit is taken separately.

## 6. Independent continuous verification of the excursion increment law

Let g_v(z)=(2 pi v)^(-1/2) exp(−z²/(2v)), h_a(v)=a g_v(a)/v, and r=1−t>0. The killed Brownian transition kernel on the positive half-line is p_v^+(a,b)=g_v(b−a)−g_v(b+a); h_a(v) is the first hitting time density of level a>0 for standard Brownian motion. For 0<s<r the joint excursion density at times s,s+t is
    (2/g_1(0)) h_a(s) p_t^+(a,b) h_b(r−s),  a,b>0.
This follows by taking the limit of the killed Brownian bridge from epsilon to epsilon: p_s^+(epsilon,a)/(2epsilon)→h_a(s), and p_1^+(epsilon,epsilon)/(2epsilon²)→g_1(0). This is the standard normalized excursion finite-dimensional density.
Averaging over s uniformly in (0,r) and using the first hitting density convolution h_a*h_b=h_{a+b} (strong Markov property) gives joint density
    [2/(r g_1(0))] h_{a+b}(r) [g_t(b−a)−g_t(a+b)].
For z=b−a set q=a+b≥|z|. The Jacobian with respect to a at fixed z is da=dq/2, so the marginal density of z is
    [1/(r g_1(0))] int_{|z|}^infty h_q(r)[g_t(z)−g_t(q)]dq.
Elementary Gaussian integration gives int_{|z|}^infty h_q(r)dq=g_r(z) and int_{|z|}^infty h_q(r)g_t(q)dq=t g_r(z)g_t(z) because t+r=1. The density therefore equals g_r(z)g_t(z)/g_1(0)=g_{rt}(z). This independently proves the Gaussian claim for 0<t<1. Endpoints follow directly.

## 7. Scope and reproducibility

Related prior literature includes Ma and Yeh, [arXiv:0812.2820](https://arxiv.org/abs/0812.2820) (peak/valley/double-rise/fall statistics) and Manes, Sapounakis, Tasoulas and Tsikouras, [EJC 19(2), P2 (2012)](https://doi.org/10.37236/2181), Proposition 1.1 (already proves the stronger distributional invariance of all pure-rise run counts, and studies exact strings of lengths 2 and 3). The distinct contribution here is the explicit all-length mixed-composition marked-interval count for every flaw class, not the known single-symbol run refinements. See [Literature](LITERATURE.md) for the extended comparison.

The uniform refinement concerns one interval, randomized uniformly over its start; it is not a statement about fixed starts, complete word-pattern preservation (as opposed to count), multiple windows jointly, or arbitrary asymmetric step sizes. Those stronger substitutions are false in small examples. No new wreath decomposition is claimed.

[Separate Brownian resolvent argument](brownian-resolvent.md) is provided in addition to the lattice proof. Exact independent verification includes literal enumeration of all balanced bridges through k=10 in all flaw classes, and separate weighted Green-coefficient evaluations by finite matrix-power recurrences through k=45 at six pairs of integer edge weights. The proof uses infinite-line Green functions but the exact checker uses finite matrices with vertices at distances ≤2k from the origin, sufficient for all closed walks of length ≤2k. No numerical approximations enter the mathematical count tests.
