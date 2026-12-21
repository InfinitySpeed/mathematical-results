# An explicit strict perimeter gap for dyadic small polygons

**Scope.** This is an upper bound on the best attainable perimeter, not a better polygon. For n=128 the unconditional gap below the classical ceiling lies between 3.35e-107 and 3.943e-44. The lower endpoint is tiny and does not substantially localize the optimum. The exact maximum remains open. See [the literature gate](STATE-OF-THE-ART.md); the Mossinghoff survey DOI in that initial note should read [10.1007/s00454-006-1238-y](https://doi.org/10.1007/s00454-006-1238-y). Near-regular stability, sign reconstruction and residual filtering already occur in [Guo–Luo](https://arxiv.org/abs/2608.08001v2). The explicit bound here uses a global cyclotomic norm and does not require circle saturation, reflection symmetry, or code enumeration.

## Theorem

For n=2^s >=4, let U=2n sin(pi/(2n)). Every convex polygon P with at most n vertices and diameter at most one satisfies

    U - per(P) >= min( 1/(100 n^3),
       [225 * 2^(n-1) / (n^4 (15+4n)^2)] * [(n-2)/n^2]^((n-2)/2) ).

At n=128 the second expression is greater than 3.35e-107. At n=128, any polygon at least as good as [Petkov's explicit construction](https://hexagonmath.org/2612.02975v1) has at least eleven sign transitions in the antiperiodic sense defined below. This last assertion is computationally certified, not required for the theorem.

## Proof of the unconditional bound

Write delta=U-per(P) and a=pi/n. It suffices to treat delta<1/(100 n^3). A degenerate P has perimeter at most 2, so P is nondegenerate. Its centrally symmetric difference body Z=P-P lies in the closed unit disk, has at most 2n vertices, and has perimeter 2 per(P) by the width formula. If Z has at most 2n-2 vertices, the Cauchy formula and concavity of sin(t/2) give per(P)<=U_(n-1). For V(t)=2t sin(pi/(2t)), write y=pi/(2t). Then V'(t)=2 integral_0^y u sin(u) du >=4 y^3/(3 pi) on [n-1,n]. Thus U-U_(n-1)>= pi^2/(6n^3)>1/(100n^3). So Z has 2n genuine vertices. In this case P has n edges and none of their undirected directions can repeat: the edge merge of P and -P would otherwise give fewer than 2n edges for Z.

Label Z cyclically, with z_(j+n)=-z_j. For vertex z_j let omega_j and eta_j be the width and midpoint angle of its outward normal cone. Then omega_(j+n)=omega_j, eta_(j+n)=eta_j+pi when angles are unwrapped, and sum_(j<n) omega_j=pi. Integrating the support function on each cone gives

    per(P) = 2 sum_(j<n) sin(omega_j/2) Re(z_j exp(-i eta_j)).

The factor 2 comes from integrating cosine on a single cone. Each opposite cone makes the same contribution to per(Z), and per(Z) is twice per(P).

For f(x)=sin(x/2), the tangent defect f(a)+f'(a)(x-a)-f(x) is at least (x-a)^2/(12n) for 0<=x<=pi. Indeed -f''(t)=sin(t/2)/4 >=t/(4pi). For x<=a integrate against (t-x) from x to a to get at least a(a-x)^2/(12pi); for x>=a integrate against (x-t) from a to x to get at least a(x-a)^2/(8pi). The support term Re(z_j exp(-i eta_j)) cannot exceed 1 since |z_j|<=1. Since the linear tangent terms sum to zero, it follows that

    sum_(j<n) (omega_j-a)^2 <= 6n delta.

In particular every omega_j>=a/2 under the small-deficit assumption. Since sin(omega_j/2)>=1/(2n), the same identity gives

    sum_(j<n) |z_j-exp(i eta_j)|^2 <= 2n delta,

using |z-e^{i eta}|^2<=2(1-Re(z e^{-i eta})).

Put w_j=omega_j-a. Choose a rotation t such that d_j=eta_j-ja-t has mean zero on the n-cycle. It satisfies d_(j+1)-d_j=(w_j+w_(j+1))/2. On the nonconstant discrete Fourier modes the ratio of these operators has magnitude |cot(pi k/n)|/2 <= n/(2 pi). Parseval and the Lipschitz bound |exp(ix)-exp(iy)|<=|x-y| therefore give

    ||z_j - exp(i(t+ja))||_2 <= (sqrt(2n) + n sqrt(6n)/(2pi)) sqrt(delta).

The half-list edges e_j=z_(j+1)-z_j, with z_n=-z_0, represent the n antipodal edge pairs of Z. Each edge of P is one of ±e_j, so there are signs c_j in {-1,1} for which sum c_j e_j=0. For the regular half-list its residual, up to rotation, is R=(zeta-1) C(zeta), where zeta=exp(i pi/n) and C(X)=sum c_j X^j. The difference between the two residuals is a linear combination of vertex differences with coefficients a_0=-c_(n-1)-c_0 and a_j=c_(j-1)-c_j for j>0. All |a_j|<=2. The preceding 2-norm inequality implies

    |R| <= n(2 sqrt(2) + n sqrt(6)/pi) sqrt(delta)
        <= n(3+4n/5) sqrt(delta).

Since n is a power of two, zeta has minimal polynomial X^n+1. Write Q(X)=sum_(c_j=-1) X^j. Then C(zeta)=2/(1-zeta) * (1-(1-zeta)Q(zeta)). The first factor is integral (the geometric sum), and the second is a nonzero algebraic integer: it is 1 modulo the proper ideal (1-zeta), whose norm is Phi_(2n)(1)=2. The absolute norm of C(zeta) is therefore at least 2^(n-1), since the norm of the first factor is 2^(n-1). The two principal complex conjugates of C have the same modulus. The sum of squares of all n conjugate moduli equals n^2 by orthogonality of the shifted root-of-unity frequencies. Applying AM–GM to the other n-2 squared moduli yields

    |C(zeta)|^2 >= 2^(n-1) * [(n-2)/n^2]^((n-2)/2).

Finally |zeta-1|=2 sin(pi/(2n)) >=3/n for n>=4 (use sin(t)>=t-t^3/6 and 3.14<pi<22/7). Combining both bounds on |R| gives the claimed strict gap. The large-deficit regime is handled by the minimum.

## Sparse transitions at n=128

The nonzero a_j above have magnitude 2. They occur at ordinary sign changes with the antiperiodic seam c_(-1)=-c_(n-1), alternate in sign, and number k is odd. Cyclically shifting indices in the quotient by X^n+1 preserves the magnitude of the evaluation at zeta and allows one transition at zero. A global negative sign makes it +2. Thus, for k=2h+1, the normalized residual is

    R/2 = 1 - zeta^j1 + zeta^j2 - ... + zeta^j(2h)
    with 0<j1<...<j(2h)<128.

For k=1 its magnitude is exactly one. For k=3,5,7,9, the two verification programs split the signed sum into two h-tuples and scan an integer coordinate window, then test the other coordinate and strict separation between the two ordered index tuples. The fixed-point grid encloses each real/imaginary coordinate in [b,b+2]/10^14 by rational Machin and Taylor intervals. A truly small residual with both coordinates <= (10^6-16)/10^14 in magnitude cannot be discarded by either filter. Neither coordinate order found a candidate. The split represents exactly binomial(127,2h) possibilities in each profile, 1,345,525,958,676 in all, without literally enumerating every pair. In contrast, the upper residual bound for any polygon with delta<4e-44 is less than 2.7e-18. Hence all k<=9 are excluded among competitive polygons. No other profiles or optimality claimed. The public witness itself has k=61, independently read from its exact difference body.

## Audit

The rational grid and integer searches certify the finite statement. Verification also includes 376 exact negacyclic norms with a high-precision product-of-conjugates replay, 7,007 tangent and 387 near-regular geometry numerical diagnostics, and an independent integer readback of Petkov's appendix: 8,128 diameter pairs and 16,128 supporting-line tests, difference-body hull of 256 vertices, and a rational deficit bracket below 3.942892261996575e-44. No numerical diagnostics are used as proof. These checks do not establish priority, and there is no improved construction. 
