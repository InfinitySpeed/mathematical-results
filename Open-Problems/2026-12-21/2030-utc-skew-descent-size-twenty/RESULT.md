# No counterexample with 20 cells and both dimensions at least four

**Exact finite result.** Every connected skew Ferrers diagram with 20 cells, at least four rows and at least four columns has a real-rooted ordinary descent polynomial. Together with [Lavault's three-row census](https://hexagonmath.org/pdf/2612.05299v1) and transposition, this answers the size-20 higher-dimensional question in §10 of that paper. It does not undo the known two-row counterexamples, and does not settle sizes above 20 with more than three rows.

| Number of rows after orienting rows ≤ columns | Normalized representatives | Nonreal zeros found |
|---:|---:|---:|
| 4 | 10,143 | 0 |
| 5 | 49,558 | 0 |
| 6 | 151,343 | 0 |
| 7 | 312,792 | 0 |
| 8 | 448,300 | 0 |
| 9 | 403,950 | 0 |
| 10 | 155,682 | 0 |
| Total | 1,531,768 | 0 |

Representatives remove translation and 180-degree rotation; equal-width/equal-height transposition pairs may both be present. The separate four-row scans are also complete at sizes 21, 22, 23 and 24, with 13,521, 17,973, 23,375 and 30,304 representatives respectively, again with zero failures for width at least four. These extensions do not make a larger all-shapes claim.

## Exhaustiveness and exact arithmetic

A connected skew diagram is uniquely encoded, up to translation, by its positive row widths w_i and the adjacent overlaps o_i in 1 through min(w_i,w_{i+1}). Starting at the bottom with left offset zero, set the upper left offset to the next offset plus w_{i+1}−o_i; both partition orders then follow. Rotation reverses the two encodings and can be coupled with complementation of labels, preserving the number of descents. Transposition complements the descent set, so reverses the polynomial up to the factor t^(n−1) and does not affect nonreal roots. The width is the cell count minus the sum of the overlaps. With both dimensions at least four and rows ≤ columns, there are at most ten rows at size 20. The generation scans precisely these menus. A separate enumerator checks the menu sizes.

At k positive labels, Jacobi–Trudi specializes to the exact determinant with entry h_d(1^k)=binom(k+d−1,d), d=λ_i−μ_c−i+c; it is zero for d<0. Standardization gives s_{λ/μ}(1^k) = sum over T of binom(k+n−1−des(T),n), so multiplying the series by (1−t)^(n+1) recovers W. The computations use exact integer Bareiss determinants and signed primitive remainder Sturm sequences. Zero factors are removed, and any nonconstant gcd with the derivative is checked again. The native 128-bit determinant path uses checked arithmetic and falls back to arbitrary precision on overflow; periodic evaluations agreed with the independent GMP determinant implementation. The coefficient cutoffs follow from column strictness and the reciprocal polynomial for the transpose. No floating-point root test enters the classification.

The Python replay uses the full coefficient range and a second rational Sturm implementation. Direct enumeration of tableaux matches the formula on all 238 small controls and on separate systematic samples; it reproduces Lavault's degree-seven example with five distinct real roots and two of the published three-row failures. The scans before and after the C++ resume boundaries overlap at row counts seven through nine; overlapping counts are not added. The last 2,304 four-row size-24 checks are a disjoint suffix after the first 28,000. See exact [replay instructions](verification/README.md).

## Separate closed formula for a ribbon family

Take one long row of length L≥2 with a singleton rows above and b below, and consecutive overlaps all equal to one. For every a,b≥0 the coefficient of t^(a+b−j) is

    binom(L+j−2,j) binom(L+a−1,a−j) binom(L+b−1,b−j), 0≤j≤min(a,b).

Proof. Record the row types A,M,B as labels increase. These are shuffles of three chains; B is forbidden before the first M and A after the last M. The number of descents is a+b minus the number of AB adjacencies: each B is a descent, successive A entries contribute within their runs, and a run of A contributes one extra descent unless followed by B. Mark r AB pairs and collapse them to C. If x,y are the numbers of uncollapsed A,B in the middle between first and last M, the count is (x+y+r+L−2)!/(x!y!r!(L−2)!), summing over x≤a−r and y≤b−r. Thus the generating function for marked pairs, with z recording the marks, is 1/[(1−x)(1−y)(1−x−y−zxy)^(L−1)] in the A,B size variables x,y. Substitute x↦tx, y↦ty and z↦t^(−1)−1 to give descent weights. Then the final denominator factors as [(1−tx)(1−ty)−txy]^(L−1), and expanding the last term gives the displayed formula.

It implies strict ultra-log-concavity after removing the initial zero factor, in every nonvacuous degree: assuming a≤b, divide the reversed coefficients by binom(a,j). Successive ratios are (L+j−1)(b−j)/(L+j)^2, strictly decreasing for 0≤j<a. These checks lift across all parameters in this ribbon family, not to all skew shapes. A separate exact real-root search found no failures for 3≤L≤6 and sizes through 105, but no real-root theorem for those infinite families is claimed. At L=2 there are failures starting at size 21 within this family, consistent with two-row phenomena after transposition. No priority claim for the formula or census beyond the sources checked.
