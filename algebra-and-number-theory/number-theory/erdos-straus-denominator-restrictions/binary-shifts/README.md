# Erdős–Straus: exact unrestricted tests on binary shifts
13 December 2026. **Not a proof of the conjecture.**

Let p≡1 (mod 24) be prime and d=v₂(p−1). For i=2,…,d put c=2^i−1 and x=(p+c)/4. At this specified x, 4/p−1/x=c/(px) and gcd(c,px)=1. The Type I and II designations mean exactly one and exactly two denominators divisible by p, respectively. All other p-divisibility patterns are impossible for p≥5: the case with none contradicts reduction modulo p; the case with three would imply 4≤3 after multiplying by p.

Factoring the two-variable equation gives (cy−px)(cz−px)=p²x², with both factors positive. A solution with one p-multiple in y,z exists exactly when some a|x² satisfies 4a≡−1 mod c: take cy−px=x²/a, cz−px=p²a. In the converse direction the p-free factor divides x², and multiplying its residue −px by the complementary divisor in x² gives the claimed condition. For Type II, divide y,z by p and factor (c(y/p)−x)(c(z/p)−x)=x². Its criterion is a|x² with a≡−x mod c. These basic fixed-denominator tests are prior work; see Dahan v2, https://arxiv.org/abs/2608.24035v2, and Elsholtz–Tao, https://arxiv.org/abs/1107.1010.

## Complete quotient criterion
For i≥3, write x=2^b m (m odd). If i<d then b=i−2; if i=d then b≥i−1. Thus 0,…,2b includes a complete run modulo i, which is the order of 2 mod c. In the quotient G=(Z/cZ)^*/<2>, let S be the residues of the divisors of m. The residues of divisors of x² descend to S·S; moreover S·S = [m] S S^(-1), since every divisor has a complementary divisor. Consequently:
* Type I exists iff [-1] belongs to S·S.
* Type II exists iff [-1] belongs to S S^(-1).
These are equivalences, not only sufficient tests: any target in the relevant coset can be reached by choosing the exponent of 2 in a divisor of x². At i=2, x≡1 (mod 3), so the two tests are identical directly, regardless of b.

For i=3,4 the quotient is order two, with [-1] nonidentity (verify the powers of 2 modulo 7 and 15). Both tests hold iff some prime factor of m has nonidentity class. For i=5,6 the quotient is cyclic of order six and [-1] is its order-two element. For 31 this follows from cyclicity and the odd order 5 of <2>. For 63 use the logarithms in bases 2 modulo 9 and 3 modulo 7; log₃(u mod 7)−2log₂(u mod 9) modulo 6 is onto with kernel <2>, and takes −1 to 3.

For these last two shifts the following classification is complete. List the residues in Z/6 of the odd prime factors with multiplicity; ignore zeros. If a 3 occurs, both tests hold. Otherwise, when there are no odd classes neither can work; with an odd class and a nonzero even class both work (one may negate, or use the even class twice). When there are only classes ±1, let n₊, n₋ be their counts. The signed test, Type II, has the full integer interval [−(n₊+n₋), n₊+n₋]; it hits 3 mod 6 iff n₊+n₋≥3. The doubled-exponent test, Type I, has the interval [−2n₋, 2n₊]; it hits 3 iff max(n₊,n₋)≥2. Thus for i≤6, Type II never works alone at one of these shifts. The reverse implication already fails for p=51,361 at c=31. The forward implication fails later: p=306,049 at c=127 has Type II but not Type I at this x.

## Exact census and obstruction
Among all 20,513 primes up to 10^7 in the six leftover classes modulo 840, the binary ladder has neither type for 5,029, Type I only for 34, Type II only for 0, and both (possibly at different c) for 15,450. Thus the unrestricted ladder solves 15,484, versus 15,366 in the previous chain ladder. The smallest failure is p=1129, with x=283 and 284 the only tested denominators, and both exact tests negative. The conjecture holds there, e.g. (308,3388,956263). The unrestricted search really adds witnesses: for p=53,089 both types work at c=31 (x=13,280), even though all chain tests fail on the binary ladder. At terminal c alone the respective counts are 12,675, 200, 17, 7,621.

Run node replay.mjs and python3 verify.py. The independent Python recurrence also checks every witness it uses by exact rational arithmetic. The tests cover all decompositions at the nominated denominators, but not denominators outside the ladder. No priority claim or general closure.
