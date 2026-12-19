# 50 candidate hypotheses, four adaptive rounds

24 evaluated, 26 not tested. No seed, parameter-grid point or raw control is counted as a separate hypothesis. Exact proof claims refer to proofs/window.md; finite numerical checks use verification/replay.js.

| ID | Stage | Hypothesis | Finding |
| --- | --- | --- | --- |
| 1 | Reduction | Keep host conditions above p0 | proved by monotone coupling with Ren–Yan Claim 3.2 |
| 2 | Reduction | Exact cutoff in each residue | proved k=an+O(1) from residue arithmetic |
| 3 | Reduction | Separate clique marker from the count | proved for one root via disjoint edges; literal census |
| 4 | Reduction | Obstruction colouring remains valid under all missing-edge patterns | literal replay, 12480 marked roots, plus published Observation 2.2 |
| 5 | Reduction | Delete a disjoint test vertex without changing mark | literal replay, count shifts by at most one |
| 6 | Reduction | Use constant p0 as distribution center | rejected analytically: leading shift dominates the limiting width |
| 7 | Overlap | Use raw covariance second moment without truncation | rejected as a uniform proof strategy by 1492 rate counterexamples |
| 8 | Overlap | Condition on exact shared-neighbor set and delete union | proved the two-arm binomial factorization |
| 9 | Overlap | Strict shared variance rho<l/s | proved by decreasing geometric weights; 30420 rational controls |
| 10 | Overlap | Unconstrained saddle when inside the cap | proved strictly above 2s-l |
| 11 | Overlap | Boundary saddle when cap is active | proved by exact square identity |
| 12 | Overlap | Local cap maintains the one-root mean | proved by the one-arm rate gap |
| 13 | Overlap | Cap globally invisible in probability | proved by first moment for smaller root sizes |
| 14 | Window | Use Poisson intensity without clique coefficient | rejected: factor gamma stays in limiting intensity |
| 15 | Window | Moderate-tail correction includes log log n | derived from the Gaussian tail prefactor |
| 16 | Window | Finite atomic rounding changes limiting center | rejected: O(1) shifts are negligible |
| 17 | Window | Remove one earlier disjoint root's coordinates | proved by induced-graph near-boundary coupling |
| 18 | Window | Avoid assuming independence of marked roots | proved by sequential void bounds and Harris |
| 19 | Window | The x coordinate reorients when changing density | checked analytically that larger x increases success |
| 20 | Transfer | Use direct intensity inversion to avoid asymptotic marginal error | 135 numerical inversions and analytic asymptotic equivalence |
| 21 | Transfer | Use fixed-edge rather than binomial graph | proved with monotone sandwich at x+-eta |
| 22 | Transfer | Normalize the edge-process hitting rank | proved by the fixed-edge CDF |
| 23 | Transfer | Transfer to last-obstruction disappearance | published coupling plus the new window result |
| 24 | Transfer | Treat exact intensity as an exact finite-n success law | rejected as a justified inference; calibrated only the marginal |
| 25 | Deferred | Explicit Berry–Esseen rate for the void limit | Not tested in this occurrence; not needed by, or not implied by, the fixed-r,s theorem |
| 26 | Deferred | Uniform range with number of colors growing | Not tested in this occurrence; not needed by, or not implied by, the fixed-r,s theorem |
| 27 | Deferred | Uniform range with s growing | Not tested in this occurrence; not needed by, or not implied by, the fixed-r,s theorem |
| 28 | Deferred | Induced root graphs other than cliques | Not tested in this occurrence; not needed by, or not implied by, the fixed-r,s theorem |
| 29 | Deferred | Different clique-marker probability tending to zero | Not tested in this occurrence; not needed by, or not implied by, the fixed-r,s theorem |
| 30 | Deferred | Sparse complements q tending to zero | Not tested in this occurrence; not needed by, or not implied by, the fixed-r,s theorem |
| 31 | Deferred | Dense complements q tending to one | Not tested in this occurrence; not needed by, or not implied by, the fixed-r,s theorem |
| 32 | Deferred | Nonuniform independent edge probabilities | Not tested in this occurrence; not needed by, or not implied by, the fixed-r,s theorem |
| 33 | Deferred | Random regular graph analogue | Not tested in this occurrence; not needed by, or not implied by, the fixed-r,s theorem |
| 34 | Deferred | Hypergraph host proposition | Not tested in this occurrence; not needed by, or not implied by, the fixed-r,s theorem |
| 35 | Deferred | Alon–Frankl–Lovász transition window | Not tested in this occurrence; not needed by, or not implied by, the fixed-r,s theorem |
| 36 | Deferred | Full point-process convergence | Not tested in this occurrence; not needed by, or not implied by, the fixed-r,s theorem |
| 37 | Deferred | Factorial moments of all clipped counts | Not tested in this occurrence; not needed by, or not implied by, the fixed-r,s theorem |
| 38 | Deferred | Multivariate neighboring residue couplings | Not tested in this occurrence; not needed by, or not implied by, the fixed-r,s theorem |
| 39 | Deferred | Explicit second-order remainder for hitting rank | Not tested in this occurrence; not needed by, or not implied by, the fixed-r,s theorem |
| 40 | Deferred | Sharper third-order KL centering | Not tested in this occurrence; not needed by, or not implied by, the fixed-r,s theorem |
| 41 | Deferred | Median bias for n=30000 | Not tested in this occurrence; not needed by, or not implied by, the fixed-r,s theorem |
| 42 | Deferred | Poisson total variation estimates | Not tested in this occurrence; not needed by, or not implied by, the fixed-r,s theorem |
| 43 | Deferred | Joint distribution of the last and penultimate obstruction | Not tested in this occurrence; not needed by, or not implied by, the fixed-r,s theorem |
| 44 | Deferred | Marked spatial distribution of extremal roots | Not tested in this occurrence; not needed by, or not implied by, the fixed-r,s theorem |
| 45 | Deferred | Largest defect below the transition | Not tested in this occurrence; not needed by, or not implied by, the fixed-r,s theorem |
| 46 | Deferred | Uniform in extreme x tails | Not tested in this occurrence; not needed by, or not implied by, the fixed-r,s theorem |
| 47 | Deferred | Sensitivity to adversarial missing edges | Not tested in this occurrence; not needed by, or not implied by, the fixed-r,s theorem |
| 48 | Deferred | Sharper host-condition failure exponents | Not tested in this occurrence; not needed by, or not implied by, the fixed-r,s theorem |
| 49 | Deferred | Early graph-process least deletion certificate | Not tested in this occurrence; not needed by, or not implied by, the fixed-r,s theorem |
| 50 | Deferred | Independent finite simulation of the global Ramsey property at large n | Not tested in this occurrence; not needed by, or not implied by, the fixed-r,s theorem |
