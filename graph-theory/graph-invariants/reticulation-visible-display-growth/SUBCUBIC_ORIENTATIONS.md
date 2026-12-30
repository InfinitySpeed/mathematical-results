# Exact orientation partition function for subcubic external graphs

This is an additional structural result for the one-ordinary-port local component family, not a claim that the full RV class satisfies the same bound at intermediate densities.

Let G be a finite connected loopless multigraph with t vertices, e edges, and degrees in {1,2,3}. Let
Z(G)=sum over orientations eta of G of product_v (1+1_{indeg_eta(v)>=2}).
Put c_+=(1+1/sqrt(2))/2, c_-=(1-1/sqrt(2))/2.

**Exact formula.** Z(G)=(2 sqrt(2))^e [c_+^t+(-1)^e c_-^t]. For a disconnected graph the function is the product over connected components. Thus in this whole subcubic class the orientation partition function depends only on component orders and sizes, not the detailed edge structure.

Proof: for k=0,1,2,3, f(k)=1,1,2,2 equals c_+ (sqrt(2))^k+c_-(-sqrt(2))^k. Expand each local factor by choosing a sign sigma_v. The orientation sum on an edge uv is sqrt(2)(sigma_u+sigma_v), zero when the signs disagree and equal to +/-2 sqrt(2) otherwise. Connectivity forces a common sign at all vertices; the two surviving terms give the formula. This is a rank-two basis diagonalization, so no orientation enumeration is required.

For a cubic connected graph t=2k,e=3k, write x=c_-/c_+=3-2 sqrt(2) in (0,1). Its exponential rate per edge is
Z(G)^(1/e)=(2 sqrt(2)) c_+^(2/3) (1+(-1)^k x^(2k))^(1/(3k)).
Odd k gives a factor less than one. For even k>=2, the positive last factor strictly decreases with k, so the maximum occurs at k=2, with Z=272 and per-edge rate 272^(1/6)=2.5454319.... This upper bound also holds for arbitrary disconnected cubic graphs by multiplication. All connected loopless cubic graphs on four vertices have Z=272; in particular K4 does.

## Full rate profile for the degree<=3 local graph family

For a connected graph with t<=e (i.e. density rho=1+t/e<=2, necessarily rho>=5/3), define a=(e-t)/2, b=(3t-2e)/2, nonnegative. Then
Z(G) <= 272^a 6^b.
Both sides contain the common factor (2 sqrt(2))^e c_+^t. It remains to compare 1+(-1)^e x^t with (1+x^4)^a(1+x^2)^b. For odd e it is immediate; for even e,t>=4 we have a+b=(2t-e)/2>=t/4>=1 and x^t<=x^4. For t<4, the only nontrivial case is t=3,e=4, when a=b=1/2 and sqrt((1+x^2)(1+x^4))>=1+x^3 by squaring (difference x^2(1-x)^2). The case t=2,e=2 is equality; t=2,e=3 has odd e.

For connected graphs with e<t, connectivity implies e=t-1. If t>=3 their density lies in [2,5/2], and
Z(G)<=5*6^((t-3)/2).
The common factor cancellation leaves 1+(-1)^e x^t<= (1+x^3)(1+x^2)^((t-3)/2), immediate. If t=2,e=1 the count is exactly 2, density 3. Thus by concavity of the broken-line log-growth profile through points
(rho, per-edge rate) = (5/3,272^(1/6)), (2,sqrt(6)), (5/2,sqrt(5)), (3,2),
the upper rate for any disjoint union of subcubic graphs is at most the corresponding log-linear interpolation. Concavity follows by direct comparison of successive logarithmic slopes (or clearing positive powers of 272,6,5,2). Each endpoint is achieved by a block (K4, double edge, path of length 2, single edge), and arbitrary intermediate exponential rates are realized by disjoint unions/mixtures of these blocks.

Every such graph G with no isolated vertices is realizable by grafting one one-ordinary-port template per vertex at distinct old anchor leaves, with an external reticulation and new leaf for each edge and one internal reticulation per vertex. This is the general anchor construction of [CENTRAL_BAND.md](CENTRAL_BAND.md). It adds precisely e leaves and e+t reticulations, and multiplies the number of displays by exactly Z(G). In particular four anchors and repeated K4 gadgets give 6t+4 leaves, 10t reticulations and exactly 272^t displayed trees. Therefore this also supplies an improved explicit lower rate at rho=5/3 for the full RV problem. The whole displayed-tree optimization in the full class can have components with larger a or b, which the subcubic formula does not exclude.

Known general rank-two tensor changes of basis may make this identity folklore in other contexts; its application to RV anchor constructions and the stated exact subcubic profile is the mathematical scope of this record.

For general related rank-two basis methods, see Cai–Lu–Xia, [SIAM Journal on Computing](https://doi.org/10.1137/100814585) and [Linear Algebra and its Applications](https://doi.org/10.1016/j.laa.2011.02.032). The concrete graph identity above follows directly from the displayed two-term expansion.
