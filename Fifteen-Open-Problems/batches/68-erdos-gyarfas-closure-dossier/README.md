# Erdős–Gyárfás #64: global reductions, two-terminal blocks, and pentagon quotients

**Research log only. The conjecture remains open.** The private working manuscript is not part of this public archive. This directory combines the previously missing seven-route and 25-route archives with the latest 20-test ledger and exact arithmetic replay. The archives preserve the original proof notes and independent test counts; the counts are not percentages of the conjecture.

## Results and dependencies

- [Twenty proof-route tests and key proofs](TWENTY-TESTS.md)
- [Standalone arithmetic replay](ring-replay.js) (Node.js; no third-party packages)
- [Seven global routes, original proofs](Erdos-Gyarfas-7-pistes-globales.zip), SHA-256 `d8871488021cb59d0809d12037c3679a4d425ce360b65e1dbd8df77a92f9b8fe`.
- [Twenty-five pentagon follow-ups, original proofs](Erdos-Gyarfas-25-tests-pentagones.zip), SHA-256 `f7f1b205be61b57f3be7a718a05b829fd7627395af074270596112a6efc2416d`.

## Earlier work already in this repository

- [Maximum-degree bounds and density](../../../graph-theory/extremal-graphs/erdos-gyarfas/), notably the unconditional Δ ≤ floor[3(n−1)/8] under no C4 or C8.
- [Pathwidth five, 33-vertex witness, and exact replay](../65-erdos-gyarfas-pathwidth-five/).
- [100-route ledger, deficit bound, and bounded auxiliary classification](../66-erdos-gyarfas-100-hypotheses/).
- [Alternating-walk replay](../10-erdos-gyarfas-table-check.md), [cyclic C6](../50-erdos-gyarfas-c6-sharp.md), [odd abelian quotient](../51-erdos-gyarfas-odd-abelian-quotient.md), [elementary abelian 2-quotient](../54-erdos-gyarfas-elementary-two-quotient.md), [separated ladder](../55-erdos-gyarfas-separated-ladder.md), [small prisms](../60-erdos-gyarfas-small-prisms.md), and [cyclic half-turn](../63-erdos-gyarfas-even-cyclic-half-turn.md). These are restricted to specified Cayley/quotient families.

## Primary baselines used

[Ducoffe–Dumitru, §§2–5](https://arxiv.org/html/2609.28594v1) (general finite ranges and smaller-graph reductions); [Garcia, §3](https://arxiv.org/html/2609.04686v1) (three-port length sums); [two-terminal equivalence, 1 December](https://isitsolved.com/journal/2612.00582/a-lean-formalization-of-iis-2611-00573-and-a-path-length); [trimmed connector classifications](https://isitsolved.com/journal/2612.00613/a-lean-formalization-of-iis-2611-00573-and-an-exact-two-copy); [MathLab, §§3, 5, 9–10](https://hexagonmath.org/pdf/2612.01080v1) (10 December). No priority or external review is claimed. The balanced-colouring result (#617) concerns a different question.
