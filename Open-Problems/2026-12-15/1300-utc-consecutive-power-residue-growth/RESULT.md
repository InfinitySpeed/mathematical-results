# Uniform superexponential delay in Erdős #436

**Theorem.** Write L_k = log(k) log log(k) / log log log(k). For any fixed 0<c<1 and all sufficiently large odd k, put B=floor(c L_k). Infinitely many primes P≡1 (mod k) have no three nonzero k-th power residues in arithmetic progression with odd common difference d<B and largest term <2 B^(k−1). In particular
```
liminf_{k→∞, k odd} Lambda(k,3)^(1/k) / L_k >= 1.
```
The theorem gives a lower bound as the exponent grows; it does not determine finiteness for any fixed odd exponent ≥5 and does not improve the cited individual quintic or septic records.

## Proof

**1. One assignment for all the differences.** For integer B≥3 define
```
F_B(n) = v₂(n) + sum_{q prime, q≥B} v_q(n).
```
Work first modulo k in these integer labels. Suppose n,n+d,n+2d have label zero, where d is positive odd, less than B, and n+2d < 2 B^(k−1). If n is even, precisely one of the endpoints has 2-adic valuation one: 2d is 2 modulo 4. A number m of valuation one with F_B(m)≡0 (mod k) has at least k−1 prime factors ≥B counted with multiplicity, so m≥2 B^(k−1). This contradicts the cutoff.

If n is odd, both endpoints are odd. An odd integer of label zero is either composed solely of primes <B or is at least B^k, which exceeds the cutoff. Thus both endpoints are composed solely of primes <B. These conditions give an exact characterization of the surviving label-zero triples below the cutoff: odd starts with B-smooth-in-the-strict-sense endpoints and a middle term with F_B(n+d) divisible by k.

**2. Bound all surviving middles at once.** Let S be all primes <B, t=|S|, and Q=max S. Since d<B, u=(n+2d)/(2d) and v=−n/(2d) are rational S-units with u+v=1. By [Győry–Yu, Acta Arithmetica 123 (2006), Theorem 2 and Remark 3](https://doi.org/10.4064/aa123-1-2), their logarithmic heights are bounded by
```
H_B = 2^(10t+23) t^4 B product_{q∈S} log(q).
```
Here t^4≥t^3.5, Q<B, and the denominator log* Q≥1 in their rational specialization, so this is a safe upper bound. The reduced numerator of u is at most exp(H_B); its cancellation factor is at most 2d. Hence log(n+d) ≤ H_B+log(2B). Because every counted prime is at least two and the middle is even,
```
1 ≤ F_B(n+d) ≤ (H_B+log(2B))/log(2).
```
So every odd d<B is excluded simultaneously whenever k exceeds this upper bound. Qualitative S-unit finiteness alone gives the consequent lower growth faster than any fixed exponential, by fixing B and then increasing k. For d=1 and B=5, the only odd endpoints composed from primes <5 at distance 2 are 1 and 3, since 3^a divides both only if a=0. Their middle has label 1. This gives the elementary bound Lambda(k,3) ≥ 2·5^(k−1)−2 for every odd k≥3, with no height estimate.

**3. Invert the effective bound.** The prime number theorem gives t=(1+o(1))B/log B. Thus
```
log H_B ≤ log B + (10t+23)log 2 + 4log t + t log log B
        ≤ (1+o(1)) B log log B / log B.
```
For B=floor(c L_k), the right side is (c+o(1))log k, so H_B+log(2B)=o(k). The previous parts rule out every indicated progression for this one assignment. For d=1 the first start is at least 2 B^(k−1)−2; its k-th root divided by L_k has liminf at least c. This works for every fixed c<1. The factor 1 here is a proved lower coefficient, not an optimality claim.

**4. Realize the labels at infinitely many primes.** This is the classical Kummer–Chebotarev argument (cf. [Graham](https://www.cs.umd.edu/~gasarch/TOPICS/res/resgraham.pdf), p. 2, and the [recent fixed-exponent work](https://proofxiv.org/papers/fbf3f1ac-0e30-4bd2-92a7-fa5834c50928), Lemma 2.2). For clarity, odd composite k also works. In K=Q(ζ_k), if a positive rational product of finitely many distinct rational primes to integer powers is a k-th power, its positive real k-th root lies in K (multiply any root by a k-th root of unity). It belongs to the real subfield of K, a Galois, totally real extension of Q. All its conjugates satisfy the same equation, whose positive rational right side and odd exponent give exactly one real root. The root is rational. Valuations then show that every prime exponent in the product is divisible by k.

Consequently those rational primes generate a copy of (Z/kZ)^s in K*/K*^k, with s their number. Kummer duality gives an automorphism of the extension adjoining their k-th roots with exactly the specified labels on those roots. Take the primes in this finite generating set up to the desired cutoff (rounding up). The extension is Galois over Q; Chebotarev gives infinitely many rational primes with the indicated conjugacy class, all splitting in K. Choosing a prime above each rational prime with that exact Frobenius gives the selected prime labels as k-th power character values. For rational primes larger than the cutoff, zero label is equivalent to being a nonzero k-th power residue, by cyclicity of the multiplicative group and reduction of the Frobenius equation. No claim is made for even k by this argument.

## Scope and limitation

This answers part of the growth question on the lower side. There is no upper-in-k estimate here and no proof that an odd exponent has a finite limiting delay. Also, taking B infinite for a fixed k fails: F reduces to v₂, and the first label-zero triple starts exactly at 2^k−1. Even differences are not covered. The included replay checks independent literal integer labels and the parity reductions at finite cutoffs; the asymptotic statement rests on the written proof and its cited theorems, not on extrapolation from that replay. No worldwide priority claim is made.
