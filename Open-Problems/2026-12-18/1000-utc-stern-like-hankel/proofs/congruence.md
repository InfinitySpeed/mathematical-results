# Three residue classes of Han's shifted Stern-like determinant

**Theorem.** Let A and B be integers with A≡−1 (mod 4) and B odd. Put G(x)=∏_{k≥0}(1+A x^{2^{k+1}}+2B x^{3·2^k}) and D_n=det([x^{i+j}]xG(x))_{0≤i,j<n}. For every n≥2, ν₂(D_n)=n−2 if n≡0,2,3 (mod 4), and 2^n divides D_n if n≡1 (mod 4). Divisibility does not imply nonvanishing in the last class. Taking A=−1, B=−1 gives three full residue classes of [Han's Conjecture 5.3](https://arxiv.org/html/2612.26228v1#S5.SS2), along with the asserted stronger divisibility in the fourth. Han §4 uses the same algebraic series called γ below for the *unshifted* problem; the new step is the explicit shifted matrix reduction and its one-dimensional kernel calculation.

## 1. Reduction of the shifted matrix

Write g_j=[x^j]G, with g_j=0 for j<0, and a_j=g_{j−1}. The product equation gives g_{2r}=g_r+A g_{r−1} and g_{2r+1}=2B g_{r−1}. Modulo 2, G=1/(1+x²), as follows either from the product or by telescoping. Let Q=(1−x²)G=1+2U over the integers, and reduce U modulo 2 when working in the binary field. Since (1−x⁴)=(1−x²)(1+x²), the product equation gives, modulo 2,
$$
 U(x)=\frac{x^2}{1+x}+U(x^2).
$$
Set h(x)=(1+x)U(x)/x². Then h=1+x² h(x²)/(1+x). In particular h has constant coefficient 1 and (x² h²+(1+x)h+(1+x)=0) over the binary field.

Use the ordered basis e₀,e₁,e_i−e_{i−2} (2≤i<n) for both rows and columns; its change of basis has determinant 1. Its upper 2×2 block is J₀=[[0,1],[1,0]], and all entries in the cross block to the remaining coordinates are even. The remaining block is also even, by parity. Call these blocks C and L, so the lower Schur complement is 2K=L−CᵀJ₀C. This gives D_n=−2^{n−2} det K exactly (including n=2 with the empty determinant).

Reorder the remaining coordinates by parity, with e=ceil(n/2)−1 even coordinates and o=floor(n/2)−1 odd coordinates. Modulo 2,
$$
 K=\begin{pmatrix}E_{11}&H\\H^{\mathsf T}&0\end{pmatrix},
 \qquad H_{ij}=h_{i+j}\quad (0\le i<e,\ 0\le j<o).
$$
Here E₁₁ has one at the first even coordinate only, or is empty. Indeed, the even-even and odd-odd blocks after division are B times the second difference of g at index i+j−2 and i+j−1, respectively, for basis indices i,j starting at 1 on each parity. The parity of g has period 2 with the sole relevant boundary deviation g_{−2}=0 rather than 1. For the mixed block write W_j=g_j−g_{j−1}; its second difference divided by 2 gives [x^{i+j−2}]h, because (1−x)^3G=((1−x)^2/(1+x))(1+2U), and the first factor has coefficients divisible by 4 at all degrees ≥2. The elementary cross-block correction CᵀJ₀C/2 vanishes modulo 2.

## 2. Binary Hankel pivots and the three classes

The equation for h is equivalent to the periodic Jacobi fraction
$$
 h=\left(1+\frac{x^2}{1+x+x^2h}\right)^{-1}.
$$
For a direct linear algebra argument let J be the symmetric tridiagonal matrix over the binary field, off-diagonal entries 1 and diagonal 0,1,0,1,… . Formal Schur complementation of I−xJ shows that h_j=(J^j)_{00}: the diagonal resolvent of the tail starting at index 1 is 1/(1+x+x²h), then the index-0 resolvent satisfies the above equation with its unique unit solution. The vectors v_j=J^je₀ have support through index j, with last coordinate 1. Thus a square m×m moment matrix (h_{i+j}) is the Gram matrix of a unit triangular basis of the first m coordinate space and has determinant 1. Its shifted counterpart (h_{i+j+1}) is the matrix of J_m in that basis as a bilinear form, so has determinant 1 for even m and 0 for odd m by the tridiagonal determinant recurrence.

If n is even, H is square and invertible, hence K is invertible modulo 2. If n is odd, e=o+1; the only way to make the full determinant nonzero in the binary block matrix is to use E₁₁ and pair the other two blocks. Equivalently, deleting the first row of H leaves the square shifted moment matrix. Thus K is invertible precisely when o is even, i.e. n≡3 (mod 4) among odd orders.

## 3. Two extra factors in the fourth class

Let n=4k+1 with k≥1, and m=o=2k−1. Since the first m rows of H are nonsingular, the kernel of Hᵀ has dimension one. Its generator consists of the coefficients z_i (i=0,…,m) of the monic degree-m orthogonal polynomial P_m for the linear functional L_h(y^j)=h_j. Define P₀=1, P₁=y and P_{j+1}=(y+d_j)P_j+P_{j−1} with d_j alternating 0,1. The identity P_j(J)e₀=e_j verifies orthogonality. Also, writing t=y²+y, the recurrence gives P_{2s}∈F₂[t] and P_{2s+1}∈y F₂[t], by induction. In particular z₀=0, so the binary radical of K is exactly (z,0).

Use any integer lift v of this radical taking representative coordinates (z,0) with entries 0 or 1. For an integer symmetric matrix of nullity one modulo 2, its determinant vanishes modulo 4 if vᵀKv does. To see this, extend the binary radical to a basis and lift via a product of integer elementary basis changes. The last row and column of the resulting matrix are even, so determinant expansion modulo 4 only uses their shared diagonal entry. The quadratic value modulo 4 is insensitive to changing the lift by an even vector.

In vᵀKv the cross-block correction contributes a multiple of 4, since C has even entries and J₀ has zero diagonal. Off-diagonal entries of the uncorrected even-even block outside its first row/column are even, hence do not contribute. Diagonal entries at even basis index i≥2 (1-based within parity) are congruent to B(g_{i−1}−g_{i−3}) modulo 4 by the recurrence for g and A≡−1 (mod 4). Therefore vᵀKv/2 modulo 2 equals L_U(P_m), where L_U(y^j)=[x^j]U.

Write P_m=y R(y²+y). As U=x² h/(1+x), for any polynomial S we have L_U(y S(y))=L_h((S(y)+S(1))/(y+1)), by applying the identity to each monomial; the quotient is a polynomial over the binary field. For S(y)=R(t), that quotient is y(R(t)+R(0))/t, belonging to y F₂[t]. Every element of y F₂[t] is a linear combination of odd P_j, and L_h(P_j)=0 for j≥1. This proves L_U(P_m)=0. Hence det K is divisible by 4, proving the remaining divisibility assertion. It does not prove D_n≠0 at infinitely many orders in this class.

## 4. Why the parametric result does not imply nonvanishing in the fourth class

For A=−1 and B=1 the order-five matrix is
```
 0  1  0 -1  2
 1  0 -1  2 -1
 0 -1  2 -1  0
-1  2 -1  0  3
 2 -1  0  3 -2
```
and annihilates (0,−2,−1,0,1). This is **not** a counterexample to Han: his parameters are A=−1, B=−1. It shows that an argument relying only on the parameter congruences in the theorem cannot prove nonvanishing in the fourth class.
