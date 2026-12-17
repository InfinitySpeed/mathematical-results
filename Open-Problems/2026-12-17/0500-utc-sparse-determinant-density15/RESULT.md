# The sparse binary determinant bound at density 15

**Theorem.** For every real binary square matrix A of order n with e ones,
[
|\det A|\le \exp\{n(\ell-\varepsilon)+\alpha(e-15n)\},
]
where (\ell=\log(15\cdot14^{105})/211), (gamma=(211/14-\log(225/14))/211^2), (alpha=1/15-1/28+(29/2)gamma), and (arepsilon=1/(6\cdot225^4)>0).
In particular the density-15 projective-plane benchmark holds for all orders and is uniformly separated from the true rate, since at e≤15n the extra factor is exp(−εn). The upper bound is not asserted optimal.

[Tripodo, 2610.00457v2](https://hexagonmath.org/2610.00457v2), Theorem 1/Lemmas 4–6, proves the affine bound for 3≤r≤14. Remark 7 identifies the density-15 obstruction and Section 8 distinguishes a separate density-16 result. We use Tripodo's majorant and tangent method, retain the exact degree-mismatch term, and change four tangent anchors. An additional localization of its spectral loss together with [Bruck–Ryser Theorem 1](https://doi.org/10.4153/CJM-1949-009-2) yields the uniform gap. No claim for all densities.

## 1. Spectral and edge losses
Put r=15, t=r−1, R=r², v=R−t, b=1/t+2γt, h(z)=log t+b(z−t)−γ(z²−t²). Let d_i,c_j denote row/column degrees and M_ij=A_ij/√(d_i c_j). For nonsingular A degrees are all positive, Cauchy–Schwarz row-wise gives ∥M∥₂≤1, and G=RMMᵀ has positive eigenvalues λ≤R. Hermite interpolation to log at t (value and derivative) and R (value) gives
[
h(z)-\log z\ge (R-z)(z-t)^2/(3R^3)\ge [(z-t)(z-R)]^2/(3R^4),\quad 0<z\le R.
]
Indeed log''' is at least 2/R³ on the interpolation interval; endpoints follow by equality. With P(G)=(G−tI)(G−RI), the total spectral loss L_spec≥∥P(G)∥_F²/(3R⁴).

For each row put u_i=(1/d_i)Σ_{j:A_ij=1}1/c_j, and analogously w_j for columns. Set F(d,u)=(bR/2+γR²/(2d²))u−γR²u²+log(d/r), F₀=br/2−γ(R−r/2), β=1/(2t)−γ(R+t/2), and q(d,u)=F₀+α(d−r)+β(du−1)−F(d,u). Tripodo equations (2)–(8) give the spectral-to-vertex estimate, but we retain both discarded nonnegative terms exactly. Let W be the sum of (d_i d_i' c_j c_j')^{-1} over rectangles (distinct rows and columns carrying all four ones). Put x=1/d, y=1/c. The retained degree-mismatch term is γR²xy(x−y)²/2 per one, since the difference in the two sides of the AM inequality in §3 is (d−c)²/(2d³c³). Retain also 4γR²W and L_spec from the spectral majorant. Convexity of q in u gives the local tangent bound of Tripodo Lemma 4. For anchor p(x) and g(x,y)=x[q(1/x,p(x))+q_u(1/x,p(x))(y−p(x))], the resulting inequality is
[
2\log|\det A|\le 2n\ell+2\alpha(e-rn)-L_{spec}-4\gamma R^2W-\sum_{A_{ij}=1}T(x_i,y_j),
]
where T(x,y)=g(x,y)+g(y,x)+γR²xy(x−y)²/2. The factors are those for log of the squared determinant, before dividing by two.

## 2. Complete numerical certificate
For reciprocal degrees of 3, 4, 5 and 6, use anchors 273852, 229336, 195473 and 165215 divided by 10^6. Else use p(x)=x−(2/3)(x−1/r)^2−(3/2)(x−1/r)^3, the cubic of Tripodo. T(1/r,1/r)=0 by q=q_u=0 there; this is symbolic, not a floating comparison. Every other T(1/d,1/c) with d,c≥3 is at least δ=3/100000. The script certifies this via a 15,930-point triangle (integer degrees 3 through 180) and 179 boxes (one degree in range and one reciprocal in [0,1/181], or both in that interval). For the tail x log(rx), monotonicity on [0,1/181] bounds the values between its right endpoint and 0, since log(r/181)<−1. The two interval routes evaluate respectively the expanded polynomial (Tripodo (9) plus mismatch) and the separate two weighted tangents plus mismatch. All arithmetic is outward-rounded BigInt with denominator 10^36. Reduce logarithms to [1,2] and bound the series for log x=2 atanh((x−1)/(x+1)) with the geometric tail. The second route reverses the traversal and uses a different truncation length and inversion for negative logarithms. Both give minimum point lower endpoint >0.00003872 and minimum box lower endpoint >0.0289. Constants α,γ are positive. Cofactor peeling for k=1,2 checks log k+α(r−k)<ℓ−ε. Deleting any term's row and column removes at least k ones, so strong induction with ℓ−ε handles those cases; it cannot be applied only at e≤rn because the minors are arbitrary. Singular matrices are trivial.

## 3. Uniform strict gap
Assume all line degrees ≥3. Regard the ones as the edges of a row/column bipartite graph. Let b_bad count edges whose two endpoints do not both have degree r, and u_reg count rectangles all four of whose vertices have degree r. Mark the endpoints of those edges and all vertices of those regular rectangles. There are at most 2b_bad+4u_reg marks. Define a row as clean when its distance from every mark is greater than four. Let L=1+r+r²+r³+r⁴. The number of unclean rows is at most L(2b_bad+4u_reg): a shortest path from an unmarked row to a mark traverses regular unmarked vertices, and its terminal mark must be regular (otherwise the preceding vertex would be incident to a bad edge and already marked). Thus every unmarked row that is counted lies within a length-four walk of a regular mark using only regular vertices. A marked irregular row can be counted directly.

For a clean row i, all vertices at distance ≤4 are regular. All rectangles involving any row j of distance at most two from i would, if present, lie in that ball, and therefore would have marked its vertices. For all such j the rows of S=G−tI are therefore binary with diagonal 1 and v ones. For row i of P(G)=S²−vS every entry is an integer: each contributing nonzero walk lies within distance four where normalized M entries on the contributing edges equal 1/r. If this row were zero, then for every j in the support of S_i, the two binary rows S_i and S_j of weight v would have intersection size v. They coincide. Thus the v supported rows form an isolated row class whose columns each meet only that class; since the degrees all equal r, there are exactly v associated columns. Two different rows have intersection exactly 1 and no repeated pair in the columns, giving a projective plane of order 14 (the block has BBᵀ=14I+J, and equal row and column sums give BᵀB=14I+J too). This is impossible by Bruck–Ryser: 14≡2 mod 4 and its square-free part has prime 7≡3 mod 4. Consequently each clean row contributes at least 1 to ∥P(G)∥_F².

In the spectral estimate, sum T≥δ b_bad, and 4γR²W≥4γ u_reg, because each regular rectangle weighs r^-4. The exact constants satisfy δ≥4Lε and γ≥2Lε. Hence the edge and rectangle terms together cover 2ε per unclean row, and the spectral term covers 2ε per clean row by definition of ε. Their total is at least 2εn. This proves the claimed all-count bound, completing the cofactor induction. The gain is uniform but small; no optimized gap is claimed.

## Reproduction
`node verification/replay.js` recomputes both complete interval certificates and verifies the uniform-loss constants. The finite locality diagnostics check 504 clean rows, including all seven in a genuine Fano plane (where the polynomial vanishes), and 192,254 regular rectangle incidences on the controls. They are diagnostics, not premises of the locality proof. No priority claim beyond the cited source comparison.
