# Verification scope

The manuscript is a written proof for all orders, complemented by machine-checked statements and finite replay. The exact three-scale characterization is checked in Lean for concrete indexed private-path networks. Not every quantitative corollary in the manuscript has been formalized end to end.

## Lean 4.19.0

Each source is standalone, imports Std, and can be compiled separately. No admitted proof, custom axiom, or native_decide is used.

| Source | Checked statements |
| --- | --- |
| `lean/EGLiteralGeometry.lean` | Exact unbounded normalized arithmetic and cycle-choice arithmetic, private simple path cycle-lifting, three-scale graph necessity, flexible cycle-wise version, actual literal network path/cycle parsing, exact necessary-and-sufficient `exact_literal_geometry_only`, including construction of private routing from geometric data, and the two-window four-scale forest obstruction. |
| `lean/EGQuotientTrail.lean` | Unbounded progression lemma, closed-trail decomposition and divisibility, complementary port paths from edge-disjoint paths, independently chosen port families, exact three-unit condition, local two-step bound on finite simple quotient graphs, global degree bound and density with concrete edge count and derived handshaking. Edge-Menger existence and quotient-to-physical lift remain written proofs. |
| `lean/EGSignedOverlap.lean` | Unbounded interval-gap arithmetic; triangle-even and square-odd switch parity; impossibility of a triangle edge also carrying a long option; diamond and K2,3 exclusion under stated signed-cycle hypotheses. |

The latest literal theorem takes the geometric `LiteralNetwork`, literal option availability and ambient vertex membership; it derives both private routing and cycle parsing. The extremal ear-counting step, sharp construction and equality analysis, scale-gap criterion, full quotient construction and Cauchy-Schwarz estimate, and recognition corollary are analytic written proofs.

Run:
```sh
lean --version    # Lean 4.19.0 (commit 6caaee842e94)
sh lean/run.sh
node verify.mjs
node verify-quotient-networks.mjs
node verify-quotient-arithmetic.mjs
```
The printed dependencies consist only of the usual Lean foundations (`propext`, `Classical.choice`, `Quot.sound`), as applicable. The replay logs are included. Linter warnings are non-fatal.

## Independent finite replay

`verify.mjs` enumerates 15,625 four-vertex and 1,048,576 five-vertex three-scale option-labelled simple branch graphs, then 1,048,576 five-vertex two-scale configurations and 50,000 random binary denomination lists. The exact branch cycle sums are computed directly, not inferred from the theorem. The finite checks exercise the characterization, weighted inequality, overlap contraction restrictions, strengthened quotient count, and binary gap criterion. The new independent exact checks cover 10,277,769 option networks (158,908 dyadic-free), 4,000,004 arithmetic cases and 986,017 port-list combinations. All pass; see `verification.json`. They do not establish the unbounded statements by themselves.

## References and priority

The prior-art comparison and nearest public result, Davis's 2026 mixed-length projections, are cited in the manuscript. The divisible-cycle edge estimate and divisible-code recognition principle are explicitly credited to earlier work. The particular simultaneous three-scale bridge classification, four-scale forest consequence, and signed quotient were not located in equivalent form in the targeted audit. Priority remains provisional; no independent human peer review has taken place.
