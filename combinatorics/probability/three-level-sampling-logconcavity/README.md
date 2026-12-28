# Sharp log-concavity criterion for sampling a three-level population

## Main theorem
Let A,B,C be nonnegative integers and let
F_n(q) = [z^n](1+z)^A(1+z/q)^B(1+zq)^C,
0 <= n <= A+B+C. The coefficient sequences of ALL F_n are log-concave if and only if A^2 >= BC. Equivalently, the distribution of the sum of a simple random sample without replacement, from a population with B values -1, A values 0, and C values +1, is log-concave for every sample size precisely when the population multiplicities themselves are log-concave. Values zero outside support are included. Under the condition there are no internal zeros. This criterion is sharp and has no asymptotic or bounded-dimension restriction.

Application: Hwang, Jang, Oh and Oh, *Graded dimensions of Specht modules: formulas and coefficient properties*, arXiv:2612.40405v1 (24 Dec 2026), https://arxiv.org/html/2612.40405v1, Conjecture 2(2) asks for ordinary log-concavity of all hook graded dimensions at e>=3, and independently distinguished two-row shapes. Their Theorem 5.10 gives exactly F_n (up to a monomial) with M=m+n, B=floor((M+1)/e), C=floor(M/e), A=M-B-C. These satisfy A>=max(B,C) (e>=3): writing M=et+r, r in 0,...,e-1, if r<e-1 then B=C=t and A=(e-2)t+r>=t; if r=e-1 then B=t+1,C=t,A=(e-2)t+e-2>=t+1. Thus the theorem also recovers the hook assertion, established independently by the public notes linked in [the literature audit](LITERATURE.md). The claim of this note is the stronger sharp population criterion rather than priority for the hook assertion. It does NOT answer their distinct two-row assertion or Conjectures 1 and 2(1). The e=2 hook parity assertion was already proved by them.

## Proof
Write c_d=[q^d]F_n. Necessity is n=1, with coefficients B,A,C. For sufficiency, if B=0 or C=0 the coefficients are products of two binomial sequences (possibly a monomial); each binomial sequence is log-concave and the support is an interval. Assume B,C positive; then A>=1. The small A=1,2 cases are verified below; otherwise assume A>=3. All binomial coefficients with invalid integer or nonintegral lower argument are zero. All elements of the population are individually distinguishable.

**1. Grouping pairs by intersection and symmetric difference.** This Fourier grouping also occurs in the independently published hook proofs; our extension uses the retained quadratic and endpoint estimates below to establish the sharp criterion without the hook multiplicity restriction. The difference Delta=c_d^2-c_{d-1}c_{d+1} compares ordered pairs of n-subsets of scores d,d with scores d-1,d+1. Fix both the exact intersection and exact symmetric-difference sets. If a,b,c are the counts of neutral, negative and positive elements in the symmetric difference, then every pair in this group is a partition of its symmetric difference into equal-sized halves; it contributes only if the sum of scores of the two halves equals twice the score d minus twice the intersection score. Thus c-b is even, b and c have the same parity, and a is even, because the symmetric difference has even size. Let G(u,v)=(u+u^-1)^a(uv^-1+u^-1v)^b(uv+u^-1v^-1)^c. Then the group's contribution is [u^0 v^0]G-[u^0 v^-2]G, because assigning an element to the first versus second subset contributes opposite rank and score differences. By exchanging subsets [u^0 v^-2]G=[u^0 v^2]G.

Claim: every such group with a>=2, or b and c even, contributes nonnegatively. For b,c even, use Fourier orthogonality: Delta_group equals the integral over alpha,theta in [0,2pi]^2 of (1-cos(2theta)) times 2^(a+b+c) cos(alpha)^a cos(alpha-theta)^b cos(alpha+theta)^c, with normalized Lebesgue measure. Every exponent even, so pointwise nonnegative.

For b,c odd, a=2w with w>=1, remove one cos from each of b,c, and use cos(alpha-theta)cos(alpha+theta)=(cos(2alpha)+cos(2theta))/2. Let U=cos(2alpha), V=cos(2theta); the remaining even cosine factors are invariant under alpha/theta interchange and simultaneous shift of both angles by pi/2. Apart from a strictly positive constant, the integral is therefore the integral of this invariant nonnegative weight times the orbit average of (U+V)(1-V)(1+U)^w. Multiplying the orbit average by 4 gives
(U+V){ (1-V)(1+U)[(1+U)^(w-1)-(1-V)^(w-1)] + (1-U)(1+V)[(1+V)^(w-1)-(1-U)^(w-1)] }.
For w=1 this is zero. For w>=2, all outside factors except U+V are nonnegative, and each bracketed difference has precisely the weak sign of U+V. Hence the whole expression is nonnegative. In particular the group contribution is zero for a=2 and odd b,c. Thus we may discard all groups with a>=4 and obtain Delta >= Delta_0,2, where the latter retains exactly those groups whose neutral symmetric difference has size 0 or 2.

**2. Exact retained expression.** Set w_i=binom(A,i); set
T_i(D)=binom(B,(n-i-D)/2)binom(C,(n-i+D)/2)
for all integers i, including virtual indices -1,A+1, and F_i=T_i(d). The central parity is i congruent n-d mod 2 (F_i=0 on the other parity). If i has opposite parity, T_i(d-1)T_i(d+1)=F_{i-1}F_{i+1}, by swapping the two positive-count factors.

The number of ordered pairs of neutral subsets of size i,j with intersection size x is w_i binom(i,x) binom(A-i,j-x). Keeping symmetric difference 0 or 2 yields only equal i=j with combined weight w_i(1+i(A-i)), or i,j differing by two, with weight w_i binom(A-i,2) for the smaller i. Terms of odd total neutral symmetric difference cannot contribute. For a central i with 1<=i<=A-1, the cross term at i-1,i+1 in the opposite-parity sum has weight w_i i(A-i)/2 in either ordering. For an opposite-parity i with 1<=i<=A-1, the central cross sum at i-1,i+1 has weight w_i i(A-i) after both orientations. Using the identity above cancels it against that portion of the opposite-parity diagonal. The leftover expression is
Delta_0,2 = sum_{central i in [0,A]} w_i F_i^2 D_i - sum_{opposite i in [0,A]} w_i F_{i-1}F_{i+1},
where for F_i>0 set r=(n-i-d)/2, s=(n-i+d)/2 and
D_i=1+i(A-i)/2*(g_B(r)+g_C(s)),
g_K(t)=(K+1)/((t+1)(K-t+1)).
For verification: T_{i-1}(d-1) T_{i+1}(d+1)=binom(B,r+1)binom(B,r-1)binom(C,s)^2; the opposite orientation has binom(B,r)^2 binom(C,s+1)binom(C,s-1). Their sum equals F_i^2[2-g_B(r)-g_C(s)] by the binomial recurrence. If F_i=0, both products are zero (at least one of r,s is outside its interval), and we simply interpret w_i F_i^2 D_i=0. Endpoints i=0,A have D_i=1 and no cross contribution; opposite-parity endpoints use virtual F_-1,F_(A+1) in the displayed exact formula. No positive terms outside [0,A] are presumed.

**3. Diagonal domination of retained expression.** Put v_i=sqrt(w_i) F_i for central i in [0,A]. Every negative term for an interior opposite i is
w_i/(sqrt(w_(i-1)w_(i+1))) v_(i-1)v_(i+1).
The prefactor is sqrt((i+1)(A-i+1)/(i(A-i)))<=2 (each of the two factors inside the square root is at most 2). Thus each such term may be paid for by v_(i-1)^2+v_(i+1)^2. If either factor vanishes, omit the edge and pay nothing.

For K>=1 and integer 0<=t<=K, g_K(t)>=3/(K+2). For K=1, g=1; for K>=2, bound the denominator by (K+2)^2/4 and use 4(K+1)>=3(K+2). Also
1/(B+2)+1/(C+2)>=2/(A+2).
Indeed, with p=BC and S=B+C, this is equivalent to (A-2)S+4A>=2p; since A>=3, S>=2sqrt(p), and t=sqrt(p)<=A, the difference is bounded below by -2(t-A)(t+2)>=0. Therefore for every interior central i with F_i>0,
D_i>=1+3i(A-i)/(A+2)>=2 (for A>=3, i(A-i)>=A-1).
It can pay every incident interior edge, at most two. An endpoint CENTRAL i=0 or A has D_i=1 and at most one interior edge, so also suffices.

It remains to handle endpoint OPPOSITE i=0 or i=A. By sample complementation n -> (A+B+C)-n, d -> (C-B)-d, equivalently by i -> A-i and r -> B-r, s -> C-s, it suffices to analyze i=0. If F_1=0 the boundary term is zero. Otherwise put r=(n-1-d)/2,s=(n-1+d)/2; let
x=(B-r)/(B(r+1)), y=(C-s)/(C(s+1)).
These lie in [0,1]. The boundary term w_0 F_-1 F_1 divided by w_1 F_1^2 is (BC/A)xy<=Axy, by direct binomial ratio. Moreover g_B(r)>=1/(r+1)>=x and g_C(s)>=y. So D_1 is at least 1+(A-1)(x+y)/2, and the amount unspent after paying the boundary term is at least
1+(A-1)(x+y)/2-Axy.
This is nonnegative on [0,1]^2 because it is affine separately in each variable and its four corner values are 1,(A+1)/2,(A+1)/2,0. If the next interior edge (at i=2) is nonzero, then F_3>0, which forces r,s>=1 and hence x,y<=1/2. On that smaller square xy<=(x+y)/4, giving unspent amount at least 1+(A-2)(x+y)/4>=1, enough to pay that one edge. If no such edge exists, no payment is needed. The opposite endpoint i=A follows identically. For A>=3 the central nodes charged by the two endpoint edges, should both exist, are distinct (1 and A-1), so allocations do not interfere. Thus Delta_0,2>=0 and Delta>=0.

**4. Small cases and support.** Under B,C>0 and A^2>=BC, A=1 permits only (B,C)=(1,1); A=2 permits only (1,1),(1,2),(1,3),(1,4),(2,1),(2,2),(3,1),(4,1). By swapping B,C and by complementing the sample, it suffices to check n<=floor((A+B+C)/2) in (A,B,C)=(1,1,1),(2,1,1),(2,1,2),(2,1,3),(2,1,4),(2,2,2). The six cases are exhaustively verified by the finite binomial-formula check in `verify.js`; every row is LC. This settles all A. If A>=1 with B,C positive, the ordered score list consists of contiguous steps 0/1; start from the n least-weight elements and move chosen indices one at a time rightwards until reaching the n largest, maintaining distinct increasing indices. Every step changes sum by 0/1 so all intermediate integer scores occur. Consequently no internal zeros. QED.

## Sharp weighted extension
For three positive reals alpha,beta,gamma, replace the product in the main theorem by
[z^n](1+beta*z)^A(1+alpha*z/q)^B(1+gamma*z*q)^C.
Then ALL n have log-concave coefficients if and only if
A^2 >= BC * max(alpha*gamma/beta^2, beta^2/(alpha*gamma)).
If either B or C is zero, the inequality is vacuous and the statistic is binary, so its coefficient sequence differs from the original product of log-concave binomial sequences by a geometric scaling in d.

Necessity for B,C>0 follows from sample size n=1 and sample size n=N-1: complementing a weighted sample multiplies every coefficient by the product of all item weights, reverses and shifts score, and replaces the three weights by reciprocals. The two inequalities together imply A^2>=BC. For sufficiency every fixed intersection/symmetric-difference group in step 1 above gets a common positive weight independent of the half-split. Thus the sign proof remains exact. In step 2 insert the factor beta^i alpha^r gamma^s into T_i(D) with r=(n-i-D)/2, s=(n-i+D)/2, with invalid binomial indices still zero. In all multiplicative identities the total exponents of each weight on either side match because their aggregate object multiplicities are identical. Hence the exact retained quadratic expression and g factors are unchanged. Interior diagonal domination is unaffected because A^2>=BC. At the opposite-parity left endpoint, the boundary ratio is now (BC/A)(alpha*gamma/beta^2)xy <= Axy by the weighted condition; the rest of the argument is unchanged. The right endpoint follows by complement and the reciprocal condition. This proves the weighted result for A>=3.

For A=1, the only positive B,C are 1,1 and the weighted criterion forces beta^2=alpha*gamma. For A=2, normalize alpha=gamma=1 and beta=t=beta/sqrt(alpha*gamma) by positive rescalings of z and q, which preserve all LC inequalities. Put X=t^2, satisfying BC/4<=X<=4/(BC). By reflection and reciprocal sample complementation, the same six finite cases suffice as before. For n=1 the inequality is precisely 4X>=BC. For n>=2, the list below includes all nontrivial differences whose polynomial in t has negative coefficients; differences with nonnegative coefficients are automatically nonnegative. The right-hand expressions are all nonnegative in their indicated interval:
- (B,C)=(1,1), n2: (X-1)^2.
- (1,2), n2: (X-2)^2, 15X-2.
- (1,3), n2: (X-3)^2, 33X-9; n3: X(33-3X), 9(X-1)^2, 33X-3.
- (1,4), X=1, n2: (X-4)^2, 58X-24; n3: X(58-4X), (6-4X)^2, 128X-24.
- (2,2), X=1, n2: 15X-4 (twice), (X-4)^2; n3: 4(X-1)^2 (twice), -4+56X-4X^2.
This completes the weighted criterion for arbitrary positive class weights. The weights here are constant within each level; no claim about arbitrary heterogeneous weights for ordinary LC.

## Strictness (unweighted)
For A>=3 and B,C>0 satisfying A^2>=BC, every inequality at a positive coefficient is strict, except the n=1 central d=0 comparison and its n=N-1 complementary comparison d=C-B when A^2=BC. Indeed every interior ordinary budget satisfies D_i>2, and every normalized interior edge has prefactor strictly less than 2 for A>=3. The endpoints that are central have D=1 so also have positive residual whenever their coefficient is positive. Near an opposite-parity endpoint, if the interior edge exists then the residual from the bound is at least 1 and the edge charges strictly less than 1 per endpoint. If there is no such edge the lower bound of section 3 can vanish only at x=y=1, which forces r=s=0 (hence n=1,d=0 at the left or its complementary case at the right); to attain zero the boundary comparison must also have BC=A^2. The two exceptional equalities follow directly from the three coefficients B,A,C. The small A cases are fully described by the finite table; this classification makes no claim about weighted strictness. If B=0 or C=0, ordinary log-concavity at positive coefficients follows strictly from strict LC of the binomial factors whenever both neighbors are positive, and is immediate when a neighbor is zero.

## Limitation outside three levels
The analogous statement for an arbitrary log-concave population histogram is false: one copy each of scores 0,1,2,3 gives the log-concave histogram (1,1,1,1), but size-two subsets have sum-count sequence (1,1,2,1,1), not log-concave. Thus the precise three-level theorem is not a consequence of a blanket "sampling preserves log-concavity" assertion.
