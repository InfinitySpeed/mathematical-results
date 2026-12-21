# A sharpened upper bound on the Barnard–Steinerberger autocorrelation constant

**Historical.** The [public register](https://teorth.github.io/optimizationproblems/constants/1c.html) lists a stronger formally checked upper bound of **0.41076715** (G. Du), followed by an unrefereed certificate reporting **0.41075347** (Tiruviluamala).


For the real-line autocorrelation problem C1c, the rational upper bound
205383578429/500000000000 = 0.410767156858 improved the then-public comparison,
0.410767175. The improvement is 0.000000018142, adding
about 5.8% to the previous gain over the original analytical barrier.
This is a small rigorous bound improvement, not a determination of C1c.

**Attribution and prerequisites.** This is an adaptation of Sonny's
[version 2 manuscript and certificate](https://doi.org/10.5281/zenodo.24730598),
CC BY 4.0, as recorded on [Tao's optimization-problems table](https://teorth.github.io/optimizationproblems/constants/1c.html).
The original periodization and the preliminary concentration/first-mode
reductions are used as proved there, including its allowance of arbitrary
nonnegative integrable input, not just smooth functions. The five-leaf
certificate here uses the same Fourier coefficients in the prior leaves,
with an extension of the first leaf lowering its u0 by the width added,
and with changed rational concentration parameters. The modified
checking route uses only exact 160-bit dyadic intervals.

## Changes to the proof

In the first concentration pass retain the upper bound
J ≤ a a1 + (1−a)E/a1 from the original argument before replacing
(1−a) by (1−a1). Thus a a1² − J a1 + (1−a)E is nonnegative.
All tested a are below 1/2, so the discriminant can be bounded below
by its value with the largest admissible a. The smaller root is at
most 2E/(J+sqrt(D(a_max))), which is less than the existing lower
bound J on a1. The larger root decreases in a on this range
(for J> E and the checked admissible discriminant conditions),
giving the stronger first-pass lower endpoint at each a_high.

In the second pass keep the dependence on a1. Writing
k=T2(2r1)/(2 rho²), Chebyshev gives local mass at least a1−k/a1.
The original comparison gives J ≤ a a1+(1−a)num2/(a1−k/a1).
The certificate checks a1≥num2/(a1−k/a1) on the working interval,
so use the upper endpoint of a. The remaining function of a1 is
convex: a1/(a1²−k) is half the sum of (a1−sqrt(k))^−1 and
(a1+sqrt(k))^−1 on a1>sqrt(k). Only the two endpoints of a1 need
be tested, rather than combining two separately pessimistic bounds.

For the Fourier step, let S_n and B_n be the spike and bulk Fourier
coefficients and let a be the spike mass centered at its center of mass.
For each n, completing the square around a gives
w_n |S_n+B_n|² ≥ w_n a² + 2(aw_n+q_n) Re(B_n+S_n−a) − q_n²/w_n.
Taylor cancellation controls Re(S_n−a) between
−(n x*)² T2(2S)/(4a) and zero. Sum positive and negative modes.
The variance penalty is bounded by
(T2(2S)/a) times the sum over n≥1 of (aw_n+q_n)_+ (n x*)²;
there is no variance penalty on n=0. Use a_high in the numerator and
a_low in the denominator. The trigonometric inequality and first-mode
bulk argument of the source then apply to these stronger inequalities.

## Reproduction and limits

Run 'python3 c1c.py sonny-v2.zip' with the accompanying pinned CC BY
archive, or omit its argument to fetch the same archive from Zenodo.
Its hash and the certificate hash are checked; the old executable
entrypoint is not run. The modified checker asserts all five leaves
with positive strict margins and rejects the advertised negative control
0.410767150. This modification has not been formalized in Lean or
reviewed externally; it uses the host manuscript's analytical reductions.
