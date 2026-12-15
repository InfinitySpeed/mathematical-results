# A verified eight-point witness and a unique optimum in the orthogonal-mirror family

For the unrestricted surface-area maximum on eight points of the unit sphere, **a rational witness gives area greater than 8.12223535029468199**. Hoehner–Ledford's located published comparison is approximately 8.11978. The new witness also beats the entire one-angle curve used in their construction, for angles with 0 <= a <= pi/3, by an exact certificate. We do not claim first numerical priority or the unrestricted optimum.

In the two-angle family defined below, the maximum occurs at one representative in the normalized chart, with
```
8.12223550213845716 < area <= 8.1222355021385 .
```
The representative is equivalently the unique zero of the two first derivatives in the certified interior rectangle. The proof of the family maximum uses a small exact-integer interval search.

## Geometry

Use the eight vertices
```
0=(B,0,D), 1=(A,0,C), 2=(-A,0,C), 3=(-B,0,D),
4=(0,-B,-D), 5=(0,-A,-C), 6=(0,A,-C), 7=(0,B,-D),
(A,C)=(sin a,cos a), (B,D)=(sin b,cos b).
```
The family allows 0 <= a <= b <= pi. Reversing the vertical axis and relabeling replaces (a,b) by (pi-b,pi-a), so take a+b <= pi. For a strict interior pair, B>A>0, C>D and C+D>0. Put E=C-D, L=B-A and H=BC-AD=sin(b-a)>0.

Facet 014 has supporting inequality E*x - k*y + L*z <= H, with k=(H+L*D)/B. Here k>0: for D>=0 this is immediate; for D<0 the numerator equals B(C+D)-2AD. The opposite-sign x vertices are strictly below the plane. On the second coordinate plane, vertex 4 beats vertex 5 by L(k+E)=2LH/B>0, and a negative y vertex beats its positive-y reflection, so exactly the displayed three vertices are on the plane. Facet 124 has inequality z-(C+D)y/B <= C; its other five vertices are strictly below, by C>D, A<B and C+D>0. Rotating (x,y,z) to (-y,x,-z) and reflecting x produces respectively eight and four distinct facets from these two. A full-dimensional convex hull on eight vertices has at most twelve facets (Euler plus face degrees), so the list is exhaustive. The twelve-lateral-triangle area formula extends by continuity, using the usual continuous intrinsic-volume convention at degenerate endpoints; these endpoints are bounded by the same certificate.

Direct cross products give area
```
F = 4*sqrt((BE)^2+(BL)^2+(BE+2DL)^2) + 4*A*sqrt(B^2+(C+D)^2).
```
The rational chart is x=tan(a/2), t=(1-tan(b/2))/(1+tan(b/2)), using the limiting value t=-1 at b=pi. Thus A=2x/(1+x^2), C=(1-x^2)/(1+x^2), B=(1-t^2)/(1+t^2), D=2t/(1+t^2). Its compact domain is 0<=x<=1 and |t|(1+x)<=1-x. One simple independent witness is x=333/1000, t=-21/146; a tighter representative witness is x=33300855/100000000, t=-14372918/100000000. Both are strictly interior. A literal verifier clears all denominators, enumerates all 56 triples, verifies the twelve exposed facets by exact determinants, verifies all eight unit norms and encloses the twelve triangle areas by a separate integer-square-root routine. It also reproduces these checks and agrees with the formula at 3,115 other rational interior points.

## Global certification in the family

The replay uses interval endpoints in multiples of 10^-18 and integer operations rounded outward. It starts with the whole rectangle [0,1] × [-1,1], drops only boxes violating the domain inequality even at the best endpoints, and recursively bisects an unhandled box with exact common boundary. An upper bound is the minimum of direct interval evaluation and the value bound at the center plus the interval evaluation of the two gradient components dotted with box displacements. The latter follows by integrating the derivative on the segment from the center. If a square root has no strictly positive lower endpoint, it uses direct interval evaluation alone. All divisions have strictly positive denominators when used. It exhausts 4,347 nodes at the claimed upper bound. Independent literal support-facet verification certifies the lower witness.

Another run at a threshold strictly below the tighter witness shows that every maximizer lies in [0.332,0.334] × [-0.145,-0.143]. The whole rectangle lies strictly inside the domain. In 64 covering subboxes, interval second derivatives certify that F_xx and F_tt are negative and the Hessian determinant is greater than 402.5. This is obtained with product and quotient differentiation and by differentiating (sqrt g)^2=g. Hence F is strictly concave there. Compact existence and confinement show the maximum is unique in the normalized chart, attained in the interior of the domain, and is the unique stationary point in this rectangle. This is not a reduction of arbitrary eight-point hulls to the family.

For the published one-angle curve b=3a, on 0<=a<=pi/4 the normalized chart satisfies t(p+q)=p-q, with p=1-3x^2 and q=3x-x^3 (half-angle triple formula). On pi/4<=a<=pi/3, the reflected normalized angles satisfy 3b-a=2pi, giving x(1-3y^2)=3y-y^3 for y=(1-t)/(1+t); the verifier clears all powers of 1+t. At possible limiting endpoints use closure. Rejecting a box only when the interval of the corresponding polynomial omits zero gives an upper bound of 8.12005793 on both pieces. Thus merely tuning the old single angle cannot explain the improvement.

## Limits

The construction is an unconditional lower bound but separates from the located explicit published comparator by only about 0.03%. The meaningful exact result is treatment of the entire two-angle family, not a proof of symmetry or of global optimality over unrestricted vertices. A small full-configuration local search from the numerical optimizer found no improvement, but that is numerical evidence only.