# A joint spectral obstruction for a putative linear [13,8] seven-cycle code

## Character identity

Let H be a rank-r matrix over F_7 with n columns, C=ker H, and let T={-1,0,1}. The linear set C is independent in the n-fold strong power of C_7 exactly when C intersects T^n in {0}. Put ζ=exp(2πi/7). For a real or formal variable z and each a in F_7, set B_z(a)=1+z(ζ^a+ζ^{-a}). Character orthogonality gives the exact polynomial identity

    sum_{y in F_7^r} prod_i B_z(y·H_i)
       = 7^r sum_{e in T^n with H e=0} z^{wt(e)}.

Indeed, expand the product before summing over y: the term indexed by e survives iff H e=0. For an independent C, the right side is identically 7^r. As H has rank r, the evaluations yH run exactly once through the dual code. Multiplication by ±2 on a nonzero dual line cyclically rotates the three magnitude classes a=±1, ±2, ±3; signs do not matter. If its weight is k and those class sizes are (a,b,c), the polynomial term for that line is the sum of the three cyclic choices, each counted twice, times B_z(0)^(n−k). Cyclic rotations, not arbitrary permutations, define a class.

## Positivity and a joint budget

Let s=2 cos(π/7), z=1/s, and t=7s/(s+2)=theta(C_7). Then B_z(0)=7/t and B_z(3)=0, while B_z(1), B_z(2)>0. Write q_i=B_z(i)/B_z(0), so q_1≈0.801937736, q_2≈0.356895868, q_3=0. With 0^0=1, put

    w(a,b,c)=2(q_1^a q_2^b q_3^c + q_1^b q_2^c q_3^a + q_1^c q_2^a q_3^b).

Divide the identity by B_z(0)^n and separate the zero dual word. Then an independent linear code of dimension n−r satisfies

    sum_{dual projective lines D} w(a_D,b_D,c_D) = t^n / 7^(n−r) − 1.

Every summand is nonnegative. For n=13, r=5, the right side is in (0.02339, 0.02340), so an over-budget profile is impossible. The same applies to the sum of any distinct dual lines, even when each passes alone. The catalogue's December 12 flat bounds imply weights at least 5. The rational verifier exhausts cyclic classes at weights 5 through 13; exact excluded counts are respectively 5,4,4,4,4,3,3,3,2 out of 7,10,12,15,19,22,26,31,35. A weight-five word must use all three magnitudes, with cyclic multiplicities (1,1,3) or (1,2,2). There are 86 unordered class-pair incompatibilities including repeats of a class; the word 'pair' refers to two distinct projective lines. The seven surviving classes costing more than half of the total budget have (weight; cyclic multiplicities) (6;0,2,4), (7;0,3,4), (8;0,4,4), (10;0,7,3), (11;0,8,3), (12;0,9,3), and (13;0,11,2). Across all seven, at most **one** dual direction can occur.

All comparisons can be made rational. The three numbers 2cos(2πj/7), j=1,2,3 in descending order, are the roots of X^3+X^2−2X−1, from the cyclotomic sum. The verifier separates them into explicit rational intervals using endpoint signs, propagates intervals to t and the q_i, and verifies strict inequalities. For both single and pair tests, lower and upper bounds give the same count, so there are no ambiguous rounded cases.

## What the relaxation does not prove

The polynomial can be checked by cyclic convolution with coefficients indexed modulo 7. A nontrivial orbit has trace 6 at exponent 0 and −1 at each exponent 1–6. The supplied aggregate histogram gives the constant 7^5; the independent replay checks 14 exact integer evaluations of a degree-at-most-13 polynomial, rather than coefficient matching. This certifies **feasibility of the aggregate conditions only**. In the actual dual projective space there would be 2,801 lines. Counting functionals vanishing at a selected column (400 directions), at a pair (57), and at triples and quadruples gives the integer incidence checks in the verifier. For triples use 57 directions at rank 2 and 8 at rank 3; for quadruples use 8 at rank 3 and 1 at rank 4. The witnessing histogram respects these checks as well as a nonnegative plane occupancy profile. It does not construct H, and gives no evidence that some H realizes it. Full consistently labelled projective incidence, rather than just its moments, remains to be enforced.

The budget is useful only as a necessary condition in this setting: it neither raises a lower bound nor lowers an unrestricted upper bound for Shannon capacity.
