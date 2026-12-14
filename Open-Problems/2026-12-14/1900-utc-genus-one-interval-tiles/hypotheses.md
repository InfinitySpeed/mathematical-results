# Adaptive hypothesis ledger

| Round | Scoped tests executed | Result and reason for next step |
|---|---|---|
| 1 | Mirror placement with unequal arms; touching arms at m=b; both mirror orientations; same-orientation replacement for unequal arms | The mirrored pair keeps equal resultant arms; m=b touches rather than overlaps. Switching orientation changes the separation. Same-orientation offset a fails for unequal arms: with a=2,b=3,m=6, the two second arms [8,10] and [10,12] overlap, motivating fusion only after symmetry. |
| 2 | Equal-arm fusion; exact touch; overshoot; composition by independent cell-multiplicity kernel; arbitrary positive dilation on a fixed lattice sampling | Fusion works exactly at or below th=L for this prescribed placement; overshoot overlaps. Uniform inflation is reversible at the existence level. This permits testing normalized gaps, not just literal small gaps. |
| 3 | Gap 0 in dimension one; normalized gap 1; normalized gap 2; 1D converse for equal arms; small equal arms all gaps; (1,3) all gaps; (1,4) all gaps; unconditional applicability of this criterion | Seven analytic statements above hold; the last fails at 2(6)3. No claim about that tile in Z³. |
| Not tested | Arbitrary two-dimensional patch replacements, mixed-direction supertiles, minimum dimension outside the stated cases, general genus-one uniform bound | No conclusion. |

17 scoped investigations in three stages, not 50 hypotheses. Literal checks: 14,720 mirror decompositions, 7,886 equal-arm fusions, 110,160 sublattice restrictions (all residues in the tested range), 41,245 composed full cell-multiplicity vectors, and 3,000 gaps per each of three groups of small-arm tests. The infinite statements follow from the proof; these counts do not constitute an independent proof of Cambie's results. Analytic negative checks (for example overshoot) are not included in the replay totals.
