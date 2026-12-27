# Extension: unital C*-algebras and von Neumann algebras

The scalar modulus gives the optimal distance **infimum bound** at every unitary of every unital C*-algebra. In every von Neumann algebra the bound is attained at every unitary. In particular the dimension-independent UDSP modulus
`(2-sqrt(4-epsilon^2))/2`
works at all unitary extreme points of arbitrary unital C*-algebras, and the sharp scalar modulus works at all unitary extreme points of von Neumann algebras. This does not by itself settle every JB*-triple or arbitrary nonunitary complete tripotent in Problem 10.2.

## Operator-valued completion lemma

For a contraction M=[[alpha,b],[c,d]] relative to a decomposition of Hilbert modules or the 2-by-2 matrices over a unital C*-algebra, put beta=1+alpha. Suppose
`beta* beta+c* c <= R^2 I,`
`beta beta*+ b b* <= R^2 I,`
`beta+beta* <= R^2 I.`
For t>R define
`D=d+c beta* (t^2 I-beta beta*)^{-1} b.`
Then D is a contraction and ||M-(-I direct-sum D)||<=t. To show contractivity put Z=beta* (t^2 I-beta*)^{-1}. The latter inverse exists: Re(t^2 I-beta*)>= (t^2-R^2/2)I>0 (bounded operator and adjoint bounded below, hence invertible). Calculation of (t^2 I-beta*)(t^2 I-beta*)* and the corresponding quadratic form gives ||Z||<=1: more directly, for X=t^2 I-beta*, X*X-beta beta*=t^4 I-t^2(beta+beta*)>=0, so Z*Z<=I by congruence with X^{-1}. (The use of beta beta* here is beta*'s adjoint times itself.) Also I-alpha Z=(t^2 I-beta beta*)(t^2 I-beta*)^{-1} and Z(I-alpha Z)^{-1}=beta*(t^2 I-beta beta*)^{-1}. For input y, solve X0=Z(alpha X0+b y). Such solution exists since I-Z alpha invertible by the preceding formula and the standard I-AB/I-BA identity. Contractivity of Z gives ||X0||<=||alpha X0+b y||, and contractivity of M yields ||D y||<=||y||. This argument may be checked in any faithful Hilbert-space representation.

For the error norm scale gamma=beta/t, with defect operators L=(I-gamma gamma*)^(1/2), K=(I-gamma* gamma)^(1/2). Both invertible. Write B=L^{-1} b/t, C=c K^{-1}/t, so B,C contractions by hypotheses. Then the error divided by t is the product
`diag(I,C) [[gamma,L],[K,-gamma*]] diag(I,B)`.
The Julia block is unitary, from L gamma=gamma K by functional calculus, and the bottom-right entry agrees with -c beta*(t^2 I-beta beta*)^{-1}b. Thus its norm is at most one.

## Cutoff dilation

Let A be a unital C*-algebra, a a contraction, r=||a-1||. Cases r=0 and 2 are immediate, so assume 0<r<2. Set R=sqrt(4-r^2), S=(a-1)*(a-1). Define
`h = R (4I-S)^{-1/2}, q=(I-h^2)^{1/2}.`
These commuting positive contractions belong to A. The expression is legitimate because S<=r^2 I<4I; h attains spectral norm 1. Define the unitary
`J=[[h,q],[q,-h]], M=J diag(a,-1) J.`
Then M is a contraction. Directly,
`[(M-I)*(M-I)]_{11}= h S h +4 q^2 = r^2 I`
by the definition of h. Writing M in blocks, the same expansion as in the scalar/vector proof gives
`beta*beta+c*c = 2(I+(M*M)_{11})-r^2 I <= R^2 I,`
`beta beta*+b b* = 2I+(M*M)_{11}+(MM*)_{11}-r^2 I <= R^2 I,`
`beta+beta* = 3I+(M*M)_{11}-r^2 I <= R^2 I.`
Apply the lemma for any t>R. Compress J diag(-1,D_t) J to its first corner:
`v_t=-h^2+q D_t q.`
It is a contraction, and ||a-v_t||<=t by compression. Also ||v_t-1||=2: in a faithful representation take unit vectors with ||h x|| tending to 1, hence ||q x|| tending to zero. The expectation of v_t at these vectors tends to -1, uniformly in all contractions D_t. Thus every v_t is an exact antipode. The desired sharp infimum bound follows as t decreases to R. Taking t midway from R to 2 proves a common positive UDSP modulus even without attainment. At a general unitary e apply left multiplication by e*.

If A is a von Neumann algebra, take a weak* cluster point D of D_t in its weak* compact operator ball. Separate weak* continuity of multiplication by h and q gives the corresponding weak* limit v=-h²+qDq; norm lower semicontinuity yields ||a-v||<=R. The same uniform approximate-vector argument proves ||v-1||=2. Hence the bound is attained in this setting.

For a scalar phase a=lambda 1, any v with ||v-1||=2 admits approximate unit vectors in a faithful representation with (v-1)x near norm2; the Hilbert-space equality inequality gives ||(v+1)x|| tending to zero. Therefore ||a-v||>=|lambda+1|=R; this proves sharpness of the distance bound even without norm attainment.

**Scope:** only unitary e in general C*-algebras; in a finite-dimensional C*-algebra every extreme contraction is unitary. Complete tripotents which are not unitary, and general JB*-triples, are not settled by this argument. For B(H,K), a non-norm-attaining extreme isometry/coisometry can also achieve the exact scalar bound using the same amplification with auxiliary isometry (the first corner maps between distinct domain/codomain modules) followed by weak* compactness, as detailed in the rectangular addendum if present.
