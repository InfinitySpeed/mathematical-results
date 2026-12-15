# Square-root cube collisions in every residue class

## Theorem

Fix integers m≥1 and a. There are arbitrarily large N and four distinct positive roots x,y,z,t in [N,N+O_m(sqrt(N))], all congruent to a modulo m, satisfying x^3+y^3=z^3+t^3. Moreover, for every sufficiently large N there is such a quadruple in [N,N+O_m(N^(2/3))]. Constants can be made effective by the construction. The square-root exponent cannot be reduced, even without residue restrictions, by Garaev–Garayev–Konyagin, Theorem 3. No claim is made for the sharp leading constant in each class or for Erdős #1206 itself.

The existence of collisions in any progression was already known from Dubickas–Novikas, Theorem 1.1. The conjunction of the window and the residue constraint is the result here. The Pell step below follows the published short-interval method; the added ingredient is a residue-compatible seed with nonsquare Pell coefficient and congruence tracking on a whole subsequence.

## Constructing a seed congruent to 1

Use v=m+1, H=2(v^6-1), L≡1 (mod m) large, and J=L²-6Hm². Take

    x=J+12v³mL,         y=vJ-12vmL+12vHm²,
    z=J-12v³mL,         t=vJ+12vmL+12vHm².

All are 1 modulo m, are positive for large L, and satisfy the identity. To see the identity directly, put P=(1,v,1,v), s=Hm/L, W=(v²,-1+s,-v²,1+s), and F(X)=X1³+X2³-X3³-X4³. The linear coefficient of F(P+uW) is zero, the quadratic coefficient is -12vs, and the cubic coefficient is H-6s². Taking u=12vs/(H-6s²) and multiplying by J gives the displayed quadruple. The two pair sums are distinct; since x−y and z−t have leading coefficient 1−v, neither pair is repeated for all sufficiently large L. A shared root would imply the pairs coincide, contradicting their distinct sums.

Define A=x+y, C=z+t, B=x-y, D=z-t, k=(A-C)/6=4vm(v²-1)L>0, U=B²+12k². Let d=U/C. The required Pell slope is K=1+6k/d. To verify that we may take K nonsquare, put

    α=(v-1)²,
    β=12vm(v-1)(v+1)²,
    γ=6Hm²(v+1)³/(v-1).

All are integers. Expansion, or coefficient comparison of quartics, gives
(v+1)U=C(αL²-βL+γ). Thus K=(αL²+βL+γ)/(αL²-βL+γ). Put h=β²/(2α), a positive integer. Since H=2(v²-1)(v^4+v²+1), one checks

    4αγ-β² = 48m²(v+1)^6(v-1)^4 > 0.

The product of numerator and denominator of K (even if not reduced) is S²+R, where S=αL²+γ−h and R=h(2γ−h)>0. For sufficiently large L≡1 mod m we have 0<R<2S+1. The product is strictly between consecutive integer squares, so K is not a rational square.

## Pell lift preserves every congruence

Since 4(x³+y³)=A(A²+3B²) and similarly for C,D, the collision with A=C+6k is equivalent to

    D² = K B² + (72k³/d + 36k² + 6kd),   C=(B²+12k²)/d.

Freeze k,d, write K=p/q in lowest terms, and set X=qD, Y=B. Then X²-pqY² is a fixed positive integer. Its initial solution is the seed; pq is a positive nonsquare integer. Take a positive nontrivial unit a0+b0√(pq) of norm one (Pell's theorem). Its multiplication matrix has integer entries and determinant one. Writing d=f/g in lowest terms, take a fixed power of the unit whose matrix is the identity modulo 2m q f. Such a power exists since that matrix lies in a finite invertible group. When necessary negate the signs of the initial B,D (which merely exchanges individual pair members) so that X,Y>0.

Iterate this powered unit. Then B'≡B mod 2mf, D'≡D mod 2m, and C'=g(B'²+12k²)/f remains an integer congruent to C modulo 2m. Therefore the four roots (C'+6k±B')/2 and (C'±D')/2 are integers and all remain 1 modulo m. For large iterations they are positive and distinct, since C' grows as B'² and D' as sqrt(K) B'; a shared root between pairs would again force equal sums. If M is their minimum, M≈B'²/(2d), and their spread is O_m(sqrt(M)). The successive minima tend to infinity and have bounded multiplicative gaps; both facts follow from multiplying by a fixed real unit >1.

For x≡a mod m, take a fixed positive multiplier in class a; scaling preserves the collision and the square-root order along an infinite subsequence. For all sufficiently large N, choose a seed minimum M of the lifted 1-class family between N^(2/3) and C_m N^(2/3) using the bounded multiplicative gaps. Choose the smallest positive multiplier ℓ≡a mod m with ℓM≥N. The excess at the minimum is less than mM, and the full spread is O_m(ℓ sqrt(M)) = O_m(N/sqrt(M)+m sqrt(M)). Both are O_m(N^(2/3)). This establishes the every-N statement, without asserting a uniform-in-m constant.

## A residue-sensitive obstruction at the lower end

Let H0 be the diameter, M the minimum root, and assume without loss A>C (equal sums and equal pair sums would make the unordered pairs coincide). Since n³≡n modulo 6, 6 divides A−C. Writing all roots as a+mr, reduce the identity modulo m² and divide by m to obtain m | 3a²((A−C)/m). Thus A−C is a multiple of Δ=lcm(6,m²/gcd(m,3a²)), including gcd(m,0)=m. Finally
C D²=A B²+(A³−C³)/3≥(A−C)C², so H0²≥D²≥2ΔM. In particular for gcd(m,6a)=1 one cannot take a square-root coefficient smaller than sqrt(12)m, regardless of how late the interval starts. This does not claim the displayed constant is sharp.

## Checks and boundaries

See verify.mjs for exact BigInt replay. The symbolic tangent and Pell proofs are independent of finite tests. These are collision constructions, not bounds on how large an arbitrary Sidon subset may be. In particular there is no implication that every positive-density root set contains one of the constructed quadruples.
