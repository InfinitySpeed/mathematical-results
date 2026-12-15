# Squared-totient witnesses: an extended finite prefix and asymptotic lower bounds

Let W(n) be the set of positive integers m for which n+m divides phi(n)^2+phi(m)^2, and use a(n)=+infinity when W(n) is empty. This convention does not assert existence. The previous all-input certificate of Ashtekar and Kapre reaches n=482,254. The new finite calculation certifies W(n) nonempty through 1,250,000. The only violations of the quadratic bound through 1,250,000 remain the two previously certified exceptions at 33 and 482,254. We also obtain a lower bound for all possible witnesses at almost every input; it is logically independent of the finite calculations.

## 1. Reverse divisor restriction

If n=ap, p is prime, p does not divide a, and m is a witness, multiplicativity gives phi(n)=phi(a)(p−1). Reducing after multiplying by a² shows
```
ap + m | R(a,m),
R(a,m) = a² phi(m)² + phi(a)²(a+m)².
```
Indeed a(p−1) is congruent to −(a+m) modulo ap+m. For fixed a,m the map p to the divisor ap+m is injective, so there are at most tau(R(a,m)) possible primes p (and at most that many integers satisfying the reduced divisibility). We do not infer the original equation from the reduced one when a is not invertible. This is the cofactor identity of Ashtekar–Kapre with the roles of the input and witness reversed; the new step is to bound its total yield after summing over m and a.

## 2. A lower bound near the largest prime factor

Write P=P+(n) for the largest prime factor, and let L=log X/log log X. For every fixed epsilon>0, all but o(X) of the integers n≤X satisfy
```
a(n) > P exp(−(4 log 2 + epsilon) log n / log log n).
```
For all but o(pi(X)) primes p≤X the coefficient 4 log 2 may be replaced by 2 log 2. In particular every witness for almost every prime input p is larger than p^(1−delta) for every fixed positive delta. The following sharper interpolation holds for almost all n:
```
a(n) > P exp(−((log 2)*max(2, 4−4 beta)+epsilon) log n / log log n),
beta = log P / log n.
```

**Uniform divisor upper bound.** For integers at most B the divisor count is at most exp((log 2+o(1))log B/log log B). An elementary proof of the required upper bound splits the primes at log B/(log log B)^3. There are at most that many small primes, each of exponent at most log B/log 2, so they contribute o(log B/log log B) to log tau. Above the split, each exponent e contributes at most e log 2, and the sum of those exponents is at most log B divided by the logarithm of the split. This gives the bound uniformly.

**Dyadic proof.** Work in X/2<n≤X and a prime-factor bin Y≤P<2Y. Write n=aP. Discard n with P² dividing n when P≥exp(c L), for any fixed c>0: there are O(X exp(−c L)) such integers by summing X/p² for all integers p above the cutoff. The theorem is automatic for P<exp(c L) if c is chosen below 2 log 2, because the threshold in question is then below 1. Let b=log Y/log X. The coefficient K=(log 2) max(2,4−4b) differs from its pointwise version, computed with n and P, by O(1/log X). The threshold can be enlarged to 2Y exp(−(K+epsilon/2)L) for all large X. For each of the at most (X/Y) choices of a and the at most 2Y exp(−(K+epsilon/2)L) choices of m, 
```
a m <= 2X,  a² <= X^(2−2b),
R(a,m) <= C X^max(2,4−4b)
```
for an absolute C. The divisor bound is exp((K+o(1))L), uniformly since the exponent of X stays between 2 and 4. Thus there are O(X exp(−epsilon L/3)) exceptional triples (a,m,P) in the bin for sufficiently large X, which also bounds the exceptional n. There are O(log X) bins. Summing dyadically proves the stated density-one result. The same proof in a prime input bin uses only a=1; even without the factor P/Y accounting there are O(X exp(−epsilon L/3)) exceptional primes. Summing over dyadic input bins (or first discarding p≤sqrt X) is o(X/log X), and Chebyshev's bound suffices to compare with pi(X).

**Consequence for integers.** For fixed 0<alpha<1, the lower density of n with no witness at or below n^alpha is at least 1−rho(1/alpha), where rho is the classical Dickman function. Take P>n^(alpha+delta), apply the asymptotic bound, and then let delta decrease to zero; Dickman's theorem gives the density of this largest-prime-factor event. In particular for alpha=1/2 at least log(2), about 69.3%, have no witness at or below sqrt(n) in lower density. This last number also follows directly by summing floor(X/p) over p>X^(1/2+delta): no integer up to X has two such prime divisors, and the prime reciprocal sum tends to log(1/(1/2+delta)); let delta decrease to zero. The exception definition permits a(n)=+infinity, so neither version proves existence.

Classical reference: K. Dickman, *On the frequency of numbers containing prime factors of a certain relative magnitude*, Arkiv för matematik, astronomi och fysik 22A (1930), no. 10. The uniform divisor upper bound is proved above rather than assumed.

For any fixed positive even exponent e the same calculation with phi(n)^e+phi(m)^e gives the divisor restriction with the powers e in place of squares. In the exponent of the near-largest-prime-factor lower bound, replace (log 2) max(2,4−4 beta) by (log 2) max(e,2e−2e beta). This follows because the size bound on the positive reduced norm now has exponent max(e,2e−2e beta); no analogy between odd and even exponents is being assumed.

## 3. Exact simultaneous rescaling criterion

Fix any witnessed pair (n,m), and fix a finite set S of primes to be allowed in a multiplier k whose prime support is exactly S. Define
```
U_n = product of primes in S not dividing n,
U_m = product of primes in S not dividing m,
D = lcm(U_n,U_m),
B_n = D phi(n) product_{p in S, p not dividing n}(1−1/p)
B_m = D phi(m) product_{p in S, p not dividing m}(1−1/p).
```
Both B values are integers independent of the exponents in k. The scaled pair is witnessed **if and only if**
```
D² (n+m) divides k (B_n²+B_m²).
```
This follows by substituting phi(kn)=k B_n/D and phi(km)=k B_m/D, dividing by the positive k and multiplying by D². In particular the entire exponent region on a fixed support is explicit: the deficit at every prime outside S must be zero, and each p in S needs exponent at least the maximum of one and its valuation deficit. This test remains valid when primes in S divide just one original input; naïvely canceling a shared Euler factor in that case is incorrect.

If the support of k meets the original input supports only at primes dividing both, the two ratios coincide. Put K=(phi(n)^2+phi(m)^2)/(n+m). The exact condition becomes k divides K times the square of the common integer scaling factor of the totient. Every such square multiplier works, since the valuation of that scaling factor at p is at least v_p(k)−1, which suffices for each exponent at least two. This constructs infinite witnessed families from any individual known pair. It does not cover arbitrary positive n.

## 4. Every prescribed smoothness class admits a complete finite decision

For a fixed radical R and rad(m)=R, we have R phi(m)=m phi(R). Hence every witness with this radical satisfies
```
n+m | C_R(n),
C_R(n)=R² phi(n)² + n² phi(R)².
```
This follows by multiplying the original numerator by R² and reducing m≡−n. Conversely the divisor condition is sufficient when gcd(R,n)=1, and in all cases a direct division in the original equation verifies the remaining candidates. To decide all m with prime factors in a fixed finite set S, enumerate the radicals R supported on S (including R=1), factor C_R(n), and visit each divisor d, checking that m=d−n is positive with exact radical R. This is a finite decision **at every size of m** without choosing a magnitude cutoff. It also proves that any infinite set of witnesses for a fixed input must have unbounded largest prime factor.

For the known quadratic exceptions n=33 and n=482,254, this exact algorithm rules out any witness with all prime factors at most 47 and 37 respectively. At n=33 the 32,768 radical norms give 53,562,980 divisors with multiplicity across radicals, 89 support-compatible candidate divisors, and no witnesses. At n=482,254 the 4,096 radical norms give 1,528,624 divisors across radicals and not even one support-compatible candidate. Factorizations are used only after exact product verification and deterministic prime checks (Miller–Rabin in the certified 64-bit range, complete Lucas/Pocklington factor recursion above that range). Distinct scope: the earlier paper decides a bounded magnitude interval with smooth and large-factor cases; the conclusion here concerns all magnitudes for the stated fixed prime alphabet.

## 5. Finite prefix and reproducibility

The new interval is 482,255–1,250,000, inclusive: 767,746 consecutive inputs. A straightforward sieve found 751,292 witnesses no larger than 2,000,000. The remaining 16,454 are in the sparse certificate; an independent factor-based check verifies them all. The largest chosen witness in the extension is 1,561,626,372,158, and all chosen witnesses obey m≤n². Consequently, combined with the published earlier prefix and its exact two exceptions, there is no third violation of Sun's quadratic inequality through 1,250,000. This is a 2.59-fold extension of the last certified contiguous input endpoint (1,250,000 versus 482,254). It says nothing about whether the original bound has additional exceptions beyond the new endpoint.

One especially stubborn prime input has a much smaller exact answer than the first witness found in the unbounded cofactor scan:
```
a(986339) = 80,986,193 = 41 · 431 · 4583,
phi(986339)=986338, phi(80986193)=78810400,
(phi(986339)^2+phi(80986193)^2)/(986339+80986193)=75,782,117.
```
A segmented totient sieve tests every smaller positive integer before hitting this witness; a separate nondecreasing-prime factor tree tests all 80,986,193 possible values and finds precisely one. The two search orders and totient calculations are independent; both are included. Another late input, 1,029,983, has the explicit bounded witness 28,487,122,670. We do not claim its minimality.

SHA-256 of the sparse certificate after Base64 decoding and gzip decompression:
`5a13c3adb88965fabbc6db943d5add570a0ac2d54a37f05384ae4dccac289c8f`. The Base64 source bytes hash to
`1e9e4e6be3034906263498d220b59ea59eb00833cbef92314fa5acfe2171e5e7`.

Supplementary exact checks compare the reduced divisor condition against direct arithmetic at 77,100 triples (847 actual witnesses); the implication cannot be reversed without its missing factor, for example a=2,p=3,m=34. The fixed-support lift was replayed on 426 witnessed pairs and 80 factors (34,080 cases). The unrestricted-magnitude smooth divisor algorithm matches a literal low-range sieve on 50 inputs and 338 four-prime-smooth candidates per input (178 hits).

The direct sieve stops at 2,000,000 for the discovery of small witnesses. For uncovered inputs the cofactor shape m=tq, q prime not dividing t, supplies candidates via Ashtekar–Kapre's reduced norm identity, stripping factors dividing t/g and trying its divisors. Only positive original-needs checks are used; the sparse certificate records these explicit witnesses. The independent replay uses a different, linear least-prime-factor totient sieve and a trial factorization engine for the sparse witnesses. Final checks use integer arithmetic on the original modulus. This is a finite existence prefix, not a determination of least witness values. Where a bounded witness has been verified, it supplies the upper bound but not equality.

## 6. Prior work and scope

[OEIS A248035](https://oeis.org/A248035) states Sun's question. [Ashtekar–Kapre v1, Theorem 1](https://hexagonmath.org/pdf/2612.02248v1) proved the exact first two exceptions to the proposed quadratic upper bound and the old contiguous existence prefix. Their pinned code already uses the forward cofactor identity and separate bounded witness scans. The reverse double counting and asymptotic statements above use their identity, not a claim that the identity is new. Except for the separately certified 986,339, we do not claim new minimum values, a new exception to the quadratic bound, or a full resolution of existence.
