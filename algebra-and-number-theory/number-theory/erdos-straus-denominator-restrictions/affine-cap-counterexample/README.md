# A counterexample to the bounded affine recipe, not to Erdős–Straus

For prime p the previous recipe tries binary shifts c=2^i−1 with 2≤i≤v₂(p−1), plus affine shifts c=(s+ε)/A where ε=±1, s divides Ap+ε, 1≤A≤7, 0<c<p, and c≡3 mod 4. At x=(p+c)/4 the two exact divisor tests are a|x² with a≡−px or −x modulo c; the first residue corresponds to using the p-free factor in the standard Type I product, and the second to Type II. See Benjamin Dahan, arXiv:2608.24035v2, for prior fixed-denominator tests.

The prime p=78,773,209 defeats the bounded recipe: its binary list is {3,7}, and the total union contains exactly 33 different shifts, all failing both exact tests. Searching all six residual prime classes from 1009 found none smaller. At A=8 the affine shift c=31 succeeds, but a smaller shift c=15 already gives:
4/78773209 = 1/19693306 + 1/103526508330115 + 1/100834819113532010.
The affine recipe would only generate c=15 starting at A=65, even though c itself is small. This explains why adding a few more A is not a proof strategy by itself: A does not even control the size of the first useful shift.

## Exact complementary search with no artificial A cutoff

Write p+c=su. The affine recipe is equivalent to s=Ac−ε dividing p+c, since gcd(A,s)=1. Consequently p+εu=c(Au−1). For any integer D≥3 the entire unrestricted affine family can be searched by splitting into:
1. c≤D: enumerate permitted c and check whether p+c has a divisor s>0 with s+ε a positive multiple of c.
2. c>D: enumerate u≤1+floor((p+1)/D). Factor p±u; each candidate c must be a divisor with c≡3 mod4 and 0<c<p. If w=(p+εu)/c, require w+1 to be a positive multiple of u and recover A=(w+1)/u; this reconstructs s and the original recipe.
The bound in the second part follows from u=(p+c)/s≤(p+c)/(c−1)≤1+(p+1)/D. Taking D≈sqrt(p) balances the two outer searches. This is an exact decision for this denominator family only, not a proof that a member succeeds.

Run python3 verify.py for direct, independent trial-division and exact fraction checks at the prime. Run g++ -O3 -std=c++17 search.cc -o search && ./search 1009 78773209 for the separate ordered exact search. Both outputs are included. No claim is made about a universal bound on A or the global conjecture.
