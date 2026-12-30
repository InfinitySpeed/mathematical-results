# Constant-factor solution of the central band 2(n-1) <= r <= 5(n-1)/2

## Theorem

Put m=n-1 and U(n,r)=6^(m/2) (5/6)^(r-2m). For every binary reticulation-visible network (the same class as Pons Viver arXiv:2612.00047v2), its displayed-tree count is <=U(n,r). Moreover, for n>=15 and every integer 2m<=r<=floor(5m/2),

U(n,r)/16 <= M_RV(n,r) <= U(n,r).

In particular for each fixed rho in [2,5/2], along any sequence r/m -> rho in the band,
lim M_RV(n,r)^(1/m) = sqrt(6)*(5/6)^(rho-2).
The interval [2,5/2) was in the source's generally open central regime. This is a uniform bounded-factor determination across that entire interval, not exact integer values.

## Upper bound

Modify the same quantitative decoupling method as [SHARP_EXPONENT.md](SHARP_EXPONENT.md). An active component now means (a,b,j)=(a,1,1) for a=2,3,4,5, where j counts internal reticulations. Its envelope is F_a(S)=1+1_{|S|>=2} with independent mean mu_a=2-(a+1)/2^a. Put
theta_2=(24/25)^(1/2), theta_3=(104/105)^2, theta_4=(704/729)^(1/4), theta_5=501/500.

The table for active degrees 3,4,5 in SHARP_EXPONENT remains valid. For the new types the exact same conditional weight proof gives

pair | loss with s=0 | loss with s=1
2,2 | 1/49 | (handle double bundle)
2,3 | 1/49 | 1/41
2,4 | 3/203 | 1/39
2,5 | 1/105 | 3/155.

For s=1 and degree 2 endpoint, the endpoint has no nonshared bit; the only nonzero numerator occurs when the shared bit is active there and exactly one remaining nonshared bit active at the other endpoint. Normalize q_1=1; the upper denominator envelope is q_0=2, q_i=1 for i>=1, giving this table by the same exact finite sum. For the 2/2 double bundle, both endpoints see two complementary bits: the sum of products is 6 over four coupled orientations, versus independent expectation (5/4)^2. The ratio is (6/4)/(25/16)=24/25=theta_2^2.

All ordinary edges have multiplicative ratio <=sqrt(theta_a theta_b), and the exceptional 4/4 and 4/5 bundles retain their earlier verified factors, so the same product bound holds. The degree-5 factor above 1 is deliberate and harmless. Exact rational-power comparisons verify every edge factor. The least theta is theta_2.

Let w_v=a_v/2+b_v-1, r_v=a_v/2+j_v. Then sum w_v=m, sum r_v=r. After multiplying the independent means by 2^kappa and charging missing active incidences to the nonactive neighbors, the entire expectation is bounded by the product of the following local factors:
L_v=(2 theta_a)^(a/2) mu_a for active vertices;
L_v=(2/theta_2)^(a/2) mu_v for nonactive vertices.
Each absent active edge penalty is compensated by at most theta_2^(-1/2) per nonactive incidence, hence this charging is valid even when theta_a>1.

Set B=sqrt(6), lambda=5/6. We claim each local factor is at most B^w lambda^(r_v-2w). For active a=2, equality holds; for a=3,4,5, substitute the displayed means and thetas and clear powers exactly.

For nonactive cases write p=a/2,z=b-1 and w=p+z, so r_v-2w=j-p-2z. With mu<=2^j and j<=z+1, the ratio to the proposed local bound is at most
(2 lambda/(theta_2 B))^p (lambda^2/B)^z (2/lambda)^j
<= (2/lambda) [2 lambda/(theta_2 B)]^w
= (12/5) (25/36)^w.
For w>=5/2 this is strictly less than 1. The finitely many w<5/2 cases use mu_v<=min(2^j, the local mean bounds in Pons Viver Lemma 6.1), i.e. for b=1 mu<=2-(a+1)/2^a, b=2 a=0,1,2 values 1,2,11/4, b=3 a=0 value 3. Direct rational-power comparisons cover all 18 nonactive cases (the checker enumerates them rather than assuming any). This proves the claimed local inequality, and multiplying proves the universal U bound.

## Lower bound on the entire band

The two-anchor graft in SHARP_EXPONENT generalizes to a finite graph G of external connections among any number of distinct old anchor leaves. At each anchor x of degree a use the template (x,(...( (x,z_1),z_2)...,z_a)) with one internal reticulation immediately above x. For each edge add a new external reticulation and leaf, whose two possible parents correspond to its endpoints. This increases the leaf count by |E(G)| and r by |E(G)|+|V(G)|, provided all vertices have positive degree. The rooted triples on anchor pairs and each new leaf determine which anchor received each leaf; once these are known, local tree restrictions recover every local output. Deleting the newly added leaves recovers the old displayed tree. Thus the exact multiplicative count is the sum, over orientations of G, of product_v (1+1_{indeg(v)>=2}). The network is simple, binary and RV by the same argument as the four-edge bundle construction.

Three gadgets suffice:
* A: two anchors joined by two parallel edges. Add 2 leaves and 4 reticulations; the four orientations contribute 2,1,1,2, so the multiplier is 6.
* B: three anchors forming a length-two path. Add 2 leaves and 5 reticulations; the middle anchor gets both choices in exactly one of the four orientations, so the multiplier is 5.
* C: two anchors joined by one edge. Add 1 leaf and 3 reticulations; both orientations contribute 1, so the multiplier is 2.

Start from any rooted tree on three fixed anchor leaves (m=2,r=0,d=1), and repeat these gadgets at those same surviving leaves in any order. Suppose m>=14 and 2m<=r<=floor(5m/2). Choose c as the smallest nonnegative integer >=2r-5m+10 with c congruent to m-2 mod 2. Thus c<=11. Set p=(m-2-c)/2 and b=r-2m+4-c, a=p-b. These are nonnegative integers. Indeed c<=11 gives p>=0; if c<=1 then b>=3; otherwise c<=2r-5m+11 and b>=3m-r-7>=0. The defining lower bound on c is exactly b<=p.

Use a gadgets A, b gadgets B and c gadgets C. The resulting network has precisely n=m+1 leaves and r reticulations, because 2(a+b)+c=m-2 and 4a+5b+3c=r. It displays exactly 6^a 5^b 2^c distinct trees. Its ratio to U is
6^a 5^b 2^c / [6^(m/2)(5/6)^(r-2m)] = (625/7776) theta_2^c >= (625/7776) theta_2^11 >1/16.
The last strict inequality follows by squaring and clearing positive integers. This proves the claimed uniform factor-16 bound.

## Interpretation

This fully determines the exponential rate for all reticulation densities 2 through 5/2, gives an explicit network at each integer parameter pair in that central band within a factor 16 of optimal, and furnishes a new supporting upper bound for every admissible pair. Together with the source's exact high-reticulation band it determines the exponential growth profile all the way from density 2 to 3. The global maximum growth base is separately exactly 44^(1/4) at density 3/2. Exact finite values and the remaining exponential profile between the saturation threshold and density 2 remain open.
