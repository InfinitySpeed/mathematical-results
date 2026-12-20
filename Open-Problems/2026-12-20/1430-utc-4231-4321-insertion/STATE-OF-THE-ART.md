# State of the art (checked 2026-12-20 UTC)

Target: Waite, Question 6.1, [The generating function for Av_n(4123,4231) is not D-finite](https://arxiv.org/html/2612.28050v1#S6), asking what more can be determined for ordinary permutation avoidance of both 4321 and 4231, for all lengths. The differential-algebraicity question remains open in the cited paper. Waite explicitly tried maximum insertion and did not extend the functional-equation method from the other two classes; do not treat failure of that attempt as a proof of impossibility.

- [Albert–Homberger–Pantone–Shar–Vatter](https://arxiv.org/abs/1510.00269) is the upstream proposed differential-transcendence reference (cited by Waite), not a proof.
- [Gao and Kitaev (2019), Theorem 31](https://www.combinatorics.org/ojs/index.php/eljc/article/download/v26i3p26/pdf) identify the corresponding partially ordered pattern and [OEIS A053617](https://oeis.org/A053617); identification is not an all-order structural solution. The class can also be found by reverse-complement as Av(1234,1324). [PermPal](https://permpal.com/perms/basis/0123_0213/) supplies many exact finite terms. Reproducing those terms alone is not progress.
- Zinn-Justin's [q-difference equations](https://arxiv.org/abs/2608.09078) and Waite's non-D-finiteness theorem apply to the other classes discussed by Waite, not the pair targeted here. Searches using the reversed pair, the POP identification and the OEIS prefix located no later closed form or differential-algebraicity decision.

Goal: derive an exact compressed insertion law and, if possible, an exact generating-function reduction that could support an analytic attack. No experiments are reported in this baseline.
