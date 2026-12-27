# Asymptotically optimal pebbling of Kneser graphs

AI-assisted research, December 24, 2026. Not peer reviewed.

For the odd Kneser graph O_t=K(2t+1,t), order n=binom(2t+1,t), the proof establishes

  n ≤ π(O_t) ≤ n+32(t+2) binom(t,ceil(t/4)) binom(t+1,ceil(t/4)+1), t≥16.

Consequently π(O_t)=n+O(n^β (log n)^(β/2)), β=0.811278124459…, and π(K(m,t))/binom(m,t) tends uniformly to one as t grows with m≥2t+1. The manuscript also proves the numerical upper-bound Conjecture 2 of Akdogan–Yerger (2026), for every t≥55, and answers Adauto et al.'s Problem 22 asking for a constant-factor upper bound. The Hurlbert exact Class 0 conjecture remains open; asymptotic equality is not exact equality.

- [Full proof (PDF)](kneser_pebbling_general.pdf) and [LaTeX source](kneser_pebbling_general.tex).
- Run the four accompanying Python and JavaScript verification programs to reproduce exact rational inequalities and small-graph controls. They supplement, not replace, the analytical proof.

## Comparison with prior and contemporary work

- [Adauto et al., LATIN 2024](https://doi.org/10.1007/978-3-031-55601-2_4), Problem 22, asks for a constant-factor bound; Theorem 10 provides an earlier general superlinear upper bound.
- [Akdogan–Yerger, arXiv:2612.37687v1](https://arxiv.org/html/2612.37687v1), establish exact Class 0 for K(7,3), bound K(9,4) by 139, and propose their numerical general bound for t≥55. The finite small-t exact results are theirs.
- [Henry Chan Jung, Transoperability 1281, Dec. 25, 2026, v1.0.1](https://doi.org/10.5281/zenodo.25627205) reports independent exact verification of π(O_t)≤2n for t≤600, with the general proof explicitly incomplete, including sharper finite small-t estimates. It does not establish the above sublinear additive or uniform all-Kneser results. See [author's public description](https://www.transoperability.com/research/1281/).
- The high-connectivity/diameter and dense Kneser Class 0 results of Czygrinow et al. and Clarke–Hochberg–Hurlbert are credited in the manuscript, not claimed as new.

The comparative table inside the manuscript uses Adauto et al.'s exact earlier tree bound; it is **not** a claim to beat the newer independent finite 2n certificates by hundreds or billions of times. The comparison with those later certificates is at most approximately a factor of two, but the new result is an asymptotically sharp theorem for the entire infinite family.
