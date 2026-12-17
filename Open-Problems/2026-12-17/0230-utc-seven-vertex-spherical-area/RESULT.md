# Strict local stability at seven vertices; instability from eight onwards

**Result.** On the unit sphere, the regular pentagonal bipyramid is a strict local maximum of surface area modulo rotations, for arbitrary movements of all seven vertices. Its 11-dimensional rotation-reduced Hessian is negative definite. In contrast, the equatorial regular m-gonal bipyramid with antipodal apices is a saddle for every m≥6, already when both apices are held fixed. This does not resolve the unrestricted seven-vertex maximum, change its global lower bound, or resolve the eight-vertex problem. The latter is a different rotation entry. See the [baseline](README.md), especially the earlier result for planar, perpendicular belts.

## Proof
Write c=cos(2π/m), s=sin(2π/m), D=(1−c)(3+c). Work in a neighborhood of the regular configuration: each supporting triangular face has all other vertices strictly on its interior side, an open condition. Thus throughout this neighborhood the area is the sum of the same 2m triangular areas. This also follows directly by taking the cross product of the pole and a belt edge: the other pole and all other belt vertices are strictly on the same side of each upper or lower oriented face, since cos(π/m) is strictly greater than the radial projection of other belt vertices onto the midpoint direction.

For a triangle on the sphere with pairwise dot products a,b,c', its squared double area is
`3−2(a+b+c')+2(ab+ac'+bc')−a²−b²−c'²`.
At the regular configuration a=b=0,c'=c. If a,b,c' have first coefficients A,B,C1 and second coefficients A2,B2,C2 under a one-parameter variation, set
```
D1 = 2(c−1)(A+B) − 2(1+c) C1
D2 = 2(c−1)(A2+B2) − 2(1+c) C2 − (A−B)^2 + 2(A+B) C1 − C1^2.
```
The second Taylor coefficient of the area, multiplied by the positive 16 D^(3/2), is 4D·D2−D1². First-order terms sum to zero: belt-height terms cancel between poles, apex terms sum over a regular polygon, and angle differences telescope.

To quotient rotations uniquely locally, fix the north pole and fix the longitude of belt vertex 0; its horizontal projection is nonzero. The remaining coordinates are the horizontal components of the south pole, m−1 belt angles and m belt heights. A perturbation uses angular increments u_i t/s (u_0=0), height z_i t, and south pole (X t,sY t,−sqrt(1−(X²+s²Y²)t²)). The north pole is fixed. With c_i=cos(2πi/m), s_i=sin(2πi/m)/s, the dot-product coefficients for the pole and vertex i are:
- north A=z_i, A2=0;
- south A=−z_i+X c_i+s²Y s_i, A2=u_i(−X s_i+Y c_i).
The belt dot product has C1=−(u_j−u_i) and C2=z_i z_j−(c/2)[(u_j−u_i)²/s²+z_i²+z_j²].

For m=5, c=(sqrt(5)−1)/4. All coefficients are in Q(sqrt(5)); c_i,s_i come from (1,0) by the recurrence (c c_i−s² s_i, c_i+c s_i). The [exact certificate](verification/check.cjs) evaluates the form on coordinate and pair sums, yielding its full symmetric matrix in this field. It reproduces the entries with an independent expansion of the Gram determinant of the two Cartesian difference vectors, using the metric diag(1,s²,1) and truncated Taylor multiplication, then verifies 11 strictly negative exact Schur pivots in both coordinate orders. Therefore the second-order form is strictly negative in each nonzero rotation-reduced direction. Smoothness then gives the claimed strict local maximum and a quadratic deficit in a sufficiently small neighborhood. No numerical eigenvalue is used for this conclusion.

For any m≥6, take both poles fixed, longitudes fixed and heights proportional to cos(2π⌊m/2⌋i/m). Write r=cos(2π⌊m/2⌋/m) for the adjacent Rayleigh quotient. Direct summation of the displayed formulas gives the sign of the second-order variation as the sign of
`c+c²−1−cr − [(1−c)/(3+c)] (1+r)`.
Here c≥1/2 and r≤−4/5: for even m r=−1; for odd m≥7 use cos(π/m)≥cos(π/6)>4/5. The first four terms total at least 3/20, whereas the subtraction is at most 1/35. Thus this perturbation increases area. Conversely, fixed heights and fixed poles, with nonconstant longitude increments, decrease area: the signed coefficient per squared unscaled angular difference per face is 4(1−c)(c+4)(c²−1)<0. This proves a saddle for all m≥6, even inside the fixed-apex chart. The increasing direction necessarily uses a nonplanar belt, not a contradiction to the earlier planar-belt theorem.

## Checks and boundaries
Two exact second-variation implementations agree on all coordinate and pair-sum probes and on 128 additional integer directions. The checker performs exact field sign comparisons and forward/reverse elimination. Separate direct cross-product area diagnostics on 30 belt sizes (3–32) corroborate predicted signs where asserted. Floating diagnostics do not enter either theorem. Neither an explicit global deficit nor an explicit attraction radius is asserted. The unresolved issue is ruling out configurations outside the proved local neighborhood, including the other combinatorial types and deformed bipyramids.
