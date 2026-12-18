# Adaptive research ledger

Status: 20 evaluated obligations (18 positive proofs or transfers and two failed candidate implications); 30 not tested. Counts below are control instances, not additional hypotheses.

| Round | ID | Test or proof obligation | Disposition |
| --- | --- | --- | --- |
| 1 | H01 | Ordinary diameter-density alone implies spread regularity under arbitrary thinning | False: very sparse dense-endpoint grids selected from a long dense grid retain dense-endpoint exponent in their own spread. Do not substitute ambient minimum distance. |
| 1 | H02 | Long dense rectangle used as an unrestricted construction passes Definition 7 | No: a largest square patch in a rectangle with sides on scales n^gamma and n^(1−gamma) has order n^(2(1−gamma)), above the eligibility threshold, spread only square-root in its own order. Negative discovery. |
| 1 | H03 | Binary dust × a one-dimensional lattice matches n^gamma in diameter at all scales | Yes: (2B)^J points and O(B^J) diameter, gap at least one. |
| 1 | H04 | Sparse digit blocks survive nonintegral B | Yes: exact formula; independent rational replay including the endpoint 17/5. |
| 1 | H05 | The ratio of consecutive total sizes permits every sufficiently large n without changing exponents | Yes: uniformly bounded; use arbitrary subsets, not a limit sequence. |
| 2 | H06 | Use the longest common prefix of an arbitrary selected subset to control its global diameter | Yes: two children imply the lower gap. |
| 2 | H07 | Choose sub-prefix depth according to the subset's own minimum distance | Yes: vertical block height ≤3δ/5, horizontal gap ≥4δ/5. |
| 2 | H08 | The ceiling factor can be paid with strict slack against 3^s | Yes: 399/400 exact rational margin. |
| 2 | H09 | Near-ratio subsets could break the bound at arbitrarily large eligible sizes | No by disjoint-disk packing: fewer than 40,402 at ratio <100. |
| 2 | H10 | Passing the bound in the plane transfers to the slightly perturbed higher-dimensional construction | Yes: distortion by 9998/10002 and exact slack. |
| 3 | H11 | Arbitrary abscissas allow logarithmic cup/cap height rules | Yes: split halves, and any mixed cup has at most two points of the high half; dual for caps. |
| 3 | H12 | A single perturbation can control every nonvertical original line at once | Yes: y-height perturbation first, orientation coefficient at order epsilon. |
| 3 | H13 | A smaller perturbation handles vertical lines without interfering with H12 | Yes: coefficient at order epsilon², determinant exactly checked. |
| 3 | H14 | Interior rows in the plane contribute at most two points once strict containment is preserved | Yes: there are witnesses on both sides of the row. |
| 3 | H15 | Higher-dimensional line replacements preserve arbitrary prescribed near-column positions | Yes by Károlyi–Valtr as applied in the original paper's Appendix D, then a generic perturbation. |
| 4 | H16 | At most O(2^(J−h)) edges cross out of an h-digit row block on the two monotone chains | Yes: prefix block indices monotone. |
| 4 | H17 | All in-block y-increments lie in 3^h signed classes | Yes: exact signed digit expansion; two numeric replays. |
| 4 | H18 | Equal directed slopes do not contribute more than logarithmic multiplicity even for rational B | Yes: each such run lies on one controlled original line. |
| 4 | H19 | Bounded multiplicity of each integer horizontal increment implies a quadratic total variation cost | Yes: filling the smallest positive integers first proves the bound. |
| 4 | H20 | An optimally chosen h gives a strictly improved planar power for B<4 | Yes: explicit balance, improves the construction exponent, not the unrestricted baseline. |

**Deferred, not tested:** H21 B below 17/5; H22 uniform treatment near gamma=1/2; H23 ternary transverse dust; H24 variable branching; H25 nonstationary contractions; H26 overlapping Cantor digits; H27 using hexagonal packing instead of rectangles; H28 sharp covering constant; H29 perturbation size with polynomial bit complexity; H30 extremal exact constant; H31 asymptotic matching lower construction; H32 lower bound tailored to this product; H33 upper exponent sharpness within all affine products; H34 higher-dimensional fractional projection; H35 multi-coordinate Cantor dust; H36 spherical caps in place of prefixes; H37 simultaneous control of all hyperplanes; H38 multi-direction sweep; H39 higher-dimensional monotone patch decomposition; H40 repeated higher-dimensional lifts; H41 y-nonmonotone boundary accounting; H42 improved logarithm; H43 deterministic recovery of largest convex subset; H44 near-dense regularity with varying gamma; H45 interval regularity at fractional scales; H46 random choice of a digital mask; H47 exact equal-count rotational construction; H48 Hausdorff limit and finite regularity equivalence; H49 comparison with pseudoline order types; H50 normalized spread lower exponent beyond Theorem 8.

Exact checks: first replay 13,335 intervals, 77,370 cover checks, 135 difference-set comparisons, and 238,560 literal integer triple orientations (2,016 vertical, 3,480 other formerly collinear, and 233,064 stable nonzero). Separate rational replay: 2,510 blocks, 2,510 adjacent gaps, and 582,480 digit differences, including rational bases below four. All passed after correcting an initial rational-replay denominator mismatch; the inequality in the proof retained its original form. These are controls, not a finite proof of the asymptotic statement.
