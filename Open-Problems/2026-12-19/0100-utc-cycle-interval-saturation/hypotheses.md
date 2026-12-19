# Adaptive ledger
1. Measured each of 16 forbidden-interval / core-family targets before attempting a proof: rows r=7,8,9,10; columns K4, diamond, K3,3, triangular prism. Edge length ranges respectively 2..5, 2..5, 2..4, 2..4. Best gap relative to Theorem 1.2 (positive is better, dash is no witness):
   - 7: 0, 0, −1, dash.
   - 8: 0, dash, 0, dash.
   - 9: 0, 0, 0, dash.
   - 10: +1, dash, 0, dash.
   These are 16 mathematical scopes, not 177,944 hypotheses; 177,944 assignments. The first failing condition is logged, so failure columns are not marginal counts.
2. Adopted 3,3,4,4,4,4 for r=10 and tested the explanation by three opposite-length pairs (17). Proved balanced construction for every r≥7; duplicate four-arm-theta witnesses for odd r already follow from the source. Tested invariance under the rooted attachment (18); proved for all k and r≥7.
3. Pivoted to unrestricted lower bounds after the sparse core was found. Tree/unicyclic order limit (19), cactus bicyclic limit (20), theta with a triangle limit (21), and rigidity of triangle-free theta (22) proved separately. The direct-leaf-on-long-cycle conjecture that would increase diagonal order at fixed excess (23) is false. These replace unverified extrapolation from small kernels.
4. Composed these into the entire diagonal (24) and the short strip with odd exceptions (25). Two exact checkers agree on 213 targeted graph instances (including direct-leaf countercontrols). Remaining 25 of the original 50 target slots were not tested: other weighted kernels / extra short edges (26–34), extremal uniqueness and spectra (35–40), all larger orders at fixed r (41–50). No verdict on these.

Run `node verify.mjs`, or add `--sweep` to recreate the bounded first stage. The first checker walks all paths out of each source; the second independently queries each pair, suppressing the queried edge for the forbidden-cycle check, with a BigInt vertex mask. Computation checks the concrete instances, not the quantified lower bound; the proof supplies that bound.
