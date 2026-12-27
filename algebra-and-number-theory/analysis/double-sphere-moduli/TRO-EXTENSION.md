# All complete tripotents in TROs and C*-algebras

A TRO is a norm-closed linear subspace X of B(H,K) closed under xy*z. It is a concrete JB*-triple. For a complete tripotent e (a partial isometry), put Q=e*e, P=ee*. Completeness means (1-P)X(1-Q)=0. We prove the sharp scalar distance infimum bound at e, with exact antipodes at every tolerance t above the bound; if X is weak*-closed the bound is attained. In particular this provides a common positive UDSP modulus for all TROs and all C*-algebras, including nonunitary extreme points. It does not assert that all JB*-triples are TROs.

## 1. Choose a maximal side

Use the linking von Neumann algebra of the weak* closure of X, with diagonal units 1_H,1_K (reduce to the nondegenerate representation). Let p0=1_K-P, q0=1_H-Q. Then p0 M q0=0 in the linking algebra M, since the offdiagonal corner is the weak* closure of X and multiplication by fixed projections is weak* continuous. The central supports of p0 and q0 are orthogonal: the central support of q0 is the projection onto the closed invariant span M q0 H_link; p0 kills that span, so it annihilates the support. Taking central support z of p0 gives z q0=0 and (1-z)p0=0.

For x=a-e we consequently have
`||x|| = max(||xQ||,||Px||)`:
on z, Q is the right unit; on 1-z, P is the left unit, and a central decomposition has maximum norm. On the other hand both compressions have norm at most ||x||. By adjoints we may assume ||(a-e)Q||=r=||a-e||. If r=0 or 2 the assertion is immediate. The nonzero case e implies Q nonzero.

## 2. Cutoff amplification inside the linking algebra

Put S=Q(a-e)*(a-e)Q in the unital Q corner. Let R^2=4-r^2>0, define
`h=R(4Q-S)^{-1/2}, q=(Q-h^2)^{1/2}.`
These are in Q times the right C*-algebra of X times Q, commute, h^2+q^2=Q, and ||h||=1.

Regard ampliations as rectangular maps from H ⊕ QH to K ⊕ PK, with special first subspace QH in the original H and PH in the original K. Define the domain unitary J_H to be identity on (1-Q)H and [[h,q],[q,-h]] on QH ⊕ QH. Define the codomain unitary J_K to be identity on (1-P)K and transport the same block via e:QH→PH on PH⊕PH. Both lie in corners of the unitized 2-by-2 linking algebra. Let E=diag(e,e|_{QH}), A0=diag(a,-e|_{QH}), M=J_K A0 J_H. These are contractions and J_K E J_H=E, even though E need not be an isometry on the whole original domain. On the special subspace QH, E is an isometric identification with PH. Therefore the upper-left compression of (M-E)*(M-E) on QH is exactly
`h S h+4q^2=r^2 Q.`

Identify special codomain and domain via e, and partition M into [[alpha,b],[c,d]] with special subspace first, all other domain/codomain subspaces second. Set beta=Q+alpha. The column identity just proved, together with ||M||<=1, gives the three operator inequalities of the completion lemma:
`beta*beta+c*c <= R^2 Q,`
`beta beta*+b b* <= R^2 Q,`
`beta+beta* <= R^2 Q.`
Indeed expanding the first column of M-E gives alpha+alpha* = (M*M)_{11}+Q-r²Q, and row/column expansions give the bounds (the second uses (MM*)_{11}, identified via e). Thus for every t>R the same operator-valued formula from CSTAR-EXTENSION.md constructs D_t on the other subspaces with ||D_t||<=1 and error <=t. In the original special coordinates this yields V'_t mapping special QH to PH by -e, and with no cross terms, D_t on the complementary subspaces.

All computations take place inside corners of the unitized linking algebra: the alpha corner is identified using e and e*, and entries b,c,d are rectangular linking corners. Inverses and square roots are continuous functional calculus in unital diagonal corners. The new D_t is in the appropriate offdiagonal corner since multiplication by diagonal corners preserves it. Compressing J_K V'_t J_H to the original H→K corner yields v_t in X, not merely in the weak* closure. This follows either directly by closure of X under multiplication by its diagonal linking algebras plus their units, or via the 2-by-2 linking algebra itself.

## 3. Exact antipodality and norm control

As V'_t and rotators are contractions, v_t is a contraction. Similarly the compression of J_K(M-V'_t)J_H gives ||a-v_t||<=t. Choose unit vectors x_n in QH with ||h x_n||→1; then q x_n→0. On input (x_n,0), J_H gives (h x_n,q x_n). Special part h x_n goes to -e h x_n, while the complementary contribution has norm at most ||q x_n||. Rotating back, the first original codomain component thus differs from -e h² x_n by at most ||q x_n||, uniformly in all D_t. Since ||h² x_n-x_n||≤||q x_n||, we get ||(v_t+e)x_n||→0. Consequently ||(v_t-e)x_n||→2, making v_t an exact antipode.

If instead the maximal norm was ||P(a-e)||, use adjoints in the TRO X* and adjoint back. This proves the upper infimum bound for all complete tripotents in all TROs. At e=lambda-independent unit modulus phase, scalar a=lambda e gives the lower bound R by selecting approximate norm-attaining vectors for e-v and using Hilbert triangle equality quantitatively: ||(e-v)x||²+||(e+v)x||²<=4, and ||e x||→1. Therefore the infimum bound is sharp for every complex complete tripotent.

When X is weak*-closed, take a weak* cluster D of D_t in the appropriate rectangular corner (it is weak*-closed and its ball compact); all rotations and compressions are weak* continuous. The limit v lies in X, satisfies ||a-v||<=R, and the uniform x_n antipodality argument still applies verbatim. Thus exact attainment and the optimal scalar UDSP modulus hold for all complete tripotents of all W*-TROs, in particular von Neumann algebras and arbitrary rectangular B(H,K).

In the norm-closed case, choosing t=(R+2)/2 yields the common explicit modulus half the scalar modulus. This also settles the C*-algebra/TRO subclass of Problem 10.2, but not general JB*-triples lacking a TRO realization as a ternary-closed subspace. In particular no claim of general extreme-point classification for arbitrary Banach spaces is made.
