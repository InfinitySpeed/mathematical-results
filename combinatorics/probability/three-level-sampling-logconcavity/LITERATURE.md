# Literature and scope

- Hwang, Jang, Oh and Oh, [Graded dimensions of Specht modules: formulas and coefficient properties](https://arxiv.org/html/2612.40405v1), Theorem 5.10 and Conjecture 2(2): hook application, with the two-row assertion remaining separate.
- [alvinhhh/solved-conjectures, graded hooks](https://github.com/alvinhhh/solved-conjectures/blob/c162a4f8c8672a31d703ee29653b8dfe72ce4631/results/graded-hooks/PROOF.md): independent hook proof, restricted to balanced nonzero multiplicities and sufficiently many zeros.
- [Matthew-Eucaristo/math-problems, hook log-concavity](https://github.com/Matthew-Eucaristo/math-problems/blob/4f921c39127bb347a210658e1dc5337595db5ef0/problems/hook-log-concavity/README.md): independent proof using A >= max(B,C); overlapping Fourier grouping method. 
- Saumard and Wellner, [Log-concavity and strong log-concavity: a review](https://doi.org/10.1214/14-SS107), background rather than the three-level necessary-and-sufficient theorem.

The hook assertion is not claimed as new. The distinct result is the exact criterion for every sample size (including asymmetric multiplicities beyond either hook proof), its sharp reciprocal-weight extension, and its strictness classification. Searches of the primary arXiv paper, GitHub code (37 exact arXiv-identifier matches), web literature, Zenodo and Hexagon using three-level sampling, signed hypergeometric, finite population weights and log-concavity terms did not locate that sharper criterion. This is a scoped literature comparison, not an absolute priority claim.

## Reproduction

Run `node verify.js` and `node weighted-and-strict.js`. The exact integer checks replayed 260,876 retained-expression identities, 131,048 log-concavity comparisons, direct pair enumeration over 196 populations, 848,316 admissible weighted comparisons and 14,119,120 strictness comparisons (128 predicted equalities). No discrepancy occurred. These are finite diagnostics supporting the general proof, not its substitute.
