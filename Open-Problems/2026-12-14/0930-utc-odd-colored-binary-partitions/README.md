# Exact two-step dilation valuations for 5, 9 and 15 colored binary partitions

Let b_c(n) count partitions of n into powers of two with c colors at each size, and
D_{c,k}(n)=b_c(2^{k+1}n)−b_c(2^{k−1}n) for k≥1. For n≥1 set K=k+ν₂(n). We prove these exact formulas:

- c=5 and K≥4: **ν₂(D_{5,k}(n)) = 3+⌈3(K−4)/2⌉**.
- c=9 and K≥5: **ν₂(D_{9,k}(n)) = 3+⌈3(K−5)/2⌉**.
- c=15 and K=5,6,7: exponent **6,8,10**, respectively.
- c=15 and K≥8: **ν₂(D_{15,k}(n)) = 13+3(K−8)+δ[(K−8) mod 12]**, where δ=(1,0,3,1,1,0,1,0,2,2,1,0).

Thus for c=15, the original lower bound in Gawron–Miska–Ulas Conjecture 5.6 fails at *exactly* k=6,7,9 for odd n in its stated range k≥6. It holds elsewhere for this color count. The original printed conjecture was already refuted for c=1 and 7; these are a new color's complete evaluation, not its first disproof. For positive n with ν₂(n)>0, the exponent is evaluated at K rather than k. The result has no restriction of finite scale or bounded odd argument.

## 1. Operator and coefficient recovery

Use the section operator and notation of [Kapre, 2612.00355v1](https://hexagonmath.org/2612.00355v1), §2 and 5. Here y=(1−x)⁻¹, B_c=∏_{j≥0}(1−x^{2^j})^(−c), and Λ takes even coefficients and halves indices. Put F_a=Λ(y^a) in the variable y; then F₀=1, F₁=y, F_{a+2}=2yF_{a+1}−yF_a. Their coefficients f_{a,b} vanish unless b≤a≤2b; otherwise they satisfy ν₂(f_{a,b})≥max(0,2b−a−1), proved directly by the recurrence. The initial seeds use R₀=1 and R_{j+1}=Λ(y^cR_j), so Λ^j B_c=B_cR_j. Set P_j=y^(−c)R_j, p_k=P_{k+1}−P_{k−1}. In all stated base ranges p is an ordinary polynomial, which also follows from the least degree of R_j being at least c−⌊c/2^j⌋. Then the series of two-step differences is B_c y^c p_k, and p_{k+1}=Ap_k with A(y^i)=y^(−c) F_{2c+i}. This operator preserves p(0)=p(1)=0 once initialized with these endpoints: only A(1) has a constant term, and F_a(1)=1.

Use the basis y^i−y, i≥2 for the endpoint-zero polynomial space. The matrix has entries M_{ji}=f_{2c+i,c+j}−f_{2c+1,c+j}. Its coefficients obey ν₂(M_{ji})≥max(0,2j−i−1) for i≥2. Further, B_c y^c≡1 mod 2 by the binary product identity. Consequently if p_k/2^e ≡ y²−y mod 2 then the exponent for any odd n is exactly e, since y²−y=x/(1−x)² has coefficient n. The identity D_{c,k}(2^v n)=D_{c,k+v}(n) then treats all positive n.

## 2. The 15-color weighted quotient

Let w_2=0, w_3=3, w_4=5, w_5=6 and w_i=2i−6 for i≥6. The lattice with basis 2^{w_i}(y^i−y) is preserved by A/8. Indeed, for j≥6 the generic bound and w_i≥i−2 give valuation at least 2j−3=3+w_j. For 2≤j≤5 and i≥8, w_i≥10 suffices; the remaining 24 entries are checked exactly in the short replay. In the normalized matrix, all entries from columns i≥10 into rows 2≤j≤9 vanish mod 16. For j≥6, the generic lower bound after dividing is i−4≥6; for j≤5 the input weight alone gives 2i−15≥5. Thus the first eight coordinates of the normalized trajectory form a closed quotient mod 16. This is a true forward-invariant quotient, not a heuristic truncation.

At k=8 the polynomial is in 2^13 times the lattice, and its quotient vector is (14,5,15,11,8,4,4,6). The replay constructs the 8×8 transition matrix and checks the vector's complete 48-step orbit returns to the start. In each phase t, the degree-two coefficient of the normalized polynomial has valuation δ[t mod 12]≤3 and all higher coefficients have larger valuation, as can be read mod 16 in these coordinates. For the omitted degrees their weights already exceed 3. Evaluation at one forces the linear coefficient to have the same least parity. At k=5,6,7, full polynomials supply the stated residues directly. This proves the claimed formula by induction. In the original conjecture range k≥6 its proposed exponent is 2k for k odd and 2k−2 for k even. The exact formula settles the short range; at K≥11 it is at least 3K−11 and the sequence is strictly increasing, giving the failure list stated above.

## 3. Companion 5- and 9-color quotients

Use two alternating lattices, with phase s∈{0,1} and g_s=1+s. Give degrees 2,3,4,5 weights (0,1+s,5,7+s) for c=5 and (0,1+s,4,7+s) for c=9. Give degrees i≥6 weight 2i−3−g_{1−s}. Then A/2^{g_s} takes phase s into phase 1−s. For output degrees j≥6 this is exactly the same generic inequality w_i≥i−2 (the required exponent in the target weighted coordinate is 2j−3); for j≤5, input i≥7 suffices from its weight, and the remaining rectangle is verified directly. Project degrees 2…10 mod 16: for ignored input i≥11 and j≥6 the bound after dividing is i−1−g_{1−s}≥8, and for j≤5 the input weight alone gives at least 8. The seed at k=6 (c=5) or k=7 (c=9) is in 2^6 times the phase-zero lattice. Each orbit returns with its phase after eight steps; at time t the least original-coordinate valuation in its normalized polynomial is t mod 2, attained only at degree two among degrees ≥2. The total exponent therefore increases by 2 then 1, periodically. Two preceding scales per color are exactly checked via full polynomials, with exponents 3 and 5. This proves both formulas.

## 4. Replay and scope

Run `node replay.js`. It evaluates F both by the recurrence and by the independent formula F_a=y^a∑_r binom(a,2r)(1−1/y)^r, and computes the four c=15 seeds both by the F recurrence and by the independently sectioned numerators H_{j+1}=Λ((1+x)^{15(j+1)}H_j), R_j=y^{15j}H_j. It also checks 82 particular c=15 differences by a literal colored partition generating product modulo a power of two, rather than via the state orbit. The finite arithmetic certificates prove the unbounded statements only because the explicit lattices and quotients are proved invariant above. See [LEDGER.tsv](LEDGER.tsv) and [BASELINE.md](BASELINE.md). No uniform theorem for every odd color or general new c=31 valuation rule is claimed.
