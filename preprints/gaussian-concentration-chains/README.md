# Gaussian concentration for chains with non-summable memory

With an application to exact parallel sampling. AI-assisted preprint, not peer reviewed.

[PDF](manuscript.pdf) · [LaTeX](manuscript.tex) · [Lean sources](lean/) · [Zenodo](https://doi.org/10.5281/zenodo.25704728)

- **Theorem A.** Gaussian concentration for finite-alphabet chains with probabilities
  bounded below and variation at distance k at most C(k+1)^(-β), for every β > 1/2,
  with no smallness assumption. Time-dependent kernels are allowed.
- **Theorem B.** Exact parallel sampling in exp(O(log n / log log n)) adaptive rounds for
  binary chains whose single-symbol influence decays like d^(-α), α > 3/2. Asymptotic
  only; it gives no practical speed-up.
- **Theorem C.** The exponent 1/2 cannot be improved, using a time-dependent monotone
  kernel. For stationary kernels, sharpness already follows from earlier work cited in
  the paper.

## What is machine-checked

The statements of the three theorems and their corollaries are formalised in Lean 4.37.1
with mathlib v4.37.1. There is no `sorry`, and the only axioms are `propext`,
`Classical.choice` and `Quot.sound`. The written proofs and the explicit constants in the
paper are not themselves checked by Lean. See [lean/README.md](lean/README.md) to build.
