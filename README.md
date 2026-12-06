# Reproducible mathematical results — 6 December 2026

This repository is a public evidence deposit for independently checkable
mathematical proofs, bounds and constructions. It does not announce
acceptance, publication in a journal, or priority over unpublished work.
Research and verification were AI-assisted. Each directory provides the
relevant source comparison and scope. No result here is a proof of
P versus NP, the general Hales–Jewett theorem, or any of the other
general conjectures mentioned inside partial results.

* **Packomania:** [30 independently checkable candidate improvements](packomania/) across two packing benchmarks, submitted for external review.

* **Independent replay of the known quaternary density Hales–Jewett value** 183, published by O’Bryant in 2015.
  Explicit 73-point blocking set and reproducible, independently replayed
  SAT exclusion of 72 blockers: [evidence](density-hales-jewett/).
* **Quadratic assignment:** a rationally certified lower bound of
  44,706,334 on QAPLIB tai256c, not an optimal assignment:
  [evidence](quadratic-assignment/).
* **Truncated multiplication:** field-sensitive tensor rank lower
  bounds and an exact related five-input GF(4) rank:
  [evidence](polynomial-rank/).
* **Group testing:** two exact finite lower bounds, improving the
  cited asymptotic comparison: [evidence](group-testing/).
* **Social Golfer:** explicit schedules for 45 and 66 players, without
  claiming optimality: [evidence](social-golfer/).
* **Graphs:** quantitative results on cubic domination, dichromatic
  witnesses, Bilu–Linial and Szeged–Wiener equality:
  [cubic domination](cubic-domination/), [dichromatic graphs](dichromatic/),
  [Bilu–Linial](bilu-linial/), [Szeged–Wiener](szeged-equality/).
* **Geometry:** [Heilbronn upper bound](heilbronn/),
  [isosceles-free lattice set](no-isosceles/),
  [100 additional OEIS A348469 values](lattice-squares/).
* **Codes:** [117-word covering code](covering-code/) and
  [reduction of 75_9 to 38 candidate quotient designs](configuration-75-9/).
* **Autocorrelation:** [a small certified bound tightening](autocorrelation/)
  with complete credit to its predecessor and a pinned replay.
* **Collatz:** [six excluded shapes with 169 local minima](collatz-cycle-shapes/), building on rStation paper 247. One shape is also excluded at 170 minima; other shapes remain open.
* **Euclidean graph colouring:** [exact bounds in dimensions ten and eleven](euclidean-10-colouring/): 21,609 and 144,060 colours, respectively. The lattice seeds are due to Ivanov and Glushkova.
* **Hadwiger, exact t=7 case:** [restrictions on degree-seven vertices](hadwiger-degree-seven/), with 126 reproducible graph minor checks. The case itself remains open.
* **Hadamard order 2676:** [rigidity and exclusions of specified constructions](hadamard-2676/), with exact rank checks. General existence remains open.
* **Arithmetic circuits on grids:** [a fixed-grid hard-core projection and multilinearization lower bound](arithmetic-hard-core-grid/). This is not a Boolean P versus NP result.
* **Goldbach methods:** [two exact limitations of one-prime Hecke tests](goldbach-method-barriers/), not a proof or refutation of Goldbach and not a Lean submission.
* **Romanoff:** [a smaller upper-density bound](romanoff-density/) using the pinned Salavatov histogram and Giraudin’s method.
* **Covering array:** separately [submitted to the specialist repository](https://github.com/chrispbsmolen/ca-tools/pull/177).

The relevant established bounds and assumptions are cited locally.
An upper or lower bound is not an optimum unless both directions have
been proved. To report an error or stronger earlier result, cite the
exact statement and its proof.
