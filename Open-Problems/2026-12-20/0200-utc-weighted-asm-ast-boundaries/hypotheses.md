# Adaptive ledger
Four rounds, 24 assessed, 26 untested.

1–6, reductions. H01 no negatives means matrices are permutations. H02 no negatives implies distinct AST columns. H03 replacing actual AST columns by their ranks immediately gives a bijection: false, already at n=3 some rank words have no preimage (e.g. 213). H04 all lower matrix intervals contain the first slot: true. H05 delete first row and compress to smaller clipped problem: proved. H06 direct recurrence factors by q-weight: proved.

7–12, triangle encoding. H07 each fixed used set has independent product over expanding rows: proved. H08 right margins contribute q^{sum j b_j}, verified. H09 shell nonnegativity follows exactly from feasible slot counts. H10 ignoring the right-side weights is safe: false. H11 both-side state factors into Gaussian binomial and shifted factorial: proved. H12 left-only propagation rescales the same vector, proved.

13–18, results. H13 terminal forced descent supplies [l]!, proved. H14 reflection handles the opposite orientation, verified. H15 count formula also gives exact boundary sizes by differences, true. H16 same product for all negative counts, rejected as deduction; Marked -1 rows change support model. H17 unweighted boundary theorem is a new implication here, false; prior Gangl/Correia credited. H18 known tight boundary transformation retains inversion, checked from strict pair and μ definitions.

19–24, verification. H19 row-prefix inversion evaluation works on padded AST rows, confirmed by direct pair method. H20 full exact histograms through seven match: passed. H21 bottom-up replay up to six agrees: passed. H22 q-factor gives exact mean: proved. H23 variance grows uniformly away from W=1: proved. H24 uniform Gaussian convergence follows from the width and third-moment bounds. H25–H50 deliberately untested. No result for the full μ>0 conjecture beyond finite controls and the known tight boundary.
