# Background: matrix and trace-class estimates (known results)

## Scope and baseline

Antonio M. Peralta and Pedro Saavedra, *Double spheres, measures of eccentricity, partial isometries and tripotents*, arXiv:2612.39683v1 (23 December 2026), §10 Problems 10.1 and 10.11, https://arxiv.org/html/2612.39683v1. Problem 10.1 asks whether the scalar modulus works for nonnormal matrices. Proposition 9.14 gives (2-\sqrt{4-\min(\varepsilon^2/2,1)^2}), only order ε^4 near zero. Remark 9.15 gives the scalar modulus for normal relative matrices. Problem 10.11 asks whether trace-class spaces have a dimension-independent uniform double-sphere property. Proposition 9.13 concerns scalar L1, not trace class. Earlier public matrix and trace-class proofs are credited in the main README. This independent derivation is supporting material only; historical priority is not claimed.

For an extreme norm-one element e, write A(e)={v in B: ||v-e||=2}; any such v automatically has norm one. A modulus δ means that ||a-e||>=ε and ||a||<=1 imply existence of v in A(e) at distance <=2-δ(ε).

## Theorem 1 (matrix norm)

In every complex matrix algebra, with operator norm, the optimal modulus is
`delta(epsilon)=2-sqrt(4-epsilon^2)`
for all 0<epsilon<=2. In fact for any contraction a and unitary e,
`dist(a,A(e))^2 + ||a-e||^2 <= 4`,
and the distance bound is attained by an explicitly constructed antipode. The construction applies equally to real matrices, rectangular operators at an isometry or coisometry, and arbitrary Hilbert-space operators when the norm of a-e is attained.

**Proof.** Reduce to e=I by left multiplication. Let x be a unit vector attaining r=||(a-I)x||=||a-I||. If r=2, a itself is an antipode; if r=0 use -I. Write a in blocks relative to span{x}:
`a = [[alpha,b],[c,d]], beta=1+alpha, t^2=4-r^2.`
Here b is a row, c a column. Put p=||a x||^2 and q=||a* x||^2; p,q<=1. The identities
`2 Re alpha = p+1-r^2;`
`|beta|^2+||c||^2 = 2+2p-r^2 <= t^2;`
`|beta|^2+||b||^2 = 2+p+q-r^2 <= t^2;`
`2 Re beta=3+p-r^2 <= t^2`
are immediate by expanding the squared norms. Let Delta=t^2-|beta|^2. If Delta=0 then b=c=0 and v=-1 direct-sum d works. Otherwise set
`z=conj(beta)/(t^2-conj(beta)), D=d+c conj(beta)b/Delta.`
The denominator t^2-conj(beta) is nonzero since t>0 and 2Re beta<=t^2. Moreover |z|<=1 by that same inequality, and 1-z alpha=Delta/(t^2-conj(beta)) is nonzero. Hence D=d+c z/(1-z alpha) b is a contraction: for arbitrary y put X=z(αX+b y), so that |X|<=|αX+b y|; the original contraction bound on (X,y) then gives ||cX+d y||<=||y||. This lower output is D y.

The contraction v=(-1) direct-sum D satisfies vx=-x. Its error E=a-v has bottom-right block -c conj(beta)b/Delta. Write gamma=beta/t, s=sqrt(1-|gamma|^2), B=b/(t s), C=c/(t s). The row/column bounds ensure ||B||,||C||<=1. Then E/t factors as
`diag(1,C) [[gamma,s],[s,-conj(gamma)]] diag(1,B)`.
The middle scalar 2-by-2 matrix is unitary and both other factors are contractions, including rectangular spaces. Thus ||E||<=t. For an isometric e:H->K, choose x as above and use y=e x as the first codomain vector; the identical identities hold with q=||a* y||^2. The antipode sends x to -y and is a contraction. The coisometric case follows by adjoints. In B(H,K), the extreme contractions are precisely isometries and coisometries: if both defects are nonzero one may perturb a suitable vector in each defect space (or use the standard extreme-point characterization of the concrete rectangular operator ball).

For optimality in complex matrices take a=lambda I, e=I, |lambda|=1, |lambda-1|=epsilon. Any antipode v admits a unit vector x with vx=-x (norm attainment and equality in the Hilbert-space triangle inequality). Thus ||a-v||>=|lambda+1|=sqrt(4-epsilon^2), attained by -I. The same holds for rectangular isometries with a=lambda e using a unit vector at which the distance 2 is attained. For arbitrary infinite-dimensional B(H,K) without norm attainment, applying this construction to unit vectors approaching r yields exact infimum bound and any slightly smaller modulus is valid uniformly; no general exact attainment claimed here.

## Theorem 2 (trace norm)

For every nonzero complex Hilbert space H (arbitrary dimension), C1(H) has exactly the same optimal modulus, attained for all a. More generally the upper bound holds over real Hilbert spaces and rectangular trace-class operators.

Let e=u v* be a rank-one extreme, ||u||=||v||=1. For ||a||_1<=1, put `alpha=Re <u,a v>, D=Q_u a Q_v` with Q_u=I-uu*, Q_v=I-vv*. Two complementary inequalities hold:
`||a-e||_1^2 <= 2(1-alpha+||D||_1);`
`dist(a,A(e))^2 <= 2(1+alpha-||D||_1).`
The second is constructive and exactly attained as an upper bound. Adding proves the desired result.

### First inequality

Use any unitary T (from the domain to codomain for square Hilbert spaces), write z=<u,Tv>, s=sqrt(1-|z|^2), and d_T=Re tr(T*(a-e)). When s>0, the vectors w=(Tv-z u)/s, r=(T*u-conj(z) v)/s give orthonormal bases (v,r) and (u,w) on which T is [[z,s],[s,-conj(z)]], with a unitary action on the complements. For t>=0 define W to vanish on v, map r to w, and on the remaining complement act by min(t,1)T. It is a contraction supported on Q_u and Q_v. Then tT+e-W has the special block
`[[1+t z,t s],[t s,-1-t conj(z)]]`,
whose norm is sqrt(1+2t Re z+t^2), since its columns are orthogonal and equal in norm. The complementary block has norm max(t-1,0)<=|t-1|<=that quantity. If s=0, simply choose W=min(t,1)T on the orthogonal complement and 0 at v; the same bound holds.

By trace duality and ||a||_1<=1,
`t Re tr(T*a)+alpha-||D||_1 <= Re tr((tT+e-W)*a) <= sqrt(1+2t Re z+t^2) <= 1+t Re z+t^2/2.`
The last inequality is sqrt(1+x)<=1+x/2, valid for x>=-1. Subtract t Re z and choose t=max(d_T,0), obtaining d_T^2<=2(1-alpha+||D||_1) for nonnegative d_T. The supremum of d_T over unitaries equals ||a-e||_1 even in infinite dimension: truncate a singular-value decomposition, extend the resulting finite-dimensional partial isometry to a unitary, and let trace-norm tails tend to zero. This proves the first inequality. Rectangular spaces embed isometrically in square trace class on a common larger Hilbert space for this inequality.

### Second inequality

Factor a=A B* with A,B Hilbert-Schmidt from an auxiliary Hilbert space to H and ||A||_2=||B||_2=1. The usual SVD factorization has both squared norms ||a||_1; add two distinct auxiliary columns, one nonzero only in A and one nonzero only in B, of squared norm 1-||a||_1, without changing AB*. This includes a=0.

Let W_D be the polar partial isometry of D from Q_v H to Q_u H, and extend it on the complementary kernels to an isometry or coisometry (compare their Hilbert dimensions, inject the smaller into the larger). Together with Uv=-u this yields an isometry or coisometry U with Re tr(U*a)=||D||_1-alpha. If U is an isometry, take g=U BB*. Then ||g||_1=1 and tr(U*g)=1. If U is a coisometry, take g=AA* U, again ||g||_1=1 and tr(U*g)=1 by cyclicity. Since tr(U*e)=-1, in either case ||g-e||_1=2. In the isometry case,
`||a-g||_1 <= ||A-U B||_2 ||B||_2 = sqrt(2-2 Re tr(U*a));`
in the coisometry case use ||A||_2 ||B-U* A||_2. This proves the second inequality in all dimensions, including rectangular and nonseparable Hilbert spaces, by the same cardinal-dimension extension. No compactness or limiting antipode is needed.

### Sharpness in every complex trace class

For unit modulus lambda, take a=lambda e. If g in A(e), a norm-one norming operator W for g-e satisfies Re tr(W*g)=1 and Re tr(W*e)=-1. Equality forces Wv=-u and g=W|g|, with W isometric on the support of |g|; this follows termwise from a singular value decomposition. Since W is also isometric on span(v), it is isometric on their linear span, and W(Q_v H) lies in Q_u H. Put h=<v,|g|v> in [0,1]. The diagonal scalar of g is -h, and its complementary compression has trace norm 1-h: it is W times the positive compression Q_v |g| Q_v, whose range lies in the above isometric subspace. Block pinching is trace-norm contractive (average of identity and sign-flip left/right unitary maps). Hence
`||lambda e-g||_1 >= |lambda+h|+1-h >= |lambda+1|.`
Taking g=-e gives equality. Thus for every complex Hilbert dimension, the scalar modulus is optimal. The real upper bound is valid but scalar-phase sharpness is not claimed in general real dimensions.

## Verification status

These are analytic proofs, not numerical conjectures. Separate executable verifiers check independently the scalar/algebraic construction on rational real and complex 2x2 contractions and matrix norm tests; trace inequalities are tested via independent singular-value computations in low dimensions. The proof's use of Schur transfer, Julia unitary blocks, SVD, Hilbert-Schmidt factorization, and trace duality is classical; the exact quantitative combination answering these explicitly posed problems is the candidate new result. Publication requires independent review and broader priority audit.
