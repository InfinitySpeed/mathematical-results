# Erdős–Straus: an adaptive finite cover from Ap ± 1

**This is a finite computational result, not a proof of the conjecture.** The factorization tests at a fixed denominator are classical (Benjamin Dahan, https://arxiv.org/abs/2608.24035v2). The union below is a tested choice of denominators, not an improvement to the public verification ceiling.

## Candidate generation and exact test

Let p be prime in one of the six classes 1, 121, 169, 289, 361, 529 modulo 840. For A≥1, ε=±1 and s dividing Ap+ε, try c=(s+ε)/A if c is an integer, 0<c<p and c≡3 mod 4. Set x=(p+c)/4. This generation is equivalent to taking shifts c with a divisor s=Ac−ε of p+c: gcd(s,A)=1, and Ac−ε divides A(p+c) precisely when it divides Ap+ε. One can enumerate candidates by factoring just 2 numbers per A. There is also a binary list c=2^i−1 for i=2,…,v₂(p−1); test it first.

The two exact tests for x are the existence of a divisor a of x² with 4a≡−1 mod c (Type I) or a≡−x mod c (Type II). For Type I, write D=x²/a, y=(D+px)/c, z=(p²a+px)/c. For Type II, y=p(a+x)/c and z=p(x²/a+x)/c. Both yield 4/p=1/x+1/y+1/z. Conversely at such x factor (cy−px)(cz−px)=p²x²; one factor of p-valuation zero forces the other to have valuation two (Type I), otherwise both have valuation one (Type II). Reduction modulo c yields the stated tests. In these candidates gcd(p,xc)=1 and gcd(x,c)=1. No p-divisibility pattern with zero or three p-multiples is possible.

## Exact census

* Up to 10,000,000: 20,513 primes, including 15,484 handled by the binary list and 5,029 handled by the additional affine divisors. Of those 5,029, the counts at the minimum A=1,…,7 are 4986, 19, 11, 8, 3, 1, 1. Independent complementary-divisor and direct reconstruction checks agree on coverage. The latter uses an optional shortcut at candidates with s dividing x, which can alter its search order but not its reported overall coverage.
* Up to 50,000,000: 93,457 primes, 73,205 handled by the binary list, and all 20,252 remaining handled with A≤7. Their counts by minimum A are 20123, 57, 37, 19, 11, 2, 3. The A=7 cases are 67,369; 20,570,449; 47,871,289. The wider run computes exact fraction identities for the witnesses used. Its preselected safety cap A≤16 did not need to be reached.
* Example p=1129, A=1, ε=+1, s=10 yields c=11 and the new smallest denominator x=285 for that witness: (285,29354,8365890). Neither 283 nor 284, the two binary candidates, works.
* For perspective: an exhaustive scan of fixed shifts through 107 also covers the tested residual range. This comparison checks the quality of the candidate rule, not a public record.

Run node replay.mjs, node witnesses.mjs, and node wide.mjs. The JSON files are the outputs. The exact unresolved statement would be to prove that every prime outside the binary cover has an affine witness (or to find a different family that contains all exceptions). The sample cannot supply the needed pointwise lemma.
