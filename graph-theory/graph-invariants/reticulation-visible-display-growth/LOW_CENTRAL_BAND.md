# Constant-factor solution of central band 7(n-1)/5 <= r <= 3(n-1)/2

## Theorem

Let m=n-1, C_4=44^(1/4), C_5=104^(1/5), lambda=(C_4/C_5)^10, and U_-(n,r)=C_5^m lambda^(r-7m/5). Every binary RV network satisfies d(N)<=U_-(n,r). For n>=49 and every integer ceil(7m/5)<=r<=floor(3m/2),

U_-(n,r)/11 <= M_RV(n,r) <= U_-(n,r).

Thus the exact exponential growth profile across this entire central interval is C_5 lambda^(rho-7/5), rho=r/m, including C_5 at rho=7/5 and the global maximum C_4 at rho=3/2.

## A. Quantitative upper bound

Continue using the component model and the finite conditional-loss lemma proved in [SHARP_EXPONENT.md](SHARP_EXPONENT.md). An active component now means (a,b,j)=(a,1,1) for a=3,4,5,6. All other components are nonactive. Replace active factors by F_a and decouple all edges incident to nonactive components as before. Set

theta_3=123/125, theta_4=(704/729)^(1/4), theta_5=(832/841)^(1/5), theta_6=1009/1000; phi=(143/144)^(1/2).

The edge factor for ordinary active edges is at most sqrt(theta_a theta_b), with the following separate treatment of parallel groups. In the 3/3,3/4,3/5 and 4/4 cases the row minima in SHARP_EXPONENT suffice; for a 4/4 quadruple bundle the exact factor is theta_4^4. A 3/6 edge has loss fractions for s=0,1,2 equal to 5/861,5/733,1/179, respectively, from the same weighted finite sum. These suffice. In pairs 4/6,5/6 and 6/6, theta_a theta_b>=1, so ordinary monotone decoupling suffices. For 4/5 edges of multiplicity t<=3, decouple all edges of that pair successively. Their ratio is at most the product of the t fractions 1-lambda_{4,5,s} for s=0,...,t-1 from the earlier table, which is <=(theta_4 theta_5)^(t/2). Here it is important to use the whole parallel group, not just its worst individual fraction.

For type 5/5, the single-edge loss fractions s=0,1,2 are 1/225,3/843,1/417 respectively (from the same finite sum); their minimum 1/417 suffices. Five parallel edges give coupled total 104 over 32 orientations, versus independent mean (29/16)^2, ratio 832/841=theta_5^5. For four parallel edges between degree-5 endpoints, let y,z be their two residual incidence bits. For (y,z)=(0,0),(0,1),(1,0),(1,1), coupled sums over the 16 bundle orientations are 44,52,52,60; the independent products, when scaled to denominator 256, are 729,837,837,961, respectively. Their pointwise ratios increase in each residual bit. The other-component weight is decreasing in each bit. Under weighting by the independent product, the two bits have a product measure. For any product measure, an increasing and a decreasing function have nonpositive covariance, by applying the elementary two-point covariance inequality successively by coordinate. Thus the ratio of weighted coupled to decoupled means is at most that for constant other-component weight, i.e. 832/841 <=theta_5^4. If the fifth incidence were also coupled between these endpoints, it would instead be the already handled five-edge bundle. This covers all 5/5 cases.

### Mixed 4/5 four-parallel bundle: the extra state reduction

A degree-4 endpoint joined by four parallel edges to a degree-5 endpoint has no other incidence. The degree-5 endpoint has exactly one residual incidence y. Integrating out the four attached independent orientation variables gives a single unary supervertex G(y), where G(0)=44/16, G(1)=52/16. All such bundles are vertex-disjoint. The remaining variable still follows the complementary-switching rule, or is an already decoupled independently sampled incidence if nonactive on its other end. This is an exact expectation identity, not an upper estimate.

Its independent mean is 3 and its increment is 1/2. If two unary supervertices share their residual edge, their coupled mean product is (44*52)/256, versus independent mean product 9, ratio 143/144=phi^2. If a supervertex meets an ordinary active type a, the same conditional argument (normalize the other endpoint's weight at exactly one active port) gives relative loss at least
(a-1)/(24*(2^a-(a-1)/2)).
Indeed the supervertex has constant increment 1/2 and independent mean 3; on the other endpoint, the weighted numerator is supported at exactly one active other port and the denominator is maximized by weights 2 on zero active bits and 1 on all other counts. For a=3,4,5,6 the resulting fractions are 1/84,1/116,1/180,5/1476, respectively. Every corresponding ratio is <=phi sqrt(theta_a). This gives a factor phi per coupled supervertex incidence and sqrt(theta_a) per coupled ordinary active incidence, and a factor phi^2 on edges joining two supervertices.

All exact ratio comparisons follow on raising to integer powers and clearing denominators; independent checker supplied. Ordinary edges may be decoupled in any order after compressing all mixed bundles; parallel groups are processed consecutively. Hence all remaining coupling penalties can be multiplied.

### Local supporting inequalities

For an ordinary active type a, w=a/2, r_v=a/2+1. Its local weighted factor including all incidence penalties is
L_a=2^(a/2) mu_a theta_a^(a/2).
For both a=4 and a=5 this is exactly C_5^w lambda^(r_v-7w/5): the expressions are sqrt(44) and sqrt(104) respectively. For a=3,6 this is at most the same quantity by exact rational-power comparisons. A compressed supervertex has total w=9/2, r_v=13/2, and local weighted factor 2^(9/2)*3*phi=sqrt(44*104), again exactly equal to the supporting target. The absorbed external edge-count factor is included in 2^w; for ordinary active vertices w=a/2, and for this bundle w=4+1/2.

The least ordinary incidence penalty is sqrt(theta_3) and phi>=sqrt(theta_3), so missing penalties from incidences connected to nonactive vertices can be charged by theta_3^(-1/2) per such nonactive incidence. A nonactive vertex with p=a/2,z=b-1,w=p+z,r_v=p+j consequently has weighted factor at most (2/theta_3)^p mu_v, using the factor 2^kappa. We claim this is at most C_5^w lambda^(r_v-7w/5).

For w>=7/2, use mu_v<=2^j and j<=z+1. Since 2/lambda>1, the ratio to the target is bounded by
(2/lambda)*[2 lambda^(2/5)/(theta_3 C_5)]^w.
The bracket is less than 1, and this expression at w=7/2 is already less than 1, by exact powers. For w<7/2 there are finitely many cases. Use the independent mean bound
mu_v <= 2^(-a) sum_{s=0}^a binom(a,s) min(2^j,(2(b+s)-3)!!),
where the tree-count bound is 1 for b+s<=2, and in the term s=0,j=b<=6 further impose the full-repetition bound (1,1,3,14,30,63)_b from Pons Viver Lemma 3.2. These bounds follow from the switching count and the total count of rooted binary trees. Direct exact power checks settle every finite case; see replay.

Multiplying all local supporting inequalities proves the universal bound, since the total resources w_v and r_v are m and r, including when mixed bundles are compressed.

## B. Lower bound within factor 11, uniformly for the integer band

The two-anchor gadget of SHARP_EXPONENT with a=4 adds 4 leaves, 6 reticulations and multiplies count by 44. With a=5 it adds 5 leaves, 7 reticulations and multiplies count by
2* (1+5)*2 + (choose(5,2)+choose(5,3))*4 = 104.
The one-edge pair gadget C of CENTRAL_BAND adds 1 leaf and 3 reticulations, multiplying count by 2. A binary-tree leaf extension adds 1 leaf and zero reticulations without changing count. All are grafted at surviving distinct anchors as described in the earlier two proofs.

Start from the two-leaf cherry (m=1,r=0,d=1). Let m>=48 and ceil(7m/5)<=r<=floor(3m/2). Choose d in {0,1} so that 5r-7m+7+7d is even. Choose the smallest nonnegative c with 3m-2r-3+3c-3d>=0; since 3m-2r>=0, c<=2. Set
a=(5r-7m+7-8c+7d)/2,
b=3m-2r-3+3c-3d.
Then a,b are nonnegative integers. If c=0, the numerator for a is nonnegative by the lower band boundary. If c>0 then 3m-2r<3+3d<=6, hence 5r-7m>m/2-15; using c<=2 gives a numerator >m/2-24>=0. The value b is nonnegative by definition of c.

Apply a copies of the four-edge pair gadget, b copies of the five-edge pair gadget, c copies of C and d ordinary leaf extensions. Direct substitution yields 4a+5b+c+d=m-1 and 6a+7b+3c=r, so n,r are exactly correct. The count equals 44^a 104^b 2^c. The large gadgets precisely saturate the supporting expression. Write X=C_5 lambda^(-7/5) and Y=2/(C_5 lambda^(8/5)); both X>1 and 0<Y<1. The constructed count divided by U_- is X^(-1-d)Y^c >= X^(-2)Y^2 = 4/(C_5^4 lambda^(2/5)) = 4/C_4^4=1/11. This proves the claimed finite bounded-factor band and the exact exponential rate.

## Scope

All contributions use the source's RV definition and its normalized component decomposition. The remaining central intervals not covered by the two new constant-factor bands are still open in general. Earlier exact finite boundary values and the switching-saturation and high-reticulation bands are fully credited to Pons Viver v2. Independent expert review has not yet been obtained.
