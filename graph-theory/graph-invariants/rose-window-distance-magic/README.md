# Distance-magic Rose window graphs: reduction to one arithmetic family

We determine the zero-character spectrum of every tetravalent Rose window graph, without vertex-transitivity assumptions, and classify the ordinary distance-magic graphs outside one explicit family.

For n≥3 and 0<a,r<n, r≠n/2, let R_n(a,r) have vertices u_i,v_i indexed modulo n, with edges u_i u_{i+1}, v_i v_{i+r}, u_i v_i, and v_i u_{i+a}. A distance-magic labeling is a bijection to the odd interval 1−2n,3−2n,…,2n−1 whose open-neighborhood sums are all zero. Write U_i and V_i for the two label sequences.

**Theorem.** For every prime power q that is the full power of its prime dividing n, consider the conditions

$$
r\equiv\pm1\pmod q,\qquad a\equiv\pm2\pmod q
$$

with independent signs on each prime power. Call their conjunction C. Every graph satisfying C is distance magic. Every graph not satisfying C is not distance magic, except possibly when n=8U with U odd and divisible by 3, r≡±5 (mod 24), a≡±8 (mod 24), and the same local conditions hold at all odd full prime powers dividing n. Call the latter family A. The theorem leaves ordinary distance-magic existence inside A open; some cases are already known impossible. No assumption of vertex or edge transitivity is imposed.

This advances the Rose-window classification question in [1, §5, Problem 5.14] and the earlier Problem 5.3 cited there. Rozman's paper classifies three edge-transitive families and identifies the ordinary open case in family (iii). The separate Lean work [4] excludes self-reverse labelings of family (iii), but explicitly leaves ordinary existence open. We do not claim that result or solve the remaining ordinary family.



## 1. Three rational cosines summing to one
Let A,B,C be rational multiples of π and cos A+cos B+cos C=1. The unordered multiset of three real cosine values is one of:
(i) {1,x,−x}, x a rational-angle cosine;
(ii) {1/2,1/2,0};
(iii) {cos(π/5),−cos(2π/5),1/2}.
Proof: normalize each cosine to signed cosine of an angle in [0,π/2], combining duplicates. Rational cosine values are 0, ±1/2, ±1 by Conway–Jones 1976 Theorem7 (or elementary algebraic integrality). If one value 1 (or −1), case(i) follows. If all rational, the only other case is(ii). If a pair of irrational terms cancels, the remaining value must be1. If exactly two noncanceling irrational terms occur, they form a rational relation after removing the rational third; Theorem7 implies the golden pair, with equal absolute opposite coefficients and value ±1/2, forcing the positive case and third 1/2. If all three irrational and two normalized angles coincide, either cancel or yield coefficients 2 and1 (or a single nonzero coefficient), which cannot give a rational relation by Theorem7. If all three normalized irrational angles distinct and minimal, Theorem7's three-term list has coefficients ±1 and rational value 0 or ±1/2, not1. If some proper subset is rationally dependent with rational value, it must be the golden pair. In that case if their actual signs oppose, the pair sum is rational ±1/2, contradicting irrationality of third. If actual signs agree, their sum is ±√5/2. Then twice the third cosine equals 2∓√5, one of whose conjugates exceeds 2; impossible because every algebraic conjugate of twice a rational-angle cosine lies in [−2,2]. This covers all cases, without assuming the entire three-term relation minimal. Source inspected original scan p238 Theorem7, https://mathweb.ucsd.edu/~tgrubb/trig_dio.pdf ; DOI https://doi.org/10.4064/aa-30-3-229-240. The cosine lemma itself is a corollary of classical prior art, not claimed novel.

## 2. Exact zero-character theorem
For arbitrary n≥3 and any valid a,r, an order-d character (d|n) is admissible iff at least one of:
1. r≡±1 and a≡±2 (mod d), independent signs.
2. 4|d, a≡d/2, and r≡d/4 or3d/4 (mod d). For d=4, ANY r is allowed if a≡2.
3. d=24, r≡±5, a≡±8 (mod24).
4. d=30, r≡±4, a≡±6 (mod30).

Proof: diagonalizing the two layer equations on a character gives the Hermitian matrix with diagonal 2cos θ, 2cos(rθ) and off-diagonal entries 1+exp(−iaθ), 1+exp(iaθ). Its determinant vanishes precisely when cos((r+1)θ)+cos((r−1)θ)−cos(aθ)=1, θ=2π/d (primitive root may be sent to this root by a Galois automorphism). Apply the lemma. If one of the first two cosines equals1, r≡±1 and equality of the remaining two yields a≡±2. If third equals1, a≡d/2 and sum of first two is 2cos(rθ)cosθ=0, giving case2. Conversely these directly satisfy identity.

For rational multiset(ii), if the third term is0, both first two exponents are ±d/6, whose difference2 implies d|12; but matching sign difference ±d/3 requires d=6 (and d divisible4 for third zero is incompatible). Equivalently finite check among divisors12 suffices. If third is1/2, a≡±d/3, and one first exponent is ±d/4, other ±d/6. Thus 12|d and d|24 from their difference2, giving d12 or24. Direct residue check leaves only d24 r=±5,a=±8. For golden multiset(iii), first two exponents are any two distinct signed fractions from {1/10,3/10,1/6} of d; third value, after sign reversal, corresponds respectively to exponent fractions ±2/5, ±1/5, ±1/3 (cos π/5 negation = cos4π/5; negation of −cos2π/5 = cos2π/5). In all assignments d multiple30, and d divides60 because difference of the first two signed fractions has denominator30 and equals2/d mod1. Checking d30,60 gives exactly d30 r=±4,a=±6. These finite residue checks can also be performed directly using the accompanying exact cyclotomic checker.

The two layer projections of the kernel are determined too: in case2 for d>4, cosθ≠0 and off-diagonal entries vanish, so this gives only HUB modes with zero rim component. For d4,a2, the rim mode exists for every r; hub mode exists iff r odd. In cases1,3,4 the kernel has nonzero both components, including double-null d4 when both diagonal zero. This supplies exact spectral rank and all zero-eigenspace coordinates by standard 2×2 block diagonalization.



## 3. Necessary and sufficient conditions outside two candidate families
Call generic CRT condition C: at every full prime power q dividing n, r≡±1 modq and a≡±2 modq (independent signs per q). If C holds, ordinary distance magic exists, without transitivity assumption. Write n as the product of its distinct prime-power factors q_j, choose ε_j∈{−1,1} with a≡2ε_j modulo q_j, and define W_j as the product of the preceding q's. Put
$
U_i=-(2n-1)+2\sum_j W_j (i\bmod q_j),
\qquad
V_i=(2n-1)-2\sum_j W_j ((i+\epsilon_j)\bmod q_j).
$
Each residue is taken in [0,q_j−1]. By CRT and mixed-radix notation, the rim labels are all the negative odd labels and the hub labels all the positive odd labels. In each digit the shifts i−1 and i+1 coincide, as an unordered pair, with i+ε_j and i−a+ε_j because a≡2ε_j. The rim equation follows. For the hub equation, shifts i±r+ε_j reduce to i+ε_j±1, which are exactly i and i+a in some order. Hence both neighborhood sums are zero.

Necessity outside exceptions: rim injectivity requires the least common multiple of all character orders that can occur nontrivially in the rim to be n; otherwise every rim coordinate sequence in the kernel has smaller period. The same holds for the hub. Generic orders cover a prime power precisely if C holds there. Special d4 mode cannot evade C at full 2-power: if r odd then it already meets C on4, if r even hub mode missing, and all hub-only case2 orders with 2-adic valuation2 require r odd. If neither exceptional order occurs, and n is even with r even, then for v₂(n)=1 none of the generic characters of even order is admissible and there are no quarter-turn characters. For v₂(n)=2 only the rim can carry order 4; for v₂(n)>2 the rim cannot carry the full 2-power. In every case one layer lcm fails. All n odd have generic only. Hence C necessary when no exceptions.

If d24 occurs: r odd, a divisible8, so generic orders cannot carry full 4 or8, and rim lcm requires n has 2-valuation exactly3. Odd full powers must satisfy C: d24 supplies 3 only at exponent1, but r≡±5, a≡±8 already satisfy C modulo3. Thus remaining exceptional A is n=8U, U odd multiple3, r≡±5 mod24, a≡±8 mod24, and C at every odd prime-power factor. The admissible edge-transitive family (iii) from Rozman's result lies here.
If d30 occurs: r even, a divisible6 and a≡±1 mod5. Generic orders cannot carry2,3,5 (since r even fails mod2 and a fails mod3,5). Rim lcm gives v3(n)=v5(n)=1, and v2(n)≤2 (type d4 may supply4); hub lcm rules out v2(n)=2 because r even and all case2 orders with exact 2-valuation2 require r odd. Thus n=30T, gcd(T,30)=1, r≡±4 mod30, a≡±6 mod30, and C at every prime-power of T. Call this exceptional B. This is a candidate family in the general Rose-window classification. A,B cannot overlap due opposite parity of r.



## 4. Excluding the order-30 candidate
Suppose n=30T, gcd(T,30)=1, r=±4 mod30, a=±6 mod30, and each prime power of T satisfies local r=±1,a=±2 independently. Then R_n(a,r) is not distance magic.

Proof. From the exact character classification, the only nontrivial admissible orders are generic divisors of T and the exceptional 30 (all 3-,5-,2-factors are blocked generically, and no order divisible4). There are no hub-only characters. For the generic characters, group the prime powers of T by the two signs (r,a), forming four coprime factors. Every admissible generic order divides one group factor; this follows because the required signs are uniform modulo that order (the prime powers of T are odd≥7, so the signs do not overlap). Thus the rim generic part A(i) is a sum of arbitrary functions on the four independent group coordinates, plus a constant. For a character supported in the a-sign ε group, the hub coordinate is the negative of the rim coordinate shifted by ε (direct 2×2 equations; cosθ≠0 at odd order). Consequently the generic hub part is −A(i+c), where c≡ε on each corresponding group factor by CRT. Constants satisfy the same relation; hence the multisets of generic centers are A and −A.

Write full labels U_i=A(i mod T)+B(i mod30), V_i=−A((i+c) mod T)+C(i mod30), where B,C are real primitive-30 Fourier combinations. Their values are integers: shifting by 15T leaves A fixed and negates B (T odd), so A,B are half sum and half difference of two odd labels. The same applies to C. All B_i have the same parity by CRT: for a fixed center every B_i occurs in an odd label. Primitive-30 modes obey B_i+B_(i+10)+B_(i+20)=0, so that common parity is even. Likewise C even. Every A_i is therefore odd (and nonzero).

Use formal Laurent polynomials P(z)=sum_{j=0}^{T−1} z^{A_j}, F(z)=sum_{j=0}^{29} z^{B_j}, G(z)=sum_{j=0}^{29} z^{C_j}. Here coefficients record multiplicities, no uniqueness assumption. The entire label polynomial equals
L(z)=P(z)F(z)+P(z^-1)G(z)
by gcd(T,30)=1 and the permutation of centers; F and G are symmetric under z↦z^-1 because primitive-30 modes are negated by shift15. The target label interval is also symmetric. Subtract reflected equation:
(P(z)−P(z^-1))(F(z)−G(z))=0.
The Laurent polynomial ring over integers is a domain. P is not symmetric: its T terms are odd nonzero centers and T is odd, so symmetric multiplicities would force even cardinality. Hence F=G exactly.

Put f_i=B_i/2∈Z. Since f_(i+15)=−f_i and f_i+f_(i+10)+f_(i+20)=0, mod2 the first15 residues partition into five 3-cycles each with even sum. Therefore sum_{i=0}^{14} f_i² is even. It follows that sum_{i=0}^{29}B_i²=8 sum_{i=0}^{14} f_i² is divisible16. As F=G, the same quadratic sum occurs for C. Both B,C have mean zero. Thus total squared labels are
60 sum_j A_j²+2T sum_i B_i² ≡ 60T ≡28T (mod32),
using every A_j odd (odd squares are 1 modulo8; 60*8=480 divisible32).
But the sum of squares of all 60T prescribed odd labels from 1−60T to 60T−1 is
60T((60T)²−1)/3=20T(3600T²−1) ≡12T (mod32),
because T odd. Difference16T is nonzero modulo32. Contradiction.

This is fully general for family B, and independent of the precise relation between the two primitive-30 eigensequences except shared dimensions and their Fourier orders. No need for explicit eigenvector ratios. The obstruction in fact works for any labeling bijective to that interval with this two-center-convolution Fourier structure. Only family A remains. We do not settle ordinary labeling existence in it; the self-reverse question for the edge-transitive subfamily was resolved separately by trureturing [4].

## 5. Counting the unresolved parameter tuples

Count ordered valid parameter tuples (n,a,r), not isomorphism classes, through n≤X. Let C(n) be number of generic CRT tuples and A(n) the remaining non-generic possible tuples of character24 family. Our theorems classify all outside A: every C tuple distance magic, every other excluded.

Write n=2^e U with U odd. For n≥3, C(n)=g(e)·4^{ω(U)} where g(0)=g(1)=1, g(2)=2, g(e)=4 for e≥3. This follows from independent local signs; at modulus2 both pairs of signs coincide, at modulus4 signs for a coincide but r signs distinct. The residues are valid for n≥3 (the excluded small n do not affect the asymptotics). For A, A(n)=4^{ω(U)} exactly when e=3 and 3|U, zero otherwise.

Let S(X)=sum_{U≤X, U odd}4^{ω(U)}. Standard divisor-sum convolution gives S(X)∼K X(log X)^3 for positive K: Dirichlet series for 4^{ω(U)} restricted odd is ζ(s)^4 H(s) with H(s)=(1−2^(−s))^4 ∏_{p odd}(1+3p^(−s))(1−p^(−s))^3 absolutely convergent at Re s>1/2. The local factors are 1+O(p^(−2Re s)). Convolution with the 4-divisor function, whose summatory is X(log X)^3/6+O(X(log X)^2), and absolute convergence at s=1 yield K=H(1)/6. Restrict to divisible-by-3 odd U by subtracting the nondivisible sum; the local Euler factor at3 is (1+3/3)/(1−1/3)=3, so exactly 2/3 of the leading term comes from U divisible3.

Summing over e gives
sum_{n≤X} C(n) ∼ K X(log X)^3 [1+1/2+2/4+4 sum_{e≥3}2^(−e)] = 3 K X(log X)^3.
The sum over e can be justified by dominated convergence: standard divisor-sum upper S(Y)≤C Y(1+log Y)^3 and geometric tails. Meanwhile
sum_{n≤X} A(n) ∼ (1/8)(2/3)K X(log X)^3=K X(log X)^3/12.
Thus A/C→1/36 and A/(A+C)→1/37≈2.7027%. Of the still mathematically possible ordered tuples, 36/37≈97.2973% are constructively classified as distance magic, only 1/37 remain open. Relative to all valid ordered (n,a,r) tuples through X (Θ(X³)), the unresolved proportion is O(log³X/X²)→0. This is an asymptotic count of parameter tuples; it is NOT a claimed percentage of a proof, probability of conjecture truth, or fraction of nonisomorphic graphs. It does not settle any particular A tuple.


## Reproduction and references

- `node verify_all_characters.js` independently checks the exact cyclotomic residue identity and arithmetic classification through character order 800, using integer polynomial arithmetic. This enumerates the result set for 170,986,800 residue pairs without floating trigonometry.
- `node verify_crt_labels.js` verifies the explicit CRT construction, bijection, and all neighborhood sums for 13,010 generic ordered tuples with n≤750. Its additional reflected-label checks concern auxiliary self-reverse constructions, not used in the theorem.
- `node verify_exceptional_structure.js` supplements the order-30 moment calculation with finite integer checks; its order-24 packet checks explore the open family and are not an existence proof.

1. K. Rozman, [Self-reverse distance magic labelings of tetravalent graphs](https://arxiv.org/html/2612.00348v1), arXiv:2612.00348v1, especially Section 5.
2. J. H. Conway and A. J. Jones, [Trigonometric Diophantine equations (On vanishing sums of roots of unity)](https://doi.org/10.4064/aa-30-3-229-240), Acta Arithmetica 30 (1976), 229–240, Theorem 7 ([scan](https://mathweb.ucsd.edu/~tgrubb/trig_dio.pdf)).
3. I. Kovács, A. Malnič, D. Marušič, Š. Miklavič, [Transitive group actions: (im)primitivity and semiregular subgroups](https://doi.org/10.1007/s10801-014-0556-z), J. Algebraic Combin. 41 (2015), 867–885.
4. trureturing, [Self-reverse distance magic labelings in Rose window family (iii)](https://github.com/the-omega-institute/trureturing/blob/267bae4b8f2ec5075880e0dfa8edfdbf5c8dd6a6/Problems/rozman-2026-rose-window-self-reverse.md), companion Lean proof of self-reverse exclusion only.
5. I. Kovács, K. Kutnar, D. Marušič, [Classification of edge-transitive rose window graphs](https://doi.org/10.1002/jgt.20475), J. Graph Theory 65 (2010), 216–231.
6. P. Kovář, K. Rozman, P. Šparl, [Self-Reverse Labelings of Distance Magic Graphs](https://doi.org/10.1007/s40840-026-02042-4).

The Fourier method and the rational-angle identity are classical. We make no claim of worldwide priority or external peer review. AI assistance was used in proof development and independent checking.
