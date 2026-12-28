# Reproducibility: Contraction Rigidity for Erdős–Gyárfás (version 2)
The manuscript contains conventional proofs and machine-checked components. The original conjecture is open.

## Lean 4.19.0 (commit 6caaee842e94)
All five standalone modules import Std and compiled independently:
- EGLiteralGeometry.lean: literal private paths, exact three-scale and four-scale statements.
- EGQuotientTrail.lean: complementary path/trail arithmetic and the original extreme quotient density.
- EGSignedOverlap.lean: signed triangle/square consequences of stated lifting premises.
- EGContractionProfiles.lean: exact Boolean profile encoding and affine cover lower bound.
- EGSignedTheta.lean: arbitrary-positive cross-weight iff, eight-unit complementary parity, weighted theta cancellation, finite signed middle graph inequality.
The complete graph-geometric root, packing, and lift arguments remain written mathematics. No claim of fully formalized conjecture-level result is made. The printed axioms are ordinary Lean foundations only.
Run `sh lean/run.sh`.

## Independent finite replay
Run `python3 verify-packing.py` (1200 exact maximum-packing instances, 302 cubic and 898 irregular; checks local availability and contribution inequalities, no conjecture counterexample search).
Run `python3 verify-spectrum.py` (1,280,128 pairs of r,w compared to direct powers, zero mismatches).
V1 checkers: `node verify.mjs`, `node verify-quotient-arithmetic.mjs`, `node verify-quotient-networks.mjs`; see verification-v1.json. Those exact V1 files are carried over.
The prior-art audit is separate from the public-facing proof package.
