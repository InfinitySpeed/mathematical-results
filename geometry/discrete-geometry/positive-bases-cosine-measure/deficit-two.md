# A complete new size case: all positive bases with 2n-2 vectors

**Theorem (computer-assisted).** For every n>=4 and positive basis D of R^n made of 2n-2 unit vectors, cm(D)<=1/sqrt(n+4). Equality is attained by two mutually orthogonal regular triangles and n-4 mutually orthogonal antipodal pairs. Uniqueness is established in [the equality theorem](uniqueness.md). General intermediate sizes still open.

The balanced-case conjecture and nearest baseline are stated in [Jarry-Bolduc](https://arxiv.org/html/2612.30920v1). That baseline explicitly solves 2n-1, not 2n-2. The n=4 case is already known by n+2 spherical covering; our result is for all n>=4. The novel proof uses exact regularization from regularization.md. EvidencePress's convex-predecessor method is acknowledged and not a standalone novelty.

## Discrete reduction
Put k=n-2. Core h<=2, number facets f>=k, 2f+s<=2k+2. Thus cases h<=1 are solved as in core-reduction.md; the only remaining h=2 is f=k,s=2, every group a pair. The nonnegative kernel cone on dimension k has k facets and is simplicial; grouping by its rays gives c_j=-a_j d_1-b_j d_2 with a_j,b_j>=0, where d_1,d_2 are independent unit shared normals. (Every extreme ray has nonzero coordinates in a single facet group, other facet coordinate forms zero; shared coefficients nonnegative.) The core is two-dimensional, and we may use regularized orthogonal pairs from regularization.md. Write rho=d1.d2 in (-1,1) and q_j=a_j^2+b_j^2+2rho a_j b_j<1.
With z=(d1.x,d2.x),
 Q = {z_1,z_2<=1; a_j z_1+b_j z_2>=-1 for all j},
 H(z)=(z_1^2+z_2^2-2rho z_1 z_2)/(1-rho^2)+sum_j[(1+a_j z_1+b_j z_2)^2/(1-q_j)-1].
We prove max_Q H>=6, giving R^2>=k+6=n+4.

Let u=min_{a>0}(1+b)/a, v=min_{b>0}(1+a)/b. Both finite by positive span; u,v>1 because |a-b|<=||a d1+b d2||<1. P=(1,1), X=(-u,1), Y=(1,-v) are feasible. Draw X and Y with probabilities 1/(1+u),1/(1+v) respectively, others P. Then z is centered, E z_1^2=u, E z_2^2=v, E z_1 z_2=-1. Call this the triangle distribution.

If some same crossing attains both u,v, then Q is exactly the triangle PXY (that crossing and the two shared constraints form the triangle, and other constraints hold at all three vertices). The shared two normals and this regularized pair form a minimal positive basis in a three-dimensional subspace. Centered polar vertex distribution of a minimal positive basis of dimension m has E||vertex||^2>=m^2: barycentric p_i>0 satisfy sum p_i d_i=0, omitted-i polar vertex satisfies d_i.t_i=1-1/p_i, the p-weighted vertices have mean zero; Jensen gives >=(sum_i p_i(1/p_i-1))^2=m^2. Here m=3. Its projection to core is centered; all other pair crossings in conv of the three core normals (because Q equals triangle), hence all these samples extend via independent regularized pairs and each adds expected squared radius >=1. Thus R^2>=9+(k-1)=k+8, stronger. Otherwise choose distinct crossings I,J attaining respectively u and v; choose among facet representatives (redundant inequalities never needed).

For I write a=(1+b)/u. At X, a z1+b z2=-1 with probability 1/(1+u); centeredness implies E(a z1+b z2)^2>=1/u by Jensen on complementary event. For acute rho>=0, q>=a^2>=1/u^2, giving E g_I >=1/(u-1); similarly E g_J>=1/(v-1), while all other expected terms nonnegative. E H>= (u+v+2rho)/(1-rho^2)+1/(u-1)+1/(v-1)>=6. If rho<=-2/3, H(P)>=2/(1+rho)>=6. It remains t=-rho in (0,2/3).

## Common bounds for obtuse core
Assume max H<6 strictly. At P, for I its contribution is >=2/(u-1); the exact identity proving this after clearing positive denominators is
 (u-1)(1+a+b)^2-(u+1)(1-q)=2(u+1)b(1+b)(1-t/u)>=0.
Likewise J contributes >=2/(v-1). Hence u,v>3/2. Triangle expectation has nonnegative crossing terms and first part (u+v-2t)/(1-t^2), so u+v<6(1-t^2)+2t<=37/6. In particular u,v<31/6. For I, minimizing q=(1+b)^2/u^2+b^2-2t b(1+b)/u over b>=0 yields
 Qmin(u,t)=1/u^2 if t<=1/u; otherwise (1-t^2)/(u^2+1-2tu).
Thus E g_I >= psi(u,t)=(1/u+Qmin)/(1-Qmin), and similarly J. These are exact lower bounds.

## At least three active crossing inequalities: eliminated by rational interval certificate
Let R=max_{Q}||x||. Since H(P)<6 and each g_j(P)>=2(a_j+b_j), U=sum(a_j+b_j)<2. For arbitrary physical x, each g_j(x)>=-2c_j.x (square identity in FINITE_DEFICIT), so H>=||x||^2-2U||x||>||x||^2-4||x|| for x nonzero. Thus R<2+sqrt(10), R^2<27. Since z in [-u,1]x[-v,1] and t>=0, also R^2<=(u^2+v^2+2tuv)/(1-t^2). A third active crossing L distinct from I,J has norm >=1/R (it attains c_L.x=1 on Q). Since a_L+b_L>=||c_L||, its g(P)>=2/(R-1). Its triangle expected contribution is >=q_L/(1-q_L)>=1/(R^2-1). Thus strict counterexample requires simultaneously:
 P3=2/(1-t)+2/(u-1)+2/(v-1)+2/(R-1)<6,
 T3=(u+v-2t)/(1-t^2)+psi(u,t)+psi(v,t)+1/(R^2-1)<6.
Use upper R^2=min(27,(u^2+v^2+2tuv)/(1-t^2)) to make these inequalities weakest. Both are impossible on the compact box t in [0,2/3], u,v in [3/2,31/6]. Exact interval certificate verifies this (checks/verify_three_active.js). By symmetry only u<=v needed. All bounds are rational except sqrt; comparing P3>=6 is done by squaring positive quantities, not floating point.

## Exactly two active crossings
If only one active, same-row triangle case above applies. If two active, their coefficients I=(a,b), J=(c,d) define distinct u and v. Delta=ad-bc>0: inequalities at X and Y imply a-c>=-Delta and d-b>=-Delta, and Delta<=0 would force Delta>=0 with proportional rows, contrary to distinct active facets. Put W=(-p,-q) with p=(d-b)/Delta, q=(a-c)/Delta (here q is just coordinate, not the norm squares q_j). It is the intersection of the two crossing lines. If p,q>=0, W is feasible, p<=u,q<=v. Consider centered distribution on P,X,Y,W with W weight w=1/[(1+p)(1+q)], X weight q/[(1+q)(1+u)], Y weight p/[(1+p)(1+v)], and P the remainder. All weights nonnegative because p<=u,q<=v. Then E z1=E z2=0, E z1 z2=0 (only W contributes to E[(1-z1)(1-z2)]=1). Also E z1^2=u+(p-u)/(1+q)=u/(1+b)=1/a using a p+b q=1 and a=(1+b)/u; similarly E z2^2=1/d. The I term has expectation (q_I+a+b^2/d)/(1-q_I). Let alpha=a sqrt(1-rho^2); then q_I>=alpha^2 by completing square, and alpha<1. Hence this term plus its allocated core energy 1/[a(1-rho^2)] is at least
 1/alpha+(alpha^2+alpha)/(1-alpha^2)=1/alpha+alpha/(1-alpha)>=3
(the minimum at alpha=1/2). The same for J yields >=3. All inactive terms nonnegative in expectation. Therefore Hmax>=6.

If either p<0 or q<0, interchange the two shared directions and crossings if necessary so p<0. Then b>d>=1/v, so a+b>=1/u+(1+1/u)/v=:T. Ignoring denominator for g_I(P) gives >=(1+T)^2-1. Therefore strict counterexample requires simultaneously:
 P2=2/(1-t)+(1+T)^2-1+2/(v-1)<6,
 T2=(u+v-2t)/(1-t^2)+psi(u,t)+psi(v,t)<6.
These are impossible on the same compact box, without symmetry reduction. Exact certificate checks/verify_negative_intersection.js. No remaining case.

## Verification
Both certificates exhaustively split the fixed closed rectangular domain. For box [tl,th]x[ul,uh]x[vl,vh], lower bound triangle base=(ul+vl-2th)/(1-tl^2) (numerator positive). Lower qmin for w in [l,h] is 1/h^2 if th*h<=1, otherwise min(1/h^2,(1-th^2)/(h^2+1-2tl*l)); lower psi=(1/h+qmin)/(1-qmin). Positive-corner terms lower by replacing u,v with upper and t with lower endpoints; R^2 upper by upper endpoints. The three-active certificate uses exact comparison of squared threshold for the positive-corner inequality, and exact rational lower bound for the triangle. Any swap-discarded region lies wholly in u>v and symmetric. Bisect longest rescaled width, recursively verify both closed children. Every leaf has a mathematically justified excluded inequality or symmetry. Exact integer fractions throughout. 710 splits / 711 leaves in 3-active (201 positive,431 triangle,79 symmetry); 169 splits /170 leaves in negative intersection (61 positive,109 triangle), depths20 and14. Independent checker/replay in subsequent archive. No claim that proof is Lean-formalized.