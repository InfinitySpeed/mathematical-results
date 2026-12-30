# Exact arithmetic and network replays

Run from this directory using Node.js (no third-party dependencies) and Python 3.9+:

    node verify_sharp_exponent.js
    node verify_central_band.js
    node verify_low_central_band.js
    node verify_stability.js
    node verify_subcubic_orientations.js
    python independent_check.py

Expected outputs:

| Check | Result |
|---|---|
| Sharp exponent | 25 table evaluations; 1,636 local inequalities; 50,131 multigraph configurations; 129,219 edge checks, including 1,626 exceptional bundles |
| Sharp graft | Complete switching enumeration for t=0,1,2,3; 1,64,4,096,262,144 switchings; exactly 1,44,1,936,85,184 distinct displayed trees |
| High central band | 32 table evaluations; 18 finite nonactive types; 35,236 large local checks; 250,945 integer pairs; 89,089 multigraphs; 228,167 edge checks, including 2,812 exceptional bundles; 11 binary network constructions |
| Low central band | 35 table evaluations; 40 finite nonactive types; 9,054 large local checks; 200,671 integer-pair mixtures; 1,492 multigraph checks; six binary network constructions |
| Stability | 1,676 exact comparisons |
| Subcubic orientation formula | 32,886 multigraphs; 25,154 connected cases; 41,023 component-profile checks; 500 cubic orders |
| Independent Python checker | 87 exact coupling comparisons; 17,134 local support inequalities |

The Node.js checkers use integer arithmetic throughout their proof-relevant comparisons. The Python checker independently recomputes the conditional-loss expressions and tests the two supporting inequalities by clearing rational powers with integer arithmetic. The unbounded statements rely on the analytic monotonic tail and coupling arguments in the proofs; the finite checks do not substitute for them.

All checks were rerun successfully. The multigraph collections overlap and should not be added together as a count of distinct configurations. Network tests verify binary degrees, acyclicity, visibility and switching outputs for the stated constructions; they are not exhaustive searches over all networks.
