# A forbidden interval below p/2

For p≥3701 prime in one of the six classes 1, 121, 169, 289, 361, 529 modulo 840, let x be the smallest denominator of any solution. Put h=p−2x. Then

    22(p+1) ≤ 23(h+1)².

This restricts possible solutions; it does not ensure existence. The equality example is p=3655849, (x,y,z)=(1826990,1828860,76850084401068), h=1869. The parametrizations used below are classical ([Elsholtz–Tao, §2](https://arxiv.org/abs/1107.1010)).

In Type II, the standard coprime divisor criterion gives c=4x−p≤a+b≤ab+1≤x+1, so p≤3h+2, stronger here. In Type I put x=a m v, y=b m v, z=pabv, with 1≤a≤b coprime, e m=a+b, and pe+1=4abv. The congruence e≡3 mod 4 forces b>a, since a=b=1 would make e divide 2. Thus h>0: with Δ=b−a one gets e h=2avΔ−1. Set R=mvΔ and j=R−h. Multiplying the last equality by m gives 2aj=m+hΔ, so j≥1 and

    x = R(m/Δ+h)/(2j).

As 2a+Δ≤3(2avΔ−1), we have m≤3h. If R>2h, then x<4h and p<9h. Otherwise 1≤j≤h and m/Δ≤R, so x≤h²/j+3h/2+j/2. This expression decreases on 1≤j≤h. Either case excludes h<43 under p≥3701. In the case j≥2 and R≤2h the bound at j=2 is at most (h+1)(23h+1)/44 for h≥43; the R>2h bound is stronger still.

For j=1 set B=vΔ². The identities give e=B+1≡3 mod 4 and p+1=(B+1)(h+1)²/B=(B+1)m²v. The candidates B<22 are 2,6,10,14,18. Values 2,6,14 and the factorization B=18 with v=18 yield 3|p+1. The remaining options B=10 with v=10 and B=18 with v=2 give (B+1)v=110 or 38, both 14 modulo 24. They cannot give p+1≡2 modulo 24: m must be coprime to 6 and would have m²≡1 modulo 24. Thus B≥22 and the claim follows.

In the equality example, Δ=1, v=22, m=85, a=977, b=978, e=23. Trial division through isqrt(p) verifies primality and integer cross-multiplication verifies the fraction identity.
