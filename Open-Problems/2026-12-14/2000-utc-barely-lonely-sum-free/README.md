# Eight-speed Schur-triple conjecture — 2026-12-14 20:00 UTC

Let V consist of eight distinct positive integers. Write ML(V) = max over real t of min over v in V of the distance of vt to the nearest integer. The question is whether ML(V) >= 1/8 whenever no three distinct speeds satisfy a+b=c. This is separate from classical eight-speed loneliness at threshold 1/9. Repeated summands are not forbidden; scaling all speeds changes neither condition.

## State of the art before experiments

- [Yi–Gill–Kim–Bu, arXiv:2610.40694v3](https://arxiv.org/html/2610.40694v3): Conjecture 1.20 states the question for every n >= 4; Proposition 20.2 and Table 4 check max V <= 256 for eight speeds. Theorem 15.9 handles seven speeds for all maxima at threshold 1/7. For n=4 the equality comparator without a triple is explicit; Proposition 20.3 rules out equality without a triple for n=5 and n=6. Their Corollary 18.7 explains a Fourier support restriction, not a general impossibility result.
- Corollaries 15.10–15.11 and Theorem B9.1 supersede the conditional estimate in Corollary 15.6: seven-speed tight instances are fully classified, and any primitive eight-speed counterexample has Euclidean norm strictly below 3,898,150,815. The general question is therefore finite, but its residual range is not resolved.
- [Rosenfeld, nine runners including the stationary runner](https://arxiv.org/abs/2512.01912) concerns the weaker classical threshold 1/9. Later higher-runner existence results at the classical threshold are not comparable.
- Searches for the exact conjecture number, the Schur-triple formulation and the eight-speed comparator produced no independent resolution beyond this baseline. This is not a priority guarantee.

Planned target: exact obstructions for separated speed scales, followed by direct checks above 256 in an explicitly specified family. The unrestricted conjecture and the exact census frontier must be reported separately.

## Outcome

A primitive counterexample must have Euclidean norm below **4,604,787**, versus **3,898,150,815** in current Corollary 15.11. The proof transfers the sharp seven-speed gap to planes and uses the parity of the final primitive normal. It leaves the conjecture open and does not change the fully censused height of 256. See the [proof](proofs/height-reduction.md), [hypotheses ledger](hypotheses.md), and [standalone exact replay](verification/replay.js).
