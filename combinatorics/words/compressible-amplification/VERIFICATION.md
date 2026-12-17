# Verification record

The archived source files were reopened and the following checks were run before integration on 2026-12-17.

- Exact reference solver: 133 independent coloring comparisons and 1,024 graph-embedding checks.
- Zero error: 200 rational-series comparisons and independent enumeration of small words and components.
- Error at most one: 150 coefficient checks, word enumeration through length 14, six lattice comparisons and 20 exact local covers.
- Error at most two: the published integer template verifier checked 242 lengths. A separate archived JavaScript verification checked 248 lengths and 1,310,370 histograms, including n=100 and n=101.
- Binary pair density: 301 lattice-transversal checks and 147 high-tolerance certificates. Finite recurrence: 941 proof-control cases and 65 exact recomputations.
- Solver: 232 all-radius comparisons, 819 standalone graphs, and 61,821 alternate support checks. The independent certificate script covered all 2,552 profiles of its stated instance and checked all 21 witness pairs.

The Lean files and pinned build instructions are from the previously audited package. Its [base axiom report](formal/AUDIT-BASE.txt) and [coloring theorem report](formal/AUDIT-LEAN.txt) are included. A fresh full Lean/mathlib build was not completed in this integration; the checks above are separate executable replays and do not imply that every paper proof was formalized.
