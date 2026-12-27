# Verification

1. Initial uniform stellar refinements of an interior triangular face: nine depths, up to 9844 vertices, no repeated universal gradient detected. Negative; initial transient checker not preserved. No claim that all refinements fail.
2. Bounded-degree three-column reflection strip and wider odd-width grid strips: 50 distinct base instances (m=1,...,50), and 51 widened instances (k=2,3,4, m=1,...,17). Checked exactly by graph construction, geometry, vertex deletion, and independent modular Dirichlet elimination. The 50 base instances and 51 wider instances are parameterized examples, not 101 independent conceptual architectures.
3. Derived full symbolic gradient class spectrum and independently checked exact integer recurrence/harmonic equations for m=1,...,200. This includes the edge multiplicity formula, with m=1 exception max(m,2).
4. Smaller two-rail fan with separately balanced cap: 50 distinct instances (m=1,...,50), independent modular harmonic solves and cut/geometry checks; constant functional independent of m.
5. Analytical pattern insertion count, asymptotic rate, logarithmic random-map conclusion and linear lower size bound; no numerical experiment represented as proof. These use exact symbolic arguments.

The finite tests supplement, but do not replace, the general symbolic proof.

Files:
- modular-geometry-check.js: 50 base and 51 widened instances; 1,130,742 segment pair tests, 1,284,864 vertex-edge tests, 232,348 connectivity deletion tests (base exhaustive, wider sampled), 147 nonsingular modular solves, 3 singular-prime skips, 11,250 base-axis coefficient checks, 34,632 modular harmonic equations, 33,750 full closed-form checks, 1,377 wider axis checks.
- bigint-formula-check.js: m=1,...,200, 121,400 exact harmonic equations, 102,500 oriented edge gradients, 62,500 distinct universal class entries; all exact multiplicity assertions passed.
- fan-check.js: m=1,...,50, 103,475 exhaustive deletion checks, 533,525 segment cases, 482,250 vertex-edge cases, 147 nonsingular modular solves and 3 singular-prime skips, 11,250 rung coefficient checks, 2,700 exact odd harmonic equations, 23,823 modular harmonic equations.

For standalone replay with Node or V8 evaluate each script; it sets globalThis.result with counts. The scripts are independent finite checks; the all-m proof is given in README.md. The primary proof avoids modular arithmetic unsoundness and does not rely on finite tests. Prior-art search and counting proof are not formal Lean compilations.
