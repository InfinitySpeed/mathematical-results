# Rigidity and block-lift obstructions at Hadamard order 2676

**Research note, 6 December 2026.** The existence of a real Hadamard matrix of order 2676 remains open in the sources checked. This note proves restrictions on particular symmetries and constructions; it neither proves nor disproves the classical Hadamard conjecture at that order. The elementary proofs are independent of any numerics. The finite rank calculation in §4 is exact and reproducible by the accompanying checker.

## 1. Context and notation

A real Hadamard matrix of order \(n\) is a square matrix \(H\) with entries in \(\{+1,-1\}\) and \(HH^\top=nI\). The classical conjecture asks for one at every positive order divisible by four. Egan, Kotsireas, London and Ó Catháin [1] listed 2396, 2572 and 2676 in that order. The later sources in [2] record constructions at 2396 and 2572; the Tao-led ledger flags the newer lower-bound update as not independently verified. Kumar's construction frontier [3] continues to list 2676 as unresolved. We use \(p=223\), so \(2676=12p=4(3p)\).

For a sequence \(a:\mathbb Z_n\to\mathbb C\), define \(\operatorname{PAF}_a(d)=\sum_x a(x)\overline{a(x+d)}\) and its unnormalized Fourier transform \(\widehat a(\xi)=\sum_x a(x)\xi^x\). For real sign sequences the sign convention is immaterial to autocorrelation. A complementary quartet of length \(n\) has \(\sum_i\operatorname{PAF}_{a_i}=4n\delta_0\). Such a quartet can be placed in the Goethals–Seidel array to give a classical Hadamard matrix of order \(4n\). A multiplier common to the quartet here means a unit that fixes each indexed sequence, not one that permutes the four sequences or replaces them by negatives.

A \(12\times12\) array of \(p\times p\) circulant sign blocks has a constant-on-fibres subspace. On that subspace it acts by the \(12\times12\) matrix \(B\) of block row sums. On any nontrivial Fourier mode it acts by a matrix of the corresponding block Fourier sums. If the full array is Hadamard, each of these matrices has scaled unitary Gram matrix, with scale \(12p\).

## 2. Two symmetry restrictions

**Theorem 1 (common multipliers of a cyclic GS quartet).** If a complementary quartet of length 669 exists, its common multiplier group has order at most 6.

**Proof.** In CRT coordinates the unit group is \(C_2\times C_{222}\), of order \(444=12\cdot37\). If its common multiplier subgroup has order divisible by 37, a generator of its order-37 subgroup has three fixed points and eighteen orbits of size 37 on \(\mathbb Z_{669}\). Thus the row sum of each sequence is \(37s+c\), where \(s\) is even and \(|c|\le3\). Complementarity at the trivial character gives \(\sum_i r_i^2=2676\), so every \(|r_i|<52\). Therefore \(s=0\) in all four sequences, whence \(\sum_i r_i^2\le36\), impossible.

If the subgroup order is coprime to 37 and exceeds 6, it is the unique order-12 subgroup. This subgroup acts independently by sign on \(\mathbb Z_3\) and by the order-6 multiplier group on \(\mathbb Z_{223}\). In particular all four sequences are symmetric, and the Williamson product theorem [4] applies. Negating individual sequences if necessary, take their product at the origin to be \(+1\); the pointwise product then equals \(-1\) everywhere else. Write \(u_i(x)=a_i(0,x)\) and \(v_i(x)=a_i(1,x)=a_i(2,x)\). The nontrivial \(\mathbb Z_3\) Fourier mode yields the sequences \(u_i-v_i\); by complementarity and Parseval,
\[
\sum_{x\in\mathbb Z_{223}}\#\{i:u_i(x)\ne v_i(x)\}
 =\tfrac14\sum_{x,i}|u_i(x)-v_i(x)|^2=669.
\]
At each nonzero \(x\) the two sign quartets have equal products, so the count is even. Counts are constant on the order-6 orbits, so all nonzero \(x\) contribute a multiple of 12. At \(x=0\) the two products differ, so the count is 1 or 3. This contradicts \(669\equiv9\pmod{12}\). ∎

The independent-order-12 obstruction applies unchanged to every prime \(p\equiv7\pmod{12}\) at length \(3p\). If in addition \(p=6q+1\) with \(q\ge23\) prime, the row-sum argument excludes the order-\(q\) subgroup too: \(2q-3>2\sqrt{3p}\).

**Theorem 2 (exclusion of a Frobenius action).** No Hadamard matrix of order 2676 admits a faithful paired signed-permutation action of \(\mathbb Z_{223}\rtimes\mathbb Z_{37}\), where the complement acts nontrivially on \(\mathbb Z_{223}\).

**Proof.** One can conjugate an odd-order signed permutation action to a permutation action, separately on rows and columns. For an orbit, an element fixing a representative has a sign that defines a homomorphism from its odd-order stabilizer to \(\{\pm1\}\); this is trivial, so transporting the sign of the representative through the orbit is well-defined. The row and column actions are equivalent linear representations because \(H\) is invertible, so each element has the same number of fixed coordinates on the two sides. In particular a generator of the order-\(p\) subgroup has \(f\equiv0\pmod p\) fixed coordinates on each side and at least one moving row cycle (faithfulness and equivalence). Average the \(p\) orthogonal rows in that cycle with normalization \(1/\sqrt p\). The resulting vector has squared norm \(12p\), and each fixed column is constant on the cycle, contributing \(p\). Thus \(f\le12<p\) and necessarily \(f=0\).

There are therefore 12 cyclic orbit labels on each side. The complement of order 37 acts trivially on these labels. With one generator of the order-\(p\) subgroup indexing every orbit, the complement acts on each orbit by \(x\mapsto hx+b\) with the same multiplier \(h\) of order 37. Choose as origin the unique fixed point of this affine map on each orbit. The Hadamard is now a \(12\times12\) array of \(p\)-circulants, each block sequence invariant under \(h\). Every block row sum is \(37s+c\), \(s\) even because there are six nonzero orbits, \(c=\pm1\). As \(BB^\top=2676I\), the absolute value of every block row sum is \(<52\); hence \(s=0\) and all entries of \(B\) are \(\pm1\). Its row norms are then 12, not 2676. ∎

The last row-sum exclusion also holds if each circulant block is independently cyclically shifted from an \(h\)-invariant pattern. It even tolerates up to seven sign exceptions per block: nonzero \(s\) would give absolute row sum at least \(74-1-14=59\), and zero \(s\) makes the sum odd with absolute value at most 15. A row of twelve such integers has squared norm either \(12\cdot225=2700\) or at most \(11\cdot225+169=2644\), never 2676.

## 3. Ternary rigidity for the smaller multiplier

**Theorem 3 (sign reduction).** Let \(B\) be an integral \(12\times12\) matrix, \(BB^\top=NI\), with \(v_3(N)=1\) and every entry of \(B\) coprime to 3. The matrix \(S\) of its representatives in \(\{+1,-1\}\) modulo 3 satisfies \(SS^\top=12I\).

**Proof.** The 3-adic valuation of \(\det B\) is 6. The Smith normal form implies \(\operatorname{rank}_{\mathbb F_3} B\ge6\), since each elementary divisor divisible by 3 contributes to the valuation. Self-orthogonality of the row code gives rank at most 6, so the row code is self-dual. Every codeword has weight divisible by 3 because its self-dot-product is zero in \(\mathbb F_3\). A codeword of weight three would impose on every full-weight row the following relation: after multiplying its three supported coordinates by the respective nonzero symbols of that codeword, the three signs must all agree (three signs sum to zero modulo 3 only in this case). The row span would then be orthogonal to a nonzero vector of weight two, formed by taking the difference of two of those signed coordinates. Self-duality makes that vector a codeword, contradiction. Thus every nonzero word has weight at least 6. Apply the same reasoning to the column code, since \(B^\top B=NI\).

Any two rows of \(S\) not proportional by sign therefore have both nonzero sum and nonzero difference modulo 3. The respective supports partition the 12 coordinates, and each has size at least 6. Each thus has size 6, so the two rows are orthogonal over the reals. The same holds for columns. Let \(m_i\) be the number of rows proportional by sign to row \(i\), and \(n_j\) the number of columns proportional by sign to column \(j\). Associativity gives
\[
12m_iS_{ij}=((SS^\top)S)_{ij}=(S(S^\top S))_{ij}=12n_jS_{ij}.
\]
Thus all multiplicities are the same \(d\). There are \(12/d\) row classes and the ternary rank is 6, hence \(d=1\) or \(d=2\). If \(d=2\), select one representative from every row and column class. The six retained columns account for half every row dot product, because discarded columns are proportional by sign to their representatives. We obtain a real Hadamard matrix of order 6, impossible: an elementary count using three normalized rows shows any Hadamard order greater than 2 is divisible by 4. Thus \(d=1\) and \(S\) is Hadamard. ∎

**Corollary for 2676.** In any \(12\times12\) array of \(223\)-circulant sign blocks such that each block is invariant under an order-3 multiplier, possibly after an independent shift, the sign at each multiplier-fixed position in the unshifted pattern equals the block row sum modulo 3. If the full array is Hadamard, those signs themselves form a real Hadamard matrix of order 12. The condition \(v_3(2676)=1\) holds. The row and column codes in the proof have parameters \([12,6,6]_3\) and are equivalent to the extended ternary Golay code; classification is not needed for the argument.

## 4. No threefold block lift of the published 892 construction in the specified class

Let \(a_1,\ldots,a_4\) be the published order-223 Goethals–Seidel component sequences in [5, Table A1]. They are invariant under \(h=183=3^{74}\pmod{223}\). Set \(F_i(X)=\sum_x a_i(x)X^x\) and let \(\zeta\) be a primitive 223rd root. The eight values are \(F_i(\zeta)\) and \(F_i(\zeta^{-1})\).

**Theorem 4.** There is no \(12\times12\) array of 223-circulants that is Hadamard at order 2676 if each block, independently, is the circulant of one of these four sequences, multiplied by a sign and optionally transposed and shifted by one of three offsets in a common arithmetic progression modulo 223. Arbitrary additional shifts common to a block row or column are allowed (and removable by blockwise coordinate permutations). The zero-step case means just one allowed offset.

**Exact rank certificate.** At zero step the 36 unordered quadratic products of the eight values are linearly independent over \(\mathbb Q\). For each nonzero step \(d\), the 180 products formed by multiplying each of the 36 products by \(\zeta^{kd}\) for \(k=-2,-1,0,1,2\) are likewise linearly independent. To verify this, take the circular convolution of the relevant two length-223 sign vectors, rotate by \(kd\), and subtract the coordinate at 0 from every other coordinate. This gives representative coordinates in \(\mathbb Q[X]/(\Phi_{223})\), since \(\Phi_{223}=1+X+\cdots+X^{222}\). Reduce the integer coefficients modulo the prime 1009 and row-reduce. The accompanying checker obtains rank 36 at zero, and rank 180 for all 37 step representatives under the group generated by \(h\) and \(-1\). Galois conjugation by \(h\) fixes all eight values and carries step \(d\) to \(hd\), and sign reversal of the step just permutes the five shifts. Full modular rank proves full rational rank. The checker also verifies the exact complementarity of the four supplied sequences.

**Proof of Theorem 4.** Normalize the shift progression to \(\{-d,0,d\}\). At Fourier mode \(\zeta\), replace the four complex sequence values by independent formal variables \(z_i\), and their conjugates by \(\bar z_i\). Also replace \(\zeta^d\) by a Laurent indeterminate \(u\) with conjugation \(u\mapsto u^{-1}\). The \(12\times12\) Fourier matrix \(M(z,u)\) then has entries of the form \(\pm z_i u^k\) or \(\pm\bar z_i u^k\), \(k=-1,0,1\). The required Gram identity on the actual values is
\[
M M^*=2676I=3\sum_i |F_i(\zeta)|^2 I.
\]
The right equality follows from complementarity. All Gram entries minus that target are linear combinations of the certified shifted products, so their coefficients vanish. The same reasoning at zero step uses only the 36 unshifted products. In particular, formally setting \(u=1\) yields
\[
M(z,1)M(z,1)^*=3\sum_{i=1}^4 |z_i|^2 I
\quad\text{for all }z_1,\ldots,z_4\in\mathbb C.
\]
Divide by \(\sqrt3\), write \(z_i=x_i+\mathrm i y_i\), and normalize the coefficient of the first real coordinate to \(I\) by unitary multiplication. Comparing squares and cross terms gives seven skew-Hermitian unitary \(12\times12\) coefficient matrices, pairwise anticommuting. Already six such matrices \(J_1,\ldots,J_6\) are impossible. The involutions \(K_j=\mathrm iJ_{2j-1}J_{2j}\), \(j=1,2,3\), commute, and conjugation by \(J_{2j-1}\) flips the eigenvalue of \(K_j\) while preserving the other two. Thus the eight simultaneous eigenspaces have equal dimension, forcing \(8\mid12\). Contradiction. ∎

The conclusion is specific to the chosen published quartet and the allowed shift pattern. It does not exclude arbitrary independently chosen shifts, other complementary quartets, or unrestricted Hadamards.

## 5. Exact pruning and constructive parametrization for the T(223) route

A disjoint T-system of odd order \(t\) consists of four \(\{0,\pm1\}\)-sequences whose supports partition \(\mathbb Z_t\) and whose total periodic autocorrelation is \(t\delta_0\). A T-system at \(t=223\) would give order 2676 by the Cooper–Wallis construction with Williamson-type matrices of order 3 [6, 3]. No such system is claimed here.

**Inversion obstruction.** If inversion permutes the four sequences up to sign, it fixes the component containing 0 and swaps at most one pair of nonempty supports. In \(\mathbb F_2[\mathbb Z_t]\), swapped terms cancel in the autocorrelation, and the fixed terms add to the square of the sum of their supports. Squaring doubles indices bijectively and the required square is \(\delta_0\); the fixed supports therefore total exactly \(\{0\}\). For \(t>1\) there must be a swapped pair \(A,\pm A^*\), and over the integers \(AA^*=\frac{t-1}{2}\delta_0\). At the trivial character this implies \(t=1+2r^2\). It rules out \(t=223\) under inversion-permuted symmetry. Here \(A^*\) denotes the sequence with inverted indices.

**Order-3 twisted-color parametrization.** Let \(h=183\) cyclically permute three colors and fix the fourth. Encode the colors by \((u,v)\in\mathbb F_2^2\) with \(h\) sending \((u,v)\) to \((v,u+v)\), and enforce that the signs are constant on the \(h\)-orbits. Set \(U(X)=\sum_xu_xX^x\), \(V(X)=\sum_xv_xX^x\), \(G(X)=\sum_{x=0}^{222}X^x\) in \(\mathbb F_2[X]/(X^{223}-1)\) with star denoting inversion. At each shift \(d\), the signs do not affect parity, and the equality-of-colors indicator for a pair \(x,x+d\) is \((1+u_x+u_{x+d})(1+v_x+v_{x+d})\) in characteristic 2. Summing gives the exact condition
\[
U V^*+V U^*=1+G.
\]
Indeed the total equal-color pair count must be even at nonzero shifts and odd at zero. The order of 2 modulo 223 is 37, and \(\langle2\rangle\) intersects \(\langle h\rangle\) trivially. The six nontrivial characteristic-two Fourier factors can therefore be represented by \(\zeta^{\pm1},\zeta^{\pm h^{-1}},\zeta^{\pm h}\) over \(K=\mathbb F_{2^{37}}\). In each of the two triples, \(V\)'s values are the cyclic shift of \(U\)'s, and the three \(U\) values add to zero. At the trivial factor both are zero. With \(U\)'s first two values \(a,b\) and \(c,d\) in the two triples, the single determinant condition \(ad+bc=1\) is equivalent to all six nontrivial factor conditions. Frobenius completes the assignment to all roots, and CRT inverts it uniquely. Thus the parity-feasible colorings are in bijection with \(\mathrm{SL}_2(\mathbb F_{2^{37}})\), of size \(2^{37}(2^{74}-1)\), versus the \(2^{148}\) unguided equivariant colorings.

**Modulo-4 sign lift.** Write \(N_d\) for the number of equal-color pairs \(x,x+d\), and \(s_o\in\{0,1\}\) for the sign bit of orbit \(o\). At each nonzero shift representative under \(\langle h,-1\rangle\), require
\[
\sum_{x:\,C(x)=C(x+d)}(s_{\operatorname{orb}(x)}+s_{\operatorname{orb}(x+d)})
   =N_d/2\quad\text{in }\mathbb F_2.
\]
This follows by expanding the sign product as \(1-2(s_o+s_{o'})+4s_os_{o'}\); parity-feasible supports have even \(N_d\). It is exactly the affine linear condition for the total autocorrelation to vanish modulo 4. The second checker constructs examples by inverse trace Fourier transform and reports rank 37 for each of 2,000 deterministic samples (not a universal rank claim). Exact integer autocorrelation, beyond these congruences, remains a nonlinear constraint.


## 6. An order-five fixed-point bound and exclusion of group-developed core designs

**Theorem 5.** Every paired signed permutation automorphism of order 5 of a real Hadamard matrix of order 2676 has the same number \(f\) of fixed coordinate positions on each side, with \(f\equiv6\pmod{10}\) and \(f\ge16\). In particular a normalized \((2675,1337,668)\) Hadamard core design cannot admit a semiregular order-five automorphism, and it cannot be group-developed as a difference-set development.

The norm-valuation step below is the standard cyclotomic self-conjugacy method (compare Turyn [7]); the application is to the determinant of an automorphism Fourier block rather than only to a scalar difference-set character sum.

**Proof.** The odd-order sign-removal argument of Theorem 2 makes the action an ordinary paired permutation, and invertibility gives equal fixed counts and equal numbers \(c\) of moving cycles of size 5. On the nontrivial \(\zeta_5\) Fourier mode across these moving cycles, the induced matrix \(Q\) has entries in \(\mathbb Z[\zeta_5]\): the entries are sums of the signs in one cyclic block against powers of \(\zeta_5\). Both domain and codomain use cycle-character vectors with normalization \(1/\sqrt5\), and fixed coordinates have no contribution in this mode. Hence \(QQ^*=2676I_c\), so for \(\alpha=\det Q\) we have \(\alpha\bar\alpha=2676^c\). The prime 3 is inert in \(\mathbb Q(\zeta_5)\), since 3 has multiplicative order 4 modulo 5. Equivalently, \(\Phi_5\) is irreducible modulo 3 by the Frobenius orbit of a primitive fifth root. Complex conjugation preserves the unique unramified prime above 3. Its valuation now gives \(2v_3(\alpha)=c\), because \(v_3(2676)=1\). Thus \(c\) is even and \(f=2676-5c\equiv6\pmod{10}\).

If \(f=6\), take two distinct fixed rows. Their dot product on the moving columns is divisible by 5 (each row is constant on each of those column cycles). Their dot product on the six fixed columns is consequently divisible by 5, even, and in \([-6,6]\), hence zero. The six fixed rows restricted to the six fixed columns would constitute \(H(6)\), impossible. Therefore \(f\ge16\).

A permutation automorphism of a normalized Hadamard core design lifts to a paired permutation of the normalized Hadamard fixing the distinguished border row and column. Semiregularity of the core would give \(f=1\), excluded. A group-developed symmetric design of size 2675 admits a regular group of automorphisms of order 2675; since \(5\mid2675\), Cauchy's theorem would give such a semiregular automorphism. ∎

## References

[1] R. Egan, I. S. Kotsireas, R. London and P. Ó Catháin, [Recent progress in the construction of Hadamard matrices](https://arxiv.org/abs/2610.27175), 2026.

[2] T. Tao and contributors, [Optimization Constants in Mathematics, 23a](https://teorth.github.io/optimizationproblems/), with source links for the 2396 and 2572 updates; see also V. Kumar, [Generalised Scientific Intelligence: Hadamard matrices](https://generalised.si/research/hadamard-matrices).

[3] V. Kumar, [Hadamard construction frontier](https://github.com/vatskishan03/Hadamard/blob/main/FRONTIER.md) and [technical search notes](https://github.com/vatskishan03/Hadamard/blob/main/search/NOTES.md), especially the near-miss discussion and T-matrix orbit classes.

[4] C. Bright, [A New Form of Williamson's Product Theorem](https://arxiv.org/abs/1711.07056).

[5] L. Alpöge, P. Voinov, S. Reynolds-Haertle and Claude, [Hadamard matrices of orders 668, 716, 892, …](https://hexagonmath.org/pdf/2611.00637v1), §5.1 and Table A1.

[6] J. Cooper and J. Wallis, [A construction for Hadamard arrays](https://doi.org/10.1017/S0004972700044962).

[7] R. J. Turyn, [Character sums and difference sets](https://msp.org/pjm/1965/15-1/pjm-v15-n1-p32-s.pdf), Pacific J. Math. 15 (1965), 319–346.

