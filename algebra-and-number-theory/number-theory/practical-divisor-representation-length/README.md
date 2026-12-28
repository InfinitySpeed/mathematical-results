# Representation length of practical and unitary-practical integers: sharp-scale maximal order, improved uniform lower bound

All logarithms natural. Primary target is Campbell, arXiv:2612.01830v1, §4, explicitly asking for growth of representation length using unitary divisors. The original ordinary-divisor divergence theorem, classical practical criteria, and previously reported logarithmic prime chain are prior art; none is claimed as first solved here. No claim of Lean formalization.

Let D(n) be the positive divisors of n, U(n) the unitary divisors (those d with gcd(d,n/d)=1). For a finite positive integer set A and R≥0 write \ell_A(R) for the minimum cardinality of a subset of A summing to R, infinity if none, and \ell_A(0)=0. An ordinary practical n covers all R=1,...,n by D(n); unitary-practical n covers them by U(n). Let
$$h(n)=\max_{1\le R\le n}\ell_{D(n)}(R),\qquad
h_U(n)=\max_{1\le R\le n}\ell_{U(n)}(R)$$
on their respective domains. For X≥2 denote their maximal envelopes over n≤X by H(X), H_U(X). Unit-practicality entails ordinary practicality but the two complexities need not coincide except for squarefree n, when U(n)=D(n).

## The main results

**Theorem A (near-exact maximal order, BOTH classes).** Let H_bin(t)=−t log t−(1−t)log(1−t). For each sufficiently large X, with logarithmic scale L_X=log X/loglog X,
$$\exp((H_{\rm bin}(0.525)/2-o(1))L_X)\ \le H(X),H_U(X)\ \le
\exp((\log 2/2+o(1))L_X).$$
The constants are 0.3459483296... and 0.3465735903..., respectively; the lower is 99.81958...% of the upper exponent. More generally a prime-in-short-interval bound at exponent θ∈[1/2,1) implies the lower constant H_bin(θ)/2. If prime gaps satisfy x^{1/2+o(1)} (e.g. under RH), both maximal envelopes have exact asymptotic logarithm (log2/2+o(1)) log X/loglog X. The unconditional bracket above uses only the established Baker–Harman–Pintz exponent. A newer claimed 0.52 gives a conditional-on-that-input 0.3461734835 lower constant, but is not needed.

The maximal-order growth scale is exponentially greater than the earlier logarithmic prime chain. This is a maximal-envelope theorem, not a claim that h(n) has the same growth for every practical integer.

**Theorem B (uniform lower and typical-numerator strengthening).** Put u=loglog n. For every practical integer n→∞, the mean of \ell_{D(n)}(R) for uniform R=1,...,n, hence h(n), is at least
$$u\log u-u-o(u).$$
The same holds for unitary-practical n with U(n). This improves the leading lower-bound coefficient of Campbell's prior 1/128 to 1, a factor 128, with an explicit second-order term and average-strength statement. More generally, for any fixed ε>0 and every sufficiently large n, the fraction of ALL R=1,...,n even representable using at most u log u−(1+ε)u distinct ordinary divisors (therefore also unitary ones) is at most
$$\exp\!\left(-\frac{\epsilon}{4\log u}e^{\sqrt u}\right).$$
For any fixed 0<ε,β<1, the fraction representable with at most (1−ε)u log u terms is at most exp(−c_ε(log n)^β), for sufficiently large n depending on ε,β. Thus the bound is not dependent on n being practical if the statement is interpreted as a bound on the fraction of representable numerators. The exact optimum lower asymptotic and intermediate growth spectrum are not determined here.

**Theorem C (effective upper bounds, extremal localization and exact prime extensions).** Explicit mixed-radix bounds are stated in Section 2. Any sequence approaching the upper constant log2/2 must contain a prime p=n^{1/2+o(1)} of exponent one (unitary variant: a prime-power block b=n^{1/2+o(1)}), and a divisor-rich prefix Q=n^{1/2+o(1)}; remaining factor n/(pQ) or n/(bQ) is n^{o(1)}. The core has (1/2+o(1))log n/loglog n prime factors essentially all of exponent one and nearly all on the scale log p∼loglog n. Exact minimum representation recursion applies throughout each prime extension. In particular if p is a fresh prime with p=σ(N)+1 for ordinary practical N>1, then h(Np)=τ(N)+h(N); analogously with unitary σ*,τ*.

## 1. Complete-prefix criteria (classical, included for notation)

A finite increasing sequence of positive integers with first entry 1 covers all integers from zero to its total sum iff each new entry is at most one plus the sum of its predecessors. Sufficiency follows by overlapping integer intervals; necessity by the first uncovered integer before a gap. Greedy selecting each number at most once, in descending order, is valid for such a complete prefix: if target t≤sum previous it may skip the largest when larger than t; otherwise subtracting the largest if it is ≤t leaves a target at most the preceding sum because t is at most total. Thus the full set need not be 2-dense.

For ordinary n=prod_i p_i^{a_i}, primes sorted increasingly, let P_i=prod_{j≤i}p_j^{a_j}, S_i=σ(P_i), with P0=S0=1. The Stewart–Sierpiński criterion is p_i≤S_{i−1}+1 for all i. Indeed if it fails, S_{i−1}+1<n is unrepresentable. If holds, the divisors of each prefix cover the full interval [0,S_i]: when adding p^a, use blocks p^e D(P_{i−1}), e=0,...,a. Since old sum S≥p−1, the combined earlier blocks' sum is S(1+p+...+p^{e−1})≥p^e−1; multiplying old representations and inducting gives complete union. In particular p1=2 for n>1.

For unitary n sort the prime-power blocks b_i=p_i^{a_i} increasingly (not necessarily prime order). Prefix P_i=prod_{j≤i}b_j has unitary divisor sum S_i^*=prod_{j≤i}(1+b_j). The exact analogous criterion b_i≤S_{i−1}^*+1 follows by the same first-gap argument and disjoint union U(P_i)=U(P_{i−1})∪b_i U(P_{i−1}). It gives coverage up to S_i^*. This criterion was already known (OEIS A286652 and Jung's follow-up). These arguments are included only to support the new representation-length bounds.

## 2. Constructive upper bounds and localization

For a practical ordinary n, define T(x)=max_{1≤d≤x}τ(d) and B(n)=max_{p|n} min(p,n/p), n>1. At stage i with radix p_i, choose j(i) the least j∈[0,i−1] for which S_j≥p_i−1, possible by the criterion. Each digit 0≤r<p_i can be represented using at most τ(P_j) distinct divisors of P_j. For any R≤P_i write R=p_i Q+r; represent r by such divisors (not divisible by p_i), and Q by divisors of P_i/p_i multiplied by p_i, hence disjoint. Iterating a_i times and across primes gives, for R<n,
$$h(n)\le \sum_i a_i\tau(P_{j(i)})$$
(the endpoint n uses one divisor, below this sum). If j≥1 then minimality gives P_{j−1}≤S_{j−1}<p_i−1, and p_i P_{j−1}≤n. Thus P_{j−1}<min(p_i,n/p_i)≤√n, and τ(P_j)=(a_j+1)τ(P_{j−1}). Handling j=0 separately using one, we obtain the explicit global estimate
$$h(n)\le\Omega(n)(1+\log_2 n)\,T(B(n))\le
\Omega(n)(1+\log_2 n)\,T(\sqrt n).$$
For the unitary case use radix b_i once, represent remainder from minimal prefix j with S_j^*≥b_i−1. Define T_U(x)=max_{d≤x}2^{\omega(d)}, B_U(n)=max_i min(b_i,n/b_i). Since P_{j−1}≤S_{j−1}^*<b_i−1, the same proof gives
$$h_U(n)\le\sum_i 2^{\omega(P_{j(i)})}\le
2\omega(n)T_U(B_U(n))\le2\omega(n)T_U(\sqrt n).$$
These algorithms respect distinctness across digit layers because earlier prime factors are disjoint from the radix. The ordinary algorithm uses consecutive powers of the radix; each layer has a different exact p_i-adic valuation. They are constructive given factorization and an ordinary finite subset-sum procedure for the small prefixes; they are not claimed polynomial in bit complexity.

Wigert's elementary maximal-order upper bound says log T(x)≤(log2+o(1)) log x/loglog x; for completeness, put L=log x and y=L/(log L)^3. The factors with primes ≤y contribute to log τ at most y log(1+L/log2)=o(L/log L). Those above y have total multiplicity ≤L/log y and contribute at most log2 times that, since a+1≤2^a. The same bound holds for T_U≤T. Inserting x=√X in the explicit integer bounds above proves the upper half of Theorem A, uniformly throughout n≤X, since logarithms of the polynomial factors in log n are negligible. This shows why the naive τ(n) upper bound, with twice the exponential constant, can be replaced by that for a square-root-sized prefix.

**Extremal localization.** Suppose n→∞ along a sequence with (log h(n))loglog n/log n tending to log2/2. The sum bound before taking T and the polynomial factors imply existence of a genuine prefix Q=P_{j−1} with log τ(Q)≥(log2/2−o(1)) log n/loglog n. (A j=0 term cannot drive this growth.) Since Q<min(p_i,n/p_i), Wigert's upper bound forces log Q/log n→1/2: any fixed smaller limiting fraction contradicts the displayed lower. Therefore log p_i/log n→1/2 as well, and n/(p_iQ)=n^{o(1)}. The large p_i has exponent one because Q has no factor p_i, and another p_i would give a remaining factor of size n^{1/2+o(1)}. If the normalized lower along a sequence is any c>0 instead, the same argument gives log Q/log n≥c/log2−o(1) and log p_i/log n between c/log2−o(1) and 1−c/log2+o(1). For the unitary version replace p_i by b_i and τ(Q) by 2^ω(Q); no exponent-one assertion about b_i itself is needed.

For the core structure in the ordinary exact-limit case, write L=log n,u=log L and y=L/u³. Small primes ≤y contribute only o(L/u) to log τ(Q) as above. Primes >y have total multiplicity A≤log Q/log y=(1/2+o(1))L/u, and log τ(Q)≥(log2/2−o(1))L/u implies A=(1/2+o(1))L/u. The loss ∑_{p>y}(a_p log2−log(a_p+1)) is o(L/u). Since for a≥2 this loss is at least a(log2−(log3)/2)>0, the total multiplicities of repeated large-prime factors are o(L/u). Also log Q−A log y=o(L), so for each fixed δ>0 the multiplicity of primes >L^{1+δ} is o(L/u); factors with primes <L^{1−δ} lie below y for sufficiently large n, contribute at most o(L/u) distinct primes and have total logarithmic mass o(L) because large multiplicities already use the logarithmic budget. Hence almost all of the (1/2+o(1))L/u distinct prime factors are singly occurring and have log p within (1±δ)u. The unitary case directly uses near-maximal ω(Q), and the same cost argument forces almost all core blocks to have exponent one and near this prime scale. This is a search-space reduction for near-extremal maximal-length examples.

## 3. Near-sharp lower envelope and its dependence on prime gaps

Let P_y=prod_{p≤y}p and S_y=σ(P_y)=σ*(P_y)=prod_{p≤y}(1+p). Every such primorial is (unitary-)practical: Bertrand's postulate gives the next prime below twice its predecessor, which is at most the prefix size once it has at least two primes; the initial 2,3 cases are direct. We use the prime number theorem log P_y∼y, π(y)∼y/log y. Since S_y/P_y=prod(1+1/p)≤2^{π(y)}, log S_y/log P_y→1.

Suppose a prime gap exponent θ∈[1/2,1) is available, i.e. every sufficiently large x has a prime in [x−x^{θ+o(1)},x]. Choose p≤S_y+1 in that interval for x=S_y+1 so p>y, then n=P_y p is squarefree and unitary-practical. Let g=S_y+1−p. The integer p−1 uses only divisors from P_y (the p-multiple divisors are ≥p), and any representation omits a subset of total g from the complete old set of divisors. Every old divisor larger than g must therefore be included. This is an exact integer obstruction, not a probabilistic argument.

Fix a small ε>0 with θ+ε<1, and then choose δ>0 so (1−δ)(θ+ε)>θ. All products of exactly ceil((θ+ε)π(y)) primes drawn from primes in [y^{1−δ},y] have logarithm at least (1−δ)(θ+ε)π(y)log y+o(y)>θ log P_y+o(log P_y), and hence are larger than g. There are π(y)−o(π(y)) available primes, by the prime number theorem. Stirling's formula therefore gives
$$\log h(n)=\log h_U(n)\ge (H_{\rm bin}(\theta+\epsilon)+o(1))\pi(y).$$
More precisely this inequality follows from the number of distinct such forced divisors; no equality of the complexities to this count is asserted. Since log n=(2+o(1))log P_y and loglog n=(1+o(1))log y, the normalized lower exponent is at least H_bin(θ+ε)/2, and letting ε↓0 gives H_bin(θ)/2.

This yields a lower for EVERY large envelope bound X, not just a subsequence limsup. Index primorials by r, choose largest r for which P_r(S_r+1)≤X. Successive products P_r(S_r+1) increase by a factor at most (p_{r+1}+1)^2; by PNT its logarithm is O(loglog X)=o(log X). Thus log n∼log X for the constructed n≤X. The established unconditional prime gap theorem used here is Baker–Harman–Pintz, Proc. LMS 83 (2001), 532–562, doi:10.1112/plms/83.3.532, Theorem1, exponent 0.525. A half-power gap with o(1) exponent gives H_bin(1/2)=log2 and matches the upper. The conditional implication under RH uses its classical prime gap O(sqrt x log x); the proof does not assume RH is settled. A 0.52 bound is reported in Runbo Li arXiv:2308.04458 and subsequent aiXiv:2612.07511, but we do not independently validate those more recent proofs, so their improvement is explicitly contingent.

## 4. Exact prime-extension formulas and large finite witnesses

Let N>1 be ordinary or unitary-practical, A its corresponding divisor set, S=sum A, τ_A=|A|. Let p be a fresh prime larger than every previous prime (and every unitary block if using that criterion) with p≤S+1. In both cases the divisor set of Np is disjoint union A∪p A. Write m=q p+r with 0≤r<p and 0≤m≤Np. Every representation determines the subtotal from A as r+j p and the p-scaled subtotal quotient q−j, so the exact formula is
$$\ell_{A\cup pA}(m)=\min_{j\ge0,\ r+jp\le S,\ j\le q}
\big(\ell_A(r+jp)+\ell_A(q-j)\big).$$
The minimum uses only feasible subtotals; conversely any such separate representations combine disjointly. It immediately gives h_A(Np)≤h_A(N)+τ_A (take j=0 with r≤p−1≤S, q≤N). If 2p−1>S, take m=qp+(p−1) with q<N attaining h_A(N) (there is one since \ell_A(1)=\ell_A(N)=1 and N>1). Only j=0 is possible, giving
$$h_A(N)+\ell_A(p-1)\le h_A(Np)\le h_A(N)+\tau_A.$$
Complementing a subset of A gives exact
$$\ell_A(p-1)=\tau_A-\max\{|T|:\ T\subseteq A,\ \sum T=S+1-p\}.$$
Every omitted set has size at most floor((sqrt(8g+1)−1)/2) with g=S+1−p, since its elements are distinct positive integers. In particular when p=S+1, the two bounds coincide and h_A(Np)=h_A(N)+τ_A. More generally for small gap the complexity of the extension is pinned to a short integer interval. These exact finite formulas are independently tested by constructing all divisor subset minimum counts and comparing the recursion at every target in 2,307 small prime extensions.

Large witnesses: 72 distinct squarefree practical prefixes constructed; choose certified prime p≤S+1 and use the exact small-omission DP, with independent recursive Pratt certificates of primality. For example N=771882918568531770, p=3381843877429248001, Np=2610387522253207971056060333777491770, gap=0, τ(N)=32768. Thus h=h_U at Np is exactly 32768+h(N), in particular at least 32769. Two other r=15 prefixes have comparably large certificates. The table records exact old-divisor witness length for p−1, and the full h is not numerically evaluated for such enormous n. Certifying primality is elementary finite arithmetic: complete factorization of p−1, recursive primality of each factor q, and a witness a_q with a_q^(p-1)=1 mod p and gcd(a_q^((p-1)/q)−1,p)=1. For any prime divisor of p these identities force the multiplicative group order divisible by p−1, so the divisor is at least p, proving primality. Miller–Rabin is used only to find candidates and factor components; the final Pratt certificates check them independently.


## 5. A universal average-case lower bound and thin lower tails

All logarithms natural. For every practical or unitary-practical n, write L=log n, u=log L and let M be uniform on 1,...,n. Let ell(M) be its minimum representation length in the relevant divisor set. Then as n tends to infinity,
$$\mathbb E\ell(M)\ge u\log u-u-o(u).$$
In particular h(n), respectively h_U(n), obey this lower bound. Even without practicality, for any n the fraction of numerators representable by at most u log u − (1+ε)u distinct ordinary divisors is at most
$$\exp(-\varepsilon e^{\sqrt u}/(4\log u))$$
for all sufficiently large n for each fixed ε>0. For the smaller threshold (1−ε)u log u, this fraction is at most exp(−c_ε L^β) for every fixed β∈(0,1), sufficiently large n (threshold may be rounded down). Unitary divisors being a subset of ordinary ones, the latter bounds apply also to unitary representations.

### 5.1 Uniform divisor-count profile
Let D_n(e^t) count divisors of n not exceeding e^t. Put t=e^{u−v}, w=log t=u−v, y=t/w^3, and restrict 0≤v≤u−√u. For sufficiently large u, the choices of powers of primes p≤y in a divisor contribute log-count at most y log(1+t/log2)≤2t/w². Multiplicity-label the prime factors of n greater than y. The number of labels is ≤floor(L/log y); any divisor ≤e^t uses ≤floor(t/log y) labels. Each choice injects into subsets by taking the first labels of each prime. The elementary binomial-generating-function bound sum_{j≤K} binom(M,j)≤(eM/K)^K for 1≤K≤M follows by evaluating (1+x)^M at x=K/M. If the actual number of labels is smaller than K, replace it by floor(L/log y), which is ≥K. The logarithmic upper bound K(1+log(M/K)) is increasing in each argument for K≤M, so using M*=L/log y and K*=t/log y gives t(1+v)/log y. Since log y=w−3log w≥w−3log u, and 2/w²≤(2/√u)/(w−3log u) in the given range, we obtain
$$t^{-1}\log D_n(e^t)\le b(v):=\frac{1+v+2/\sqrt u}{u-v-3\log u}.$$

### 5.2 Entropy at many scales
This argument applies to any distribution over representable numerators in 1,...,n. Choose a representation for each numerator; the reciprocals a=n/d of its chosen distinct divisors are distinct positive integer divisors of n. Let μ be expected representation length, and Δ=L−H(M)≥0, with entropy in nats. For δ=1/u set v_j=jδ, t_j=L exp(−v_j), j=0,...,J=floor((u−√u)/δ). The bin C_i is the chosen set of a in (exp(t_{i+1}),exp(t_i)] for i<J, and C_J the chosen a≤exp(t_J). Put r_i=E|C_i|, so sum r_i=μ. For each j, write the integer numerator M=S_j+R_j, where S_j is the sum of n/a over chosen a≤exp(t_j); R_j≥0 has mean at most μ n exp(−t_j). A nonnegative integer-valued random variable of mean x has entropy at most 1+log(1+x), by comparing its law with the geometric law of the same mean (entropy is maximized by that geometric distribution). Therefore H(R_j)≤1+log(1+μ)+L−t_j. Conditioned on |C_i|=k, there are at most D_n(exp(t_i))^k possible bin contents. Thus H(C_i)≤1+log(1+μ)+r_i log D_n(exp(t_i)). Combining H(M)≤H(S_j)+H(R_j) and H(S_j)≤sum_{i≥j} H(C_i) gives
$$\sum_{i\ge j}r_i\log D_n(e^{t_i})\ge t_j-A,\qquad A=\Delta+(J+2)(1+\log(1+\mu)).$$
Use (5.1) and divide by t_j:
$$\sum_{i\ge j}r_i b(v_i)e^{v_j-v_i}\ge 1-A/t_j.$$

### 5.3 Positive dual weights
Define w_0=1/b(v_0) and w_j=1/b(v_j)−e^{−δ}/b(v_{j−1}) for j≥1. All w_j are positive for large u. Indeed the derivative of log b is 1/(1+v+2/√u)+1/(u−v−3log u); it is convex on this range and its two endpoint values are <1 for sufficiently large u. Thus log b increases by <δ on each interval. Telescoping gives sum_{j≤i}w_j e^{v_j−v_i}=1/b(v_i). Multiply the preceding inequalities by w_j and sum to obtain
$$\mu\ge W(1-A/t_J),\quad W=\sum_jw_j=\frac1{b(v_J)}+(1-e^{-\delta})\sum_{j<J}\frac1{b(v_j)}.$$
The decreasing function 1/b has exact integral, with a=1+2/√u, B=u−3log u and V=v_J,
$$\int_0^V\frac{B-v}{a+v}\,dv=(a+B)\log((a+V)/a)-V=u\log u-u+o(u).$$
The left Riemann sum with step δ differs by at most δ(1/b(0)−1/b(V))=O(1), while (1−e^{−δ})/δ=1−O(δ); the resulting error is O(log u). Also 1/b(V)=O(1). Hence W=u log u−u+o(u).
For a uniform M over all n numerators, Δ=0. If μ≥u³ the result is automatic; otherwise A=O(u² log u), t_J≥e^{√u}, so WA/t_J=o(u). This proves the mean lower bound with the explicit −u second-order term.

For the lower tail, let M be uniform on the set of qualifying numerators, if nonempty, so Δ=log(n/size). Its μ≤u log u−(1+ε)u and W−μ≥εu/2 eventually. Thus A≥t_J(W−μ)/W≥ε t_J/(3log u) eventually, and subtracting O(u²log u) yields Δ≥ε e^{√u}/(4log u). If instead μ≤(1−ε)u log u, choose the same grid with J=floor((1−β)u/δ); the estimate (5.1) remains valid. The integral is now u log u+O_β(u), and t_J≥L^β. Consequently (W−μ)/W≥ε/2 for large u and Δ≥c_ε L^β, for example c_ε=ε/4. Exponentiating the negative entropy deficit proves both assertions.

These are general analytical results, not fitted to the finite trials. The finite dual checker tests the discrete positive-certificate telescoping identity using rational geometric ratios and compares the associated representation bins against literal sum/fibre counts; the analytic logarithmic estimates are proved above rather than tested by floating-point numerics.

## References and scope

- [Campbell, arXiv:2612.01830v1](https://arxiv.org/html/2612.01830v1), proves the ordinary divergence question with coefficient 1/128 and asks the analogous unitary question in §4. The ordinary divergence is credited, not claimed anew.
- [Jung, Unitary divisor coverage and logarithmic representation lengths along a prime chain](https://www.transoperability.com/research/147/), [DOI](https://doi.org/10.5281/zenodo.24981568), public abstract: known ordered prime-power criterion and logarithmic lower construction; full PDF could not be retrieved during this check. No claim of priority over inaccessible material.
- [Kominers, Hexagon 2612.05754v1](https://hexagonmath.org/pdf/2612.05754v1), primorial-window upper result, distinct from maximal order across all practical integers.
- [Proof Foundry practical-number notes](https://az9713.github.io/proof-foundry/), earlier counting and mixed-radix approaches. [Baker–Harman–Pintz](https://doi.org/10.1112/plms/83.3.532), prime gap theorem used unconditionally here. Stewart–Sierpiński and Wigert are classical inputs.
- [Recent Erdős #18 research overview](https://erdosproblemaday.com/day/18-factorial-divisor-sums-exact-order-log-squared) reports prior solutions of the ordinary existence and factorial questions; these are distinct from global maximal envelopes and are not claimed here. [Van Doorn's related practical-number construction](https://erdosproblems.ai/wiki/library/divisors/doorn_2026_practical_numbers_egyptian_fractions) likewise concerns efficient examples rather than the worst-order scale.

The numerical bracket is unconditionally proved using the .525 exponent; the exact limit under square-root prime gaps is conditional. Searches by source ID, title, authors, exact growth scale and GitHub/Zenodo/Hexagon located the foregoing nearby results but not the same maximal-envelope asymptotic. Priority remains provisional. 

Run the standalone Node.js census, chain, recurrence and dual checkers; the independent primality/omission replay uses `node -e 'console.log(require("./verify-independent.js")(require("./results.json").chain0300))'`. See code for exact finite bounds. Tests are separate from proofs of the asymptotic statements.
