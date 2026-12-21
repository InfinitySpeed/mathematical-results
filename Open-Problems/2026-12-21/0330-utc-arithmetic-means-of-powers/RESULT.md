# Density-one avoidance of short arithmetic means of odd powers

21 December 2026, 03:30 UTC occurrence. The [literature gate](https://github.com/InfinitySpeed/mathematical-results/blob/e65ef66d635b3a26a570ad0fbfb21b1965e8307d/Open-Problems/2026-12-21/0330-utc-arithmetic-means-of-powers/README.md) was committed before experiments. The unrestricted density conjecture, [Hisatsuga–Miyazaki–Pohoata–Yang, Conjecture 1.2](https://arxiv.org/html/2612.29376v1#S1.SS2), is **not solved** at k=3 or for general k. The quantitative restriction below excludes every sufficiently short solution, not every solution.

## Theorem
Fix an odd integer e >= 3, positive integer weights a,b and q=2a+b such that q/b is not an e-th power in the rationals. A solution means positive integers to

`a x^e + a y^e + b z^e = q w^e.`

Let W be the diameter, max minus min, of the four roots. For constants C,D>0 and exponents alpha,beta with 0 <= alpha,beta < 1, the number of ordered nondiagonal solutions with X <= w < 2X, W <= C X^beta, and |z-w| <= D X^alpha is

`O_{e,a,b,C,D,eta}( X^{min(alpha,beta)+max(0,2 beta-1)+eta} )`

for every eta>0. If beta<1/2 there are no such solutions for sufficiently large X. For the unweighted equation the small coordinate may be any one of the three left roots.

In particular, for fixed 1/2 <= beta < 2/3 and any eta with 0 < eta < 2-3 beta, there is one set S of natural density one, obtained by removing O(N^{3 beta-1+eta}) centers from [N], with no nondiagonal solution among its elements having W <= C w^beta. This statement even removes all such centers w whether or not the other roots are in S. The argument also covers W <= w^{2/3} exp(-K log w / log log w) for sufficiently large fixed K depending on e,a,b.

### Proof
Set h=q w-a(x+y)-b z and d=z-w. Strict Jensen gives h>0 in any nondiagonal solution. Taylor's formula with a uniform second-derivative bound on the positive interval [w-W,w+W] gives
`e w^{e-1}h <= q e(e-1)(w+W)^{e-2}W^2/2`.
Thus h=O(X^{2 beta-1}). Write s=x+y, L=h+b d, and R=h+q d. From the linear definitions, 2a w=L+a s and 2a z=R+a s. Since e is odd, s divides x^e+y^e. Multiply the original equation by (2a)^e and reduce modulo s, obtaining

`s | q L^e - b R^e.`

The right hand side is nonzero: if L=R=0 then d=h=0, impossible; otherwise a zero gives (R/L)^e=q/b. The integer on the right is bounded by a fixed power of X. For a fixed (h,d), each positive divisor s determines at most one w, then z. The remaining two variables are determined up to interchange: at fixed sum s and with 0<x<=s/2, the function x^e+(s-x)^e is strictly decreasing. A nonzero integer bounded by a fixed power of X has O_eta(X^eta) divisors. Count O(X^{max(0,2 beta-1)}) deficits and O(X^{min(alpha,beta)}) deviations. This gives the claimed solution count. The density-one conclusion follows by summing the counts over dyadic shells and deleting just the center vertices; a shell can count some solutions with other roots beyond its endpoints. For the near-critical width, use the standard elementary divisor bound exp(O_e(log X/log log X)) and the estimate O(W^3/X) on the number of (h,d) for each large shell. It suffices to split prime factors at sqrt(log X): small primes contribute o(log X/log log X) to log tau, and the sum of exponents of larger primes is O_e(log X/log log X). Choose K larger than the fixed implicit constant. No claim is made at the exact exponent 2/3 without the correction.

### Sharper cubic local consequences
In the unweighted cubic case h is a multiple of 6, since t^3=t mod 6. If 3 does not divide w, cube residues modulo 9 are 0 and plus/minus 1. For the sum to coincide with 3w^3, all three left roots have the same sign of their cube residue modulo 9 as w, and hence the same root residue modulo 3. Writing each root as r+3t for r=+/-1 gives (r+3t)^3=r+9t mod 27, forcing 9|h, so 18|h.

For any three left roots within diameter W, their squared differences from their own mean have sum at most 2W^2/3. In fact, for distances s and W-s from the middle root to the two endpoints, this sum is (s^2+(W-s)^2+W^2)/3. Therefore, expanding exactly at w, one has

`h w <= (1+W/(3w))(2W^2/3+h^2/3).`

Along any sequence of nondiagonal solutions with W=O(sqrt(w)), this forces W >= (3-o(1)) sqrt(w), and W >= (sqrt(27)-o(1)) sqrt(w) when 3 does not divide w. It also forces every left-root deviation to be Omega(w^{1/3}) in that regime: h=O(1) from Taylor, and the nonzero cubic divisor integer is O((1+|d|)^3) but has divisor s asymptotic to 2w. These are one-sided exclusions, not constructions matching them.

## Exact small instances
At k=3, F_3(n)=n minus the step function of deletions below, valid for 1<=n<=750. The step function changes at these (first n, deletions) pairs:

`1:0  108:1  122:2  166:3  190:4  209:5  270:6  324:7  332:8  366:9  418:10  425:11  431:12  488:13  540:14  604:15  648:16  664:17  725:18`

In particular **F_3(750)=732**. There are 33 sorted-left nondiagonal solutions in this range; the first has maximum root 108. The explicit deletion set at 750 is {13, 34, 53, 60, 68, 99, 108, 154, 162, 216, 226, 261, 270, 297, 308, 324, 513, 540}. A packing of 18 vertex-disjoint solution supports also furnishes the lower bound on deletions at 750. The full step function was replayed by two exact hitting-set methods, and the two solution-census methods were pair-sum hashing and a monotone two-pointer scan. The replay file below needs only Node.

Eight (exponent,a,b) weighted controls through 170, with 36,459,351 independent pointer steps, returned counts (3,1,1):9; (3,1,2):34; (3,1,3):44; (3,2,1):2; (5,1,1):0; (5,1,2):0; (7,1,1):0; (9,1,1):0 with x<=y, z distinguished, including no-solution controls. The 33 unweighted solutions and their first 140 dilations gave 4620 scaled instances, 94 nonmultiples-of-three centers, 13860 divisor checks, and 2511 distinct centers. Dilations are regression controls, not claims of independent instances or asymptotic evidence.

The proof is a new candidate relative to the dated sources checked; no priority guarantee. The unrestricted cubic case allows solutions of diameter comparable to w itself. The whole problem remains open.
