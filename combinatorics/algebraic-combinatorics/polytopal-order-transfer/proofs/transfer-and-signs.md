# Transfer formulas for polytopal order polytopes, and eventual signs for polygons

Let P_n be a convex n-gon, n>=3. For a finite poset P write E_P(t) for the lattice-point count of t times its order polytope, i.e. maps P→{0,...,t} that preserve weak order. We use the ordinary Ehrhart variable t throughout. Results below address the join/product portion of [Question 6.7](https://arxiv.org/html/2504.05123v5#S6) and establish an eventual coefficient law beyond the prior computational negative example to Question 6.5.

## 1. Ehrhart and h* for joins and products with any fixed polytope

Let M_R(t) be the finite poset of order-preserving maps R→{0,...,t}, ordered coordinatewise. For l<=u in M_R(t), set I=[l,u]. Index a matrix K_I by I, with
```
K_I(a,b) = #{c in I : c>=a and c>=b}.
```
This is the Gram matrix of the 0/1 upper-incidence matrix on I; it is positive definite because the latter matrix is triangular with diagonal one in a linear extension. For every fixed polytope Q:
- The order-polytope Ehrhart count of the face lattice of P_n * Q (convex join) is sum_{l<=u in M_R(t)} trace K_[l,u]^n, where R is the full face lattice of Q.
- For P_n × Q use R equal to the face lattice of Q **minus its empty face**, and restrict l in the same sum to the t+1 constant maps.
  
Proof. Faces of a join give the product of the full face lattices; nonempty faces of a Cartesian product give the product of the two nonempty face posets, with one new empty face below. These are the same identifications the source gives for pyramids and prisms. A weakly order-preserving map on the product is the choice of one fiber map in M_R(t) for every first-coordinate face. Its maps at the bottom/top of the polygon lattice bound all fiber states between l,u. In a Cartesian product the bottom is a global empty face and supplies a scalar lower bound, viewed as a constant map l. Between these boundary faces the polygon face poset is the crown: edge-face i is above vertex-faces i and i+1. If they have states a,b, the number of admissible edge-face states is exactly K_I(a,b). Edge-face choices factor around the crown; summing the cyclic product is the trace. The proof covers arbitrary iterated pyramids (join with a simplex), polygon prisms and products of arbitrary fixed polytopes with polygons. It is not a formula for all polytopes.

The order polytope has dimension D equal to the number of poset elements, namely (2n+2)|R| for joins and (2n+1)|R|+1 for products. Its h*_j is the exact sum over i=0,...,j of (-1)^i binom(D+1,i) E_P(j-i). Thus the trace gives the complete h* and Ehrhart polynomials using t=0,...,D. For each fixed t, the enumeration as a function of n is a finite sum of positive eigenvalue powers. In particular it satisfies a constant-coefficient recurrence in n, and its Hankel matrices in n (including all ordered minors) are totally nonnegative: factor through the Vandermonde matrix at sorted positive eigenvalues, then apply Cauchy–Binet and the generalized Vandermonde minors. Ordinary log-convexity is also immediate by Cauchy–Schwarz. This is a statement about variation in polygon side count for fixed t, not positivity of the Ehrhart coefficients.

## 2. A finite-state f-polynomial transfer

Use the augmented Hasse graph with added lower and upper endpoints a,b fixed to 0 and 1. For each cover, mark it equality or strict (in the poset direction). Mark a→b strict permanently. Contract equality components, reject if a strict arc becomes a loop or if strict arcs form a directed cycle. This is exact: an acyclic contracted graph can be assigned distinct values increasing along a topological order, with endpoints fixed. Every component remains comparable to both endpoints because paths from a and to b existed before contraction. Conversely a relative-interior point of a face makes exactly its defining covers equal and the others strict. Hence each surviving cover assignment counts one face; the dimension is number of equality components minus two. This is the constructive version of Stanley's connected compatible face partitions (Theorem 1.2).

Process polygon fibers cyclically in n cells, each cell containing one vertex and one edge fiber. The boundary fibers (bottom/top in the join; global bottom and top fiber in the product) and added endpoints are always live. Hold the first cell until closure, and otherwise only the previous/current cells. The number of live vertices is bounded in terms of |R| independent of n. A state stores the partition of live vertices by equality connections, and the transitive strict reachability relation between its classes. For an equality edge merge the classes, propagate reachability and reject if a cycle occurs. For a strict edge add the arc, close transitively and reject cycles. On forgetting a live vertex keep strict reachability through any disappearing class. When a class loses its last live vertex it cannot be joined to future vertices; multiply the state weight by x for that component. Stop with the two endpoint classes, which contribute no x. Adding the missing wrap links is the final fixed transition. Initial, repetitive, and final transitions give a finite transfer matrix with polynomial entries for the full f-polynomial uniformly in n, with no bound on n required. The complexity may be exponential in |R|; no efficiency guarantee in growing cross-section width is made. The replay compares this state compression in two edge orders with a literal full-partition oracle.

## 3. Eventual signs of all fixed nonconstant Ehrhart coefficients for polygon face lattices

Write E_n(t)=E_{L(P_n)}(t), without any cross-section polytope. For each **fixed** j>=1, as n→∞,
```
[t^j] E_n(t) =
 (-1)^(n+floor(j/2)) (2n)! pi^(-4n) (2 pi)^j/(2 j!)
 × { (2n+1)/pi^2   if j is even,
     5/pi          if j is odd } × (1+O_j(1/n)).
```
In particular all sufficiently large n-gons have a negative Ehrhart coefficient: the linear coefficient for odd n, the quadratic coefficient for even n. This does not claim an explicit analytic cutoff, but exact interpolation confirms that the first example is n=13 and that every n=13,...,120 has a negative coefficient. The existence of the individual 13-gon counterexample is prior work, not claimed here.

### Transfer to a two-variable hyperbolic function
For a chain interval of d labels the matrix K is permutation-similar to K_d=(min(i,j))_{1<=i,j<=d}. Summing lower/upper labels gives E_n(t)=sum_{d=1}^{t+1}(t+2-d) trace K_d^n. The inverse of K_d is tridiagonal with diagonal 2 except its last diagonal 1, and off-diagonal -1; det K_d=1 (lower triangular summation factorization). Putting a(z)=arcsin(sqrt(z)/2), the continuant recurrence gives
```
det(I-z K_d)=cos((2d+1)a(z))/cos a(z).
```
Indeed the tridiagonal leading continuants have recurrence p_k=(2-z)p_(k-1)-p_(k-2), p_0=1, p_1=2-z, and final update uses 1-z. Here z=2-2 cos(2a); the cosine ratio satisfies the resulting recurrence in d with D_0=1 and D_1=1-z. All power series are understood formally at zero. Put c_m=[y^(2m)](-log cos y). The cosine product gives
c_m=(4/pi²)^m/m sum_{k>=0}(2k+1)^(-2m).
Using -log det and the trace identity, then summing d gives
```
E_n(t) = n [z^n] sum_{m=1}^n c_m (2m)! [x^(2m)] F(t,x) a(z)^(2m),
F(t,x) = (cosh((2t+5)x)-cosh(x))/(4 sinh²(x))
          - (t+2)(t+3)/2 · cosh(x).
```
To verify F, its second backward difference in t is cosh((2t+3)x)-cosh x and its values at t=-1,-2 vanish. These also characterize the weighted sum of cosh((2d+1)x)-cosh x for integer t>=0. Every relevant Taylor coefficient is polynomial in t, so the resulting identity extends to the polynomial E_n. The quotient has a removable singularity at zero. This supplies a direct power-sum formula without enumeration of the lattice.

### Leading poles and domination by m=n
Fix j>=1 and write F_j(x)=[t^j]F(t,x). The subtracted polynomial-in-t part is entire in x. Put r=floor(j/2) and alpha=i pi. The poles nearest zero are ±alpha:
- For even j the double coefficient at alpha is (-1)^(r+1)(2 pi)^j/(4 j!), since the numerator of the corresponding Taylor coefficient is (2x)^j cosh(5x)/j!. The same real coefficient occurs at -alpha. Simple-pole terms at those points contribute only O(1/m) relative to the double terms in [x^(2m)].
- For odd j the numerator is (2x)^j sinh(5x)/j!, so the double pole cancels. Its simple residue at alpha is i (-1)^(r+1)5(2 pi)^j/(4 j!), and the conjugate is at -alpha.
  
Expanding (x-alpha)^(-1) or (x-alpha)^(-2) at zero and subtracting these principal parts leaves a function analytic for |x|<2 pi. Cauchy bounds on any fixed intermediate radius show that [x^(2m)]F_j has sign (-1)^(m+r) eventually, with magnitudes as in the claimed constants before the final factor n c_n 4^(-n)(2n)!: namely (2 pi)^j/(2j!) times (2m+1) pi^(-2m-2) for even j, or 5 pi^(-2m-1) for odd j. In particular its absolute size is bounded for all m>=1 by C_j pi^(-2m) m^epsilon, with epsilon=1 for even j and 0 otherwise, and is bounded below by the corresponding positive multiple for large m.

To justify that the m=n term really determines the sign of the bivariate coefficient, set B(z)=4a(z)^2/z with B(0)=1 and nonnegative Taylor coefficients. It is analytic near zero and B(1/n)^m is uniformly bounded for 1<=m<=n, so [z^d] B(z)^m <= C n^d. For d=n-m>=1 the ratio of the absolute m term to the absolute n term is therefore at most
```
C_j (n/m)(m/n)^epsilon pi^(4d) ((2m)!/(2n)!) n^d .
```
For m>=n/2 the factorial ratio is <=n^(-2d), and summation is O_j(1/n). For m<n/2 the ratio of factorials is <=1/(2d)! <=(e/(2d))^(2d) with 2d>n; the prefactor n/m is at most n, making this tail exponentially small for large n. Thus the sum of all m<n terms is an O_j(1/n) relative error. Since n c_n 4^(-n)=pi^(-2n)(1+O(3^(-2n))), the full stated constants and signs follow.
